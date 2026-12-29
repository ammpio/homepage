// No-JavaScript checks for every localized post: SSR_BASE_URL=http://localhost:8080 bunx vitest run src/i18n/blog-inline-ssr.test.ts
import { beforeAll, describe, expect, it } from "vitest";
import { publishedPosts, type BlogInline, type BlogPost } from "@/data/blog-posts";
import { formatDate, POST_UPDATED } from "@/data/authors";
import { isLocalizedBlogSlug } from "./available";
import { localizePath } from "./locale";
import { loadDictionaries, lookup } from "./translate";
import { MULTI_BRAND_PLATFORMS } from "@/data/alternatives";
import { ASSET_DEMO_QUESTIONS, ASSET_TYPES_HEADERS, ASSET_TYPES_ROWS, COMMERCIAL_CHOOSE_STEPS, COMMERCIAL_GLANCE_HEADERS, PF_GLANCE_HEADERS, PF_OPTIONS, PF_STAY, PF_SWITCH } from "@/data/batch19";

const BASE = process.env["SSR_BASE_URL"];
const posts = publishedPosts().filter((post) => isLocalizedBlogSlug(post.slug));

function plainListAndTableStrings(post: BlogPost): string[] {
  const values: BlogInline[] = [];
  for (const block of post.body) {
    if (block.type === "list") values.push(...block.items);
    if (block.type === "table") values.push(...block.headers, ...block.rows.flat());
  }
  return [...new Set(values.filter((value): value is string => typeof value === "string" && value.trim().length > 0))];
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0" };
function elementText(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (entity, code: string) => {
      if (code.startsWith("#x")) return String.fromCodePoint(Number.parseInt(code.slice(2), 16));
      if (code.startsWith("#")) return String.fromCodePoint(Number.parseInt(code.slice(1), 10));
      return ENTITIES[code.toLowerCase()] ?? entity;
    })
    .replace(/\s+/g, " ")
    .trim();
}

function listAndTableCellText(html: string): string[] {
  const withoutScripts = html.replace(/<script[\s\S]*?<\/script>/g, "");
  return [...withoutScripts.matchAll(/<(?:li|th|td)\b[^>]*>([\s\S]*?)<\/(?:li|th|td)>/g)].map((match) => elementText(match[1]!));
}

function expectTime(html: string, iso: string, visible: string) {
  const escaped = visible.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  expect(html).toMatch(new RegExp(`<time\\b[^>]*dateTime="${iso}"[^>]*>${escaped}</time>`));
}

async function get(path: string) {
  const response = await fetch(`${BASE}${path}`, { headers: { "user-agent": "ssr-test" } });
  return { status: response.status, html: await response.text() };
}

beforeAll(() => loadDictionaries());

describe.skipIf(!BASE)("localized blog list, table and byline SSR", () => {
  for (const post of posts) {
    for (const lang of ["es", "pt"] as const) {
      it(`${localizePath(`/blog/${post.slug}`, lang)} translates every plain list item and table cell with a distinct dictionary entry`, async () => {
        const { status, html } = await get(localizePath(`/blog/${post.slug}`, lang));
        expect(status).toBe(200);
        const rendered = listAndTableCellText(html);
        const english: string[] = [];
        const missingTranslation: string[] = [];
        for (const source of plainListAndTableStrings(post)) {
          const translated = lookup(lang, source);
          if (translated === undefined || translated === source) continue;
          if (rendered.includes(elementText(source))) english.push(source);
          if (!rendered.includes(elementText(translated))) missingTranslation.push(source);
        }
        expect(english, "English source strings left in rendered list items or table cells").toEqual([]);
        expect(missingTranslation, "Translated list items or table cells absent from the server HTML").toEqual([]);

        const updated = POST_UPDATED[post.slug];
        if (updated && updated !== post.date) {
          expect(html).not.toContain("Last updated <time");
          expect(html).toContain(`>${lookup(lang, "Last updated")}</span>`);
          expectTime(html, updated, formatDate(updated, lang));
        }
        if (!post.displayDate) expectTime(html, post.date, formatDate(post.date, lang));
      }, 120_000);
    }
  }
});

// 29 December 2026: the same check for the tables and lists added to three comparison pages and one documentation page.
// `cells` must each be a whole rendered <th>/<td>/<li>; `parts` are pieces of one (a bold lead-in, or a documentation text fragment).
const lead = (items: { lead: string; text: string }[]) => items.flatMap((item) => [item.lead, item.text]);
const DOC_SECTION_START = 'id="connecting-any-api-to-excel-with-power-query"';
const PAGES: { path: string; cells: string[]; parts: string[]; within?: [string, string] }[] = [
  {
    path: "/compare/best-commercial-solar-monitoring-platforms",
    cells: [...COMMERCIAL_GLANCE_HEADERS, ...MULTI_BRAND_PLATFORMS.flatMap((p) => [p.name, p.multiBrand ?? "", p.fits])],
    parts: lead(COMMERCIAL_CHOOSE_STEPS),
  },
  {
    path: "/compare/best-solar-asset-management-software",
    cells: [...ASSET_TYPES_HEADERS, ...ASSET_TYPES_ROWS.flat()],
    parts: lead(ASSET_DEMO_QUESTIONS),
  },
  {
    path: "/compare/power-factors-alternatives",
    cells: [...PF_GLANCE_HEADERS, ...PF_OPTIONS.flatMap((p) => [p.name, p.description, p.fits]), ...PF_STAY.items, ...PF_SWITCH.items],
    parts: [],
  },
  {
    path: "/product/documentation/excel-and-google-sheets",
    cells: ["In the Power Query Editor, convert the result to a table and expand the columns you need."],
    parts: [
      "In Excel, go to", "Data → Get Data → From Other Sources → From Web", "Advanced", "and enter the API address.", "HTTP request header parameters",
      ", add the header name your API asks for, and your key as the value.", "Click", "OK", ". If Excel asks how to sign in, choose", "Anonymous",
      ", because the key is already in the header.", "Close & Load", "to put the data on a sheet.", "To update it, click", "Data → Refresh All",
      ". For automatic updates, open the query's", "Properties", "and set a refresh interval.",
    ],
    within: [DOC_SECTION_START, 'id="google-sheets"'],
  },
];

describe.skipIf(!BASE)("localized comparison and documentation tables and lists SSR (29 December pages)", () => {
  for (const page of PAGES) {
    for (const lang of ["es", "pt"] as const) {
      it(`${localizePath(page.path, lang)} translates every new table cell, list item and bold lead-in`, async () => {
        const response = await get(localizePath(page.path, lang));
        expect(response.status).toBe(200);
        let html = response.html.replace(/<script[\s\S]*?<\/script>/g, "");
        if (page.within) {
          const start = html.indexOf(page.within[0]);
          const end = html.indexOf(page.within[1], start);
          expect(start).toBeGreaterThan(-1);
          expect(end).toBeGreaterThan(start);
          html = html.slice(start, end);
        }
        const rendered = listAndTableCellText(html);
        const english: string[] = [];
        const missing: string[] = [];
        let checked = 0;
        for (const source of new Set(page.cells.filter(Boolean))) {
          const translated = lookup(lang, source);
          if (translated === undefined || translated === source) continue;
          checked += 1;
          if (rendered.includes(elementText(source))) english.push(source);
          if (!rendered.includes(elementText(translated))) missing.push(source);
        }
        for (const source of new Set(page.parts)) {
          const translated = lookup(lang, source);
          if (translated === undefined || translated === source) continue;
          checked += 1;
          // Short fragments ("OK", "Click") can sit inside other words, so the English check only runs on longer ones.
          if (source.length > 12 && rendered.some((text) => text.includes(elementText(source)))) english.push(source);
          if (!rendered.some((text) => text.includes(elementText(translated).replace(/^[.,]\s*/, "")))) missing.push(source);
        }
        expect(checked).toBeGreaterThan(5);
        expect(english, "English source strings left in rendered table cells or list items").toEqual([]);
        expect(missing, "Translated table cells or list items absent from the server HTML").toEqual([]);
      }, 120_000);
    }
  }
});

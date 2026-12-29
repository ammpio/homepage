// 29 December 2026: solar and battery monitoring on sites with unreliable internet.
// SSR checks need the dev server: SSR_BASE_URL=http://localhost:8080 bunx vitest run src/i18n/batch20.test.ts
import { beforeAll, describe, expect, it } from "vitest";
import { getBlogPost, type BlogInline, type RichPart } from "@/data/blog-posts";
import { formatDate, postAuthor } from "@/data/authors";
import { blogLlmsSection } from "@/lib/blog-llms";
import { localizePath } from "./locale";
import { loadDictionaries, lookup } from "./translate";
import {
  UNRELIABLE_AFRICA_LINK_LABEL,
  UNRELIABLE_COVER,
  UNRELIABLE_EXCERPT,
  UNRELIABLE_HYBRID_LEAD,
  UNRELIABLE_HYBRID_LINK_LABEL,
  UNRELIABLE_LINK_LABEL,
  UNRELIABLE_SEO_TITLE,
  UNRELIABLE_SLUG,
  UNRELIABLE_TITLE,
} from "@/data/blog-scheduled-20";

const BASE = process.env["SSR_BASE_URL"];
const NOW = new Date("2026-12-29T12:00:00Z");
const post = getBlogPost(UNRELIABLE_SLUG, NOW)!;
const versions = [
  { lang: "en", kenya: "/kenya", hybrid: "/solutions/hybrid-sites", africa: "/blog/solar-monitoring-africa-nigeria-kenya-south-africa" },
  { lang: "es", kenya: "/es/kenia", hybrid: "/es/solutions/hybrid-sites", africa: "/es/blog/solar-monitoring-africa-nigeria-kenya-south-africa" },
  { lang: "pt", kenya: "/pt/quenia", hybrid: "/pt/solutions/hybrid-sites", africa: "/pt/blog/solar-monitoring-africa-nigeria-kenya-south-africa" },
] as const;

type TestLanguage = (typeof versions)[number]["lang"];

function translated(lang: TestLanguage, source: string): string {
  return lang === "en" ? source : lookup(lang, source) ?? source;
}

function collectStrings(includeMetadata: boolean): string[] {
  const strings = new Set<string>();
  const add = (value: string) => {
    const text = value.trim();
    if (text && !/^[\p{P}\p{S}\s]+$/u.test(text) && !text.includes("@ammp.io")) strings.add(text);
  };
  const part = (p: RichPart) => add(typeof p === "string" ? p : "b" in p ? p.b : p.a);
  const inline = (value: BlogInline) => (typeof value === "string" ? add(value) : value.forEach(part));
  add(post.title);
  for (const block of post.body) {
    if (block.type === "heading" || block.type === "subheading" || block.type === "paragraph") add(block.text);
    if (block.type === "rich") block.parts.forEach(part);
    if (block.type === "list") block.items.forEach(inline);
    if (block.type === "table") { block.headers.forEach(add); block.rows.flat().forEach(inline); }
  }
  post.faq?.forEach((item) => { add(item.q); add(item.a); });
  if (includeMetadata) {
    add(post.excerpt);
    add(post.seoTitle!);
    add(post.cover!.alt);
    add(UNRELIABLE_LINK_LABEL);
    add(UNRELIABLE_HYBRID_LEAD);
    add(UNRELIABLE_HYBRID_LINK_LABEL);
    add(UNRELIABLE_AFRICA_LINK_LABEL);
  }
  return [...strings];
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

async function get(path: string) {
  const response = await fetch(`${BASE}${path}`, { headers: { "user-agent": "ssr-test" } });
  return { status: response.status, html: await response.text() };
}
const title = (html: string) => /<title[^>]*>([^<]*)<\/title>/.exec(html)?.[1];
const description = (html: string) => /<meta name="description" content="([^"]*)"/.exec(html)?.[1];
const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

beforeAll(() => loadDictionaries());

describe("unreliable-internet post", () => {
  it("is live now, in Insights, by Andreas Lehner, with the supplied SEO title and FAQ", () => {
    expect(post.date).toBe("2026-12-29");
    expect(post.category).toBe("Insights");
    expect(post.seoTitle).toBe(UNRELIABLE_SEO_TITLE);
    expect(post.seoTitle!.length).toBeLessThanOrEqual(60);
    expect(post.faq).toHaveLength(3);
    expect(postAuthor(UNRELIABLE_SLUG)?.name).toBe("Andreas Lehner");
    expect(blogLlmsSection(NOW)).toContain(`/blog/${UNRELIABLE_SLUG}`);
  });

  it("uses the new cover, not the lender or reports cover", () => {
    expect(post.cover?.src).toContain("blog-unreliable-internet-cover.jpg");
    expect(post.cover?.src).not.toContain("blog-lender-cover.jpg");
    expect(post.cover?.src).not.toContain("blog-reports-cover.jpg");
    expect(post.cover?.alt).toBe(UNRELIABLE_COVER.alt);
  });

  for (const lang of ["es", "pt"] as const) {
    it(`has a ${lang} dictionary entry for every post, metadata and link string`, () => {
      expect(collectStrings(true).filter((text) => lookup(lang, text) === undefined)).toEqual([]);
      expect(lookup(lang, UNRELIABLE_SEO_TITLE)!.length).toBeLessThanOrEqual(60);
    });
    it(`${lang} uses local number formats in the worked example`, () => {
      const example = lookup(lang, "a meter shows 12,400 kWh on Monday at 18:00 and 13,150 kWh on Wednesday at 08:00. The site produced 750 kWh in between. The total is certain; how much belongs to Tuesday isn't.")!;
      expect(example).toContain("12.400 kWh");
      expect(example).toContain("13.150 kWh");
      expect(example).not.toContain("12,400 kWh");
      expect(example).not.toContain("13,150 kWh");
    });
  }

  it("maps the translated slugs in both directions", () => {
    expect(localizePath(`/blog/${UNRELIABLE_SLUG}`, "es")).toBe("/es/blog/monitoreo-solar-baterias-internet-inestable");
    expect(localizePath(`/blog/${UNRELIABLE_SLUG}`, "pt")).toBe("/pt/blog/monitoramento-solar-baterias-internet-instavel");
  });
});

describe.skipIf(!BASE)("unreliable-internet post, server-rendered", () => {
  for (const v of versions) {
    const path = localizePath(`/blog/${UNRELIABLE_SLUG}`, v.lang);
    it(`${path} has localized metadata, content, FAQ, cover and Article schema`, async () => {
      const { status, html } = await get(path);
      expect(status).toBe(200);
      const expectedTitle = translated(v.lang, UNRELIABLE_TITLE);
      const expectedSeoTitle = translated(v.lang, UNRELIABLE_SEO_TITLE);
      const expectedDescription = translated(v.lang, UNRELIABLE_EXCERPT);
      expect(title(html)).toBe(expectedSeoTitle);
      expect(description(html)).toBe(expectedDescription);
      expect(html).toContain(`<meta property="og:title" content="${expectedSeoTitle}"`);
      expect(html).toContain(`<meta property="og:description" content="${expectedDescription}"`);
      expect(html).toMatch(new RegExp(`<h1[^>]*>${escapeRegExp(expectedTitle)}</h1>`));
      expect(html).toContain('"datePublished":"2026-12-29"');
      expect(html).toContain('"@type":"FAQPage"');
      expect(html).toContain("Andreas Lehner");
      expect(html).toContain("mailto:sales@ammp.io");
      expect(html).toContain(formatDate(post.date, v.lang));
      expect(html).toMatch(/<meta property="og:image" content="[^"]*blog-unreliable-internet-cover\.jpg"/);
      expect(html).toMatch(/<meta name="twitter:image" content="[^"]*blog-unreliable-internet-cover\.jpg"/);
      expect(html).toMatch(/"image":"[^"]*blog-unreliable-internet-cover\.jpg"/);
      expect(html).toMatch(/<img[^>]*blog-unreliable-internet-cover\.jpg/);
      expect(html).toContain(`<link rel="canonical" href="https://www.ammp.io${path}"`);
      for (const other of versions) {
        const otherPath = localizePath(`/blog/${UNRELIABLE_SLUG}`, other.lang);
        expect(html).toContain(`href="https://www.ammp.io${otherPath}"`);
      }
      if (v.lang !== "en") {
        expect(html).toContain(translated(v.lang, UNRELIABLE_COVER.alt));
        const visibleText = elementText(html.replace(/<script[\s\S]*?<\/script>/g, ""));
        const english: string[] = [];
        const missing: string[] = [];
        for (const source of collectStrings(false)) {
          const translation = lookup(v.lang, source);
          if (translation === undefined || translation === source) continue;
          if (source.length > 8 && visibleText.includes(elementText(source))) english.push(source);
          if (!visibleText.includes(elementText(translation))) missing.push(source);
        }
        expect(english, "English post text left in the rendered page").toEqual([]);
        expect(missing, "Translated post text absent from the rendered page").toEqual([]);
      }
    }, 120_000);

    it(`${path} is linked from Kenya, hybrid sites and the Africa post`, async () => {
      const kenya = await get(v.kenya);
      expect(kenya.status).toBe(200);
      expect(kenya.html).toContain(`href="${path}"`);
      expect(kenya.html).toContain(translated(v.lang, UNRELIABLE_LINK_LABEL));

      const hybrid = await get(v.hybrid);
      expect(hybrid.status).toBe(200);
      expect(hybrid.html).toContain(`href="${path}"`);
      expect(hybrid.html).toContain(translated(v.lang, UNRELIABLE_HYBRID_LEAD));
      expect(hybrid.html).toContain(translated(v.lang, UNRELIABLE_HYBRID_LINK_LABEL));

      const africa = await get(v.africa);
      expect(africa.status).toBe(200);
      expect(africa.html).toContain(`href="${path}"`);
      expect(africa.html).toContain(translated(v.lang, UNRELIABLE_AFRICA_LINK_LABEL));
    }, 120_000);
  }

  it("appears in the blog index, sitemap and English llms files", async () => {
    for (const v of versions) {
      const path = localizePath(`/blog/${UNRELIABLE_SLUG}`, v.lang);
      const index = await get(v.lang === "en" ? "/blog" : `/${v.lang}/blog`);
      expect(index.status).toBe(200);
      expect(index.html).toContain("blog-unreliable-internet-cover.jpg");
      expect(index.html).toContain(translated(v.lang, UNRELIABLE_TITLE));
      const sitemap = await get("/sitemap.xml");
      expect(sitemap.html).toContain(`<loc>https://www.ammp.io${path}</loc>`);
    }
    for (const file of ["/llms.txt", "/llms-full.txt"]) expect((await get(file)).html).toContain(`/blog/${UNRELIABLE_SLUG}`);
  }, 120_000);
});

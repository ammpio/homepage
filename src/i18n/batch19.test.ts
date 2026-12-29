// 29 December 2026 changes: new sections on three comparison pages and the Excel documentation page.
// SSR checks need the dev server: SSR_BASE_URL=http://localhost:8080 bunx vitest run src/i18n/batch19.test.ts
import { beforeAll, describe, expect, it } from "vitest";
import { COMMERCIAL_FAQ, MULTI_BRAND_PLATFORMS } from "@/data/alternatives";
import { ASSETMGMT_FAQ } from "@/data/batch6";
import { PAGE_UPDATED, formatDate } from "@/data/authors";
import { COMPARE_HEADS } from "@/data/compare-heads";
import * as B from "@/data/batch19";
import { localizePath } from "./locale";
import { loadDictionaries, lookup } from "./translate";

const BASE = process.env["SSR_BASE_URL"];
const DATE = "2026-12-29";
const PF_TITLE = "Power Factors alternatives, and adding AI alongside it";

const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const visible = (html: string) => decode(html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
const jsonLd = (html: string) => [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]!) as Record<string, unknown>);
async function get(path: string) {
  const response = await fetch(`${BASE}${path}`, { headers: { "user-agent": "ssr-test" } });
  return { status: response.status, html: await response.text() };
}
const title = (html: string) => decode(/<title>([\s\S]*?)<\/title>/.exec(html)?.[1] ?? "");

const PAGES = [
  {
    path: "/compare/best-commercial-solar-monitoring-platforms", title: COMPARE_HEADS.commercial.title, updated: PAGE_UPDATED.commercial,
    strings: [B.COMMERCIAL_WHAT_IS.title, B.COMMERCIAL_WHAT_IS.text, B.COMMERCIAL_GLANCE_TITLE, B.COMMERCIAL_CHOOSE_TITLE, ...COMMERCIAL_FAQ.flatMap((f) => [f.q, f.a])],
    faq: COMMERCIAL_FAQ.map((f) => f.q),
  },
  {
    path: "/compare/best-solar-asset-management-software", title: COMPARE_HEADS.asset.title, updated: PAGE_UPDATED.asset,
    strings: [B.ASSET_WHAT_IS.title, B.ASSET_WHAT_IS.text, B.ASSET_TYPES_TITLE, B.ASSET_TYPES_NOTE, B.ASSET_DEMO_TITLE, ...ASSETMGMT_FAQ.flatMap((f) => [f.q, f.a])],
    faq: ASSETMGMT_FAQ.map((f) => f.q),
  },
  {
    path: "/compare/power-factors-alternatives", title: PF_TITLE, updated: PAGE_UPDATED.powerFactors,
    strings: [B.PF_GLANCE_TITLE, "Stay or switch?", B.PF_STAY.title, B.PF_SWITCH.title, ...B.PF_FAQ.flatMap((f) => [f.q, f.a])],
    faq: B.PF_FAQ.map((f) => f.q),
  },
];

beforeAll(() => loadDictionaries());

describe("29 December data", () => {
  it("dates the three comparison pages on their own and leaves the shared dates alone", () => {
    expect([PAGE_UPDATED.commercial, PAGE_UPDATED.asset, PAGE_UPDATED.powerFactors]).toEqual([DATE, DATE, DATE]);
    expect([PAGE_UPDATED.compare, PAGE_UPDATED.guides]).toEqual(["2026-12-16", "2026-12-21"]);
  });
  it("puts the three new commercial questions right after the first one, and the Power Factors question first", () => {
    expect(COMMERCIAL_FAQ.slice(1, 4).map((f) => f.q)).toEqual([
      "What should I look for in a commercial solar monitoring vendor?",
      "How do you monitor solar self-consumption in a commercial building?",
      "Is the inverter manufacturer's portal enough?",
    ]);
    expect(B.PF_FAQ[0]?.q).toBe("What are the best alternatives to Power Factors?");
  });
  it("has a Spanish and Portuguese entry for every new string", () => {
    const all = [...PAGES.flatMap((p) => p.strings), ...B.COMMERCIAL_GLANCE_HEADERS, ...B.ASSET_TYPES_HEADERS, ...B.ASSET_TYPES_ROWS.flat(), ...B.PF_GLANCE_HEADERS,
      ...[...B.COMMERCIAL_CHOOSE_STEPS, ...B.ASSET_DEMO_QUESTIONS].flatMap((s) => [s.lead, s.text]), ...B.PF_STAY.items, ...B.PF_SWITCH.items, B.ASSET_COMPARED_LABEL];
    for (const lang of ["es", "pt"] as const) expect(all.filter((s) => lookup(lang, s) === undefined), lang).toEqual([]);
  });
});

describe.skipIf(!BASE)("29 December pages (SSR)", () => {
  for (const page of PAGES) {
    for (const lang of ["en", "es", "pt"] as const) {
      it(`${localizePath(page.path, lang)}: new sections, FAQ schema, date, unchanged title`, async () => {
        const { status, html } = await get(localizePath(page.path, lang));
        expect(status).toBe(200);
        const tr = (s: string) => (lang === "en" ? s : lookup(lang, s) ?? s);
        expect(title(html)).toBe(tr(page.title));
        expect((html.match(/<h1\b/g) ?? []).length).toBe(1);
        const text = visible(html);
        for (const s of page.strings) expect(text, s).toContain(tr(s).replace(/\s+/g, " "));
        const scripts = jsonLd(html);
        const faq = scripts.find((s) => s["@type"] === "FAQPage") as { mainEntity: { name: string }[] } | undefined;
        expect(faq?.mainEntity.map((q) => q.name)).toEqual(page.faq.map(tr));
        expect(scripts.find((s) => s["@type"] === "WebPage")?.["dateModified"]).toBe(page.updated);
        expect(html).toMatch(new RegExp(`<time\\b[^>]*dateTime="${DATE}"`));
        expect(html).toMatch(/<table\b/);
        expect(html).toMatch(/<th\b[^>]*scope="col"/);
        if (lang !== "en") expect(text).not.toContain("How each platform handles data from several brands");
      }, 120_000);
    }
  }

  it("commercial page: ItemList of the table platforms, urls only for our own pages, no ratings, old list gone", async () => {
    const { html } = await get("/compare/best-commercial-solar-monitoring-platforms");
    const list = jsonLd(html).find((s) => s["@type"] === "ItemList") as { itemListElement: { position: number; name: string; url?: string }[] } | undefined;
    expect(list?.itemListElement.map((i) => i.name)).toEqual(MULTI_BRAND_PLATFORMS.map((p) => p.name));
    expect(list?.itemListElement.map((i) => i.position)).toEqual(MULTI_BRAND_PLATFORMS.map((_p, i) => i + 1));
    for (const item of list?.itemListElement ?? []) if (item.url) expect(item.url).toMatch(/^https:\/\/www\.ammp\.io\/(compare|product)(\/|$)/);
    expect(list?.itemListElement.find((i) => i.name === "Power Factors")?.url).toBeUndefined();
    expect(JSON.stringify(list)).not.toMatch(/Rating|Product"/);
    expect(visible(html)).not.toContain("How each platform handles data from several brands");
  }, 120_000);

  it("other comparison guides keep their dates", async () => {
    for (const [path, date] of [["/compare/best-solar-om-platforms", PAGE_UPDATED.guides], ["/compare/solarz-alternatives", PAGE_UPDATED.solarz]] as const) {
      const { html } = await get(path);
      expect(jsonLd(html).find((s) => s["@type"] === "WebPage")?.["dateModified"]).toBe(date);
      expect(html).not.toContain(`dateTime="${DATE}"`);
    }
  }, 120_000);

  it("new internal links are present in all three languages", async () => {
    for (const lang of ["en", "es", "pt"] as const) {
      const label = lang === "en" ? B.ASSET_COMPARED_LABEL : lookup(lang, B.ASSET_COMPARED_LABEL)!;
      const href = localizePath("/compare/best-solar-asset-management-software", lang);
      for (const path of ["/solutions/portfolio-benchmarking", "/solutions/investor-reporting"]) {
        const { html } = await get(localizePath(path, lang));
        expect(html, `${lang} ${path}`).toMatch(new RegExp(`<a[^>]*href="${href}"[^>]*>${label}`));
      }
    }
  }, 120_000);

  it("Excel documentation page: new section, date, Spanish-only title and heading", async () => {
    const en = await get("/product/documentation/excel-and-google-sheets");
    expect(title(en.html)).toBe("Connect Excel and Google Sheets to the Data API | AMMP Documentation");
    expect(visible(en.html)).toContain("Connecting any API to Excel with Power Query");
    expect(visible(en.html)).toContain("The key is stored in the workbook. Remove it before you share the file.");
    expect(en.html).toContain(`dateTime="${DATE}"`);
    expect(en.html.indexOf('id="connecting-any-api-to-excel-with-power-query"')).toBeLessThan(en.html.indexOf('id="google-sheets"'));

    const es = await get("/es/product/documentation/excel-and-google-sheets");
    expect(title(es.html)).toBe("Cómo conectar una API a Excel y Google Sheets: Data API de AMMP | Documentación de AMMP");
    expect(es.html).toMatch(/<h1[^>]*>Cómo conectar una API a Excel y Google Sheets: Data API de AMMP</);
    const esText = visible(es.html);
    for (const s of ["Cómo conectar una API a Excel con Power Query", "Datos → Obtener datos → De otras fuentes → Desde la web", "Avanzadas", "Cerrar y cargar", "Actualizar todo", "La clave se guarda en el libro."]) expect(esText, s).toContain(s);

    const pt = await get("/pt/product/documentation/excel-and-google-sheets");
    expect(title(pt.html)).toBe("Conecte o Excel e o Google Sheets à Data API | Documentação do AMMP");
    const ptText = visible(pt.html);
    for (const s of ["Como conectar qualquer API ao Excel com o Power Query", "Dados → Obter Dados → De Outras Fontes → Da Web", "Fechar e Carregar", "A chave fica salva na pasta de trabalho."]) expect(ptText, s).toContain(s);

    const md = await get("/product/documentation/excel-and-google-sheets.md");
    expect(md.html).toContain("### Connecting any API to Excel with Power Query");
  }, 120_000);
});

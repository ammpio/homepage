import { beforeAll, describe, expect, it } from "vitest";
import { getBlogPost, type BlogInline, type RichPart } from "@/data/blog-posts";
import { loadDictionaries, lookup } from "./translate";

const BASE = process.env["SSR_BASE_URL"];
const SLUG = "rank-solar-alarms-by-revenue-risk";
const PATH = `/blog/${SLUG}`;
const post = getBlogPost(SLUG, new Date("2026-12-23T12:00:00Z"))!;

function sourceStrings(): Set<string> {
  const strings = new Set<string>();
  const add = (value: string) => {
    const text = value.trim();
    if (text && !/^[\p{P}\p{S}\s]+$/u.test(text) && !text.includes("@ammp.io")) strings.add(text);
  };
  const inline = (value: BlogInline) => {
    if (typeof value === "string") { add(value); return; }
    for (const part of value) add(typeof part === "string" ? part : "b" in part ? part.b : part.a);
  };
  add(post.title);
  add(post.excerpt);
  for (const block of post.body) {
    if (block.type === "heading" || block.type === "subheading" || block.type === "paragraph") add(block.text);
    if (block.type === "postLink") add(block.label);
    if (block.type === "rich") block.parts.forEach((part: RichPart) => add(typeof part === "string" ? part : "b" in part ? part.b : part.a));
    if (block.type === "list") block.items.forEach(inline);
    if (block.type === "table") {
      block.headers.forEach(add);
      block.rows.flat().forEach(inline);
    }
  }
  if (post.howTo) {
    add(post.howTo.name);
    post.howTo.steps.forEach(add);
  }
  post.faq?.forEach((item) => { add(item.q); add(item.a); });
  return strings;
}

beforeAll(() => loadDictionaries());

describe("alarm-ranking article translations", () => {
  for (const lang of ["es", "pt"] as const) {
    it(`has a dictionary entry for every visible ${lang} source string`, () => {
      const missing = [...sourceStrings()].filter((text) => lookup(lang, text) === undefined);
      expect(missing).toEqual([]);
    });
  }
});

async function get(path: string) {
  const response = await fetch(`${BASE}${path}`, { headers: { "user-agent": "ssr-test" } });
  return { status: response.status, text: await response.text() };
}

describe.skipIf(!BASE)("alarm-ranking article SSR", () => {
  const versions = [
    { lang: "en", path: PATH, title: post.title, heading: "Worked example: the derating beats the shutdown", faq: "How do you calculate the revenue lost to a solar fault?", number: "8,000 kWh" },
    { lang: "es", path: `/es${PATH}`, title: "Cómo priorizar fallas y alarmas solares por ingresos perdidos", heading: "Ejemplo resuelto: la reducción de potencia supera a la parada", faq: "¿Cómo se calculan los ingresos perdidos por una falla solar?", number: "8.000 kWh" },
    { lang: "pt", path: `/pt${PATH}`, title: "Como priorizar falhas e alarmes solares por receita perdida", heading: "Exemplo resolvido: a redução de potência supera a parada", faq: "Como calcular a receita perdida com uma falha solar?", number: "8.000 kWh" },
  ] as const;

  for (const version of versions) {
    it(`${version.path} is ready with localized content, dates and schema`, async () => {
      const { status, text: html } = await get(version.path);
      expect(status).toBe(200);
      expect(html).toContain(`<h1`);
      expect(html).toContain(version.title);
      expect(html).toContain(version.heading);
      expect(html).toContain(version.faq);
      expect(html).toContain(version.number);
      expect(html).toContain("<table");
      expect(html).toContain('scope="col"');
      expect(html).toContain("<ol");
      expect(html).toContain("<strong");
      expect(html).toContain('dateTime="2026-10-28"');
      expect(html).toContain('dateTime="2026-12-23"');
      expect(html).toMatch(/"dateModified":"2026-12-23"/);
      expect(html).toMatch(/"@type":"HowTo"/);
      expect(html).toMatch(/"@type":"FAQPage"/);
      expect(html).toContain(`<link rel="canonical" href="https://www.ammp.io${version.path}"/>`);
      expect(html).toContain(`hrefLang="es" href="https://www.ammp.io/es${PATH}"`);
      expect(html).toContain(`hrefLang="pt-BR" href="https://www.ammp.io/pt${PATH}"`);
    });
  }

  it("uses the real update date in every localized sitemap entry", async () => {
    const { text: xml } = await get("/sitemap.xml");
    for (const path of [PATH, `/es${PATH}`, `/pt${PATH}`]) {
      expect(xml).toContain(`<loc>https://www.ammp.io${path}</loc><lastmod>2026-12-23</lastmod>`);
    }
  });

  it("keeps the English llms listings in sync", async () => {
    for (const file of ["llms.txt", "llms-full.txt"]) {
      const { text } = await get(`/${file}`);
      expect(text).toContain(post.title);
      expect(text).toContain(post.excerpt);
    }
  });
});

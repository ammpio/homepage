// 28 December 2026 changes: Growatt ShineServer page, Spanish wording of the Europe comparison, lender-reporting post.
// SSR checks need the dev server: SSR_BASE_URL=http://localhost:8080 bunx vitest run src/i18n/batch18.test.ts
import { beforeAll, describe, expect, it } from "vitest";
import { getBlogPost, type BlogInline, type RichPart } from "@/data/blog-posts";
import { postAuthor } from "@/data/authors";
import { EUROPE_OPTIONS } from "@/data/batch8";
import { blogLlmsSection } from "@/lib/blog-llms";
import { loadDictionaries, lookup } from "./translate";

const BASE = process.env["SSR_BASE_URL"];
const SLUG = "lender-reporting-ci-solar-east-africa";
const NOW = new Date("2026-12-28T12:00:00Z");
const post = getBlogPost(SLUG, NOW)!;

function sourceStrings(): string[] {
  const strings = new Set<string>();
  const add = (value: string) => {
    const text = value.trim();
    if (text && !/^[\p{P}\p{S}\s]+$/u.test(text) && !text.includes("@ammp.io")) strings.add(text);
  };
  const part = (p: RichPart) => add(typeof p === "string" ? p : "b" in p ? p.b : p.a);
  const inline = (value: BlogInline) => (typeof value === "string" ? add(value) : value.forEach(part));
  add(post.title);
  add(post.excerpt);
  for (const block of post.body) {
    if (block.type === "heading" || block.type === "subheading" || block.type === "paragraph") add(block.text);
    if (block.type === "rich") block.parts.forEach(part);
    if (block.type === "list") block.items.forEach(inline);
    if (block.type === "table") { block.headers.forEach(add); block.rows.flat().forEach(inline); }
  }
  post.faq?.forEach((item) => { add(item.q); add(item.a); });
  post.related?.forEach((r) => { add(r.title); add(r.text); });
  return [...strings];
}

beforeAll(() => loadDictionaries());

describe("lender-reporting post", () => {
  it("is live on 28 Dec 2026 by Andreas Lehner, with an FAQ, and listed for llms.txt", () => {
    expect(post.date).toBe("2026-12-28");
    expect(post.category).toBe("Insights");
    expect(post.faq).toHaveLength(3);
    expect(postAuthor(SLUG)?.name).toBe("Andreas Lehner");
    expect(blogLlmsSection(NOW)).toContain(`/blog/${SLUG}`);
  });
  for (const lang of ["es", "pt"] as const) {
    it(`has a ${lang} dictionary entry for every visible string`, () => {
      expect(sourceStrings().filter((text) => lookup(lang, text) === undefined)).toEqual([]);
    });
  }
  it("uses planta in Spanish and usina in Portuguese for the table's site cells", () => {
    expect(lookup("es", "Actual and budgeted energy per site, for the month and the year to date")).toContain("planta");
    expect(lookup("pt", "Actual and budgeted energy per site, for the month and the year to date")).toContain("usina");
  });
});

describe("Europe comparison", () => {
  it("lists seven options", () => {
    expect(EUROPE_OPTIONS).toHaveLength(7);
  });
});

async function get(path: string) {
  const response = await fetch(`${BASE}${path}`, { headers: { "user-agent": "ssr-test" } });
  return { status: response.status, html: (await response.text()).replace(/&amp;/g, "&").replace(/&#x27;/g, "'") };
}
const title = (html: string) => /<title[^>]*>([^<]*)<\/title>/.exec(html)?.[1];
const description = (html: string) => /<meta name="description" content="([^"]*)"/.exec(html)?.[1];

describe.skipIf(!BASE)("28 December pages, server-rendered", () => {
  it("Growatt page: new title, description, intro and FAQ in en/es/pt", async () => {
    const versions = [
      ["/compare/growatt", "Growatt ShineServer alternative for mixed-brand sites | AMMP", "Using Growatt ShineServer? Compare it with AMMP, which shows Growatt inverters next to Huawei, SMA, Sungrow and other brands, with one set of alerts and reports.", "ShineServer is Growatt's own portal for Growatt equipment.", "Questions about ShineServer and AMMP", "Where do I log in to ShineServer?"],
      ["/es/compare/growatt", "Alternativa a Growatt ShineServer para plantas de varias marcas | AMMP", "¿Usas Growatt ShineServer? Compáralo con AMMP, que muestra los inversores Growatt junto a Huawei, SMA, Sungrow y otras marcas, con un solo conjunto de alertas y reportes.", "ShineServer es el portal propio de Growatt para equipos Growatt.", "Preguntas sobre ShineServer y AMMP", "¿Dónde inicio sesión en ShineServer?"],
      ["/pt/compare/growatt", "Alternativa ao Growatt ShineServer para usinas de várias marcas | AMMP", "Usa o Growatt ShineServer? Compare-o com a AMMP, que mostra os inversores Growatt ao lado de Huawei, SMA, Sungrow e outras marcas, com um único conjunto de alertas e relatórios.", "O ShineServer é o portal próprio da Growatt para equipamentos Growatt.", "Perguntas sobre o ShineServer e a AMMP", "Onde faço login no ShineServer?"],
    ] as const;
    for (const [path, t, d, intro, heading, question] of versions) {
      const { status, html } = await get(path);
      expect(status).toBe(200);
      expect(title(html)).toBe(t);
      expect(description(html)).toBe(d);
      expect(html).toContain(`<meta property="og:title" content="${t}"`);
      expect(html).toMatch(/<h1[^>]*>AMMP vs Growatt ShineServer</);
      expect(html).toContain(intro);
      expect(html).toContain(heading);
      expect(html).toContain('"@type":"FAQPage"');
      expect(html.split(question).length).toBeGreaterThanOrEqual(3); // visible and in JSON-LD
      expect(html).not.toContain("Break free from vendor lock-in");
    }
  });

  it("Europe comparison: Spanish wording changed, English and Portuguese kept, intro paragraph in all three", async () => {
    const path = "/compare/best-renewable-portfolio-management-software-europe";
    const es = (await get(`/es${path}`)).html;
    expect(title(es)).toBe("Software de energías renovables en Europa: 7 plataformas comparadas | AMMP");
    expect(description(es)).toBe("Compara siete opciones de software de gestión de energía renovable para portafolios solares, eólicos y de baterías en Europa, con seis criterios para elegir.");
    expect(es).toMatch(/<h1[^>]*>Software de energías renovables: gestión de portafolios en Europa</);
    expect(es).toMatch(/<h2[^>]*>Seis criterios para elegir software de gestión de energía renovable<\/h2>/);
    expect(es).toContain("El software de gestión de energía renovable reúne en un solo lugar el monitoreo, los KPI, los reportes y el seguimiento de contratos de muchas plantas. Estos seis criterios te ayudan a comparar las opciones.");
    const en = (await get(path)).html;
    expect(title(en)).toBe("Best renewable energy portfolio management software in Europe: criteria and a neutral look at the options");
    expect(en).toMatch(/<h1[^>]*>Best renewable energy portfolio management software in Europe</);
    expect(en).toContain("Renewable portfolio management software brings monitoring, KPIs, reporting and contract tracking for many sites into one place. These six criteria help you compare the options.");
    const pt = (await get(`/pt${path}`)).html;
    expect(pt).toMatch(/<h1[^>]*>Melhor software de gestão de portfólios de energia renovável na Europa</);
    expect(pt).toMatch(/<h2[^>]*>Seis critérios para software de gestão de portfólios<\/h2>/);
    expect(pt).toContain("O software de gestão de portfólios renováveis reúne em um só lugar o monitoramento, os KPIs, os relatórios e o acompanhamento de contratos de muitas usinas.");
    for (const name of ["Power Factors", "Meteocontrol", "Bazefield", "3E", "DNV", "GreenPowerMonitor", "AMMP"]) expect(es).toContain(name);
    // The blog index card keeps its existing Spanish card title.
    expect((await get("/es/blog?category=Compare")).html).toContain("Mejor software de gestión de portafolios de energía renovable en Europa");
  });

  const versions = [
    { lang: "en", path: `/blog/${SLUG}`, title: post.title, cell: "Total generation against budget, and the sites that explain most of the gap", lead: "Backfill first.", faq: "Can estimated data go into a lender report?", number: "2,600 kWh", kenya: "/kenya", label: "Lender reporting for C&I solar in East Africa" },
    { lang: "es", path: "/es/blog/reportes-financiadores-solar-ci-africa-oriental", title: "Reportes para financiadores de solar C&I en África Oriental: qué incluir en el reporte mensual", cell: "Generación total frente al presupuesto y las plantas que explican la mayor parte de la diferencia", lead: "Primero, completa los datos.", faq: "¿Se pueden incluir datos estimados en un reporte a financiadores?", number: "2.600 kWh", kenya: "/es/kenia", label: "Reportes para financiadores de solar C&I en África Oriental" },
    { lang: "pt", path: "/pt/blog/relatorios-financiadores-solar-ci-africa-oriental", title: "Relatórios para financiadores de solar C&I na África Oriental: o que incluir no relatório mensal", cell: "Geração total em relação ao orçamento e as usinas que explicam a maior parte da diferença", lead: "Primeiro, preencha os dados.", faq: "Dados estimados podem entrar em um relatório a financiadores?", number: "2.600 kWh", kenya: "/pt/quenia", label: "Relatórios para financiadores de solar C&I na África Oriental" },
  ] as const;
  for (const v of versions) {
    it(`${v.path} is ready and linked from ${v.kenya}`, async () => {
      const { status, html } = await get(v.path);
      expect(status).toBe(200);
      expect(html).toMatch(new RegExp(`<h1[^>]*>${v.title.replace(/[?&]/g, "\\$&")}<`));
      expect(html).toMatch(new RegExp(`<td[^>]*>${v.cell}</td>`));
      expect(html).toMatch(new RegExp(`<strong[^>]*>${v.lead}</strong>`));
      expect(html).toContain(v.number);
      expect(html.split(v.faq).length).toBeGreaterThanOrEqual(3);
      expect(html).toContain('"@type":"FAQPage"');
      expect(html).toContain('"datePublished":"2026-12-28"');
      expect(html).toContain("Andreas Lehner");
      expect(html).toContain("mailto:sales@ammp.io");
      expect(html).toContain(`<link rel="canonical" href="https://www.ammp.io${v.path}"`);
      for (const other of versions) expect(html).toContain(`href="https://www.ammp.io${other.path}"`);
      if (v.lang !== "en") for (const english of ["Portfolio summary", "What it shows", "Backfill first.", "Connect every site.", "Start with the loan agreement"]) expect(html).not.toContain(english);
      const kenya = (await get(v.kenya)).html;
      expect(kenya).toContain(`href="${v.path}"`);
      expect(kenya).toContain(v.label);
    });
  }

  it("new post uses its own cover on the page, share image, Article schema and blog listing", async () => {
    const cover = /blog-lender-cover\.jpg/;
    const other = /blog-reports-cover\.jpg/;
    for (const path of [`/blog/${SLUG}`, "/es/blog/reportes-financiadores-solar-ci-africa-oriental", "/pt/blog/relatorios-financiadores-solar-ci-africa-oriental"]) {
      const { html } = await get(path);
      expect(/<meta property="og:image" content="([^"]*)"/.exec(html)?.[1]).toMatch(cover);
      expect(/"image":"([^"]*)"/.exec(html)?.[1]).toMatch(cover);
      expect(html).toMatch(/<img[^>]*blog-lender-cover\.jpg/);
      expect(html).not.toMatch(other);
    }
    for (const path of ["/blog", "/es/blog", "/pt/blog"]) expect((await get(path)).html).toMatch(/<img[^>]*blog-lender-cover\.jpg/);
    expect(post.cover?.alt).toBe("A lender report with seven rows, a dotted line linking one row to its source note, and a pink approval check mark");
    for (const lang of ["es", "pt"] as const) expect(lookup(lang, post.cover!.alt)).toBeTruthy();
  });
  it("sitemap and English llms files list the new post", async () => {
    const sitemap = (await get("/sitemap.xml")).html;
    for (const v of versions) expect(sitemap).toContain(`<loc>https://www.ammp.io${v.path}</loc>`);
    for (const file of ["/llms.txt", "/llms-full.txt"]) expect((await get(file)).html).toContain(`/blog/${SLUG}`);
  });
});

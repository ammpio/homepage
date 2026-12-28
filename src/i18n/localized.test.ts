import { beforeAll, describe, expect, it } from "vitest";
import { absoluteUrl, isLocalizablePath, localizePath, splitLocale } from "./locale";
import { availableLanguages } from "./available";
import { localizeHead } from "./head";
import { loadDictionaries, translateHtml, translateText } from "./translate";

beforeAll(() => loadDictionaries());
import { sitemapXML, withLanguageVersions } from "@/lib/sitemap";
import { ENGLISH_ONLY_POSTS } from "./english-only-posts";
import { publishedPosts } from "@/data/blog-posts";

describe("localized URLs", () => {
  it("Spanish lives under /es and Portuguese under /pt", () => {
    expect(splitLocale("/es/pricing")).toEqual({ lang: "es", path: "/pricing" });
    expect(splitLocale("/pt")).toEqual({ lang: "pt", path: "/" });
    expect(splitLocale("/pricing")).toEqual({ lang: "en", path: "/pricing" });
    expect(localizePath("/compare/sungrow", "pt")).toBe("/pt/compare/sungrow");
    expect(localizePath("/", "es")).toBe("/es");
  });

  it("privacy and terms stay English only", () => {
    expect(isLocalizablePath("/privacy")).toBe(false);
    expect(isLocalizablePath("/terms")).toBe(false);
    expect(localizePath("/privacy", "es")).toBe("/privacy");
    expect(splitLocale("/es/privacy").lang).toBe("en");
    expect(availableLanguages("/terms")).toEqual(["en"]);
  });

  it("raw docs markdown stays English", () => {
    expect(localizePath("/product/documentation/alerting.md", "es")).toBe("/product/documentation/alerting.md");
  });

  it("canonical is self-referencing per language", () => {
    expect(absoluteUrl("/pricing", "es")).toBe("https://www.ammp.io/es/pricing");
    expect(absoluteUrl("/", "pt")).toBe("https://www.ammp.io/pt");
    expect(absoluteUrl("/", "en")).toBe("https://www.ammp.io/");
  });

  it("every English-only blog post exists", () => {
    const slugs = new Set(publishedPosts().map((p) => p.slug));
    for (const slug of ENGLISH_ONLY_POSTS) expect(slugs.has(slug)).toBe(true);
  });
});

describe("translation", () => {
  it("translates head title and description for Spanish", () => {
    const head = localizeHead({ meta: [{ title: "Pricing — flexible, modular plans | AMMP" }] }, "es");
    expect(head.meta?.[0]?.["title"]).not.toContain("Pricing");
  });

  it("keeps code blocks English and localizes internal links in docs HTML", () => {
    const html = '<p><a href="/ray">Meet Ray</a></p><pre><code>Meet Ray</code></pre>';
    const out = translateHtml("es", html, (p) => localizePath(p, "es"));
    expect(out).toContain('href="/es/ray"');
    expect(out).toContain("<code>Meet Ray</code>");
    expect(translateText("es", "Meet Ray")).not.toBe("Meet Ray");
  });
});

describe("sitemap language versions", () => {
  it("lists en, es and pt-BR versions with x-default alternates", () => {
    const entries = withLanguageVersions(
      [{ path: "/pricing" }, { path: "/privacy" }],
      (p) => availableLanguages(p),
      (p, l) => localizePath(p, l as "en"),
      (l) => (l === "pt" ? "pt-BR" : l),
    );
    expect(entries.map((e) => e.path)).toEqual(["/pricing", "/es/pricing", "/pt/pricing", "/privacy"]);
    const xml = sitemapXML("https://www.ammp.io", entries);
    expect(xml).toContain('<xhtml:link rel="alternate" hreflang="pt-BR" href="https://www.ammp.io/pt/pricing"/>');
    expect(xml).toContain('<xhtml:link rel="alternate" hreflang="x-default" href="https://www.ammp.io/pricing"/>');
    expect(xml).not.toContain("/es/privacy");
  });
});

describe("translated slugs", () => {
  it("maps /kenya and the Brazil EPC post to their localized slugs and back", () => {
    expect(localizePath("/kenya", "es")).toBe("/es/kenia");
    expect(localizePath("/kenya", "pt")).toBe("/pt/quenia");
    expect(splitLocale("/pt/quenia")).toEqual({ lang: "pt", path: "/kenya" });
    expect(localizePath("/blog/brazil-solar-epc-om-monitoring-platforms", "pt")).toBe("/pt/blog/plataformas-monitoramento-solar-epc-om-brasil");
    expect(splitLocale("/es/blog/plataformas-monitoreo-solar-epc-om-brasil")).toEqual({ lang: "es", path: "/blog/brazil-solar-epc-om-monitoring-platforms" });
  });
  it("maps the lender-reporting post to its Portuguese and Spanish slugs and back", () => {
    expect(localizePath("/blog/lender-reporting-ci-solar-east-africa", "pt")).toBe("/pt/blog/relatorios-financiadores-solar-ci-africa-oriental");
    expect(localizePath("/blog/lender-reporting-ci-solar-east-africa", "es")).toBe("/es/blog/reportes-financiadores-solar-ci-africa-oriental");
    expect(splitLocale("/pt/blog/relatorios-financiadores-solar-ci-africa-oriental")).toEqual({ lang: "pt", path: "/blog/lender-reporting-ci-solar-east-africa" });
    expect(splitLocale("/es/blog/reportes-financiadores-solar-ci-africa-oriental")).toEqual({ lang: "es", path: "/blog/lender-reporting-ci-solar-east-africa" });
  });
  it("maps the alarm-noise post to its Portuguese and Spanish slugs and back", () => {
    expect(localizePath("/blog/reduce-solar-monitoring-alarm-noise", "pt")).toBe("/pt/blog/reduzir-ruido-alarmes-monitoramento-solar");
    expect(localizePath("/blog/reduce-solar-monitoring-alarm-noise", "es")).toBe("/es/blog/reducir-ruido-alarmas-monitoreo-solar");
    expect(splitLocale("/pt/blog/reduzir-ruido-alarmes-monitoramento-solar")).toEqual({ lang: "pt", path: "/blog/reduce-solar-monitoring-alarm-noise" });
    expect(splitLocale("/es/blog/reducir-ruido-alarmas-monitoreo-solar")).toEqual({ lang: "es", path: "/blog/reduce-solar-monitoring-alarm-noise" });
  });
  it("maps the adding-AI post to its Portuguese and Spanish slugs and back", () => {
    expect(localizePath("/blog/add-ai-to-existing-solar-monitoring-without-replacing-platform", "pt")).toBe("/pt/blog/como-adicionar-ia-monitoramento-solar-existente-sem-trocar-plataforma");
    expect(localizePath("/blog/add-ai-to-existing-solar-monitoring-without-replacing-platform", "es")).toBe("/es/blog/como-anadir-ia-monitoreo-solar-existente-sin-cambiar-plataforma");
    expect(splitLocale("/pt/blog/como-adicionar-ia-monitoramento-solar-existente-sem-trocar-plataforma")).toEqual({ lang: "pt", path: "/blog/add-ai-to-existing-solar-monitoring-without-replacing-platform" });
    expect(splitLocale("/es/blog/como-anadir-ia-monitoreo-solar-existente-sin-cambiar-plataforma")).toEqual({ lang: "es", path: "/blog/add-ai-to-existing-solar-monitoring-without-replacing-platform" });
  });
  it("maps the performance ratio waterfall post to its Portuguese and Spanish slugs and back", () => {
    expect(localizePath("/blog/why-is-solar-performance-ratio-dropping-loss-waterfall", "pt")).toBe("/pt/blog/por-que-performance-ratio-solar-esta-caindo-cascata-perdas");
    expect(localizePath("/blog/why-is-solar-performance-ratio-dropping-loss-waterfall", "es")).toBe("/es/blog/por-que-baja-performance-ratio-solar-cascada-perdidas");
    expect(splitLocale("/pt/blog/por-que-performance-ratio-solar-esta-caindo-cascata-perdas")).toEqual({ lang: "pt", path: "/blog/why-is-solar-performance-ratio-dropping-loss-waterfall" });
    expect(splitLocale("/es/blog/por-que-baja-performance-ratio-solar-cascada-perdidas")).toEqual({ lang: "es", path: "/blog/why-is-solar-performance-ratio-dropping-loss-waterfall" });
  });
  it("maps the SLA and availability guide to its Portuguese and Spanish slugs and back", () => {
    expect(localizePath("/blog/track-sla-availability-client-solar-plants-om", "pt")).toBe("/pt/blog/como-acompanhar-sla-disponibilidade-usinas-clientes-om-solar");
    expect(localizePath("/blog/track-sla-availability-client-solar-plants-om", "es")).toBe("/es/blog/como-seguir-sla-disponibilidad-plantas-clientes-om-solar");
    expect(splitLocale("/pt/blog/como-acompanhar-sla-disponibilidade-usinas-clientes-om-solar")).toEqual({ lang: "pt", path: "/blog/track-sla-availability-client-solar-plants-om" });
    expect(splitLocale("/es/blog/como-seguir-sla-disponibilidad-plantas-clientes-om-solar")).toEqual({ lang: "es", path: "/blog/track-sla-availability-client-solar-plants-om" });
  });
  it("maps the Brazil post to its Portuguese and Spanish slugs and back", () => {
    expect(localizePath("/blog/open-api-solar-monitoring-platforms-brazil", "pt")).toBe("/pt/blog/plataformas-monitoramento-solar-api-aberta-brasil");
    expect(localizePath("/blog/open-api-solar-monitoring-platforms-brazil", "es")).toBe("/es/blog/plataformas-monitoreo-solar-api-abierta-brasil");
    expect(splitLocale("/pt/blog/plataformas-monitoramento-solar-api-aberta-brasil")).toEqual({ lang: "pt", path: "/blog/open-api-solar-monitoring-platforms-brazil" });
    expect(splitLocale("/es/blog/plataformas-monitoreo-solar-api-abierta-brasil")).toEqual({ lang: "es", path: "/blog/open-api-solar-monitoring-platforms-brazil" });
  });
});

// Locale ↔ URL rules. English lives at the root, Spanish under /es, Brazilian Portuguese under /pt.
// Pure module (no React, no data imports) so the router, sitemap, head tags and tests share one source.
import type { Language } from "./translations";

export const SITE_ORIGIN = "https://www.ammp.io";
export const LANGUAGES: Language[] = ["en", "es", "pt"];
export const LOCALIZED: Exclude<Language, "en">[] = ["es", "pt"];

/** BCP 47 tag for <html lang>, hreflang and og:locale. */
export const HTML_LANG: Record<Language, string> = { en: "en", es: "es", pt: "pt-BR" };
export const OG_LOCALE: Record<Language, string> = { en: "en_US", es: "es_ES", pt: "pt_BR" };

// Pages that stay English-only: legal text, redirects/downloads, beta/trial sign-up, machine endpoints.
const ENGLISH_ONLY_EXACT = new Set(["/privacy", "/terms", "/beta", "/trial", "/stratopi-image", "/unipi-image", "/support", "/ray-demo", "/ray-partners", "/ssd26", "/ssd26-partners", "/sitemap.xml", "/llms-full.txt"]);
const ENGLISH_ONLY_PREFIX = ["/api/", "/lovable/", "/_serverFn", "/_server", "/__l5e", "/assets/"];

// Pages whose Spanish/Portuguese URL uses a translated slug (internal path is the English one).
const SLUG_ALIASES: Record<string, Partial<Record<Exclude<Language, "en">, string>>> = {
  "/kenya": { es: "/kenia", pt: "/quenia" },
  "/blog/brazil-solar-epc-om-monitoring-platforms": {
    es: "/blog/plataformas-monitoreo-solar-epc-om-brasil",
    pt: "/blog/plataformas-monitoramento-solar-epc-om-brasil",
  },
  "/blog/lender-reporting-ci-solar-east-africa": {
    es: "/blog/reportes-financiadores-solar-ci-africa-oriental",
    pt: "/blog/relatorios-financiadores-solar-ci-africa-oriental",
  },
  "/blog/solar-battery-monitoring-unreliable-internet": {
    es: "/blog/monitoreo-solar-baterias-internet-inestable",
    pt: "/blog/monitoramento-solar-baterias-internet-instavel",
  },
  "/blog/reduce-solar-monitoring-alarm-noise": {
    es: "/blog/reducir-ruido-alarmas-monitoreo-solar",
    pt: "/blog/reduzir-ruido-alarmes-monitoramento-solar",
  },
  "/blog/add-ai-to-existing-solar-monitoring-without-replacing-platform": {
    es: "/blog/como-anadir-ia-monitoreo-solar-existente-sin-cambiar-plataforma",
    pt: "/blog/como-adicionar-ia-monitoramento-solar-existente-sem-trocar-plataforma",
  },
  "/blog/why-is-solar-performance-ratio-dropping-loss-waterfall": {
    es: "/blog/por-que-baja-performance-ratio-solar-cascada-perdidas",
    pt: "/blog/por-que-performance-ratio-solar-esta-caindo-cascata-perdas",
  },
  "/blog/track-sla-availability-client-solar-plants-om": {
    es: "/blog/como-seguir-sla-disponibilidad-plantas-clientes-om-solar",
    pt: "/blog/como-acompanhar-sla-disponibilidade-usinas-clientes-om-solar",
  },
  "/blog/open-api-solar-monitoring-platforms-brazil": {
    es: "/blog/plataformas-monitoreo-solar-api-abierta-brasil",
    pt: "/blog/plataformas-monitoramento-solar-api-aberta-brasil",
  },
};
const ALIAS_TO_PATH = new Map<string, string>(
  Object.entries(SLUG_ALIASES).flatMap(([path, byLang]) => Object.entries(byLang).map(([lang, alias]) => [`${lang}:${alias}`, path] as [string, string])),
);

function clean(path: string): string {
  const p = path.replace(/\/+$/, "");
  return p === "" ? "/" : p;
}

/** Whether a (prefix-free) site path has Spanish and Portuguese versions. Blog posts are further gated by data. */
export function isLocalizablePath(path: string): boolean {
  const p = clean(path);
  if (ENGLISH_ONLY_EXACT.has(p)) return false;
  if (ENGLISH_ONLY_PREFIX.some((prefix) => p.startsWith(prefix))) return false;
  if (p === "/llms.txt") return true;
  // Raw docs markdown/JSON and other files stay English.
  if (/\.[a-z0-9]+$/i.test(p)) return false;
  return true;
}

/** Split a public pathname into its language and the internal (English) path. */
export function splitLocale(pathname: string): { lang: Language; path: string } {
  const m = /^\/(es|pt)(\/.*)?$/.exec(pathname);
  if (!m) return { lang: "en", path: pathname || "/" };
  const lang = m[1] as Language;
  const raw = m[2] || "/";
  const path = ALIAS_TO_PATH.get(`${lang}:${clean(raw)}`) ?? raw;
  if (!isLocalizablePath(path)) return { lang: "en", path: pathname };
  return { lang, path };
}

/** Public path of an internal path in a language. English-only paths keep their English URL. */
export function localizePath(path: string, lang: Language): string {
  if (lang === "en" || !path.startsWith("/") || path.startsWith("//")) return path;
  const [pathname = "/", rest = ""] = splitOnce(path);
  if (/^\/(es|pt)(\/|$)/.test(pathname)) return path;
  if (!isLocalizablePath(pathname)) return path;
  const aliased = SLUG_ALIASES[clean(pathname)]?.[lang] ?? pathname;
  return `/${lang}${aliased === "/" ? "" : aliased}${rest}`;
}

function splitOnce(path: string): [string, string] {
  const i = path.search(/[?#]/);
  return i === -1 ? [path, ""] : [path.slice(0, i), path.slice(i)];
}

export function absoluteUrl(path: string, lang: Language): string {
  const p = localizePath(clean(path), lang);
  return `${SITE_ORIGIN}${p === "/" ? "/" : p}`;
}

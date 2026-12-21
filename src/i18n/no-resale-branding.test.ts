// Static scan always runs; rendered checks need the dev server: SSR_BASE_URL=http://localhost:8080 bunx vitest run src/i18n/no-resale-branding.test.ts
import { readdirSync, readFileSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { RESALE_BRANDING } from "./resale-branding-pattern";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const BASE = process.env["SSR_BASE_URL"];
const TEXT = new Set([".ts", ".tsx", ".md", ".txt", ".json", ".html", ".yml", ".yaml", ".xml"]);
// Dotted dictionary identifiers such as "compare.feat.whiteLabel" are internal names, never shown to visitors.
const IDENTIFIER_KEY = /"[A-Za-z0-9]+(?:\.[A-Za-z0-9]+)+"\s*:/g;

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const path = join(dir, e.name);
    if (e.isDirectory()) return files(path);
    if (/\.test\.tsx?$/.test(e.name) || e.name === "resale-branding-pattern.ts") return [];
    return TEXT.has(extname(e.name)) ? [path] : [];
  });
}

describe("resale-branding wording", () => {
  it("recognises every variant in English, Spanish and Portuguese", () => {
    for (const bad of ["White-label options", "white label", "white-labeled", "white-labelled", "whitelabel", "Marca blanca", "marca-branca", "informes de marca blanca"]) {
      expect(bad).toMatch(RESALE_BRANDING);
    }
    for (const ok of ["Client reports", "Informes para clientes", "Relatórios para clientes", "white paper", "marca própria"]) {
      expect(ok).not.toMatch(RESALE_BRANDING);
    }
  });

  it("appears nowhere in site copy, dictionaries, FAQ data, docs or public files", () => {
    const hits: string[] = [];
    for (const dir of ["src", "content", "public"]) {
      for (const file of files(join(ROOT, dir))) {
        readFileSync(file, "utf8").split("\n").forEach((line, i) => {
          if (RESALE_BRANDING.test(line.replace(IDENTIFIER_KEY, ":"))) hits.push(`${relative(ROOT, file)}:${i + 1}`);
        });
      }
    }
    expect(hits).toEqual([]);
  });
});

describe.skipIf(!BASE)("rendered pages and AI-facing files", () => {
  const paths = ["/llms.txt", "/es/llms.txt", "/pt/llms.txt", "/llms-full.txt"];
  for (const lang of ["", "/es", "/pt"]) for (const p of ["/faq", "/brazil", "/product", "/pricing", "/us", "/compare/vendor-portals"]) paths.push(`${lang}${p}`);

  it.each(paths)("%s contains no resale-branding wording", async (path) => {
    const res = await fetch(`${BASE}${path}`);
    expect(res.status).toBe(200);
    expect((await res.text()).match(RESALE_BRANDING)?.[0]).toBeUndefined();
  });

  it("FAQ headline reads naturally in every language", async () => {
    for (const [path, h1] of [["/faq", "Frequently asked questions."], ["/es/faq", "Preguntas frecuentes."], ["/pt/faq", "Perguntas frequentes."]] as const) {
      const html = await (await fetch(`${BASE}${path}`)).text();
      const text = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(html)?.[1]?.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
      expect(text, path).toBe(h1);
    }
  });
});

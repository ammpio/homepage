import { readdirSync, readFileSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { sources } from "./dictionaries";
import { contactTranslations } from "./translations/contact";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const EMAIL = /\b[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}\b/gi;
const AMMP_EMAIL = /\b[a-z0-9._%+-]+@ammp\.io\b/gi;
const REAL_AMMP_EMAILS = new Set([
  "contact@ammp.io",
  "hendrik.broering@ammp.io",
  "sales@ammp.io",
  "support@ammp.io",
]);
const TEXT_EXTENSIONS = new Set([".css", ".html", ".js", ".json", ".jsx", ".md", ".svg", ".ts", ".tsx", ".txt", ".xml", ".yaml", ".yml"]);

type Dictionary = Record<"es" | "pt", Record<string, string>>;

function emails(value: string, pattern: RegExp = EMAIL): string[] {
  return [...new Set((value.match(pattern) ?? []).map((address) => address.toLowerCase()))].sort();
}

function textFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return textFiles(path);
    return TEXT_EXTENSIONS.has(extname(entry.name)) ? [path] : [];
  });
}

describe("email addresses in localized content", () => {
  it("keeps every email address unchanged in exact-match Spanish and Portuguese translations", () => {
    for (const dictionary of sources as Dictionary[]) {
      for (const lang of ["es", "pt"] as const) {
        for (const [english, translated] of Object.entries(dictionary[lang])) {
          if (!english.includes("@") && !translated.includes("@")) continue;
          expect(emails(translated), `${lang} translation of: ${english}`).toEqual(emails(english));
        }
      }
    }
  });

  it("keeps email placeholders unchanged in keyed contact translations", () => {
    for (const lang of ["es", "pt"] as const) {
      for (const [key, english] of Object.entries(contactTranslations.en)) {
        const translated = contactTranslations[lang][key];
        if (!english.includes("@") && !translated?.includes("@")) continue;
        expect(translated, `${lang} contact translation: ${key}`).toBeDefined();
        expect(emails(translated ?? ""), `${lang} contact translation: ${key}`).toEqual(emails(english));
      }
    }
  });

  it("allows only real AMMP addresses anywhere in site source and content", () => {
    const invalid: string[] = [];
    for (const directory of ["src", "content", "public"]) {
      for (const file of textFiles(join(ROOT, directory))) {
        for (const address of emails(readFileSync(file, "utf8"), AMMP_EMAIL)) {
          if (!REAL_AMMP_EMAILS.has(address)) invalid.push(`${relative(ROOT, file)}: ${address}`);
        }
      }
    }
    expect(invalid).toEqual([]);
  });
});

import { beforeAll, describe, expect, it } from "vitest";
import { COMPARE_HEADS } from "./compare-heads";
import { SA_BILLING, SA_BILLING_FAQ, SOLARZ_BOTH, SOLARZ_CRITERIA, SOLARZ_DAY, SOLARZ_FAQ, SOLARZ_FITS, SOLARZ_KINDS, SOLARZ_OFFERS, SOLARZ_TABLE } from "./solarz";
import { EPC_AMMP_FIT, EPC_CONTROL_LAYER, EPC_CRITERIA, EPC_FAQ, EPC_PLATFORMS } from "./om-epc-compare";
import { translateLong } from "@/i18n/head";
import { loadDictionaries } from "@/i18n/translate";

beforeAll(() => loadDictionaries());

const LANGS = ["en", "es", "pt"] as const;

describe("comparison guide titles and descriptions", () => {
  it("keeps every title within 60 characters in English, Spanish and Portuguese", () => {
    const tooLong: string[] = [];
    for (const [page, head] of Object.entries(COMPARE_HEADS)) {
      if (page === "home") continue; // the homepage title keeps its longer brand wording by user decision
      for (const lang of LANGS) {
        const title = translateLong(lang, head.title);
        if (title.length > 60) tooLong.push(`${page} ${lang} (${title.length}): ${title}`);
      }
    }
    expect(tooLong).toEqual([]);
  });

  it("keeps every description within 155 characters in English, Spanish and Portuguese", () => {
    const tooLong: string[] = [];
    for (const [page, head] of Object.entries(COMPARE_HEADS)) {
      for (const lang of LANGS) {
        const description = translateLong(lang, head.description);
        if (description.length > 155) tooLong.push(`${page} ${lang} (${description.length}): ${description}`);
      }
    }
    expect(tooLong).toEqual([]);
  });

  it("translates every new title and description", () => {
    for (const [page, head] of Object.entries(COMPARE_HEADS)) {
      for (const lang of ["es", "pt"] as const) {
        expect(translateLong(lang, head.title), `${page} ${lang} title`).not.toBe(head.title);
        expect(translateLong(lang, head.description), `${page} ${lang} description`).not.toBe(head.description);
      }
    }
  });
});

describe("SolarZ alternatives page", () => {
  it("repeats no branding terms or prices from SolarZ's site and claims no brand outside our integrations list", () => {
    const text = JSON.stringify([SOLARZ_OFFERS, SOLARZ_FITS, SOLARZ_TABLE, SOLARZ_FAQ, SOLARZ_DAY, SOLARZ_BOTH, SOLARZ_CRITERIA, SOLARZ_KINDS]);
    expect(text).not.toMatch(/white.?label|R\$|€|\bWEG\b|Canadian|\bBYD\b/i);
  });
  it("marks what SolarZ's website does not state instead of claiming it is missing", () => {
    for (const row of SOLARZ_TABLE) expect(row.solarz).not.toMatch(/\b(no|none|lacks|missing|cannot|can't)\b/i);
  });
});

describe("South Africa PPA billing section", () => {
  it("makes no branding claim and no load-shedding billing claim", () => {
    const text = JSON.stringify([SA_BILLING, SA_BILLING_FAQ]);
    expect(text).not.toMatch(/branding|white.?label|load.?shedding/i);
  });
});

describe("EPC comparison page", () => {
  it("does not target asset management: that topic belongs to the asset management page", () => {
    const text = [
      COMPARE_HEADS.epc.title,
      COMPARE_HEADS.epc.description,
      ...EPC_PLATFORMS.flatMap((p) => [p.name, p.description, p.fits]),
      ...EPC_CRITERIA.flatMap((c) => [c.title, c.text]),
      ...EPC_AMMP_FIT.flatMap((c) => [c.title, c.text]),
      ...EPC_CONTROL_LAYER.flatMap((c) => [c.title, c.text]),
      ...EPC_FAQ.flatMap((f) => [f.q, String(f.a)]),
    ].join("\n");
    expect(text).not.toMatch(/asset (performance )?management/i);
  });
});

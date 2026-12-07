import { describe, expect, it } from "vitest";
import { DEFINITION, organizationJsonLd, llmsTxt } from "./ammp-facts";
import { FAQ_WHAT_IS_AMMP, FAQ_GROUPS, HOME_FAQ } from "./faq";
import { localizedLlmsTxt } from "@/lib/llms-localized";
import { batch10Translations } from "@/i18n/batch10-translations";

describe("brand definition", () => {
  it("is the approved sentence", () => {
    expect(DEFINITION).toBe(
      "AMMP (AMMP Technologies B.V.) is a Netherlands-based software company whose platform monitors and manages solar, battery, hybrid, wind and genset portfolios.",
    );
  });

  it("is word for word the same in the FAQ, Organization schema and llms.txt", () => {
    expect(FAQ_WHAT_IS_AMMP.a.startsWith(`${DEFINITION} `)).toBe(true);
    expect(organizationJsonLd().description).toBe(DEFINITION);
    expect(llmsTxt()).toContain(`> ${DEFINITION}`);
    expect(HOME_FAQ).toContain(FAQ_WHAT_IS_AMMP);
    expect(FAQ_GROUPS.flatMap((g) => g.items)).toContain(FAQ_WHAT_IS_AMMP);
  });

  it("names the legal entity and alternate names without Wikidata", () => {
    const org = organizationJsonLd();
    expect(org.legalName).toBe("AMMP Technologies B.V.");
    expect(org.alternateName).toEqual(["AMMP", "AMMP Technologies"]);
    expect(org.sameAs.join(" ")).not.toMatch(/wikidata/i);
  });

  it("uses the same translated sentence in the es/pt FAQ answer and llms.txt", () => {
    for (const lang of ["es", "pt"] as const) {
      const sentence = batch10Translations[lang][DEFINITION] ?? "";
      expect(sentence.length).toBeGreaterThan(0);
      expect(batch10Translations[lang][FAQ_WHAT_IS_AMMP.a]?.startsWith(`${sentence} `)).toBe(true);
      expect(localizedLlmsTxt(lang, false)).toContain(`> ${sentence}`);
    }
  });
});

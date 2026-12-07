// Brand identity shared by every page (root Organization JSON-LD). Kept tiny: __root imports it, so it ships with every page.
export const SITE = "https://www.ammp.io";

/** One-sentence brand definition. Must stay word for word identical on /about, /faq, the "What is AMMP?" FAQ, Organization JSON-LD and llms.txt. */
export const DEFINITION =
  "AMMP (AMMP Technologies B.V.) is a Netherlands-based software company whose platform monitors and manages solar, battery, hybrid, wind and genset portfolios.";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE}/#organization`,
    name: "AMMP Technologies B.V.",
    legalName: "AMMP Technologies B.V.",
    alternateName: ["AMMP", "AMMP Technologies"],
    description: DEFINITION,
    url: SITE,
    logo: `${SITE}/apple-touch-icon.png`,
    sameAs: ["https://www.linkedin.com/company/ammptechnologies"],
    contactPoint: { "@type": "ContactPoint", contactType: "sales", email: "sales@ammp.io" },
  };
}

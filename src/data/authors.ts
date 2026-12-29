// Blog bylines and real "last updated" dates. One source for visible text and JSON-LD.
import type { Language } from "@/i18n/translations";
export type Author = { id: string; name: string; jobTitle: string; url: string; bio: string };

export const AUTHORS: Record<"andreas" | "svet", Author> = {
  andreas: { id: "andreas", name: "Andreas Lehner", jobTitle: "CCO", url: "https://www.linkedin.com/in/lehnerandreas/", bio: "Andreas leads commercial work at AMMP, helping asset owners and O&M teams monitor solar and storage portfolios." },
  svet: { id: "svet", name: "Svet Bajlekov", jobTitle: "CEO & Co-Founder", url: "https://www.linkedin.com/in/bajlekov/", bio: "Svet co-founded AMMP and leads the company as CEO, with a focus on product and how AI agents work alongside renewable energy teams." },
};

const POST_AUTHOR: Record<string, keyof typeof AUTHORS> = {
  "solar-battery-monitoring-unreliable-internet": "andreas",
  "lender-reporting-ci-solar-east-africa": "andreas",
  "reduce-solar-monitoring-alarm-noise": "andreas",
  "add-ai-to-existing-solar-monitoring-without-replacing-platform": "andreas",
  "why-is-solar-performance-ratio-dropping-loss-waterfall": "andreas",
  "track-sla-availability-client-solar-plants-om": "andreas",
  "solar-eaas-monitoring-billing-nigeria-kenya": "andreas",
  "us-open-api-solar-battery-monitoring-platforms": "andreas",
  "uk-solar-installer-monitoring-software": "andreas",
  "south-africa-epc-monitoring-after-handover": "andreas",
  "south-africa-wheeling-solar-monitoring": "andreas",
  "how-to-monitor-batteries-commercial-solar": "andreas",
  "calculate-solar-savings-ppa-customers": "andreas",
  "migrate-solar-monitoring-platform-historical-data": "andreas",
  "brazil-solar-epc-om-monitoring-platforms": "andreas",
  "meet-ray": "svet",
  "introducing-ammp-os": "svet",
  "cyber-secure-infrastructure": "svet",
  "data-flowing-wrong-way": "svet",
  "decentralized-energy-systems": "svet",
  "mcp-server-beta": "andreas",
  "fragmented-monitoring-costs": "andreas",
  "battery-monitoring-cheat-sheet": "andreas",
  "white-paper-ammp-accure": "andreas",
  "solar-irradiance-research": "andreas",
  "monitoring-solution-selection-guide": "andreas",
  "commercial-solar-portfolio-monitoring-software": "andreas",
  "multi-brand-solar-monitoring-checklist": "andreas",
  "rank-solar-alarms-by-revenue-risk": "andreas",
  "solar-investor-reports-with-ai": "andreas",
  "automated-ppa-billing-solar": "andreas",
  "track-solar-ppa-performance-guarantees": "andreas",
  "solar-investor-reporting-tools-compared": "andreas",
  "monitor-solar-battery-backup-load-shedding-south-africa": "andreas",
  "why-is-my-solar-portfolio-underperforming": "andreas",
  "calculate-performance-ratio-solar-portfolio": "andreas",
  "detect-inverter-faults-early-reduce-truck-rolls": "andreas",
  "can-claude-chatgpt-analyse-solar-monitoring-data": "andreas",
  "solar-battery-alerts-microsoft-teams-slack": "andreas",
  "svet-engineering-with-ai-podcast-agents-in-slack": "andreas",
  "single-player-ai-teams": "svet",
  "audit-om-contractor-sla-compliance": "andreas",
  "solar-monitoring-data-warehouse-api": "andreas",
  "solar-monitoring-software-rfp-checklist": "andreas",
  "benchmark-solar-portfolio-p50-energy-yield-reports": "andreas",
  "open-api-solar-monitoring-platforms-brazil": "andreas",
  "germany-multi-brand-pv-portfolio-monitoring": "andreas",
  "uk-solar-bess-monitoring-platform-checklist": "andreas",
  "solar-ppa-guarantee-exceptions": "andreas",
  "solar-monitoring-africa-nigeria-kenya-south-africa": "andreas",
};

/** Named author, or undefined when the post is credited to AMMP as the organisation. */
export function postAuthor(slug: string): Author | undefined {
  const id = POST_AUTHOR[slug];
  return id ? AUTHORS[id] : undefined;
}

/** Real last-edit dates; posts never edited after publishing are absent. */
export const POST_UPDATED: Record<string, string> = {
  "calculate-performance-ratio-solar-portfolio": "2026-12-21",
  "solar-monitoring-africa-nigeria-kenya-south-africa": "2026-12-01",
  "benchmark-solar-portfolio-p50-energy-yield-reports": "2026-11-24",
  "rank-solar-alarms-by-revenue-risk": "2026-12-23",
  "solar-investor-reports-with-ai": "2026-10-28",
  "automated-ppa-billing-solar": "2026-10-28",
  "track-solar-ppa-performance-guarantees": "2026-10-28",
  "solar-investor-reporting-tools-compared": "2026-10-29",
  "monitor-solar-battery-backup-load-shedding-south-africa": "2026-10-28",
  "meet-ray": "2026-10-22",
  "mcp-server-beta": "2026-10-26",
  "sps-africa": "2026-10-22",
  "monitoring-solution-selection-guide": "2026-10-22",
};

export const PAGE_UPDATED = { product: "2026-10-22", pricing: "2026-10-22", faq: "2026-12-07", compare: "2026-12-16", guides: "2026-12-21", southAfrica: "2026-12-21", solarz: "2026-12-21", commercial: "2026-12-29", asset: "2026-12-29", powerFactors: "2026-12-29" } as const;

const DATE_LOCALE: Record<Language, string> = { en: "en-GB", es: "es-ES", pt: "pt-BR" };

export function formatDate(iso: string, language: Language = "en") {
  return new Date(iso).toLocaleDateString(DATE_LOCALE[language], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

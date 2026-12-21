// Titles and meta descriptions for the comparison guides and the homepage, kept in one place so src/data/compare-heads.test.ts can check their length in en/es/pt.
// Titles stay within 60 characters and descriptions within 155 (the homepage title is exempt by user decision).
export const COMPARE_HEADS = {
  om: { title: "Best solar O&M software and platforms compared — AMMP", description: "The best O&M solutions for solar and battery portfolios, compared on SLA tracking, preventive maintenance, ticketing, alerts, reporting and data access." },
  epc: { title: "Monitoring software for solar EPCs and ESCOs — AMMP", description: "For solar EPCs and ESCOs: commissioning checks, handover to the owner or O&M team, and the warranty and performance-guarantee period. Six criteria." },
  commercial: { title: "Commercial solar monitoring: C&I vendors compared — AMMP", description: "Which vendor offers the best monitoring for C&I solar installations? Seven options compared on brand coverage, KPIs, alerts, reports, SLAs and data access." },
  bess: { title: "Best BESS software: monitoring vs EMS and dispatch — AMMP", description: "Which BESS software do you need? Monitoring and analytics, energy management (EMS) and dispatch, or modelling: what each does and where AMMP fits." },
  asset: { title: "Best solar asset management software in 2026 — AMMP", description: "Eight criteria for solar asset management software: multi-brand data, IEC 61724 KPIs, SLA tracking, PPA and investor reporting, AI and data access." },
  solarz: { title: "SolarZ alternatives for EPCs and O&M in Brazil — AMMP", description: "AMMP and SolarZ compared for Brazilian EPCs and O&M companies: brand coverage, normalised data, alerts, SLA evidence, reports, API and data ownership." },
  southAfrica: { title: "AMMP South Africa — Solar and battery monitoring", description: "Solar and battery monitoring for load-shedding backup sites, with 1,000+ South African tariffs and time-of-use battery checks by Ray." },
  home: { title: "AMMP Technologies — Solar and renewable asset management software with AI", description: "Monitoring and asset management software for C&I solar and storage portfolios: 30+ integrations, 10,000+ sites in 30+ countries, and Ray, your AI coworker." },
} as const;

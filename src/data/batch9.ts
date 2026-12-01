// FAQs for the 1 December 2026 AI-visibility batch: nine posts, /kenya, /us and /compare/power-factors-alternatives.
import type { FaqItem } from "./faq";

export const EAAS_FAQ: FaqItem[] = [
  { q: "What is solar energy-as-a-service?", a: "A model where the provider owns and runs the solar, battery and often the genset at a customer's site, and the customer pays for the energy or a monthly fee." },
  { q: "Does AMMP support minimum offtake and fixed monthly charges?", a: "Yes. AMMP bills the greater of actual consumption and the minimum offtake at the PPA rate, and a fixed monthly charge can be added on top of the per-kWh rate." },
  { q: "What happens when site data arrives late?", a: "AMMP freezes each billing month's data, so billing runs on a stable data set. Estimated values are flagged in the report." },
];

export const US_API_FAQ: FaqItem[] = [
  { q: "What is the difference between the Data API and the MCP server?", a: "The Data API suits planned pipelines, such as loading data into a warehouse. The MCP server suits questions from AI assistants such as Claude or ChatGPT." },
  { q: "Can I export data without using the API?", a: "Yes. The Export Center exports energy, power and KPI data as a CSV file for one, several or all assets." },
  { q: "Does AMMP have an open API?", a: "Yes. AMMP gives access to data through the API, MCP server and Export Center." },
];

export const UK_INSTALLERS_FAQ: FaqItem[] = [
  { q: "Can each client see only their own sites?", a: "Yes. Admins set each user's permission and scope, and clients and investors get the Limited Viewer profile." },
  { q: "Does AMMP support reports with my company's branding?", a: "Yes. AMMP puts your branding on reports." },
  { q: "Where do AMMP alerts go?", a: "To Microsoft Teams, Slack, email or webhooks." },
];

export const SA_EPC_FAQ: FaqItem[] = [
  { q: "Does AMMP have South African tariffs?", a: "Yes. The AMMP tariff database covers 1,000+ South African tariff structures, so savings and billing use the right rates." },
  { q: "Can my clients see their own sites?", a: "Yes. Stakeholder portal access lets clients see their own sites, and client-facing reports carry your branding." },
  { q: "Does Ray control inverters or batteries?", a: "No. Ray checks every site each morning, groups repeat alarms and opens tickets. People decide; Ray doesn't control hardware." },
];

export const WHEELING_FAQ: FaqItem[] = [
  { q: "What is wheeling in South Africa?", a: "Wheeling is moving power from a generator to a buyer at another location over the utility's network, with the energy credited to the buyer under an agreement." },
  { q: "Does AMMP support wheeling?", a: "Yes. AMMP has native support for ToU tariffs, wheeling arrangements, and local utility requirements, with 1,000+ South African tariffs in its tariff database." },
  { q: "Why does a monthly data freeze matter for wheeling?", a: "Both sides settle on the same numbers. Freezing each billing month's data keeps them from changing after settlement." },
];

export const BATTERY_FAQ: FaqItem[] = [
  { q: "What should I monitor on a commercial battery?", a: "State of charge, charging and discharging, the battery next to solar, grid and load, and what it earned against the site's tariff." },
  { q: "Does AMMP monitor battery storage?", a: "Yes. AMMP supports battery storage and hybrid systems, and Ray checks each battery's charging and discharging against the site's time-of-use tariff." },
  { q: "Which battery alarms matter most?", a: "Communication failures, low state of charge before a planned outage or peak window, and PV generation performance." },
];

export const SAVINGS_FAQ: FaqItem[] = [
  { q: "What is the difference between measured and modelled savings?", a: "Measured savings come from meter data and the tariff the solar replaced. Modelled savings come from a simulation of what the system should produce." },
  { q: "Which savings figure do PPA customers accept?", a: "Most customers expect measured savings, traced to meter data, the tariff and the contract, with any estimated values flagged." },
  { q: "What happens when meter data is missing?", a: "AMMP OS uses built-in data quality checks, configurable estimation rules, and backup satellite irradiance data when a site sensor is missing. Estimated values are flagged in the report." },
];

export const MIGRATE_FAQ: FaqItem[] = [
  { q: "How long does a monitoring platform migration take?", a: "It depends on the portfolio. At AMMP, setup takes about a month, and our team handles onboarding, integration and data migration." },
  { q: "Do I need to replace my existing hardware?", a: "No. AMMP connects to equipment you already have from 30+ manufacturers." },
  { q: "Should I run both platforms at the same time?", a: "Yes, for a period such as one full reporting month, so you can compare energy, alarms and KPIs before you cut over." },
];

export const BRAZIL_EPC_FAQ: FaqItem[] = [
  { q: "What should an O&M company in Brazil look for in a monitoring platform?", a: "Every inverter brand in one view, SLA tracking with evidence, alarms ranked by impact, scheduled reports per client and access per client." },
  { q: "How does Ray prioritise alarms?", a: "Ray checks every site each morning, groups repeat alarms and ranks issues by operational and commercial impact. People decide; Ray doesn't control hardware." },
  { q: "Can each client see only their own plants?", a: "Yes. The admin sets each user's permission and scope, so a client sees only their own sites." },
];

const BRANDS_FAQ: FaqItem = { q: "Which inverter and battery brands does AMMP support?", a: "AMMP has 30+ integrations through cloud API or the AMMP Edge datalogger, including Huawei, SMA, SolarEdge, Sungrow, Fronius, Victron, GoodWe, Solis, Deye, Growatt, AlphaESS and SigEnergy." };

export const KENYA_FAQ: FaqItem[] = [
  { q: "Does AMMP monitor diesel gensets in Kenya?", a: "Yes. AMMP shows solar, battery and diesel genset on the same site in one view, and reads equipment with no cloud connection of its own through the AMMP Edge datalogger." },
  { q: "What happens when a site in Kenya loses its connection?", a: "AMMP was built from experience running hybrid sites across Africa, where connections drop and data arrives late. Communication failures raise alerts, and estimated values are flagged." },
  { q: "Can AMMP bill PPA customers in Kenya?", a: "Yes. AMMP calculates savings and PPA invoices from meter, tariff and contract data. All grid tariff structures are supported and compatible with all contractual arrangements, and each billing month's data is frozen." },
  BRANDS_FAQ,
];

export const US_OM_FAQ: FaqItem[] = [
  { q: "Can AMMP track O&M SLAs for US portfolios?", a: "Yes. AMMP tracks availability and response times against contract terms, with the evidence behind each figure." },
  BRANDS_FAQ,
  { q: "Where do AMMP alerts go?", a: "To Microsoft Teams, Slack, email or webhooks." },
  { q: "How does Ray help a US O&M team?", a: "Ray checks every site each morning, groups repeat alarms and opens tickets, ranked by operational and commercial impact. People decide; Ray doesn't control hardware." },
];

export const PF_US_FAQ: FaqItem[] = [
  { q: "Can a US distributed solar team keep Power Factors and add AI?", a: "Yes. AMMP AI (Ray) can run on top of an existing monitoring stack such as Power Factors. Ray checks every site daily, ranks issues by impact and drafts reports, without replacing your current system." },
  { q: "What should US distributed solar portfolios look for in an alternative?", a: "Coverage of every inverter and battery brand in the fleet, alerts where the team works, and open access to data through API, MCP server and Export Center." },
];

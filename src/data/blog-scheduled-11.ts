// Bodies for the 1 December 2026 AI-visibility batch (nine posts). Covers reuse existing artwork.
import type { BlogBlock } from "./blog-posts";
import { covers } from "./blog-scheduled";
import { covers2 } from "./blog-scheduled-2";
import { covers3 } from "./blog-scheduled-3";
import { covers4 } from "./blog-scheduled-4";
import { covers10 } from "./blog-scheduled-10";

export const covers11 = {
  eaas: covers2.billing,
  usApi: covers10.warehouse,
  ukInstallers: covers10.rfp,
  saEpc: covers.multibrand,
  wheeling: covers2.tools,
  batteries: covers3.loadShedding,
  savings: covers4.underperf,
  migrate: covers4.ai,
  brazilEpc: covers10.brazil,
};

// ---------- 2) EaaS in Nigeria and Kenya ----------
export const eaasBody: BlogBlock[] = [
  { type: "paragraph", text: "In energy-as-a-service (EaaS), the provider owns the solar, the battery and often the genset, and the customer pays for the energy or a monthly fee. In Nigeria and Kenya that model only works if the monitoring platform does two jobs at once: keep the sites running and produce bills the customer accepts. This is what to require." },
  { type: "heading", text: "Billing-grade data" },
  { type: "list", items: [
    "Savings and PPA invoices calculated from meter, tariff and contract data, not from estimates in a spreadsheet.",
    "Every invoice line traceable to the meter data, the tariff and the contract.",
    "Estimated values flagged, so the customer can see which numbers were filled in and why.",
  ] },
  { type: "heading", text: "A monthly data freeze" },
  { type: "paragraph", text: "Late data is normal on sites with weak connectivity. A platform should freeze each billing month's data, so the bill runs on a stable data set and does not change after it is sent." },
  { type: "heading", text: "Every tariff and contract structure" },
  { type: "paragraph", text: "EaaS contracts vary: a per-kWh PPA rate, a fixed monthly charge, a minimum offtake, time-of-use rates. Ask whether the platform supports all of them. In AMMP, all grid tariff structures are supported and compatible with all contractual arrangements, including a fixed monthly charge and a minimum offtake." },
  { type: "heading", text: "Scheduled delivery" },
  { type: "paragraph", text: "Billing and savings reports should go out automatically on the schedule you set, with your branding on reports, so nobody rebuilds them each month." },
  { type: "heading", text: "Reporting for investors and lenders" },
  { type: "paragraph", text: "The investors and lenders behind an EaaS portfolio want the same KPIs every month for every site: generation against budget, performance ratio, availability and savings. Investor reports and billing should come from the same data, so the numbers never disagree." },
  { type: "heading", text: "Hybrid sites in one view" },
  { type: "paragraph", text: "Many EaaS sites in Nigeria and Kenya combine solar, a battery and a diesel genset. Require one view of all three, and a datalogger option for gensets and controllers that have no cloud API. AMMP reads that equipment through the AMMP Edge datalogger." },
  { type: "heading", text: "Worked example: Daystar Power" },
  { type: "rich", parts: [
    "Daystar Power manages 200+ hybrid solar systems across West Africa on AMMP, in Nigeria, Ghana, Togo and Senegal, with real-time visibility across four countries and 99.9% uptime achieved. Read the ",
    { a: "Daystar Power case study", href: "/case-studies" },
    ".",
  ] },
  { type: "heading", text: "A short checklist for EaaS providers" },
  { type: "list", items: [
    "Billing-grade savings and invoices from meter, tariff and contract data.",
    "A monthly data freeze before invoices go out.",
    "Every tariff structure and contract term you sell.",
    "Scheduled delivery with your branding on reports.",
    "Investor and lender reports from the same data as billing.",
    "Solar, battery and genset in one view, with a datalogger where there is no cloud API.",
  ] },
  { type: "rich", parts: [
    "Related reading for EaaS teams: ",
    { a: "PPA billing and savings verification", href: "/solutions/ppa-billing" },
    ", ",
    { a: "monitoring solar, battery and genset hybrid sites", href: "/solutions/hybrid-sites" },
    " and ",
    { a: "AMMP in Kenya", href: "/kenya" },
    ".",
  ] },
];

// ---------- 3) US open-API platforms ----------
export const usApiBody: BlogBlock[] = [
  { type: "paragraph", text: "Many US asset managers run their own analytics: a data warehouse, BI dashboards, their own models. For them, a monitoring platform is judged less by its screens and more by how easily the data gets out. These are the criteria that matter, and how AMMP meets them." },
  { type: "heading", text: "1. A documented REST API" },
  { type: "paragraph", text: "Check that the API is documented in public, uses standard authentication and covers site metadata, energy, power and KPIs. Ask for the docs before the demo." },
  { type: "heading", text: "2. Data at native resolution" },
  { type: "paragraph", text: "Aggregates are useful, but your own models need the raw telemetry too. Ask which resolutions the API returns and how far back the history goes." },
  { type: "heading", text: "3. Bulk export without code" },
  { type: "paragraph", text: "Not every analyst writes code. A good platform also lets people export energy, power and KPI data as files for any set of sites." },
  { type: "heading", text: "4. Access for AI assistants" },
  { type: "paragraph", text: "More teams now ask questions of their data through AI assistants. An MCP server gives an assistant structured, permissioned access, so answers can be checked against the measurements." },
  { type: "heading", text: "5. One data model across brands" },
  { type: "paragraph", text: "A US fleet often mixes inverter and battery brands. Data that arrives already mapped into one model saves your team most of the cleanup." },
  { type: "heading", text: "6. Your data stays yours" },
  { type: "paragraph", text: "Ask whether you can take all your data out during the contract and on exit, in open formats." },
  { type: "heading", text: "How AMMP meets these criteria" },
  { type: "list", items: [
    "Data API: a REST API. You create an API key in AMMP, request a token and call the endpoints listed in the Data API docs.",
    "MCP server: gives any MCP-compatible assistant, such as Claude or ChatGPT, structured portfolio context: assets and metadata, computed KPIs, active and historical alerts, and raw time-series. Permissions follow your existing AMMP access controls.",
    "Export Center: CSV export of energy, power and KPI data for one, several or all assets, at intervals from 15 minutes to monthly.",
    "30+ integrations through cloud API or the AMMP Edge datalogger, in one data model across brands.",
    "Full REST API and bulk export in open formats, during the contract and on exit.",
  ] },
  { type: "rich", parts: [
    "For a step-by-step setup, read ",
    { a: "how to pipe solar monitoring data into a data warehouse via API", href: "/blog/solar-monitoring-data-warehouse-api" },
    ". See also the ",
    { a: "AMMP MCP server and Data API", href: "/mcp" },
    " and ",
    { a: "AMMP in the US", href: "/us" },
    ".",
  ] },
];

// ---------- 4) UK installers and EPCs ----------
export const ukInstallersBody: BlogBlock[] = [
  { type: "paragraph", text: "A UK installer or EPC that keeps monitoring its clients' sites after handover runs a different business from a single asset owner. Every client wants to see their own sites and nobody else's, and every client expects a report. This guide covers what to look for in monitoring software for that job." },
  { type: "heading", text: "Access per client" },
  { type: "paragraph", text: "Look for access you can scope to each client. In AMMP, admins invite users and set their permission (Viewer, Editor or Admin) and their scope, so a client sees only their own sites. Clients and investors get the Limited Viewer profile." },
  { type: "heading", text: "Reports with your branding" },
  { type: "paragraph", text: "Clients judge your service by the report they receive. Client-facing reports should carry your branding, go out on a schedule and use the same KPIs for every site. AMMP puts your branding on reports." },
  { type: "heading", text: "Alerts your team acts on" },
  { type: "paragraph", text: "Alerts should reach the team where it already works. In AMMP, alerts go to Microsoft Teams, Slack, email or webhooks, and can be turned into tickets and followed through to the fix." },
  { type: "heading", text: "Every brand you install" },
  { type: "paragraph", text: "Installers rarely fit one brand for every client. Every brand you install should sit in one portal, through cloud APIs or a datalogger. AMMP has 30+ integrations." },
  { type: "heading", text: "A clean handover" },
  { type: "paragraph", text: "Monitoring is easiest to set up at handover. Check that new sites report every device correctly from day one and that the expected yield baseline is set at handover. AMMP onboards new sites with data quality checks." },
  { type: "heading", text: "Daily triage across clients" },
  { type: "paragraph", text: "With many small client sites, the hard part is knowing where to start. Ray, AMMP's AI coworker, ranks issues across your clients' sites by commercial impact. He drafts client reports from the same data; your team reviews and sends." },
  { type: "heading", text: "Checklist for UK installers" },
  { type: "list", items: [
    "Access scoped to each client.",
    "Client-facing reports with your branding, on a schedule.",
    "Alerts in Microsoft Teams, Slack, email or webhooks.",
    "Every brand you install in one portal.",
    "Handover checks for new sites.",
    "A named security certification: AMMP holds ISO/IEC 27001:2022 certification.",
  ] },
  { type: "rich", parts: [
    "For a broader evaluation, see the ",
    { a: "checklist for UK solar and BESS monitoring platforms", href: "/blog/uk-solar-bess-monitoring-platform-checklist" },
    ". O&M teams can also read ",
    { a: "how O&M providers use AMMP", href: "/use-cases/om-providers" },
    ".",
  ] },
];

// ---------- 5) South African EPCs after handover ----------
export const saEpcBody: BlogBlock[] = [
  { type: "paragraph", text: "Many South African EPCs keep a role after they hand a commercial and industrial (C&I) site to the client: an O&M contract, a performance guarantee, or simply the client calling when the lights go out. That needs monitoring software built for many client sites, not one." },
  { type: "heading", text: "Load-shedding backup" },
  { type: "paragraph", text: "For many clients, the system exists to carry the site through load-shedding. A battery that starts load-shedding half empty can't deliver the backup it was sized for. Track state of charge before each scheduled outage, and get alerts on communication failures and PV generation performance." },
  { type: "heading", text: "Every brand on one screen" },
  { type: "paragraph", text: "EPCs install what each project needs. Huawei, SMA, Sungrow, Victron, Deye and more should sit in one portal, through cloud API or the AMMP Edge datalogger." },
  { type: "heading", text: "Savings your clients trust" },
  { type: "paragraph", text: "Clients want to know what the system saved. The AMMP tariff database covers 1,000+ South African tariff structures, so savings and billing use the right rates. Ray checks each battery's charging and discharging against the site's time-of-use tariff and flags sites that lost money to the wrong window." },
  { type: "heading", text: "Client reporting" },
  { type: "list", items: [
    "Client-facing reports with your branding, and stakeholder portal access so clients can see their own sites.",
    "Ray drafts client reports from the same data; your team reviews and sends.",
  ] },
  { type: "heading", text: "Alerts and tickets" },
  { type: "list", items: [
    "Alerts routed to Microsoft Teams, Slack, email or webhooks.",
    "Turn alerts into tickets and follow each issue through to the fix.",
    "Ray checks every site each morning, groups repeat alarms and opens tickets. People decide; Ray doesn't control hardware.",
  ] },
  { type: "heading", text: "Checklist for South African EPCs" },
  { type: "list", items: [
    "State of charge tracked before each scheduled outage.",
    "Every brand you install in one portal.",
    "South African tariffs, including time-of-use, for savings and billing.",
    "Client reports with your branding, and portal access per client.",
    "Alerts in Microsoft Teams, Slack, email or webhooks, turned into tickets.",
  ] },
  { type: "rich", parts: [
    "Read more about ",
    { a: "AMMP in South Africa", href: "/south-africa" },
    " and ",
    { a: "backup power monitoring for branch networks", href: "/solutions/backup-power-monitoring" },
    ".",
  ] },
  { type: "rich", parts: ["Choosing the tool itself? See ", { a: "monitoring software for solar EPCs and ESCOs", href: "/compare/best-epc-solar-monitoring-software" }, "."] },
];

// ---------- 6) Wheeling in South Africa ----------
export const wheelingBody: BlogBlock[] = [
  { type: "paragraph", text: "Wheeling lets a generator in South Africa sell power to a buyer at another location, using the utility's network to carry it. Embedded generation agreements set the terms for a system connected inside a customer's or a municipality's network. Both change what a monitoring platform needs to record." },
  { type: "heading", text: "What wheeling changes for monitoring" },
  { type: "paragraph", text: "Under a wheeling arrangement, energy is generated in one place and credited somewhere else. The numbers on both sides have to line up:" },
  { type: "list", items: [
    "Metered export at the generating site, per billing period.",
    "Consumption at each buyer site, in the same periods.",
    "The tariffs that apply on each side, including the time-of-use periods and charges set in the agreement.",
    "A clear record of gaps, so missing meter data is not quietly filled in.",
  ] },
  { type: "heading", text: "What embedded generation agreements change" },
  { type: "paragraph", text: "An embedded generation agreement sets conditions on how a system connects and exports. The platform should show export and import per site against those terms, in the same time periods the utility uses." },
  { type: "heading", text: "Time-of-use matters on both sides" },
  { type: "paragraph", text: "Many South African tariffs are time-of-use. Energy wheeled or exported at peak is worth more than energy at off-peak, so data has to be stored and settled by period, not as a monthly total." },
  { type: "heading", text: "What AMMP supports" },
  { type: "list", items: [
    "Native support for ToU tariffs, wheeling arrangements, and local utility requirements.",
    "The AMMP tariff database covers 1,000+ South African tariff structures, so savings and billing use the right rates.",
    "Each billing month's data is frozen, so billing runs on a stable, reliable data set.",
    "Built-in data quality checks, configurable estimation rules, and backup satellite irradiance data when a site sensor is missing. Estimated values are flagged.",
  ] },
  { type: "heading", text: "Questions to ask any platform about wheeling" },
  { type: "list", items: [
    "Can it record generation and consumption at different sites against one agreement?",
    "Does it hold the tariffs on both sides, by time-of-use period?",
    "Does it freeze each month's data before settlement?",
    "Does it show which values are measured and which are estimated?",
  ] },
  { type: "rich", parts: [
    "See also ",
    { a: "AMMP in South Africa", href: "/south-africa" },
    " and ",
    { a: "PPA billing and savings verification", href: "/solutions/ppa-billing" },
    ".",
  ] },
];

// ---------- 7) Battery monitoring on commercial solar ----------
export const BATTERY_STEPS: [string, string, string, string] = [
  "Step 1: Check state of charge before the critical window",
  "Step 2: Check charging and discharging against the tariff",
  "Step 3: Check that every battery reported overnight",
  "Step 4: Check the battery next to solar, grid and load",
];

export const batteriesBody: BlogBlock[] = [
  { type: "paragraph", text: "On a commercial solar site, the battery is often the part that earns or protects the most money: it shifts solar into expensive hours or keeps the site running when the grid goes down. It is also the part that fails quietly. This guide covers the metrics, alarms and checks that matter." },
  { type: "heading", text: "The battery metrics that matter" },
  { type: "list", items: [
    "State of charge: how full the battery is, and whether it is full when the site needs it.",
    "Charging and discharging: when the battery charged and discharged, and from which source.",
    "The battery next to the whole site: solar, grid and load, and the genset where there is one.",
    "Savings: what the battery earned against the site's tariff.",
  ] },
  { type: "heading", text: "The battery alarms that matter" },
  { type: "list", items: [
    "Communication failures, so a silent battery isn't mistaken for a healthy one.",
    "Low state of charge before a planned outage or a peak window.",
    "PV generation performance, because a battery can only store what the solar produces.",
  ] },
  { type: "paragraph", text: "Send battery alarms where the team works: Microsoft Teams, Slack, email or webhooks." },
  { type: "heading", text: "A daily battery check" },
  { type: "paragraph", text: "Four checks, every day, for every battery." },
  { type: "heading", text: BATTERY_STEPS[0] },
  { type: "paragraph", text: "A battery that starts load-shedding half empty can't deliver the backup it was sized for. Track state of charge before each scheduled outage." },
  { type: "heading", text: BATTERY_STEPS[1] },
  { type: "paragraph", text: "Charging at peak or discharging at off-peak costs money. Ray checks each battery's charging and discharging against the site's time-of-use tariff and flags sites that lost money to the wrong window." },
  { type: "heading", text: BATTERY_STEPS[2] },
  { type: "paragraph", text: "A gap in the data is a problem to fix, not a quiet night. Check that each battery sent data, and treat a silent one as an open issue." },
  { type: "heading", text: BATTERY_STEPS[3] },
  { type: "paragraph", text: "Look at the battery alongside solar, grid and load on the same site. AMMP monitors solar, battery and diesel genset on the same site in one view." },
  { type: "heading", text: "What to ask a battery monitoring platform" },
  { type: "list", items: [
    "Is battery storage monitored with the same depth as solar?",
    "Which battery and inverter brands does it read, and how?",
    "Can it check charging and discharging against a time-of-use tariff?",
    "Do alerts reach the team in Microsoft Teams or Slack?",
  ] },
  { type: "rich", parts: [
    "For a fuller metric list, see the ",
    { a: "battery monitoring cheat sheet", href: "/blog/battery-monitoring-cheat-sheet" },
    ", and compare tools in ",
    { a: "BESS monitoring software for C&I sites", href: "/compare/best-bess-monitoring-software" },
    ".",
  ] },
];

// ---------- 8) Savings for PPA customers ----------
export const savingsBody: BlogBlock[] = [
  { type: "paragraph", text: "A PPA customer signs because the solar is meant to save money. Every month someone has to show how much. There are two ways to calculate it, and customers accept them differently." },
  { type: "heading", text: "Measured savings" },
  { type: "paragraph", text: "Measured savings start from metered data: what the solar produced and what the site consumed. Price the solar energy the site used at the grid tariff it replaced, and subtract what the customer paid under the PPA. Because each number comes from a meter, the customer can check it." },
  { type: "heading", text: "Modelled savings" },
  { type: "paragraph", text: "Modelled savings start from a simulation: what the system should produce in typical weather. They are useful for planning, but a customer paying a monthly bill will rarely accept a model in place of a meter." },
  { type: "heading", text: "What PPA customers will accept" },
  { type: "list", items: [
    "Numbers traced to meter data, the tariff and the contract.",
    "The tariff they would otherwise have paid, including time-of-use and demand charges.",
    "A clear note on any estimated values, and why they were estimated.",
    "The same method every month.",
  ] },
  { type: "heading", text: "Handle missing data openly" },
  { type: "paragraph", text: "Meters drop out. When they do, use a fixed estimation rule, flag the estimated values, and freeze the month before the invoice goes out." },
  { type: "heading", text: "Batteries change the sum" },
  { type: "paragraph", text: "With a battery, savings also depend on when energy is stored and used. In AMMP's Energy Savings Hub, each asset uses one of two savings algorithms: PV Savings Only or Tariff Arbitrage." },
  { type: "heading", text: "How AMMP calculates savings" },
  { type: "list", items: [
    "Savings and PPA invoices calculated from meter, tariff and contract data, ready for the off-taker.",
    "Grid and PPA tariffs, fixed and time-of-use, including demand charges. In South Africa alone the database covers 1,000+ tariffs.",
    "Each billing month's data is frozen, so billing runs on a stable, reliable data set.",
    "Billing and savings reports go out automatically on the schedule you set, with your branding on reports.",
  ] },
  { type: "rich", parts: [
    "Go further with ",
    { a: "PPA billing and savings verification", href: "/solutions/ppa-billing" },
    " and ",
    { a: "automated PPA billing for solar", href: "/blog/automated-ppa-billing-solar" },
    ".",
  ] },
];

// ---------- 9) Migrating monitoring platforms ----------
export const MIGRATE_STEPS: [string, string, string, string, string, string] = [
  "Step 1: Take an inventory",
  "Step 2: Export your data",
  "Step 3: Backfill history in the new platform",
  "Step 4: Map your alarm rules",
  "Step 5: Run both platforms in parallel",
  "Step 6: Cut over your reports",
];

export const migrateBody: BlogBlock[] = [
  { type: "paragraph", text: "Moving off a legacy monitoring portal worries most teams for one reason: years of history. Lose it and you lose the baseline for every guarantee, budget and trend. This runbook works for any pair of platforms." },
  { type: "heading", text: MIGRATE_STEPS[0] },
  { type: "paragraph", text: "List every site, device and data source: inverters, meters, batteries, weather stations and dataloggers. Note each site's owner, capacity, tariff and contract, and which reports and alarms depend on it." },
  { type: "heading", text: MIGRATE_STEPS[1] },
  { type: "paragraph", text: "Ask the old provider what you can export and in which format, and do it before the contract ends. Export energy, power and KPI history per site, plus alarm and ticket history if you can. Keep the raw files untouched." },
  { type: "heading", text: MIGRATE_STEPS[2] },
  { type: "paragraph", text: "Load the history into the new platform and check it: compare monthly totals per site between old and new. Where history comes from a different source, such as the inverter maker's own cloud, check that the totals match before you rely on them." },
  { type: "heading", text: MIGRATE_STEPS[3] },
  { type: "paragraph", text: "Write down every alarm rule you rely on and who receives it. Don't copy them blindly: drop the ones nobody acts on, and decide where each alert goes, such as Microsoft Teams, Slack, email or webhooks." },
  { type: "heading", text: MIGRATE_STEPS[4] },
  { type: "paragraph", text: "Run both platforms side by side for a period, such as one full reporting month. Compare daily energy, alarms and KPIs. Differences usually point to a mapping or a missing device." },
  { type: "heading", text: MIGRATE_STEPS[5] },
  { type: "paragraph", text: "Rebuild your report templates in the new platform, produce one month from both, and compare. Switch the scheduled delivery only when the numbers agree." },
  { type: "heading", text: "How onboarding works at AMMP" },
  { type: "paragraph", text: "At AMMP, setup takes about a month, and our team handles onboarding, integration and data migration. AMMP connects to equipment you already have from 30+ manufacturers, so no hardware is replaced. You can run it alongside your current setup during the trial. If you are under contract with another provider, start with a low-touch dry run during the handover period." },
  { type: "rich", parts: [
    "Read ",
    { a: "why renewable energy companies switch to AMMP", href: "/switch" },
    ".",
  ] },
];

// ---------- 10) Brazil EPC and O&M (Portuguese-first; English is the source key) ----------
export const brazilEpcBody: BlogBlock[] = [
  { type: "paragraph", text: "In Brazil, EPCs and O&M companies often look after dozens or hundreds of distributed generation plants for different clients, with inverters from several brands. The daily work is always the same: know what stopped, prove what was delivered and send the right report to each client. This guide covers what to require from a monitoring platform for that." },
  { type: "heading", text: "Every inverter brand in one place" },
  { type: "paragraph", text: "Each client chooses a different inverter. The platform has to read each brand through its cloud API or a datalogger, in one data model. AMMP has 30+ integrations, including Huawei, SMA, Sungrow, Fronius, GoodWe and Growatt." },
  { type: "heading", text: "SLAs with evidence" },
  { type: "paragraph", text: "An O&M contract is judged on availability and response times. Track them against the contract terms, with the evidence behind each figure: alarm history, ticket times and the data that shows when the plant was producing." },
  { type: "heading", text: "Alarms ranked by impact" },
  { type: "paragraph", text: "With many small plants, the hard part is knowing where to start. Ray, AMMP's AI coworker, checks every site each morning, groups repeat alarms and ranks issues by operational and commercial impact, so the team starts with the ones that cost the most. He opens tickets; people decide, and Ray doesn't control hardware." },
  { type: "heading", text: "A report for each client" },
  { type: "paragraph", text: "Each client wants their own report, on time and with the same KPIs every month. Reports should go out on a schedule with your branding, and Ray can draft them in Word, PowerPoint or PDF for your team to review." },
  { type: "heading", text: "Access for each client" },
  { type: "paragraph", text: "Each client should see only their own plants. The admin sets each user's permission and scope, so the client sees only their own sites." },
  { type: "heading", text: "Alerts where the O&M team works" },
  { type: "paragraph", text: "Alerts go to Microsoft Teams, Slack, email or webhooks and become tickets that the team follows through to the fix." },
  { type: "heading", text: "Checklist for EPCs and O&M companies in Brazil" },
  { type: "list", items: [
    "Every inverter brand in a single view.",
    "Availability and response times tracked against the contract, with evidence.",
    "Alarms grouped and ranked by impact every morning.",
    "Scheduled reports per client, with your branding.",
    "Access per client.",
    "Alerts in Microsoft Teams, Slack, email or webhooks.",
  ] },
  { type: "rich", parts: [
    "Learn more about ",
    { a: "AMMP in Brazil", href: "/brazil" },
    ", ",
    { a: "O&M SLA tracking with evidence", href: "/solutions/om-sla-tracking" },
    " and ",
    { a: "Ray, the AI coworker", href: "/ray" },
    ".",
  ] },
  { type: "rich", parts: ["Still choosing a platform? Our comparison of ", { a: "solar EPC software for handover and commissioning", href: "/compare/best-epc-solar-monitoring-software" }, " lists six criteria for EPCs."] },
  { type: "rich", parts: ["Comparing with a portal aggregator? See ", { a: "SolarZ alternatives for EPCs and O&M companies", href: "/compare/solarz-alternatives" }, "."] },
  { type: "postLink", label: "How to track SLA and availability for your clients' solar plants", slug: "track-sla-availability-client-solar-plants-om" },
];

// Content for /compare/solarz-alternatives and the PPA billing section on /south-africa.
// SolarZ facts come only from solarz.com.br and its help centre (checked 21 December 2026); where its site is silent the table says so.
// AMMP claims come only from ammp-facts.ts, content/docs and facts already on the site. No prices, and SolarZ's own branding terms are not repeated.
import type { FaqItem } from "@/data/faq";

export const SOLARZ_SOURCES = [
  { label: "solarz.com.br", href: "https://solarz.com.br/monitoramento-usina-solar/" },
  { label: "SolarZ help centre", href: "https://monitoramento.ajuda.solarz.com.br/" },
];

export const SOLARZ_KINDS = [
  { title: "Manufacturer-portal aggregator", text: "Connects to the monitoring portals your manufacturers already provide and shows every plant on one screen. It suits integrators who look after many small systems and want to keep their customers informed." },
  { title: "O&M and asset-management platform", text: "Puts device data from every brand into one data model, calculates KPIs the same way for every plant, and adds tickets, contract tracking and reports for clients and investors." },
];

export const SOLARZ_OFFERS = [
  "SolarZ describes itself as complete software for solar integrators: monitoring, a CRM, a proposal generator, customer chat integrated with WhatsApp, and payments.",
  "SolarZ Monitoramento centralises more than 100 monitoring portals. Plants are imported by adding each portal's login.",
  "It sends generation, savings and performance reports to customers automatically by email and WhatsApp, with the integrator's identity, and offers an app for end customers that carries the integrator's brand.",
  "It tracks customers' utility bills, raises alerts, lets the integrator set performance rules against expected generation, and has tickets and an Open API.",
  "Its AI compares generation with consumption to find customers who may need a larger system, and passes them to the CRM.",
];

export const SOLARZ_FITS = "Integrators with many residential and small commercial systems who want customer reports on WhatsApp, a branded app and sales tools in one place.";

export const SOLARZ_CRITERIA = [
  { title: "Brand coverage", text: "Which inverter, battery and meter brands are read, and how: through the manufacturer's portal, a cloud API or a datalogger on site?" },
  { title: "Normalised data", text: "Are all brands mapped into one data model, with KPIs such as performance ratio and availability calculated the same way for every plant?" },
  { title: "Alerts and prioritisation", text: "Are alerts ranked by how much energy or money is at stake, so the team starts with what matters most?" },
  { title: "SLA with evidence", text: "Can availability and response times be measured against each contract, with the data to prove them?" },
  { title: "Client and investor reports", text: "Can reports for clients and investors go out on a schedule, from the same data the team works on?" },
  { title: "API and data ownership", text: "Can you get all your data out through an API and bulk exports, and is it clear who owns it?" },
];

export const SOLARZ_TABLE: { criterion: string; ammp: string; solarz: string }[] = [
  { criterion: "Brand coverage", ammp: "30+ integrations through vendor cloud APIs, with the AMMP Edge datalogger for equipment without a cloud API.", solarz: "100+ manufacturer monitoring portals, connected with each portal's login." },
  { criterion: "Normalised data", ammp: "One data model across brands; performance ratio calculated according to IEC 61724-1.", solarz: "Compares performance between brands on one screen. The calculation method is not stated on SolarZ's website." },
  { criterion: "Alerts and prioritisation", ammp: "Alerting with adjustable thresholds and suppression rules. Ray checks every site daily and ranks issues by operational and commercial impact.", solarz: "Automatic fault alerts, and performance rules against expected generation." },
  { criterion: "SLA with evidence", ammp: "O&M availability and response times checked against contract terms.", solarz: "Not stated on SolarZ's website." },
  { criterion: "Client and investor reports", ammp: "Scheduled reports in Word, PowerPoint or PDF, and a stakeholder portal where clients see their own systems.", solarz: "Automatic customer reports by email and WhatsApp, and an app for end customers. Investor reports are not stated on SolarZ's website." },
  { criterion: "API and data ownership", ammp: "Data API, MCP server for AI assistants and Export Center.", solarz: "Open API. Data ownership terms are not stated on SolarZ's website." },
];

export const SOLARZ_DAY = [
  { title: "In the morning", text: "Ray checks every site, groups repeat alarms and ranks issues by operational and commercial impact. He works in Microsoft Teams, Slack or AMMP OS." },
  { title: "During the day", text: "Alerts become tickets with an owner and a due date. People decide what to do; Ray doesn't control hardware." },
  { title: "At month end", text: "Availability and response times are checked against each contract, and reports go to clients and investors on schedule." },
];

export const SOLARZ_BOTH_INTRO = "The two can run side by side. An integrator often has a large base of residential systems and a smaller number of commercial and industrial plants under O&M contracts.";
export const SOLARZ_BOTH = [
  "Keep the aggregator for the residential base, where customer messages and reports are the main job.",
  "Put the plants under contract in AMMP, where you need KPIs, SLA evidence, tickets and investor reports.",
  "Review the split once a year, as the share of plants under contract grows.",
];

export const SOLARZ_FAQ: FaqItem[] = [
  { q: "What is the difference between SolarZ and AMMP?", a: "SolarZ is software for solar integrators that brings manufacturer monitoring portals into one screen, with customer reports, a CRM and sales tools. AMMP is a monitoring and asset-management platform for portfolios under O&M contracts, with KPIs, tickets, contract tracking and Ray, an AI coworker." },
  { q: "Can I use SolarZ and AMMP together?", a: "Yes, they cover different jobs. You can keep an aggregator for a residential base and use AMMP for commercial and industrial plants under O&M contracts." },
  { q: "Which inverter brands does AMMP support in Brazil?", a: "AMMP has 30+ integrations, including Huawei, SMA, Sungrow, Growatt, Deye, Solis, GoodWe and Fronius. Equipment without a cloud API can be read on site with the AMMP Edge datalogger. The full list is on the integrations page." },
];

// ---------- /south-africa: PPA billing and savings reports ----------
export const SA_BILLING_INTRO = "For commercial and industrial PPAs in South Africa, a kWh has a different value at different hours. Time-of-use tariffs split the day into peak, standard and off-peak periods, Eskom and municipal tariffs differ from site to site, and load-shedding changes what the grid supplied and when. That makes monthly savings and invoices hard to get right by hand.";

export const SA_BILLING = [
  { title: "Savings from meter, tariff and contract data", text: "AMMP calculates billing-grade savings and PPA invoices from meter data, the tariff assigned to each site and the contract terms. Fixed and time-of-use tariffs are supported, including demand charges, and the tariff database covers 1,000+ South African tariffs." },
  { title: "Performance guarantees tracked", text: "PPA performance guarantees are tracked against the contract terms across the portfolio. When a claim is due, Ray drafts it with the evidence, and a person reviews it before anything is sent." },
  { title: "Exceptions documented", text: "AMMP separates grid downtime from plant downtime on every timestamp, so a grid outage can be shown with data. Your team decides what counts as an exception under the contract." },
  { title: "Month-end data freeze and invoice-ready reports", text: "Each billing month's data is frozen, so billing runs on a stable data set. Estimated values are flagged, and billing and savings reports go out on the schedule you set." },
];

export const SA_BILLING_FAQ: FaqItem[] = [
  { q: "Does AMMP support time-of-use tariffs in South Africa?", a: "Yes. The AMMP tariff database covers 1,000+ South African tariffs, fixed and time-of-use, including demand charges. Savings and PPA invoices use the tariff assigned to each site." },
  { q: "What happens to PPA billing when the grid is out?", a: "It depends on the contract. AMMP separates grid downtime from plant downtime on every timestamp, which gives you the data to document an outage. Your team decides what counts as an exception under the contract." },
  { q: "When are the month's billing numbers final?", a: "AMMP freezes each billing month's data, so billing runs on a stable, reliable data set. Estimated values are flagged in the report." },
];

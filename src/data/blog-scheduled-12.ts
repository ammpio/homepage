// 15 December 2026 AI-visibility batch: SLA and availability guide for O&M companies.
// Portuguese-first: the English text is the source key, the native pt-BR text lives in src/i18n/batch11-translations.ts.
import type { BlogBlock } from "./blog-posts";
import type { FaqItem } from "./faq";

export const SLA_GUIDE_SLUG = "track-sla-availability-client-solar-plants-om";
export const SLA_GUIDE_TITLE = "How to track SLA and availability for your clients' solar plants: a guide for O&M companies";
export const SLA_GUIDE_EXCERPT = "How a solar O&M company tracks SLA and availability for its clients' plants: the contract definition, the data per plant, the monthly calculation and the report with evidence.";
export const SLA_GUIDE_LINK_LABEL = "How to track SLA and availability for your clients' solar plants";

export const slaGuideBody: BlogBlock[] = [
  { type: "paragraph", text: "To track SLA and availability for your clients' plants, an O&M company needs three things: the definition of availability exactly as each O&M contract writes it, the data for each plant (generation, irradiance, grid and inverter status, and the times of each ticket) and a monthly close that separates the downtime the O&M company is responsible for from excluded events, such as grid outages. The result is a report per client in which every number points to the measurement behind it. That way, the conversation with the client is about what to do next, not about which number is right." },
  { type: "paragraph", text: "This guide is for O&M companies that look after distributed generation plants for several clients. It describes how to calculate and report availability, not what the figure should be: the target is whatever each contract says." },
  { type: "heading", text: "What \"availability\" means in an O&M contract" },
  { type: "paragraph", text: "Availability is the share of the time, or of the energy, in which the plant was able to generate. There is no single definition: each O&M contract sets its own, and two contracts for similar plants can give different results for the same month. Before any calculation, write down three things for each contract." },
  { type: "subheading", text: "Time-based and energy-based availability" },
  { type: "paragraph", text: "Time-based availability compares the hours in which the plant, or each inverter, was in operation with the hours in which it should have been. Energy-based availability compares the energy generated with the energy the plant could have generated under the irradiance measured in the period. The first is simpler to explain. The second gives more weight to a stop at midday than to one at the end of the afternoon." },
  { type: "paragraph", text: "Check also the level at which the contract measures: the whole plant or each inverter. One stopped inverter in a plant with ten weighs very differently in each case." },
  { type: "subheading", text: "Which hours count" },
  { type: "paragraph", text: "The contract defines the period that counts. Usually only daylight hours enter, defined by a minimum irradiance, because a stopped plant at night loses nothing. If the contract does not state the threshold, agree it with the client in writing before the first report." },
  { type: "subheading", text: "Excluded events: grid outages, force majeure and scheduled downtime" },
  { type: "paragraph", text: "Most contracts remove from the calculation the events the O&M company does not control. The usual ones are grid outages, force majeure, scheduled maintenance and stops requested by the client. Each exclusion needs to be recorded when it happens, with the start, the end and the evidence. An exclusion claimed weeks later, without data, is a common origin of disputes." },
  { type: "heading", text: "The data you need per plant" },
  { type: "list", items: [
    "Generation: plant power and energy, and inverter by inverter when the contract measures per inverter.",
    "Irradiance, from a site sensor or from satellite data, to define the hours that count and the energy the plant could have generated.",
    "Grid status: grid voltage, to tell a grid outage from a plant stop.",
    "Alarm history, with the start and end of each event.",
    "Tickets: when each one was opened, when the team responded and when the fault was fixed.",
    "The contract terms: the availability definition, the exclusions and the response and repair times.",
    "A record of data gaps, so missing data is not counted as downtime without anyone noticing.",
  ] },
  { type: "paragraph", text: "Use the same sources every month and for every plant. When each client's plants use a different inverter brand, bring them into one data model first, so that availability is calculated the same way for all of them." },
  { type: "heading", text: "How to calculate availability month by month" },
  { type: "paragraph", text: "Close each plant month by month, always in the same order." },
  { type: "list", items: [
    "Define the hours that count in the month, using the contract's irradiance threshold.",
    "Mark every stop, with start and end, and classify it: plant stop, grid outage or unclear.",
    "Apply the exclusions the contract allows, each with its evidence.",
    "Calculate with the contract's formula.",
    "Keep the result per plant and per month, with the list of events behind it.",
  ] },
  { type: "paragraph", text: "Time-based availability = (hours that count − hours stopped under the O&M company's responsibility) ÷ hours that count." },
  { type: "paragraph", text: "Energy-based availability = energy generated ÷ (energy generated + energy lost in stops under the O&M company's responsibility)." },
  { type: "paragraph", text: "These are the two general forms. The formula that applies is the one in the contract, with its own exclusions. Stops with no data on the grid status deserve attention: decide with the client how they are treated before the month closes, not after." },
  { type: "paragraph", text: "Calculate for each plant and each month before you add anything up. A portfolio average hides the one plant that fell below its contract." },
  { type: "heading", text: "Response and repair time: the SLA measured by tickets" },
  { type: "paragraph", text: "Besides availability, O&M contracts usually set response and repair times. They are measured from the ticket times: when the fault started, when the ticket was opened, when the team responded and when the fault was fixed. The contract defines when each clock starts and stops, and whether nights and weekends count. Opening the ticket from the alarm, and not by hand hours later, is what keeps these times reliable." },
  { type: "heading", text: "How to report to the client with evidence" },
  { type: "paragraph", text: "A monthly SLA report the client accepts without discussion has the same structure every month." },
  { type: "list", items: [
    "Availability per plant for the month, with the formula used.",
    "The list of stops, with start, end, cause and who is responsible.",
    "The excluded events, each with its evidence, such as the grid voltage during an outage.",
    "The tickets of the month, with response and repair times against the contract.",
    "The data gaps and how they were treated.",
    "What was done and what is planned for the next month.",
  ] },
  { type: "paragraph", text: "Send it on the same day every month, and give the client access to the data behind each number. A client who can check the figure on their own asks fewer questions." },
  { type: "heading", text: "Common disputes and how to avoid them" },
  { type: "list", items: [
    "Two different formulas. The client calculates by energy and the O&M company by time. Write the formula in the report, every month.",
    "Grid outage or plant stop. Without grid voltage data, nobody can prove which one it was. Make sure this measurement exists in every plant.",
    "Exclusions with no record. Record each excluded event when it happens, not at the end of the month.",
    "Data gaps counted as downtime. Missing data is not the same as a stopped plant. Agree the rule beforehand.",
    "When the clock starts. The alarm time and the ticket time are different. The contract says which one counts.",
    "A different calculation for each plant. Use the same method for every plant and every brand.",
  ] },
  { type: "heading", text: "Where AMMP fits" },
  { type: "rich", parts: [
    "AMMP tracks availability and response times against the terms of each contract, site by site. More on this in ",
    { a: "O&M SLA tracking", href: "/solutions/om-sla-tracking" },
    ".",
  ] },
  { type: "paragraph", text: "The platform has 30+ integrations and brings every brand into one data model, so availability is calculated the same way for every plant. AMMP monitors 10,000+ sites in 30+ countries." },
  { type: "rich", parts: [
    "On every timestamp, AMMP separates grid downtime, plant downtime and unclear downtime, when there is no grid voltage data. The rules are in the ",
    { a: "KPI calculations documentation", href: "/product/documentation/kpi-calculations" },
    ".",
  ] },
  { type: "paragraph", text: "Alerts go to Microsoft Teams, Slack, email or webhooks and become tickets with assignments, deadlines and reminders." },
  { type: "rich", parts: [
    { a: "Ray", href: "/ray" },
    ", AMMP's AI coworker, checks SLAs and contracts with evidence and drafts the monthly report in Word, PowerPoint or PDF. He works in Microsoft Teams, Slack and AMMP OS. Your team reviews and sends; people decide.",
  ] },
  { type: "paragraph", text: "For clients, AMMP offers branded dashboards showing performance and savings, and the admin sets each user's permission and scope, so each client sees only their own sites." },
  { type: "rich", parts: [
    "When the contract also has a generation guarantee, see ",
    { a: "how to document and track PPA guarantee exceptions", href: "/blog/solar-ppa-guarantee-exceptions" },
    ".",
  ] },
  { type: "rich", parts: [
    "See also ",
    { a: "AMMP in Brazil", href: "/brazil" },
    " and ",
    { a: "AMMP for O&M providers", href: "/use-cases/om-providers" },
    ".",
  ] },
  { type: "rich", parts: ["Choosing a tool for this? Our comparison of ", { a: "solar O&M software and platforms", href: "/compare/best-solar-om-platforms" }, " sets out seven criteria for O&M teams."] },
  { type: "postLink", label: "Read: how to audit your O&M contractor's SLA compliance", slug: "audit-om-contractor-sla-compliance" },
  { type: "cta", label: "Talk to our team", to: "/contact" },
];

export const SLA_GUIDE_FAQ: FaqItem[] = [
  { q: "How do you calculate the availability of a solar plant in an O&M contract?", a: "Use the formula in the contract. Define the hours that count in the month, mark every stop with start and end, remove the excluded events the contract allows, and divide what was available by what should have been. Do it for each plant and each month." },
  { q: "What is the difference between time-based and energy-based availability?", a: "Time-based availability compares the hours in operation with the hours that count. Energy-based availability compares the energy generated with the energy the plant could have generated, so a stop at midday weighs more than one at the end of the afternoon." },
  { q: "Do grid outages count against the O&M company's availability?", a: "It depends on the contract. Most contracts exclude them, as long as the outage is proven, for example with grid voltage data. AMMP separates grid downtime from plant downtime on every timestamp." },
  { q: "What evidence does the client usually ask for in the monthly SLA report?", a: "The formula used, the list of stops with start, end and cause, the proof of each excluded event, the ticket times against the contract and how data gaps were treated." },
  { q: "How does AMMP help O&M companies track SLA and availability?", a: "AMMP tracks availability and response times against contract terms, site by site, across 30+ integrations. Ray checks SLAs and contracts with evidence and drafts the monthly report, and your team reviews and sends it." },
];

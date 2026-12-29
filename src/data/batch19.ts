// 29 December 2026: sections added to three comparison pages. Competitor facts come only from alternatives.ts, batch5.ts and batch6.ts.
import type { FaqItem } from "./faq";
import { PF_US_FAQ } from "./batch9";
import { AMMP, ALSOENERGY, BAZEFIELD, METEOCONTROL, QOS, UNIVERS, type Alternative } from "./alternatives";

export type LeadItem = { lead: string; text: string };

// /compare/best-commercial-solar-monitoring-platforms
export const COMMERCIAL_WHAT_IS = { title: "What is a commercial solar monitoring system?", text: "A commercial solar monitoring system collects data from the inverters, meters, batteries and sensors on business sites, turns it into KPIs such as performance ratio and availability, and alerts the right person when a site underperforms. A solar monitoring platform does this for many sites at once. For a commercial and industrial (C&I) portfolio, it also has to handle several inverter brands, tariffs and contracts side by side." };
export const COMMERCIAL_GLANCE_TITLE = "PV monitoring platforms at a glance";
export const COMMERCIAL_GLANCE_HEADERS = ["Platform", "How it handles several brands", "Good fit for"];
export const COMMERCIAL_CHOOSE_TITLE = "How to choose a solar monitoring platform";
export const COMMERCIAL_CHOOSE_STEPS: LeadItem[] = [
  { lead: "List your equipment.", text: "Write down every inverter, battery, meter and logger by brand and model." },
  { lead: "Ask how each brand connects.", text: "Get a table back: cloud API or datalogger, setup time and update interval." },
  { lead: "Compare one KPI by hand.", text: "Take one site and one month, and check the platform's performance ratio against your own calculation." },
  { lead: "Test the alerts.", text: "Run five sites for a month and count how many alerts led to an action." },
  { lead: "Check the way out.", text: "Ask for the API documentation and a bulk export before you sign." },
];

// /compare/best-solar-asset-management-software
export const ASSET_WHAT_IS = { title: "What is solar asset management software?", text: "Solar asset management software brings monitoring data, KPIs, O&M and contract tracking, billing and investor reporting for a solar portfolio into one place. It answers a wider question than monitoring does: is each site working, and is it earning what the contract and the budget say it should?" };
export const ASSET_TYPES_TITLE = "Monitoring, asset performance management and asset management";
export const ASSET_TYPES_HEADERS = ["Type of software", "The question it answers", "Typical contents"];
export const ASSET_TYPES_ROWS: string[][] = [
  ["Solar monitoring", "Is the site working right now?", "Live data, alarms, device status"],
  ["Solar asset performance management (APM) software", "Is the site performing as expected?", "Expected against actual yield, performance ratio, losses by cause"],
  ["Solar asset management software", "Is the portfolio delivering on its contracts and budget?", "All of the above, plus SLA tracking, billing, investor and lender reports"],
];
export const ASSET_TYPES_NOTE = "Vendors use these names loosely, and many solar asset management platforms cover all three. Compare what each one does against the criteria below.";
export const ASSET_DEMO_TITLE = "Five questions to ask in a demo";
export const ASSET_DEMO_QUESTIONS: LeadItem[] = [
  { lead: "Can you load five of our real sites?", text: "Choose sites with different brands and at least one with patchy data." },
  { lead: "How is this performance ratio calculated?", text: "Ask for the irradiance source and how gaps are handled." },
  { lead: "Can we see last month's investor report built from our data?", text: "A template with sample numbers proves little." },
  { lead: "How do you check a contractor against the SLA?", text: "Ask to see the evidence behind one availability figure." },
  { lead: "How do we get our data out?", text: "Ask for the API documentation and a full export." },
];
export const ASSET_COMPARED_LABEL = "Solar asset management software compared";

// /compare/power-factors-alternatives
export const PF_OPTIONS: Alternative[] = [AMMP, METEOCONTROL, ALSOENERGY, QOS, BAZEFIELD, UNIVERS];
export const PF_GLANCE_TITLE = "Power Factors alternatives at a glance";
export const PF_GLANCE_HEADERS = ["Platform", "What it is", "Good fit for"];
export const PF_STAY = { title: "Reasons to stay with Power Factors", items: [
  "Your team knows it well and it covers the assets you run.",
  "Your reports and processes are built around it.",
  "What you're missing is analysis time. Ray can run on top of your existing setup.",
] };
export const PF_SWITCH = { title: "Reasons to look at alternatives", items: [
  "You need data from brands or equipment you can't bring in today.",
  "You run many smaller C&I sites and want one view with billing and contract tracking.",
  "You want your data in your own tools through an open API or an MCP server.",
] };
export const PF_FAQ: FaqItem[] = [
  { q: "What are the best alternatives to Power Factors?", a: "It depends on the portfolio. For mixed-brand commercial and industrial sites, AMMP is one option. QOS Energy and Bazefield focus on utility-scale projects, Meteocontrol suits sites that already run on its hardware, and AlsoEnergy PowerTrack suits portfolios that fit a standard template. You can also keep Power Factors and add Ray on top." },
  ...PF_US_FAQ,
];

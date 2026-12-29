// 29 December 2026: monitoring solar and battery sites with unreliable internet (wording supplied by the user).
// English source strings; es/pt live in src/i18n/batch20-translations.ts.
import type { BlogBlock } from "./blog-posts";
import type { FaqItem } from "./faq";
import { closing } from "./blog-scheduled";
import { assetUrl } from "@/lib/assets";
import unreliableInternetCover from "@/assets/blog-unreliable-internet-cover.jpg.asset.json";

export const UNRELIABLE_SLUG = "solar-battery-monitoring-unreliable-internet";
export const UNRELIABLE_TITLE = "Monitoring solar and battery sites with unreliable internet: what keeps the data complete";
export const UNRELIABLE_SEO_TITLE = "Solar monitoring on sites with unreliable internet";
export const UNRELIABLE_EXCERPT = "What happens to monitoring data when a site loses its connection, how to tell a lost link from a real fault, and seven questions to ask a vendor.";
export const UNRELIABLE_LINK_LABEL = "Monitoring solar and battery sites with unreliable internet";
export const UNRELIABLE_HYBRID_LEAD = "Sites with weak internet?";
export const UNRELIABLE_HYBRID_LINK_LABEL = "Read how to keep monitoring data complete.";
export const UNRELIABLE_AFRICA_LINK_LABEL = "Read how to keep data complete on sites with unreliable internet.";

export const UNRELIABLE_COVER = {
  src: assetUrl(unreliableInternetCover),
  alt: "A bar chart of a day's solar output with three dashed bars in the middle, above a connection line that is broken at the same point",
};

export const unreliableInternetBody: BlogBlock[] = [
  { type: "paragraph", text: "When a solar or battery site loses its internet connection, the data survives only if something on site keeps recording and sends the readings later. So the first question for any monitoring setup is where readings are stored during a dropout, and for how long. The second is whether the platform tells you the site is silent, or shows it as a site producing nothing." },
  { type: "paragraph", text: "This matters most on remote commercial sites, mini-grids and hybrid sites with a genset, including many in Nigeria and Kenya. This guide covers the data path, alarms, gaps in the figures, connection options and seven questions for a vendor." },
  { type: "heading", text: "What a dropout does to your figures" },
  { type: "table", headers: ["Figure", "What goes wrong when data is missing"], rows: [
    ["Availability", "A silent site can be counted as a stopped site"],
    ["Performance ratio", "Energy is missing but irradiance isn't, or the other way round, so the ratio is wrong"],
    ["PPA invoices and savings", "Energy that was delivered isn't billed, or is billed from an estimate nobody flagged"],
    ["Battery state of charge", "Nobody sees a battery running low before an outage"],
  ] },
  { type: "heading", text: "Where the readings wait" },
  { type: "paragraph", text: "There are two common data paths, and they behave differently." },
  { type: "list", items: [
    [{ b: "Inverter brand's own logger and cloud." }, " The logger sends data to the manufacturer's cloud, and your platform reads it from there. Whether readings from a dropout arrive later depends on that logger. Check it for each brand and model you use."],
    [{ b: "A datalogger on site." }, " It reads inverters, meters and genset controllers over the local network, which keeps working without internet. If it stores readings and sends them later, a dropout delays the data instead of losing it."],
  ] },
  { type: "paragraph", text: "Internet and power often fail together. Put the router and the datalogger on a backed-up supply, or the recording stops as well." },
  { type: "heading", text: "Tell a lost connection from a real fault" },
  { type: "paragraph", text: "A site that goes quiet at noon has either lost its link or stopped producing. Those need different people, so they should be different alerts." },
  { type: "list", ordered: true, items: [
    [{ b: "Raise a separate alert for communication failure." }, " It says the site is silent, and nothing about production."],
    [{ b: "Wait before you alert." }, " Short dropouts clear by themselves. Choose a delay that suits the site, and use a shorter one where a battery carries critical loads."],
    [{ b: "Look at what went quiet." }, " If every device stopped at the same minute, suspect the router, the link or the power supply. If one inverter stopped and the meter still reports, look at the inverter or its cable."],
    [{ b: "Check again when the data arrives." }, " The stored readings show what the site did while you couldn't see it."],
  ] },
  { type: "rich", parts: ["More on this in ", { a: "how to cut alarm noise in solar monitoring", href: "/blog/reduce-solar-monitoring-alarm-noise" }, "."] },
  { type: "heading", text: "Fill the gap without guessing" },
  { type: "paragraph", text: "Many meters report a running total. That helps: when the link comes back, the difference between the last reading before the gap and the first one after it gives you the energy for the whole gap, even if every reading in between is lost." },
  { type: "rich", parts: [{ b: "Example (made-up numbers, for illustration only):" }, " a meter shows 12,400 kWh on Monday at 18:00 and 13,150 kWh on Wednesday at 08:00. The site produced 750 kWh in between. The total is certain; how much belongs to Tuesday isn't."] },
  { type: "list", items: [
    [{ b: "Backfill first." }, " Wait for stored readings before you calculate the day or the month."],
    [{ b: "Show missing as missing." }, " A blank is honest. A zero looks like a fault."],
    [{ b: "Flag every estimate." }, " Say which days were estimated, and by which rule."],
    [{ b: "Freeze the month." }, " Lock the data before invoices and reports go out."],
  ] },
  { type: "rich", parts: ["If a guarantee depends on the data, agree in the contract how gaps are treated; see ", { a: "Solar PPA guarantee exceptions: how to document and track them across a portfolio", href: "/blog/solar-ppa-guarantee-exceptions" }, "."] },
  { type: "heading", text: "Which connection to use" },
  { type: "table", headers: ["Connection", "Works well when", "Watch out for"], rows: [
    ["Customer's own network", "It's stable and their IT team allows it", "Changed passwords and firewall rules"],
    ["Mobile data", "There's coverage at the exact spot where the router stands", "Prepaid SIM cards that run out of data"],
    ["Satellite", "There's no usable mobile signal", "Cost, power use and a clear view of the sky"],
    ["Two connections with automatic switchover", "An outage costs more than the second line", "Test the switchover; don't assume it works"],
  ] },
  { type: "paragraph", text: "Monitoring readings are small, so a slow link is usually enough. A link that comes back by itself matters more than a fast one." },
  { type: "heading", text: "Seven questions to ask a monitoring vendor" },
  { type: "list", ordered: true, items: [
    "Where are readings stored when my site is offline, and for how long?",
    "Do they arrive by themselves when the link returns, with their original time stamps?",
    "What happens to stored readings if the power fails too?",
    "Which of my inverter brands resend missed data, and which don't?",
    "Is a silent site shown differently from a site that produces nothing?",
    "Are missing and estimated values marked in reports and invoices?",
    "Can I see how complete the data is, per site and per day?",
  ] },
  { type: "heading", text: "How AMMP handles unreliable internet" },
  { type: "rich", parts: ["AMMP connects sites by cloud API or with the AMMP Edge datalogger. AMMP Edge reads equipment on the local network, stores the readings while the connection is down and sends them when it returns. For brands connected through their own cloud, AMMP depends on what that cloud receives. Standard Alerts cover communication failures, and notifications go to Microsoft Teams, Slack, email or webhooks."] },
  { type: "rich", parts: ["When a gap in a running total crosses midnight, AMMP publishes a daily value only if it can be at most 10% off; otherwise that day stays empty. The documentation explains ", { a: "daily and monthly energy from cumulative readings", href: "/product/documentation/cumulative-energy-readings" }, ". Estimated values are flagged, and billing runs on a monthly data freeze."] },
  { type: "rich", parts: ["See ", { a: "hybrid site monitoring", href: "/solutions/hybrid-sites" }, ", ", { a: "AMMP in Kenya", href: "/kenya" }, " and ", { a: "solar monitoring in Nigeria, Kenya and South Africa", href: "/blog/solar-monitoring-africa-nigeria-kenya-south-africa" }, "."] },
  closing,
];

export const UNRELIABLE_FAQ: FaqItem[] = [
  { q: "Can I monitor a solar site without a constant internet connection?", a: "Yes, if a datalogger on site stores the readings and sends them when the connection returns. You won't see live data during the dropout, but the history can still be complete." },
  { q: "Is solar data lost when the internet goes down?", a: "That depends on the logger. Some store readings and resend them, and others don't. Meters with a running total still give you the energy for the whole gap." },
  { q: "How do I know whether a site is offline or has a fault?", a: "Look at what went quiet. If every device stopped reporting at the same minute, suspect the router, the link or the power supply. If one inverter is silent and the meter still reports, check that inverter first." },
];

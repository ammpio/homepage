// 28 December 2026: lender reporting for C&I solar in East Africa (wording supplied by the user).
// English source strings; es/pt live in src/i18n/batch18-translations.ts. Generated together so keys stay in sync.
import type { BlogBlock } from "./blog-posts";
import type { FaqItem } from "./faq";
import { closing } from "./blog-scheduled";
import { assetUrl } from "@/lib/assets";
import lenderCover from "@/assets/blog-lender-cover.jpg.asset.json";

export const LENDER_SLUG = "lender-reporting-ci-solar-east-africa";
export const LENDER_TITLE = "Lender reporting for C&I solar in East Africa: what to put in the monthly report";
export const LENDER_EXCERPT = "Seven sections for a monthly lender report, how to handle weak connectivity and estimated data, and how to stop rebuilding it by hand.";
export const LENDER_LINK_LABEL = "Lender reporting for C&I solar in East Africa";

export const LENDER_COVER = {
  src: assetUrl(lenderCover),
  alt: "A lender report with seven rows, a dotted line linking one row to its source note, and a pink approval check mark",
};

export const lenderBody: BlogBlock[] = [
  {"type": "paragraph", "text": "A monthly lender report for a commercial and industrial (C&I) solar portfolio should show generation against budget, availability, performance ratio, energy losses by cause, billing and savings, data quality, and open issues with a plan. Keep the same sections, the same KPIs and the same order every month, for every site."},
  {"type": "paragraph", "text": "In East Africa the hard part is often the data. Sites in Kenya, Uganda and Tanzania can mix inverter brands, run a diesel genset next to the solar, and lose their connection for hours. This guide covers what to put in the report and how to keep it reliable."},
  {"type": "heading", "text": "Start with the loan agreement"},
  {"type": "paragraph", "text": "Your loan agreement decides what you have to report, how often and by when. Pull out every reporting obligation first: the KPIs, the thresholds, the format and the deadline. Then build one template that covers all of them. If two lenders define availability differently, write both definitions down and label each figure."},
  {"type": "heading", "text": "Seven sections for a monthly lender report"},
  {"type": "table", "headers": ["Section", "What it shows"], "rows": [["Portfolio summary", "Total generation against budget, and the sites that explain most of the gap"], ["Generation against budget", "Actual and budgeted energy per site, for the month and the year to date"], ["Availability", "Share of time each site was able to produce, with grid outages shown separately"], ["Performance ratio", "Calculated the same way for every site and brand, with the irradiance source named"], ["Energy losses by cause", "Downtime, inverter losses, curtailment and soiling, in kWh"], ["Billing and savings", "What was invoiced or saved, from the same data as the energy figures"], ["Data quality and open issues", "Estimated values, missing data, open faults, the owner and the due date"]]},
  {"type": "rich", "parts": ["If the loan was sized on a P90 yield, show actual generation against P90 as well as your own budget. Our post on ", {"a": "benchmarking a portfolio against P50 yield reports", "href": "/blog/benchmark-solar-portfolio-p50-energy-yield-reports"}, " explains the difference."]},
  {"type": "heading", "text": "Separate grid outages from plant faults"},
  {"type": "paragraph", "text": "When a site shows zero output in daylight, there are two very different explanations. If the grid was down, the plant couldn't export. If the grid was up and the plant produced nothing, that's plant downtime. A lender reading one availability figure can't tell them apart, so report them on separate lines. You need grid voltage data to do this; where there isn't any, say the cause is unclear."},
  {"type": "paragraph", "text": "On sites with a genset, add its run hours and output next to solar and battery. That shows how each site was carried through outages."},
  {"type": "heading", "text": "Handle weak connectivity openly"},
  {"type": "list", "items": [[{"b": "Backfill first."}, " Wait for late data to arrive before you calculate the month."], [{"b": "Estimate by a fixed rule."}, " Use the same method each time, such as satellite irradiance when a site sensor is missing."], [{"b": "Flag every estimated value."}, " Say which days were estimated, and why."], [{"b": "Freeze the month."}, " Lock the data set before the report and the invoices go out, so the figures don't change afterwards."]]},
  {"type": "heading", "text": "Explain the variance in two sentences"},
  {"type": "paragraph", "text": "A chart shows that a site missed budget. The lender's next question is why, and what happens next. For each site outside your threshold, write two sentences: the cause with its size in kWh, and the action with a date."},
  {"type": "rich", "parts": [{"b": "Example (made-up numbers, for illustration only):"}, " Site 14 produced 9% less than budget because one of three inverters was off for eight days, a loss of about 2,600 kWh. The replacement part arrives on 12 January, and the site visit is booked for the 14th."]},
  {"type": "heading", "text": "Automate the parts that repeat"},
  {"type": "list", "ordered": true, "items": [[{"b": "Connect every site."}, " Read each brand through its cloud API, and use a datalogger where there isn't one."], [{"b": "Calculate KPIs in one place."}, " Don't copy performance ratio from five vendor portals; each one can calculate it differently."], [{"b": "Save one template."}, " Build the report once and reuse it every month."], [{"b": "Draft the commentary from data."}, " Keep a link from each number to its source."], [{"b": "Have a person approve it."}, " Someone who knows the sites reads it before it goes to the lender."]]},
  {"type": "heading", "text": "How AMMP handles lender reports"},
  {"type": "rich", "parts": ["AMMP brings solar, battery and genset data into one view, through 30+ integrations by cloud API or the AMMP Edge datalogger. KPIs are calculated the same way for every site, and the PV Loss Analysis classifies losses by cause. Reports go out on the schedule you set, with your branding, and billing runs on a monthly data freeze. ", {"a": "Ray", "href": "/ray"}, ", AMMP's AI coworker, drafts the report in Word, PowerPoint or PDF with every number linked to its source. Your team reviews it before it goes out."]},
  {"type": "rich", "parts": ["See ", {"a": "investor and PPA reporting", "href": "/solutions/investor-reporting"}, ", ", {"a": "AMMP in Kenya", "href": "/kenya"}, " and ", {"a": "monitoring and billing for solar energy-as-a-service", "href": "/blog/solar-eaas-monitoring-billing-nigeria-kenya"}, "."]},
  closing,
];

export const LENDER_FAQ: FaqItem[] = [
  {"q": "What should a monthly lender report for a C&I solar portfolio include?", "a": "Generation against budget, availability, performance ratio, energy losses by cause, billing and savings, data quality notes, and open issues with an owner and a date. Check the loan agreement for anything else your lender requires."},
  {"q": "How do you report availability when the grid is unreliable?", "a": "Show grid outages and plant downtime on separate lines. Grid voltage data tells them apart. Without it, mark the cause as unclear."},
  {"q": "Can estimated data go into a lender report?", "a": "Yes, if each estimated value is flagged with the reason and the method. Freeze the month's data before the report goes out, so the figures stay the same."},
];

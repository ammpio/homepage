import type { BlogBlock } from "./blog-posts";
import billingCover from "@/assets/blog-billing-cover.jpg.asset.json";
import guaranteesCover from "@/assets/blog-guarantees-cover.jpg.asset.json";
import toolsCover from "@/assets/blog-reporting-tools-cover.jpg.asset.json";
import { assetUrl } from "@/lib/assets";

export const covers2 = {
  billing: { src: assetUrl(billingCover), alt: "Three data source cards connected by dotted pink lines to one invoice with a pink total bar" },
  guarantees: { src: assetUrl(guaranteesCover), alt: "Monthly bars against a dashed pink guarantee line, with check dots under each month and one grey month" },
  tools: { src: assetUrl(toolsCover), alt: "Three criteria cards side by side with pink and grey rows and a pink check mark" },
};

const closing: BlogBlock = { type: "rich", parts: ["Questions about your own portfolio? Write to ", { a: "sales@ammp.io", href: "mailto:sales@ammp.io" }, "."] };

export const billingBody: BlogBlock[] = [
  {"type": "paragraph", "text": "Every month, an operator selling power under a PPA has to turn raw data into an invoice someone will pay. On five sites, a spreadsheet works. On fifty or more commercial and industrial (C&I) sites across different inverter brands, meters and tariffs, the spreadsheet becomes the risk. One wrong cell, one missing week of meter data or one outdated tariff, and the invoice is disputed."},
  {"type": "paragraph", "text": "Automated PPA billing means the same steps happen the same way every month, for every site, with a record of where each number came from. This guide covers those steps."},
  {"type": "heading", "text": "1. Start from the right data sources"},
  {"type": "paragraph", "text": "Billing needs three kinds of data:"},
  {"type": "list", "items": ["Meter data: the billing meter is the reference wherever one exists. It measures what was actually delivered to the customer.", "Inverter data: the backup when a meter drops out, and the way to check that meter readings make sense.", "Tariff data: the price per kWh, which can change by time of day, season or contract year."]},
  {"type": "paragraph", "text": "A multi-brand monitoring platform pulls meter and inverter data into one place, so billing doesn't depend on logging into each vendor portal."},
  {"type": "heading", "text": "2. Check data quality before anything is billed"},
  {"type": "paragraph", "text": "Before a number goes on an invoice, run checks on it:"},
  {"type": "list", "items": ["Gaps: missing intervals, a meter that was offline, an API that stopped sending.", "Spikes and flat lines: values that are physically impossible, or a meter stuck on the same reading.", "Meter vs inverter: if the two disagree by more than the expected losses, look at it before billing."]},
  {"type": "paragraph", "text": "Flag each issue on the site and the month it affects, so someone reviews it before the invoice goes out, not after the customer calls."},
  {"type": "heading", "text": "3. Freeze the month"},
  {"type": "paragraph", "text": "Data keeps arriving after the month ends. A vendor API comes back and fills a gap, or a meter uploads late. To keep invoices stable, set a monthly data freeze: a fixed day after month-end when that month's data is locked for billing. Changes after the freeze go into the next invoice as a correction, with a note. They don't silently change an invoice that has already been sent."},
  {"type": "heading", "text": "4. Write estimation rules down"},
  {"type": "paragraph", "text": "Some gaps can't be filled. The contract should say what happens then, and the billing process should follow it the same way every time. Common rules:"},
  {"type": "list", "items": ["Use inverter data, adjusted for typical losses, when the meter is missing.", "Use irradiance-based expected yield when both are missing.", "Mark every estimated value on the invoice or in its backup report."]},
  {"type": "paragraph", "text": "The key word is *marked*. Estimated values are fine when both sides agreed how to calculate them and can see where they were used."},
  {"type": "heading", "text": "5. Model the tariff structure properly"},
  {"type": "paragraph", "text": "PPA tariffs are rarely one flat price. Common structures:"},
  {"type": "list", "items": ["Flat rate, often with yearly escalation.", "Time-of-use, with different prices for peak, standard and off-peak hours.", "Discount to grid, where the PPA price is set as a percentage below the utility tariff the customer would otherwise pay."]},
  {"type": "paragraph", "text": "Discount-to-grid and savings reports both need the utility tariff for each site. AMMP keeps a tariff database for this, so the comparison uses the tariff that actually applies to the site."},
  {"type": "heading", "text": "6. Separate savings reports from invoices"},
  {"type": "paragraph", "text": "Two documents, two audiences:"},
  {"type": "list", "items": ["The PPA invoice says how many kWh were delivered and what is owed.", "The savings report shows the customer what they saved compared with the grid. It's often what keeps them happy with the contract."]},
  {"type": "paragraph", "text": "Both should come from the same frozen data, so the numbers always match."},
  {"type": "heading", "text": "7. Deliver on a schedule, in the format people use"},
  {"type": "paragraph", "text": "Billing runs to a calendar. Schedule reports to go out automatically after the freeze, in Word, PowerPoint or PDF, and with your own branding on reports where customers expect it. Nobody should need to log in to get their invoice."},
  {"type": "heading", "text": "Where Ray helps"},
  {"type": "paragraph", "text": "Ray, AMMP's AI coworker, checks every site daily. He flags data gaps and meter-versus-inverter differences before month-end, so they are fixed before the freeze rather than found during billing. He also drafts the monthly reports for a person to review and send."},
  {"type": "rich", "parts": ["See how this works across a portfolio on ", {"a": "investor and PPA reporting", "href": "/solutions/investor-reporting"}, "."]},
  closing,
];

export const guaranteesBody: BlogBlock[] = [
  {"type": "paragraph", "text": "A performance guarantee is only worth something if you can show, month by month, whether it is being met. Many portfolios find out at year-end, when a guarantee has already been missed and the evidence is spread across vendor portals, emails and site visit notes. Here is a step-by-step way to track guarantees across a commercial and industrial (C&I) solar portfolio."},
  {"type": "heading", "text": "Step 1: Write the guarantee into the contract terms precisely"},
  {"type": "paragraph", "text": "Get these details out of the PDF and into a structured record for each site:"},
  {"type": "list", "items": ["The KPI (performance ratio, availability or energy yield).", "The threshold, for example 98% availability.", "The period: monthly, quarterly or yearly.", "Exclusions: grid outages, curtailment, force majeure, customer-caused downtime.", "The consequence: penalty, bonus or compensation formula."]},
  {"type": "paragraph", "text": "If the exclusions aren't written down, every missed month turns into an argument."},
  {"type": "heading", "text": "Step 2: Pick the KPI method and use it everywhere"},
  {"type": "list", "items": ["Performance ratio (PR): use IEC 61724, the usual reference. Decide where irradiance comes from (an on-site sensor or satellite data) and use the same source for the whole period.", "Availability: decide between time-based availability (hours the plant could run) and energy-based availability (energy lost while it couldn't). They give different results, so the contract should name one."]},
  {"type": "heading", "text": "Step 3: Normalise across brands"},
  {"type": "paragraph", "text": "Each inverter portal calculates PR and availability its own way. If you take the vendor's number, a Huawei site and an SMA site are measured with different rulers. Calculate KPIs on one platform with one method for every brand, so sites are compared on equal terms."},
  {"type": "heading", "text": "Step 4: Track monthly, even when the guarantee is yearly"},
  {"type": "paragraph", "text": "A yearly guarantee is missed one month at a time. Track the KPI every month against the share of the yearly target you need by then. A site at 97.6% in May, against a 98% yearly guarantee, still has time to recover. In November, it may not."},
  {"type": "heading", "text": "Step 5: Collect evidence as you go"},
  {"type": "paragraph", "text": "For every month below target, keep:"},
  {"type": "list", "items": ["The KPI calculation and the data behind it.", "Excluded periods, with the reason (grid outage, curtailment) and the source.", "Related tickets and O&M response times."]},
  {"type": "paragraph", "text": "Evidence collected at the time is much stronger than evidence rebuilt a year later."},
  {"type": "heading", "text": "Step 6: Act before the guarantee is missed"},
  {"type": "paragraph", "text": "Set alerts on the trend, not only on the final number. When a site is heading toward the threshold, raise a ticket, rank it by what is at stake, and check that the O&M contractor responds within the contract's response times."},
  {"type": "heading", "text": "Where Ray helps"},
  {"type": "paragraph", "text": "Ray tracks contract terms across the portfolio every day. When a site drifts toward its guarantee, he raises it with the impact attached. When a claim is due, he drafts it with the evidence: the KPI calculation, excluded periods and related tickets. A person reviews it before anything is sent."},
  {"type": "rich", "parts": ["Read more on ", {"a": "O&M and SLA tracking", "href": "/solutions/om-sla-tracking"}, "."]},
  { type: "rich", parts: ["If you are an EPC still answering for a guarantee after handover, see ", { a: "monitoring software for solar EPCs and ESCOs", href: "/compare/best-epc-solar-monitoring-software" }, "."] },
  closing,
];

export const toolsBody: BlogBlock[] = [
  {"type": "paragraph", "text": "Investors want the same thing every quarter: what the portfolio produced, how it performed against plan, what went wrong and what it earned. Which tool you use decides whether that report takes an afternoon or a week. This guide gives the criteria that matter for commercial and industrial (C&I) portfolios, then a neutral look at the main platforms."},
  {"type": "heading", "text": "The criteria"},
  {"type": "heading", "text": "1. Data sources"},
  {"type": "paragraph", "text": "Can the tool pull meter, inverter, battery and weather data from every brand you run? A reporting tool is only as complete as the data it can reach."},
  {"type": "heading", "text": "2. Consistent KPIs"},
  {"type": "paragraph", "text": "Are performance ratio, availability and yield calculated the same way for every site and brand? Investors compare sites with each other, so they need to be measured the same way."},
  {"type": "heading", "text": "3. Billing and savings support"},
  {"type": "paragraph", "text": "Can the same data produce PPA invoices and savings reports, so the investor report and the customer invoice never disagree?"},
  {"type": "heading", "text": "4. Formats and branding"},
  {"type": "paragraph", "text": "Does it produce Word, PowerPoint or PDF, with your branding where your investors expect it?"},
  {"type": "heading", "text": "5. Scheduling"},
  {"type": "paragraph", "text": "Can reports go out automatically on a calendar, without someone building them by hand each time?"},
  {"type": "heading", "text": "6. Data access"},
  {"type": "paragraph", "text": "Is there an API, or an MCP server for AI assistants, so finance teams can pull the data into their own models?"},
  {"type": "heading", "text": "The platforms"},
  {"type": "paragraph", "text": "Short, neutral descriptions based on our published comparisons:"},
  {"type": "list", "items": ["Meteocontrol: an established, hardware-linked monitoring solution with a long track record in solar. Fits solar portfolios that already run on Meteocontrol hardware.", "Power Factors: renewable asset performance management software. Teams already using it can keep it and add AMMP AI (Ray) on top.", "AlsoEnergy PowerTrack: monitoring and reporting for solar and storage portfolios with a widely deployed, standardised feature set. Fits portfolios whose requirements match a standard template.", "QOS Energy: an asset performance management platform focused mainly on utility-scale wind and solar. Fits utility-scale operators.", "Bazefield: a SCADA and operations management platform with particular strength in utility-scale projects that need advanced control.", "Univers (EnOS): one of the world's largest energy IoT platforms, serving major utilities, enterprises and governments.", "Manufacturer portals: each inverter brand's own portal. Fits single-brand portfolios that only need that brand's data.", "AMMP: a vendor-agnostic platform for solar, battery, hybrid, wind and genset portfolios. AMMP OS Platform covers monitoring, reporting and commercials. AMMP AI (Ray) drafts reports and can also run on top of an existing monitoring stack. Fits mixed-brand commercial and industrial portfolios that want one source of truth for reporting and contract tracking."]},
  {"type": "heading", "text": "How to choose"},
  {"type": "paragraph", "text": "Start with your fleet. For a single brand, the manufacturer's portal may be enough. For utility-scale plants that need control, look at the SCADA-focused platforms. For a mixed-brand commercial and industrial portfolio where reporting, billing and contract tracking matter as much as monitoring, put the six criteria above to each vendor and ask to see a real report built from your own data."},
  {"type": "heading", "text": "Reporting for O&M teams and clients"},
  {"type": "paragraph", "text": "Investor reports are only one kind of report. O&M teams and their clients need operational reports too, and the same tool should produce both from the same data."},
  {"type": "list", "items": ["Operational vs investor reports: operational reports cover alarms, tickets, response times and site availability for the people running the fleet; investor reports cover generation, performance against plan and revenue.", "SLA and availability evidence: O&M contracts are judged on availability and response times, so the report should show both against the contract terms, with the underlying data behind each number.", "Scheduled delivery: monthly O&M and client reports should go out on a fixed calendar, without someone rebuilding them each month.", "Client-facing reports: clients want a clear view of their own sites, with your branding on reports, and ideally access to their own systems between reports."]},
  {"type": "rich", "parts": ["For O&M teams, see ", {"a": "O&M SLA tracking", "href": "/solutions/om-sla-tracking"}, " and our comparison of ", {"a": "solar and battery O&M platforms", "href": "/compare/best-solar-om-platforms"}, "."]},
  {"type": "rich", "parts": ["See how AMMP handles it on ", {"a": "investor and PPA reporting", "href": "/solutions/investor-reporting"}, "."]},
  closing,
];

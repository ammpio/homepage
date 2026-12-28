import type { BlogBlock } from "./blog-posts";
import type { FaqItem } from "./faq";
import multibrandCover from "@/assets/blog-multibrand-cover.jpg.asset.json";
import alarmsCover from "@/assets/blog-alarms-cover.jpg.asset.json";
import reportsCover from "@/assets/blog-reports-cover.jpg.asset.json";
import { assetUrl } from "@/lib/assets";

export const closing: BlogBlock = { type: "rich", parts: ["Questions about your own portfolio? Write to ", { a: "sales@ammp.io", href: "mailto:sales@ammp.io" }, "."] };

export const checklistBody: BlogBlock[] = [
  { type: "paragraph", text: "Most renewable energy portfolios don't start multi-brand. They become it. One EPC installs Huawei, the next installs SMA, a battery project brings in Victron, and three years later the operations team logs into four vendor portals every morning, each with its own KPIs and its own alarms." },
  { type: "paragraph", text: "At that point a portfolio monitoring platform looks obvious. The hard part is telling a platform that really unifies your fleet from one that shows a nice dashboard in the demo and falls apart on your data. These five questions do that. Ask them before the demo, and ask for the answers in writing." },
  { type: "heading", text: "1. Which of my brands connect by cloud API, and which need hardware on site?" },
  { type: "paragraph", text: "This is the question that decides your rollout cost. Most current inverter brands offer a cloud API: Huawei, SMA, Sungrow, SolarEdge, Fronius, GoodWe and others. Connecting those is a configuration job, usually done in days. Older inverters, gensets, some meters and anything behind a site firewall often need a datalogger on site." },
  { type: "paragraph", text: "Send the vendor your device list by brand and model, and ask for a table back: API or logger, typical setup time, and one-off cost per site. A platform that says \"we integrate with everything\" without that table hasn't looked at your fleet yet." },
  { type: "heading", text: "2. How are KPIs calculated across brands?" },
  { type: "paragraph", text: "Every inverter portal calculates performance ratio, availability and yield its own way. Some use plane-of-array irradiance, some use satellite data, some leave out curtailment and some don't. Put three brands side by side and you're comparing three different definitions." },
  { type: "paragraph", text: "Ask which standard the platform uses (IEC 61724 is the usual reference for PR), where irradiance comes from when a site has no sensor, and whether the method is the same for every brand. If KPIs are only passed through from vendor portals, your portfolio ranking is noise." },
  { type: "heading", text: "3. What happens when a vendor API goes down?" },
  { type: "paragraph", text: "It will. Vendor clouds have outages, rate limits and silent changes to their APIs. The questions that matter: how fast does the platform notice missing data, does it backfill when the API comes back, and is backfilled or estimated data marked as such?" },
  { type: "paragraph", text: "The last point matters most if you bill from this data. An invoice built on estimated values that nobody flagged is a dispute waiting to happen." },
  { type: "heading", text: "4. Can alert rules be set per site, per group and per portfolio?" },
  { type: "paragraph", text: "One threshold across 200 sites gives you one of two outcomes: so many alerts that people stop reading them, or thresholds so loose that real faults slip through. Rooftop sites with shading, ground-mount sites and hybrid sites with gensets need different rules." },
  { type: "paragraph", text: "Ask to see how rules are set at each level, how vendor alarms are filtered or grouped, and how alerts reach people: email, Microsoft Teams, Slack, webhooks into your ticketing tool. Then ask how many alerts a typical site produces per week. The number tells you more than the feature list." },
  { type: "heading", text: "5. Can you get your data out?" },
  { type: "paragraph", text: "Your monitoring data will outlive any one tool. Ask for a documented API, bulk exports in CSV or Parquet, and whether there are per-seat or per-call fees on either. A newer question worth adding: is there an MCP server, so AI assistants such as Claude or Copilot can query your portfolio directly, with the same permissions as your team?" },
  { type: "paragraph", text: "If getting data out is hard or expensive, switching later will be too." },
  { type: "heading", text: "The short version" },
  { type: "paragraph", text: "You're buying three things: coverage of every brand you run, one consistent way of measuring them, and freedom to take your data elsewhere. The five answers above tell you whether you'll get all three." },
  { type: "paragraph", text: "AMMP OS is built around exactly these questions. It connects to 30+ vendor platforms by cloud API or the AMMP Edge datalogger, calculates KPIs the same way across brands, and gives you your data through a Data API and an MCP server." },
  closing,
];

export const alarmsBody: BlogBlock[] = [
  { type: "paragraph", text: "To prioritise solar faults across a portfolio, estimate the energy each fault loses per day, multiply it by what that energy is worth at that site, add any contract penalty at risk, and divide by the time it takes to fix. Work from the top of that list. Vendor severity labels and arrival order leave out the money." },
  { type: "paragraph", text: "A portfolio of 200 renewable energy sites can produce hundreds of alarms on a bad day. Most O&M teams work through them in one of two ways: oldest first, or by the severity label the inverter vendor attached. Both are cheap to run. Both send crews to the wrong fault surprisingly often." },
  { type: "paragraph", text: "A vendor's \"critical\" label describes the device. Your losses depend on the site: how much energy is at risk, what it's worth, and what the contract says happens if availability drops." },
  { type: "postLink", label: "Too many alarms to rank? Read: how to cut alarm noise in solar monitoring", slug: "reduce-solar-monitoring-alarm-noise" },
  { type: "heading", text: "Why a ranked list pays off" },
  { type: "rich", parts: ["Downtime isn't spread evenly. NREL studied 1,128 US solar systems and found a median availability of 99% after the first six months. The weakest tenth sat at 95% or below (", { a: "NREL, 2024", href: "https://www.osti.gov/biblio/2318550" }, "). A small group of sites carries much of the loss, so the order in which you visit them matters."] },
  { type: "heading", text: "The four numbers behind every fault" },
  { type: "list", items: [
    [{ b: "Energy at risk." }, " How many kWh will this fault cost per day if nobody acts? Estimate it from the share of the plant affected, its capacity, and the irradiance forecast."],
    [{ b: "Value per kWh." }, " Use the PPA rate or the tariff the customer avoids, including time-of-use windows. A kWh lost at 17:00 on a peak tariff can be worth several times a kWh lost at noon."],
    [{ b: "Contract exposure." }, " Does this fault push the site toward an availability or performance guarantee? A fault that crosses that line costs the lost energy plus the penalty."],
    [{ b: "Time to fix." }, " A remote reset takes minutes. A truck roll to a remote site takes a day and a technician."],
  ] },
  { type: "rich", parts: [{ b: "Priority = (kWh at risk per day × value per kWh + contract penalty at risk) ÷ time to fix" }] },
  { type: "heading", text: "Worked example: the derating beats the shutdown" },
  { type: "paragraph", text: "These are made-up round numbers, for illustration only. Both sites expect 4 kWh per kWp today, neither is close to a penalty, and both faults need a one-day visit." },
  { type: "table", headers: ["", "Fault A", "Fault B"], rows: [
    ["Site", "2 MWp commercial plant", "200 kWp rooftop"],
    ["Fault", "Output 15% below expected", "One of four equal inverters is off"],
    ["Vendor label", "Warning", "Critical"],
    ["Expected energy per day", "8,000 kWh", "800 kWh"],
    ["Energy lost per day", "1,200 kWh", "200 kWh"],
    ["Value per kWh", "€0.10", "€0.15"],
    [[{ b: "Lost per day" }], [{ b: "€120" }], [{ b: "€30" }]],
  ] },
  { type: "paragraph", text: "Fault B looks worse in the alarm queue. Fault A costs four times as much, so the crew goes there first. If B turns out to need only a 15-minute remote reset, do that before anyone leaves the office; the division by time to fix gives you the same answer." },
  { type: "heading", text: "Six steps from alarm to repair" },
  { type: "list", ordered: true, items: [
    [{ b: "Filter the noise." }, " Take out short communication drops and expected alerts during planned maintenance."],
    [{ b: "Group by cause." }, " A grid outage trips every inverter on a site. That's one fault with one owner."],
    [{ b: "Measure the energy gap." }, " Compare actual output with what irradiance says the site should make. A ", { a: "loss waterfall", href: "/blog/why-is-solar-performance-ratio-dropping-loss-waterfall" }, " separates equipment faults from curtailment and soiling."],
    [{ b: "Put a price on it." }, " Apply the site's PPA rate or tariff, then add any penalty the fault could trigger."],
    [{ b: "Check remotely, then dispatch." }, " Send the evidence with the ticket: which device, since when, how much energy is at stake and what was already tried."],
    [{ b: "Verify the recovery." }, " Close the ticket once output is back at its expected level over a full sunny day."],
  ] },
  { type: "heading", text: "Four habits that hide expensive losses" },
  { type: "list", items: [
    [{ b: "Sorting by vendor severity." }, " Each brand defines \"critical\" its own way, so the labels can't be compared across a mixed fleet."],
    [{ b: "Working by region or alphabet." }, " It feels tidy, and a high-value outage waits its turn. Set the route by value first, then add smaller jobs the crew will drive past."],
    [{ b: "Treating a cleared alarm as a fixed fault." }, " Inverters can restart by themselves after a trip. If the same code returns every afternoon, the cause is still there."],
    [{ b: "Keeping it all in a spreadsheet." }, " That works for a dozen sites. Past that, tariffs, contract terms and forecasts go out of date, and the ranking drifts back to oldest first."],
  ] },
  { type: "heading", text: "Where AI helps" },
  { type: "paragraph", text: "The work is repetitive, and the inputs already sit in your monitoring, contract and tariff data. An AI agent can check yesterday's performance across every site before the team logs on, estimate the energy and money at risk, and hand over a ranked list with the evidence attached." },
  { type: "paragraph", text: "Three rules keep it trustworthy:" },
  { type: "list", items: [
    "Every number in the ranking links to the data behind it, so anyone can check it.",
    "The agent proposes; your team decides what gets fixed and when.",
    "When data is missing or a contract term is unclear, the agent says so.",
  ] },
  { type: "rich", parts: ["That's the job we built ", { a: "Ray", href: "/ray" }, ", AMMP's AI coworker, to do. He checks every site each morning, ranks issues by operational and commercial impact, opens tickets with the evidence, and works in Microsoft Teams, Slack or AMMP OS. He doesn't control hardware. Ray can run on AMMP OS or on top of an existing monitoring stack such as Meteocontrol or Power Factors."] },
  { type: "rich", parts: ["Choosing a tool for this? See ", { a: "solar O&M software compared", href: "/compare/best-solar-om-platforms" }, "."] },
  closing,
];

export const alarmsHowTo = {
  name: "How to rank solar faults by lost revenue",
  steps: ["Filter the noise.", "Group by cause.", "Measure the energy gap.", "Put a price on it.", "Check remotely, then dispatch.", "Verify the recovery."],
};

export const alarmsFaq: FaqItem[] = [
  { q: "How do you calculate the revenue lost to a solar fault?", a: "Multiply the energy lost per day by the site's PPA rate or avoided tariff. A site that expects 8,000 kWh a day and runs 15% low loses 1,200 kWh. At €0.10 per kWh, that's €120 a day." },
  { q: "Should a critical inverter alarm always come first?", a: "No, with one exception: anything that could be a safety risk goes to the front whatever it costs. For everything else, a warning on a large site can cost more per day than a critical alarm on a small one." },
  { q: "When is a spreadsheet enough?", a: "For about a dozen sites with stable tariffs. Beyond that, keeping tariffs, contract terms and forecasts current by hand stops being realistic." },
];

export const reportsBody: BlogBlock[] = [
  { type: "paragraph", text: "The monthly investor report is one of the most expensive documents an asset manager produces. It rarely holds anything new: generation, performance ratio, availability, savings, and a page of commentary on what went wrong. Most of the effort goes into pulling numbers from several tools, pasting them into a template, and checking them twice. Very little goes into the commentary, which is the part investors actually read." },
  { type: "paragraph", text: "That split makes reporting a good fit for AI, as long as you're clear about which parts you hand over." },
  { type: "heading", text: "What to automate" },
  { type: "rich", parts: [{ b: "The data pull." }, " Generation, PR, availability, savings and billing figures per site, from one source of truth. If your monitoring data is already standardised across brands, this step is mostly a query."] },
  { type: "rich", parts: [{ b: "The comparisons." }, " Actuals against budget, against last month and against the same month last year, with every variance above your threshold flagged. This is where manual reporting goes wrong most often, because one wrong cell reference spreads through a whole table."] },
  { type: "rich", parts: [{ b: "The first draft of the commentary." }, " For each flagged variance, the AI drafts a short explanation from the data: which sites, how much energy, which events (downtime, curtailment, soiling, grid outages). Every sentence links to the numbers behind it."] },
  { type: "rich", parts: [{ b: "The formatting." }, " Your Word, PowerPoint or PDF template, filled the same way every month, with charts in your branding."] },
  { type: "heading", text: "What people should keep" },
  { type: "rich", parts: [{ b: "Root causes that aren't in the data." }, " If a site underperformed because a customer disputed an invoice, or a landlord blocked roof access, the data shows the drop but not the reason. Someone who knows the portfolio has to add it."] },
  { type: "rich", parts: [{ b: "Anything forward-looking." }, " Forecasts, guidance, remediation plans and their cost. These are commitments, and a person should make them."] },
  { type: "rich", parts: [{ b: "Sign-off." }, " A named person approves every report before it goes to investors."] },
  { type: "heading", text: "Two rules that make it safe" },
  { type: "paragraph", text: "First, the AI only reports numbers it can trace to source data. If a figure is missing or estimated, the draft says so; it never fills a gap with a plausible guess." },
  { type: "paragraph", text: "Second, every draft has a reviewer. The point is to turn two days of compiling into an hour of checking, with the reviewer's time spent on the commentary instead of the copy-paste." },
  { type: "heading", text: "Where to start" },
  { type: "paragraph", text: "Pick one report, one month and one portfolio. Run the AI draft alongside your usual process, compare the two line by line, and fix what differs. After two or three months you'll know which parts you trust and which still need a person. That's a far better basis for rolling it out than any demo." },
  { type: "rich", parts: ["At AMMP, this is part of what Ray, our AI coworker, does: it pulls the portfolio data from AMMP OS or your existing monitoring stack, drafts the report with every number linked to its source, and delivers it as Word, PowerPoint or PDF for your team to review. More at ", { a: "www.ammp.io/ray", href: "/ray" }, "."] },
  closing,
];

export const covers = {
  multibrand: { src: assetUrl(multibrandCover), alt: "Four separate grey vendor portal panels with an arrow pointing to one unified pink bar chart" },
  alarms: { src: assetUrl(alarmsCover), alt: "A ranked list of four alarms, numbered 1 to 4, with bars and euro signs shrinking from €€€ to none" },
  reports: { src: assetUrl(reportsCover), alt: "A report page with a bar chart, a dotted line linking one bar to a source note, and a pink approval check mark" },
};

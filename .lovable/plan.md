# Blog post: cutting alarm noise in solar monitoring (21 Dec 2026)

## Overlap verdict

As drafted, the post is a near-duplicate. About two thirds of it repeats pages we already have. One third is new and worth publishing.

| Draft part | Already covered by | Verdict |
| --- | --- | --- |
| "Rank every fault by commercial impact" (intro, step 3, criterion 3) | "How to rank solar alarms by revenue risk" (the four numbers and the priority formula) | Repeat |
| "Route alerts into the team's tools" (step 4, criterion 4) | "How to get solar and battery alerts in Microsoft Teams (and Slack)", which also covers alert rules, suppression rules and routing | Repeat |
| "Layer AI over your alert stream" (step 3) | "How to add AI to your existing solar monitoring without replacing the platform" | Repeat |
| "Criteria for evaluating an alert and diagnosis workflow" (multi-brand ingestion, security) | Multi-brand checklist post, /compare pages, /security | Repeat |
| "How AMMP surfaces real faults" (product tour, MCP, Data API, pricing) | Same paragraph as in the last two posts | Repeat |
| FAQ "How can I monitor my solar system?" and "…my solar power inverter?" | Add-AI post FAQ, /faq, /solutions/solar-monitoring | Repeat and off-topic |
| Alarm-load benchmark, suppression and grouping, weekly rule review, "Can an AI coworker change inverter settings?" | Nowhere as a method. The Teams post mentions suppression in one bullet. | New |

## Recommendation: option (a), a new post with a narrower angle

Publish a new post that is only about alarm noise: measure the alarm load, suppress, alert on KPIs, group, review weekly. Ranking, routing and AI each shrink to one sentence with a link to the post that owns the topic.

Why not fold it into the existing alarms post (option b):
- The search intent differs. "Rank alarms by revenue risk" answers what to fix first. This answers how to get fewer alarms in the first place.
- The existing post is a short worked formula. Five more steps would bury it.
- We have enough sourced detail to make the new post concrete: the Alerting documentation covers suppression rules, Standard Alert thresholds, one ticket for several alerts, and CSV export.

Condition: the repeated parts must go, or the two alarm posts compete with each other, which is the problem we just fixed on the comparison pages.

## Title and address

- Title: **How to cut alarm noise in solar monitoring so real faults surface**
- English: `/blog/reduce-solar-monitoring-alarm-noise`
- Spanish: `/es/blog/reducir-ruido-alarmas-monitoreo-solar`
- Portuguese: `/pt/blog/reduzir-ruido-alarmes-monitoramento-solar`
- Author Andreas Lehner (CCO), dated 21 December 2026, category Insights, live immediately.
- Excerpt: "Measure your alarm load, suppress what nobody acts on, alert on KPIs, group related alerts and review the rules every week."

## Structure (sentence case)

1. Opening answer (2–3 sentences)
2. Why raw device alerts drown out real faults (short, with the ABB benchmark)
3. Step 1: Measure your alarm load
4. Step 2: Suppress alerts nobody acts on
5. Step 3: Alert on KPIs instead of device codes
6. Step 4: Group related alerts into one job
7. Step 5: Review the rules every week
8. After the noise is gone: rank and route (two sentences, links to the ranking post and the Teams post)
9. How AMMP handles alarm noise (short)
10. Frequently asked questions (three)

The five steps are headings, so the post gets HowTo schema as well as Article and FAQPage.

FAQs: "How many alarms are too many for a solar O&M team?", "Does suppressing an alert delete it?", "Can an AI coworker change inverter settings when an alarm fires?". The two generic "How can I monitor my solar system / inverter?" questions are dropped (see table).

## Claims changed or cut, and why

| Draft | Change | Why |
| --- | --- | --- |
| Subtitle and intro (two versions of the same sentence) | One direct answer: measure, suppress, alert on KPIs, group, review. | Answer-first; ranking and routing belong to other posts |
| "On a single residential roof, that behavior is manageable. Across… Solis, Sungrow, Huawei, SMA, and GoodWe" | Kept, brands kept. | All five are in ammp-facts |
| ABB "6 alarms per operator hour", ISA-18.2 (2009) | Kept, linked to ABB's article, with ABB's own caveat that it is a simplified rule of thumb from process industries. Presented as a yardstick, since no solar-specific figure exists in our sources. | The ABB page exists and says this word for word (found by web search). The sandbox could not open abb.com itself, so I will test the link again while building and fall back to the general wording without a number if it fails. |
| "Solar O&M teams hit that ceiling fast when…" | "A grid voltage dip or a communication dropout can raise one alert per inverter on a site." | No data for "hit that ceiling fast" |
| "The problem is not a lack of data." | "The data is there. What's missing is a filter." | "Not X, Y" rule |
| "pick a system that diagnoses and prioritizes rather than just notifies" | Cut. | Same rule; ranking post covers it |
| Step 1, IEC 61724-1:2021 | Kept as a general reference, no link; moved into step 3. | As asked |
| Step 2: "KPI-based alerting that accounts for irradiance, site availability, and expected generation" | Kept as general practice. For AMMP: Standard Alerts cover communication failures, battery state of charge and PV generation performance, with editable Warning and Error thresholds; custom KPI alerts are set up with our team. | Alerting documentation |
| Step 2: "Suppress transient communication drops until they persist long enough" | Kept as general practice and a question to ask a vendor. For AMMP only what the documentation says: suppression rules match on content, status level and scope (portfolio, asset groups or assets); suppressed alerts aren't deleted. | A time-delay rule isn't in our sources |
| Step 2: "group cascading inverter faults under a single site-level event" | General practice. For AMMP: select several alerts and create one ticket for all of them; Ray groups repeat alarms. | Alerting documentation; /solutions/backup-power-monitoring |
| Step 3: "an AI coworker scans the fleet, separates commercial losses from minor glitches, and drafts tickets" | One sentence linking to the add-AI post. | Covered there |
| Step 4: "Slack, Microsoft Teams, email, or webhooks" | "Microsoft Teams, Slack, email or a webhook", one sentence, link to the Teams post. | Documentation lists all four; Teams first |
| "engineers do not spend twenty minutes logging into three manufacturer portals" | "so engineers don't have to open each manufacturer portal to check whether a fault is real". | No invented numbers |
| Step 5: weekly review | Kept and expanded: count alerts by origin and by rule, count how many led to a ticket, retire or suppress rules that never did, tighten rules on repeat faults. In AMMP the alert list exports to CSV with origin, status and comments, and the Suppression Rules tab lists active and past rules. | Alerting documentation |
| "When comparing AMMP with single-brand portals like SolarEdge…" | One neutral sentence linked to /compare/solaredge. | Page exists; competitors neutral |
| Criteria section (five bullets) | Cut to three short checks inside the steps. Multi-brand ingestion and security bullets removed. | Repeats other pages |
| "alerts on performance ratio, availability, and loss waterfalls rather than raw inverter status bits" | "alerts on KPIs such as performance ratio and availability". | Loss waterfall is an analysis in our sources, not an alert type |
| "When evidence is incomplete, the system should state that clearly" | Kept as a general criterion only. | As asked |
| "Fronius, Victron, Growatt, Deye, and Solar-Log" list | Cut with the bullet. | Section removed |
| "We built AMMP for… and EPCs who manage… mini-grids after handover" | Cut. The AMMP section says only what AMMP does about alarm noise. | Repeats; audience wording in ammp-facts is asset managers, O&M teams and reporting teams |
| AMMP OS feature list | Reduced to "KPI-based alerting with noise reduction" plus the documented alert functions. | /pricing wording |
| "AMMP Edge dataloggers for non-API equipment", "Modbus, SunSpec", "NOC view" | Cut with the generic FAQs. (All three are in our sources, but off-topic here.) | Scope |
| "Ray checks yesterday's performance… Ray continuously scans the fleet…" | "Ray checks every site each morning, groups repeat alarms and opens tickets. He ranks open issues by operational and commercial impact." | /ray; "continuously scans" isn't supported |
| "Diagnoses, contract checks, and reports can be requested in Slack, Teams, or AMMP OS" | "He works in Microsoft Teams, Slack and AMMP OS, and shows the evidence behind each answer." | /ray; Teams first |
| "Ray can run directly on… Meteocontrol or Power Factors" | Kept, one sentence, link to the add-AI post. | ammp-facts |
| MCP server and Data API sentence | Cut. | Off-topic; covered in the add-AI post |
| "used on 10,000+ sites in 30+ countries… ISO 27001" | "AMMP runs on 10,000+ sites in 30+ countries, with 30+ integrations." ISO sentence cut. | Site wording; security isn't the topic |
| "portfolio data is never used to train external AI models" | Cut with the security bullet. (It is supported by /faq and the Ray security page.) | Scope |
| SolarSaver paraphrase | Cut. The quote is about reporting and billing time, which has nothing to do with alarms. If you want it kept, it goes in word for word from /case-studies. | Off-topic; no alarm-related customer quote in our sources |
| Pricing paragraph | Cut to the closing line: "Talk to our team", linked to /contact. No pricing text. | Off-topic; no figures either way |
| FAQ 1 and 2 (monitor my solar system / inverter, 15-brand list) | Replaced by the two alarm questions above. All 15 brands are on /integrations, so this is a scope cut, not a fact problem. | Repeats; off-topic |
| FAQ 3: "Ray cannot control hardware, does not send control commands, and never changes setpoints" | "No. Ray can't send control commands to equipment or change setpoints, and he doesn't change your settings in AMMP OS. He investigates, explains and drafts; people keep every decision." | Ray data and security documentation, word for word apart from "he" |
| ➀/➁, Sources, "In this article", caption, "Put AI to work", newsletter, "Keep reading" | Removed. | As asked |

## Left out because our sources don't say it

- Any time-delay or "persist for N minutes" setting on AMMP alerts.
- Automatic grouping of cascading faults into one site event by AMMP OS (only manual bulk ticketing and Ray's grouping are documented).
- Any figure for how much alarm volume AMMP or Ray removes.
- A solar-specific alarm-rate benchmark.
- That Ray creates or edits suppression rules. The documentation says he doesn't change settings.

## Where the post gets linked from

- "How to rank solar alarms by revenue risk": a link after the opening paragraphs ("Too many alarms to rank? Cut the noise first").
- "How to get solar and battery alerts in Microsoft Teams (and Slack)": a link at the end of Step 1, next to the suppression rules.
- /ray: a second link under the alarm-ranking section, beside the existing ranking-post link.
- /solutions/solar-monitoring: a link under "Alerts where your team already works".
- Links inside the new post: the ranking post, the Teams post, the add-AI post, the battery monitoring post, /compare/solaredge, the Alerting documentation page, /ray, /contact, and the ABB article (external).
- Related cards under the post: AMMP OS Platform, Meet Ray.
- Sitemap, hreflang, llms.txt and llms-full.txt pick the post up through the normal blog wiring.

## Technical details

- New `src/data/blog-scheduled-15.ts` (body, FAQ, slug, title, excerpt, step headings) and `src/i18n/batch15-translations.ts` (es/pt), registered in `blog-posts.ts`, `blog-schedule.ts`, `authors.ts` and `dictionaries.ts`; es/pt slugs in `SLUG_ALIASES`, plus a case in `src/i18n/localized.test.ts`.
- `howTo.steps` lists the five step headings exactly as shown, so `src/lib/howto.ts` builds the HowTo JSON-LD.
- Cover: reuse the ranking post's cover (`covers.alarms`).
- `postLink` blocks in the two existing posts; `LivePostLink` on /ray and /solutions/solar-monitoring; new link labels get es/pt entries.
- Checks: full test run with `SSR_BASE_URL=http://localhost:8080`; the three addresses for title, hreflang, canonical and Article, FAQPage and HowTo schema; sitemap, llms.txt, llms-full.txt; the page at desktop and phone width; the ABB link.

# Blog post: why performance ratio drops, and the loss waterfall (15 Dec 2026)

## Title and address

- Title: **Why is my solar performance ratio dropping? Find the cause with a loss waterfall**
  - Reason: it opens with the question people type ("why is my performance ratio dropping") and still carries "loss waterfall". "What is a good performance ratio for solar" stays as the first FAQ.
- English: `/blog/why-is-solar-performance-ratio-dropping-loss-waterfall`
- Spanish: `/es/blog/por-que-baja-performance-ratio-solar-cascada-perdidas`
- Portuguese: `/pt/blog/por-que-performance-ratio-solar-esta-caindo-cascata-perdas`
- Spanish and Portuguese text uses the terms the existing PR post already uses for "performance ratio" and "loss waterfall".
- Author Andreas Lehner (CCO), dated 15 December 2026, category Insights, live immediately.
- Excerpt: "A falling PR only helps once it is split into causes. How a loss waterfall does that, in which order, and which data it needs."

## Structure (kept from the draft, headings in sentence case)

1. Opening answer (2–3 sentences, quotable)
2. How a loss waterfall splits one PR figure into its causes
3. Why month-end spreadsheets misread a falling ratio
4. Building the waterfall site by site, every day
5. How AMMP classifies losses (new short section, replaces "This sequence is the work our platform automates")
6. Choosing where your PR diagnosis should run
7. Frequently asked questions (three, with FAQPage schema)

## Claims changed or cut, and why

| Draft | Change | Why |
| --- | --- | --- |
| Buckets: availability, curtailment, clipping, temperature, residual | General method keeps the draft's logic, then a section lists AMMP's eight loss types in AMMP's order: grid downtime, plant downtime, unclear downtime, equipment loss (inverter-specific), plant soiling, plant curtailment, plant clipping, unclassified loss. Each timestamp gets exactly one type. | kpi-calculations.md, "PV loss classification" |
| "An inverter that reported zero output while irradiance was high" as the availability bucket | Plant-level downtime is split into grid, plant and unclear (no voltage data). A single inverter down counts under equipment loss. | Same doc, rules 1–4 |
| Curtailment found "while the setpoint or export limit was active" | Setpoint and export-limit data presented as general practice. For AMMP: plant-wide loss where output doesn't follow irradiance. | The doc describes no setpoint input |
| Temperature loss as its own bar, "apply temperature correction" as a platform step | Presented as general practice. For AMMP: the weather-corrected PR variant corrects for module temperature in the baseline; there is no temperature loss type. | kpi-calculations.md, PR section |
| Clipping isolation | Kept, and stated as supported: plant clipping is its own type; clipping on single inverters counts under equipment loss. | Rules 4 and 7 |
| Soiling sits in the residual | General method keeps "residual". For AMMP, soiling is its own plant-wide type; shading, string faults, degradation and sensor drift are not named types, so they stay general practice. | Rule 5; nothing in sources on the others |
| "Residual bar" | For AMMP called "unclassified loss": data issues, satellite irradiance mode and small gaps in the energy balance. | Rule 8 |
| Data gaps "excluded from both bars" | Kept as general practice. For AMMP: missing irradiance or invalid power is reported as unclassified, and a day with more than 30% of its irradiated intervals missing is reported as unclassified in full. | "Days with sparse data" |
| (not in draft) | Added: with satellite irradiance, only the three downtime types and plant clipping are classified; soiling, curtailment and inverter underperformance show as unclassified. Added the data the full waterfall needs: plant DC capacity, inverter AC and DC capacity, irradiance, plant and inverter PV power, grid voltage, grid power. | "Satellite irradiance mode", "Data needed" |
| "IEC 61724", "low-irradiance cut-off" | "IEC 61724-1"; AMMP excludes timestamps below 50 W/m². | PR section |
| "This sequence is the work our platform automates." | Cut. Replaced by the section on what AMMP classifies; trending the residual, setpoint checks and routing buckets to owners stay as general method. | Not supported as a whole |
| "Ray checks yesterday's performance across every site and opens the tickets that need input." | "Ray checks every site each morning, groups repeat alarms and opens tickets." | Wording on /solutions/backup-power-monitoring and /ray |
| "Ray continuously scans the fleet and ranks issues by operational and commercial impact." | "He ranks open issues by operational and commercial impact." "Continuously scans" cut. | /ray, ammp-facts |
| "The highest-value loss is handled first, even if it is not the lowest PR." | "So the team fixes the most expensive problem first." People keep the decision. | /ray |
| "Diagnosis, contract checks and reports are answered by Ray in Slack." | "Ray diagnoses root causes, checks SLAs and contracts with evidence, and drafts reports in Word, PowerPoint or PDF. He works in Microsoft Teams, Slack and AMMP OS." | /ray, ammp-facts |
| "Those reports draw on the same daily attribution, so the month-end report contains no new analysis." | Cut. Kept: AMMP OS Platform includes performance analysis (PR, availability, loss waterfall) and automated technical and financial PDF reports. | Only the two features are on /pricing |
| SolarSaver quote, Chris Robinson | Kept. Quote, name and role match /case-studies word for word. Lead-in changed to say it is about reporting time, not about the waterfall. | /case-studies |
| "KPI-based, with noise reduction" | Kept. | /pricing |
| "A waterfall bucket that crosses its threshold raises one alert instead of a flood of device messages." | Cut. | Not in sources |
| "Cloud-to-cloud API integrations ... without additional hardware. Equipment without an API needs AMMP Edge dataloggers." | Kept, reworded: AMMP connects through manufacturers' cloud APIs with no additional hardware; equipment without a cloud API can be read on site with the AMMP Edge datalogger. 30+ integrations. | FAQ, /use-cases/epcs |
| "Ray runs on AMMP OS or on existing infrastructure such as Meteocontrol or Power Factors." | Kept as "on AMMP OS or on top of an existing monitoring stack such as Meteocontrol or Power Factors", both named neutrally. "The gap is the diagnosis, not the dashboards" rewritten. | ammp-facts |
| "Our MCP server connects Claude, Copilot or your own agent" | Kept as "Claude, ChatGPT, Copilot or your own agent", add-on to either module. | /mcp, ammp-facts |
| Pricing paragraph | "AMMP is priced as an annual subscription per MWp of installed capacity. There are two modules, AMMP AI and AMMP OS Platform; take one or both. Prices are not published; contact sales@ammp.io." No figures. | ammp-facts, FAQ |
| "has already cost five weeks of yield" | "has gone unnoticed for about a month". | The dates given don't add up to five weeks |
| FAQ 2 title | "How do you calculate performance ratio for a solar system?" Formula matches the doc (AC energy, installed DC capacity, plane-of-array irradiation, 1,000 W/m²). | Grammar; PR section |
| FAQ 3: "It can work alongside ...", "with full access to your portfolio data", "inside Slack, Microsoft Teams or the AMMP OS workspace" | "He"; "full access" cut; "Microsoft Teams, Slack and AMMP OS". | Standing rules; not in sources |
| "➀" marker and "Sources" block | Removed; links stay inline. | As asked |

Style edits only where needed: "not X, it's Y" sentences rewritten, active voice, contractions.

## Left out because our sources don't say it

- A number or range for a "good" PR (FAQ 1 stays method-only).
- Whether loss types can trigger alerts, and whether reports include the waterfall chart.
- Whether Ray reads the loss classification directly.
- Soiling or degradation trending over weeks in AMMP.

## Where the post gets linked from

- The PR calculation post (`/blog/calculate-performance-ratio-solar-portfolio`): link after the portfolio aggregation section.
- The underperformance checklist post (`/blog/why-is-my-solar-portfolio-underperforming`): link near the end of the checklist.
- Links inside the new post: PR calculation post, underperformance checklist, PPA guarantees post, /solutions/solar-monitoring, /solutions/portfolio-benchmarking, /compare/meteocontrol, /case-studies, /ray, /mcp, /pricing, /contact, and the KPI calculations doc.
- Related cards under the post: Solar monitoring, Portfolio benchmarking, Meet Ray.
- Sitemap, hreflang, llms.txt and llms-full.txt pick the post up through the normal blog wiring.

## Technical details

- New `src/data/blog-scheduled-13.ts` (body, FAQ, slug, title, excerpt) and `src/i18n/batch12-translations.ts` (es/pt), registered in `blog-posts.ts`, `blog-schedule.ts`, `authors.ts`, `dictionaries.ts`; es/pt slugs in `SLUG_ALIASES` plus a case in `src/i18n/localized.test.ts`.
- Cover: reuse the PR post's cover (`covers4.pr`).
- No HowTo schema: the steps are a list, not headings.
- `postLink` blocks added to `prBody` and `underperfBody`.
- Checks: full test run with `SSR_BASE_URL=http://localhost:8080`, the three addresses for title, hreflang, canonical, Article + FAQPage schema, and a look at the page at desktop and phone width.

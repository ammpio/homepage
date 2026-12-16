# Blog post: adding AI to existing solar monitoring (16 Dec 2026)

## Title and address

- Title: **How to add AI to your existing solar monitoring without replacing the platform**
  - Reason: it starts with the target query ("how to add AI to existing solar monitoring") and keeps the draft's promise.
- English: `/blog/add-ai-to-existing-solar-monitoring-without-replacing-platform`
- Spanish: `/es/blog/como-anadir-ia-monitoreo-solar-existente-sin-cambiar-plataforma`
- Portuguese: `/pt/blog/como-adicionar-ia-monitoramento-solar-existente-sem-trocar-plataforma`
- Author Andreas Lehner (CCO), dated 16 December 2026, category Insights, live immediately.
- Excerpt: "Four ways to add AI on top of the monitoring you already run, a seven-step rollout and the mistakes that slow teams down."

## Overlap verdict

Partly overlapping, not a duplicate. No existing page covers the rollout itself.

| Existing page | What it already covers | How the new post stays distinct |
| --- | --- | --- |
| /ray, "What is an AI agent for renewable energy operations?" | Definition, what Ray does, what stays with people | The post's "What an AI layer adds" section is cut to one short paragraph and links to /ray for the definition |
| /mcp Data API checklist | Questions to ask a vendor about an API | The post only says when to switch on MCP or the Data API (step 7) and links to /mcp |
| "Can Claude or ChatGPT analyse your solar monitoring data?" post | General assistants on exports vs live data | The post links to it from the security mistake instead of repeating it |
| Migration runbook post | Moving to a new platform | The post is the opposite case (stay on the platform) and links to it for teams that do want to move |
| PR, underperformance and loss waterfall posts | Method | One link each, no method repeated |
| /compare pages | Vendor comparison | Table stays about approaches, with no vendor names in it |

The post's own ground: the four approaches table, the seven-step rollout and the four common mistakes.

## Structure (headings in sentence case)

1. Opening answer (2–3 sentences, quotable)
2. What an AI layer adds to existing solar data (short)
3. Four ways to add AI to fleet operations (table kept)
4. How to roll out an AI layer without migrating your portal (7 steps kept)
5. How an AI layer reads data and ranks issues
6. Where teams go wrong (four mistakes)
7. How AMMP runs alongside your current stack
8. Frequently asked questions (three, with FAQPage schema)

## Claims changed or cut, and why

| Draft | Change | Why |
| --- | --- | --- |
| Intro line "Asset managers can evaluate whether…" | Cut; the post opens with the direct answer. | Answer-first |
| "AI monitoring earns its place when…, not when it adds another dashboard to watch" | "AI monitoring earns its place when it hands the team ranked issues with a diagnosis before the day starts." | "X, not Y" rule |
| "Ripping out working SCADA hardware…" | "Replacing a working platform rarely fixes the real bottleneck: sorting alerts across dozens of sites every morning." | Style; no SCADA claim in sources |
| IEC 61724-1:2021 sentence | Kept as a general reference, no link. | As asked; docs cite IEC 61724-1 |
| "➀", Sources, "Key points", "In this article", "Put AI to work", "Keep reading" | Removed. | As asked |
| "Comparing the best commercial solar monitoring platforms" | Kept, linked to `/compare/best-commercial-solar-monitoring-platforms`. | Page exists |
| "Teams weighing AMMP and SolarEdge monitoring often discover… avoids costly site visits" | Linked to `/compare/solaredge`; reworded to "keep the hardware in the field and unify the software layer". "Often discover" and "costly site visits" cut. | Page exists; the claims aren't in sources |
| Table row 3 output: "Slack, Microsoft Teams, or a unified operations workspace" | "Microsoft Teams, Slack or the monitoring workspace". Same order everywhere in the post. | Teams first |
| Table row 4: "live KPIs, site details, and alert states"; "Claude, Microsoft Copilot, or internal engineering agents" | "assets, KPIs, alerts and time-series"; "Claude, ChatGPT, Copilot or your own agent". | /mcp and FAQ wording |
| "Static threshold rules… flood O&M teams with false positives during curtailment or sensor dropouts" | Kept as general practice, softened to "can flood". | General statement, no AMMP claim |
| Step 2: "(such as Meteocontrol or Power Factors) can feed telemetry directly into an overlay AI service" | Kept as a question to check with the vendor, both named neutrally; links to the migration post for teams that decide to move. | /pricing and docs say Ray can work on top of them; the "how" isn't published |
| Steps 3–4: cloud-to-cloud without new hardware; edge dataloggers for non-API equipment | Kept. Examples changed to "generator controllers, fuel sensors, meters and irradiance sensors". | /integrations; Edge installation doc |
| Step 6: "into Slack or Microsoft Teams" | "into Microsoft Teams or Slack". | Teams first |
| Brand list (Huawei, SMA, Sungrow, Fronius, SolarEdge, Victron, GoodWe, Solis, Deye, Growatt) | Kept; all ten are named in ammp-facts. | ammp-facts |
| "A static alarm cannot easily distinguish gradual module aging from a dirty string, a tripped breaker, or a drifting pyranometer" | Kept as general practice; not stated as something AMMP detects. | Not in sources as an AMMP claim |
| "Automated daily fleet scans compare yesterday's performance…" | General description of a morning check; AMMP specifics moved to the AMMP section. | Keeps general method and AMMP claims apart |
| NREL sentence | Cut. | I have no working link to cite |
| "flags the fault the morning after it occurs and opens a ticket with the supporting diagnosis" | General: "a morning check flags it the next day". | "Silent inverter derating" detection isn't in sources |
| "without writing custom database queries or exporting CSV files from five different portals" | "without exporting files from each portal". | Style |
| Mistake 3: "Modern inverter manufacturers expose cloud APIs…" | "Many manufacturers offer a cloud API." | Too absolute |
| Mistake 4: "Production deployments belong on certified infrastructure…" | Kept as general advice; adds what our sources say: access through the MCP server follows the user's existing permissions, AMMP is ISO/IEC 27001:2022 certified, data is encrypted in transit and at rest. "Site credentials" and "lenders" cut. | /mcp, /security |
| "Ray runs on AMMP OS or directly on existing monitoring infrastructure such as Meteocontrol or Power Factors" | Kept. | /pricing, Meet Ray doc |
| "Every morning, Ray checks yesterday's performance… opens the tickets that need input. Throughout the day, Ray continuously scans…" | "Ray checks every site each morning, groups repeat alarms and opens tickets. He ranks open issues by operational and commercial impact." "Continuously scans" cut. Adds "People decide; Ray doesn't control hardware." | /ray, /solutions/backup-power-monitoring |
| "inside Slack, Microsoft Teams, or the AMMP OS workspace, answering diagnoses, contract checks, and reports in Slack" | "He diagnoses root causes, checks SLAs and contracts with evidence, and drafts reports in Word, PowerPoint or PDF. He works in Microsoft Teams, Slack and AMMP OS." | /ray, ammp-facts |
| AMMP OS Platform feature list | Kept; matches /pricing word for word. | /pricing |
| "used on 10,000+ sites in 30+ countries" | "runs on 10,000+ sites in 30+ countries", plus 30+ integrations. | Site wording |
| "holds ISO 27001 (ISO/IEC 27001:2022) certification" | "AMMP Technologies is ISO/IEC 27001:2022 certified", linked to /security. | /security |
| SolarSaver quote | Kept; quote, name and role match /case-studies word for word. Lead-in: "On reporting time, Chris Robinson… says:". | /case-studies |
| Pricing paragraph | "AMMP is priced as an annual subscription per MWp of installed capacity. There are two modules, AMMP AI and AMMP OS Platform; take one or both. The MCP server and the Data API are add-ons to either module. A minimum annual fee applies. Prices are not published; contact sales@ammp.io." No figures. | ammp-facts; the minimum annual fee is stated on /pricing |
| "the Data API exposes all energy data through a single RESTful API" | Kept as "all your energy data through a single RESTful API". | /pricing |
| FAQ 1: FusionSolar, Sunny Portal, iSolarCloud; "do not combine mixed brands…" | Portal names kept (already on our compare pages), described neutrally as built for the vendor's own hardware. "Free" kept only as "included with the hardware in most cases". "Typically move to…" reworded as a condition, not a trend. | alternatives.ts wording; no trend data |
| FAQ 2: "the strongest fit is…" | Reworded to criteria (one data model across brands, same KPIs, alerts routed to the team), then what AMMP offers; Teams before Slack. | No superlatives about ourselves |
| FAQ 3: "Claude, Copilot, or your own internal AI agent directly to live site details, device telemetry, KPIs, and alert states" | "Claude, ChatGPT, Copilot or your own agent… assets and metadata, KPIs, active and historical alerts, and time-series", add-on to either module. | FAQ, /mcp |

Light style edits only otherwise: active voice, contractions, shorter sentences.

## Left out because our sources don't say it

- How Ray connects technically to Meteocontrol or Power Factors, and how long that takes.
- The NREL finding on early detection (no link I can verify).
- That AMMP detects module ageing, dirty strings, tripped breakers or sensor drift by name.
- Any saving in site visits, budget or time from keeping existing hardware.
- Whether Ray's findings can go into third-party ticketing tools.

## Where the post gets linked from

- The loss waterfall post: link at the end of "Choosing where your PR diagnosis should run".
- /ray: a link under "How Ray reaches your team" (shown only once the post is live).
- Links inside the new post: /ray, /mcp, /integrations, /security, /pricing, /case-studies, /contact, /compare/best-commercial-solar-monitoring-platforms, /compare/solaredge, the loss waterfall post, the "Can Claude or ChatGPT…" post and the migration post.
- Related cards under the post: Meet Ray, MCP server, Integrations.
- Sitemap, hreflang, llms.txt and llms-full.txt pick the post up through the normal blog wiring.

## Technical details

- New `src/data/blog-scheduled-14.ts` (body, FAQ, slug, title, excerpt) and `src/i18n/batch13-translations.ts` (es/pt), registered in `blog-posts.ts`, `blog-schedule.ts`, `authors.ts`, `dictionaries.ts`; es/pt slugs in `SLUG_ALIASES` plus a case in `src/i18n/localized.test.ts`.
- New `table` block type (headers + rows) in `BlogBlock`, rendered in `blog.$slug.tsx` as a real table that scrolls sideways on phones, and included in the read-time and llms-full text handling. The blog has no table block today.
- The seven steps use a new `ordered` flag on the existing list block so they render numbered. No HowTo schema: the steps are list items, not headings.
- Cover: reuse the "Can Claude or ChatGPT…" post's cover.
- `postLink` added to the loss waterfall body; `LivePostLink` added on /ray.
- Checks: full test run with `SSR_BASE_URL=http://localhost:8080`; the three addresses for title, hreflang, canonical, Article + FAQPage schema; sitemap, llms.txt, llms-full.txt; the page and its table at desktop and phone width.

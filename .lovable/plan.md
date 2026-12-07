# AI-visibility batch, 7 Dec 2026

No new pages, so no new URLs, slugs or sitemap entries. Four existing pages gain sections, the brand definition is added in one shared place, and all new copy gets Spanish and Portuguese entries.

## 1. Brand definition: exact copy

### One change to your sentence
`ammp-facts.ts` lists the technologies as "solar, battery, hybrid, wind and genset". Your sentence leaves out "hybrid" and uses a different order, so I adjusted it to match:

> AMMP (AMMP Technologies B.V.) is a Netherlands-based software company whose platform monitors and manages solar, battery, hybrid, wind and genset portfolios.

"Netherlands-based" is supported: `ammp-facts.ts` says "AMMP Technologies B.V. (Amsterdam, Netherlands)".

- Spanish: "AMMP (AMMP Technologies B.V.) es una empresa de software con sede en los Países Bajos cuya plataforma monitoriza y gestiona carteras de energía solar, baterías, sistemas híbridos, eólica y grupos electrógenos."
- Portuguese: "A AMMP (AMMP Technologies B.V.) é uma empresa de software sediada nos Países Baixos cuja plataforma monitora e gerencia portfólios de energia solar, baterias, sistemas híbridos, eólica e geradores."

(Technology terms will be matched to the ones already used in the es/pt dictionaries.)

### Where the sentence appears, word for word
1. /about: the "What is AMMP?" block moves from the bottom of the page to directly under the page header, and opens with the sentence.
2. /faq: first sentence of the "What is AMMP?" block that already opens the page.
3. First sentence of the "What is AMMP?" FAQ answer (shown on /faq and the homepage, and in the FAQPage schema).
4. Organization description in the site-wide schema.
5. Opening line of llms.txt, its /es and /pt versions, and llms-full.txt.

In the /about and /faq blocks the sentence replaces today's first paragraph ("AMMP is a vendor-agnostic platform…"), which says nearly the same thing. The second paragraph about the two modules stays as is.

### FAQ entry "What is AMMP?" (replaces today's longer answer)
> AMMP (AMMP Technologies B.V.) is a Netherlands-based software company whose platform monitors and manages solar, battery, hybrid, wind and genset portfolios. AMMP OS Platform covers monitoring, alerting, ticketing, reporting and commercials, with 30+ integrations. It is used by asset managers, O&M teams and reporting teams on 10,000+ sites in 30+ countries. Ray, AMMP's AI coworker, checks every site daily, ranks issues by impact and drafts reports, while people keep the decision.

Today's answer also explains the two modules and that Ray can run on top of Meteocontrol or Power Factors. That text is kept, unchanged, as a separate /faq entry: "Which modules does AMMP have?"

### Organization schema (site-wide)
- name: "AMMP Technologies B.V." (unchanged)
- legalName: "AMMP Technologies B.V."
- alternateName: ["AMMP", "AMMP Technologies"]
- description: the definition sentence
- sameAs: LinkedIn only, unchanged. No Wikidata.

### Homepage title and description
- Title, now: "AMMP — Solar and renewable energy asset management software with AI"
- Title, new: "AMMP Technologies — Solar and renewable asset management software with AI" (72 characters; search results may cut it at about 60. Shorter option: "AMMP Technologies — Solar asset management software with AI".)
- Description, now: "Monitor and manage solar and storage portfolios in one place. 30+ integrations, 10,000+ sites in 30+ countries, and Ray, your AI coworker."
- Description, new: "AMMP Technologies' platform monitors and manages solar and storage portfolios in one place: 30+ integrations, 10,000+ sites in 30+ countries, and Ray, your AI coworker."

The share title and description get the same wording.

## 2. /ray: section headings
Placed after the three existing capability sections, before the closing call to action.

- H2: What is an AI agent for renewable energy operations?
  - Opening paragraph, 2–3 sentences, definitional, then one sentence naming Ray as AMMP's AI coworker.
- H3: What Ray does day to day
  - Morning check of every site, ranking issues by operational and commercial impact, root-cause diagnosis with evidence, SLA and contract checks, report drafts in Word, PowerPoint or PDF. All from the Ray page and the "Meet Ray" doc.
- H3: What stays with your team
  - People decide, Ray prepares. Ray does not control hardware.
- H3: How Ray reaches your team
  - Microsoft Teams, Slack and AMMP OS, in that order.

## 3. /mcp: section headings
Placed after "How this can fit into your stack", before the MCP questions.

- H2: Data API reliability and support: what to ask any vendor
- Six questions, each with "How AMMP answers it":
  1. Are the endpoints documented? — Public Data API docs; the MCP server can list every endpoint.
  2. How does authentication work? — API keys created under User Management, exchanged for a token that expires; the MCP server needs no API key and follows the user's existing permissions.
  3. What are the rate limits? — See missing facts below.
  4. What granularity and history do I get? — Documented intervals: power at 15 minutes or hourly, energy hourly, daily or monthly, device data at 5 or 15 minutes, plus raw device data.
  5. What uptime and support can I expect? — Redundancy and automatic failover; availability target and support response times agreed in the contract; support@ammp.io.
  6. How do I get data into a warehouse or BI tool? — Data API, Export Center (CSV), Excel and Google Sheets connection, with a link to the data warehouse blog post.

## 4. /compare/powertrack: section headings
- H2: Alternatives to AlsoEnergy PowerTrack (directly under the page header)
  - PowerTrack described with the existing neutral wording: "Monitoring and reporting for solar and storage portfolios with a widely deployed, standardized feature set."
- H3: When teams look for alternatives
  - Multi-brand portfolios, sites in emerging markets, open data access. Framed as portfolio needs, with no negative statements about AlsoEnergy.
- H3: Where AMMP fits
  - 30+ integrations, 10,000+ sites in 30+ countries, AMMP Edge for hybrid sites, API, MCP server and Export Center.
- Title, new: "AlsoEnergy PowerTrack alternatives: AMMP vs PowerTrack — AMMP"
- Description, new: "Alternatives to AlsoEnergy PowerTrack: when teams look for another platform, and how AMMP compares on customization, integrations, support and BESS depth."

The rest of the page stays untouched.

## Facts I could not find (left out unless you supply them)
- Data API rate limits: no figure anywhere. The only related fact is that MCP requests for many sites run in pages of 100. Default: the answer states only that, with no request limit named. Tell me if you would rather drop the question.
- How far back historical data goes: no retention figure. The answer will cover intervals only.
- A public status page or a published uptime percentage for the API: not found. The only uptime figure is 99.9% in the Daystar Power case study, which I can link.
- Named warehouse or BI connectors: I will name only tools the data warehouse blog post already names.
- US-specific facts for the PowerTrack section (US customer numbers, US integrations): none, so none stated.
- "Emerging-market sites": supported only by 30+ countries, the South Africa and Kenya pages and AMMP Edge; no market-share claims.

## Things to be aware of
- /compare/ammp-vs-alsoenergy already targets "AlsoEnergy alternative". The two pages will overlap in search; I will link them to each other and not merge them.
- "Author Andreas Lehner" does not apply here: there are no new blog posts.
- All four pages get a new "Last updated" date of 7 December 2026.
- Goes live on the next deploy from main.

## Optional ideas
- The /ray share description says "Slack, Microsoft Teams" and one /mcp card says "In Slack, Teams and AMMP OS". I can swap both to Teams first.

## Technical details
- `src/data/ammp-facts.ts`: new `DEFINITION` constant; used by llms.txt, llms-full.txt and a new `organizationJsonLd()` consumed by `src/routes/__root.tsx`.
- `src/data/faq.ts`: `FAQ_WHAT_IS_AMMP` rebuilt from `DEFINITION`; new `FAQ_MODULES` holding the old answer text; added to `FAQ_GROUPS`. `ABOUT_FAQ` unchanged.
- `src/routes/about.tsx`, `src/routes/faq.tsx`: explainer renders `DEFINITION` + `MODULES`; /about block moved under the hero. /about FAQPage schema unchanged in scope.
- `src/routes/index.tsx`, `ray.tsx`, `mcp.tsx`, `compare.powertrack.tsx`: head and new sections, built from existing `Band`, `SectionHeading`, `Prose`, `FeatureGrid` components; no new motion; no pink.
- `src/i18n/batch10-translations.ts` (es + pt), registered in `src/i18n/dictionaries.ts`; localized head titles through the existing central head localization.
- `src/data/authors.ts`: `PAGE_UPDATED` for about, faq, ray, mcp, powertrack.
- Tests: new assertion that the definition is identical in the FAQ answer, Organization description and llms.txt; then `bunx vitest run` and `SSR_BASE_URL=http://localhost:8080 bunx vitest run src/i18n`.
- `AGENTS.md`: update the explainer rule to "DEFINITION and MODULES".
- No database changes, no changes under `content/docs`.

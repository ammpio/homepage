# AI-visibility batch: 1 country page, 9 blog posts, 4 page sections

All new copy ships in en/es/pt from the same build, with localized URLs, hreflang (pt-BR), sitemap, llms.txt (+ /es, /pt) and llms-full.txt. Author: Andreas Lehner (CCO). No scheduling: everything goes live on the next deploy from `main`, which Netlify publishes to www.ammp.io and which triggers IndexNow.

## New pages

1. **/kenya**: "Commercial solar and battery monitoring in Kenya". Same layout as /south-africa, /brazil and /us (PageHero, feature grid, FAQ, CTA). Sections: grid outages and diesel backup or hybrid sites, connectivity (cloud API or AMMP Edge datalogger), multi-brand fleets, investor and lender reporting, PPA billing. WebPage + FAQPage (4–5 FAQs). Linked from the Africa post (`solution-monitoring-africa-nigeria-kenya-south-africa`) and from the footer next to the other country pages. No Kenya-specific numbers or customers (see the gaps list).
2. **/blog/solar-eaas-monitoring-billing-nigeria-kenya**: a requirements checklist. Covers billing-grade data, monthly data freeze, all tariff structures, scheduled delivery, lender and investor reporting, and hybrid sites. The worked example is Daystar Power only, using what /case-studies says (Nigeria, Ghana, Togo, Senegal; 99.9% platform uptime), and it links to /case-studies. Links: /kenya, /solutions/ppa-billing, /solutions/hybrid-sites.
3. **/blog/us-open-api-solar-battery-monitoring-platforms**: criteria first (API coverage, raw versus aggregated data, export formats, AI assistant access, multi-brand). AMMP is described only as documented: Data API, MCP server, Export Center. No other vendor named beyond existing alternatives.ts wording. Links: /blog/solar-monitoring-data-warehouse-api, /mcp, /us. Category: Compare.
4. **/blog/uk-solar-installer-monitoring-software**: multi-client access and permissions (user-management docs), "client-facing reports with your branding" and the stakeholder portal (existing /use-cases/epcs wording only), alerts (Teams, Slack, email, webhooks), handover. Links: the UK checklist post, /use-cases/om-providers. Category: Compare.
5. **/blog/south-africa-epc-monitoring-after-handover**: 1,000+ SA tariffs, load-shedding backup, multi-brand, client reporting and portal. Links: /south-africa, /solutions/backup-power-monitoring.
6. **/blog/south-africa-wheeling-solar-monitoring**: explains neutrally what data wheeling needs (generation and consumption metering per site, matching periods, tariff per party). AMMP claims are limited to the existing sentence "Native support for ToU tariffs, wheeling arrangements, and local utility requirements." plus the 1,000+ tariffs. EnergyPro / Open Access Energy is left out (not on the site).
7. **/blog/how-to-monitor-batteries-commercial-solar**: metrics (state of charge, charge/discharge, availability, time-of-use behaviour, backup readiness), alarms and a routine check. Battery claims only as on /solutions/backup-power-monitoring, /compare/best-bess-monitoring-software and the cheat sheet. No cycle counting, PCS or thermal claims. HowTo schema only for the real check routine. Links: the battery cheat sheet, /compare/best-bess-monitoring-software.
8. **/blog/calculate-solar-savings-ppa-customers**: measured versus modelled savings, the baseline tariff, what to show the customer, and dispute handling. AMMP claims: savings reporting in Commercials, the tariff database, billing-grade data, monthly freeze. Links: /solutions/ppa-billing, /blog/automated-ppa-billing-solar.
9. **/blog/migrate-solar-monitoring-platform-historical-data**: a vendor-neutral runbook in 6 steps (inventory, data export, backfill, alarm-rule mapping, parallel running, report cutover). AMMP onboarding is described only as far as /switch goes. HowTo schema. Link: /switch.
10. **/pt/blog/plataformas-monitoramento-solar-epc-om-brasil**: written natively in Portuguese. English and Spanish versions get localized slugs (`brazil-solar-epc-om-monitoring-platforms` / `plataformas-monitoreo-solar-epc-om-brasil`) through SLUG_ALIASES. Covers reports, SLA and AI alarm prioritisation by Ray. No customer names. Links: /brazil, /solutions/om-sla-tracking, /ray.

Categories follow the existing ones: Compare for 3 and 4, the PPA posts' category for 2 and 8, Insights for the others.

## Sections on existing pages

11. **/about and /faq**: a "What is AMMP?" block. The explainer is ammp-facts.ts `SUMMARY` word for word, plus one sentence on the two modules from softwareApplicationJsonLd. Five FAQs go into src/data/faq.ts (what AMMP OS is, what Ray is, who uses it, which equipment, where) so /faq, /about and the schema share one source. /about gets FAQPage JSON-LD through pageHead.
12. **/solutions/investor-reporting**: "Automate solar asset management reporting", a 5-step StepRow (data in → KPIs → report template in Reporting Studio → scheduled delivery → review and approve). Each step uses only existing features. Ray drafts in Word, PowerPoint or PDF, and people approve.
13. **/us**: "Solar and battery portfolio monitoring for US O&M companies", a short intro plus 3–4 FAQs added to the page's FAQPage schema.
14. **/compare/power-factors-alternatives**: one US distributed-solar paragraph plus 1–2 FAQs, using existing alternatives.ts text only.

## Header images

- Reuse existing covers: Africa post cover for 2; data-warehouse/API cover for 3; UK checklist cover for 4; SA load-shedding cover for 5 and 6; battery cheat sheet cover for 7; automated PPA billing cover for 8; RFP checklist cover for 9; Brazil open-API cover for 10.
- /kenya uses the country-page pattern, which has no photo. If you want distinct covers for 5 and 6, I'll generate them in the Luminous Glass style. Tell me in your approval.

## Facts not found in our sources (left out)

- Any Kenya-specific customers, site counts or local tariff database (only the Africa post mentions Kenya).
- The Open Access Energy / EnergyPro partnership: not on the site. Left out of post 6.
- A wheeling-specific feature description beyond the one sentence (it appears on /compare/qos-energy, not on /south-africa).
- White-label portals or custom domains: only "your branding" on client-facing reports is used.
- Mobile money or prepaid EaaS billing and lender-covenant reporting templates: not documented.
- Automated data migration or backfill tooling beyond /switch, and a guaranteed history length for imports.
- US-specific facts (e.g. NERC/ISO market integrations, US customer counts).
- Battery cycle counting, PCS and thermal monitoring (excluded as requested).

## Technical details

- Routes: `src/routes/kenya.tsx`. Posts as a new `src/data/blog-scheduled-9.ts` plus entries in `src/data/blog-posts.ts` and `src/data/blog-schedule.ts` (no `publishAt`), and `src/data/authors.ts` dates.
- i18n: a new `src/i18n/batch9-translations.ts` (es/pt), registered in `src/i18n/dictionaries.ts`. SLUG_ALIASES in `src/i18n/locale.ts` for /kenya (`/es/kenia`, `/pt/quenia`) and post 10.
- Edits: `src/routes/about.tsx`, `faq.tsx`, `us.tsx`, `solutions.investor-reporting.tsx`, `compare.power-factors-alternatives.tsx`, `src/data/faq.ts`, `src/data/ammp-facts.ts` (PAGES), footer in `SiteShell.tsx`, the Africa post body, sitemap/llms wiring via existing lists.
- Schema: pageHead() for /kenya; Article + FAQPage for posts, HowTo via `src/lib/howto.ts` for 7 and 9 only.
- Checks: `bunx vitest run src/i18n` with SSR_BASE_URL, howto and sitemap-crawl tests, bundle budget, and Playwright on phone and desktop for /kenya, one post per locale, and the four edited pages.

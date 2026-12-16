# SEO fixes from Search Console, 16 Dec 2026

## What I found

Checked the page history and pulled the same 28 days (18 Nov to 15 Dec) from Search Console.

- **No content regression.** The O&M, EPC and commercial pages were last edited on 29 Oct, the BESS page on 9 Nov. Nothing on them changed before the drop.
- **Footer cut on 8 Dec.** It removed the site-wide links to the O&M, EPC, BESS and asset management pages (commercial stayed). The O&M page now has 2 inbound links and the EPC page 1. This likely contributes; I can't prove it from the data.
- **Newer pages share the same content.** The asset management page (16 Nov), the Europe portfolio page (24 Nov) and others reuse the same platform cards. Two cards say "asset performance management" (Power Factors, QOS Energy), which is why the EPC page (position 45 and 77) and the commercial page (62) show for asset management queries.
- **Titles miss the head terms.** None contains "solar O&M software", "solar EPC software" or "BESS software"; the commercial H1 never says "commercial solar monitoring" as a phrase.
- **Intros describe the page instead of answering the query.**
- None of the five pages shows a "Last updated" date today.

## 1. Refresh the four pages

Each page gets: a new H1, a first paragraph that answers the head query, a visible "Last updated 16 December 2026" (also as `dateModified` in the page schema), and a "More comparisons" row linking the sibling pages. Vendor descriptions stay exactly as in our approved source; I found no newer vendor facts in our sources, so none change.

| Page | New H1 | First paragraph (en) |
|---|---|---|
| O&M | Best solar O&M software: platforms for solar and battery portfolios compared | "The best O&M software for a solar portfolio reads every brand you maintain, tracks availability and response times against each contract, turns alerts into assigned tickets and sends reports on a schedule. This page compares nine options on seven criteria. AMMP is one of them, not the only good one." |
| EPC | Solar EPC software for handover, commissioning and client reporting | "Solar EPC software, as covered here, is the monitoring an EPC uses from commissioning onwards: checking that every device reports before handover, tracking guarantees, and giving clients access and reports. It does not cover design or project management tools. Six criteria and the main options." |
| Commercial | Commercial solar monitoring platforms for C&I portfolios, compared | "Commercial solar monitoring means watching many commercial and industrial (C&I) sites, usually on several inverter brands, in one place. The best vendor for a C&I portfolio reads every brand you run, calculates KPIs the same way for all of them and gets alerts to your team. Seven options, six criteria." |
| BESS | Best BESS software for monitoring commercial and industrial battery storage | "BESS software falls into three categories: monitoring and analytics, energy management and dispatch, and modelling. This page compares monitoring and analytics options for commercial and industrial (C&I) sites on six criteria, and explains the other two categories so you can tell which one you need." |

Extra changes per page:
- **O&M:** add one FAQ, "What is solar O&M software?".
- **EPC:** rename the criteria heading to "Six criteria for handover and commissioning"; add one FAQ, "What should an EPC check before handing over a solar site?" (general practice only). See item 3 for the platform list.
- **Commercial:** add FAQ "Which vendor offers the best monitoring for C&I solar installations?" answered with the criteria, not a ranking; fix the heading "Frequently asked question" to plural.
- **BESS:** see item 4.

## 2. Titles and descriptions, before and after

**/compare/best-commercial-solar-monitoring-platforms**
| | Before | After |
|---|---|---|
| en title | Best commercial solar monitoring platforms — AMMP | Commercial solar monitoring: C&I vendors compared — AMMP (56) |
| es title | Las mejores plataformas de monitoreo solar comercial — AMMP | Monitoreo solar comercial: proveedores C&I comparados — AMMP (60) |
| pt title | Melhores plataformas de monitoramento solar comercial — AMMP | Monitoramento solar comercial: fornecedores C&I — AMMP (54) |
| en desc | Comparing monitoring platforms for multi-brand commercial and industrial solar portfolios on brand coverage, KPIs, alerts, reporting, SLAs and data access. | Which vendor offers the best monitoring for C&I solar installations? Seven options compared on brand coverage, KPIs, alerts, reports, SLAs and data access. (155) |
| es desc | Comparativa de plataformas de monitoreo para portafolios solares comerciales e industriales multimarca según cobertura de marcas, KPIs, alertas, informes, SLAs y acceso a datos. | ¿Qué proveedor ofrece el mejor monitoreo para instalaciones solares C&I? Siete opciones comparadas en marcas, KPIs, alertas, reportes, SLA y datos. (147) |
| pt desc | Comparando plataformas de monitoramento para portfólios solares comerciais e industriais multimarcas em cobertura de marcas, KPIs, alertas, relatórios, SLAs e acesso a dados. | Qual fornecedor oferece o melhor monitoramento para instalações solares C&I? Sete opções comparadas em marcas, KPIs, alertas, relatórios, SLA e dados. (150) |

**/compare/best-bess-monitoring-software**
| | Before | After |
|---|---|---|
| en title | Best BESS monitoring software for commercial and industrial sites — AMMP | Best BESS software: monitoring vs EMS and dispatch — AMMP (57) |
| es title | El mejor software de monitoreo de BESS para sitios comerciales e industriales — AMMP | El mejor software BESS: monitoreo, EMS y despacho — AMMP (56) |
| pt title | O melhor software de monitoramento de BESS para sites comerciais e industriais — AMMP | Melhor software BESS: monitoramento, EMS e despacho — AMMP (58) |
| en desc | Criteria for choosing battery storage monitoring software for C&I sites: state of charge, battery brands, hybrid view, time-of-use checks, alerts and reports. | Which BESS software do you need? Monitoring and analytics, energy management (EMS) and dispatch, or modelling: what each does and where AMMP fits. (146) |
| es desc | Criterios para elegir software de monitoreo de almacenamiento en baterías para sitios C&I: estado de carga, marcas de baterías, vista híbrida, revisiones de tarifas horarias, alertas y reportes. | ¿Qué software BESS necesitas? Monitoreo y analítica, gestión de energía (EMS) y despacho, o modelado: qué hace cada uno y dónde encaja AMMP. (140) |
| pt desc | Critérios para escolher software de monitoramento de armazenamento em baterias para sites C&I: estado de carga, marcas de baterias, visão híbrida, verificações de tarifa horária, alertas e relatórios. | Qual software BESS você precisa? Monitoramento e análise, gestão de energia (EMS) e despacho, ou modelagem: o que cada um faz e onde a AMMP se encaixa. (151) |

**Homepage** (this shortens the title set on 7 Dec from 73 to 59 characters and drops "and renewable"; say if you'd rather keep the title and change only the description)
| | Before | After |
|---|---|---|
| en title | AMMP Technologies — Solar and renewable asset management software with AI | AMMP Technologies — Solar asset management software with AI (59) |
| es title | AMMP Technologies — Software de gestión de activos solares y renovables con IA | AMMP Technologies — Gestión de activos solares con IA (53) |
| pt title | AMMP Technologies — Software de gestão de ativos solares e renováveis com IA | AMMP Technologies — Gestão de ativos solares com IA (51) |
| en desc | AMMP Technologies' platform monitors and manages solar and storage portfolios in one place: 30+ integrations, 10,000+ sites in 30+ countries, and Ray, your AI coworker. | Monitoring and asset management software for C&I solar and storage portfolios: 30+ integrations, 10,000+ sites in 30+ countries, and Ray, your AI coworker. (155) |
| es desc | La plataforma de AMMP Technologies monitorea y gestiona portafolios solares y de almacenamiento en un solo lugar: más de 30 integraciones, más de 10.000 sitios en más de 30 países y Ray, tu compañero de IA. | Monitoreo y gestión de activos para portafolios solares y de almacenamiento C&I: más de 30 integraciones, más de 10.000 sitios y Ray, tu compañero de IA. (153) |
| pt desc | A plataforma da AMMP Technologies monitora e gerencia portfólios solares e de armazenamento em um só lugar: mais de 30 integrações, mais de 10.000 usinas em mais de 30 países e Ray, seu colega de IA. | Monitoramento e gestão de ativos para portfólios solares e de armazenamento C&I: mais de 30 integrações, mais de 10.000 usinas e Ray, seu colega de IA. (151) |

**Also changed as part of items 1 and 3** (old values are the current page titles)
| Page | en | es | pt |
|---|---|---|---|
| O&M | Best solar O&M software and platforms compared — AMMP (53) | Mejor software de O&M solar: plataformas comparadas — AMMP (58) | Melhor software de O&M solar: plataformas comparadas — AMMP (59) |
| EPC | Solar EPC software for handover and commissioning — AMMP (56) | Software para EPC solar: entrega y puesta en marcha — AMMP (58) | Software para EPC solar: entrega e comissionamento — AMMP (57) |
| Asset management (was 103 characters) | Best solar asset management software in 2026 — AMMP (51) | Mejor software de gestión de activos solares en 2026 — AMMP (59) | Melhor software de gestão de ativos solares em 2026 — AMMP (58) |

O&M description: "The best O&M solutions for solar and battery portfolios, compared on SLA tracking, preventive maintenance, ticketing, alerts, reporting and data access." (152). EPC description: "Monitoring software for solar EPCs, from commissioning to handover and beyond: handover checks, guarantee tracking, client access and client reports." (149). Spanish and Portuguese versions follow the same wording, all under 155.

## 3. Asset management page owns its query

- **EPC page:** show only the platforms relevant to EPC monitoring (AMMP, Meteocontrol, AlsoEnergy PowerTrack, PV Operation, manufacturer portals). The cards carrying "asset performance management" wording go, replaced by one line: "Comparing portfolio-wide platforms? See best solar asset management software." Remove the "Investor and PPA reporting" link from that page.
- **Commercial page:** same pointer line under the platform list.
- **Homepage** (shows at position 62 for "solar asset performance management software"): one text link under the existing FAQ block, no layout change.
- **Asset management page:** add one FAQ, "What is solar asset performance management (APM) software?", neutral definition, so the phrase lives on the page that should rank. H1 unchanged.
- No redirects.

## 4. Battery storage software section (on the BESS page, no new page)

I agree with adding it there: Google already sends every "BESS software" query to this page, and a second page would split it again.

New section after the criteria, H2 **"Battery energy storage software: monitoring, EMS and dispatch"**, three cards plus one paragraph:
- **Monitoring and analytics:** reads battery data, shows state of charge, charging and discharging, raises alerts and feeds reports.
- **Energy management and dispatch (EMS):** decides when the battery charges and discharges and sends commands to it. A separate category of software.
- **Modelling:** used before a project is built to size and plan it.
- **Where AMMP fits:** monitoring and analytics only. Ray checks charging and discharging against the time-of-use tariff after the fact and flags sites; people decide and Ray does not control hardware. AMMP does not dispatch or control batteries and is not a modelling tool.

No vendors are named in the EMS and modelling categories (none are in our sources). No claims on cycle counting, PCS or thermal management. Two new FAQs: "What is the difference between BESS monitoring software and an EMS?" and "Does AMMP control or dispatch batteries?" (answer: no).

## New internal links

| From | To |
|---|---|
| Loss waterfall post | Commercial page, asset management page |
| "Add AI to existing monitoring" post (already links commercial) | O&M page, asset management page |
| SLA and availability guide | O&M page |
| Brazil EPC/O&M post | EPC page |
| /use-cases/om-providers, /solutions/om-sla-tracking | O&M page |
| /use-cases/epcs | EPC page |
| /solutions/solar-monitoring, /compare/vendor-portals | Commercial page |
| /solutions/backup-power-monitoring, /kenya | BESS page |
| /use-cases/asset-managers, /product, homepage, EPC page, commercial page, /compare/power-factors-alternatives, /compare/qos-energy | Asset management page |
| Each of the four pages | The other three and the asset management page ("More comparisons" row) |

The footer stays as you approved it on 8 Dec.

## Not covered by our sources (left out)

- Any AMMP feature specific to commissioning. Our sources only say "AMMP onboards new sites with data quality checks", so that is all the EPC page will claim.
- Names of EMS, dispatch or modelling vendors.
- AMMP on large-scale or utility BESS. The page stays C&I, so the title does not promise "large-scale".
- "pv monitoring software vergleich" is a German query and we have no German pages; not addressed here.
- Junk queries (suppliers, factory, discount, energy performance certificate) are ignored.

## Technical details

- Edit the five `compare.best-*.tsx` routes, `om-epc-compare.ts`, `batch5.ts`, `batch6.ts`, `alternatives.ts` (FAQ only), `index.tsx` head, `HomeSections.tsx` (one link), the listed source pages and blog body files.
- `pageHead()` gets an optional `modified` date written as `dateModified` on the WebPage schema; dates go in `PAGE_UPDATED` in `authors.ts`; pages render the existing `LastUpdated` component.
- New `src/i18n/batch14-translations.ts` (es/pt) registered in `dictionaries.ts`; update `comparisons.ts` and `ammp-facts.ts` PAGES labels so the blog Compare filter, llms.txt and llms-full.txt match. URLs, hreflang and sitemap entries don't change.
- New test: titles of these six pages are at most 60 characters and descriptions at most 155 in en, es and pt; the EPC page contains no "asset management" text. Then run the full suite and the translated-page checks, and check the pages at desktop and phone widths.

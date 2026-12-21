# 21 Dec batch: six SEO and AI-visibility items

Everything in en/es/pt, with hreflang, sitemap, llms.txt and llms-full.txt in sync. Footer stays as it is. "Last updated" on changed pages becomes 21 December 2026.

## 1. PR post (/blog/calculate-performance-ratio-solar-portfolio)

Current state: the formula is already the first H2, but the heading is "The formula" and the search title is 70 characters ("… — AMMP Blog").

Changes
- H2 "The formula" becomes "Performance ratio formula" (also in the HowTo steps).
- Under it: PR = final yield ÷ reference yield, then the expanded form PR = E_AC ÷ (P_DC × H_POA ÷ 1 kW/m²), per IEC 61724-1 (no link).
- Worked example (labelled as made-up round numbers): 500 kWp, 160 kWh/m² in the month, 66,400 kWh AC. Reference yield 160 h, final yield 132.8 kWh/kWp, PR 83%.
- One-line note pointing to the existing "Temperature-corrected PR" section; the portfolio sections stay below, unchanged.
- Typical range, sourced: Fraunhofer ISE, "Recent Facts about Photovoltaics in Germany": "A PV system installed today achieves PR values of 80‒90 percent on an annual average (typical value)". I read this in the PDF today. It goes in with a link and the caveat that it is an annual figure for new systems and varies with climate and method.
- FAQ: new first question "How do you calculate performance ratio?"; "What is a good performance ratio?" gets the Fraunhofer range plus the existing "compare with one method" advice. FAQ schema already comes from the post's FAQ list.
- Search title: "Solar performance ratio formula: how to calculate PR — AMMP" (59). Visible headline unchanged. Description: "The performance ratio formula per IEC 61724-1 with a worked example, temperature correction, and how to energy-weight PR across a solar portfolio." (146)

Can't source: nothing left open. No AMMP claim is added.

## 2. O&M comparison (/compare/best-solar-om-platforms)

(a) New in-body links, anchor text varied around "solar O&M software"
| From | Anchor |
|---|---|
| Alarm ranking post | solar O&M software compared |
| Alarm-noise post (21 Dec) | O&M software for solar portfolios |
| Teams and Slack alerts post | solar O&M platforms |
| RFP checklist post for O&M providers and EPCs | best solar O&M software |
| Inverter faults and truck rolls post | solar O&M software |
| /solutions/solar-monitoring | O&M software comparison |
Already linking, left alone: SLA guide post, O&M use-case page, SLA tracking page, asset management page.

(b) New section "Ticketing and work orders in O&M software": what to expect in general (a ticket per fault, an owner, a deadline, a work log, a link to the asset), then AMMP strictly from the docs: board-based ticketing built into AMMP OS; tickets created from alerts, one ticket for several selected alerts, ticket link shown on the alert; assigned members, due date, task checklist, work log, labels linking to assets, time tracking, attachments, change notifications, search by name or ID. The existing CMMS pairing section stays.

(c) New short section "O&M software vs monitoring software": monitoring shows what happened; O&M software adds assigned work, contract tracking and client reporting. General wording, no vendor claims.

Can't source, so left out: parts and inventory, technician scheduling or routing, a mobile app for technicians, automatic ticket creation rules, deadline reminders, preventive-maintenance scheduling in AMMP.

## 3. EPC comparison (/compare/best-epc-solar-monitoring-software)

Current state: title, H1 and intro were already moved to handover and commissioning on 17 Dec, and the platform list cut to five. This round narrows it further.

| | Before | After |
|---|---|---|
| Title en | Solar EPC software for handover and commissioning — AMMP | Monitoring software for solar EPCs and ESCOs — AMMP (51) |
| Title es | (current translation) | Software de monitoreo para EPC y ESCO solares — AMMP |
| Title pt | (current translation) | Software de monitoramento para EPCs e ESCOs solares — AMMP |
| Description en | Monitoring software for solar EPCs, from commissioning to handover and beyond… | For solar EPCs and ESCOs: commissioning checks, handover to the owner or O&M team, and the warranty and performance-guarantee period. Six criteria. (148) |
| H1 | Solar EPC software for handover, commissioning and client reporting. | Monitoring software for solar EPCs and ESCOs: commissioning, handover and the guarantee period. |

- Intro answers "what does an EPC need from monitoring" in the first sentence and names the three phases; the pointer to the asset management page stays, and the test that bans asset-management wording on this page stays.
- New criterion text for the warranty and performance-guarantee period, as a buying criterion only.
- New section "Who sells the control layer, the EPC or a software vendor?": neutral, general answer (plant control usually arrives with the hardware, an integrator or a specialist vendor, and the EPC delivers and commissions it; monitoring is bought separately and can outlive the EPC contract). Then: AMMP monitors and reports; it doesn't control hardware.
- New inbound links: South Africa EPC-after-handover post, RFP checklist post, guarantee tracking post, /compare/vendor-portals, /kenya.

Can't source, so left out: warranty-claim tracking as an AMMP feature, commissioning features beyond "onboards new sites with data quality checks", any named control-layer vendor. The control-layer answer is general industry wording, not from our sources; say if you want it cut. No German page is added for the "vergleich" query.

## 4. BESS page (/compare/best-bess-monitoring-software)

Current state: the H2 "Battery energy storage software: monitoring, EMS and dispatch" exists with three cards (monitoring and analytics; EMS and dispatch together; modelling) and a "Where AMMP fits" paragraph.

Changes, H2 and title kept
- Sub-heading "Monitoring vs EMS vs dispatch software" with the three cards redefined: monitoring (reads, alerts, reports); energy management system (decides on site when the battery charges and discharges); dispatch software (schedules batteries against markets or grid services, often across many sites). Modelling becomes one sentence below.
- "Where AMMP fits" says plainly: AMMP covers monitoring, alerts and reporting; it does not dispatch or control batteries; if you need an EMS, evaluate that category separately.
- The phrases "energy storage system software" and "battery energy management software" appear once each in the intro and one new FAQ ("Is BESS monitoring software the same as battery energy management software?").
- No dispatch checklist, no retitle.

Can't source: the EMS and dispatch definitions are general, not from our content. No vendor names, no cycle counting, PCS or thermal claims.

## 5. South Africa (/south-africa)

New section "PPA billing and savings reports in South Africa" plus a short FAQ with FAQ schema.
- The problem (general framing): peak, standard and off-peak periods, Eskom versus municipal tariffs, and load-shedding hours make each kWh worth a different amount.
- How billing-grade savings are built: meter, tariff and contract data; fixed and time-of-use tariffs including demand charges; 1,000+ South African tariffs (already in ammp-facts and on the page).
- Guarantees and exceptions: performance guarantees tracked against contract terms; grid downtime separated from plant downtime; your team decides what counts as an exception; Ray drafts claims with evidence for review.
- Month end: monthly data freeze, estimated values flagged, reports sent on schedule with your branding.
- FAQ (3): time-of-use support; what happens to billing during grid outages; when numbers are final.
- Links: /solutions/ppa-billing, /compare/best-ppa-billing-software, and the posts on calculating savings, tracking guarantees, guarantee exceptions and automated billing.

Can't source, so written as the problem only: that AMMP handles load-shedding periods in billing automatically; automatic exception classification (our FAQ says it doesn't); invoice numbering, tax or payment features.

## 6. New page: SolarZ alternatives

URLs: /compare/solarz-alternatives, /es/compare/solarz-alternatives, /pt/compare/solarz-alternatives. Portuguese written natively, not translated from English.
Titles: pt "Alternativas ao SolarZ para EPCs e O&M no Brasil — AMMP"; en "SolarZ alternatives for EPCs and O&M in Brazil — AMMP"; es "Alternativas a SolarZ para EPC y O&M en Brasil — AMMP".

SolarZ facts I verified on solarz.com.br and its help centre today (shown with a "checked 21 December 2026" source line and links)
- Software for solar integrators, founded 2019: monitoring, CRM, proposal generator, WhatsApp chat and payments.
- Centralises 100+ manufacturer monitoring portals, connected with each portal's login.
- Automatic generation, savings and performance reports by email and WhatsApp, with the integrator's identity; an end-customer app carrying the integrator's brand.
- Utility bill tracking; alerts; performance rules against expected generation; tickets; an Open API.
- AI that spots system-expansion sales opportunities and sends them to the CRM.
- "+7,000 integrators" (its own figure).

Structure: context (portal aggregator for integrators versus O&M and asset-management platform); six criteria as requested; neutral table; an O&M or EPC day with AMMP and Ray; "When to keep an aggregator and add AMMP"; FAQ; links to the two Brazil posts, /brazil and /compare/pv-operation.
Where SolarZ fits well: integrators with many residential and small distributed-generation systems who want customer reports on WhatsApp, a branded app and sales tools in one place.

Could not verify on SolarZ's site (table says "not stated on SolarZ's website", no negative claims): SLA or contract tracking with evidence, investor reports, IEC 61724 KPIs, data ownership and export terms, battery and hybrid coverage.
AMMP limits I will respect: WEG, Canadian Solar and BYD are not in our integrations list, so they are not claimed; our sources name only Meteocontrol and Power Factors for Ray on an existing stack, so "keep SolarZ and add AMMP" means SolarZ for the residential base and AMMP for contracted commercial and industrial sites, not Ray on top of SolarZ. SolarZ's site uses "white-label" and shows a price; neither word nor figure is repeated.

Inbound links: both Brazil posts, /brazil, /compare/pv-operation, the Compare list on the blog, the "More comparisons" row, llms.txt.

## Technical details
- Text and translations: blog-scheduled-4.ts, om-epc-compare.ts, batch5.ts, compare-heads.ts, new solarz data file, new batch16-translations.ts registered in dictionaries.ts; howTo steps and howto.test.ts updated.
- New route compare.solarz-alternatives.tsx with pageHead() (WebPage + FAQPage), added to comparisons.ts and ammp-facts PAGES; south-africa.tsx gets faq and modified date; PAGE_UPDATED.compare and the PR post's last-updated date set to 2026-12-21.
- Tests: compare-heads test extended to the SolarZ and South Africa heads (60/155 in three languages); a test that the SolarZ page text has no "white-label", prices or unlisted brands.

## Checks after build
Full test suite and localized pages test; title, description, canonical, hreflang and schema on the seven changed pages in three languages; sitemap, llms.txt and llms-full.txt; phone and desktop layout.

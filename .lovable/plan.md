# Remove resale-branding wording from site copy

## Scope
Change wording only, in English, Spanish and Portuguese. Keep layout, links, footer, titles/metas, dates, URLs, comparison values and application behaviour unchanged. Do not edit the SolarZ page or its existing prohibition test. Update both active and older translation dictionaries, including English lookup keys, so removed copy cannot reappear.

The audit found 73 source lines containing the prohibited wording or the Portuguese equivalent “marca própria”, excluding tests. One product line contains two occurrences (description and image alternative text). The complete location list below maps each occurrence to its replacement. No matching wording was found in `public` or `content`; `llms-full.txt` currently incorporates the FAQ questions and answers, so changing the shared FAQ removes its branding question from that output too.

## Replacement catalogue
Each ID below applies to every location listed in the inventory. Existing full sentences retain their other words unless the complete replacement is given here. Spanish and Portuguese use the matching plain wording, including where their old wording uses “marca blanca”, “marca branca”, “marca própria” or the English term.

| ID | Current English wording | New English / Spanish / Portuguese wording |
|---|---|---|
| A | White-label options | Client reporting / Informes para clientes / Relatórios para clientes |
| B | White-label branding | Client reporting / Informes para clientes / Relatórios para clientes |
| C | White-label reports | Client reports / Informes para clientes / Relatórios para clientes |
| D | White-label exports | Report exports / Exportación de informes / Exportação de relatórios |
| E | Programmable, white-labeled reporting and customer-facing portals. (also “white-labelled”) | Programmable reporting and customer-facing portals. / Informes programables y portales para clientes. / Relatórios programáveis e portais para clientes. |
| F | White-label stakeholder portal | Stakeholder portal / Portal para partes interesadas / Portal para partes interessadas |
| G | White-label dashboards giving clients real-time access to their system data. Boost transparency and client confidence. | Dashboards giving clients real-time access to their system data. Boost transparency and client confidence. / Paneles que dan a los clientes acceso en tiempo real a los datos de su sistema. Aumente la transparencia y la confianza del cliente. / Painéis que dão aos clientes acesso em tempo real aos dados do sistema. Aumente a transparência e a confiança do cliente. |
| H | White-label stakeholder portal showing a financial impact report | Stakeholder portal showing a financial impact report / Portal para partes interesadas que muestra un informe de impacto financiero / Portal para partes interessadas mostrando um relatório de impacto financeiro |
| I | Scheduled, white-labeled reports for investors, offtakers and internal reviews, generated from the same data your team operates on. (also “white-labelled”) | Scheduled reports for investors, offtakers and internal reviews, generated from the same data your team operates on. / Informes programados para inversores, offtakers y revisiones internas, generados con los mismos datos con los que opera su equipo. / Relatórios agendados para investidores, offtakers e revisões internas, gerados com os mesmos dados com que sua equipe opera. |
| J | Automated, white-labeled reports | Automated client reports / Informes automatizados para clientes / Relatórios automatizados para clientes |
| K | Can reports be white-labeled? (es/pt currently ask about personalising with a brand) | Can I share reports with my clients? / ¿Puedo compartir informes con mis clientes? / Posso compartilhar relatórios com meus clientes? |
| L | White-label platform for an EMS provider | Monitoring portal for an EMS provider / Portal de monitorización para un proveedor de EMS / Portal de monitoramento para um fornecedor de EMS |
| M | White-label reporting | Client reporting / Informes para clientes / Relatórios para clientes |
| N | Investor, PPA billing and savings reports from one source. Scheduled delivery, Word, PowerPoint or PDF, white-label branding on every report. | Investor, PPA billing and savings reports from one source. Scheduled delivery in Word, PowerPoint or PDF for your clients. / Informes para inversionistas, de facturación y ahorros de PPA desde una sola fuente. Entrega programada en Word, PowerPoint o PDF para sus clientes. / Relatórios para investidores, de faturamento e economia de PPA a partir de uma única fonte. Entrega agendada em Word, PowerPoint ou PDF para seus clientes. |

## Complete occurrence inventory
Paths and line numbers refer to the current source. Repeated locations are intentional: exact-match and keyed dictionaries both need cleaning.

### Pages and shared FAQ
- `src/data/faq.ts`: 90 → J; 93 question → K.
- `src/routes/brazil.tsx`: 77 → I.
- `src/routes/product.tsx`: 94 description → G; 94 image alternative text → H.
- `src/routes/pricing.tsx`: 77 → F.
- `src/routes/us.tsx`: 55 title → L; rewrite its adjacent sentence as described below.
- `src/routes/compare.ammp-vs-alsoenergy.tsx`: 38 → E.
- `src/routes/compare.powertrack.tsx`: 24 → E.
- `src/routes/compare.bazefield.tsx`: 30 → C.
- `src/routes/compare.univers.tsx`: 30 → C.
- `src/routes/compare.meteocontrol.tsx`: 31 → C.
- `src/routes/compare.pv-operation.tsx`: 43 → C.
- `src/routes/compare.data-first-vs-ui-first.tsx`: 31 → D.
- `src/routes/compare.sungrow.tsx`: 39 → B.
- `src/routes/compare.fronius.tsx`: 39 → A.
- `src/routes/compare.goodwe.tsx`: 39 → A.
- `src/routes/compare.growatt.tsx`: 39 → A.
- `src/routes/compare.huawei.tsx`: 39 → A.
- `src/routes/compare.sma.tsx`: 39 → A.
- `src/routes/compare.solaredge.tsx`: 39 → A.
- `src/routes/compare.vendor-portals.tsx`: 40 → A.
- `src/routes/compare.victron.tsx`: 39 → A.

### Exact-match dictionaries
`src/i18n/runtime-translations.ts` — replace English keys and translated values together:
- Spanish: 146 A; 206 C; 280 B; 323 L; 358 K; 474 D; 631 G; 928 I; 1090 F; 1417 J; 1686 M; 2544 N.
- Portuguese: 2929 A; 2989 C; 3063 B; 3106 L; 3141 K; 3257 D; 3414 G; 3711 I; 3873 F; 4198 J; 4466 M; 5323 N.

`src/i18n/localized-gap-translations.ts`:
- 926 Spanish → E; 2535 Portuguese → E. Update English keys too.

### Keyed dictionaries
`src/i18n/translations/compare.ts`:
- English: 94 A; 95 B; 96 C; 225 D.
- Spanish: 671 A; 672 B; 673 C; 802 D.
- Portuguese: 1226 A; 1227 B; 1228 C; 1357 D.

`src/i18n/translations/usMarket.ts`:
- English: 46 E; 97 L; 213 I.
- Spanish: 265 E; 315 L; 430 I.
- Portuguese: 482 E; 532 L; 647 I.

`src/i18n/translations/product.ts`:
- 48 English → G; 118 Spanish → G; 188 Portuguese (“marca própria”) → G.

`src/i18n/translations/misc.ts`:
- 116 English question → K. Its Spanish/Portuguese brand-personalisation questions at 330/535 also become K.

### Adjacent sentences that otherwise preserve the resale implication
These are limited to the FAQ answer and the US card associated with the removed wording.

1. FAQ answer currently begins “Yes. Reports can be customized with your company's branding, logo, and color scheme.” (also British spelling in the keyed dictionary).
   - EN: “Yes. O&M providers and asset managers can share reports with their clients and investors.”
   - ES: “Sí. Los proveedores de O&M y los gestores de activos pueden compartir informes con sus clientes e inversores.”
   - PT: “Sim. Provedores de O&M e gestores de ativos podem compartilhar relatórios com seus clientes e investidores.”
   - Locations: `src/data/faq.ts:93`; `src/i18n/runtime-translations.ts:938,3721` (keys and values); `src/i18n/translations/misc.ts:117,331,536`.

2. US card currently says “A fully branded monitoring and operations portal deployed under the provider's identity, with their customers logging into their platform, not ours.”
   - EN: “A monitoring and operations portal giving the provider's customers access to their system data.”
   - ES: “Un portal de monitorización y operaciones que da a los clientes del proveedor acceso a los datos de su sistema.”
   - PT: “Um portal de monitoramento e operações que dá aos clientes do fornecedor acesso aos dados de seu sistema.”
   - Locations: `src/routes/us.tsx:55`; `src/i18n/runtime-translations.ts:324,3107` (keys and values); `src/i18n/translations/usMarket.ts:98,316,533`.

Keep other personalisation copy outside these affected sentences unchanged. Add exact-match translations for any new rendered string, including the image alternative text, rather than relying on English fallback.

## Technical details and checks after approval
1. Apply only the copy/dictionary edits above. Preserve existing internal dictionary identifiers (such as `compare.feat.whiteLabel`): they are not published copy.
2. Add a separate regression test; leave the SolarZ prohibition test byte-for-byte unchanged. Scan publishable source strings, dictionary keys/values, FAQ data and documentation/public text. Exclude test code and internal identifiers from the source-copy check, because its own forbidden-pattern expressions must remain.
3. Recognise case-insensitive English hyphen/space variants, “white-labeled” and “white-labelled”, Spanish “marca blanca” and Portuguese “marca branca”; cover plural and hyphen variants too. Assert known bad examples fail so the detector cannot silently become ineffective.
4. Extend the existing sitemap crawl check with the prohibition assertion on every returned page, including FAQ schema and image alternative text. Fetch `/llms.txt` and `/llms-full.txt` under root, `/es` and `/pt` and check the actual responses too; preserve their current language-serving behaviour.
5. Run the new regression test, the unchanged SolarZ test and the full suite with `SSR_BASE_URL=http://localhost:8080` and at most two workers. Check the latest build result. Verify the Brazil and FAQ wording in the running app in all three languages, including after client loading; do not broaden this wording-only change into an unrelated translation fix.
6. Confirm canonical/hreflang and sitemap URLs are unchanged, and generated `llms-full.txt` uses the revised FAQ. Re-scan for leftover prohibited copy and report the replacements and checks.

No app changes or tests are performed until this plan is approved.

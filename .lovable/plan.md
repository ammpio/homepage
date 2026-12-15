# AI-visibility batch, 15 Dec 2026

One new blog post, written in Brazilian Portuguese first, then English and Spanish. No other pages change apart from links to the new post.

## The post

- Title (pt-BR): Como acompanhar SLA e disponibilidade das usinas dos clientes: guia para empresas de O&M solar
- Title (en): How to track SLA and availability for your clients' solar plants: a guide for O&M companies
- Title (es): Cómo dar seguimiento al SLA y la disponibilidad de las plantas de los clientes: guía para empresas de O&M solar
- Addresses:
  - `/pt/blog/como-acompanhar-sla-disponibilidade-usinas-clientes-om-solar`
  - `/blog/track-sla-availability-client-solar-plants-om`
  - `/es/blog/como-seguir-sla-disponibilidad-plantas-clientes-om-solar`
- Author Andreas Lehner (CCO), dated 15 December 2026, category Insights, live on the next deploy from main.
- Cover: reuse the cover of the existing SLA audit post.
- Angle: the existing post "How to audit your O&M contractor's SLA compliance" is written for the asset owner. This one is written for the O&M company reporting to its clients, and the two link to each other.

## Opening answer (pt-BR)

> Para acompanhar SLA e disponibilidade das usinas dos clientes, a empresa de O&M precisa de três coisas: a definição de disponibilidade exatamente como está escrita em cada contrato de O&M, os dados de cada usina (geração, irradiância, status da rede e dos inversores, e os horários de cada chamado) e um fechamento mensal que separe as paradas de responsabilidade do O&M dos eventos excluídos, como quedas da rede. O resultado é um relatório por cliente em que cada número aponta para a medição que o originou. Assim, a conversa com o cliente é sobre o que fazer a seguir, e não sobre qual número está certo.

## Section headings (H2, pt-BR)

1. O que "disponibilidade" significa em um contrato de O&M
   - H3: Disponibilidade por tempo e disponibilidade por energia
   - H3: Quais horas entram no cálculo
   - H3: Eventos excluídos: quedas da rede, força maior e paradas programadas
2. Os dados necessários por usina
3. Como calcular a disponibilidade mês a mês
4. Tempo de resposta e de reparo: o SLA medido pelos chamados
5. Como reportar ao cliente com evidências
6. Disputas comuns e como evitá-las
7. Onde a AMMP se encaixa
8. Perguntas frequentes

Section 3 gives the two formulas in words and symbols (time-based and energy-based) with no example percentages and no target values. Section 7 says only what the site already says: availability and response times tracked against contract terms, site by site; grid downtime, plant downtime and unclear downtime separated on every timestamp; Ray checks SLAs and contracts with evidence, drafts reports in Word, PowerPoint or PDF, and people review and send; he works in Microsoft Teams, Slack and AMMP OS; 30+ integrations, 10,000+ sites, 30+ countries.

Links in the post: `/solutions/om-sla-tracking`, the PPA guarantee exceptions post, `/brazil`, `/ray`, `/use-cases/om-providers`, the SLA audit post and the KPI calculations documentation page.

## FAQ questions (pt-BR, with FAQPage schema)

1. Como calcular a disponibilidade de uma usina solar em um contrato de O&M?
2. Qual é a diferença entre disponibilidade por tempo e disponibilidade por energia?
3. Quedas da rede contam contra a disponibilidade do O&M?
4. Que evidências o cliente costuma pedir no relatório mensal de SLA?
5. Como a AMMP ajuda empresas de O&M a acompanhar SLA e disponibilidade?

## Facts not in our sources (left out)

- An availability formula as AMMP calculates it. The docs name availability as a KPI but do not publish its formula, so the two formulas are presented as general contract practice, not as AMMP's calculation.
- AMMP applying contract exclusions automatically (force majeure, scheduled maintenance, client-caused stops). Only the grid, plant and unclear downtime classification is documented, so exclusions are described as something the team records with evidence.
- Any availability target, response-time target or typical percentage. The "98%" in a docs example question is not reused.
- Brazilian regulation or distributor rules (ANEEL, Lei 14.300, outage indicators). The post uses "geração distribuída" as a term only.
- Automatic, scheduled delivery of SLA reports to each client and a client-facing portal. I will mention per-client access or delivery only if the O&M providers page already states it; I will confirm during the build.
- Customer names and results: none used. Competitors: none named.

## Technical details

- Post body and FAQ in a new data file under `src/data`, registered in `blog-posts.ts`, `blog-schedule.ts` (no schedule gate) and `authors.ts`.
- English source strings with the native Portuguese text and the Spanish text in a new dictionary file, registered in `src/i18n/dictionaries.ts`; pt and es slugs in `SLUG_ALIASES` in `src/i18n/locale.ts`, with a slug test in `localized.test.ts`.
- Article and FAQPage JSON-LD come from the existing post template. No HowTo schema: the headings are not numbered steps.
- hreflang (en, es, pt-BR), sitemap, llms.txt (plus /es and /pt) and llms-full.txt pick the post up from the shared post list; I will confirm each after the build.
- Add the new post as a link on `/solutions/om-sla-tracking` and as a related link on the SLA audit post and the Brazil EPC/O&M post.
- Checks: `SSR_BASE_URL=http://localhost:8080 bunx vitest run src/i18n`, the full unit suite, and a look at the Portuguese page on phone and desktop.

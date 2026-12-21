import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Band, PageHero, SectionHeading, FeatureGrid, Faq } from "@/components/site/sections";
import { PageCta } from "@/components/site/SiteShell";
import { LivePostLink } from "@/components/site/LivePostLink";
import { LastUpdated } from "@/components/site/LastUpdated";
import { PAGE_UPDATED } from "@/data/authors";
import { COMPARE_HEADS } from "@/data/compare-heads";
import { SOLARZ_BOTH, SOLARZ_BOTH_INTRO, SOLARZ_CRITERIA, SOLARZ_DAY, SOLARZ_FAQ, SOLARZ_FITS, SOLARZ_KINDS, SOLARZ_OFFERS, SOLARZ_SOURCES, SOLARZ_TABLE } from "@/data/solarz";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/compare/solarz-alternatives")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/compare/solarz-alternatives",
    title: COMPARE_HEADS.solarz.title,
    description: COMPARE_HEADS.solarz.description,
    modified: PAGE_UPDATED.solarz,
    faq: SOLARZ_FAQ,
  }),
  component: Page,
});

const link = "inline-flex items-center gap-1 text-sm font-medium hover:underline";

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Alternatives"
        title="SolarZ alternatives"
        highlight="for EPCs and O&M companies in Brazil."
        intro="SolarZ is Brazilian software for solar integrators that brings 100+ manufacturer monitoring portals into one screen, alongside a CRM, proposals and customer chat. If you run commercial and industrial (C&I) plants under O&M contracts, with SLAs to meet and investors to report to, the criteria are different. Here is a fair look at both, and at when it makes sense to use the two side by side."
        primary={{ label: "Talk to our team", to: "/contact" }}
        secondary={{ label: "AMMP in Brazil", to: "/brazil" }}
      />
      <Band tone="grey">
        <SectionHeading title="Portal aggregator or O&M platform?" intro="Both read data from many inverter brands. They are built for different jobs." />
        <FeatureGrid columns={2} features={SOLARZ_KINDS} />
      </Band>
      <Band>
        <SectionHeading title="What SolarZ offers" />
        <ul className="mt-8 max-w-3xl list-disc space-y-3 pl-5 text-base leading-7 text-muted-foreground">
          {SOLARZ_OFFERS.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <h3 className="mt-10 text-xl font-medium">Where SolarZ fits well</h3>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">{SOLARZ_FITS}</p>
        <p className="mt-8 max-w-3xl text-xs leading-5 text-muted-foreground">
          <span>Information about SolarZ comes from its public website and help centre, checked on 21 December 2026. If anything here is out of date, tell us and we will correct it. Sources:</span>{" "}
          {SOLARZ_SOURCES.map((s, i) => (
            <span key={s.href}>
              {i > 0 && ", "}
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{s.label}</a>
            </span>
          ))}
        </p>
      </Band>
      <Band tone="grey">
        <SectionHeading title="Six criteria for EPCs and O&M companies" />
        <FeatureGrid columns={3} features={SOLARZ_CRITERIA} />
      </Band>
      <Band>
        <SectionHeading title="AMMP and SolarZ side by side" />
        <div className="glass-strong mt-10 overflow-x-auto rounded-2xl">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-border/60 bg-white/35">
              <tr>
                <th className="p-4 font-semibold">Criterion</th>
                <th className="p-4 font-semibold">AMMP</th>
                <th className="p-4 font-semibold">SolarZ (from its website)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {SOLARZ_TABLE.map((r) => (
                <tr key={r.criterion} className="align-top">
                  <td className="p-4 font-medium">{r.criterion}</td>
                  <td className="p-4 text-muted-foreground">{r.ammp}</td>
                  <td className="p-4 text-muted-foreground">{r.solarz}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Band>
      <Band tone="grey">
        <SectionHeading title="How AMMP and Ray fit an O&M or EPC day" />
        <FeatureGrid columns={3} features={SOLARZ_DAY} />
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          <Link to="/ray" className={link}>Meet Ray <ArrowRight className="size-4" /></Link>
          <Link to="/solutions/om-sla-tracking" className={link}>O&M SLA tracking <ArrowRight className="size-4" /></Link>
          <Link to="/integrations" className={link}>See integrations <ArrowRight className="size-4" /></Link>
        </p>
      </Band>
      <Band>
        <SectionHeading title="When to keep an aggregator and add AMMP" intro={SOLARZ_BOTH_INTRO} />
        <ul className="mt-8 max-w-3xl list-disc space-y-3 pl-5 text-base leading-7 text-muted-foreground">
          {SOLARZ_BOTH.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          <LivePostLink slug="brazil-solar-epc-om-monitoring-platforms" label="Monitoring platforms for EPCs and O&M companies in Brazil" />
          <LivePostLink slug="open-api-solar-monitoring-platforms-brazil" label="Open-API monitoring platforms in Brazil" />
          <Link to="/compare/pv-operation" className={link}>AMMP vs PV Operation <ArrowRight className="size-4" /></Link>
          <Link to="/compare/vendor-portals" className={link}>Manufacturer portals compared with AMMP <ArrowRight className="size-4" /></Link>
        </p>
      </Band>
      <Band tone="grey">
        <SectionHeading title="Frequently asked questions" />
        <Faq items={SOLARZ_FAQ} />
      </Band>
      <LastUpdated date={PAGE_UPDATED.solarz} />
      <PageCta />
    </>
  );
}

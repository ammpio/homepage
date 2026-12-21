import { createFileRoute, Link } from "@tanstack/react-router";
import { Band, PageHero, SectionHeading, FeatureGrid, Faq } from "@/components/site/sections";
import { PageCta } from "@/components/site/SiteShell";
import { AlternativesList } from "@/components/site/AlternativesList";
import { LivePostLink } from "@/components/site/LivePostLink";
import { BESS_AMMP_FIT, BESS_CATEGORIES, BESS_CATEGORY_FIT, BESS_CRITERIA, BESS_MODELLING_NOTE, BESS_FAQ, BESS_OPTIONS } from "@/data/batch5";
import { pageHead } from "@/lib/page-head";
import { MoreComparisons } from "@/components/site/CompareLinks";
import { LastUpdated } from "@/components/site/LastUpdated";
import { PAGE_UPDATED } from "@/data/authors";
import { COMPARE_HEADS } from "@/data/compare-heads";

export const Route = createFileRoute("/compare/best-bess-monitoring-software")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/compare/best-bess-monitoring-software",
    title: COMPARE_HEADS.bess.title,
    description: COMPARE_HEADS.bess.description,
    modified: PAGE_UPDATED.guides,
    faq: BESS_FAQ,
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Platform comparison"
        title="Best BESS software for monitoring"
        highlight="commercial and industrial battery storage."
        intro="BESS software, also called energy storage system software, falls into three categories: monitoring, energy management (EMS) and dispatch. This page compares monitoring options for commercial and industrial (C&I) sites, often next to solar and a diesel genset, on six criteria. It also explains the other two categories so you can tell which one you need. AMMP is one of the monitoring options, not the only good one."
        primary={{ label: "Talk to our team", to: "/contact" }}
        secondary={{ label: "Hybrid sites", to: "/solutions/hybrid-sites" }}
      />
      <Band tone="grey">
        <SectionHeading title="Six criteria for battery storage monitoring" />
        <FeatureGrid columns={3} features={BESS_CRITERIA} />
      </Band>
      <Band>
        <SectionHeading title="Battery energy storage software: monitoring, EMS and dispatch" intro="Battery energy storage system (BESS) software is sold under one name but does three different jobs. Knowing which job you need narrows the list quickly." />
        <h3 className="mt-12 text-xl font-medium">Monitoring vs EMS vs dispatch software</h3>
        <FeatureGrid columns={3} features={BESS_CATEGORIES} />
        <p className="mt-6 max-w-3xl text-sm leading-6 text-muted-foreground">{BESS_MODELLING_NOTE}</p>
        <h3 className="mt-12 text-xl font-medium">Where AMMP fits</h3>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">{BESS_CATEGORY_FIT}</p>
      </Band>
      <Band tone="grey">
        <SectionHeading title="The options" />
        <AlternativesList items={BESS_OPTIONS} />
      </Band>
      <Band>
        <SectionHeading title="How AMMP covers the criteria" />
        <FeatureGrid columns={3} features={BESS_AMMP_FIT} />
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm leading-6">
          <Link to="/solutions/hybrid-sites" className="font-medium underline underline-offset-4">Hybrid sites</Link>
          <Link to="/south-africa" className="font-medium underline underline-offset-4">AMMP in South Africa</Link>
          <LivePostLink slug="battery-monitoring-cheat-sheet" label="Battery monitoring cheat sheet" />
        </p>
      </Band>
      <Band tone="grey">
        <SectionHeading title="Frequently asked questions" />
        <Faq items={BESS_FAQ} />
      </Band>
      <MoreComparisons current="/compare/best-bess-monitoring-software" tone="white" />
      <LastUpdated date={PAGE_UPDATED.guides} />
      <PageCta />
    </>
  );
}

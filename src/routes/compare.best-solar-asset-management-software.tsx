import { createFileRoute, Link } from "@tanstack/react-router";
import { Band, PageHero, SectionHeading, FeatureGrid, Faq } from "@/components/site/sections";
import { PageCta } from "@/components/site/SiteShell";
import { AlternativesList } from "@/components/site/AlternativesList";
import { ASSETMGMT_AMMP_FIT, ASSETMGMT_CRITERIA, ASSETMGMT_FAQ, ASSETMGMT_OPTIONS } from "@/data/batch6";
import { pageHead } from "@/lib/page-head";
import { LastUpdated } from "@/components/site/LastUpdated";
import { PAGE_UPDATED } from "@/data/authors";
import { COMPARE_HEADS } from "@/data/compare-heads";
import { CompareTable, LeadList } from "@/components/site/CompareTable";
import { ASSET_WHAT_IS, ASSET_TYPES_TITLE, ASSET_TYPES_HEADERS, ASSET_TYPES_ROWS, ASSET_TYPES_NOTE, ASSET_DEMO_TITLE, ASSET_DEMO_QUESTIONS } from "@/data/batch19";

const link = "font-medium underline underline-offset-4";

export const Route = createFileRoute("/compare/best-solar-asset-management-software")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/compare/best-solar-asset-management-software",
    title: COMPARE_HEADS.asset.title,
    description: COMPARE_HEADS.asset.description,
    modified: PAGE_UPDATED.asset,
    faq: ASSETMGMT_FAQ,
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Platform comparison"
        title="Best solar asset management software in 2026:"
        highlight="criteria and a neutral look at the main platforms."
        intro="Eight criteria for choosing solar asset management software, and a fair look at the main platforms and types of option. AMMP is one of them, not the only good one."
        primary={{ label: "Talk to our team", to: "/contact" }}
        secondary={{ label: "Explore the product", to: "/product" }}
      />
      <Band>
        <SectionHeading title={ASSET_WHAT_IS.title} intro={ASSET_WHAT_IS.text} />
        <h3 className="mt-12 text-xl font-medium">{ASSET_TYPES_TITLE}</h3>
        <CompareTable label={ASSET_TYPES_TITLE} headers={ASSET_TYPES_HEADERS} rows={ASSET_TYPES_ROWS} />
        <p className="mt-6 max-w-3xl text-sm leading-6 text-muted-foreground">{ASSET_TYPES_NOTE}</p>
      </Band>
      <Band tone="grey">
        <SectionHeading title="Eight criteria for solar asset management software" />
        <FeatureGrid columns={4} features={ASSETMGMT_CRITERIA} />
      </Band>
      <Band>
        <SectionHeading title="The main platforms" />
        <AlternativesList items={ASSETMGMT_OPTIONS} />
        <p className="mt-6 text-sm leading-6 text-muted-foreground">
          Manufacturer portals compared one by one:{" "}
          <Link to="/compare/sma" className={link}>SMA</Link>,{" "}
          <Link to="/compare/sungrow" className={link}>Sungrow</Link>,{" "}
          <Link to="/compare/solaredge" className={link}>SolarEdge</Link>,{" "}
          <Link to="/compare/fronius" className={link}>Fronius</Link>,{" "}
          <Link to="/compare/goodwe" className={link}>GoodWe</Link>,{" "}
          <Link to="/compare/growatt" className={link}>Growatt</Link>,{" "}
          <Link to="/compare/victron" className={link}>Victron</Link>.
        </p>
      </Band>
      <Band tone="grey">
        <SectionHeading title={ASSET_DEMO_TITLE} />
        <LeadList items={ASSET_DEMO_QUESTIONS} />
      </Band>
      <Band>
        <SectionHeading title="How AMMP covers the criteria" />
        <FeatureGrid columns={3} features={ASSETMGMT_AMMP_FIT} />
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm leading-6">
          <Link to="/product/documentation/$slug" params={{ slug: "kpi-calculations" }} className={link}>How AMMP calculates KPIs</Link>
          <Link to="/solutions/om-sla-tracking" className={link}>O&M SLA tracking</Link>
          <Link to="/solutions/ppa-billing" className={link}>PPA billing</Link>
          <Link to="/solutions/investor-reporting" className={link}>Investor reporting</Link>
          <Link to="/solutions/portfolio-benchmarking" className={link}>Portfolio benchmarking</Link>
          <Link to="/solutions/hybrid-sites" className={link}>Hybrid sites</Link>
        </p>
      </Band>
      <Band tone="grey">
        <SectionHeading title="More comparisons" />
        <p className="flex flex-wrap gap-x-6 gap-y-2 text-sm leading-6">
          <Link to="/compare/best-commercial-solar-monitoring-platforms" className={link}>Commercial solar monitoring platforms</Link>
          <Link to="/compare/best-solar-om-platforms" className={link}>Solar and battery O&M platforms</Link>
          <Link to="/compare/best-epc-solar-monitoring-software" className={link}>Monitoring software for EPCs</Link>
          <Link to="/compare/best-bess-monitoring-software" className={link}>BESS monitoring software</Link>
          <Link to="/compare/best-ppa-billing-software" className={link}>PPA billing software</Link>
          <Link to="/compare/best-ai-tools-solar-asset-managers" className={link}>AI tools for solar asset managers</Link>
          <Link to="/compare/best-mini-grid-hybrid-monitoring" className={link}>Mini-grid and hybrid monitoring</Link>
        </p>
      </Band>
      <Band>
        <SectionHeading title="Frequently asked questions" />
        <Faq items={ASSETMGMT_FAQ} />
      </Band>
      <LastUpdated date={PAGE_UPDATED.asset} />
      <PageCta />
    </>
  );
}

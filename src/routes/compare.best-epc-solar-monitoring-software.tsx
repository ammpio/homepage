import { createFileRoute, Link } from "@tanstack/react-router";
import { Band, PageHero, SectionHeading, FeatureGrid, Faq } from "@/components/site/sections";
import { PageCta } from "@/components/site/SiteShell";
import { AlternativesList } from "@/components/site/AlternativesList";
import { EPC_AMMP_FIT, EPC_CRITERIA, EPC_FAQ, EPC_PLATFORMS } from "@/data/om-epc-compare";
import { pageHead } from "@/lib/page-head";
import { MoreComparisons, ComparePointer } from "@/components/site/CompareLinks";
import { LastUpdated } from "@/components/site/LastUpdated";
import { PAGE_UPDATED } from "@/data/authors";
import { COMPARE_HEADS } from "@/data/compare-heads";

export const Route = createFileRoute("/compare/best-epc-solar-monitoring-software")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/compare/best-epc-solar-monitoring-software",
    title: COMPARE_HEADS.epc.title,
    description: COMPARE_HEADS.epc.description,
    modified: PAGE_UPDATED.compare,
    faq: EPC_FAQ,
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Platform comparison"
        title="Solar EPC software for handover,"
        highlight="commissioning and client reporting."
        intro="Solar EPC software, as covered here, is the monitoring an EPC uses from commissioning onwards: checking that every device reports before handover, tracking guarantees, and giving clients access and reports. It does not cover design or project management tools. This page is for EPCs and ESCOs that stay responsible for commercial and industrial (C&I) sites after handover, with six criteria and the main options. AMMP is one of them, not the only good one."
        primary={{ label: "Talk to our team", to: "/contact" }}
        secondary={{ label: "For EPCs and installers", to: "/use-cases/epcs" }}
      />
      <Band tone="grey">
        <SectionHeading title="Six criteria for handover and commissioning" />
        <FeatureGrid columns={3} features={EPC_CRITERIA} />
      </Band>
      <Band>
        <SectionHeading title="The platforms" />
        <AlternativesList items={EPC_PLATFORMS} />
        <ComparePointer lead="Comparing portfolio-wide platforms? See" to="/compare/best-solar-asset-management-software" label="best solar asset management software" />
      </Band>
      <Band tone="grey">
        <SectionHeading title="How AMMP covers the criteria" />
        <FeatureGrid columns={3} features={EPC_AMMP_FIT} />
        <p className="mt-8 text-sm leading-6">
          <Link to="/use-cases/epcs" className="font-medium underline underline-offset-4">AMMP for EPCs and installers</Link>
          <span className="text-muted-foreground"> · </span>
          <Link to="/blog/$slug" params={{ slug: "brazil-solar-epc-om-monitoring-platforms" }} className="font-medium underline underline-offset-4">Solar monitoring platforms for EPCs and O&M companies in Brazil: reports, SLAs and AI alarm prioritisation</Link>
        </p>
      </Band>
      <Band>
        <SectionHeading title="Frequently asked questions" />
        <Faq items={EPC_FAQ} />
      </Band>
      <MoreComparisons current="/compare/best-epc-solar-monitoring-software" tone="grey" />
      <LastUpdated date={PAGE_UPDATED.compare} />
      <PageCta />
    </>
  );
}

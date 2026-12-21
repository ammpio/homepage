import { createFileRoute, Link } from "@tanstack/react-router";
import { Band, PageHero, SectionHeading, FeatureGrid, Faq } from "@/components/site/sections";
import { PageCta } from "@/components/site/SiteShell";
import { AlternativesList } from "@/components/site/AlternativesList";
import { EPC_AMMP_FIT, EPC_CONTROL_LAYER, EPC_CRITERIA, EPC_FAQ, EPC_PLATFORMS } from "@/data/om-epc-compare";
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
    modified: PAGE_UPDATED.guides,
    faq: EPC_FAQ,
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Platform comparison"
        title="Monitoring software for solar EPCs and ESCOs:"
        highlight="commissioning, handover and the guarantee period."
        intro="Solar EPCs and ESCOs need monitoring for three phases: commissioning, when every device has to report before the site is accepted; handover to the owner or the O&M team; and the warranty and performance-guarantee period, when you still answer for the result. This page gives six criteria and the main options for commercial and industrial (C&I) sites. It doesn't cover design or project management tools. AMMP is one of the options, not the only good one."
        primary={{ label: "Talk to our team", to: "/contact" }}
        secondary={{ label: "For EPCs and installers", to: "/use-cases/epcs" }}
      />
      <Band tone="grey">
        <SectionHeading title="Six criteria for commissioning, handover and the guarantee period" />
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
        <SectionHeading title="Who sells the control layer, the EPC or a software vendor?" intro="Control and monitoring are bought in different ways, and it helps to keep them apart when you plan a project." />
        <FeatureGrid columns={3} features={EPC_CONTROL_LAYER} />
      </Band>
      <Band tone="grey">
        <SectionHeading title="Frequently asked questions" />
        <Faq items={EPC_FAQ} />
      </Band>
      <MoreComparisons current="/compare/best-epc-solar-monitoring-software" tone="white" />
      <LastUpdated date={PAGE_UPDATED.guides} />
      <PageCta />
    </>
  );
}

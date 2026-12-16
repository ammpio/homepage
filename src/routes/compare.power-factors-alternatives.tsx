import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bot, Repeat } from "lucide-react";
import { Band, PageHero, SectionHeading, FeatureGrid, Faq } from "@/components/site/sections";
import { PF_US_FAQ } from "@/data/batch9";
import { PageCta } from "@/components/site/SiteShell";
import { AlternativesList } from "@/components/site/AlternativesList";
import { AMMP, ALSOENERGY, BAZEFIELD, METEOCONTROL, QOS, SELECTION_CRITERIA, UNIVERS } from "@/data/alternatives";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/compare/power-factors-alternatives")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/compare/power-factors-alternatives",
    title: "Power Factors alternatives, and adding AI alongside it",
    description: "Power Factors alternatives for renewable portfolios, and how to add AI alongside Power Factors: run Ray on top, or switch to AMMP OS Platform.",
    faq: PF_US_FAQ,
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Alternatives"
        title="Power Factors alternatives, and how to add"
        highlight="AI alongside Power Factors."
        intro="Power Factors is renewable asset performance management software. Whether you are reviewing options for a commercial and industrial (C&I) or utility portfolio or want to keep what you have, there are two ways to work with AMMP, and several other platforms worth a look."
        primary={{ label: "Talk to our team", to: "/contact" }}
        secondary={{ label: "Meet Ray", to: "/ray" }}
      />
      <Band tone="grey">
        <SectionHeading title="Add AI on top of Power Factors" intro="Ray can run on an existing monitoring stack such as Power Factors, ranking issues by operational and commercial impact, as an alternative to switching platforms." />
        <FeatureGrid columns={2} features={[
          { icon: Bot, title: "Keep Power Factors, add Ray", text: "AMMP AI (Ray) can run on top of an existing monitoring stack such as Power Factors. Ray checks every site daily, ranks issues by impact and drafts reports, without replacing your current system." },
          { icon: Repeat, title: "Switch to AMMP OS Platform", text: "Move monitoring, alerting, ticketing, reporting and commercials to AMMP OS Platform, with Ray working on top." },
        ]} />
        <div className="mt-8 flex flex-wrap gap-6">
          <Link to="/switch" className="inline-flex items-center gap-1 text-sm font-medium hover:underline">How switching works <ArrowRight className="size-4" /></Link>
          <Link to="/compare/power-factors-alternatives-south-africa" className="inline-flex items-center gap-1 text-sm font-medium hover:underline">Power Factors alternatives in South Africa <ArrowRight className="size-4" /></Link>
          <Link to="/compare/best-solar-asset-management-software" className="inline-flex items-center gap-1 text-sm font-medium hover:underline">Best solar asset management software in 2026 <ArrowRight className="size-4" /></Link>
        </div>
      </Band>
      <Band>
        <SectionHeading title="What to look for" />
        <FeatureGrid columns={3} features={SELECTION_CRITERIA} />
      </Band>
      <Band tone="grey">
        <SectionHeading title="The options" />
        <AlternativesList items={[AMMP, METEOCONTROL, ALSOENERGY, QOS, BAZEFIELD, UNIVERS]} />
      </Band>
      <Band>
        <div className="mx-auto max-w-3xl">
          <SectionHeading title="For US distributed solar portfolios" />
          <p className="mt-6 text-base leading-7 text-muted-foreground">US distributed solar portfolios often run many small sites with mixed inverter brands. The same two options apply: keep Power Factors and add AMMP AI (Ray) on top, or move monitoring and operations to AMMP OS Platform. AlsoEnergy PowerTrack offers monitoring and reporting for solar and storage portfolios with a widely deployed, standardized feature set.</p>
          <Link to="/us" className="mt-6 inline-flex items-center gap-1 text-sm font-medium hover:underline">AMMP in the US <ArrowRight className="size-4" /></Link>
          <Faq items={PF_US_FAQ} />
        </div>
      </Band>
      <PageCta />
    </>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { Band, PageHero, SectionHeading, FeatureGrid, Faq } from "@/components/site/sections";
import { PageCta } from "@/components/site/SiteShell";
import { AlternativesList } from "@/components/site/AlternativesList";
import { OM_AMMP_FIT, OM_CRITERIA, OM_EPC_PLATFORMS, OM_FAQ, OM_TICKETING, OM_TICKETING_INTRO, OM_TICKETING_NOTE, OM_VS_MONITORING } from "@/data/om-epc-compare";
import { pageHead } from "@/lib/page-head";
import { MoreComparisons } from "@/components/site/CompareLinks";
import { LastUpdated } from "@/components/site/LastUpdated";
import { PAGE_UPDATED } from "@/data/authors";
import { COMPARE_HEADS } from "@/data/compare-heads";

export const Route = createFileRoute("/compare/best-solar-om-platforms")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/compare/best-solar-om-platforms",
    title: COMPARE_HEADS.om.title,
    description: COMPARE_HEADS.om.description,
    modified: PAGE_UPDATED.guides,
    faq: OM_FAQ,
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Platform comparison"
        title="Best solar O&M software:"
        highlight="platforms for solar and battery portfolios compared."
        intro="The best O&M software for a solar portfolio reads every brand you maintain, tracks availability and response times against each contract, turns alerts into assigned tickets and sends reports on a schedule. This page compares nine options on seven criteria, for O&M teams running multi-brand commercial and industrial (C&I) portfolios. AMMP is one of them, not the only good one."
        primary={{ label: "Talk to our team", to: "/contact" }}
        secondary={{ label: "For O&M providers", to: "/use-cases/om-providers" }}
      />
      <Band tone="grey">
        <SectionHeading title="Seven criteria for O&M teams" />
        <FeatureGrid columns={3} features={OM_CRITERIA} />
      </Band>
      <Band>
        <SectionHeading title="O&M software vs monitoring software" intro="The two terms are often used for the same product. The difference is in what happens after a fault is found." />
        <FeatureGrid columns={3} features={OM_VS_MONITORING} />
      </Band>
      <Band tone="grey">
        <SectionHeading title="The platforms" />
        <AlternativesList items={OM_EPC_PLATFORMS} />
      </Band>
      <Band>
        <SectionHeading title="How AMMP covers the criteria" />
        <FeatureGrid columns={3} features={OM_AMMP_FIT} />
        <p className="mt-8 text-sm leading-6">
          <Link to="/solutions/om-sla-tracking" className="font-medium underline underline-offset-4">O&M SLA tracking</Link>
          <span className="text-muted-foreground"> · </span>
          <Link to="/use-cases/om-providers" className="font-medium underline underline-offset-4">AMMP for O&M providers</Link>
          <span className="text-muted-foreground"> · </span>
          <Link to="/blog/$slug" params={{ slug: "rank-solar-alarms-by-revenue-risk" }} className="font-medium underline underline-offset-4">How to rank solar faults and alarms by lost revenue</Link>
          <span className="text-muted-foreground"> · </span>
          <Link to="/blog/$slug" params={{ slug: "track-sla-availability-client-solar-plants-om" }} className="font-medium underline underline-offset-4">How to track SLA and availability for your clients' solar plants</Link>
        </p>
      </Band>
      <Band tone="grey">
        <SectionHeading title="Ticketing and work orders in O&M software" intro={OM_TICKETING_INTRO} />
        <FeatureGrid columns={3} features={OM_TICKETING} />
        <p className="mt-8 text-sm leading-6">
          <span className="text-muted-foreground">{OM_TICKETING_NOTE}</span>{" "}
          <Link to="/product/documentation/$slug" params={{ slug: "ticketing" }} className="font-medium underline underline-offset-4">Ticketing documentation</Link>
        </p>
      </Band>
      <Band>
        <SectionHeading title="Pairing a CMMS or work-order tool with a monitoring platform" intro="A monitoring platform detects and prioritises problems. A CMMS or work-order tool plans technicians, parts and visits. Many O&M teams use both." />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            { title: "Decide where tickets live", text: "Pick one system as the place work is assigned and closed, so technicians are not working from two lists." },
            { title: "Connect the two", text: "Check that alerts or tickets can pass between them through an API or webhooks." },
            { title: "Use the same IDs", text: "Both tools should use the same site and asset IDs, so a fault, its ticket and its fix can be traced end to end." },
          ].map((c) => (
            <div key={c.title} className="glass-soft rounded-2xl p-6">
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{c.text}</p>
            </div>
          ))}
        </div>
      </Band>
      <Band tone="grey">
        <SectionHeading title="Frequently asked questions" />
        <Faq items={OM_FAQ} />
      </Band>
      <MoreComparisons current="/compare/best-solar-om-platforms" tone="white" />
      <LastUpdated date={PAGE_UPDATED.guides} />
      <PageCta />
    </>
  );
}

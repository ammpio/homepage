import { createFileRoute, Link } from "@tanstack/react-router";
import { Band, PageHero, SectionHeading, FeatureGrid, Faq } from "@/components/site/sections";
import { PageCta } from "@/components/site/SiteShell";
import { AlternativesList } from "@/components/site/AlternativesList";
import { AMMP, ALSOENERGY, METEOCONTROL, POWER_FACTORS, PV_OPERATION, QOS, SELECTION_CRITERIA, VENDOR_PORTALS, MULTI_BRAND_PLATFORMS, COMMERCIAL_FAQ } from "@/data/alternatives";
import { pageHead } from "@/lib/page-head";
import { MoreComparisons, ComparePointer } from "@/components/site/CompareLinks";
import { LastUpdated } from "@/components/site/LastUpdated";
import { PAGE_UPDATED } from "@/data/authors";
import { COMPARE_HEADS } from "@/data/compare-heads";
import { CompareTable, LeadList } from "@/components/site/CompareTable";
import { COMMERCIAL_WHAT_IS, COMMERCIAL_GLANCE_TITLE, COMMERCIAL_GLANCE_HEADERS, COMMERCIAL_CHOOSE_TITLE, COMMERCIAL_CHOOSE_STEPS } from "@/data/batch19";
import { SITE } from "@/data/ammp-facts";

export const Route = createFileRoute("/compare/best-commercial-solar-monitoring-platforms")({
  staticData: { sitemap: true },
  head: () => {
    const head = pageHead({
      path: "/compare/best-commercial-solar-monitoring-platforms",
      title: COMPARE_HEADS.commercial.title,
      description: COMPARE_HEADS.commercial.description,
      modified: PAGE_UPDATED.commercial,
      faq: COMMERCIAL_FAQ,
    });
    // The platforms in the "at a glance" table: name and position, with a url only for our own pages. No ratings.
    head.scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: COMMERCIAL_GLANCE_TITLE,
        itemListElement: MULTI_BRAND_PLATFORMS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, ...(p.to ? { url: `${SITE}${p.to}` } : {}) })),
      }),
    });
    return head;
  },
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Platform comparison"
        title="Commercial solar monitoring platforms"
        highlight="for C&I portfolios, compared."
        intro="The best vendor for a commercial and industrial (C&I) solar portfolio reads every inverter brand you run, calculates KPIs the same way for all of them and gets alerts to your team. Commercial solar monitoring means watching many sites, usually on several inverter brands, in one place. This page compares seven options on six criteria. AMMP is one of them, not the only good one."
        primary={{ label: "Talk to our team", to: "/contact" }}
        secondary={{ label: "AMMP vs manufacturer portals", to: "/compare/vendor-portals" }}
      />
      <Band>
        <SectionHeading title={COMMERCIAL_WHAT_IS.title} intro={COMMERCIAL_WHAT_IS.text} />
      </Band>
      <Band tone="grey">
        <SectionHeading title="Six criteria for multi-brand portfolios" />
        <FeatureGrid columns={3} features={SELECTION_CRITERIA} />
      </Band>
      <Band>
        <SectionHeading title={COMMERCIAL_GLANCE_TITLE} />
        <CompareTable
          label={COMMERCIAL_GLANCE_TITLE}
          headers={COMMERCIAL_GLANCE_HEADERS}
          rows={MULTI_BRAND_PLATFORMS.map((p) => [p.to ? { label: p.name, to: p.to } : p.name, p.multiBrand ?? "", p.fits])}
        />
      </Band>
      <Band tone="grey">
        <SectionHeading title="The platforms" />
        <AlternativesList items={[AMMP, METEOCONTROL, POWER_FACTORS, ALSOENERGY, QOS, PV_OPERATION, VENDOR_PORTALS]} />
        <ComparePointer lead="Comparing portfolio-wide platforms? See" to="/compare/best-solar-asset-management-software" label="best solar asset management software" />
      </Band>
      <Band>
        <SectionHeading title={COMMERCIAL_CHOOSE_TITLE} />
        <LeadList items={COMMERCIAL_CHOOSE_STEPS} />
      </Band>
      <Band tone="grey">
        <SectionHeading title="Monitoring Huawei, SMA and Sungrow in one portal" intro="Every inverter manufacturer has its own portal: Huawei has FusionSolar, SMA has Sunny Portal and Sungrow has iSolarCloud. A fleet that grew brand by brand ends up with one login per brand, different data formats and reports put together by hand." />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            { title: "API or datalogger, per brand", text: "For each brand, check whether data comes through the vendor's cloud API or needs a datalogger on site, and how often it updates." },
            { title: "KPI consistency across brands", text: "Performance ratio, availability and yield should be calculated the same way for every brand, or comparisons across the fleet mean little." },
            { title: "Alert routing", text: "Alerts from every brand should land in one place and reach the right person, such as in Microsoft Teams or Slack." },
          ].map((c) => (
            <div key={c.title} className="glass-soft rounded-2xl p-6">
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{c.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm leading-6">
          <Link to="/integrations" className="font-medium underline underline-offset-4">See all integrations</Link>
          <span className="text-muted-foreground"> · </span>
          <Link to="/solutions/solar-monitoring" className="font-medium underline underline-offset-4">Multi-brand solar monitoring</Link>
        </p>
      </Band>
      <Band>
        <SectionHeading title="Frequently asked questions" />
        <Faq items={COMMERCIAL_FAQ} />
      </Band>
      <MoreComparisons current="/compare/best-commercial-solar-monitoring-platforms" tone="grey" />
      <LastUpdated date={PAGE_UPDATED.commercial} />
      <PageCta />
    </>
  );
}

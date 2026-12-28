import { createFileRoute } from "@tanstack/react-router";
import { BarChart3, Building, Layers, RefreshCw } from "lucide-react";
import { Band, PageHero, SectionHeading, FeatureGrid, CompareTable, Faq } from "@/components/site/sections";
import { PageCta } from "@/components/site/SiteShell";
import { pageHead } from "@/lib/page-head";
import type { FaqItem } from "@/data/faq";

const GROWATT_FAQ: FaqItem[] = [
  { q: "Can I monitor Growatt inverters in AMMP?", a: "Yes. Growatt is one of the brands AMMP connects to, alongside Huawei, SMA, Sungrow and others, by cloud API or the AMMP Edge datalogger." },
  { q: "When is ShineServer enough?", a: "When every site you run uses Growatt equipment and you only need Growatt's own portal. AMMP is built for portfolios with more than one brand." },
  { q: "Where do I log in to ShineServer?", a: "ShineServer is run by Growatt, so log in on Growatt's own website or app. AMMP is a separate platform." },
];

export const Route = createFileRoute("/compare/growatt")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/compare/growatt",
    title: "Growatt ShineServer alternative for mixed-brand sites | AMMP",
    description: "Using Growatt ShineServer? Compare it with AMMP, which shows Growatt inverters next to Huawei, SMA, Sungrow and other brands, with one set of alerts and reports.",
    faq: GROWATT_FAQ,
  }),
  component: Page,
});

const rows = [
  { feature: "Multi-vendor support", ammp: true, other: "No — ShineServer only monitors Growatt hardware" },
  { feature: "Portfolio management", ammp: true, other: true },
  { feature: "Performance analytics", ammp: true, other: true },
  { feature: "Weather data integration", ammp: true, other: "Partial" },
  { feature: "Email alerts", ammp: true, other: true },
  { feature: "Slack/Teams integration", ammp: true, other: false },
  { feature: "Custom alarm rules", ammp: true, other: "Partial" },
  { feature: "Standard reports", ammp: true, other: true },
  { feature: "Custom report builder", ammp: true, other: "Partial" },
  { feature: "PPA/financial reporting", ammp: true, other: false },
  { feature: "API access", ammp: true, other: "Partial" },
  { feature: "30+ device brands", ammp: true, other: false },
  { feature: "Meter integration", ammp: true, other: true },
  { feature: "Battery systems (any brand)", ammp: true, other: false },
  { feature: "Generator monitoring", ammp: true, other: false },
  { feature: "Ticketing system", ammp: true, other: "Partial" },
  { feature: "Third-party O&M support", ammp: true, other: false },
  { feature: "Works with existing systems", ammp: true, other: false },
  { feature: "No hardware lock-in", ammp: true, other: false },
  { feature: "Client reporting", ammp: true, other: false },
];

const differentiators = [
  { icon: Layers, title: "True Multi-Vendor Support", text: "Monitor systems from any manufacturer, Huawei, SMA, SolarEdge, and 30+ more, in one unified platform." },
  { icon: RefreshCw, title: "Works With Existing Systems", text: "Add an AI coworker on AMMP OS to sites already installed, regardless of the inverter brand or age of the system." },
  { icon: BarChart3, title: "Portfolio-Wide Insights", text: "Compare performance across your entire fleet, even when sites have different hardware." },
  { icon: Building, title: "Built for Asset Managers", text: "Purpose-built for portfolio operators and O&M providers managing diverse system types." },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Platform comparison"
        title="AMMP vs Growatt ShineServer"
        intro="ShineServer is Growatt's own portal for Growatt equipment. AMMP shows Growatt inverters next to your other brands, with one set of alerts, KPIs and reports."
        primary={{ label: "Book a demo", to: "/demo" }}
        primaryVariant="pink"
        secondary={{ label: "Talk to sales", to: "/contact" }}
      />
      <Band tone="grey">
        <SectionHeading eyebrow="Overview" title="Where the platforms differ" />
        <div className="mt-6 max-w-3xl space-y-4 text-base leading-7 text-muted-foreground">
          <p>Growatt ShineServer provides monitoring for Growatt inverter systems. While it offers basic monitoring for Growatt equipment, it operates as a closed system limited to Growatt hardware only.</p>
          <p>AMMP puts an AI coworker on top of AMMP OS to work across 30+ device brands, including Growatt. That means you can monitor your entire portfolio, Growatt sites, Huawei sites, SMA sites, all in one platform with consistent reporting and analytics.</p>
        </div>
      </Band>
      <Band tone="white">
        <SectionHeading eyebrow="Feature comparison" title={`AMMP vs ${"ShineServer"}`} />
        <CompareTable otherLabel="ShineServer" rows={rows} />
      </Band>
      <Band tone="grey">
        <SectionHeading eyebrow="Why AMMP" title="Why choose AMMP?" center />
        <FeatureGrid columns={4} features={differentiators} />
      </Band>
      <Band tone="white">
        <SectionHeading title="Questions about ShineServer and AMMP" />
        <Faq items={GROWATT_FAQ} />
      </Band>
      <PageCta />
    </>
  );
}

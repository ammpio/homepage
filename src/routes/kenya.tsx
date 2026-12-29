import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BatteryCharging, FileText, Fuel, Plug, Receipt, ShieldCheck, Wifi, Zap } from "lucide-react";
import { Band, PageHero, SectionHeading, FeatureGrid, Faq } from "@/components/site/sections";
import { PageCta } from "@/components/site/SiteShell";
import { LivePostLink } from "@/components/site/LivePostLink";
import { KENYA_FAQ } from "@/data/batch9";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/kenya")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/kenya",
    title: "Commercial solar and battery monitoring in Kenya — AMMP",
    description: "Solar, battery and diesel hybrid monitoring for Kenyan portfolios: grid outages, weak connectivity, every brand in one view, investor reporting and PPA billing.",
    faq: KENYA_FAQ,
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="AMMP in Kenya"
        title="Commercial solar and battery monitoring in Kenya."
        intro="AMMP monitors commercial and industrial (C&I) solar, battery and hybrid sites in one view, with alerts in Microsoft Teams and Slack, investor reporting and PPA billing from the same data, and Ray, an AI coworker, checking every site each morning."
        primary={{ label: "Let's have a chat", to: "/contact" }}
        secondary={{ label: "See the platform", to: "/product" }}
      />
      <Band tone="grey">
        <SectionHeading title="What matters for Kenyan portfolios" center />
        <FeatureGrid columns={3} features={[
          { icon: Zap, title: "Grid outages", text: "See whether batteries and backup systems carry each site through grid outages, with alerts on communication failures, battery state of charge and PV generation performance." },
          { icon: Fuel, title: "Diesel backup and hybrid sites", text: "Solar, battery and diesel genset on the same site in one view, with run hours and output alongside solar and storage." },
          { icon: Wifi, title: "Unreliable connectivity", text: "Built from experience running hybrid sites across Africa, where connections drop and data arrives late." },
        ]} />
        <div className="mt-8 flex flex-wrap justify-center gap-6">
          <LivePostLink slug="solar-monitoring-africa-nigeria-kenya-south-africa" label="Solar monitoring in Africa: what to look for" />
          <Link to="/solutions/hybrid-sites" className="inline-flex items-center gap-1 text-sm font-medium hover:underline">Hybrid site monitoring <ArrowRight className="size-4" /></Link>
          <Link to="/compare/best-bess-monitoring-software" className="inline-flex items-center gap-1 text-sm font-medium hover:underline">BESS software compared <ArrowRight className="size-4" /></Link>
          <Link to="/compare/best-epc-solar-monitoring-software" className="inline-flex items-center gap-1 text-sm font-medium hover:underline">Monitoring software for EPCs and ESCOs <ArrowRight className="size-4" /></Link>
        </div>
      </Band>
      <Band>
        <SectionHeading title="Reporting and billing from the same data" center />
        <FeatureGrid columns={3} features={[
          { icon: Plug, title: "Multi-brand fleets", text: "Huawei, SMA, Sungrow, Victron, Deye and more, through cloud API or the AMMP Edge datalogger." },
          { icon: FileText, title: "Investor and lender reporting", text: "Scheduled reports with the same KPIs for every site, in Word, PowerPoint or PDF, with your branding on reports." },
          { icon: Receipt, title: "PPA billing", text: "Billing-grade savings and PPA invoices from meter, tariff and contract data, with a monthly data freeze." },
        ]} />
        <div className="mt-8 flex flex-wrap justify-center gap-6">
          <Link to="/solutions/ppa-billing" className="inline-flex items-center gap-1 text-sm font-medium hover:underline">PPA billing and savings verification <ArrowRight className="size-4" /></Link>
          <LivePostLink slug="solar-eaas-monitoring-billing-nigeria-kenya" label="Monitoring and billing for solar energy-as-a-service" />
          <LivePostLink slug="lender-reporting-ci-solar-east-africa" label="Lender reporting for C&I solar in East Africa" />
          <LivePostLink slug="solar-battery-monitoring-unreliable-internet" label="Monitoring solar and battery sites with unreliable internet" />
        </div>
      </Band>
      <Band tone="grey">
        <SectionHeading title="The platform underneath" center />
        <FeatureGrid columns={3} features={[
          { icon: Plug, title: "30+ integrations", text: "Huawei, SMA, Sungrow, Victron, Deye and more, through cloud API or the AMMP Edge datalogger." },
          { icon: BatteryCharging, title: "Batteries as first-class assets", text: "Battery storage monitored with the same depth as solar." },
          { icon: ShieldCheck, title: "ISO/IEC 27001:2022 certified", text: "Independently audited information security management." },
        ]} />
      </Band>
      <Band>
        <SectionHeading title="Questions about monitoring in Kenya" />
        <Faq items={KENYA_FAQ} />
      </Band>
      <PageCta />
    </>
  );
}

// Single source for FAQ copy used by /faq, the homepage, /pricing, llms.txt and FAQPage JSON-LD.
import { DEFINITION } from "./brand";

export type FaqItem = { q: string; a: string };

export const FAQ_WHAT_IS_AMMP: FaqItem = {
  q: "What is AMMP?",
  a: `${DEFINITION} AMMP OS Platform covers monitoring, alerting, ticketing, reporting and commercials, with 30+ integrations. It is used by asset managers, O&M teams and reporting teams on 10,000+ sites in 30+ countries. Ray, AMMP's AI coworker, checks every site daily, ranks issues by impact and drafts reports, while people keep the decision.`,
};
export const FAQ_MODULES: FaqItem = {
  q: "Which modules does AMMP have?",
  a: "AMMP is a vendor-agnostic platform for monitoring and managing solar, battery, hybrid, wind and genset portfolios. It has two modules that customers can buy separately or together. AMMP OS Platform covers monitoring, alerting, ticketing, reporting, commercials, integrations and customizations; these are capabilities of the platform, not separate products. AMMP AI is Ray, an AI coworker grounded in your portfolio data. AMMP AI (Ray) can run on AMMP OS or on top of an existing monitoring stack such as Meteocontrol or Power Factors.",
};
export const FAQ_WHAT_IS_AMMP_OS: FaqItem = {
  q: "What is AMMP OS?",
  a: "AMMP OS is a cloud-based monitoring, reporting, and analytics platform purpose-built for renewable energy portfolios: solar, storage, and hybrids. It unifies data from all your sites and equipment brands into a single operational hub.",
};
export const FAQ_WHO_USES: FaqItem = {
  q: "Who uses AMMP?",
  a: "AMMP is built for asset managers, O&M teams and reporting teams running solar, battery, hybrid, wind and genset portfolios, and for EPCs responsible for sites after handover.",
};
export const FAQ_WHERE: FaqItem = {
  q: "Where is AMMP used?",
  a: "AMMP monitors 10,000+ sites across 30+ countries.",
};
export const FAQ_WHAT_IS_RAY: FaqItem = {
  q: "What is Ray?",
  a: "Ray is AMMP's AI coworker, built for renewable energy portfolio operations. Ray analyzes data across your solar, storage, and hybrid assets, triages issues before your team logs on, answers operational questions with evidence, and drafts reports.",
};
export const FAQ_DEVICES: FaqItem = {
  q: "Which devices and brands do you integrate with?",
  a: "AMMP supports solar PV, battery storage, hybrid systems and mini-grids, wind, diesel gensets, meters and weather stations. It connects through cloud APIs or the AMMP Edge datalogger, with 30+ integrations including Huawei, SMA, SolarEdge, Sungrow, Fronius, Victron, GoodWe, Solis, Deye, Growatt, AlphaESS and SigEnergy.",
};
export const FAQ_RAY_EVIDENCE: FaqItem = {
  q: "How does Ray avoid making things up?",
  a: "Ray is grounded in AMMP OS's unified data foundation. Every answer cites its evidence, such as inverter readings, string comparisons, alarm history, or contract terms. When evidence is incomplete, Ray says so instead of guessing.",
};
export const FAQ_PRICING: FaqItem = {
  q: "How is AMMP priced?",
  a: "AMMP is priced as an annual subscription per MWp of installed capacity. Take one module or both. Contact sales@ammp.io for a proposal.",
};

export const MCP_FAQ: FaqItem[] = [
  { q: "What is the AMMP MCP server?", a: "A server that speaks the open Model Context Protocol and gives any AI assistant structured portfolio context from AMMP OS: assets and metadata, computed KPIs, active and historical alerts, and raw time-series. It is generally available as an add-on to either module, AMMP AI or AMMP OS Platform." },
  { q: "Which AI assistants work with it?", a: "Any MCP-compatible assistant, such as Claude, ChatGPT, Copilot or an agent you build yourself. Ray, AMMP's AI coworker, runs on the same server." },
  { q: "What data can an assistant see?", a: "Permissions and scope follow your existing AMMP access controls. An assistant can only see what the connected user can already see in AMMP." },
  { q: "How do we get access?", a: "Write to sales@ammp.io or book a walkthrough. The MCP server is an add-on to AMMP AI or AMMP OS Platform." },
];

/** Short "What is AMMP?" FAQ on /about. */
export const ABOUT_FAQ: FaqItem[] = [FAQ_WHAT_IS_AMMP_OS, FAQ_WHAT_IS_RAY, FAQ_WHO_USES, FAQ_DEVICES, FAQ_WHERE];

export const HOME_FAQ: FaqItem[] = [FAQ_WHAT_IS_AMMP, FAQ_WHAT_IS_RAY, FAQ_DEVICES, FAQ_RAY_EVIDENCE, FAQ_PRICING];

export const FAQ_GROUPS: { eyebrow: string; title: string; tone: "white" | "grey"; items: FaqItem[] }[] = [
  {
    eyebrow: "Product & Platform", title: "How AMMP OS works", tone: "white",
    items: [
      FAQ_WHAT_IS_AMMP,
      FAQ_MODULES,
      FAQ_WHAT_IS_AMMP_OS,
      FAQ_WHO_USES,
      FAQ_WHERE,
      { q: "What types of energy systems does AMMP support?", a: "AMMP supports solar PV, battery energy storage systems (BESS), hybrid systems, and mini-grids. Whether you operate rooftop solar, ground-mount installations, or off-grid systems, AMMP can monitor and manage them." },
      FAQ_DEVICES,
      { q: "Is AMMP cloud-based or on-premise?", a: "AMMP is a cloud-based SaaS platform. There's nothing to install or maintain on your side. You access everything through a web browser, and our team handles all infrastructure, updates, and security." },
      { q: "What dashboards and views are available?", a: "AMMP provides portfolio-level overviews, site-level dashboards, a NOC (Network Operations Center) view for O&M teams, and a stakeholder portal for investors and clients. Each view is tailored to the needs of its audience." },
    ],
  },
  {
    eyebrow: "Ray & AI", title: "Our approach to AI", tone: "grey",
    items: [
      FAQ_WHAT_IS_RAY,
      { q: "Where does Ray work?", a: "Right inside AMMP OS, Microsoft Teams, and Slack. Your team can ask Ray for performance summaries or review triaged alerts in the tools they already use every day." },
      FAQ_RAY_EVIDENCE,
      { q: "Is our data used to train public AI models?", a: "No. Your portfolio data, operational logs, and conversations stay private to your organization and are never used to train external AI models." },
      { q: "Can Ray control our hardware?", a: "No. Ray surfaces root causes, drafts work orders, and answers questions, but humans stay in control. Ray does not send control commands or change setpoints." },
      { q: "Can we connect our own AI tools to AMMP?", a: "Yes. Through the AMMP MCP Server and Data API, you can securely connect assistants like Claude or your own internal agents to your portfolio data." },
    ],
  },
  {
    eyebrow: "Data & Integrations", title: "Connecting your equipment", tone: "white",
    items: [
      { q: "How does AMMP connect to my equipment?", a: "AMMP primarily connects through APIs to supported equipment manufacturers' cloud platforms, no additional hardware needed. For sites where cloud connectivity isn't available or direct local communication is required, the AMMP Edge gateway can be deployed to collect data over Modbus, Sunspec, or other protocols and send it securely to the cloud." },
      { q: "Does AMMP offer an API?", a: "Yes. AMMP provides a REST API that gives you programmatic access to your monitoring data. You can use it to build custom integrations, feed data into your own tools, or automate workflows." },
      { q: "Can I integrate AMMP with other tools like Power BI or Slack?", a: "Yes. AMMP integrates with tools like Power BI for custom analytics dashboards, Slack for alert notifications, and other platforms via the API. This lets you fit AMMP into your existing operational workflows." },
    ],
  },
  {
    eyebrow: "Reporting", title: "Automated, white-labeled reports", tone: "grey",
    items: [
      { q: "What kind of reports can I generate?", a: "AMMP generates automated PDF reports, financial impact reports, and performance analytics summaries. Reports can be scheduled monthly or on-demand, and cover metrics like energy yield, availability, performance ratio, and savings." },
      { q: "Can reports be white-labeled?", a: "Yes. Reports can be customized with your company's branding, logo, and color scheme. This is especially useful for O&M providers and asset managers who share reports with their own clients and investors." },
    ],
  },
  {
    eyebrow: "Security & Reliability", title: "Built to be trusted with your data", tone: "white",
    items: [
      { q: "Is AMMP secure?", a: "Yes. AMMP Technologies is ISO/IEC 27001:2022 certified, which means our information security management system meets international standards. Data is encrypted in transit and at rest, and we follow strict access control policies." },
      { q: "What uptime does AMMP provide?", a: "AMMP is cloud-hosted with high-availability infrastructure. Our platform is designed for continuous uptime with redundancy and automated failover, so your monitoring data is always accessible." },
    ],
  },
  {
    eyebrow: "Switching & Getting Started", title: "Moving to AMMP", tone: "grey",
    items: [
      { q: "How long does setup take?", a: "About a month. Our team handles onboarding, integration, and data migration." },
      { q: "Do I need to replace my existing hardware?", a: "No. AMMP connects to equipment you already have from 30+ manufacturers." },
      { q: "What if I'm under contract with another monitoring provider?", a: "We can start with a low-touch dry run during the handover period, then move everything over quickly after initial setup." },
      { q: "Is there a free trial?", a: "We offer a discounted 6-month trial period that includes a pilot phase. This lets you validate AMMP with a subset of your portfolio before committing to a full rollout." },
      { q: "Can I run AMMP alongside my current monitoring setup?", a: "Yes. During the trial period, you can run AMMP side-by-side with your existing tools. This lets you compare performance and build confidence before transitioning fully." },
      FAQ_PRICING,
    ],
  },
];

export function faqPageJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

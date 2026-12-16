import { Link, type LinkProps } from "@tanstack/react-router";
import { Band, SectionHeading } from "@/components/site/sections";

type To = NonNullable<LinkProps["to"]>;

const link = "font-medium underline underline-offset-4";

const GUIDES: { to: To; label: string }[] = [
  { to: "/compare/best-commercial-solar-monitoring-platforms", label: "Commercial solar monitoring platforms" },
  { to: "/compare/best-solar-om-platforms", label: "Solar O&M software" },
  { to: "/compare/best-epc-solar-monitoring-software", label: "Solar EPC software" },
  { to: "/compare/best-bess-monitoring-software", label: "BESS software" },
  { to: "/compare/best-solar-asset-management-software", label: "Solar asset management software" },
];

/** Row of links to the other buyer guides, shown on each of them. */
export function MoreComparisons({ current, tone = "white" }: { current: To; tone?: "white" | "grey" }) {
  return (
    <Band tone={tone}>
      <SectionHeading title="More comparisons" />
      <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm leading-6">
        {GUIDES.filter((g) => g.to !== current).map((g) => (
          <Link key={String(g.to)} to={g.to} className={link}>{g.label}</Link>
        ))}
      </p>
    </Band>
  );
}

/** One line that points to a comparison guide: inside a section by default, or centred above the closing call to action with `standalone`. */
export function ComparePointer({ lead, to, label, standalone = false }: { lead: string; to: To; label: string; standalone?: boolean }) {
  return (
    <p className={standalone ? "site-container pb-12 text-center text-sm leading-6" : "mt-6 text-sm leading-6"}>
      <span className="text-muted-foreground">{lead}</span>{" "}
      <Link to={to} className={link}>{label}</Link>
    </p>
  );
}

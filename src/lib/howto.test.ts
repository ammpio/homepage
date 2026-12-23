import { describe, expect, it } from "vitest";
import { blogPosts } from "@/data/blog-posts";
import { howToJsonLd } from "./howto";

const EXPECTED = ["rank-solar-alarms-by-revenue-risk", "reduce-solar-monitoring-alarm-noise", "how-to-monitor-batteries-commercial-solar", "migrate-solar-monitoring-platform-historical-data", "solar-monitoring-data-warehouse-api", "benchmark-solar-portfolio-p50-energy-yield-reports", "uk-solar-bess-monitoring-platform-checklist", "solar-ppa-guarantee-exceptions", "audit-om-contractor-sla-compliance", "calculate-performance-ratio-solar-portfolio", "detect-inverter-faults-early-reduce-truck-rolls", "track-solar-ppa-performance-guarantees", "monitor-solar-battery-backup-load-shedding-south-africa", "why-is-my-solar-portfolio-underperforming", "multi-brand-solar-monitoring-checklist", "solar-battery-alerts-microsoft-teams-slack", "monitoring-solution-selection-guide"];

describe("HowTo schema", () => {
  it("is set on exactly the step-by-step posts", () => {
    expect(blogPosts.filter((p) => p.howTo).map((p) => p.slug).sort()).toEqual([...EXPECTED].sort());
  });
  for (const post of blogPosts.filter((p) => p.howTo)) {
    it(`${post.slug}: every step is visible, with no offers or prices`, () => {
      const ld = howToJsonLd(post.howTo!, post.body, "https://www.ammp.io/blog/x");
      const visibleSteps = post.body.flatMap((b) => {
        if (b.type === "heading") return [b.text];
        if (b.type === "list") return b.items.flatMap((item) => typeof item === "string" ? [] : item.flatMap((part) => typeof part !== "string" && "b" in part ? [part.b] : []));
        return [];
      });
      for (const step of ld.step) expect(visibleSteps).toContain(step.name);
      expect(JSON.stringify(ld)).not.toMatch(/"@type":"(Offer|Product)"|"(price|offers|estimatedCost)"/);
    });
  }
});

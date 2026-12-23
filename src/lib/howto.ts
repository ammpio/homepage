import { richPartsText, type BlogBlock } from "@/data/blog-posts";

function blockText(b: BlogBlock): string | undefined {
  if (b.type === "paragraph") return b.text;
  if (b.type === "rich") return richPartsText(b.parts);
  if (b.type === "list") return b.items.map((item) => typeof item === "string" ? item : richPartsText(item)).join(" ");
  return undefined;
}

function orderedListStepText(body: BlogBlock[], name: string): string | undefined {
  for (const block of body) {
    if (block.type !== "list" || !block.ordered) continue;
    for (const item of block.items) {
      if (typeof item === "string") continue;
      const lead = item[0];
      if (lead && typeof lead !== "string" && "b" in lead && lead.b === name) return richPartsText(item.slice(1)).trim() || name;
    }
  }
  return undefined;
}

/** HowTo JSON-LD whose steps are visible headings or bold lead-ins in an ordered list. */
export function howToJsonLd(howTo: { name: string; steps: string[] }, body: BlogBlock[], url: string) {
  const steps = howTo.steps.map((name, i) => {
    const at = body.findIndex((b) => b.type === "heading" && b.text === name);
    if (at === -1) {
      const text = orderedListStepText(body, name);
      if (text === undefined) throw new Error(`HowTo step not found as visible text: ${name}`);
      return { "@type": "HowToStep", position: i + 1, name, text };
    }
    let text: string | undefined;
    for (let j = at + 1; j < body.length && body[j]!.type !== "heading"; j++) { text = blockText(body[j]!); if (text) break; }
    return { "@type": "HowToStep", position: i + 1, name, text: text ?? name };
  });
  return { "@context": "https://schema.org", "@type": "HowTo", name: howTo.name, url, step: steps };
}

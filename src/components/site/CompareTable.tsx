import { Link, type LinkProps } from "@tanstack/react-router";
import { useLanguage } from "@/i18n/LanguageContext";
import { translateText } from "@/i18n/translate";

export type TableCell = string | { label: string; to: NonNullable<LinkProps["to"]> };

/** Comparison table: real header cells, first column as row headers, scrolls sideways on narrow screens. Text is translated explicitly so every cell is in the page language in the server HTML. */
export function CompareTable({ label, headers, rows }: { label: string; headers: string[]; rows: TableCell[][] }) {
  const { language } = useLanguage();
  const t = (value: string) => translateText(language, value);
  const cell = (value: TableCell) => typeof value === "string" ? t(value) : <Link to={value.to} className="underline underline-offset-4">{t(value.label)}</Link>;
  return (
    <div role="region" aria-label={t(label)} tabIndex={0} className="glass-soft mt-10 overflow-x-auto rounded-2xl">
      <table className="w-full min-w-[44rem] border-collapse text-left text-sm leading-6">
        <thead>
          <tr>{headers.map((h) => <th key={h} scope="col" className="border-b border-border px-5 py-4 font-medium text-foreground">{t(h)}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className="border-b border-border/60 align-top last:border-b-0">
              {row.map((value, c) => c === 0
                ? <th key={c} scope="row" className="px-5 py-4 font-medium text-foreground">{cell(value)}</th>
                : <td key={c} className="px-5 py-4 text-muted-foreground">{cell(value)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** List whose items open with a bold lead-in; numbered by default. */
export function LeadList({ items, ordered = true }: { items: { lead: string; text: string }[]; ordered?: boolean }) {
  const { language } = useLanguage();
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className={`mt-8 max-w-3xl space-y-3 pl-5 text-base leading-7 ${ordered ? "list-decimal" : "list-disc"}`}>
      {items.map((item) => (
        <li key={item.lead}><strong className="font-semibold text-foreground">{translateText(language, item.lead)}</strong> <span className="text-muted-foreground">{translateText(language, item.text)}</span></li>
      ))}
    </Tag>
  );
}

/** Plain bulleted list with explicit translation of each item. */
export function PlainList({ items }: { items: string[] }) {
  const { language } = useLanguage();
  return (
    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
      {items.map((item) => <li key={item}>{translateText(language, item)}</li>)}
    </ul>
  );
}

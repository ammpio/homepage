import { sources } from "@/i18n/dictionaries";
import * as B from "@/data/blog-scheduled-11";
import * as F from "@/data/batch9";
import { blogPosts } from "@/data/blog-posts";
import { ABOUT_FAQ, FAQ_WHO_USES, FAQ_WHERE } from "@/data/faq";
import { SUMMARY, MODULES } from "@/data/ammp-facts";
const has = (lang: "es"|"pt", k: string) => sources.some((d: any) => d[lang]?.[k] !== undefined);
const out = new Set<string>();
const add = (t: unknown) => { if (typeof t === "string" && t.trim()) out.add(t.trim()); };
const blocks = (bs: any[]) => bs.forEach((b) => { if (b.text) add(b.text); if (b.items) b.items.forEach(add); if (b.parts) b.parts.forEach((p: any) => add(typeof p === "string" ? p : p.a ?? p.b)); if (b.label) add(b.label); });
for (const k of Object.keys(B)) { const v: any = (B as any)[k]; if (Array.isArray(v) && v[0]?.type) blocks(v); else if (Array.isArray(v)) v.forEach(add); }
for (const k of Object.keys(F)) (F as any)[k].forEach((f: any) => { add(f.q); add(f.a); });
const slugs = Object.keys((await import("@/data/blog-schedule")).POST_SCHEDULE).slice(0, 9);
for (const p of blogPosts.filter((p) => slugs.includes(p.slug))) { add(p.title); add(p.excerpt); add(p.cover?.alt); add(p.howTo?.name); p.related?.forEach((r) => { add(r.title); add(r.text); }); }
[...ABOUT_FAQ, FAQ_WHO_USES, FAQ_WHERE].forEach((f) => { add(f.q); add(f.a); });
add(SUMMARY); add(MODULES);
const extra = (await Bun.file("/tmp/tr/extra.txt").text()).split("\n");
extra.forEach(add);
const miss = [...out].filter((k) => !has("es", k) || !has("pt", k));
await Bun.write("/tmp/tr/missing.json", JSON.stringify(miss, null, 1));
console.log(out.size, miss.length);

import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Band, Prose } from "@/components/site/sections";
import { PageCta } from "@/components/site/SiteShell";
import { HeroVideo } from "@/components/site/RaySections";
import { publishedPosts, getBlogPost, type BlogBlock, type RichPart } from "@/data/blog-posts";
import { postAuthor, POST_UPDATED, formatDate } from "@/data/authors";
import { faqPageJsonLd } from "@/data/faq";
import { howToJsonLd } from "@/lib/howto";
import { isLocalizedBlogSlug } from "@/i18n/available";
import { useLanguage } from "@/i18n/LanguageContext";
import { translateText } from "@/i18n/translate";
import rayAvatar from "@/assets/ray-avatar.webp";
import rayPoster from "@/assets/ray-video-poster.jpg";

const SITE = "https://www.ammp.io";

export const Route = createFileRoute("/blog/$slug")({
  staticData: { sitemap: true },
  // Checked per request: scheduled posts return a real 404 until their publishAt moment.
  loader: ({ params, context }) => {
    if (!getBlogPost(params.slug)) throw notFound();
    // No Spanish/Portuguese URL for posts that have no translation.
    if (context.i18n.locale !== "en" && !isLocalizedBlogSlug(params.slug)) throw notFound();
    return null;
  },
  notFoundComponent: ArticleNotFound,
  head: ({ params }) => {
    const post = getBlogPost(params.slug);
    const title = post ? (post.seoTitle ?? `${post.title} — AMMP Blog`) : "Article not found — AMMP Blog";
    const description = post?.excerpt ?? "This article could not be found. Browse the AMMP blog for the latest on an AI coworker and renewable energy operations.";
    const url = `${SITE}/blog/${params.slug}`;
    const image = post?.cover?.src ?? (post?.heroVideoPoster ? `${SITE}${rayPoster}` : undefined);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        ...(image ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
        ...(post ? [] : [{ name: "robots", content: "noindex" }]),
      ],

      scripts: post
        ? [{
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: post.title,
              description,
              datePublished: post.date,
              dateModified: POST_UPDATED[post.slug] ?? post.date,
              author: (() => { const a = postAuthor(post.slug); return a ? { "@type": "Person", name: a.name, jobTitle: a.jobTitle, url: a.url, sameAs: [a.url], worksFor: { "@id": `${SITE}/#organization` } } : { "@type": "Organization", "@id": `${SITE}/#organization`, name: "AMMP" }; })(),
              publisher: { "@type": "Organization", "@id": `${SITE}/#organization`, name: "AMMP Technologies B.V.", url: SITE },
              url,
              mainEntityOfPage: url,
              ...(image ? { image } : {}),
              ...(post.mentions?.length ? { mentions: post.mentions.map((m) => ({ "@type": m.type, name: m.name, url: m.url, ...(m.jobTitle ? { jobTitle: m.jobTitle } : {}) })) } : {}),
            }),
          }, ...(post.howTo ? [{ type: "application/ld+json", children: JSON.stringify(howToJsonLd(post.howTo, post.body, url)) }] : []), ...(post.faq?.length ? [{ type: "application/ld+json", children: JSON.stringify(faqPageJsonLd(post.faq)) }] : [])]
        : [],
    };
  },
  component: ArticlePage,
});

function ChatSnippet({ block }: { block: Extract<BlogBlock, { type: "chat" }> }) {
  return (
    <figure className="not-prose my-8">
      <div className="rounded-2xl border border-border/60 bg-background/70 p-6">
        <p className="text-xs text-muted-foreground">{block.channel}</p>
        <div className="mt-4 space-y-5">
          {block.lines.map((l, i) => (
            <div key={i} className="flex gap-3">
              {l.from === "ray" ? (
                <img src={rayAvatar} alt="" className="size-9 shrink-0 rounded-full object-cover ring-2 ring-primary/20" />
              ) : (
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">{l.name.charAt(0)}</div>
              )}
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground">{l.name}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-foreground/85">{l.text}</p>
                {l.sources && <p className="mt-2 text-xs text-muted-foreground">Sources: {l.sources.join(" · ")}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
      {block.caption && <figcaption className="mt-3 text-center text-sm text-muted-foreground">{block.caption}</figcaption>}
    </figure>
  );
}

function RichInline({ parts }: { parts: RichPart[] }) {
  return <>{parts.map((p, i) => {
    if (typeof p === "string") return <span key={i}>{p}</span>;
    if ("b" in p) return <strong key={i}>{p.b}</strong>;
    if (p.href.startsWith("/")) return <Link key={i} to={p.href as "/ray"}>{p.a}</Link>;
    return <a key={i} href={p.href}>{p.a}</a>;
  })}</>;
}

function Rich({ parts }: { parts: RichPart[] }) {
  return <p><RichInline parts={parts} /></p>;
}

function ArticleNotFound() {
  return (
      <>
        <Band>
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">Article not found</h1>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">We couldn't find that article. It may have moved or been renamed.</p>
            <Link to="/blog" className="button button-primary mt-8"><ArrowLeft className="size-4" />Back to the blog</Link>
          </div>
        </Band>
        <PageCta />
      </>
  );
}

function ArticlePage() {
  const { slug } = Route.useParams();
  const { language } = useLanguage();
  const post = getBlogPost(slug);
  if (!post) return <ArticleNotFound />;

  const more = publishedPosts().filter((p) => p.slug !== post.slug).slice(0, 3);
  const date = post.displayDate ?? formatDate(post.date, language);
  const author = postAuthor(post.slug);
  const updated = POST_UPDATED[post.slug];
  const hasCta = post.body.some((b) => b.type === "cta");

  return (
    <>
      <section className="luminous-hero relative overflow-hidden py-16 md:py-20">
        <div aria-hidden className="glow-orb orb-drift absolute -right-32 -top-48 size-[30rem] bg-glow-magenta/30" />
        <div className="site-container relative mx-auto max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" />All articles</Link>
          <p className="eyebrow mt-8">{post.category}</p>
          <h1 className="mt-4 font-display text-4xl font-medium leading-[1.1] tracking-[-0.018em] sm:text-5xl">{post.title}</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">{post.excerpt}</p>
          <p className="mt-6 text-sm text-muted-foreground">
            {author ? <a href={author.url} target="_blank" rel="author noopener" className="font-medium text-foreground underline underline-offset-4">{author.name}</a> : <span className="font-medium text-foreground">AMMP</span>}
            {author && <span>, {author.jobTitle}</span>} · {post.readTime}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Published <time dateTime={post.date}>{date}</time>
            {updated && updated !== post.date && <> · <span>Last updated</span> <time dateTime={updated}>{formatDate(updated, language)}</time></>}
          </p>
          {post.cover && <img src={post.cover.src} alt={post.cover.alt} width={1600} height={900} className="mt-10 aspect-video w-full rounded-2xl border border-border/60 object-cover" />}
        </div>
      </section>

      <Band className="!pt-4 md:!pt-6">
        <Prose plain>
          {post.body.map((block, i) => {
            if (block.type === "heading") return <h2 key={i}>{block.text}</h2>;
            if (block.type === "subheading") return <h3 key={i}>{block.text}</h3>;
            if (block.type === "rich") return <Rich key={i} parts={block.parts} />;
            if (block.type === "list" && block.ordered) return <ol key={i} className="space-y-2 [&_li]:!list-decimal">{block.items.map((item, j) => <li key={j}>{typeof item === "string" ? translateText(language, item) : <RichInline parts={item} />}</li>)}</ol>;
            if (block.type === "list") return <ul key={i} className="space-y-2">{block.items.map((item, j) => <li key={j}>{typeof item === "string" ? translateText(language, item) : <RichInline parts={item} />}</li>)}</ul>;
            if (block.type === "table") return (
              <div key={i} className="not-prose overflow-x-auto rounded-xl border border-border bg-card">
                <table className="w-full min-w-[40rem] border-collapse text-left text-sm leading-6">
                  <thead>
                    <tr>{block.headers.map((h) => <th key={h} scope="col" className="border-b border-border px-4 py-3 font-medium text-foreground">{translateText(language, h)}</th>)}</tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r} className="border-b border-border/60 align-top last:border-b-0">
                        {row.map((cell, c) => c === 0
                          ? <th key={c} scope="row" className="px-4 py-3 font-medium text-foreground">{typeof cell === "string" ? translateText(language, cell) : <RichInline parts={cell} />}</th>
                          : <td key={c} className="px-4 py-3">{typeof cell === "string" ? translateText(language, cell) : <RichInline parts={cell} />}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
            if (block.type === "video") return <div key={i} className="not-prose my-8"><HeroVideo /></div>;
            if (block.type === "chat") return <ChatSnippet key={i} block={block} />;
            if (block.type === "cta") return (
              <div key={i} className="not-prose mt-10 flex justify-center">
                <Link to={block.to} className="button button-pink">{block.label}<ArrowRight className="size-4" /></Link>
              </div>
            );
            if (block.type === "postLink") return (
              <p key={i}><Link to="/blog/$slug" params={{ slug: block.slug }} className="font-medium text-foreground underline underline-offset-4">{block.label}</Link></p>
            );
            if (block.type === "quote") return (
              <figure key={i} className="rounded-xl border border-border bg-card p-6">
                <blockquote className="text-lg font-medium leading-relaxed text-foreground">“{block.text}”</blockquote>
                {block.author && <figcaption className="mt-3 text-sm text-muted-foreground">{block.author}</figcaption>}
              </figure>
            );
            return <p key={i}>{block.text}</p>;
          })}
          {post.faq?.length ? (
            <>
              <h2>Frequently asked questions</h2>
              {post.faq.map((f) => (
                <div key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </>
          ) : null}
          {author && (
            <aside className="not-prose mt-12 rounded-2xl border border-border bg-card p-6">
              <p className="eyebrow">About the author</p>
              <p className="mt-3 font-medium text-foreground"><a href={author.url} target="_blank" rel="author noopener" className="underline-offset-4 hover:underline">{author.name}</a>, {author.jobTitle}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{author.bio}</p>
              <a href={author.url} target="_blank" rel="author noopener" className="mt-3 inline-block text-sm font-medium text-foreground underline underline-offset-4">LinkedIn profile</a>
            </aside>
          )}
        </Prose>
      </Band>

      {post.related ? (
        <Band>
          <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Related</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {post.related.map((r) => (
              <Link key={r.to} to={r.to} className="glass glass-lift rounded-2xl p-6">
                <h3 className="text-lg font-semibold leading-snug">{r.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{r.text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-foreground">Read more <ArrowRight className="size-4" /></span>
              </Link>
            ))}
          </div>
        </Band>
      ) : (
        <Band>
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">More from the blog</h2>
            <Link to="/blog" className="inline-flex items-center gap-1 text-sm font-medium text-primary">All articles <ArrowRight className="size-4" /></Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {more.map((p) => (
              <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="glass glass-lift rounded-2xl p-6">
                <p className="text-xs font-semibold text-primary">{p.category}</p>
                <h3 className="mt-3 text-lg font-semibold leading-snug">{p.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </Band>
      )}

      {!hasCta && <PageCta />}
    </>
  );
}

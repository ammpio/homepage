<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
- Homepage sections live in src/components/site/HomeSections.tsx and are reused by / and /ray; the shared HeroVideo (RaySections) is the only hero video player — why: one source for the team-approved layout.
- Language comes from the URL: English at the root, Spanish under /es, Portuguese (pt-BR) under /pt, via the router rewrite in src/router.tsx and rules in src/i18n/locale.ts. The custom JSX runtime (src/i18n/jsx, set in vite.config.ts) translates text during server render from the shared dictionaries (src/i18n/translate.ts); route heads are localized centrally. Never auto-redirect by browser language; English-only pages and untranslated posts (src/i18n/english-only-posts.ts) get no /es or /pt URL. Code/pre stays English — why: crawlers must get full translated HTML, hreflang and canonical per language.
- New copy needs es/pt entries in a dictionary; run `SSR_BASE_URL=http://localhost:8080 bunx vitest run src/i18n` to check localized pages without JavaScript — why: untranslated text shows English on crawlable /es and /pt pages.
- Media links use full Lovable CDN address via src/lib/assets.ts assetUrl() — why: /__l5e paths only resolve on Lovable hosting, not Netlify.
- Canonical origin is https://www.ammp.io: canonical/og:url are set once in __root head from the path; sitemap and blog use the same origin — why: one indexed domain.
- FAQ copy lives in src/data/faq.ts and product facts for llms.txt/SoftwareApplication JSON-LD in src/data/ammp-facts.ts; /faq, home, /pricing, /llms.txt and /llms-full.txt read from them — why: one source so pages, schema and AI-facing text never drift.
- Blog bylines, real last-updated dates and page "Last updated" dates live in src/data/authors.ts; blog Article JSON-LD and visible dates both read it — why: dates and authors never drift between page and schema.
- Scheduled blog posts carry publishAt (ISO UTC); every listing, the sitemap and the post route (loader notFound) go through isPublished/publishedPosts/getBlogPost in src/data/blog-posts.ts — why: posts go live at request time without a deploy and never leak early.
- New content pages build head() with src/lib/page-head.ts pageHead() (WebPage + optional FAQPage JSON-LD) and are listed in ammp-facts.ts PAGES — why: schema and llms.txt stay consistent.
- Competitor descriptions for alternatives/comparison pages live in src/data/alternatives.ts — why: one neutral source reused across pages.
- Links to scheduled blog posts use LivePostLink, which renders nothing until the post is live — why: no early leaks of scheduled posts.
- IndexNow: key lives in src/lib/indexnow.ts and public/<key>.txt; a daily backend schedule calls /api/public/indexnow-scheduled for newly live posts, and Netlify's production deploy webhook from `main` calls /api/public/indexnow-deploy — why: the site is request-rendered, so posts go live without a deploy.
- Netlify caching lives in public/_headers with only an /assets/* rule (fingerprinted, cached long-term); HTML relies on Netlify's default revalidation — why: Netlify merges matching rules, so a /* rule would send conflicting Cache-Control on assets.
- Product docs are markdown in content/docs/** rendered at /product/documentation via src/lib/docs-core.ts (pure, tested) and src/lib/docs.server.ts (Vite globs; images are bundled build assets so they work on any host). Only current pages enable documentation navigation and discovery; an empty index is noindex — why: drafts must never be promoted as published documentation.

## Product documentation (content/docs) — rules for agents
- Docs content lives only in `content/docs/**/*.md`; images live in `content/docs/images/`. Documentation-content agents edit only files under `content/docs/**`, never TSX, `src/data` or i18n dictionaries. Markdown source and raw .md endpoints stay English; rendered documentation uses the site's runtime translation, except code blocks and inline code.
- Branches: `main` is the production branch; Netlify automatically deploys every commit to `main` to www.ammp.io, and this Lovable project commits to `main`. The `dev` branch is no longer used. Agents open PRs into `main`, never push directly to `main`, which is protected by an org rule requiring one approving review, and the "Docs check" workflow must pass before merging — why: every merged change goes live automatically.
- One page per file; the file name is the URL slug (`content/docs/modules/alerting.md` → `/product/documentation/alerting`, raw markdown at `/product/documentation/alerting.md`). File names are lowercase-hyphen and unique across all folders.
- Frontmatter (all required):
  - `title`: text, used as the H1 (do not add an H1 in the body; start sections at `##`).
  - `description`: text, max 160 characters (meta description, cards, llms.txt).
  - `category`: text, must match a `name` in `content/docs/_categories.yml`.
  - `order`: number, sort order within the category.
  - `updated`: date `YYYY-MM-DD`, set to the date of your change.
  - `status`: `current` (published) or `draft` (not rendered, listed, or in sitemap/llms.txt).
- Add a page: create the `.md` file in its category folder with the frontmatter above; use `status: draft` until it is ready.
- Add a category: add `- name: <Name>` with an `order` to `content/docs/_categories.yml` and create a matching folder.
- Markdown: GitHub-flavoured (tables, fenced code). Callouts: `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`, `> [!CAUTION]`. Link other docs with relative paths (`./ticketing.md`, `../modules/alerting.md#settings`). Images: `![alt text](../images/file.png)`, always with alt text.
- Check locally with `bunx vitest run src/lib/docs.test.ts`.
- Docs loaders use src/lib/docs-data.ts (createIsomorphicFn): server reads bundled markdown, client navigation fetches /product/documentation/index.json and /{slug}.json — why: docs must not depend on /_serverFn, which Netlify proxies to Lovable hosting.
- Spanish/Portuguese exact-match dictionaries are listed in src/i18n/dictionaries.ts and loaded only via loadDictionaries() (server.ts before each request, src/client.tsx before hydrating /es and /pt); never import them statically — why: English pages must not download them (src/lib/bundle-budget.test.ts checks after a build).
- Shared page sections check post go-live via src/data/blog-schedule.ts (kept in sync with blog-posts.ts by test), never import blog-posts.ts — why: full article text stays out of the code every page loads.
- Blog author LinkedIn URLs, roles and bios live in src/data/authors.ts and feed the byline, author box and Article JSON-LD — why: one source.
- Step-by-step blog posts list `howTo.steps` as exact visible heading texts; src/lib/howto.ts builds HowTo JSON-LD from them (tested in src/lib/howto.test.ts), and src/i18n/sitemap-crawl.test.ts checks every sitemap URL returns 200 without redirect and skips no heading level — why: schema must match visible text and the sitemap must list only final URLs.
- Translated es/pt slugs live in SLUG_ALIASES in src/i18n/locale.ts (internal path stays English; localizePath/splitLocale map both ways) — why: router, canonical, hreflang and sitemap share one mapping.
- Contact forms never show a country field: country is detected server-side from hosting geo headers via src/lib/geo.ts, plus the browser time zone, and stored on contact_submissions and in the sales email — why: sales wants location context without adding form friction.
- The "What is AMMP?" explainer on /about and /faq renders DEFINITION (src/data/brand.ts, also the root Organization JSON-LD description, first sentence of the "What is AMMP?" FAQ and llms.txt opening line) and MODULES from src/data/ammp-facts.ts, and its FAQs come from src/data/faq.ts — why: the quotable answer must match llms.txt and SoftwareApplication JSON-LD word for word.
- Portuguese-first posts still use an English internal slug and English source strings, with the native Portuguese text in the dictionary and the pt/es slugs in SLUG_ALIASES — why: the router, sitemap and hreflang only know English internal paths.
- Blog bodies use only the BlogBlock types in src/data/blog-posts.ts (including `table` and lists with `ordered`), all plain strings rendered in src/routes/blog.$slug.tsx — why: every string is a dictionary key, so es/pt translation and read time keep working.

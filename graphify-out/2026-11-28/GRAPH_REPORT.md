# Graph Report - MARKETIX WEBSITE  (2026-11-28)

## Corpus Check
- 210 files · ~188,316 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 1294 nodes · 3346 edges · 84 communities (77 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 39 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d823b1c1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ElectricLogo.tsx
- app/not-found.tsx
- admin-auth.ts
- graph
- draft-post.mjs
- review/route.ts
- locations.ts
- review-autoreply.ts
- components.json
- package.json
- compilerOptions
- review-report.ts
- accent-switcher.tsx
- design.md (locked design system)
- tools/[slug]/page.tsx
- CLAUDE.md (project instructions)
- README.md
- emails.ts
- growth-audit-form.tsx
- google.mjs
- gbp.ts
- Positioning guardrail (Marketix vs Vistrow)
- Macrostructure family
- PROJECT_CONTEXT.md
- next
- location-detail.tsx
- products-catalog.ts
- (site)/page.tsx
- services/page.tsx
- Accent violet #C82AEF
- vercel.json
- structured-data.ts
- next.config.mjs
- reveal.tsx
- shadcn
- postcss.config.mjs
- legal-page.tsx
- locations/page.tsx
- blog-index-page.tsx
- footer.tsx
- chat-widget.tsx
- import-demo-site.py
- dependencies
- globe.tsx
- buildMetadata
- Overnight redesign plan (started 2026-09-24)
- AccentSwitcher
- QueueItem
- Buyer questions by topic (as searched)
- sitemap.ts
- work/[slug]/page.tsx
- indexnow.mjs
- ai.ts
- lucide-react
- email-logo.ts
- review-generator.tsx
- chat-knowledge.ts
- hasAdminAccess
- Google review replies and the review report
- tools/page.tsx
- content-types.ts
- marketixstudio.com DNS records
- LogoLoop.tsx
- trackLead
- team/page.tsx
- devDependencies
- Hero image prompts (Marketix Studio)
- report-login.mjs
- react
- scripts
- nav.tsx
- search-journey.tsx
- demand-map.tsx
- market-visuals.tsx
- industry-path.tsx
- industries.ts
- tailwind.config.ts
- seo-sync.mjs
- electric-monogram.tsx
- Blog page, categories and daily-post automation (plan, 2026-11-02)
- service-finder.tsx
- tools.ts
- buy-button.tsx
- funnel.tsx

## God Nodes (most connected - your core abstractions)
1. `next` - 79 edges
2. `lucide-react` - 69 edges
3. `graph()` - 59 edges
4. `breadcrumbSchema()` - 56 edges
5. `buildMetadata()` - 44 edges
6. `faqSchema()` - 44 edges
7. `react` - 42 edges
8. `sentenceCase()` - 41 edges
9. `focusKeyword()` - 39 edges
10. `pageSource()` - 37 edges

## Surprising Connections (you probably didn't know these)
- `Phase 2: Pages (redesign each in the new system)` --references--> `ServiceHero()`  [INFERRED]
  docs/REDESIGN_PLAN.md → components/v2/service-hero.tsx
- `Phase 1: Chrome and routing` --references--> `serviceHref()`  [INFERRED]
  docs/REDESIGN_PLAN.md → components/v2/primitives.tsx
- `SEO / AEO / GEO checklist (every indexable page)` --references--> `AnswerCard()`  [INFERRED]
  docs/REDESIGN_PLAN.md → components/v2/primitives.tsx
- `SEO / AEO / GEO checklist (every indexable page)` --references--> `buildMetadata()`  [INFERRED]
  docs/REDESIGN_PLAN.md → lib/seo.ts
- `Never fabricate metrics/testimonials/clients rule` --semantically_similar_to--> `Honest content rule (overrides every skill)`  [INFERRED] [semantically similar]
  CLAUDE.md → design.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **v2 pilot rebuild in new design system** — docs_project_context_v2_rebuild, design_map_diagram, design_quote_led, design_n5_floating_pill_nav, design_ft5_statement_footer [EXTRACTED 1.00]
- **Anti-AI-slop design decisions (Aurora, eyebrows, column footer removed)** — docs_project_context_aurora_removed, docs_project_context_eyebrows_removed, docs_project_context_statement_footer_decision, design_light_pool, design_section_labels_off, design_ft5_statement_footer [INFERRED 0.85]
- **Differentiation from sister brand Vistrow** — claude_not_like_vistrow_rule, design_positioning_guardrail, docs_project_context_keyword_territory_split, docs_project_context_unpublish_vistrow_blog, docs_project_context_rejected_vistrow_copy [INFERRED 0.85]

## Communities (84 total, 7 thin omitted)

### Community 0 - "ElectricLogo.tsx"
Cohesion: 0.09
Nodes (27): blurGrid(), blurLine(), ElectricLogo(), ElectricLogoProps, Focus, hexToRgb(), Point, Pulse (+19 more)

### Community 1 - "app/not-found.tsx"
Cohesion: 0.19
Nodes (10): metadata, CardSpotlight(), group(), SiteFooter(), SiteNav(), topics, waLink(), WhatsAppFloat() (+2 more)

### Community 2 - "admin-auth.ts"
Cohesion: 0.18
Nodes (18): attempts, createFirstLogin(), signIn(), startSession(), LoginForm(), dynamic, metadata, Page() (+10 more)

### Community 3 - "graph"
Cohesion: 0.21
Nodes (39): Page(), Page(), Page(), revalidate, Page(), Page(), Page(), Page() (+31 more)

### Community 4 - "draft-post.mjs"
Cohesion: 0.07
Nodes (29): allowedHrefs, allText(), blogPost, categories, categoriesSrc, category, clean(), client (+21 more)

### Community 5 - "review/route.ts"
Cohesion: 0.17
Nodes (24): applyHabits(), carModelOnly(), clean(), draftIssues(), hits, lastWords(), maxDuration, pickStyle() (+16 more)

### Community 6 - "locations.ts"
Cohesion: 0.15
Nodes (10): generateMetadata(), globalLocations, globalProcess, globalServices, indiaLocations, indiaProcess, indiaServices, locations (+2 more)

### Community 7 - "review-autoreply.ts"
Cohesion: 0.20
Nodes (17): POST(), runtime, POST(), runtime, reviewClients, ReviewClient, GbpReview, listReviews() (+9 more)

### Community 8 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, registries, @react-bits (+10 more)

### Community 9 - "package.json"
Cohesion: 0.15
Nodes (12): name, private, version, @anthropic-ai/sdk, autoprefixer, motion, postcss, react-dom (+4 more)

### Community 10 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 11 - "review-report.ts"
Cohesion: 0.09
Nodes (33): Chart(), chip(), dynamic, metadata, Page(), ReplyQueue(), reviewClientList, local (+25 more)

### Community 12 - "accent-switcher.tsx"
Cohesion: 0.19
Nodes (13): HeroThreads(), toHex(), choose(), Bounds, DragState, Side, ThemeToggle(), toggle() (+5 more)

### Community 13 - "design.md (locked design system)"
Cohesion: 0.13
Nodes (17): design.md (locked design system), Atmospheric genre, CTA voice (dark pill + accent ring + arrow circle), Hallmark gate 22, Honest content rule (overrides every skill), Live-site elements not to carry over, No gradient text / accent on one word, Plus Jakarta Sans only typography (+9 more)

### Community 14 - "tools/[slug]/page.tsx"
Cohesion: 0.18
Nodes (8): generateMetadata(), Faq(), AdBudgetCalculator(), RoasCalculator(), slug(), SOURCE_PRESETS, UtmBuilder(), draft()

### Community 15 - "CLAUDE.md (project instructions)"
Cohesion: 0.14
Nodes (15): .claude/CLAUDE.md (graphify skill pointer), graphify skill (/graphify trigger), CLAUDE.md (project instructions), graphify query/path/explain usage rules, grep aliased to ugrep gotcha, marketix-dev launch config (port 3000), npm run build while dev corrupts .next, No hand-drawn browser/phone/dashboard chrome (+7 more)

### Community 16 - "README.md"
Cohesion: 0.15
Nodes (14): Content in code, no CMS, lib/blog.ts async blog API, Multi-tenant review tool /r/[client], WordPress 301 redirects (next.config.mjs), Claude API client review generator (app/api/review), content/ typed TS content directory, Framer Motion, lucide-react icons (+6 more)

### Community 17 - "emails.ts"
Cohesion: 0.09
Nodes (53): clean(), getSystemPrompt(), IncomingMessage, isRateLimited(), POST(), replySchema, requestLog, runtime (+45 more)

### Community 18 - "growth-audit-form.tsx"
Cohesion: 0.14
Nodes (16): Errors, nextSteps, services, Status, Field(), Input(), Select(), Textarea() (+8 more)

### Community 19 - "google.mjs"
Cohesion: 0.21
Nodes (16): appendRow(), call(), COLUMNS, GA4_PROPERTY, GSC_SITE, inspectUrl(), pageSearchStats(), pageViews() (+8 more)

### Community 20 - "gbp.ts"
Cohesion: 0.15
Nodes (21): esc(), GET(), page(), runtime, GET(), runtime, GET(), runtime (+13 more)

### Community 21 - "Positioning guardrail (Marketix vs Vistrow)"
Cohesion: 0.22
Nodes (11): Must not look or read like Vistrow rule, Positioning guardrail (Marketix vs Vistrow), Keyword territory split with Vistrow, Marketix Studio, NAP (Balewadi High Street, Pune), Rejected: copying Vistrow sections/chrome, Rebuild goal: SEO + AEO + GEO, not AI-looking, Marketix team (+3 more)

### Community 22 - "Macrostructure family"
Cohesion: 0.20
Nodes (11): Ft5 Statement footer, Long Document macrostructure (blog, legal), Macrostructure family, Map / Diagram macrostructure (google-ads-ppc), N5 Floating pill nav, Quote-Led macrostructure (local-seo-gmb), Split Studio macrostructure, Jay Ganesh Car Accessories (Maruti Kalbhor) (+3 more)

### Community 23 - "PROJECT_CONTEXT.md"
Cohesion: 0.31
Nodes (9): Hallmark slop test before shipping UI, Never fabricate metrics/testimonials/clients rule, Design system locked decision, Rejected: Editorial ledger (Specimen fall-through), Google Maps Ranking Toolkit, Hallmark skill (Nutlope), Hallmark audit 2026-09-23 (9 critical, 8 major, 7 minor), Site map (59 routes, 79 static pages) (+1 more)

### Community 24 - "next"
Cohesion: 0.12
Nodes (16): app_globals, jakarta, metadata, RootLayout(), viewport, aiCrawlers, disallow, GoogleAnalytics() (+8 more)

### Community 25 - "location-detail.tsx"
Cohesion: 0.10
Nodes (31): answer, goals, metadata, answer, audiences, hero, metadata, hero (+23 more)

### Community 26 - "products-catalog.ts"
Cohesion: 0.25
Nodes (5): runtime, DigitalProduct, productList, lib_content_types_feature, lib_content_types_step

### Community 27 - "(site)/page.tsx"
Cohesion: 0.15
Nodes (11): answer, averageRating, bestAt, coreServices, delay(), faqs, metadata, pillars (+3 more)

### Community 28 - "services/page.tsx"
Cohesion: 0.14
Nodes (20): agreed, answer, faqs, metadata, principles, steps, countOf(), metadata (+12 more)

### Community 29 - "Accent violet #C82AEF"
Cohesion: 0.33
Nodes (6): Card surface (radial gradient, 24px radius), Accent violet #C82AEF, Static violet light pool + grain, Neon ring (hover/focus only), Aurora hero removed (static light pool), Rejected: gold/yellow structural accent

### Community 30 - "vercel.json"
Cohesion: 0.33
Nodes (5): buildCommand, crons, framework, installCommand, $schema

### Community 31 - "structured-data.ts"
Cohesion: 0.09
Nodes (33): answer, faqs, metadata, values, include, metadata, faqs, metadata (+25 more)

### Community 33 - "reveal.tsx"
Cohesion: 0.19
Nodes (6): SummaryGroup, Feature, FeatureCards(), Reveal(), RevealProps, SectionHeading()

### Community 36 - "legal-page.tsx"
Cohesion: 0.17
Nodes (10): metadata, metadata, metadata, metadata, metadata, formatDate(), LegalPage(), slugify() (+2 more)

### Community 37 - "locations/page.tsx"
Cohesion: 0.15
Nodes (13): answer, metadata, zones, AreaGlobe(), PuneArea, puneAreas, s, AnswerBlock (+5 more)

### Community 38 - "blog-index-page.tsx"
Cohesion: 0.08
Nodes (42): generateMetadata(), generateStaticParams(), Page(), revalidate, generateMetadata(), generateMetadata(), generateStaticParams(), Page() (+34 more)

### Community 39 - "footer.tsx"
Cohesion: 0.16
Nodes (10): columns, icons, NewsletterForm(), Status, footerNav, NavChild, NavGroup, NavItem (+2 more)

### Community 40 - "chat-widget.tsx"
Cohesion: 0.15
Nodes (11): ChatMessage, fallback, greeting, LinkAction, Prompt, questions, topics, GtagCommand (+3 more)

### Community 41 - "import-demo-site.py"
Cohesion: 0.15
Nodes (10): glob, json, os, pathlib, pil, re, Build content/blog-queue.json from docs/SEARCH_DEMAND.md (real Google…, Imports a finished static website (plain HTML/CSS/JS + images) as a demo at… (+2 more)

### Community 42 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, @anthropic-ai/sdk, cobe, framer-motion, gsap, lucide-react, motion, next (+3 more)

### Community 43 - "globe.tsx"
Cohesion: 0.33
Nodes (7): facing(), Globe(), readColours(), cityCoords, LatLng, PUNE, cobe

### Community 44 - "buildMetadata"
Cohesion: 0.16
Nodes (8): generateMetadata(), dynamicParams, generateMetadata(), CUSTOM_PAGES, generateMetadata(), generateMetadata(), puneAreaBySlug, buildMetadata()

### Community 45 - "Overnight redesign plan (started 2026-09-24)"
Cohesion: 0.25
Nodes (7): Log, Morning summary (2026-09-24, ~07:00), Overnight redesign plan (started 2026-09-24), Phase 2: Pages (redesign each in the new system), Phase 3: Site-wide verification, Progress, The creative bar

### Community 46 - "AccentSwitcher"
Cohesion: 0.47
Nodes (8): AccentSwitcher(), begin(), finish(), move(), onMouseDown(), onTouchStart(), snap(), clamp()

### Community 47 - "QueueItem"
Cohesion: 0.83
Nodes (4): QueueItem(), call(), draft(), post()

### Community 48 - "Buyer questions by topic (as searched)"
Cohesion: 0.07
Nodes (26): automotive, branding-design, Buyer questions by topic (as searched), content-marketing, conversion-rate-optimisation, ecommerce-d2c, education, email-marketing-automation (+18 more)

### Community 49 - "sitemap.ts"
Cohesion: 0.14
Nodes (11): Entry, industrySlugs, legalSlugs, locationSlugs, reviewClientSlugs, caseStudies, caseStudyIndustries, caseStudyList (+3 more)

### Community 50 - "work/[slug]/page.tsx"
Cohesion: 0.21
Nodes (9): isTodo(), livePreview, Page(), clientLogos, clientStats, NOTE: the old WordPress /testimonials/ page still carries the theme's demo, testimonials, Testimonial (+1 more)

### Community 52 - "ai.ts"
Cohesion: 0.26
Nodes (14): runtime, AiQuotaError, AiRateLimitError, AiRefusalError, aiStructured(), aiText(), AiTurn, anthropic() (+6 more)

### Community 53 - "lucide-react"
Cohesion: 0.19
Nodes (12): answer, drivers, faqs, metadata, ShareRow(), ScopeBuilder(), ScopeOption, BlogPostPage() (+4 more)

### Community 55 - "review-generator.tsx"
Cohesion: 0.11
Nodes (15): CarChoice, carLabel(), CarPicker(), ReviewGenerator(), generate(), Status, clamp(), GestureState (+7 more)

### Community 56 - "chat-knowledge.ts"
Cohesion: 0.18
Nodes (13): GET(), line(), revalidate, industryList, locationList, serviceList, serviceSlugs, servicesOverview (+5 more)

### Community 57 - "hasAdminAccess"
Cohesion: 0.18
Nodes (11): dynamic, GET(), maxDuration, runtime, POST(), dynamic, metadata, Page() (+3 more)

### Community 58 - "Google review replies and the review report"
Cohesion: 0.29
Nodes (6): Google review replies and the review report, Repeat protection (drafts and replies), Rules the replies follow (lib/review-reply.ts), Setup, once, Signing in, What runs

### Community 59 - "tools/page.tsx"
Cohesion: 0.21
Nodes (8): metadata, CtaBand(), LinkCardGrid(), CtaLink, PageHero(), Breadcrumb(), Crumb, toolsOverview

### Community 60 - "content-types.ts"
Cohesion: 0.18
Nodes (9): Outcome, Step, Steps(), BlogSection, BlogSeoImage, CaseStudy, CaseStudyResult, OverviewCard (+1 more)

### Community 61 - "marketixstudio.com DNS records"
Cohesion: 0.50
Nodes (3): If the zone has to be recreated at MilesWeb, marketixstudio.com DNS records, When the new site moves to Vercel

### Community 62 - "LogoLoop.tsx"
Cohesion: 0.23
Nodes (11): ClientLogoLoop(), Logo, ANIMATION_CONFIG, cx(), LogoItem, LogoLoop, LogoLoopProps, toCssLength() (+3 more)

### Community 63 - "trackLead"
Cohesion: 0.32
Nodes (7): ContactForm(), isPhone(), GrowthAuditForm(), ChatWidget(), onSubmit(), send(), trackLead()

### Community 64 - "team/page.tsx"
Cohesion: 0.12
Nodes (18): chromaItems, initials(), initialsImage(), metadata, Page(), shades, ChromaGrid(), ChromaGridProps (+10 more)

### Community 65 - "devDependencies"
Cohesion: 0.25
Nodes (8): devDependencies, autoprefixer, postcss, tailwindcss, @types/node, @types/react, @types/react-dom, typescript

### Community 66 - "Hero image prompts (Marketix Studio)"
Cohesion: 0.25
Nodes (7): Format (same for every image), Hero image prompts (Marketix Studio), Industries, Locations, Negative prompt (if your tool supports one), Services, Style block (paste at the start of every prompt)

### Community 67 - "report-login.mjs"
Cohesion: 0.25
Nodes (6): ref_node_crypto, ref_node_fs, ref_node_readline, email, kept, salt

### Community 68 - "react"
Cohesion: 0.12
Nodes (10): ReadingProgress(), RevealRoot(), ExplorerItem, IndustryExplorer(), FILL_PATHS, LoaderPhase, LogoTraceLoaderProps, Magnet() (+2 more)

### Community 69 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, preview, report-login, start

### Community 70 - "nav.tsx"
Cohesion: 0.18
Nodes (10): LOGO, LOGO_LIGHT, Wordmark(), aboutLinks, aboutMatch, industriesNav, PanelId, plainLinks (+2 more)

### Community 71 - "search-journey.tsx"
Cohesion: 0.33
Nodes (5): loops, queries, SearchJourney(), Stage, stages

### Community 72 - "demand-map.tsx"
Cohesion: 0.25
Nodes (8): DemandMap(), EASE, Method, methods, SourceCard(), sources, START_MS, useTypingLoop()

### Community 73 - "market-visuals.tsx"
Cohesion: 0.39
Nodes (7): EASE, fmt(), HoursOverlap(), MarketBoard(), overlap(), Span, wrap()

### Community 74 - "industry-path.tsx"
Cohesion: 0.38
Nodes (5): IndustryPath(), Path, paths, PathExplorer(), PathStep

### Community 75 - "industries.ts"
Cohesion: 0.33
Nodes (3): industries, industriesOverview, IndustryContent

### Community 77 - "seo-sync.mjs"
Cohesion: 0.24
Nodes (8): ref_node_url, googleConfigured(), posts, read(), root, today, post, root

### Community 78 - "electric-monogram.tsx"
Cohesion: 0.32
Nodes (6): NotFound(), routes, currentAccent(), ELECTRIC, ElectricMonogram(), AccentKey

### Community 79 - "Blog page, categories and daily-post automation (plan, 2026-11-02)"
Cohesion: 0.22
Nodes (8): APIs and accounts, Blog page, categories and daily-post automation (plan, 2026-11-02), Blog page layout (/blog), Built (2026-11-02), Categories (from real searches), Daily post automation, Google Cloud (2026-11-02), Writing structure (2026-11-02)

### Community 80 - "service-finder.tsx"
Cohesion: 0.40
Nodes (5): FinderCard, GoalId, goals, ServiceFinder(), slugOf()

### Community 81 - "tools.ts"
Cohesion: 0.33
Nodes (5): toolList, tools, toolSlugs, OverviewContent, ToolContent

### Community 82 - "buy-button.tsx"
Cohesion: 0.40
Nodes (3): BuyButton(), Props, Window

## Knowledge Gaps
- **438 isolated node(s):** `npx`, `metadata`, `answer`, `values`, `faqs` (+433 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 542 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `app/not-found.tsx`, `admin-auth.ts`, `graph`, `locations.ts`, `package.json`, `review-report.ts`, `tools/[slug]/page.tsx`, `emails.ts`, `location-detail.tsx`, `(site)/page.tsx`, `services/page.tsx`, `structured-data.ts`, `reveal.tsx`, `legal-page.tsx`, `locations/page.tsx`, `blog-index-page.tsx`, `footer.tsx`, `chat-widget.tsx`, `buildMetadata`, `sitemap.ts`, `work/[slug]/page.tsx`, `lucide-react`, `review-generator.tsx`, `hasAdminAccess`, `tools/page.tsx`, `content-types.ts`, `LogoLoop.tsx`, `team/page.tsx`, `react`, `nav.tsx`, `search-journey.tsx`, `demand-map.tsx`, `market-visuals.tsx`, `industries.ts`, `electric-monogram.tsx`, `service-finder.tsx`, `buy-button.tsx`?**
  _High betweenness centrality (0.226) - this node is a cross-community bridge._
- **Why does `Multi-tenant review tool /r/[client]` connect `README.md` to `review-autoreply.ts`, `Macrostructure family`, `PROJECT_CONTEXT.md`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `lucide-react` to `app/not-found.tsx`, `admin-auth.ts`, `graph`, `locations.ts`, `package.json`, `review-report.ts`, `accent-switcher.tsx`, `tools/[slug]/page.tsx`, `growth-audit-form.tsx`, `location-detail.tsx`, `products-catalog.ts`, `(site)/page.tsx`, `services/page.tsx`, `structured-data.ts`, `reveal.tsx`, `locations/page.tsx`, `blog-index-page.tsx`, `footer.tsx`, `chat-widget.tsx`, `work/[slug]/page.tsx`, `review-generator.tsx`, `chat-knowledge.ts`, `hasAdminAccess`, `tools/page.tsx`, `content-types.ts`, `react`, `nav.tsx`, `search-journey.tsx`, `demand-map.tsx`, `industry-path.tsx`, `industries.ts`, `electric-monogram.tsx`, `service-finder.tsx`, `tools.ts`, `buy-button.tsx`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **What connects `npx`, `metadata`, `answer` to the rest of the system?**
  _438 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ElectricLogo.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09359605911330049 - nodes in this community are weakly interconnected._
- **Should `draft-post.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.0677361853832442 - nodes in this community are weakly interconnected._
- **Should `components.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
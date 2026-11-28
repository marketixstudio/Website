# Graph Report - MARKETIX WEBSITE  (2026-11-28)

## Corpus Check
- 210 files · ~188,477 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 1295 nodes · 3348 edges · 82 communities (76 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 39 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `67a08572`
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
- hasAdminAccess
- Positioning guardrail (Marketix vs Vistrow)
- Macrostructure family
- PROJECT_CONTEXT.md
- next
- google-ads-ppc/page.tsx
- products-catalog.ts
- (site)/page.tsx
- location-detail.tsx
- Accent violet #C82AEF
- vercel.json
- primitives.tsx
- next.config.mjs
- reveal.tsx
- shadcn
- postcss.config.mjs
- legal-page.tsx
- pune-areas.ts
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
- review-stats.ts
- indexnow.mjs
- ai.ts
- blog-post-page.tsx
- email-logo.ts
- review-generator.tsx
- chat-knowledge.ts
- structured-data.ts
- Google review replies and the review report
- lucide-react
- content-types.ts
- marketixstudio.com DNS records
- LogoLoop.tsx
- tools/page.tsx
- about/page.tsx
- devDependencies
- Hero image prompts (Marketix Studio)
- report-login.mjs
- react
- scripts
- nav.tsx
- framer-motion
- demand-map.tsx
- market-visuals.tsx
- industry-path.tsx
- ChromaGrid.tsx
- tailwind.config.ts
- seo-sync.mjs
- electric-monogram.tsx
- Blog page, categories and daily-post automation (plan, 2026-11-02)
- service-finder.tsx
- buy-button.tsx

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
- `Non-negotiable rules` --references--> `FillHeading()`  [INFERRED]
  docs/REDESIGN_PLAN.md → components/v2/fill-heading.tsx
- `Phase 1: Chrome and routing` --references--> `SiteFooter()`  [INFERRED]
  docs/REDESIGN_PLAN.md → components/v2/footer.tsx
- `Phase 1: Chrome and routing` --references--> `serviceHref()`  [INFERRED]
  docs/REDESIGN_PLAN.md → components/v2/primitives.tsx
- `SEO / AEO / GEO checklist (every indexable page)` --references--> `AnswerCard()`  [INFERRED]
  docs/REDESIGN_PLAN.md → components/v2/primitives.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **v2 pilot rebuild in new design system** — docs_project_context_v2_rebuild, design_map_diagram, design_quote_led, design_n5_floating_pill_nav, design_ft5_statement_footer [EXTRACTED 1.00]
- **Anti-AI-slop design decisions (Aurora, eyebrows, column footer removed)** — docs_project_context_aurora_removed, docs_project_context_eyebrows_removed, docs_project_context_statement_footer_decision, design_light_pool, design_section_labels_off, design_ft5_statement_footer [INFERRED 0.85]
- **Differentiation from sister brand Vistrow** — claude_not_like_vistrow_rule, design_positioning_guardrail, docs_project_context_keyword_territory_split, docs_project_context_unpublish_vistrow_blog, docs_project_context_rejected_vistrow_copy [INFERRED 0.85]

## Communities (82 total, 6 thin omitted)

### Community 0 - "ElectricLogo.tsx"
Cohesion: 0.09
Nodes (29): HeroThreads(), toHex(), blurGrid(), blurLine(), ElectricLogo(), ElectricLogoProps, Focus, hexToRgb() (+21 more)

### Community 1 - "app/not-found.tsx"
Cohesion: 0.21
Nodes (8): metadata, CardSpotlight(), SiteNav(), topics, waLink(), WhatsAppFloat(), onSubmit(), Phase 1: Chrome and routing

### Community 2 - "admin-auth.ts"
Cohesion: 0.18
Nodes (18): attempts, createFirstLogin(), signIn(), startSession(), LoginForm(), dynamic, metadata, Page() (+10 more)

### Community 3 - "graph"
Cohesion: 0.27
Nodes (34): Page(), Page(), Page(), Page(), Page(), Page(), Page(), Page() (+26 more)

### Community 4 - "draft-post.mjs"
Cohesion: 0.07
Nodes (29): allowedHrefs, allText(), blogPost, categories, categoriesSrc, category, clean(), client (+21 more)

### Community 5 - "review/route.ts"
Cohesion: 0.16
Nodes (23): applyHabits(), carModelOnly(), clean(), draftIssues(), hits, lastWords(), maxDuration, pickStyle() (+15 more)

### Community 6 - "locations.ts"
Cohesion: 0.15
Nodes (10): generateMetadata(), globalLocations, globalProcess, globalServices, indiaLocations, indiaProcess, indiaServices, locations (+2 more)

### Community 7 - "review-autoreply.ts"
Cohesion: 0.11
Nodes (32): esc(), GET(), page(), runtime, GET(), runtime, POST(), runtime (+24 more)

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
Cohesion: 0.14
Nodes (19): Chart(), chip(), dynamic, metadata, Page(), ReplyQueue(), Bar, buildReport() (+11 more)

### Community 12 - "accent-switcher.tsx"
Cohesion: 0.21
Nodes (12): choose(), Bounds, DragState, Side, ThemeToggle(), toggle(), ACCENT_KEY, accents (+4 more)

### Community 13 - "design.md (locked design system)"
Cohesion: 0.13
Nodes (17): design.md (locked design system), Atmospheric genre, CTA voice (dark pill + accent ring + arrow circle), Hallmark gate 22, Honest content rule (overrides every skill), Live-site elements not to carry over, No gradient text / accent on one word, Plus Jakarta Sans only typography (+9 more)

### Community 14 - "tools/[slug]/page.tsx"
Cohesion: 0.20
Nodes (7): Faq(), AdBudgetCalculator(), RoasCalculator(), slug(), SOURCE_PRESETS, UtmBuilder(), draft()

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
Cohesion: 0.13
Nodes (17): ContactForm(), Errors, isPhone(), nextSteps, services, Status, Field(), Input() (+9 more)

### Community 19 - "google.mjs"
Cohesion: 0.21
Nodes (16): appendRow(), call(), COLUMNS, GA4_PROPERTY, GSC_SITE, inspectUrl(), pageSearchStats(), pageViews() (+8 more)

### Community 20 - "hasAdminAccess"
Cohesion: 0.18
Nodes (15): dynamic, GET(), maxDuration, runtime, GET(), runtime, POST(), hasAdminAccess() (+7 more)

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
Cohesion: 0.13
Nodes (15): app_globals, jakarta, metadata, RootLayout(), viewport, aiCrawlers, disallow, GoogleAnalytics() (+7 more)

### Community 25 - "google-ads-ppc/page.tsx"
Cohesion: 0.08
Nodes (33): answer, goals, metadata, answer, audiences, hero, metadata, hero (+25 more)

### Community 26 - "products-catalog.ts"
Cohesion: 0.25
Nodes (5): runtime, DigitalProduct, productList, lib_content_types_feature, lib_content_types_step

### Community 27 - "(site)/page.tsx"
Cohesion: 0.11
Nodes (18): answer, averageRating, bestAt, coreServices, delay(), faqs, metadata, pillars (+10 more)

### Community 28 - "location-detail.tsx"
Cohesion: 0.12
Nodes (23): agreed, answer, faqs, metadata, principles, steps, include, metadata (+15 more)

### Community 29 - "Accent violet #C82AEF"
Cohesion: 0.33
Nodes (6): Card surface (radial gradient, 24px radius), Accent violet #C82AEF, Static violet light pool + grain, Neon ring (hover/focus only), Aurora hero removed (static light pool), Rejected: gold/yellow structural accent

### Community 30 - "vercel.json"
Cohesion: 0.33
Nodes (5): buildCommand, crons, framework, installCommand, $schema

### Community 31 - "primitives.tsx"
Cohesion: 0.13
Nodes (22): faqs, metadata, routes, whatsappText, groups, metadata, answer, metadata (+14 more)

### Community 33 - "reveal.tsx"
Cohesion: 0.15
Nodes (9): SummaryGroup, Feature, FeatureCards(), Outcome, Step, Steps(), Reveal(), RevealProps (+1 more)

### Community 36 - "legal-page.tsx"
Cohesion: 0.17
Nodes (10): metadata, metadata, metadata, metadata, metadata, formatDate(), LegalPage(), slugify() (+2 more)

### Community 37 - "pune-areas.ts"
Cohesion: 0.24
Nodes (6): dynamicParams, generateMetadata(), PuneArea, puneAreaBySlug, puneAreas, s

### Community 38 - "blog-index-page.tsx"
Cohesion: 0.08
Nodes (42): generateMetadata(), generateStaticParams(), Page(), revalidate, generateMetadata(), generateStaticParams(), Page(), revalidate (+34 more)

### Community 39 - "footer.tsx"
Cohesion: 0.15
Nodes (12): columns, group(), icons, SiteFooter(), NewsletterForm(), Status, footerNav, NavChild (+4 more)

### Community 40 - "chat-widget.tsx"
Cohesion: 0.13
Nodes (16): GrowthAuditForm(), ChatMessage, ChatWidget(), onSubmit(), send(), fallback, greeting, LinkAction (+8 more)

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
Cohesion: 0.13
Nodes (12): generateMetadata(), generateMetadata(), CUSTOM_PAGES, generateMetadata(), generateMetadata(), generateMetadata(), isTodo(), livePreview (+4 more)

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
Cohesion: 0.15
Nodes (10): Entry, legalSlugs, locationSlugs, serviceSlugs, caseStudies, caseStudyIndustries, caseStudyList, caseStudySlugs (+2 more)

### Community 50 - "review-stats.ts"
Cohesion: 0.17
Nodes (18): POST(), runtime, local, recentTexts(), rememberText(), Counts, FILE, FileData (+10 more)

### Community 52 - "ai.ts"
Cohesion: 0.28
Nodes (13): runtime, AiQuotaError, AiRateLimitError, AiRefusalError, aiStructured(), aiText(), anthropic(), anthropicCall() (+5 more)

### Community 53 - "blog-post-page.tsx"
Cohesion: 0.36
Nodes (6): ReadingProgress(), ShareRow(), BlogPostPage(), headingId(), renderInlineLinks(), articleSchema()

### Community 55 - "review-generator.tsx"
Cohesion: 0.11
Nodes (17): CarChoice, carLabel(), CarPicker(), copyNow(), ReviewGenerator(), copyReview(), generate(), Status (+9 more)

### Community 56 - "chat-knowledge.ts"
Cohesion: 0.16
Nodes (15): GET(), line(), revalidate, industriesOverview, industryList, industrySlugs, locationList, serviceList (+7 more)

### Community 57 - "structured-data.ts"
Cohesion: 0.20
Nodes (7): businessAddress, businessGeo, businessPhone, JsonLdValue, openingHoursSchema, serviceLocalities, softwareAppSchema()

### Community 58 - "Google review replies and the review report"
Cohesion: 0.29
Nodes (6): Google review replies and the review report, Repeat protection (drafts and replies), Rules the replies follow (lib/review-reply.ts), Setup, once, Signing in, What runs

### Community 59 - "lucide-react"
Cohesion: 0.22
Nodes (6): CtaBand(), CtaLink, ReplyHelper(), Breadcrumb(), Crumb, lucide-react

### Community 60 - "content-types.ts"
Cohesion: 0.12
Nodes (15): TODO: photo still to come - shown as an initials card until then., TODO: photo not found on the live site under the expected filename - send it…, TODO: photo still to come - shown as an initials card until then., teamBySlug, toolList, tools, toolSlugs, BlogSection (+7 more)

### Community 61 - "marketixstudio.com DNS records"
Cohesion: 0.50
Nodes (3): If the zone has to be recreated at MilesWeb, marketixstudio.com DNS records, When the new site moves to Vercel

### Community 62 - "LogoLoop.tsx"
Cohesion: 0.23
Nodes (11): ClientLogoLoop(), Logo, ANIMATION_CONFIG, cx(), LogoItem, LogoLoop, LogoLoopProps, toCssLength() (+3 more)

### Community 63 - "tools/page.tsx"
Cohesion: 0.33
Nodes (5): metadata, LinkCardGrid(), PageHero(), toolsOverview, OverviewCard

### Community 64 - "about/page.tsx"
Cohesion: 0.11
Nodes (25): answer, faqs, metadata, values, Page(), revalidate, checks, faqs (+17 more)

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
Cohesion: 0.14
Nodes (9): RevealRoot(), ExplorerItem, IndustryExplorer(), FILL_PATHS, LoaderPhase, LogoTraceLoaderProps, Magnet(), MagnetProps (+1 more)

### Community 69 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, preview, report-login, start

### Community 70 - "nav.tsx"
Cohesion: 0.18
Nodes (10): LOGO, LOGO_LIGHT, Wordmark(), aboutLinks, aboutMatch, industriesNav, PanelId, plainLinks (+2 more)

### Community 71 - "framer-motion"
Cohesion: 0.20
Nodes (8): Funnel(), Step, loops, queries, SearchJourney(), Stage, stages, framer-motion

### Community 72 - "demand-map.tsx"
Cohesion: 0.25
Nodes (8): DemandMap(), EASE, Method, methods, SourceCard(), sources, START_MS, useTypingLoop()

### Community 73 - "market-visuals.tsx"
Cohesion: 0.39
Nodes (7): EASE, fmt(), HoursOverlap(), MarketBoard(), overlap(), Span, wrap()

### Community 74 - "industry-path.tsx"
Cohesion: 0.38
Nodes (5): IndustryPath(), Path, paths, PathExplorer(), PathStep

### Community 75 - "ChromaGrid.tsx"
Cohesion: 0.33
Nodes (5): ChromaGrid(), ChromaGridProps, ChromaItem, SetterFn, gsap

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

### Community 82 - "buy-button.tsx"
Cohesion: 0.40
Nodes (3): BuyButton(), Props, Window

## Knowledge Gaps
- **438 isolated node(s):** `npx`, `metadata`, `answer`, `values`, `faqs` (+433 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 541 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `app/not-found.tsx`, `admin-auth.ts`, `graph`, `locations.ts`, `review-autoreply.ts`, `package.json`, `review-report.ts`, `tools/[slug]/page.tsx`, `emails.ts`, `google-ads-ppc/page.tsx`, `(site)/page.tsx`, `location-detail.tsx`, `primitives.tsx`, `legal-page.tsx`, `pune-areas.ts`, `blog-index-page.tsx`, `footer.tsx`, `chat-widget.tsx`, `buildMetadata`, `sitemap.ts`, `blog-post-page.tsx`, `review-generator.tsx`, `lucide-react`, `content-types.ts`, `LogoLoop.tsx`, `tools/page.tsx`, `about/page.tsx`, `react`, `nav.tsx`, `framer-motion`, `demand-map.tsx`, `market-visuals.tsx`, `electric-monogram.tsx`, `service-finder.tsx`, `buy-button.tsx`?**
  _High betweenness centrality (0.236) - this node is a cross-community bridge._
- **Why does `Multi-tenant review tool /r/[client]` connect `README.md` to `review-autoreply.ts`, `Macrostructure family`, `PROJECT_CONTEXT.md`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `lucide-react` to `app/not-found.tsx`, `admin-auth.ts`, `graph`, `locations.ts`, `package.json`, `review-report.ts`, `accent-switcher.tsx`, `tools/[slug]/page.tsx`, `growth-audit-form.tsx`, `google-ads-ppc/page.tsx`, `products-catalog.ts`, `(site)/page.tsx`, `location-detail.tsx`, `primitives.tsx`, `reveal.tsx`, `blog-index-page.tsx`, `footer.tsx`, `chat-widget.tsx`, `buildMetadata`, `blog-post-page.tsx`, `review-generator.tsx`, `chat-knowledge.ts`, `content-types.ts`, `tools/page.tsx`, `about/page.tsx`, `react`, `nav.tsx`, `framer-motion`, `demand-map.tsx`, `industry-path.tsx`, `electric-monogram.tsx`, `service-finder.tsx`, `buy-button.tsx`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **What connects `npx`, `metadata`, `answer` to the rest of the system?**
  _438 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ElectricLogo.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08669354838709678 - nodes in this community are weakly interconnected._
- **Should `draft-post.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.0677361853832442 - nodes in this community are weakly interconnected._
- **Should `review-autoreply.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11336032388663968 - nodes in this community are weakly interconnected._
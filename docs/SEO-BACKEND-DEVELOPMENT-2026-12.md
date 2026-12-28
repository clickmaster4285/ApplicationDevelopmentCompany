# Backend Development page: URL migration (Dec 2026)

- **Old URL:** `https://clickmastersapplicationdevelopment.com/services/backend-development`
- **New URL:** `https://clickmastersapplicationdevelopment.com/web-development/backend-development`
- **Parent:** `/web-development`, unchanged. This is the third child of the Web Development pillar, after web application development and frontend development.

## A. Starting point (28 Dec 2026)

**Live behavior:**
- The old URL returned 200, was self-canonical and was rendered by the generic `app/services/[slug]` template.
- The trailing-slash form returned 308 to the URL without the slash.
- The new URL returned 404. No route conflicted with it.
- www fails TLS (known issue).

**The old content** was the same generated draft as the old frontend page. Its production note said "enrich with 1+ real case study … Replace all [PLACEHOLDER] items". It contained:
- placeholders: "[Trust bar: proof points]", an empty "Recent Work" case-study block, a "[PLACEHOLDER range]" price and "[Form] [Calendar embed]";
- unverified claims: "fixed-milestone pricing", "senior engineers" and first milestones "in 4–8 weeks";
- the shared hero template's own claims: "4.9/5 Rating", "24/7 Support" and "98% Retention".

## B. Search intent and keywords

"backend development services/company" returns agency service pages (Toptal, BairesDev, ScienceSoft, MindInventory), so the intent is commercial.

| Role | Keywords |
| --- | --- |
| Primary | "backend development services" (the same pattern as the frontend page) |
| Secondary | backend development company, custom backend development, server-side development, Node.js / Python backend development |
| Long-tail (FAQs and sections) | frontend vs backend; how APIs and databases work together; background jobs; securing a backend; rebuild vs improve; choosing a stack; performance and scaling |

No search volumes or difficulty figures were available, and none are claimed. The old entry's "50.0 avg monthly (Keyword Planner import)" was dropped as unverifiable.

**Positioning:**
- The scope table sends each other need to its own page:
  - API products and system-to-system integration go to `/services/api-development/`;
  - interfaces go to frontend;
  - the whole product goes to web application;
  - one team across both layers goes to full-stack;
  - complete business systems go to custom software.
- The API Development page keeps "API development and integration". This page treats APIs as one part of the server side.

## C. Content: kept, corrected, added

**Kept:**
- the "the backend is where correctness lives … boring in the best way" positioning and the honest-scoping line;
- the three service lines: API platforms with idempotency and audit discipline, multi-tenant SaaS server sides, and high-volume integration and queue architectures;
- the delivery approach and the build-vs-buy routing;
- all five FAQs: cost, timeline, existing systems and team, code ownership, and after launch;
- the staff-augmentation and dedicated-team links.

**Corrected:**
- Placeholders removed.
- "Fixed-milestone pricing" became "written quote with milestones".
- "Senior engineers" and "4–8 weeks" removed.
- There are no uptime, scalability or security guarantees. The page says explicitly that no system can be guaranteed secure, and that scaling is measured and load-tested rather than promised.

**Added** (consistent with the parent pillar's backend description):

*Service cards:* database design and data processing; authentication and access control; stabilizing existing backends.

*Engineering practices:*
- architecture, starting from a modular monolith;
- business logic in one place;
- API design with OpenAPI;
- data modelling and migrations;
- background jobs;
- caching and real-time features;
- resilience;
- observability;
- testing;
- deployment.

*Other sections:*
- backend and API security, citing the OWASP API Security Top 10 (2023 edition) and ASVS;
- performance and scaling;
- an 8-factor table for choosing a stack;
- the technologies the site has its own pages for: Node.js, TypeScript, NestJS, Python, Django, FastAPI, Go, .NET, Java, PostgreSQL, MySQL, MongoDB, Redis, Docker, AWS, Azure and Google Cloud;
- improving vs replacing an existing backend;
- cost drivers instead of prices;
- five new long-tail FAQs.

Fastify has no technology page, so it is not listed.

**Project evidence:** two published case studies, with figures copied exactly from `content/case-studies.ts`.
- E-commerce operations: Shopify, Amazon SP-API, Stripe and ShipStation integrations; oversells cut from 15% to 0.2%; reconciliation from 4 hours a day to real time.
- Fleet management: one backend for the driver app, dispatch console and customer portal; driver settlement cut from 14 days to 3 days.

**External references** (all return 200): OpenAPI Specification, PostgreSQL indexes documentation, OWASP API Security Top 10 2023, and OWASP ASVS. Most technical depth links to the site's own guides instead, such as idempotency, queues, webhooks, zero-downtime migrations, rate limiting, real-time and logging.

## D. Implementation

| Area | Change |
| --- | --- |
| Route | `app/web-development/backend-development/page.tsx` |
| Page | `components/services/BackendDevelopmentPage.tsx` |
| Redirect | `next.config.ts`: the www-host rule first, then the apex rule; both 301 |
| Data | `content/services.ts` entry now uses the new URL and its content is a pointer. It drives `sitemap_services.xml` and the related cards. |
| Navigation | `lib/pillars.ts` (pillar list and chooser, which also feed the mega menu); `components/pillars/WebDevelopmentPillar.tsx` |
| Internal links | `content/` (compare, resources, services, technologies), `AppServices`, `BusinessSolutionsPillar`, and the frontend and web application pages |
| Broken links repaired | Three malformed markdown links to this page in `content/technologies.ts` (Java, API and Python pages). They now render as links. |
| Other | `lib/content-dates.json` key renamed and dated 2026-12-28; `public/llms.txt` entry added |

**Page metadata:**
- Title: "Backend Development Services | ClickMasters".
- Description (155 characters): "Backend development services for US businesses: APIs, databases, authentication, background jobs and integrations, built to be reliable and easy to extend."
- H1: "Backend Development Services for Reliable APIs, Data and Business Logic".

**Schema:** one graph containing WebSite, WebPage, Service (offer catalog of 6 services; related to Web Development, Frontend and API Development) and BreadcrumbList. There is no FAQPage or rating markup.

**Breadcrumb:** Home › Web Development › Backend Development, the same in the visible trail and in the JSON-LD.

**Remaining references to the old URL:** only the redirect rules and code comments. Two unserved stray files also still contain it (see F).

## E. Verification (local production build, `next start -p 3105`)

| Test | Result |
| --- | --- |
| Old URL | 301 to the new URL in one hop; following it ends at 200 |
| Query string | Preserved through the 301 |
| www Host header | One 301 straight to the https apex new URL |
| Old URL with a trailing slash | 308, then 301: two hops |
| New URL | 200; the trailing-slash form 308s to the canonical URL |
| Canonical and og:url | Both the new URL |
| Robots | `index, follow`; no X-Robots-Tag header |
| H1 | One |
| Internal links on the page | All 204 return 200 |
| Old URL in rendered pages | None on the key pages or across the sitemap crawl |
| Sitemap | New URL once; old URL absent |
| Headless Chrome, 1440 px and 390 px | No JS or hydration errors, no failed requests, no overflow. Only the sitewide `whyUs` preload warnings appear. |
| Type check, lint, build | Clean |
| CMS | No records for either slug |

## F. Independent audit and remaining items

The independent audit found no blockers. Fixes applied:
- the fleet case-study figure now reads "14 days to 3 days", matching the source (also corrected on the web application page);
- the OWASP links point at the final 2023 edition URL instead of a redirect;
- absolute wording softened, for example "designed so a retried request does not charge twice" and "zero-downtime migrations where the change allows it";
- API Development added to the Service schema's related services.

Remaining:
1. **Trailing-slash variants take two hops.** Fix with an nginx rule: `location = /services/backend-development/ { return 301 https://clickmastersapplicationdevelopment.com/web-development/backend-development$is_args$args; }`
2. **Not deployed.** Check the live URLs with curl after deploying.
3. **Lead tracking.** The form now reports `form_id=backend_development_scoping` instead of `contact_compact`.
4. **FAQ rich results.** The FAQPage markup was removed under the site's no-FAQ-schema rule.
5. **Monitoring.** After deploying, watch both URLs in Search Console for 8–12 weeks. Rankings are not known to be preserved.
6. **Out of scope:**
   - `content/services.ts.bak` (tracked) and the untracked `p.html` in the repo root still contain old URLs. Neither is served; delete them if no longer needed.
   - The `/technologies/python` content still includes a "[Trust bar]" placeholder.
   - `llms.txt` still lists other moved pages at their old `/services/` URLs.

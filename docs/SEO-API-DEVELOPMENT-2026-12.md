# API Development: migration and SEO report (28 December 2026)

## Outcome

| Item | Result |
|---|---|
| Old URL | `/services/api-development` |
| New URL | `/web-development/api-development`, returns 200 |
| Redirect | 301 in one hop, query string kept; the `www` rule goes straight to the final URL. The old address *with a trailing slash* takes two hops (the framework removes the slash first with a 308) |
| Canonical and sitemap | Self-canonical; listed once in `sitemap_services.xml`; old URL in no sitemap |
| Internal links | 647 references in 44 files updated; no built page links to the old URL |

## Scores

One independent reviewer scored both pages. The new score was given **before** the corrections listed below; the page was not scored again.

| Category | Old | New |
|---|---|---|
| Technical /20 | 13 | 17 |
| On-page /20 | 11 | 18 |
| Content /25 | 15 | 20 |
| Intent and keywords /15 | 10 | 13 |
| Links and relevance /10 | 7 | 8 |
| UX, accessibility, conversion /10 | 6 | 8 |
| **Total** | **62** | **84** |

The reviewer gave no marks for page speed because the new measurements were not ready.

## Keywords

- **Primary:** API development services.
- **Supporting:** API development company, custom API development, REST API development, GraphQL API development, API integration services, API modernization.
- **Researched:** search results for the service term are vendor service pages, so intent is commercial. ScienceSoft and Innowise pages were read; they cover consulting, design, integration by system type, process, technology and support. Innowise's FAQs cover legacy systems, timing, security and cost.
- **Not available:** search volumes, difficulty and rankings. Keyword choice is an editorial judgement.

## Split with nearby pages

| Page | Owns |
|---|---|
| API Development | The API or connection is the deliverable: design, integration, documentation, versions |
| Backend Development | Business logic, data, jobs and servers; sends API-only work here |
| `/technologies/rest-api`, `/technologies/graphql` | The technology. Their titles still say "Development Services", which overlaps |
| `/compare/graphql-vs-rest`, enterprise integration blog | Informational searches |

## Content

- **Kept and rewritten:** custom APIs, integrations, integration layers, two-way sync rules, systems with no API, webhooks, APIs for AI agents, reliability standards, no-code advice, reconciliation.
- **New:** development vs integration, eight service cards, design decisions, example request and error, REST and GraphQL guidance, integration table with common pitfalls, security and scale table, use cases, nine-stage process, technology by role, project evidence, quote factors, 12 FAQs, two inquiry forms.
- **Removed:** "1 week", "3–6 weeks", "2–4 months", "fixed quotes", SLA and runbook promises, empty case-study placeholder.
- **Corrected after the audit:** how idempotency keys work, five absolute security or reliability promises, wording on documentation and versioning, US date and spelling; added API gateways, SOAP and regulated data.

## Metadata and structured data

Title "API Development Services & Integration | ClickMasters", new description, H1, canonical, Open Graph and Twitter tags. JSON-LD: WebSite, WebPage, Service with eight offers, BreadcrumbList. No ratings, reviews or FAQ markup.

## Lighthouse (12.8.2, mobile, local, three runs)

| Page | Performance | Accessibility | Best practices | SEO | Median LCP | Median TBT | CLS |
|---|---|---|---|---|---|---|---|
| Old | 45, 56, 55 | 96 | 100 | 100 | 4.2 s | 3,305 ms | 0 |
| New | 68, 72, 72 | 100 | 100 | 100 | 3.7 s | 696 ms | 0 |

Mobile runs on this machine vary by up to 25 points, so treat the speed difference as an indication. The new page was measured before the final text corrections.

## Checks run

- Production build and TypeScript pass; lint has 0 errors and 68 existing warnings. The project has no automated test suite command that covers these pages.
- 54 internal links on the page load; JSON-LD parses; no duplicate IDs or skipped heading levels.
- 1440, 768 and 390 px: no sideways scrolling, no console errors, buttons reach the form, FAQs open, empty forms are blocked.
- Not tested: a real form submission, Google's rich results test, anything on the live site.

## Standards consulted

- https://api-security.owasp.org/editions/2023/en/0x11-t10/
- https://spec.openapis.org/oas/latest.html
- https://graphql.org/learn/performance/
- https://www.rfc-editor.org/rfc/rfc9457.html
- https://www.rfc-editor.org/rfc/rfc9110.html

## Still open

1. `/technologies/rest-api` and `/technologies/graphql` overlap in title and still show unverified claims ("senior engineers", "in 1–2 weeks") and placeholders.
2. Case studies on the page show features, not results; the published result figures need the owner's confirmation first.
3. `/web-development/enterprise-web-development`, named in the brief, does not exist. The enterprise page is still `/services/enterprise-application-development`.
4. Mobile LCP is above Google's 2.5 s threshold in the lab.
5. The production `www` certificate problem stops `www` visitors before any redirect.

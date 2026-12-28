# Custom Web Development: migration and SEO report (28 December 2026)

## Outcome

| Item | Result |
|---|---|
| Old URL | `/services/web-development` |
| New URL | `/web-development/custom-web-development` (changed from `/web-development` at the owner's request during the work) |
| Redirect | 301 in one hop, query string kept, `www` rule goes straight to the apex URL. The old address *with a trailing slash* takes two hops: the framework removes the slash first (308) |
| Parent | `/web-development` stays as the overview of every web service |
| Canonical / sitemap | Self-canonical. New URL is in `sitemap_services.xml` once; the parent is in `sitemap_pages.xml` once; the old URL is in neither |

## Scores

Scored by one independent reviewer with the same model for all pages. The "after" scores were given **before** the final round of fixes below; the pages were not scored again.

| Category | Old service page | New custom page | Overview before | Overview after |
|---|---|---|---|---|
| Technical /20 | 13 | 16 | 14 | 16 |
| On-page /20 | 11 | 18 | 14 | 17 |
| Content /25 | 13 | 21 | 18 | 19 |
| Intent and keywords /15 | 8 | 12 | 9 | 13 |
| Links and structure /10 | 6 | 9 | 8 | 9 |
| UX, accessibility, conversion /10 | 6 | 8 | 7 | 8 |
| **Total** | **57** | **84** | **70** | **80** |

## Keyword split

Editorial choice based on competitor pages and page purpose. No search-volume data was available.

- Custom page: custom web development services, custom web development company, custom website development, business website development, website redesign.
- Overview: web development services, web development company.
- Web application, frontend, backend, full-stack and e-commerce pages keep their own terms.

## Content

- **Kept from the old page:** website or web application routing, marketing sites, landing page systems, CMS choice, rebuilds that protect search visibility, engineering standards, working with outside designers, hosting in the client's accounts.
- **New on the custom page:** template / WordPress / custom comparison, ten-service finder, ten solution types, eight industries, technology by role, nine-stage process, performance, security, SEO, project evidence, two enquiry forms, eleven FAQs.
- **Removed:** "4–8 weeks" and "8–14 weeks", "fixed quotes", "senior developers", "priced within 24 hours", empty case-study placeholder, broken Markdown. The same "4–8 weeks" wording was removed from one technology page that linked here.
- **Overview:** new title, description, H1 and hero buttons, two more solution types, an integration stage, company figures, and softer wording for promises we could not support ("tested with real users", "rankings are preserved", "progress every week", reply from "a senior web engineer", timelines in weeks and months).

## Structured data

Custom page: WebSite, WebPage, Service with six offers, BreadcrumbList, plus the site Organization. No FAQ or rating markup. On the overview, the service catalogue now lists all ten services; pages moved under `/web-development/` and `/software-development/` had been left out. This fix is in the shared pillar layout, so it applies to every pillar page.

## Lighthouse (12.8.2, mobile, local, median of three)

| Page | Performance runs | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Overview before | 47, 54, 53 | 96 | 100 | 100 | 5.3 s | 2,466 ms | 0 |
| Overview after | 49, 62, 55 | 100 | 100 | 100 | 6.4 s | 974 ms | 0 |
| Custom page | 51, 54, 62 | 100 | 100 | 100 | 5.9 s | 1,697 ms | 0 |

Performance varies between identical runs, so no speed gain is claimed. The old service page was not measured. These runs were made before the last copy edits.

## Checks run

- TypeScript and production build pass; lint has 0 errors and 68 existing warnings.
- 101 internal links on the two pages load. No built page links to the old URL.
- All eight related service pages link back to the overview; the five pages under `/web-development/` also link to the new page.
- Both pages at 1440, 768 and 390 px: no sideways scrolling, no console errors, buttons jump to the forms, FAQs open, empty forms are blocked.
- Not tested: a real form submission (it would create a real lead), and anything on the live site.

## Sources used

- https://web.dev/articles/vitals
- https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/appearance/page-experience
- https://top10.owasp.org/2025

## Still open

1. Mobile speed: main content takes about 6 s in the simulated test, mostly shared site JavaScript.
2. No published case study of a marketing website. This is the main gap in proof.
3. The `www` security certificate problem in production stops `www` visitors before any redirect.
4. The overview still outputs FAQ markup from the shared layout. It is harmless, but the service pages do not use it.
5. After release: submit the sitemap in Search Console, inspect both URLs and keep the redirect for at least a year.

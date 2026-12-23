# Software Development services: cross-page SEO audit (2026-12-23)

Scope: the 7 service pages migrated to `/software-development/*` in this series (custom, enterprise, SaaS, MVP, desktop, architecture consulting, maintenance and support). Each page already had its own report (`docs/SEO-*-2026-12.md`). This audit looks at them as a cluster: keyword coverage, internal linking between siblings, and shared structured data.

## 1. Findings before changes

| Area | Finding |
|---|---|
| Sibling linking | 8 of the 42 possible page-to-sibling links did not exist (for example Maintenance linked to none of Enterprise, SaaS, MVP or Desktop; Desktop linked to neither SaaS, MVP nor Architecture). |
| Inbound links | Enterprise and Desktop had the fewest inbound files (8 each). The Electron technology page did not link to Desktop at all. |
| Keywords | Body count 0 for "custom SaaS development", "cross-platform desktop application development", "software architecture review", "application support services" and "legacy application support". Desktop and Enterprise service-intent terms were missing from the intro. "minimum viable product" was missing from the MVP intro. The Maintenance primary keyword was in no H2. |
| Structured data | Every page's WebPage referenced `WEBSITE_ID` (`isPartOf`), but no page graph contained the WebSite node it pointed to. |
| Accessibility | Scrollable tables had no keyboard focus or accessible name. |
| Claims | The Custom meta description said "Fixed quote", which is not verified. The verified wording is "free written quote". |

## 2. Changes

**Shared (all 7 pages)**
- `components/services/ServicePageParts.tsx`: new `SoftwareDevelopmentSiblings` block ("More software development services") in each page's Related section. It links the other six siblings with descriptive anchors. The scrollable `Table` wrapper now has `tabIndex={0}`, `role="region"` and `aria-label`.
- `lib/structured-data.ts`: new `websiteJsonLd()`, reused by the homepage, and added to each service page's `@graph`, so `isPartOf` now resolves within the page.

**Keyword placement** (one natural use each, no repetition)
- Enterprise intro: "enterprise software development services".
- SaaS intro: "custom SaaS development".
- MVP intro: "minimum viable product".
- Desktop intro: "desktop application development services". The approach H2 is now "Native vs cross-platform desktop application development".
- Architecture intro: "software architecture review". The assessment H2 is now "How a software architecture review and assessment works".
- Maintenance:
  - The services H2 is now "What our software maintenance and support services cover", and the cost H2 is now "What software maintenance services cost".
  - "application support services" is in the definition.
  - "legacy application support" is in the takeover lead.

**Contextual sibling links in body copy**
- Enterprise → Desktop (legacy modernization card).
- MVP → Architecture (architecture section).
- Desktop → Architecture (architecture section).
- Architecture → MVP (new-software section).
- Maintenance → Desktop (compatibility), and → MVP, SaaS and Enterprise (improvements boundary).

**Inbound links**
- `content/technologies.ts` (Electron) → Desktop.
- `content/services.ts` (application re-engineering) → Desktop.
- `content/services.ts` (enterprise UX) → Enterprise.

**Claims**
- The Custom description now reads "...secure engineering and integrations. Free written quote; you own the code." (154 chars).

## 3. Results (local production build)

Sibling links inside `<main>` (row = page, column = target):

| | Custom | Enterprise | SaaS | MVP | Desktop | Architecture | Maintenance |
|---|---|---|---|---|---|---|---|
| Custom | - | 2 | 2 | 2 | 2 | 2 | 3 |
| Enterprise | 4 | - | 2 | 1 | 2 | 2 | 2 |
| SaaS | 3 | 2 | - | 4 | 1 | 2 | 2 |
| MVP | 3 | 2 | 3 | - | 1 | 2 | 2 |
| Desktop | 2 | 2 | 1 | 1 | - | 2 | 3 |
| Architecture | 3 | 2 | 2 | 2 | 1 | - | 2 |
| Maintenance | 3 | 2 | 2 | 2 | 2 | 3 | - |

No zero cells remain (there were 8 before). Every target keyword from the per-page strategies now appears in the body of its page.

Checks passed on all 7 pages:
- tsc, eslint and `next build` are clean.
- New URL returns 200. Old URL returns a single 301, with the query string kept. A www request returns a 301 to the https apex.
- Canonical is correct and the description is 153–160 chars.
- JSON-LD parses (Organization, WebSite, WebPage, Service, BreadcrumbList).
- Sitemap lists the new URL and not the old one.
- All internal links return 200 with no redirect (32–126 per page).
- 0 heading-level skips.
- Related section at 320–1440 px: no horizontal overflow.

## 4. Open items (owner decision)

1. **Price ranges** are still shown on Custom (cost table), Enterprise and SaaS. These pages were built before the "no pricing, CTA only" decision made on the MVP page. `/cost/mvp-development-cost/` also shows prices.
2. **"Fixed quote" / "fixed-fee discovery"** wording remains in the Custom page body. These are not verified; the verified offer is a free written quote with milestones and expected timeline.
3. **www TLS**: the production certificate does not cover `www`, so the www → apex redirect cannot complete over HTTPS until the certificate is reissued. This is site-wide.
4. Old URLs with a trailing slash take 2 hops (Next's 308 slash-strip, then the 301). A single hop needs a rule at the nginx level.

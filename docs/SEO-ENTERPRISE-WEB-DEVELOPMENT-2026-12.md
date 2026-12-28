# Enterprise web development page: migration notes (December 2026)

## Address
- New page: `/web-development/enterprise-web-development`
- Old page: `/services/enterprise-application-development`, 301 in one hop, query string kept. The old address with a trailing slash takes two hops (308, then 301).
- `next.config.ts` holds two rules: one for the `www` host, one relative.

## What the page is for
Portals, intranets, workflow platforms and dashboards that people use in a browser across several departments.
- ERP, systems of record and company-wide data migration belong to `/software-development/enterprise-software-development`.
- Applications with one owner and one main user group belong to `/web-development/web-application-development`.

## Claims
- Company facts come from `lib/company.ts`. Case-study facts come from `content/case-studies.ts`.
- Result figures are left out because the owner has not confirmed them.
- No prices, certifications, guarantees or durations. The call to action is a free written quote.
- No FAQPage or rating schema.

## Checked on a local production build, 28 December 2026
- Redirects, title, description, canonical, sitemap, structured data and 42 internal links: pass.
- 1440, 768 and 390 px: no sideways scroll, no console errors, section links and FAQ work. The form was tested empty only; no lead was sent.
- Lighthouse mobile, median of 3 runs: performance 70, accessibility 100, best practices 100, SEO 100, LCP 3.3 s, TBT 1.0 s, CLS 0.

## Still open
- Phone LCP is above the 2.5 s target.
- `content-visibility: auto` on the shared `Section` was tried and removed: desktop section links landed in the wrong place.
- The owner needs to confirm certification status and case-study figures.

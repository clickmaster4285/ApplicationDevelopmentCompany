# Frontend Development page: URL migration (Dec 2026)

- Old URL: `https://clickmastersapplicationdevelopment.com/services/frontend-development`
- New URL: `https://clickmastersapplicationdevelopment.com/web-development/frontend-development`
- Parent: `/web-development` (unchanged). Second child after `/web-development/web-application-development`.

## A. Starting point (28 Dec 2026)

| Check | Result |
| --- | --- |
| Old URL (live) | 200 and self-canonical. Rendered by the generic `app/services/[slug]` template. |
| Old URL with a trailing slash (live) | 308 to the URL without the slash. |
| New URL (live) | 404. No conflicting route existed. |
| www (live) | TLS fails; this is the known certificate issue. |
| Live schema | Service, BreadcrumbList and FAQPage. |

The old content was a generated draft. Its production note read "enrich with 1+ real case study, verified proof points … before indexing. Replace all [PLACEHOLDER] items." It contained:

- **Placeholders in the source:**
  - "[Trust bar: proof points]"
  - a "Recent Work" block saying "1–2 verifiable case studies … Required before indexing"
  - "[PLACEHOLDER range]" pricing
  - "[Form] [Calendar embed]"
- **Unverified claims in the body:** "fixed-milestone pricing", "senior engineers", and first milestones "in 4–8 weeks".
- **Unverified claims from the shared hero template:** "4.9/5 Rating", "24/7 Support", "98% Retention", "Enterprise Security" and a "Service Tier 2" badge.

## B. Search intent and keywords

- "frontend development" returns definitions and tutorials (Wikipedia, freeCodeCamp, Built In), so the intent is informational.
- "frontend development services/company" returns agency service pages (Toptal, Netguru, ScienceSoft-style pages), so the intent is commercial.

Keywords chosen for this page:
- **Primary:** "frontend development services".
- **Secondary:** frontend development company, React and Next.js frontend development, frontend performance optimization, frontend modernization.
- **Long-tail:** answered in the FAQs and body sections, such as React vs Next.js, rebuild vs improve, how the frontend talks to the backend, and Core Web Vitals.

No search volumes were available, and none are claimed.

Positioning against the related pages:
- The scope table sends complete applications to the web application page.
- Server work goes to backend, one team for both sides goes to full-stack, design goes to UI/UX, and marketing sites go to custom website development.
- The title and H1 avoid "React" as the lead term, so `/technologies/react/` keeps the framework intent.

## C. Content: kept, corrected, added

**Kept from the old page:**
- the "where users judge you" positioning
- "honest scoping that tells you when a simpler path serves you better"
- the three service lines: React/Next.js application frontends, design-system implementation, and Core Web Vitals rescue
- the delivery approach: discovery, milestones you approve before build, demos of working software, testing, documentation, and the support path after launch
- the "right investment, and when it isn't" section with the build-vs-buy link
- all five FAQs: cost, timeline, existing systems and team, code ownership, after launch
- the staff augmentation and dedicated team links

**Corrected:**
- Placeholders removed.
- "Fixed-milestone pricing" and "fixed quote" now read "written quote with milestones".
- "Senior engineers" removed.
- "4–8 weeks" removed; the timeline is set in the quote.
- The template's rating, retention and 24/7 claims are no longer on the page.

**Added**, aligned with the parent pillar's own description and the planned scope:
- **Positioning table** against neighbouring services.
- **Service cards:** modernization, data-heavy screens and accessibility remediation, alongside the three original service lines.
- **Engineering practices:**
  - architecture
  - TypeScript
  - state and API integration
  - rendering strategy
  - responsive and cross-browser support
  - frontend security
  - testing
  - documentation
- **Core Web Vitals table.** Thresholds are from web.dev: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, at the 75th percentile. The page says plainly that React and Next.js do not guarantee performance or SEO.
- **Accessibility section** stating WCAG 2.2 AA *alignment*, not conformance.
- **Modernization section:** improve in place, migrate screen by screen, or rebuild with the backend.
- **Cost drivers** in place of prices.

No case study is used. None of the three published case studies documents frontend-specific outcomes.

External references, all checked as 200:
- react.dev
- nextjs.org/docs
- typescriptlang.org/docs
- MDN CSP
- web.dev/articles/vitals
- W3C WAI WCAG
- Google Search Central JavaScript SEO basics

External links open in a new tab, with `rel="noopener noreferrer"` and screen-reader text saying so.

## D. Implementation

| Area | Change |
| --- | --- |
| Route | `app/web-development/frontend-development/page.tsx` |
| Page | `components/services/FrontendDevelopmentPage.tsx` |
| Redirect | `next.config.ts`: www-host rule, then apex rule, both 301 |
| Data | `content/services.ts` entry now has the new URL and a pointer as its content. It drives `sitemap_services.xml` and the related cards. |
| Navigation | `lib/pillars.ts` pillar services list and chooser, which generate the mega menu and parent cards; `components/pillars/WebDevelopmentPillar.tsx` |
| Internal links | content (compare, resources, services, technologies), `AppServices`, `BusinessSolutionsPillar`, the web application page |
| Other | `lib/content-dates.json` key renamed and dated 2026-12-28; `public/llms.txt` entry added |

**Title:** "Frontend Development Services | ClickMasters".

**Description:** "Frontend development services for US businesses: React and Next.js interfaces, design systems, accessibility and Core Web Vitals work. You own the code." (152 characters)

**H1:** "Frontend Development Services for Fast, Accessible Business Interfaces".

**Schema:** one graph of WebSite, WebPage, Service and BreadcrumbList on the new URL, with Organization referenced by `@id`. There is no FAQPage or rating markup.

**Breadcrumb:** Home › Web Development › Frontend Development. The visible trail matches the JSON-LD.

**Remaining old-URL references, all intentional:** the redirect rules and code comments.

## E. Verification (local production build, `next start -p 3105`)

| Test | Result |
| --- | --- |
| Old URL | 301 to the new URL, one hop. Following it ends at 200. |
| Old URL with a query string | 301, query string preserved |
| Old URL with `Host: www…` | 301 straight to the https apex new URL |
| Old URL with a trailing slash | 308 then 301: two hops (see F) |
| New URL | 200. The slash variant returns 308 to the canonical form. |
| Canonical and og:url | The new URL |
| Robots | `index, follow` |
| H1 | One |
| Internal links on the page | 186, all 200 |
| Old URL in rendered pages | None, across all 466 sitemap URLs (audit crawl) |
| Sitemap | New URL once; old URL in no sitemap |
| Headless Chrome, 1440 px and 390 px | No JS or hydration errors, no failed requests, no overflow. The only warnings are the sitewide `whyUs*.webp` preload warnings, which predate this change. |
| Type check, lint, build | Clean |
| CMS | No records for either slug |

## F. Independent audit and remaining items

The independent audit found no blockers. These fixes were applied:

- The Google JavaScript-rendering sentence overstated the source. It now matches the guidance.
- The title was shortened from 62 to 44 characters, to avoid truncation and overlap with `/technologies/react/`.
- External links now have screen-reader text saying they open in a new tab.
- `llms.txt` now has an entry for this page.

Remaining items:

1. **Trailing-slash old URL takes two hops.** Next strips the slash before redirects run, so this needs an nginx rule:
   `location = /services/frontend-development/ { return 301 https://clickmastersapplicationdevelopment.com/web-development/frontend-development$is_args$args; }`
2. **Not deployed.** The live old URL still returns 200 and the new one 404. Re-check both with curl after deploying.
3. **Cost guides are not linked.** They still show unverified figures.
4. **Lead tracking.** The form now reports `form_id=frontend_development_scoping`, where it used to report `contact_compact`.
5. **FAQ rich results.** The FAQPage schema was removed, which is site policy.
6. **Monitoring.** After deploying, watch both URLs in Search Console for 8–12 weeks; rankings are not known to be preserved.
7. **Out of scope.**
   - `public/llms.txt` still lists SaaS and the other moved pages at their old `/services/` URLs.
   - The shared `/services/[slug]` hero template shows "4.9/5", "24/7" and "98% Retention" on every page not yet migrated.

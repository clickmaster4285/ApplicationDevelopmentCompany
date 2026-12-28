# Web Application Development page: URL migration (Dec 2026)

- Old URL: `https://clickmastersapplicationdevelopment.com/services/web-application-development`
- New URL: `https://clickmastersapplicationdevelopment.com/web-development/web-application-development`
- Parent: `/web-development` (Web Development pillar, unchanged)

This is the first supporting page moved under `/web-development/`. It follows the same pattern as the `/software-development/*` moves.

## A. Starting point (28 Dec 2026)

| Check | Result |
| --- | --- |
| Old URL (live) | 200. Self-canonical. Rendered by the generic `app/services/[slug]` template from `content/services.ts`. |
| Old URL with a trailing slash (live) | 308 to the URL without the slash. |
| New URL (live) | 404. There was no conflicting route; `app/web-development/` only had `page.tsx`. |
| www (live) | TLS fails before any redirect. This is the known certificate issue (docs/DEPLOYMENT.md). |
| Live schema | Organization, Service, BreadcrumbList and FAQPage. |

The live page showed template placeholders to visitors: "[Trust bar]", "[Certification links.]" and an unfilled case-study block ("3 real case studies before publish").

It also made claims that break the site's claims rules:
- price ranges ($25K–$500K+, hosting $100–$1,500/month)
- "fixed quotes in 24 hours"
- "SLA support" and "SLA-backed"
- "HIPAA, SOC 2, and PCI-scoped builds delivered"
- build durations

The generic renderer also turns section headings into h3. That is why the page has its own component, like the other pages in this series.

## B. Search intent

- "Web application development services/company" returns agency service pages, so the intent is commercial.
- "What is web application development" returns definitions, so the intent is informational.

The page keeps its commercial primary keyword, "web application development company", and adds a short definition section. No search volumes were available, and none are claimed.

The positioning table on the page sends other needs to their own pages:
- informational websites → custom website development
- one layer of the stack → frontend or backend
- a team shape → full-stack
- subscription products → SaaS
- non-browser or company-wide software → custom or enterprise software

## C. Content: kept, corrected, added

**Kept from the old page:**
- the definition and the website-vs-application distinction
- the application types: portals, operations platforms, dashboards, SaaS, marketplaces, booking, legacy rebuilds
- the stack and its rationale, including every technology link
- the monolith-vs-microservices advice
- the six-stage process
- performance, security and accessibility
- the 8 industry links
- all 8 FAQs
- the "Get a Free Project Estimate" CTA and a contact form

**Corrected:**
- Prices, durations and the hosting cost range are removed. The page offers a written quote, which matches the decision made on 23 Dec.
- "Fixed quote" is now "written quote".
- "SLA" wording now reads "maintenance and support; service levels agreed for each application".
- The compliance claim now says controls are designed in, and that certification and audits are separate steps.
- The integration FAQ no longer claims past EDI or screen-scraping work.

**Added:**
- the three published case studies, with figures copied exactly from `content/case-studies.ts`
- a capabilities section: frontend, backend, database, APIs and integrations, authentication and role-based access, security, performance, testing, deployment and maintenance
- links to the other web development services, taken from `PILLARS["web-development"]`
- "Partner and employee portals" in the application types; the parent pillar already lists "Customer and partner portals"

**Title:** kept as "Web Application Development Company | ClickMasters", with the brand casing aligned to the rest of the site.

**Description:** rewritten to drop the unverified "Fixed quotes in 24 hours".

**H1:** now "Web Application Development Company for Portals, Dashboards and Business Tools".

## D. Implementation

| Area | Change |
| --- | --- |
| Route | `app/web-development/web-application-development/page.tsx`, a static route that uses `withEditedSeo`. |
| Page | `components/services/WebApplicationDevelopmentPage.tsx`. |
| Redirect | `next.config.ts`: the www-host rule first, then the apex rule, both `statusCode: 301`. Query strings pass through. |
| Data | The `content/services.ts` entry now has the new URL and its content is a pointer. This entry drives `sitemap_services.xml` and the related-service cards. |
| Navigation | `lib/pillars.ts`: the pillar services list and the chooser. These generate the mega menu and the /web-development cards. |
| Internal links | Every `/services/web-application-development` link was rewritten, with or without a trailing slash, in content (about 440, mostly locations), landing components, pillars, the service pages, the footer, `app/about`, the `app/services` schema and `public/llms.txt`. |
| Dates | `lib/content-dates.json`: the key was renamed and dated 2026-12-28. |
| Cleanup | Removed the dead `useContactForm={slug === "web-application-development"}` branch in `app/services/[slug]/page.tsx`. |
| Broken links | Repaired two malformed markdown links to this page that existed before the migration: in the /services/web-development entry and in one location entry. |

**Structured data:** one graph with WebSite, WebPage, Service and BreadcrumbList, all on the new URL. Organization comes from the layout and is referenced by `@id`. There is no FAQPage or rating markup.

**Breadcrumb:** Home › Web Development › Web Application Development. The visible trail and the JSON-LD match.

**Remaining old-URL references, all intentional:**
- the two redirect rules
- one code comment
- historical reports in `docs/`

## E. Verification (local production build, `next start -p 3105`)

| Test | Result |
| --- | --- |
| `GET /services/web-application-development` | 301 to `/web-development/web-application-development` in one hop. Following the redirect ends at 200. |
| Same URL with `?utm_source=x&ref=1` | 301, query string preserved. |
| Same URL with `Host: www…` | 301 directly to the https apex new URL. |
| `/services/web-application-development/` (trailing slash) | 308 then 301: two hops (see F). |
| New URL | 200. The slash variant returns 308 to the canonical form. |
| Canonical and og:url | Both are the new URL. |
| Robots | `index, follow`. robots.txt disallows only `/api/`. |
| Title and description | 50 and 156 characters. |
| H1 | One. |
| Internal links on the page | 179 unique hrefs, all 200. No links to the old URL remain on /, /services, /web-development, /about or the SaaS page. |
| Sitemap | The new URL appears once, in `sitemap_services.xml`. The old URL is in no sitemap. |
| Browser (headless Chrome, 1440 px and 390 px) | No JS errors, no hydration errors, no failed requests, no horizontal overflow. The only warnings are unused preloads of `whyUs*.webp`. The SaaS page shows the same warnings, so they predate this change and appear sitewide. |
| Type check and build | Both clean. |
| CMS | Neither the old nor the new slug has page edits or SEO overrides. |

## F. Independent audit and remaining items

The independent audit found no blockers. Open items:

1. **Trailing-slash variant takes two hops.** Next strips the trailing slash before redirects run. A one-hop rule needs nginx: `location = /services/web-application-development/ { return 301 https://clickmastersapplicationdevelopment.com/web-development/web-application-development$is_args$args; }`. This matches the earlier pages.
2. **The cost guide is not linked from the page on purpose.** `/cost/web-application-development-cost/` still shows unverified ranges ("$20,000", "$40K–$150K"). These contradict the old page's own figures. Link it again once the guide is rewritten without figures, the same way the MVP guide was.
3. **Analytics.** Leads now fire `generate_lead` with `form_id=web_application_development_estimate` (previously `contact_compact`). Update any GA4 conversion filters.
4. **FAQ rich results.** FAQPage schema was removed, which is site policy. The FAQs are still visible on the page.
5. **Monitoring.** Rankings and traffic are not known to be preserved. After deploying, check the live redirect, submit the sitemap, then watch both URLs in Search Console for 8–12 weeks.
6. **Other broken markdown, not touched by this migration.** The /services/web-development content has other malformed links, for example the e-commerce one. Fix them in that page's own pass.
7. **www TLS** is still unresolved (docs/DEPLOYMENT.md).

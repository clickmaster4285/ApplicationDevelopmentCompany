# Full-Stack Development page: URL migration (Dec 2026)

- **Old URL:** `https://clickmastersapplicationdevelopment.com/services/full-stack-development`
- **New URL:** `https://clickmastersapplicationdevelopment.com/web-development/full-stack-development`
- **Parent:** `/web-development`, unchanged. This is the fourth child of the Web Development pillar, after web application, frontend and backend development.

## A. Starting point (28 Dec 2026)

**Live behavior:**
- The old URL returned 200, was self-canonical and was rendered by the generic `app/services/[slug]` template.
- The trailing-slash form returned 308 to the URL without the slash.
- The new URL returned 404. No route conflicted with it.
- www fails TLS (known issue).

**Issues found in the old page:**

| Severity | Issue |
| --- | --- |
| High | Placeholders on the live page: "[Trust bar: proof points]", an empty "Recent Work" block, "[PLACEHOLDER range]" price, "[Form] [Calendar embed]" |
| High | Unverified claims from the shared hero template: "4.9/5", "24/7", "98%", "Enterprise Security" |
| High | Unverified commitments in the copy: "fixed-milestone pricing", "senior engineers", first milestones "in 4–8 weeks" |
| Medium | FAQPage schema, against the site's no-FAQ-schema rule |
| Medium | Heading structure: H1, then mostly H3s |
| Medium | Thin content (about 1,460 words) with no definition, process detail, stack or project evidence |
| Low | Title "Full-Stack Development Company \| Clickmasters" (brand misspelled); description repeated the unverified claims |
| Low | Images: logos only, alt "ClickMasters" |
| Low | Metadata "500.0 avg monthly (Keyword Planner import)", which cannot be verified |

**Initial SEO score (my assessment of the old page): 52/100**

| Category | Score | Main reason |
| --- | --- | --- |
| Technical | 80 | Indexable, self-canonical, fast static page |
| On-page | 55 | Weak heading structure, brand typo in the title |
| Content / E-E-A-T | 30 | Placeholders, unverified claims, no evidence |
| Internal linking | 55 | Few contextual links |
| Schema | 50 | FAQPage against policy; no Service/Breadcrumb graph |
| UX / accessibility | 60 | Shared template, placeholder blocks visible |

## B. Search intent and keywords

"full stack development services/company" returns agency service pages (Toptal, Koombea, Softjourn and others), so the intent is commercial. The bare term "full stack development" is mostly informational or about careers (MongoDB, AWS, course sites), so it is not the primary target.

| Role | Keywords |
| --- | --- |
| Primary | "full-stack development services" |
| Secondary | full-stack development company, full-stack web development, full-stack application development, full-stack web developers |
| Long-tail (FAQs and sections) | what full-stack development is; one team vs separate frontend and backend; stack choice; scaling; working on an existing product; cost; timeline; IP |

No search volumes or difficulty figures were available, and none are claimed.

**Positioning:** the page is about *how the work is organized*: one team owning every layer. A table sends other needs to their own pages: the product and its features (web application), only the interface (frontend), only the server (backend), APIs and integrations (API development), and non-web business software (custom software). The web application page's capabilities lead used to make the same "one team covers every layer" claim; it now describes the product's parts and links here.

## C. Content: kept, corrected, added

**Kept:** the positioning ("one team owning interface through database removes the hand-off seams…"), the honest-scoping line, the three service lines (end-to-end builds, full-stack team extension, MVPs), the delivery approach, the build-vs-buy routing, the staff-augmentation and dedicated-team links, and the five original FAQ topics (cost, timeline, existing systems and team, code ownership, after launch).

**Corrected:** placeholders and the template trust claims removed; "fixed-milestone pricing" became "free written quote with milestones"; "senior engineers" and "4–8 weeks" removed; no scalability guarantees.

**Added:** a layer table following one feature through every layer; the comparison table; three more service cards (feature work across an existing stack, authentication and integrations, modernization); benefits with an honest note on when specialists are better; six use cases linked to their pages; an 8-stage process; a stack table limited to technologies the site has pages for; three case studies; "Why ClickMasters" from published commitments only; cost drivers instead of prices; four new FAQs.

**Claim sources:**
- 2014, 150+ projects, 120+ clients, 24-hour reply: `lib/company.ts`.
- Free written quote, NDA, IP assigned on payment to every contributor, client-owned repositories and cloud accounts: `/about`, `content/about.ts`, `/about/security`.
- Load testing before release, "usually in TypeScript end to end": the Web Development pillar copy.
- Case studies, from `content/case-studies.ts`: fleet (200+ vehicles across 15 states; driver app, dispatch dashboard and customer portal; settlement 14 days to 3 days), e-commerce (one platform in place of 14 disjointed apps; Shopify, Amazon SP-API, Stripe and ShipStation; 98.7% reduction in oversells), telehealth (50 to 200+ providers in 6 months; core platform in 24 weeks; 99.95% uptime).

## D. Implementation

| Area | Change |
| --- | --- |
| Route | `app/web-development/full-stack-development/page.tsx` |
| Page | `components/services/FullStackDevelopmentPage.tsx` |
| Redirect | `next.config.ts`: the www-host rule first, then the apex rule; both 301 |
| Data | `content/services.ts` entry now uses the new URL and its content is a pointer. It drives `sitemap_services.xml` and the related cards. |
| Navigation | `lib/pillars.ts` (pillar list and chooser, which feed the mega menu); `components/pillars/WebDevelopmentPillar.tsx`; `TeamsModernizationPillar.tsx` |
| Internal links | `AppServices`, and the frontend, backend and web application pages |
| Sibling fixes | Web application page: capabilities lead rewritten to avoid overlap. Backend and web application pages: "dispatch console" corrected to "dispatch dashboard" to match the case study. |
| Other | `lib/content-dates.json` key renamed and dated 2026-12-28; `public/llms.txt` entry added |

**Page metadata:**
- Title: "Full-Stack Development Services | ClickMasters" (46 characters).
- Description (149 characters): "Full-stack development services: one team owning the interface, server, database, APIs and deployment of your web product, from first release onward."
- H1: "Full-Stack Development Services: One Team From Interface to Database".

**Schema:** one graph with WebSite, WebPage, Service (offer catalog of 6 services; related to Web Development, Frontend and Backend) and BreadcrumbList. No FAQPage or rating markup.

**Breadcrumb:** Home › Web Development › Full-Stack Development, the same visibly and in JSON-LD.

**Lead tracking:** the form reports `form_id=full_stack_development_scoping` instead of `contact_compact`.

## E. Verification (local production build, `next start -p 3105`)

| Test | Result |
| --- | --- |
| Old URL | 301 to the new URL in one hop; following it ends at 200 |
| Query string | Preserved through the 301 |
| www Host header | One 301 straight to the https apex new URL (query kept) |
| Old URL with a trailing slash | 308, then 301: two hops |
| New URL | 200; the trailing-slash form 308s to the canonical URL |
| Canonical and og:url | Both the new URL |
| Robots | `index, follow` |
| H1 | One; H1 → H2 → H3 with no skipped levels |
| Internal links on the page | All 187 return 200 |
| Visible prices or placeholders | None |
| Sitemap | New URL once in `sitemap_services.xml`; old URL in no sitemap |
| Headless Chrome, 1440, 768 and 390 px | No JS errors, no failed requests, no horizontal overflow. Only the sitewide `whyUs` preload warnings. |
| Type check, lint, build | Clean |
| CMS | No edited-SEO or page records for either slug |

## F. Independent audit and final score

An independent audit (no edits, strict scoring) found no critical issues and scored the page **81/100** before fixes: technical 91, on-page 88, content/E-E-A-T 68, internal linking 90, schema 88, UX/accessibility 80.

**Fixed after the audit:**
- Removed claims it could not trace: "Many clients use a mix of both", "documentation and training included", "no licence fees", "rollback plan", "runbooks", "integration … is standard scope", "PostgreSQL by default", "infrastructure as code".
- Rewrote the FAQs so none are copied from the frontend or backend pages.
- "dispatch console" → "dispatch dashboard" (source wording), here and on the two sibling pages.
- Web application page lead no longer claims this page's angle.
- Copy: "lose time and accountability"; "MVPs built without hand-offs".

**Final score: about 85/100** (my estimate after the fixes; the audit was not re-run). Rebuilt and re-verified with the checks in E.

| Category | Score | Remaining deductions |
| --- | --- | --- |
| Technical | 91 | Trailing-slash old URL takes two hops |
| On-page | 90 | First H2 is the hero side box |
| Content / E-E-A-T | 78 | No named author or reviewer; case studies shared with the web application page and hub |
| Internal linking | 92 | — |
| Schema | 88 | No `datePublished`; `en` vs `en-US` across WebSite and WebPage |
| UX / accessibility | 80 | Collapsed FAQ answers still focusable; no skip link (both sitewide) |

Off-page authority, live crawl and index status cannot be assessed locally.

## G. Remaining items

1. **Trailing-slash variants take two hops.** Fix in nginx: `location = /services/full-stack-development/ { return 301 https://clickmastersapplicationdevelopment.com/web-development/full-stack-development$is_args$args; }`
2. **Not deployed.** Check the live URLs with curl after deploying, then watch both in Search Console for 8–12 weeks. Rankings are not known to be preserved.
3. **Sitewide, out of scope:**
   - `components/shared/FAQAccordion.tsx` hides collapsed answers with height and opacity only, so their links stay focusable. Add `inert` (or `hidden`) when collapsed.
   - No skip-to-content link in the layout.
   - Generic OG image.
4. **Business decisions:** a named reviewer byline would help E-E-A-T; consider showing different case studies on the web application page.
5. **Other pages, out of scope:** the SaaS page still says "dispatch console"; `content/technologies.ts` (React page) has a malformed "Next.js applications" markdown link that predates this work; `content/services.ts.bak` and `p.html` still contain old URLs and are not served.

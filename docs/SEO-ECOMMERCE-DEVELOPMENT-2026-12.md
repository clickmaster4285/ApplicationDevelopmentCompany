# E-commerce Development page: URL migration and content rebuild (28 Dec 2026)

- **Old URL:** `https://clickmastersapplicationdevelopment.com/services/ecommerce-development`
- **New URL:** `https://clickmastersapplicationdevelopment.com/web-development/ecommerce-development`
- **Parent:** `/web-development`. Fifth child of the pillar, after web application, frontend, backend and full-stack.
- **Status:** built and tested locally. Not committed or deployed.

## 1. Scores

An independent read-only audit scored both pages with the same rubric. The new page was audited **before** the fixes in section 6.

| Category | Old page | New page (audited) |
| --- | --- | --- |
| Technical SEO /20 | 14 | 17 |
| On-page SEO /20 | 11 | 17 |
| Content quality and depth /25 | 13 | 20 |
| Search intent and keywords /15 | 10 | 12 |
| Internal linking and structure /10 | 6 | 8 |
| UX, accessibility and conversion /10 | 4 | 6 |
| **Total /100** | **58** | **80** |

**After the fixes: about 84, estimated.** The page was re-tested but not re-scored.

## 2. Problems found on the old page

| Severity | Issue | Action |
| --- | --- | --- |
| High | Internal metadata shown in the hero: "Commercial/Transactional ecommerce development company" | Removed |
| High | Raw broken markdown, e.g. `Magento / Adobe Commerce](/platforms/magento` | Removed; links rebuilt |
| High | Unverified "4.9/5", "24/7 Support", "98%" (called retention, satisfaction and success), "Enterprise Security" | Removed |
| High | Price ranges ($10K to $300K+) with no approved source | Replaced by cost drivers and a written-quote CTA |
| High | Delivery times (4 to 30 weeks) with no approved source | Replaced by what affects the timeline |
| Medium | Unfinished "Recent Ecommerce Work" and trust-bar placeholders in the source | Replaced by the one published case study |
| Medium | Said B2B pricing exceeds Shopify; Shopify now documents B2B on Basic, Grow, Advanced and Plus | Corrected, with the plan limits |
| Medium | Weak heading structure, pricing answer printed twice, no process or definition | Rebuilt |
| Medium | FAQPage schema, against the site's rule | Removed |
| Low | Color contrast failure (Lighthouse) | Passes on the new page |

## 3. Search intent and keywords

"Ecommerce development services / company" returns agency pages and directories (Toptal, Clutch), so intent is commercial. No search volumes or rankings were available, and none are claimed.

| Role | Keywords |
| --- | --- |
| Primary | e-commerce development services |
| Secondary | ecommerce development company, ecommerce website development, custom ecommerce development, B2B ecommerce development, headless commerce development |

**Gaps on the competitor pages read (Toptal, Elogic):** no plain statement of platform limits, vague cost drivers and little on what happens when a sync fails. The page covers all three.

**Overlap control:** an "Is this the right page?" table routes single-platform work to the platform pages, operations software to `/industries/ecommerce`, marketplaces to `/solutions/marketplace-development`, and non-shop products to web application development.

## 4. What changed

- **Title:** E-commerce Development Services: Custom & B2B | ClickMasters
- **H1:** E-commerce Development Services for Scalable Online Stores
- **Hero:** primary CTA "Discuss Your E-commerce Project" (to the page's own form), secondary "Explore Our E-commerce Services", and a five-link panel by starting situation.
- **Sections:** definition with order flow; services; platforms compared; platform or custom; custom development; B2B with a worked example; integrations; checkout; performance; SEO; security and PCI DSS; 10-step process; project evidence; why ClickMasters; cost drivers; form; 13 FAQs.
- **Kept from the old page:** "most stores don't need custom builds", integration and reconciliation focus, B2B requirements, peak load testing, and the replatforming, ERP, B2B plus B2C, subscription and AI answers.
- **Schema:** WebSite, WebPage, Service and BreadcrumbList in one graph. No Product, rating or FAQ markup.
- **Lead tracking:** the form reports `form_id=ecommerce_development_enquiry`.

| Area | File |
| --- | --- |
| Page and route | `components/services/EcommerceDevelopmentPage.tsx`, `app/web-development/ecommerce-development/page.tsx` |
| Redirects | `next.config.ts` (www rule, then apex rule, both 301) |
| Content entry, sitemap | `content/services.ts` |
| Navigation and pillars | `lib/pillars.ts`; Web Development, Business Solutions, Industries, Insights and Mobile pillars |
| Links | `AppServices.tsx`, `FullStackDevelopmentPage.tsx`; content files for case studies, compare, cost, industries, platforms, resources, services and technologies |
| Malformed links fixed | `content/services.ts`, `content/technologies.ts`, `content/industries.ts` (one each) |
| Unverified claim fixed | `content/platforms.ts`: "is a Shopify development partner" is now "provides Shopify development" |
| Shared table | `ServicePageParts.tsx`: `relative` on the scroll wrapper (see section 6) |
| Other | `lib/content-dates.json`, `public/llms.txt` |

## 5. Test results (local production build)

| Test | Result |
| --- | --- |
| Type check, lint, build | Pass; one lint warning, in `lib/crm.ts` (not changed here) |
| Old URL | 301 straight to the new URL; query string kept |
| Old URL on the www host | One 301 to the final address |
| Old URL with a trailing slash | 308, then 301: two hops |
| New URL | 200, `index, follow`, self-canonical, one H1 |
| Sitemap | New URL once in `sitemap_services.xml`; old URL in none of the 13 |
| Links and assets on the page | All 205 return 200; no broken anchors |
| Links to the old URL in built pages | None |
| 390, 768 and 1440 px | No overflow or console errors; hero CTA visible without scrolling and lands on the form |
| Form | Fields labelled; empty form blocked. **Not submitted**, because that would create a real lead |
| Structured data | Parses and matches the page. Google's validator was not run |

**Lighthouse 12.8.2, mobile, three runs, median**

| | Old | New |
| --- | --- | --- |
| Performance | 52 | 48 |
| LCP | 6.8 s | 6.0 s |
| Total blocking time | 1,220 ms | 2,330 ms |
| CLS | 0 | 0 |
| Accessibility | 96 | 100 |
| SEO | 100 | 100 |
| Transfer size | 1,191 KB | 1,128 KB |

No performance gain is claimed. Runs on this machine vary widely, and another project's build was running during part of the session. Blocking time was higher in these runs. Earlier audits traced most of it to the shared site shell; the length of this page may add to it.

## 6. Fixed after the independent audit

- Hidden link text inside the platform table made the page wider than the screen on phones and tablets. Fixed in the shared table; the four sibling pages were re-checked.
- PCI DSS: the 2025 script criterion in SAQ A applies to embedded payment forms, not redirects.
- Shopify: the below-Plus limit is on catalog *assignments*, and direct company catalogs need Plus.
- "What we commit to in writing" softened; process wording aligned with the six phases on `/process`.
- One inferred case-study statement removed, and the returns figure dropped because the case study gives both 2 and 3 days.

**Follow-up the same day (user decision: no prices, quote CTA only):** `/cost/ecommerce-development-cost` was rewritten without figures and is now linked from the page. Prices came off `/platforms/shopify`, and the fee placeholders on the WooCommerce, Magento and BigCommerce pages became a quote CTA. The `/services` hero CTA moved to the right-hand panel on desktop.

## 7. Remaining issues

| Severity | Issue |
| --- | --- |
| High | No published case study of a storefront ClickMasters built. The only e-commerce case study is an operations platform. |
| High | The Shopify, WooCommerce, Magento and BigCommerce pages still contain unfilled trust-bar and case-study placeholders in their source, and this page links to them. |
| Medium | The page is long, about 6,400 words. Some advice repeats across sections. |
| Medium | Main-thread JavaScript in the shared site shell. |
| Low | The old URL with a trailing slash takes two hops. In nginx: `location = /services/ecommerce-development/ { return 301 https://clickmastersapplicationdevelopment.com/web-development/ecommerce-development$is_args$args; }` |
| Low | The case study gives two figures for returns processing (2 days and 3 days). |
| Low | No named author or reviewer; generic social image. |

**After deployment:** check both URLs with curl, resubmit the sitemap and watch both URLs in Search Console for 8 to 12 weeks. Ranking continuity cannot be guaranteed.

## 8. Sources used

Google Search Central (faceted navigation, pagination, product variants, site moves, crawl budget), web.dev (Core Web Vitals), PCI SSC blog (SAQ A changes and FAQ), Shopify Help Center (checkout, B2B plans), Adobe Experience League (B2B), WooCommerce documentation (order storage). The page links to them.

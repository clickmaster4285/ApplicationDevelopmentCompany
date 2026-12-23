# Custom Software Development page: rewrite and URL migration (Dec 2026)

Branch: `fix/seo-audit-2026-12`.

- **Old URL:** `/services/custom-software-development`
- **New URL:** `/software-development/custom-software-development`

Scores in §H are editorial judgements from an independent review. They are not Google metrics or a prediction of rankings.

## A. Initial audit (live page, 23 Dec 2026)

### Problems found

| Area | Finding |
|---|---|
| Publishing defects | 8 broken markdown links rendered as text (`Custom application development](/services/...`). A visible writer note: "[Link certification proof.]". A "Recent Work" block made of placeholders. An FAQ answer that was a writer note ("[Answer honestly per company reality…]"). A "[Replace X with real figure.]" note. A paragraph repeated under Pricing and in the FAQ. |
| Unsupported claims | "HIPAA, SOC 2, PCI DSS builds delivered", with no evidence. "US-hours communication", which is not stated anywhere else on the site. |
| Canonical / OG | Both set to the old URL (correct at the time). |
| Structured data | Service, BreadcrumbList and FAQPage (7 Q&As, including the placeholder answer). |
| Weight | 381 KB of HTML. Thin body text: about 1,500 words, mostly bullet lists. |
| Cannibalization | The parent `/software-development` used the **H1 "Custom Software Development Services for Modern Businesses"**. It was competing with this page for its own head term. |
| Internal links | About 600 internal references to the old URL across 26 files (nav, pillars, content). Most used a trailing slash, so each one cost an extra 308. |
| Conversion | A generic form, no "what happens next" steps, no guidance on what to send. |

## B. Keyword research

### Data sources

- Live Google results checked through web search (US).
- Ten competitor pages.
- The site's existing content and keyword metadata.

**Not available:**
- **Search volume, KD and CPC.** The Ubersuggest connector needs authorizing in claude.ai connector settings, and there is no GSC export in the repo. No metrics are quoted anywhere in this report.

### Primary keyword

**"custom software development company"**

- Commercial intent.
- The results are vendor service pages: Toptal, Itransition, Intellectsoft, Innowise, ScienceSoft.
- Directories and listicles (Clutch, DesignRush) also rank.

### Keyword map

| Group | Keywords | Intent | Where on the page |
|---|---|---|---|
| Secondary | custom software development services | Commercial | Hero eyebrow, meta description, services H2, final CTA |
| Secondary | bespoke software development | Informational/commercial | Definition section, FAQ, `Service.alternateName` |
| Secondary | custom business software / applications | Commercial | "Types of custom software we build" section |
| Long-tail | custom software vs off-the-shelf | Investigational | Comparison table and build/buy cards |
| Long-tail | custom software development cost | Commercial | Cost section (tiers from the cost guide). The guide itself owns this query. |
| Long-tail | how to choose a custom software development company | Investigational | Vendor-questions table |
| Long-tail | custom software development process | Informational | Seven-phase process |
| Long-tail | for startups / for enterprises | Commercial | Audience cards linking to MVP, SaaS and Enterprise pages |
| Long-tail | outsourcing | Commercial | Related links to `/services/software-development-outsourcing/` and the outsourcing comparison guide |

### Left to other pages, to avoid cannibalization

| Keyword | Owning page |
|---|---|
| software development services / company | `/software-development` |
| custom software development cost | `/cost/custom-software-development-cost` |
| custom application development | `/services/custom-application-development` |
| enterprise software development | its own service page |
| MVP | its own service page |
| SaaS | its own service page |

## C. Competitor analysis

**Pages reviewed (10):** Devntom, Buzz Interactive, HA Technologies, RNDSOL, Jinnah Tech, Itransition, Intellectsoft, Toptal, ScienceSoft and Innowise. The Itransition custom-software URL returned 404, so its /software-development page was used.

### What strong competitors have

- **Proof volume:** many case studies, named logos and reviews (Toptal, ScienceSoft, Intellectsoft).
- **Certifications.**
- **Long guides:** Toptal and ScienceSoft.
- **Cost examples:** ScienceSoft only.

### What almost no competitor does well

- Price ranges together with total cost of ownership.
- Deliverables for each phase.
- Concrete security detail (RBAC, audit, encryption), rather than badges.
- IP and handover terms.
- What the client has to provide.
- A vendor checklist that is not self-serving.
- Fit by company size.
- Taking over or rescuing an existing project.

### Common weaknesses

- Empty testimonial blocks.
- Unsourced percentages.
- Keyword stuffing (Buzz).
- "#" links (ScienceSoft).

### Our differentiation

We cover every topic in the list of things competitors do badly, and we use no invented proof.

## D. Content implementation

The page is a new server component, `components/services/CustomSoftwareDevelopmentPage.tsx`. It reuses the pillar design system. In order, the page shows:

1. **Hero**
   - H1: "Custom Software Development Company Built Around How Your Business Works".
   - Two CTAs: estimate (`#estimate`) and consultation (`/contact`).
   - Confirmed figures: since 2014, 150+ projects, 120+ clients. These were confirmed by the business owner on 7 Dec 2026; see `SEO-AUDIT-2026-12.md` §8.
   - A "what happens after you get in touch" panel.
2. **What it involves and when it pays off.** "Build when…" and "Buy or extend when…" cards.
3. **Business problems it solves.** Six problems.
4. **Services.** Eight services, each with a "What you receive" list of deliverables.
5. **Types of custom software.** Twelve, each linking to a solution page.
6. **Who we build for.** Startups, SMB, mid-market and enterprise, plus industry context.
7. **Process.** Seven phases. Each lists outputs and "Your part"; durations are shown only where already published (discovery 1–3 weeks, two-week sprints).
8. **Engineering standards.** Architecture, database, APIs, auth/RBAC, data security, scalability, testing, deployment and observability, each linking to a resource article.
9. **Technology stack table.**
10. **Custom vs off-the-shelf comparison table.**
11. **Cost tiers.** Identical to the published cost guide, plus cost drivers, a 15–20% per year maintenance budget and three engagement models.
12. **Case studies.** Three published studies with their published results.
13. **"How to choose a custom software development company".** A table of questions to ask any vendor, with our own answers.
14. **Estimate form.**
    - Uses the existing `ContactForm` and `/api/contact`.
    - The `generate_lead` event gets `form_id: custom_software_estimate`.
    - Includes a checklist of what to put in the brief and a privacy note.
15. **FAQ.** Eight questions, chosen so they do not repeat the parent's ten.
16. **Related services and guides,** plus a "Part of our practice" card linking to the parent.
17. **Final CTA.**

The main content is about 3,700 words.

## E. Internal linking

### Links in the new page

- 112 unique internal links in the main content. All return 200 directly, with no redirects.
- Anchors are descriptive. The only repeated anchors are "book a consultation" (3 CTAs) and one service link (2).

### Inbound links

- All about 580 internal references were moved to the new URL, without a trailing slash, so no 308 hop.
- 889 prerendered pages link to it. Most of those come through the existing mega-menu entry.

| Source | Destination | Anchor | Reason |
|---|---|---|---|
| `/software-development` (service card) | new page | "Explore custom software development" | Parent to child |
| `/software-development` (FAQ "What is custom software development?") | new page | "custom software development services" | Parent to child, in context |
| `/services/custom-application-development` (Why choose) | new page | "custom software development services" | New. Closest sibling; separates application from software scope |
| New page (definition section) | `/software-development` | "software development services" | Child to parent |
| New page (breadcrumb + practice card) | `/software-development` | "Software Development" / "Software development services overview" | Child to parent |
| Pillars, solutions, industries, cost, compare, nav | new page | Existing anchors | URL updated |

### Other linking changes

- **Parent overlap removed.** The parent H1 is now "Software Development Services for Growing Businesses and Enterprises". Three parent headings that duplicated this page's topics were reworded to be about business software in general.

## F. URL migration

### Redirects

- **Rules:** `next.config.ts`, using `statusCode: 301`. Next's `permanent: true` would send 308.
- **Old URL:** returns **301** in one hop to the new URL.
- **Query strings:** preserved (`?utm_source=x` passes through).
- **www old URL:** returns **301** straight to the https apex new URL, in one hop. A host-specific rule runs before the general www rule.
- **Case:** `/Services/Custom-Software-Development` also returns 301.
- **Known two-hop case:**
  - `/services/custom-software-development/` (trailing slash) first gets Next's built-in 308, which strips the slash, then the 301.
  - Next applies its slash rule before any custom rule. I tested an explicit trailing-slash rule and it never fired, so I removed it.
  - To make this one hop, add it in nginx:
    ```nginx
    location = /services/custom-software-development/ { return 301 https://clickmastersapplicationdevelopment.com/software-development/custom-software-development$is_args$args; }
    ```

### Other migration checks

| Check | Result |
|---|---|
| Canonical, `og:url` | Both point to the new URL. The Twitter card uses the same title and description. |
| Sitemap | `sitemap_services.xml` lists only the new URL. The old URL is gone. |
| Route conflict | None. The new URL returned 404 live before this change. The static route takes precedence over the CMS catch-all. |
| `/services/[slug]` | `generateStaticParams` now skips entries outside `/services/`. |
| `content/services.ts` entry | New URL and meta. The placeholder-filled body and FAQs were removed; the entry still feeds related cards and the sitemap. |
| `lib/content-dates.json` | Key renamed. |
| CMS | SEO edits are applied through `withEditedSeo` on the new path. Any CMS edit saved under the old path needs re-keying in the ERP. |

## G. Technical SEO

### Metadata

- **Title:** "Custom Software Development Company | ClickMasters" (50 characters). It fits the site's 558 px title check; the first draft, which included "& Services", did not.
- **Meta description:** 155 characters.

### Schema

- **Present:** WebPage, Service (with `alternateName` and an OfferCatalog of service pages) and BreadcrumbList. Organization is referenced by `@id`.
- **No FAQPage.** Google limits FAQ rich results to authoritative government and health sites, so this site isn't eligible.
- **No Review or AggregateRating.**
- **Validation:** all JSON-LD parses. Run the Rich Results Test on the deployed URL, which I couldn't do locally.

### Images

- The page has no content images. The LCP element is server-rendered text, and the logo has alt text.

### Accessibility (Lighthouse 97)

- One H1, with no skipped heading levels.
- Tables have captions and `scope`.
- Labels on this page were raised to at least 60% white for contrast.
- The contact form's "(optional)" hints were raised from 35% to 55% white, and the required `*` is now `aria-hidden`.
- **Remaining failure:** one footer label (site-wide).

### Mobile

- No horizontal overflow at 320, 360, 390 or 768 px, measured with puppeteer device emulation.
- The hero intro was shortened so the CTAs sit higher on phones.

### Performance

- **Lighthouse mobile (local):** perf 50–62 across three runs, LCP 4.0–6.6 s, TBT 1.3–1.7 s, **CLS 0**, FCP 1.2 s. The parent pillar scores the same (perf 57, TBT 2.3 s).
- **The bottleneck is shared layout JS**, not this page. A 226 KB chunk runs about 600 ms on every page; this page's own JS is about 38 ms.
- **HTML size:** 587 KB raw, 69 KB gzipped. About 250 KB of that is the site-wide mega-menu and footer, plus the RSC payload.
- **Other scores:** Best practices 100, SEO 100.

## H. Final independent audit

This was done by a separate reviewer who did not see my reasoning.

| Category | Score | Basis |
|---|---|---|
| **Overall SEO** | **81** | Weighted average, pulled down by trust and E-E-A-T |
| Content quality | 85 | Original, specific, honest about when not to build. Missing durations for each phase. |
| Technical SEO | 84 | All checks pass. Trailing-slash two-hop, heavy HTML. |
| On-page SEO | 88 | Clean keyword placement and heading semantics. Generic OG image. |
| Internal linking | 86 | Descriptive anchors, linked both ways with the parent. Dense links in the stack table. |
| Search intent | 88 | Full commercial coverage: process, pricing, proof, vendor selection, form |
| Conversion readiness | 78 | Clear CTAs and next steps. Weak social proof, no named people. |

### Fixed after the audit

- Parent heading overlap.
- Privacy note at the form, and `aria-hidden` on the required markers.
- Repeated "every two weeks" phrasing.

### Not re-scored

The scores above are the reviewer's as given. The fixes have not been re-scored.

### Corrections to the review

- The 150+, 120+ and 2014 figures were flagged as unverified. They are confirmed by the business; see the earlier audit, §8.
- A note on the review's `#website` point: referencing an `@id` that is defined on another page is valid JSON-LD.

## I. Remaining issues

### Need business input (not invented)

1. Attributable testimonials or a link to a review platform (Clutch, Google).
2. A named delivery lead or reviewer with a short bio.
3. Certifications only if they are held.
4. Typical durations for phases 2–7, or an end-to-end timeline for each cost tier.
5. Answers to the placeholders on `/about/security`, which is linked from the FAQ. The page still contains a writer note ("state your actual SLA").

### Site scope (outside this page)

1. The nginx one-hop rule for the trailing-slash old URL (see §F).
2. Lazy-load the mega menu, and trim the shared layout chunk, to bring TBT and LCP down on every page.
3. The cost guide's meta description says enterprise work runs "$250K–$600K+", while its own table (and this page) say "$400K–$600K+". Align them.
4. Fix the brand casing in the `/services/custom-application-development` title ("clickmasters").
5. Raise the contrast of the footer label.
6. Use a page-specific OG image.

### After deploy

- Re-run Lighthouse or PageSpeed and the Rich Results Test on the live URL.
- In Search Console:
  - Request indexing for the new URL.
  - Watch the old URL move to "Page with redirect".
  - Resubmit `sitemap_index.xml`.

## J. Files modified

| File | Why |
|---|---|
| `app/software-development/custom-software-development/page.tsx` (new) | New route and metadata (with CMS SEO edits) |
| `components/services/CustomSoftwareDevelopmentPage.tsx` (new) | Page content, layout and JSON-LD |
| `next.config.ts` | 301 rules (general + www) |
| `app/services/[slug]/page.tsx` | Static params skip entries that moved out of `/services/` |
| `content/services.ts` | Entry: new URL and meta, placeholders removed, parent set. Internal links updated. |
| `components/pillars/SoftwareDevelopmentPillar.tsx` | New H1, reworded overlapping headings, FAQ link, card URL |
| `components/pillars/LongFormPillar.tsx` | Exports the shared building blocks and styles (no visual change) |
| `components/landingPage/CustomApplicationDevelopment.tsx` | Contextual link to the new page |
| `app/contact/contact-form.tsx` | Optional `formId` for GA4 (defaults unchanged). Hint contrast, `aria-hidden` on required markers. |
| `lib/nav-items.ts`, `lib/pillars.ts`, `lib/content-dates.json` | URL updated |
| `components/landingPage/AppServices.tsx`, `USALocationSection.tsx`, the other `components/pillars/*`, and `content/*.ts` (blogs, case-studies, compare, cost, ebooks, frameworks, home, industries, locations, platforms, resources, solutions, technologies) | Internal links updated to the new URL |

## K. Test results (local production build)

| Test | Result |
|---|---|
| `tsc --noEmit` | Pass |
| ESLint, changed files | 0 problems. The 70 warnings site-wide are in other files. |
| `next build` | Pass. 906 pages; the new route is prerendered as static. |
| New URL | 200 |
| Old URL | 301 → new URL (one hop). With a query string: 301, query kept. Via www: 301 → apex new URL (one hop). With a trailing slash: 308 → 301 (two hops; needs the nginx rule). |
| Canonical | Points to the new URL |
| Sitemap | Lists the new URL only |
| Old URL in prerendered HTML | 0 pages |
| Internal links on the page | 112 of 112 return 200 with no redirect |
| JSON-LD | Parses: WebPage, Service, BreadcrumbList, plus Organization |
| Placeholders | None |
| Mobile overflow | None at 320, 360, 390 or 768 px |
| Lighthouse mobile | A11y 97, Best practices 100, SEO 100, Perf 50–62 (see §G) |

## L. Second pass: content bar and SEO completion (23 Dec 2026)

### Content bar

- New client component `components/services/OnThisPage.tsx`, about 1 KB of logic.
- **At 1280 px and wider:** a sticky "On this page" bar sits beside the content. It lists 14 sections, highlights the one in view (`aria-current="location"`), shows reading progress and includes a "Request an estimate" button.
- **Below 1280 px:** the same links appear as a native `<details>` list, collapsed by default and working without JS.
- The links are plain `#id` anchors, so crawlers can follow them.
- Verified at 1440 px (bar stays pinned and the active section updates) and at 390 px (no horizontal overflow).

### Metadata and on-page changes

| Item | Value |
|---|---|
| Meta description | Now includes the primary keyword: "Custom software development company for US businesses: …" (153 characters) |
| Hero intro | Now contains the exact phrase "custom software development" within the first 100 words |
| `keywords` meta | The 7 mapped keywords. Google ignores this tag; it was added for completeness and kept short. |
| `robots` / `googlebot` | `index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1` |
| `og:locale` | `en_US` |
| `twitter:image` | Restated. A page-level `twitter` object replaces the root one in Next.js, so it had been missing. |
| JSON-LD WebPage | Adds `dateModified` (2026-12-23) and `keywords` |

### Footer contrast (site-wide)

- The column headings, newsletter label and copyright line went from 40% to 60% white.

### Lighthouse (local, mobile)

- SEO **100**
- Accessibility **100** (was 97)
- Best practices **100**

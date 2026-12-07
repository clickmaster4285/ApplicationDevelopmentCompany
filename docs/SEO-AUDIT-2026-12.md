# SEO & performance audit — findings and fixes (December 2026)

Branch: `fix/seo-audit-2026-12`. Each audit finding was first verified against the
current code and a local production build (`next build` + `next start`), and where
useful against the live site. Measurements: Lighthouse 13 (mobile, simulated
throttling) in headless Chrome 158; median of 3–5 runs unless noted.

## 1. Summary

| Audit finding | Verified? | Root cause | Action |
|---|---|---|---|
| 387 indexable pages in sitemap | Count is out of date: the sitemap now has **481** URLs (live and local match). All return 200 and are self-canonical; none are noindex. | — | 25 thin directory pages removed from the sitemap (see §5). Now **456** URLs. |
| No structured data on homepage | Yes (0 JSON-LD blocks) | Never implemented. Service pages referenced `/#organization` but nothing defined it. | Added `Organization` + `WebSite` JSON-LD (§2). |
| Homepage H1 clipped | Yes | Per-letter `inline-block` spans (lines broke mid-word: "Devel/opment"), plus permanent `overflow:hidden` with `leading-[0.95]` that cut off glyphs | Word-level markup, mask only during animation, `align-top` (§3) |
| Mobile menu not visible | Yes | Page was 544px wide on a 360px phone (SpiralGallery phase row, oversized headings, footer grid), which pushed the hamburger off-screen | Fixed every overflow source; added accessible toggle (§3) |
| /locations: six fictitious fintech offices | Yes | Leftover fintech template (fake addresses, team sizes, "$3.8B AUM", hiring CTA) | Rewritten as an accurate remote service-area page (§4) |
| Contradictory 32 / 27 / 5 countries | Yes | 32 = constant in `lib/company.ts`; 27 = sample project text; 5 = computed from the fake offices | All removed or neutralized; no verified figure exists (§4) |
| 41 thin pages | Yes: 42 pages under 200 words (see §5) | Link-only templates (directory, resource hubs) and a one-section About page | Expanded, or set to noindex where they only link to noindex pages |
| Mobile TTI ≈ 20 s | Yes: live TTI 20.1 s | 4.8 MB JS chunk of all page content loaded on every page; 5.8 MB of autoplay video; always-running WebGL/cursor loops; third-party tags | See §6 |
| Six nofollow DA-1 backlinks | Can't verify: no backlink data in the repo, and the Ubersuggest connector is not authorized | — | Recommendations only (§7) |

## 2. Homepage structured data

`lib/structured-data.ts`, rendered by `app/page.tsx` as one `<script type="application/ld+json">` (server-rendered, `<` escaped per the Next.js JSON-LD guide).

- `Organization` (`@id` `https://clickmastersapplicationdevelopment.com/#organization`): name, url, logo (`/images/logo-app.webp`, 736×755), description, email, and two `ContactPoint`s (sales; +1 325 202 4074 and +44 7988 576086). Every value appears in the visible footer or on /contact.
- `WebSite` (`/#website`) with `publisher` → the Organization.
- Not included, because none of it is published or verified: street address, `ProfessionalService`/`LocalBusiness` (both need an address), ratings, reviews, `sameAs` social profiles, founding date.
- Second pass (§9): the Organization now comes from the root layout, so it is defined exactly once on every page. The homepage keeps `WebSite` and gains `FAQPage`.

Next step after deploy: run the homepage through Google's Rich Results Test and validator.schema.org.

## 3. H1 and mobile navigation

**H1** (`components/landingPage/Hero.tsx`): words are rendered on the server as `inline-block` masks, so lines can only wrap between words. The slide-up animation moves whole words, and the `overflow:hidden` mask is applied only while it runs. `align-top` keeps an `overflow:hidden` inline-block from switching its baseline, which would otherwise push the content below down. Without this, Lighthouse measured CLS of 0.62. The animation is skipped under `prefers-reduced-motion`. Font size, style and wording are unchanged. Verified at 320/360/390/768/1440 px: no clipped word, no horizontal scroll, CLS 0.

**Horizontal overflow** (the reason the menu was "not visible"):
- `SpiralGallery.tsx`: phase indicator row (730px, `nowrap`) now wraps inside the gallery.
- 13 homepage section headings: `text-5xl` → `text-4xl sm:text-5xl` below 640px only. The single words "applications" and "integration‑ready" were wider than the screen. "integration‑ready" used a non-breaking hyphen, now a normal one.
- `Footer.tsx`: link grid is 2 columns below 640px; the email address can wrap; the newsletter input can shrink.
- `globals.css`: `overflow-wrap: break-word` on h1–h3 as a safety net.

**Menu** (`components/landingPage/Nav.tsx`):
- The toggle has `aria-expanded`, `aria-controls="mobile-menu"`, a label that switches between "Open menu" and "Close menu", and a 44×44 tap target.
- The panel is a `<nav aria-label="Mobile">` anchored under the header. When closed it is `invisible`, so it can't be focused or tabbed into and doesn't block content.
- Escape closes the menu and returns focus to the toggle. Submenu buttons have labels and `aria-expanded`.

Tested at 320, 360, 390, 414 and 768 px: opens and closes by tap and by keyboard. Desktop navigation at ≥1024 px is unchanged.

## 4. Locations and country figures

**/locations** (`app/locations/page.tsx`, now a Server Component): the six offices were removed, along with their addresses, team sizes, founded years, "Global Headquarters", "$3.8B AUM Managed", "Countries Served: 5" and the "We're hiring across all our studios" CTA. The page now says what the site already publishes elsewhere:
- based in San Francisco and working remotely ("San Francisco · Remote" on /contact and in the footer)
- serves businesses across the USA
- 24-hour reply target, NDA on request, free written quote (/contact)
- the six-phase process (/process)
- it states plainly that there are no local offices in the listed cities

The city directory links are kept. Metadata no longer says "worldwide". The page had no structured data and no other references to the offices. Its sitemap entry and canonical are unchanged.

**Country figures**: no source of truth exists. All three values came in with the original template commit (`0ea0647`).
- 32 "Countries Served": `COUNTRIES_SERVED` in `lib/company.ts` is now `null`. The About stat shows the published 24-hour reply target until a verified number is set there.
- 27: "learners across 27 countries" in the NexusEdu sample project (homepage Projects and /case-studies) is now "Adaptive learning platform for ambitious learners."
- 5: computed from the fake offices; removed with them.

After the change, no country count appears in any of the 881 pre-rendered pages.

## 5. Thin-content pages (42 pages under 200 words; the audit reported 41)

Word counts are for main content only (header, footer and scripts excluded), from the local production build.

| URL | Before | After | Purpose | Problem | Action |
|---|---|---|---|---|---|
| /about | 117 | 767 | Company introduction | One reused homepage section | Expanded: who we are, what we build (linked to live service pages), who we work with, process, what to expect, contact. Fixed meta description, which described digital marketing/SEO services. |
| /resources/ai-development | 166 | 666 | Guide hub (15 guides) | Bare list of titles | Each guide shown with its own opening summary |
| /resources/application-development | 166 | 206 | Guide hub (1 guide) | One guide | Same; **consider merging** into another hub until more guides exist |
| /resources/architecture | 163 | 490 | Guide hub (10) | Bare list of titles | Guide summaries |
| /resources/best-practices | 163 | 298 | Guide hub (4) | Bare list of titles | Guide summaries |
| /resources/checklists | 160 | 223 | Guide hub (2) | Two guides | Guide summaries; **consider merging** |
| /resources/cloud-devops | 162 | 647 | Guide hub (14) | Bare list of titles | Guide summaries |
| /resources/digital-transformation | 162 | 363 | Guide hub (6) | Bare list of titles | Guide summaries |
| /resources/hiring-developers | 169 | 761 | Guide hub (17) | Bare list of titles | Guide summaries |
| /resources/how-to | 165 | 346 | Guide hub (5) | Bare list of titles | Guide summaries |
| /resources/industry-insights | 169 | 491 | Guide hub (9) | Bare list of titles | Guide summaries |
| /resources/product-management | 163 | 477 | Guide hub (9) | Bare list of titles | Guide summaries |
| /resources/qa-testing | 166 | 766 | Guide hub (18) | Bare list of titles | Guide summaries |
| /resources/security-compliance | 165 | 400 | Guide hub (7) | Bare list of titles | Guide summaries |
| /resources/software-cost-guides | 172 | 465 | Guide hub (9) | Bare list of titles | Guide summaries |
| /resources/software-engineering | 164 | 469 | Guide hub (10) | Bare list of titles | Guide summaries |
| /resources/ui-ux-design | 164 | 726 | Guide hub (16) | Bare list of titles | Guide summaries |
| /locations/directory | 35 | n/a | A–Z city index | Links only, and every linked city page is noindex | `noindex, follow`, out of sitemap |
| /locations/directory/a … /y (24 pages: a b c d e f g h i j k l m n o p q r s t u v w y) | 14–120 | n/a | City lists per letter | Same | `noindex, follow`, out of sitemap |

Hub summaries come from each guide's existing opening paragraph, so nothing new was written and no text is duplicated across hubs. Directory pages remain available to visitors. They become indexable again **automatically**, and return to the sitemap, once any city page they list is indexable (`isDirectoryIndexable()` in `lib/location-directory.ts`). All 398 city pages are currently noindex because their "LOCAL DATA MODULE" is unfilled.

## 6. Mobile performance

Root causes found:
1. `Nav.tsx` (a client component in the root layout) imported `@/content`, which shipped the Markdown of every page (**4.84 MB of JS, 565 KB gzipped**) to every route. Menu data is now built on the server (`lib/nav-items.ts`). No client chunk contains page content any more; the largest chunk is now 297 KB.
2. `hero.mp4` (3 MB) and `about.mp4` (2.7 MB) autoplayed immediately. Now the hero video is attached after `load` (and skipped with Data Saver on), and the About video loads when it nears the viewport. Both have a first-frame poster (8 KB / 3 KB).
3. The OGL WebGL gallery rendered every frame from page load although it sits far below the fold. It now starts only when the gallery nears the viewport.
4. The custom-cursor animation loop ran on touch devices, where the cursor is hidden. It now runs only on fine-pointer devices.
5. Unused import of `HeroScene` (three.js) removed from `Hero.tsx`.
6. /locations was fully client-rendered (GSAP + framer-motion). It is now server-rendered.

| Page | Run | Score | FCP | LCP | TBT | CLS | Speed Index | TTI | Bytes |
|---|---|---|---|---|---|---|---|---|---|
| Home | live, before | 34 | 3.1 s | 7.6 s | 1,784 ms | 0 | 12.8 s | **20.1 s** | 13.7 MB |
| Home | local, before | 38 | 1.2 s | 15.5 s | 2,324 ms | 0 | 8.9 s | **18.6 s** | 11.5 MB |
| Home | local, after (5 runs) | 47 | 1.2 s | 11.4 s* | 918 ms | 0 | 8.3 s | **15.4 s** | 7.9 MB† |
| Home | local, after, GTM/GA/Clarity blocked (diagnostic only) | 65 | 1.2 s | 10.1 s* | 262 ms | 0 | 5.9 s | 10.6 s | — |
| About | live, before | 39 | 2.7 s | 8.2 s | 1,429 ms | 0 | 7.2 s | 14.3 s | 6.2 MB |
| About | local, before (1 run) | 47 | 1.7 s | 9.0 s | 1,031 ms | 0 | 5.8 s | 12.9 s | 4.3 MB |
| About | local, after | 77 | 1.2 s | 1.3 s | 941 ms | 0 | 4.3 s | 10.6 s | 4.5 MB |
| Services | live, before | 59 | 3.0 s | 3.0 s | 1,287 ms | 0 | 6.3 s | 15.5 s | 2.1 MB |
| Services | local, before (1 run) | 68 | 1.2 s | 1.2 s | 4,842 ms | 0 | 4.0 s | 14.5 s | 2.1 MB |
| Services | local, after | 72 | 1.2 s | 1.2 s | 1,854 ms | 0 | 3.1 s | 11.1 s | 1.6 MB |
| Locations | live, before | 37 | 2.7 s | 12.3 s | 1,671 ms | 0 | 7.9 s | 15.7 s | 2.5 MB |
| Locations | local, after | 80 | 1.2 s | 1.2 s | 831 ms | 0 | 2.2 s | 10.5 s | 1.4 MB |

\* Home LCP is held back by the ERP CMS **anti-flicker** script: `/` is on the CMS "edited pages" list, so `<main>` stays at `opacity:0` until the client applies CMS edits, or for up to 1,500 ms. The observed render delay was 1,531 ms. This is a CMS design choice (switch: `CMS_ANTI_FLICKER=off`, or apply edits on the server). It was not changed here.
† Includes the hero video, which now downloads *after* the page has loaded.

INP can't be measured in a lab run; TBT is the lab proxy. Use Search Console / CrUX field data for INP.

Further recommendations (not done here; they need a decision or a larger refactor):
- **Third-party tags**: GTM, GA4 and Clarity account for about 5 s of homepage TTI (15.4 → 10.6 s when blocked). Loading GTM with `strategy="lazyOnload"` or after consent would recover most of that, at the cost of missing some very short visits.
- **Anti-flicker**: apply CMS edits on the server, or remove `/` from the edited list, to remove the up-to-1.5 s hidden `<main>`.
- **Hydration**: every homepage section is a client component (framer-motion/GSAP). Converting static sections to Server Components would cut the remaining first-party script time.

## 7. Backlinks

No backlink data is in the repository, and the Ubersuggest connector needs to be authorized in claude.ai connector settings before it can be queried. The six nofollow DA-1 links can't be verified and shouldn't be treated as the full profile. Pull a full export (Search Console → Links, plus one third-party index) before drawing conclusions. No code was changed to create links.

Legitimate authority building:
- **Industry content**: the ~150 guides under /resources are the strongest linkable asset. Promote the most useful ones (cost guides, checklists, compliance checklists) to communities and newsletters where those topics are discussed.
- **Original case studies**: publish real projects with client permission. This also needs the template projects below resolved first.
- **Partnerships**: technology partner directories (cloud, CRM or platform vendors) where a real partnership exists; co-authored content with genuine partners.
- **Directories**: reputable B2B directories (e.g. Clutch, GoodFirms) with accurate company details and verified client reviews only.
- **Earned links**: expert commentary and contributed articles for relevant publications, conference talks, and open-source contributions.
- Avoid paid links, link exchanges, PBNs and fake listings.

## 8. Items requiring business confirmation

1. **Countries served**: if a verified number exists, set `COUNTRIES_SERVED` in `lib/company.ts` and state what it measures (e.g. "countries with delivered projects").
2. ~~Other trust figures~~: **confirmed accurate by the business owner** (7 Dec 2026). This covers 150+ projects, 120+ clients, founded 2014, 98% satisfaction, 24/7 support, 40+ enterprise clients, 10M+ users and the Sarah Mitchell / FitTrack testimonial. Kept.
3. ~~Template portfolio items~~: the HMS, Auto Motive and NexusEdu homepage cards are **confirmed by the business owner**. Kept. They have no detail pages yet (see §9, open items).
4. **City pages** (398, all noindex): the FAQ answers and local-data sections are unfilled writer notes. They aren't shown as visible FAQ text, but they are present in the page's serialized data. Fill them with verified information or keep the pages noindex.
5. **Resource hubs** with 1–2 guides (`application-development`, `checklists`): merge or keep.
6. **Analytics loading strategy** and the **CMS anti-flicker** setting (§6).

## 9. Second pass: full audit spreadsheet (7 Dec 2026)

Verified on a local production build: a crawl of all 456 sitemap URLs, an FAQ text-match check, Playwright layout and navigation tests, and Lighthouse mobile.

| ID | Finding | Change | Verified result |
|---|---|---|---|
| A5 / G3 | Organization schema only on the homepage | `organizationJsonLd()` rendered once in `app/layout.tsx`. Other entities reference it by `@id`. No `sameAs`: there are no verified profiles. | Organization on 456/456 pages, one definition each |
| A2 | Homepage FAQ has no schema | FAQ data moved to `lib/home-faqs.ts` (shared by the client accordion and the server page). `FAQPage` added to the homepage graph. | 8 Q&As; text matches the visible FAQ |
| A6 | No breadcrumbs | New server component `components/shared/PageJsonLd.tsx`: page entity + `BreadcrumbList`. Hub levels are included only where the hub page exists (no /cost, /frameworks or /technologies hub). Static pages and hubs use `BreadcrumbJsonLd`. The 6 custom service landing pages keep their own `Service` schema and get the trail only. | `BreadcrumbList` on 455/456 (all but `/`) |
| — | Old `StructuredData` was a client component with provider name "Clickmasters" | Replaced in all 15 templates. Types: `Service` (services, solutions, industries, platforms, technologies, frameworks, cost, locations), `Article` (resources articles, blog, case studies, ebooks, compare), `CollectionPage` (resource hubs), `WebPage` (about sub-pages) | Service 247, Article 177, CollectionPage 16 |
| S13 / A7 | Resources have no author or date | Visible "By the ClickMasters team · Last updated <date>" on resource articles. `Article` has `author` (the Organization), `publisher` and `dateModified`. Dates come from `git blame -w` per content entry (`scripts/generate-content-dates.mjs` → `lib/content-dates.json`; re-run after editing content). No named authors were invented. | e.g. ai-agents-vs-rpa: "Last updated July 28, 2026" |
| S2 | Descriptions over 155 characters | Template limit 160 → 155. /industries, /locations and /process descriptions rewritten. (/industries also no longer mentions digital marketing, SEO or branding, which this site doesn't offer.) | 0 over 155 |
| S3 | Duplicate H1s | /compare/technology-comparisons → "All Technology Comparisons". /platforms/{firebase,supabase} → "… Platform Services". /technologies/{firebase,supabase} → "… App Development". The 9 long resource H1s (>70 chars) were left as they are. | 0 duplicate H1s |
| S7 | Orphan / weakly linked pages | Hubs (/blog, /ebooks, /case-studies) now server-render a link list of every entry. Detail pages link to their siblings. Footer adds Ebooks, Comparisons and Platforms. | 0 pages with fewer than 3 internal links (9 before) |
| C7 | No og:image | `public/images/og-default.png` (1200×630, existing logo). A child `openGraph` object replaces the parent's, so `DEFAULT_OG_IMAGE` is set in every `openGraph` block and in the root layout. Twitter falls back to it. | og:image on 456/456 |
| G8 | No llms.txt | `public/llms.txt`: summary, contact details and key sections. Only published facts. | All linked URLs return 200 |
| C1 | Hero CTA below the first mobile screen | On mobile the CTA now follows the one-line intro and the long paragraph moves below it (CSS `order`, desktop unchanged). Mobile top padding reduced from `pt-44` to `pt-32`. | CTA bottom at 556px on 320×568, 527px on 360×640; desktop unchanged |
| T10 / C6 | GTM blocks the main thread | GTM `strategy="afterInteractive"` → `"lazyOnload"`. GA4 and Clarity load through it, so they also start after the load event. Nothing was removed. **Trade-off:** visits that leave before `load` are no longer recorded. Revert this one line if complete bounce data matters more. | See below |
| — | "View FAQs" button pointed at a missing `#faq` | Shown only when the page renders its FAQ section | — |
| — | Article template wider than the screen (332px on a 320px phone; also on the live site) | `overflow-x-clip` on the content section (the ±60px slide-in offsets caused it) | Width = viewport at 320 and 390 on home, resource, blog, service and locations pages |

Lighthouse mobile, local production build:

| Page | Score | TBT | TTI | LCP | CLS |
|---|---|---|---|---|---|
| Home (5-run median) | 49 | 757 ms (was 918) | 15.1 s (was 15.4) | 11.2 s (ERP anti-flicker, §6) | 0 |
| /resources/ai-development/ai-agents-vs-rpa (3 runs) | 82 | 677 ms | 11.1 s | 1.2 s | 0 |
| Same article, live site (for reference; includes network) | 57 | 1301 ms | 17.1 s | 3.0 s | 0 |

Local Lighthouse can't fully show the GTM gain, because it doesn't simulate real third-party latency. Re-measure on the live site after deploy.

### Still open (cannot be fixed in code, or needs a decision)

- **T15, www TLS certificate**: on the server, run `certbot --expand -d clickmastersapplicationdevelopment.com -d www.clickmastersapplicationdevelopment.com` (plus the existing names), then reload nginx.
- **S10 / S11 / G5**: off-site work (listings, reviews, links). See §7.
- **S14**: needs the target keyword list before titles and copy can be mapped.
- **G4**: author or team pages need real people with their consent.
- **G6**: the confirmed homepage case cards (HMS, Auto Motive, NexusEdu) have no detail pages. Publish them when the write-ups are ready.
- **Blog posts** name individual authors (e.g. "Sarah Thompson", "Alex Rivera"), and the /blog showcase cards show "Dr. Sarah Chen, CTO, Lumen Studio" and "Marcus Aurelius". These were not in the confirmed list. The new `Article` schema uses the organization as author instead. Confirm the people or replace the bylines.
- **Template hero badges** on every content page: "4.9/5 Rating" and "98% Retention" (`components/shared/HeroHeader.tsx`). Neither was in the confirmed list (98% *satisfaction* was). A rating with no review source should be confirmed or removed.
- ~~ERP anti-flicker~~: now applied only to pages whose ERP edits change the DOM (§10).
- **Backlinks**: the Ubersuggest connector needs authorizing in claude.ai connector settings.

## 10. Third pass: 3 December 2026 audit (TLS, content, performance)

Method: an extended crawl of every sitemap URL (titles, descriptions, H1/H2, word counts, inlinks, HTML size, TTFB). It ran against the live site (what the audit saw) and against this branch's production build. Plus Lighthouse mobile and Playwright layout/CLS checks.

### TLS (Priority 1): diagnosed; the fix is server-side

- `www` is a CNAME to the apex (same IP, 209.145.61.86). DNS is fine.
- nginx serves one Let's Encrypt certificate whose **only SAN is the apex**, for both names. So `https://www…` fails hostname verification in every browser.
- `http://www…` 301s to `https://www…` (into the broken certificate). With verification skipped, `https://www…` returns a 308 to the apex from `next.config.ts`.
- The apex works: http → https, valid chain (Let's Encrypt YE1, expires 8 Jan 2027), HSTS `includeSubDomains`.
- Fix: re-issue the certificate with both names, and send all www traffic to the https apex in one hop at nginx. Exact commands, the nginx block (nginx 1.24 syntax) and verification steps are in `docs/DEPLOYMENT.md` → "TLS: apex and www". The repo has no server access, and this is a production change, so it has **not been applied**.

### SEO (Priority 2)

| Audit item | Live today | This branch | What was done |
|---|---|---|---|
| Pages with fewer than 3 internal links (26) | 35 | 0 | Pass 2 (hub link lists, sibling links, footer) |
| Titles under 30 chars (8) | 8 | 2 | Blog, Case Studies, Ebooks and Resources titles made descriptive. /compare brand casing fixed. Privacy and Terms kept short on purpose. |
| H1 over 70 chars (9) | 9 | 9 | Reviewed, kept. These are 71–79-char editorial article headlines; search engines set no H1 limit and shortening would lose meaning. |
| Duplicate H1s (2) | 3 groups | 0 | Pass 2 renames. /compare/technology-comparisons now redirects (below). |
| Pages with no H2 (7) | 7 | 0 | Visible H2 above the card list on /compare, /industries, /platforms, /resources and /solutions (the other two were fixed in pass 2) |
| Descriptions over 155 / under 70 (48 / 24) | 51 / 24 | 0 / 0 | Pass 2 |
| Pages under 200 / 300 words (41 / 43) | 42 / 43 | 0 / 0 | Pass 1 + this pass: /resources/application-development and /resources/checklists gained "what this covers" text based on their guides, plus related-category links |
| Thin pages (2) | — | — | /compare/technology-comparisons was a copy of the /compare hub's list (the hub already excluded it). It now **permanently redirects to /compare** and is removed from `sitemap_compare.xml` (455 URLs). No internal links pointed to it. |

### Performance (Priority 3)

| Item | Finding | Change |
|---|---|---|
| Homepage mobile LCP (4.9 s live; 11.2 s in local simulation) | The ERP lists `/` as edited, but its edits contain **no DOM instructions** (`/api/cms/page-edits` returns `edits: null`). The anti-flicker still hid `<main>` until JavaScript ran or 1.5 s passed. | The layout now uses anti-flicker only for pages whose edits contain DOM instructions (`app/layout.tsx`). Live edits are still fetched on every page. **Local LCP 11.2 s → 1.2 s.** |
| CLS revealed by that change | `<style jsx>` rules (testimonial carousel, nav, gallery, hero header) were not server-rendered in the App Router. Elements rendered unstyled, then the page shrank about 2,500px after hydration. | Added the styled-jsx registry from the Next.js CSS-in-JS guide (`app/registry.tsx`). CLS 0.158 → **0** (home, service, article). This also removes a flash of unstyled content sitewide. |
| HTML over 300 KB (8) | Service pages serialized each sibling service's **full article text** into the page for the "related services" cards | Cards now receive only url, title, description and keyword. Heaviest pages 500 KB → about 375 KB (about 48 KB gzipped). 9 pages remain over 300 KB uncompressed. That is their own long content rendered as HTML plus its RSC copy. Getting under 300 KB would mean rendering the article markdown on the server instead of in a client component, a larger refactor. |
| Unused JS (193 KB) | About 144 KB is GTM/gtag (third-party, now `lazyOnload`). About 70 KB is unused code inside React, framer-motion, GSAP and Lenis. | Further gains would come from lazy-loading below-the-fold homepage sections (recommended, not done). |
| TBT / Speed Index / TTI | Local mobile Lighthouse: SI 7.3 s, TTI 14.8 s. TBT 0.8–2.2 s (noisy here; other dev servers were running). A throttled real-browser test showed visible vs hidden `<main>` within noise (2.40 s vs 2.20 s). `content-visibility` was tried; it only helped about 10% and risks GSAP pin measurements, so it was not shipped. | Biggest remaining costs: ~3.8 s of script on a 35,000px animated page, and the hero video (~5 MB after load) |
| Image over 100 KB (1) | No file in `public/` is over 100 KB (largest 97 KB). The heaviest media is `hero.mp4` (5.8 MB) and `about.mp4` (4.4 MB). | Hero video now also skipped on 2G/3G (as before with Data Saver). **Recommended:** a ~720p mobile encode of both videos. Not done: ffmpeg isn't installed here, and running a downloaded binary was blocked. |
| 21 pages with TTFB over 1 s | Not reproduced: 0 of 481 live pages and 0 of 455 local pages took over 1 s (crawled from Pakistan to the US server). | Pages are static with 60 s revalidation (regenerated in the background). Slow responses are most likely the crawler hitting during a deploy or PM2 restart, or cold regenerations. Re-check with `scripts/verify-deploy.mjs --all` after deploy. |

Final local Lighthouse, homepage (mobile, 5-run median): score 68, FCP 1.2 s, **LCP 1.2 s**, CLS 0, SI 7.3 s, TTI 14.8 s, TBT 1.7 s.

## 11. Keyword map (S14) — placements

Each keyword was checked on its mapped URL in the rendered HTML (title, H1, H2, first paragraph, body).

| Keyword(s) | Target | Placement |
|---|---|---|
| application development company / usa / in usa (primary) | `/` | Already in title, H1 and first paragraph. Organization schema description now says "…company in the USA". |
| web and application development company | `/` | Services section intro |
| custom application development company | `/` | "Why choose" intro |
| best mobile application development company | `/` | FAQ question (and FAQPage schema). Phrased as a question, not a claim. |
| mobile application development company in USA, Android application development company, custom software development company, website and application development company, custom application development services | `/` | New paragraph in the USA section. Each phrase is a link to the matching service page (internal anchor text). |
| iOS mobile application development company | `/services/mobile-app-development` | Body sentence linking to the iOS, Android and cross-platform pages |
| custom web / progressive web application development company | `/services/web-application-development` | Intro paragraph; the PWA phrase links to the dedicated `/services/progressive-web-app-development` page to avoid cannibalization |
| cross platform application development company | `/services/cross-platform-app-development` | H2 |
| enterprise mobile application development company | `/services/enterprise-application-development` | Bullet (replaced a visible writer placeholder) |
| iot application development company | `/services/iot-development` | H2 |

**Not placed, on purpose:**
- **City keywords** (New York, Houston, Chicago, Los Angeles): the company is San Francisco-based and remote. Putting city phrases on the homepage would imply local offices. The right home for these is the city pages, but those 398 pages are noindex with unfilled writer notes. They need real, verified local content before they can rank.
- **"top" application development company / top mobile application development company**: an unsupported ranking claim.
- **Close variants** ("mobile application development company usa", "custom software development company in usa", "website application development company", "hybrid application development company", "internet of things application development company"): the placed phrases already cover them. Adding every exact variant would be keyword stuffing.

Also fixed: the visible writer placeholder "[Related capability links to be finalized in internal-linking pass]" on **23 service pages** (replaced on the enterprise page, removed on the other 22).

## 12. Screaming Frog summary (7 Dec 2026)

The Screaming Frog export was taken from the **live** site, so it doesn't reflect this branch. Every row was re-measured on a local production build of the branch (482 URLs, 455 indexable), using the same rules: pixel widths in Arial 20px/13px, H2 text duplicates across indexable pages, heading-level skips, `<img>` without `width`/`height`, and generic anchor text.

| Row (live count) | Cause | Fix | Branch now |
|---|---|---|---|
| Non-sequential H2 (340) | The hero form label "Get Started Today" was an `<h3>` between the H1 and the first H2 on every template page. | It is now a styled `<p>`: a form label, not a section heading. | 0 |
| Duplicate H2 (346) | Template "Explore Related Pages" (422 pages) plus repeated content headings ("Core Capabilities" ×27, "What Actually Drives the Cost" ×25, "What This Service Covers" ×21, "How We'd Decide for You" ×15, …). | The related-pages H2 is now "Related to {page topic}". The repeated content headings now name the page's subject (e.g. "Core Payroll Software Capabilities", "What Actually Drives the Cost of MVP Development"). Blog, case-study and ebook "keep reading" headings, and the legal pages' "Contact us", are now page-specific. | 2 (see below) |
| H2 over 70 characters (1) | The marketplace page's H2 showed raw HTML `<a name="leakage"></a>` as visible text. | `PageContent` turns the tag into the heading's `id`. The page's `#leakage` links now work; before, the anchor never existed. | 0 |
| H2 multiple (342) / readability | Not an error: long-form pages naturally have several H2s. Readability needs editorial rewriting, not a template change. | — | informational |
| Titles over 561px (12) | Titles were cut by character count, keeping "… \| Clickmasters". | New `limitSeoTitle()`: pixel-aware (≤558px) and ≤60 characters. It drops subtitle segments or the brand before using an ellipsis. Eight long resource titles were rewritten by hand. | 0 |
| Doubled word (found during the fix) | 26 solution pages had "… Development Development" in the title and H1. | Fixed in `content/solutions.ts`. | 0 |
| Images missing size attributes (69) | The logo (every page), homepage, hub-card and testimonial `<img>` tags. | Added intrinsic `width`/`height` (CSS still sets the rendered size). | 4 (see below) |
| Non-descriptive anchor text (3) | Bare "Go" links to `/technologies/golang/`. | Now "Golang". | 0 |
| Meta description / title length rows | Fixed in earlier passes (sections 9–10). | — | 0 |
| Structured data missing (39) | Fixed in pass 2 (every page has Organization + page JSON-LD). | — | 0 |

**Left as-is, on purpose:**
- **"Related to Custom ERP Development Company" on 2 pages.** `/services/erp-software-development` and `/solutions/erp-development` have the *same title* ("Custom ERP Development Company"). That is a keyword-cannibalization question: merge, canonicalize or retarget one page. It needs a business decision, not a heading tweak.
- **4 `/services` pages with `next/image fill` images.** These render without `width`/`height` by design and sit in fixed-height boxes, so they cause no layout shift (CLS measured 0).
- **3 URLs over 115 characters** (`/resources/hiring-developers/staff-augmentation-vs-dedicated-team-vs-outsourcing` and two others). Changing a URL needs a 301 and loses some link signal, for a warning-level gain. Not changed. If you want them shortened, add a redirect in `next.config.ts` and update internal links.
- **HTML over 300 KB (9 pages)** and **TTFB**: unchanged from section 10.

## 13. Page speed pass (7 Dec 2026)

The PageSpeed row (mobile: FCP 1.9 s, LCP 4.9 s, TBT 756 ms, SI 9.7 s, TTI 20.3 s; "Redirects 630 ms", "Unused JavaScript 193 KB") was measured on the **live** site, which doesn't have this branch's earlier LCP work yet.

Local Lighthouse, mobile homepage, branch build (median of 3 runs; lab numbers on this machine run higher than PageSpeed's):

| | Score | FCP/LCP | TBT | Speed Index | TTI | Main-thread work |
|---|---|---|---|---|---|---|
| Start of this pass | 63 | 1.2 s | 2.73 s | 7.9 s | 14.6 s | 14.4 s |
| After | **70** | **1.06 s** | **1.60 s** | **4.9 s** | **6.5 s** | **7.3 s** |

A service page (`/services/mvp-development`): score 72, LCP 1.08 s, SI 3.0 s, TTI 4.5 s. CLS is 0 throughout. Section layout is pixel-identical to before at 1440px and 412px.

**Changes**
- **Analytics timing** (`app/layout.tsx`). GTM, which loads GA4 and Clarity, now starts on the first interaction (scroll, tap, key, mouse move), or when the browser is idle 8 s after load. Before, it started right after `load`, and its ~1 s of script kept TTI out at 14–20 s. GTM, GA4 and Clarity are all still loaded; nothing was removed. **Trade-off:** a visitor who leaves within 8 s without scrolling, tapping or moving the mouse is not recorded.
- **Unused fonts removed.** Geist and Geist Mono were preloaded on every page but never used: the CSS uses "Inter" and "Playfair Display". That was two high-priority downloads competing with the LCP image, now gone.
- **Smooth scroll (Lenis)** is skipped on touch devices and with reduced motion. It only smooths mouse-wheel scrolling, but it ran a per-frame loop on phones for the life of the page, and its cleanup never stopped that loop. On desktop it now runs on GSAP's ticker.
- **About counters** tween a number and write `textContent`. The old code read `innerText`, which forces a layout on every animation frame.

**Tried and rejected:** wrapping homepage sections in `<Suspense>` to split hydration. React's server renderer then moved those sections into `<div hidden>` segments that are revealed by script. That causes extra full-page relayouts, and it hides homepage text from non-JS crawlers. Reverted.

**Not fixable in code (server / assets)**
- **"Redirects 630 ms":** the test was run against `http://`, so the first hop is http→https. Test with `https://clickmastersapplicationdevelopment.com/`. `http://www` currently takes **two** hops; the one-hop nginx config is in `docs/DEPLOYMENT.md` (TLS section). After the www certificate is fixed, adding `preload` to HSTS and submitting the domain at hstspreload.org removes the http hop for real visitors too.
- **Page weight on mobile:** `hero.mp4` (5.8 MB) and `about.mp4` (4.4 MB) are most of the homepage's bytes. They already load only after `load`, and not on Data Saver or 2G/3G. A 720p mobile encode (target ≤ 1.5 MB) is the biggest remaining win. It could not be produced here because ffmpeg isn't available.
- **Unused JavaScript (193 KB):** about 140 KB of this is GTM/gtag (third-party). The rest is unused code inside React, GSAP and framer-motion.
- **Remaining TBT:** mostly a single style/layout pass during startup, plus React hydration of the 35,000 px animated homepage. Reducing it further means simplifying the page's animation/hydration design, which is a design decision.
- **TTFB / global latency:** a CDN in front of nginx (e.g. Cloudflare, caching `/_next/static/*` and images at the edge) would cut connection and redirect time for visitors far from the US server.
- **Fonts:** "Inter" and "Playfair Display" are named in the CSS but never loaded, so visitors see their system font. Loading them would match the intended design, but adds about 50–100 KB. That's a design decision; not changed.

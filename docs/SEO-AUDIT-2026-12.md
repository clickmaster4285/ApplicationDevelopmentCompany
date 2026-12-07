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
- The Organization is defined only on the homepage. Existing `Service` schemas on /services and service pages already point to it by `@id`.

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
2. **Other trust figures** (not part of this audit, left unchanged): 150+ projects, 120+ clients, founded 2014 / 12+ years (`lib/company.ts`), "98% Client Satisfaction" and "24/7 Support Available" (`SpiralGallery.tsx`). Confirm or remove.
3. **Template portfolio items** with the same origin as the fake offices: "Auto Motive" ($3.8B AUM, 99.997% uptime) and "NexusEdu" (98% retention, NPS 87) on the homepage and /case-studies. Confirm they are real clients, or replace them.
4. **City pages** (398, all noindex): the FAQ answers and local-data sections are unfilled writer notes. They aren't shown as visible FAQ text, but they are present in the page's serialized data. Fill them with verified information or keep the pages noindex.
5. **Resource hubs** with 1–2 guides (`application-development`, `checklists`): merge or keep.
6. **Analytics loading strategy** and the **CMS anti-flicker** setting (§6).

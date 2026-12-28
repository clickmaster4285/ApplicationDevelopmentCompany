# Web Development service pages: SEO audit and content improvement (28 Dec 2026)

**Pages:**

| Page | URL |
| --- | --- |
| Web Application Development | `/web-development/web-application-development` |
| Frontend Development | `/web-development/frontend-development` |
| Backend Development | `/web-development/backend-development` |
| Full-Stack Development | `/web-development/full-stack-development` |

**How the audits were done:**
- **Independent audits.** Each page was audited by a separate agent with no editing rights, before and after the changes. The rubric was technical 20, on-page 20, content 25, intent and keywords 15, internal linking 10, UX/accessibility/conversion 10.
- **Before the changes:** the agents audited the dev server (`localhost:3000`) and researched competitors.
- **After the changes:** the agents audited the production build (`next start`, port 3105).
- **Lighthouse 12** was run on the production build.
- **Browser checks** were scripted in headless Chrome: CTAs, FAQ, layout at 390, 768 and 1440 px.

No search volumes or ranking data were available. None are claimed, and no Search Console data is configured.

## 1. Scores

| Page | Initial | Final | Main improvements | Remaining issues |
| --- | --- | --- | --- | --- |
| Web Application | 80 | 86 | Title and H1 now lead with "web application development services"; new architecture and features sections; security and scalability; 5 new FAQs; different case-study facts; layer content handed to the sibling pages | No engagement-model section, no visuals, OfferCatalog adds little |
| Frontend | 78 | 88 | Technologies by role; design-to-code section; problems and fixes table; responsive and mobile-first; less-JS and lazy-loading practices; frontend-specific process; first project evidence; new FAQs | Generic H3s ("Cost drivers"), no visuals, page-template boilerplate |
| Backend | 79 | 87 | Services lead with custom server-side work; architecture, database and API sections; wider security checklist (sessions, CORS/CSRF, least privilege, security logging); mobile backends; new FAQs | Overlap with the thin `/services/api-development/` page; `/services/web-development` competes with the pillar |
| Full-Stack | 81 | 88 | End-to-end architecture decisions; security, performance and scalability by layer; database and API card; architecture and comparison FAQs; full-stack-specific case-study facts | Secondary keywords used once each, no visuals, shared FAQ structure |

The final scores come from the post-change audits. A last batch of fixes from those audits (listed in section 7) was applied afterwards and re-verified, but the pages were not re-scored.

**Initial category scores**

| Page | Tech | On-page | Content | Intent | Links | UX |
| --- | --- | --- | --- | --- | --- | --- |
| Web App | 18 | 16 | 18 | 12 | 8 | 8 |
| Frontend | 18 | 16 | 19 | 12 | 9 | 4 |
| Backend | 18 | 16 | 20 | 12 | 9 | 6 |
| Full-Stack | 18 | 15 | 18 | 12 | 9 | 9 |

**Final category scores**

| Page | Tech | On-page | Content | Intent | Links | UX |
| --- | --- | --- | --- | --- | --- | --- |
| Web App | 18 | 17 | 21 | 13 | 9 | 8 |
| Frontend | 18 | 18 | 22 | 13 | 9 | 8 |
| Backend | 17 | 18 | 22 | 13 | 9 | 8 |
| Full-Stack | 18 | 18 | 21 | 13 | 9 | 9 |

## 2. Main issues found in the initial audit

- **Content gaps:**
  - Web Application: no architecture or features section.
  - Frontend: no technologies-by-role, UI implementation or problems section, and no project evidence.
  - Backend: database and architecture coverage was thin.
  - Full-Stack: no cross-stack security, performance or architecture section.
- **Cannibalization.** The same three case studies and facts appeared on several pages, and FAQ answers were copied word for word between pages. The Web Application page listed every layer as its capabilities, which is the Full-Stack page's subject.
- **Unsupported claims:**
  - "Many clients use a mix of both"
  - "training included"
  - "no licence fees"
  - "checked on every build"
  - "rehearsed migration … rollback plan … training"
  - "14 separate apps replaced by one system" (the source says "14 disjointed apps")
  - repository ownership "from the first commit" and "from day one" (stronger than `content/about.ts`)
- **On-page.** The Web Application title targeted "company" rather than "services". Secondary keywords were missing from the visible copy. The first H2 on each page was the hero side box. Lighthouse flagged the link text "Go" on the Backend page.
- **Conversion.** Hero CTAs used the same generic wording ("Book a Scoping Call" or "Get a Free Project Estimate") and there was no CTA mid-page. On a 390 px phone the hero CTA fell below the first screen.
- **Accessibility.** Collapsed FAQ answers stayed focusable and were read aloud.

## 3. Hero and CTAs

| Page | Primary CTA | Secondary CTA (kept) |
| --- | --- | --- |
| Web Application | Discuss Your Web Application | See What We Build |
| Frontend | Start Your Frontend Project | See Our Frontend Services |
| Backend | Discuss Your Backend Requirements | See Our Backend Services |
| Full-Stack | Start Your Full-Stack Project | See Our Full-Stack Services |

**Where the CTAs go.** All primary CTAs, the new mid-page CTA and the closing CTA link to `#estimate`. That section holds the page's existing `ContactForm`, which posts to `/api/contact` and reports a page-specific `form_id`. No new routes were created.

**Browser test results:**
- At 390, 768 and 1440 px, clicking the hero CTA brings the form into view.
- There is no horizontal overflow and there are no JS errors.
- On a 390×844 phone the hero CTA now ends at 748–816 px, previously 848–893 px. This came from mobile-only spacing and font-size changes to the hero paragraph.
- The form was **not** submitted, because that would create a real lead.

**Hero copy:**
- Each page has its own paragraph, using its own keyword variants: "web application development company", "frontend development company … custom, responsive", "backend development company … custom server-side", "full-stack development company".
- The Backend hero's "boring in the best way" was replaced with concrete examples.
- The side-box heading is now a `<p>`, so the first H2 on each page is real content.

## 4. Content added, improved or removed

- **Web Application:**
  - **Added:**
    - "How a web application is built and delivered": SPA, server-rendered, hybrid and PWA, each with when it fits and the trade-off.
    - "Custom features and integrations business web apps need": 10 features, each with the decision it requires.
    - Security and scalability cards: application security, data protection, scalability, speed and accessibility, regulated data.
    - FAQs on cost, build vs buy, security, scaling and changing scope.
  - **Removed:** the layer-by-layer capabilities list, now covered by the Frontend, Backend and Full-Stack pages.
- **Frontend:**
  - **Added:**
    - "Frontend technologies and the job each one does".
    - "From design file to a working, consistent interface".
    - "Common frontend problems and how we fix them".
    - Project evidence: an e-commerce service console and a telehealth patient portal, with facts copied exactly from the case studies.
    - A six-stage frontend process: design review, component planning, implementation and API integration, testing and accessibility, performance, launch.
    - Performance practices for reducing JavaScript, lazy loading and fonts.
    - FAQs on choosing a framework, mobile, accessibility, what to prepare, and team extension.
- **Backend:**
  - **Added:**
    - A custom backend and business logic card, placed first.
    - Backends for mobile apps.
    - "Backend architecture: how a request moves through the system".
    - "Database development and management": relational vs document, modelling, integrity, indexing, transactions, migrations, backups.
    - "API development inside a backend": OpenAPI, RFC 9457 errors, scopes, pagination, versioning, idempotency.
    - Four more security controls.
    - Kubernetes and Terraform in the technology table.
    - FAQs on SQL vs NoSQL, mobile backends, backend vs API development, and taking over a backend.
  - **Removed:** three engineering cards whose content now has its own section.
- **Full-Stack:**
  - **Added:**
    - A database, API and integration engineering card.
    - "End-to-end application architecture, decided once" (7 decisions).
    - "Security, performance and scalability across the stack" (5 layers × 3 concerns).
    - Use cases rewritten around why every layer moves together.
    - FAQs on full-stack vs web application development and on choosing an architecture.
    - MERN and MEAN explained.
- **All four pages:**
  - Unsupported claims were removed or reworded to match `/process`, `/about`, `/about/security` and the pillar copy.
  - IP wording now says "assigned to you on payment", with repositories and cloud accounts "in your name where possible".

## 5. Keyword strategy

| Page | Primary | Secondary | Intent boundary |
| --- | --- | --- | --- |
| Web Application | web application development services | web application development; custom web application development; web application development company; scalable web applications | The product: workflows, features, integrations |
| Frontend | frontend development services | frontend development company; custom and responsive frontend development; React frontend development | The interface: browser, accessibility, rendering performance |
| Backend | backend development services | backend development company; custom backend development; server-side development | The server side: logic, data, APIs, jobs. API-only projects go to `/services/api-development/` |
| Full-Stack | full-stack development services | full-stack development company; full-stack web development; full-stack application development | How the engineering is organized: one team across every layer |

**Competitor observations.** The initial audits looked at ScienceSoft, Toptal, Fresh Consulting, Imaginovation, Velvetech, Netguru, Cleveroad, Shakuro, Vention, MindK, Innowise and Pulsion. The gaps they found and this work addressed: architecture sections, features, design handoff, problems and solutions, database depth, and security across the stack. Pricing tables, ratings and certifications were deliberately not copied, because site policy rules them out.

## 6. Metadata, schema and linking

- **Metadata:**
  - The Web Application title is now "Web Application Development Services | ClickMasters".
  - Its description is "Custom web application development for US businesses: portals, dashboards and workflow systems with the features, integrations and security they need." The `content/services.ts` entry was synced to match.
  - The other three titles were unchanged; they already led with their primary keyword.
  - All four pages keep unique titles and descriptions, a self-referencing canonical and `index, follow`.
- **Schema:**
  - One graph per page: WebSite, WebPage, Service (provider is the Organization) and BreadcrumbList. There is no FAQPage or rating markup.
  - `isRelatedTo` now links each page to its relevant siblings and the API page.
  - WebPage `inLanguage` is "en", matching WebSite and `<html lang>`.
- **Internal linking:**
  - Each page links contextually to the pillar and to the siblings named in the brief.
  - Backend points API-only work to `/services/api-development/`.
  - Web Application links to workflow automation, Stripe, the build-vs-buy framework and the custom-vs-off-the-shelf blog post.
  - Every internal link on every page returns 200 (181–204 per page), and every external reference returns 200.
- **Cost guide:** `/cost/web-application-development-cost/` is still not linked. It shows price ranges that have not been verified.

## 7. Fixes after the final audit

- **Repository and IP wording** aligned with `content/about.ts`.
- **Backend:**
  - "never breaks" became "does not break".
  - "every rule" became "the business rules".
  - "Most serious API weaknesses" became "Several of the most serious".
  - An FAQ question was renamed.
- **Web Application:**
  - Its positioning row no longer says "interface to database", which collided with the Full-Stack H1.
  - "custom web application development" and "scalable web applications" now appear in the body.
  - The duplicate prototype output was removed.
- **Frontend:** "React frontend development" is now a service heading.
- **Full-Stack:** "Full products we have delivered" became "Full-stack projects we have delivered".
- **All four pages:** `inLanguage` aligned.

## 8. Technical and performance

**Shared components changed:**
- **`FAQAccordion`** now animates with CSS instead of framer-motion. Collapsed answers are `inert`. The look and props are unchanged. It was checked on these four pages and on `/software-development/saas-development`.
- **`ServicePageParts`** has a new `InlineCta` export.

**Effect of the accordion change:**
- The ~136 KiB framer-motion chunk no longer loads on these pages.
- Total transfer dropped from 1,144–1,208 KiB to 1,101–1,111 KiB.

**Lighthouse, production build:**
- Accessibility, best practices and SEO are 100 on all four pages, mobile and desktop.
- Backend SEO went from 92 to 100 once the "Go" link text was fixed.
- Desktop performance is 87–95. CLS is 0 on every page.

**Mobile performance is noisy on this machine.** Identical runs varied by up to 25 points. Medians of 3 runs after the changes: performance 52–65, LCP 3.7–5.9 s, TBT 1.2–1.6 s. A single run before the changes gave 48–63.

No improvement in the mobile score is claimed. Most of the blocking time comes from the shared site shell (navigation, footer, hydration), which also shows on other service pages. It needs a separate, site-wide performance task.

**Build and checks:**
- `tsc --noEmit`, ESLint and `next build` are clean. The only build warning is the existing workspace-root notice.
- Each old `/services/*` URL redirects in a single 301 hop, with the query string kept.
- Every page is in `sitemap_services.xml`.

## 9. Remaining issues and recommendations

1. **Mobile performance across the site:** Total Blocking Time from the shared layout. This is a separate project.
2. **`/services/api-development/`** is a thin legacy template. The Backend page's API section is deeper and may rank for API queries. Rebuild that page.
3. **`/services/web-development`** ("Web Development Company") competes with the `/web-development` pillar. Retitle it as a custom-website page or consolidate the two.
4. **No visuals.** An architecture diagram per page, with alt text, and page-specific OG images.
5. **Template boilerplate.** The hero stats, "Helpful to include", "Cost drivers" and the cost/IP/after-launch FAQ topics repeat across pages, worded differently but with the same structure.
6. **E-E-A-T.** There is no named author or reviewer. Each case study appears on two or three pages, with different facts on each.
7. **Not yet verified:** a real form submission, and the live deployment.
8. **Mobile sticky CTA.** Not added, to avoid overlapping the form and the footer. Mid-page and closing CTAs are there instead.

## 10. Files changed

- `components/services/WebApplicationDevelopmentPage.tsx`
- `components/services/FrontendDevelopmentPage.tsx`
- `components/services/BackendDevelopmentPage.tsx`
- `components/services/FullStackDevelopmentPage.tsx`
- `components/services/ServicePageParts.tsx` (new `InlineCta`)
- `components/shared/FAQAccordion.tsx` (CSS animation, `inert`)
- `content/services.ts` (Web Application meta)

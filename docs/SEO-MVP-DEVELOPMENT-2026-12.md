# MVP Development page: audit, rewrite and URL migration (Dec 2026)

Branch: `fix/seo-audit-2026-12`. Fourth page in the series, after custom, enterprise and SaaS development.

- Old URL: `https://clickmastersapplicationdevelopment.com/services/mvp-development`
- New URL: `https://clickmastersapplicationdevelopment.com/software-development/mvp-development`

Sections A–C were written before any code changed. They are the documented strategy the implementation follows.

## A. Initial audit findings (23 Dec 2026)

### Live page (fetched 23 Dec 2026)

- **Status:** 200 on the apex (nginx, prerendered). `http://` gets a 301 to `https://`.
- **www is broken at the server:**
  - `http://www…` gets a 301 to `https://www…/services/mvp-development`.
  - That HTTPS request fails the TLS handshake (`SEC_E_WRONG_PRINCIPAL`), meaning the certificate does not cover `www`.
  - The app's www → apex rule can therefore never run over HTTPS. This affects the whole site and needs an nginx or certificate fix.
- **New URL:** `/software-development/mvp-development` returns 404 today, as expected before deployment.
- **Title:** "MVP Development Company | Clickmasters". The template trims the CMS title "…Launch in 12 Weeks…".
- **Meta description:** cut off with an ellipsis in the HTML. It also promises "10–14 week builds" and "billing included at launch".
- **Canonical and og:url:** both the old `/services/` URL.
- **H1:** "MVP Development Company". Body sections are H3s under a single H2, so the outline is flat.
- **Template leak in the hero:** "Commercial/Transactionalmvp development company", an internal intent label run into the keyword with no space.
- **Unverified badges from the shared template:**
  - 4.9/5 Rating
  - 98% Retention, 98% Satisfaction and 98% Success Rate (three labels for one number)
  - 24/7 Support
  - "Enterprise Security"
  - "4.9" and "100+" on the related cards
  - "500+ clients" does **not** appear on the live page. 120+ clients and 150+ projects do, and both are verified in `lib/company.ts`.
- **Placeholders in the repository content** (`content/services.ts`):
  - `[Trust bar: MVPs launched · median weeks-to-first-revenue (if real) · founder reviews]`
  - The "Recent MVPs" section, which asks the writer for "2–3 case studies … real traction metric"
  - `[Form] [Calendar embed]`
  - The live template hides the bracketed lines, but the "Recent MVPs" heading has no content behind it.
- **Pricing and timeline claims, with no approved source:**
  - Scoping sprint "$3K–$6K fixed"
  - Build "$40K–$120K", "most land $50K–$80K"
  - Post-launch "$8K–$20K/month"
  - "10–14 weeks from kickoff"
  - Phase lengths of 1 / 1–2 / 8–10 weeks
  - The FAQ says "8–10 for the truly disciplined", which contradicts 10–14.
  - The CTA promises a "fixed quote within 48 hours".
- **Internal contradiction:** the site's own MVP cost guide (`/cost/mvp-development-cost/`) says "credible MVPs land $25K–$75K in 8–14 weeks", which disagrees with the page. Its own production note says the ranges should "mirror the hand-written service pages". Neither set is business-confirmed.
- **Other claims:**
  - "Payments live at launch" for every MVP. This is wrong as a rule: an MVP testing usability or demand does not need billing.
  - "Pragmatic multi-tenancy" for every MVP. Same problem.
  - "90-day transition support … in the contract" is unverified.
  - "Diligence-ready is a deliverable" and "exactly what good investors want to see" are investor-readiness claims.
  - "Founders describe this meeting as…" is a testimonial-style claim with no source.
- **Schema:** FAQPage (FAQ rich results are now limited to government and health sites), Service, BreadcrumbList.
- **CTAs:** seven different wordings. The "Book an MVP Scoping Call" section links away to /contact. The form is the shared one at the bottom.
- **Footer inconsistencies:** a +44 UK number and several city names. These are site-wide and out of scope.

### Repository

- Rendered by `app/services/[slug]/page.tsx` from the `content/services.ts` entry, using the generic HeroHeader, Markdown body, FAQSchema and related-card template.
- The sitemap (`app/sitemap_services.xml`) is built from the entry's `url`.
- **References to the old URL:** about 90 across 15 files.
  - Most are in `content/cost.ts` (54), `content/services.ts` (10) and `content/industries.ts` (5).
  - Plus the pillar, the mega menu (`lib/pillars.ts`), the home services grid, the SaaS and custom pages, the Insights and Industries pillars, and `lib/content-dates.json`.

### Claims check

| Claim | Evidence | Decision |
|---|---|---|
| Since 2014, 150+ projects, 120+ clients | `lib/company.ts`, business-confirmed | Keep |
| A reply within 24 hours | `lib/company.ts`, /contact, About page commitment | Keep |
| NDA before detailed requirements | About page: "An NDA when you need one" | Keep |
| A free, written quote with milestones and expected timeline | About page commitment | Keep, in those words |
| Client owns code and IP | /about/security FAQ: "You do, from day one, assigned on payment" | Keep as "assigned to you under the contract" |
| Post-launch maintenance | `/services/software-maintenance-support/` service exists | Keep as an option, with no SLA |
| 4.9/5, 98%, 24/7, "Enterprise Security" | None | Not shown on the new page; template-wide decision flagged |
| $3K–6K, $40K–120K, $50K–80K, $8K–20K/month | None; contradicts the cost guide | Removed; flagged |
| 10–14 weeks, 8–10 weeks, phase lengths, quote in 48 hours | None | Removed; flagged |
| 90-day transition support | None | Removed; handover documentation kept as a deliverable |
| Investor-ready / diligence-ready | None | Replaced with technical due diligence preparation as an optional deliverable, with no promise about investors |
| Recent MVP case studies | None published; the 3 case studies are not MVP engagements | Section replaced with clearly labelled illustrative scenarios |

## B. Keyword research and mapping

No search volume or difficulty data was available from a reliable public source, and none is invented here. Priority is judged from SERP format (who ranks), commercial value and fit with the service.

**SERP observations (23 Dec 2026, web search):**
- "MVP development company" and "MVP development services" are won by agency service pages: ScienceSoft, Toptal, Netguru, Intellectsoft, MindK, Purrweb, Selleo, BairesDev, plus listicles. This is commercial intent, and a service page can win it.
- "Minimum viable product development" and "MVP software development" rank informational guides (Wikipedia, Atlassian, NN/g, Shopify). These are mixed intent: cover them in the definition section.
- Cost and timeline queries rank cost guides and calculators. "SaaS MVP" and "AI MVP" rank vendor blog guides with recurring themes: auth, billing and tenancy for SaaS; evaluation and model cost for AI.

| Keyword | Intent | Priority | Target page | Placement | Reason |
|---|---|---|---|---|---|
| MVP development company | Commercial | **Primary** | This page | Title, H1, meta, first paragraph, vendor section | Service pages rank; highest buying intent |
| MVP development services | Commercial | High | This page | Eyebrow, services H2, schema name | Same SERP as the primary |
| minimum viable product development | Mixed | High | This page | Definition H2 and lead | Spelled-out variant; definitional SERP |
| MVP software development | Mixed | Medium | This page | Definition and architecture copy | Guides rank; supports topical depth |
| startup MVP development / MVP development for startups | Commercial | Medium | This page | Audience section | Founder audience |
| MVP app development, mobile app MVP, MVP web development | Commercial | Medium | This page | Project-type cards linking to web and mobile pages | Platform sub-intents |
| MVP product development / MVP product strategy | Mixed | Medium | This page | Discovery section | Discovery depth |
| MVP development process | Informational | Medium | This page | Process H2 | Every competitor has a process |
| custom MVP development | Commercial | Low | This page | No-code vs custom FAQ | Natural variant only |
| MVP vs prototype vs proof of concept | Informational | Medium | This page | Definition table | Competitor gap |
| SaaS MVP development | Commercial | Low here | SaaS page owns "SaaS development"; this page has one card | Project-type card linking to SaaS | Avoids cannibalizing the SaaS page |
| AI MVP development | Commercial | Low | This page has one card linking to AI application development | Project-type card | Sub-intent |
| marketplace MVP development | Commercial | Low | This page card linking to /solutions/marketplace-development/ | Project-type card | Existing solution page |
| MVP development cost | Commercial-informational | Secondary here | `/cost/mvp-development-cost/` owns it | Cost section H2 and link | Avoid two pages competing |
| MVP development timeline | Informational | Secondary | This page | Cost and timeline section, FAQ | No promised figure |
| MVP development agency | Commercial | Low | This page | Not targeted separately | Synonym of the primary |

**Chosen primary:** "MVP development company".
**Supporting group:** MVP development services, minimum viable product development, MVP software development, startup MVP development, MVP development process.

### Keyword ownership across the cluster

| Page | Owns | This page must not |
|---|---|---|
| `/software-development` | software development services | Be a generic software page |
| `/software-development/custom-software-development` | custom software for one organization's workflows | Target internal-tool builds beyond one card |
| `/software-development/enterprise-software-development` | multi-department systems, governance, integration | Discuss enterprise architecture beyond one pilot card |
| `/software-development/saas-development` | SaaS development company; tenancy, billing, SaaS lifecycle | Repeat tenancy or billing depth; it links instead |
| `/services/software-product-development/` | software product development company; the whole lifecycle | Claim long-run product ownership; it links for "after the MVP" |
| **`/software-development/mvp-development`** | MVP development company; validation, scope, prototype, first release, learning | — |

## C. Competitor research

Seven ranking service pages were reviewed. BairesDev and Koombea refused automated fetches. Competitor wording was not copied.

| Competitor | Process | Pricing | Timeline | Strength | Weakness |
|---|---|---|---|---|---|
| [ScienceSoft](https://www.scnsoft.com/software-development/mvp/services) | 9 steps | Ranges by platform | 2–6 months | PoC vs prototype vs MVP section, cooperation models | Generic tech lists |
| [Toptal](https://www.toptal.com/services/technology-services/mvp-development-services) | 4 + 7 phases | None | 2–3 months | MoSCoW, story mapping, low-code vs full code | Contradictory "#1" claim |
| [Netguru](https://www.netguru.com/services/mvp-development-services) | 6 steps | None, refuses before scoping | Case studies of 5–13 weeks | Riskiest-assumption mapping; modular monolith, no early microservices; analytics before launch | — |
| [Intellectsoft](https://www.intellectsoft.net/services/mvp-development) | 5 steps | None | None | Enterprise logos | Thin technical content |
| [MindK](https://mindk.com/services/mvp-development) | 5 steps | $50K–$150K+ | 5 weeks–6+ months | FAQ on IP and NDA | Conflicting savings claims |
| [Purrweb](https://www.purrweb.com/services/mvp-development/) | 6 steps | Most transparent; internally inconsistent | 3–4 months vs 2–3 | Types of MVP, vs in-house vs freelancer | Conflicting figures |
| [Selleo](https://selleo.com/mvp-development-company) | 3 week-mapped phases | None | 6+ weeks | "What you validate first" | Stat counters render "0+" |

**Table stakes** (covered by most competitors):
- A named process covering discovery, prioritization, prototype, build, QA, launch and iteration
- PoC vs prototype vs MVP
- Cost drivers or ranges
- Timeline drivers
- Tech stack
- FAQ on IP, NDA, cost, timeline, no-code and scope changes

**Gaps a technically honest page can win:**
1. **Success criteria decided before the build:** the riskiest assumption, the metric and the threshold. Only Netguru and Selleo touch this.
2. **What to fake, buy or build:** concierge or manual operations, Wizard-of-Oz, off-the-shelf auth and billing. Nobody covers this well.
3. **Right-sized architecture:** what an MVP needs now vs later, and which shortcuts are safe and which create debt. Only Netguru covers it.
4. **The MVP-to-product transition:** harden vs rewrite, a debt register, scaling triggers.
5. **Cost drivers explained by cause, not inconsistent price ranges.**
6. **AI MVP specifics:** an evaluation set, cost per call, a human fallback.
7. **When not to build an MVP yet:** a landing-page test, a prototype or a concierge test may be enough.
8. **Consistency:** every competitor's figures contradict themselves somewhere. This page gives no figure it cannot stand behind.

### Content outline (the plan the implementation follows)

1. Hero with the primary keyword in the H1, verified stats only, and a "what a scoping call gives you" card
2. What MVP development means: MVP vs prototype vs PoC vs full product
3. Start with the riskiest assumption: the assumption types and how each is tested
4. Product discovery and scope: build, fake or defer
5. Design and prototyping
6. MVP project types we build: web, mobile, SaaS, marketplace, B2B portal, internal tool, AI, enterprise pilot
7. Right-sized architecture: what an MVP needs now, and what can wait
8. MVP development process: 10 stages, each with what happens, what you receive and why it matters
9. Deliverables
10. After launch: measure, decide, then grow, hand over or stop
11. Who it is for: six audiences
12. Cost and timeline: drivers with no unverified figures; links to the cost guide
13. Example scenarios, clearly labelled as illustrative and not client projects
14. Before you hire: preparation and vendor questions
15. Form: "Plan your MVP"
16. FAQs
17. Related

## D. Content improvements

| Old page | New page |
|---|---|
| Flat outline: body sections were H3s under one H2 | 15 H2 sections and 68 headings, with no level skips |
| No definition beyond the first sentence | Definition, plus a PoC vs prototype vs MVP vs full product table, "why fewer features" and "when an MVP is not the next step" |
| — | "Start with the assumption" table: problem, value, willingness to pay, feasibility and reach, each with a test and a signal |
| Scope advice only in passing | Discovery cards plus a "Build, fake or defer" table |
| One line about a design sprint | Design and prototyping section: flows, wireframes, usability testing, scope refinement |
| — | Eight MVP project types (web, mobile, SaaS, marketplace, B2B portal, internal tool, AI, enterprise pilot), each linking to the service that covers it in depth |
| "Payments live at launch" and "pragmatic multi-tenancy" as rules for every MVP | Right-sized architecture table: what an MVP usually needs now vs later. Payments and tenancy only where the product needs them. |
| 5 process steps with fixed week counts | 10 stages, each with what happens, what you receive and why it matters. No durations. |
| — | Deliverables table (10 items) |
| "Three exits" with unverified 90-day support | After-launch section: measure, talk to users, decide, MVP to product, ongoing work or handover, scaling |
| One paragraph of audiences | Six audience cards |
| Unverified price ranges | No prices (business decision): a cost and timeline drivers table (10 factors), the verified written-quote commitment and a "Get Your MVP Quote" CTA |
| "Recent MVPs" placeholder | Four scenarios labelled "Illustrative" in the section kicker, the lead and on each card, plus an honest note that no MVP case study is published yet |
| — | Preparation checklist and "ask every vendor" table |
| CTA linked away to /contact | On-page form (`formId=mvp_development_scoping`), with the NDA option stated; final CTA "Send Us Your MVP Idea" |
| 7 FAQs, some with unverified claims | 8 FAQs, including "Does every MVP need payments?" and an honest answer on investor readiness |

## E. Verified claims retained

- Building software since 2014; 150+ projects delivered; 120+ clients served (`lib/company.ts`).
- A reply within 24 hours (`lib/company.ts`, About page).
- An NDA before detailed requirements (About page commitment).
- A free written quote with what is included, the milestones and the expected timeline (About page commitment).
- Code and IP assigned to the client (/about/security FAQ). Worded as "assigned to you under the contract".

## F. Unsupported claims removed or flagged

- **Removed from this page:**
  - $3K–$6K scoping sprint; $40K–$120K build; "most land $50K–$80K"; $8K–$20K/month
  - 10–14 weeks; 8–10 weeks; the phase durations
  - A fixed quote "within 48 hours"
  - 90-day transition support
  - "Diligence-ready is a deliverable" and "what good investors want to see"
  - "Founders describe this meeting as…"
  - "Payments live at launch" as a universal rule
  - The "Recent MVPs" placeholder and the trust-bar placeholder
- **Not shown on the new page; still in the shared template elsewhere:** 4.9/5, the 98% figures, 24/7 Support and "Enterprise Security".
- **Flagged for business confirmation** (see §O):
  - Scope changes agreed in writing with their price and timeline effect
  - Usability testing with target users as a standard step
  - The deliverables list
  - Work with existing code, starting with a code review

## G. Internal links

- **From the new page:** 46 unique internal URLs checked in the main content, all 200 with no redirect.

| Source section | Destination | Anchor | Reason |
|---|---|---|---|
| Definition | `/software-development` | software development services | Parent pillar |
| Discovery | `/resources/product-management/product-discovery-validating/`, `/resources/product-management/prioritization-frameworks/` | product discovery and validation; prioritization frameworks | Discovery depth |
| Design | `/resources/ui-ux-design/prototyping-fidelity/`, `/resources/ui-ux-design/usability-testing-on-a-budget/`, `/services/ui-ux-design/` | choosing prototype fidelity; usability testing on a budget; UI/UX design | Design cluster |
| Project types | web app, mobile app, SaaS, marketplace, customer portal, custom, AI, enterprise pages | "See … development" | Sends sub-intents to the page that owns them |
| Project types | `/technologies/react-native/`, `/technologies/flutter/`, `/resources/ai-development/how-to-evaluate-llm-outputs/` | React Native; Flutter; how to evaluate LLM outputs | Technical depth |
| Architecture | Next.js, Node.js, Python, PostgreSQL, AWS technology pages | technology names | Stack |
| Process | `/process` | how we run projects | Process page |
| After launch | `/resources/product-management/product-analytics-stack/`, `/resources/product-management/the-mvp-trap/`, `/resources/software-engineering/technical-debt-registers/`, `/services/software-product-development/`, `/services/software-maintenance-support/` | product analytics stack; the MVP trap; technical debt register; software product development; maintenance and support | Life after the MVP; hands the product lifecycle to its owning page |
| Who | `/industries/startups/`, `/resources/hiring-developers/fractional-cto/` | software for startups; fractional CTO | Audience |
| Cost | `#plan` (CTA), `/frameworks/build-vs-buy/`; cost guide only in related guides | Get Your MVP Quote; build vs buy framework | No prices on the page (business decision); the cost guide still owns "MVP development cost" |
| Scenarios | `/case-studies` | case studies | Honest evidence pointer |
| Vendor questions | IP protection, onboarding an external team | descriptive | Trust |
| FAQ | cost guide, low-code vs custom, contract stack, technical due diligence | descriptive | Supporting answers |

- **Inbound links updated to the new URL:** every reference in 15 files.
  - The pillar card, the mega menu and "I need…" table (`lib/pillars.ts`), the home services grid (`AppServices.tsx`).
  - The Insights and Industries pillars.
  - The SaaS page (4 links, including its JSON-LD `isRelatedTo`) and the custom page.
  - Cost guides (`content/cost.ts`), services siblings, industries, solutions, technologies, resources and ebooks.
  - Every inbound page tested links to the new URL and none to the old one.

## H. New URL implementation

- **Route:** `app/software-development/mvp-development/page.tsx`. It is static, renders `MvpDevelopmentPage`, and metadata goes through `withEditedSeo`.
- **Consistency with the site architecture:** custom, enterprise and SaaS already live under `/software-development/`, the pillar lists MVP as a child, and `generateStaticParams` in `app/services/[slug]` only builds entries whose URL starts with `/services/`. So there is no route conflict.
- **Breadcrumb:** Home › Software Development › MVP Development, both visible and in JSON-LD.
- **Sitemap:** `sitemap_services.xml` takes the new URL from the `content/services.ts` entry. The old URL is gone.

## I. Old URL redirect verification

| Check | Result | Status |
|---|---|---|
| New URL | 200 | Verified locally; needs production |
| Old URL | 301 → `/software-development/mvp-development`, one hop | Verified locally |
| Old URL + query | 301, query kept | Verified locally |
| Old URL via www (Host header) | 301 → `https://clickmastersapplicationdevelopment.com/software-development/mvp-development`; never localhost | Verified locally with curl |
| www over HTTPS in production | **The TLS certificate does not cover www** (`SEC_E_WRONG_PRINCIPAL`), so the app rule is never reached | Needs a certificate or nginx fix (site-wide) |
| Old URL + trailing slash | 308 → 301, two hops, the same as the other migrated pages; one hop needs an nginx rule | Verified locally |
| Loops | None; the destination is a static 200 route | Verified locally |

## J. Metadata and schema changes

- **Title:** "MVP Development Company for Startups | ClickMasters" (51 characters). Before it was "MVP Development Company | Launch in 12 Weeks | Clickmasters", which carried an unverified promise.
- **Description (159 characters):** "MVP development company for US founders: discovery, prototyping and a focused first release that tests your riskiest assumption with real users. Code is yours." It is no longer truncated and makes no timeline or billing promise.
- **H1:** "MVP Development Company: Validate Your Product Idea Before You Scale".
- **Canonical, og:url and twitter:** the new production URL, with the default OG image.
- **Robots:** index, follow.
- **Schema:**
  - `WebPage` (`dateModified` 2026-12-23)
  - `Service` (`alternateName` "Minimum viable product development"; areaServed US; OfferCatalog of the 8 visible project types, names only; `isRelatedTo` the pillar and software product development)
  - `BreadcrumbList` and Organization
  - **Removed:** FAQPage (FAQ rich results are now limited to government and health sites). No price, rating or review markup.
- **Visible date:** "Last updated 23 December 2026".

## K. UX and technical improvements

- **Template leak removed:** the "Commercial/Transactional…" hero text is gone, because the page no longer uses the generic template.
- **CTAs:** one primary action throughout ("Plan Your MVP" / "Send Us Your MVP Idea"), pointing to an on-page form instead of a link away. The sticky contents bar repeats it.
- **Navigation:** a numbered "On this page" list (sticky on desktop, collapsible on mobile). Tables have captions and row headers.
- **Mobile:** no horizontal overflow at 320, 360, 390, 768 or 1440 px.
- **Images:** icons only, all `aria-hidden`, so no images can break or need lazy loading.
- **Lighthouse mobile (local):** Performance 63; Accessibility, Best Practices and SEO 100.
  - LCP 3.9 s, TBT 1.1 s, CLS 0.
  - The performance limit is the shared layout's JavaScript (mega menu, analytics). It is the same on the sibling pages and is site-wide work.

## L. Files changed

| File | Why |
|---|---|
| `components/services/MvpDevelopmentPage.tsx` (new) | Page content, metadata and JSON-LD |
| `app/software-development/mvp-development/page.tsx` (new) | Route |
| `next.config.ts` | 301 rules (www first, then general) |
| `content/services.ts` | MVP entry replaced with a lean pointer: new URL, meta, parent and siblings. Placeholders and unverified claims removed. Sibling references updated. |
| `lib/content-dates.json` | Key moved to the new URL; date 2026-12-23 |
| `lib/pillars.ts`, `components/pillars/SoftwareDevelopmentPillar.tsx`, `IndustriesPillar.tsx`, `InsightsPillar.tsx`, `components/landingPage/AppServices.tsx`, `components/services/SaasDevelopmentPage.tsx`, `components/services/CustomSoftwareDevelopmentPage.tsx` | Links updated |
| `content/cost.ts`, `content/ebooks.ts`, `content/industries.ts`, `content/resources.ts`, `content/solutions.ts`, `content/technologies.ts` | Links updated |
| `docs/SEO-MVP-DEVELOPMENT-2026-12.md` (new) | This report |

## M. Build and test results (local production build, `next start -p 3105`)

| Test | Result |
|---|---|
| `tsc --noEmit` | Pass |
| ESLint (new files, `next.config.ts`) | 0 problems |
| `next build` | Pass; 906 pages; `/software-development/mvp-development` is static |
| New / old / query / www / trailing slash | 200 / 301 / 301 with query / 301 to the https apex / 308 → 301 |
| Canonical, og:url | New production URL |
| Sitemap | New listed, old absent |
| Internal links (main content) | 46 of 46 return 200 with no redirect |
| Inbound pages (pillar, SaaS, custom, cost guide, home, marketplace, startups) | All link to the new URL; none to the old |
| JSON-LD | Parses: Organization, WebPage, Service, BreadcrumbList |
| Banned strings (placeholders, `](/`, 98%, 4.9/5, 24/7, dollar figures, week ranges, "guarantee", "investor-ready", the intent label) | None |
| Headings | One H1; 68 headings; no level skips |
| Mobile | No overflow at 5 widths; the active contents item updates on scroll |
| Lighthouse mobile | Perf 63, A11y 100, BP 100, SEO 100 |

## N. Independent second audit

A separate reviewer audited the rendered HTML on the local production build and the source files. It was given the brief's rules and the verified-fact sources, not this report.

**What it confirmed:**
- Redirects, sitemap and canonical/og/twitter metadata are correct.
- One H1, then 18 H2s and 49 H3s in logical order.
- All 196 unique internal hrefs in the rendered HTML return 200 directly.
- Schema matches the visible content.
- The only remaining references to the old URL are in the ignored `content/services.ts.bak`.

**Scores.** These are editorial scores against the brief, not Google metrics, and they do not predict rankings. "After fixes" is my reassessment once the fixes below were re-verified by the automated checks. There was no third full audit.

| Category | Audit | After fixes | Evidence and remaining issues |
|---|---|---|---|
| Keyword targeting and search intent | 85 | 88 | Primary keyword in the title, H1, meta and body. "MVP software development" and "startup MVP development" were missing, and are now in the architecture lead and the audience H2. |
| Competitor coverage and differentiation | 72 | 72 | Deeper than competitors on PoC/prototype/MVP, assumptions, build/fake/defer, architecture and deliverables. Still lacks what ScienceSoft, Netguru and Purrweb lead with: price and timeline ranges, MVP case studies, team and engagement model. All of these need business input. |
| Content quality and topical depth | 86 | 88 | Fixed the "production quality" vs manual-steps tension, the "most MVPs" generalisation and the AI confidence wording. |
| On-page SEO | 88 | 89 | No visible author or reviewer (business input). |
| Technical SEO | 87 | 87 | The trailing-slash old URL takes 2 hops (nginx). The www certificate and the CMS override need production checks. The HTML is heavy, which is site-wide. |
| Internal linking | 83 | 84 | Descriptive and valid. The reviewer said the page was missing from the mega menu; it is not, since it appears through the Software Development pillar column (`lib/pillars.ts`). The footer was not changed. |
| E-E-A-T and factual trust | 62 | 66 | IP wording now matches the source ("on payment"). The hero trust list now uses only verified commitments. Still no MVP proof, no named people, and process commitments awaiting confirmation. |
| UX and conversion | 74 | 77 | The CTA said "Book … Call" but opened a form; it now says "Send Us Your MVP Idea" and the aside reads "What happens when you get in touch". There is still no price signal, and the shared form has no stage or budget field. |
| Mobile experience | 80 | 80 | No overflow. Wide tables scroll inside their container with no visual cue. |
| Performance and accessibility | 72 | 72 | A11y 100. Perf 63, TBT 1.1 s from site-wide JavaScript. Table scroll regions are not keyboard-focusable, which belongs in the shared `ServicePageParts.tsx` (it also affects the SaaS and enterprise pages). |
| **Overall** | **79** | **≈81** | |

**Fixes applied after the audit**, all re-verified with tsc, ESLint, the build and the redirect, link, mobile and heading checks:

1. Final CTA "Book an MVP Scoping Call" changed to "Send Us Your MVP Idea". The aside title is now "What happens when you get in touch".
2. "Code and IP are assigned to you" now reads "…on payment", in the hero, the trust list, the vendor table and the FAQ.
3. Cost lead reworded (later replaced by the no-pricing decision: "We do not publish fixed prices…", plus a quote CTA).
4. Comparison table: the MVP's code quality is now "Production quality where built; some steps may stay manual".
5. Web MVP card: "Many MVPs start…" and "changes can ship the same day".
6. AI scenario: human review of results "that validation rules or scoring flag as uncertain".
7. Keywords: "Good MVP software development means…" in the architecture lead, and the H2 "Startup MVP development, and MVPs for established companies".
8. Hero trust list now uses verified items only: "NDA before detailed requirements", "Free written quote with milestones", "Code and IP assigned to you on payment". The 24-hour reply text is reduced to the verified commitment.

**Not changed, with reasons:**
- **Table scroll focus and cue:** this is the shared component, and changing it would alter the SaaS and enterprise pages. Recommended as a small follow-up.
- **`datePublished`:** optional.
- **Footer link:** the footer is site-wide and short, and the page is already in the mega menu and on the pillar.

## O. Remaining issues requiring company confirmation

**Decided by the business (23 Dec 2026):**
- **Pricing: none on this page.** The cost section explains what drives cost and timeline, then ends with a "Get Your MVP Quote" CTA to the form. The cost FAQ also points to the form. The cost guide is linked only from the related-guides list.
  - Still inconsistent elsewhere: `/cost/mvp-development-cost/` publishes $25K–$75K in 8–14 weeks, "30–50% below US-metro rates" and a "24-hour fixed-milestone quote", and the mobile entry in `content/services.ts` promises a "fixed quote within 24 hours". Both were left unchanged.
- **Timelines:** none published, the same as pricing.
- **Confirmed and kept on the page:**
  - The process commitments: success metric agreed before design; each stage approved before the next; usability testing with target users; code in the client's repository and hosting in the client's cloud account; scope changes agreed in writing with their price and timeline effect; testing and deployment included in the price; staged work the client can stop between milestones; a code review before work on existing code; the usual stack.
  - The deliverables table and "what you receive" items.
  - The AI MVP approach.

**Business input still open:**
1. **Evidence:** a real MVP case study or a pivot story, approved by the client. Confirm that the three published case studies are approved client work.
2. **A named author or technical reviewer** for the page.
3. **Engagement model and team roles**, for example fixed milestones vs time and materials. Competitors publish this.
4. **The shared template's 4.9/5, 98% and 24/7 claims**, which still appear on other pages.

**Site-wide or server work:**
- **The www HTTPS certificate does not cover www.** Every www URL fails at TLS before any redirect runs.
- A one-hop nginx rule for old URLs with a trailing slash (308 → 301 today).
- Site-wide JavaScript weight (TBT about 1.1 s).
- Deleting `content/services.ts.bak` (ignored by git; it holds old URLs).
- Aligning the SaaS page's "Billing live at launch" card with this page's "payments only if you are testing willingness to pay". It is defensible for subscription SaaS.

**Needs production deployment to verify:**
- Live 200 at the new URL and a one-hop 301 from the old URL, on http and https.
- No stale CMS SEO record for either URL overriding `withEditedSeo`.
- The live sitemap.
- Rich Results Test and the Schema validator.
- Search Console: inspect the new URL, resubmit `sitemap_services.xml`, and watch the old URL drop out of the index.
- GA4: `mvp_development_scoping` form submissions fire.
- Field Core Web Vitals after about 28 days.
- Real keyword volumes from Keyword Planner or a paid tool. None were invented here.

**Final URL (once deployed):** https://clickmastersapplicationdevelopment.com/software-development/mvp-development

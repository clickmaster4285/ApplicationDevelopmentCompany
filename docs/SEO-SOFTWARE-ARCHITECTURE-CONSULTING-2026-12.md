# Software Architecture Consulting page: audit, rewrite and URL migration (Dec 2026)

Branch: `fix/seo-audit-2026-12`. Sixth page in the series, after custom, enterprise, SaaS, MVP and desktop development.

- Old URL: `https://clickmastersapplicationdevelopment.com/services/software-architecture-consulting`
- New URL: `https://clickmastersapplicationdevelopment.com/software-development/software-architecture-consulting`

Sections A–D and the outline were written before any code changed.

## A. Initial audit findings (23 Dec 2026)

### Routing and repository

**Rendering:**
- The page is a `content/services.ts` entry rendered by the generic `app/services/[slug]/page.tsx` template.
- That template uses `HeroHeader`, which carries the shared 4.9/5, 98% and 24/7 template stats.
- There is no special component.

**URL fit:**
- The `lib/pillars.ts` Software Development pillar already lists this page among its services and in its "need" table.
- The custom, enterprise, SaaS, MVP and desktop pages already moved to `/software-development/<slug>`.
- So `/software-development/software-architecture-consulting` is consistent with the existing structure. **Migration approved.**

**Sitemap:**
- `app/sitemap_services.xml` is built from the entry's `url`.
- The `[slug]` route's `generateStaticParams` only builds `/services/*` URLs, so changing the url drops the old page from both.

**Redirects:**
- `next.config.ts` holds 301 rules for the five earlier pages, with the www host rule first.
- No rule exists for this page yet.

**Inbound links to the old URL** (both trailing-slash and no-slash forms):
- `AppServices.tsx` (1)
- `InsightsPillar` (2), `SoftwareDevelopmentPillar` (1), `TeamsModernizationPillar` (2)
- The custom, enterprise and SaaS service components (1 each)
- `content/blogs.ts` (1), `compare.ts` (2), `ebooks.ts` (1), `home.ts` (1), `resources.ts` (4), `services.ts` (4)
- `lib/pillars.ts` (2) and `lib/content-dates.json` (1)
- The mega menu also links the old URL, through the pillar data.

### Live page (curl, 23 Dec 2026)

**Status:**
- Old URL: 200, no redirect.
- New URL: 404 (not deployed).
- **Production www HTTPS fails at TLS.** The certificate does not cover www. This is site-wide and was already reported in earlier pages.

**Metadata:**
- Title: "Software Architecture Consulting Company | Clickmasters" (brand capitalised inconsistently).
- Description: "…senior engineers, fixed-milestone pricing & honest scoping. Talk to an expert." Both claims are unverified.
- Canonical and og:url point to the old URL. No robots meta.

**Headings:**
- H1: "Software Architecture Consulting".
- Only one content H2. Every other section ("How We Deliver", "When This Is the Right Investment", "Recent Work", "FAQ", "Get a Scoping Call") is an H3, so the outline is flat.

**Hero:**
- Template labels leak as visible text: "Service", "Tier", "3", "Commercial" and the raw keyword.
- Section eyebrows are truncated ("[ WHAT OUR SOFTWARE · 01 ]").

**Thin content:**
- The "covers" section is three bullets: ADRs for major builds, scale-readiness reviews, modernization roadmaps.
- "How We Deliver" is generic house copy used across many service pages.
- There is no method, no deliverables, and nothing on patterns, trade-offs, security, reliability, data, APIs, technical due diligence or technology selection.

**Placeholders:**
- `[Trust bar: proof points]]` in the source.
- **"Recent Work"** renders no work, only the cost FAQ text and a stray "— Support". The source asks for "1–2 verifiable case studies".
- `[PLACEHOLDER range]` in the cost FAQ source.
- `[Form] [Calendar embed]` in the source.
- `productionNote` says the draft should not be indexed until it is enriched.

**Trust badges** (template; none is evidenced):
- "4.9/5 Rating" ×4
- One 98% figure labelled "Retention", "Satisfaction" and "Success Rate"
- "Enterprise Security" ×2, "24/7 Support", "GDPR compliant"
- "120+ clients" and "150+ projects" are verified in `lib/company.ts`.

**FAQ commitments (unverified):**
- "4–8 weeks" to first milestones
- "larger programs phase quarterly"
- "every quote is fixed-milestone"
- "SLA-backed support"
- "documentation and training included"
- "your repositories from day one, no license fees"

The FAQs are generic delivery and IP answers, not about architecture.

**CTAs:**
- Seven generic variants: "Start Your Project", "Schedule a Call", "Get Started Today", "Contact Us Today" and others.
- The hero form has Name, Company, Email, Phone and Message.

**Schema:**
- Organization, Service (name "…Company", old URL), BreadcrumbList and FAQPage (5 questions).
- **The breadcrumb reads Home › Services › …**, which does not match the pillar hierarchy.
- FAQ rich results are limited to government and health sites, so FAQPage has no effect.

**Images:** logo only.

**Body links:**
- Present: cost guides (×2), build-vs-buy, staff augmentation, dedicated teams, maintenance, QA.
- Missing: monolith-vs-microservices, the `/resources/architecture/` guides, legacy modernization, IT consulting, cloud migration.

**Mobile:** template layout. No page-specific issues beyond the leaked labels.

### Duplicate content

- "How We Deliver" and the FAQs are the shared house text, repeated almost word for word on software-development-outsourcing, product development and other generated pages.
- Only the honest-routing paragraph is specific to this page. It is the one part worth keeping.

### Claims check

| Claim | Evidence | Action |
|---|---|---|
| Founded 2014, 150+ projects, 120+ clients | `lib/company.ts` (business-confirmed) | Keep |
| NDA on request; free written quote with milestones and expected timeline; aim to reply within 24 hours | About page commitments | Keep, worded as on the About page |
| Code and IP assigned on payment | `/about/security` FAQ | Keep ("on payment", not "from day one") |
| Honest routing / build-vs-buy advice | Existing page and site-wide voice | Keep and expand |
| 4.9/5, 98%, 24/7, Enterprise Security, GDPR compliant | None | Remove (not used by the new component) |
| Senior engineers | None | Remove |
| Fixed-milestone pricing | None; the user decision is no pricing | Remove |
| 4–8 weeks; quarterly phasing | None | Remove |
| SLA-backed support | None | Remove |
| Documentation and training included | None as a blanket promise | Replace with scope-tied deliverables |
| Repos "from day one, no license fees" | Contradicts "on payment" | Replace with the verified wording |
| Architecture case studies | None; the 3 published case studies are web and mobile platforms | Replace with labelled illustrative examples |
| Technical due diligence as a service | Only a guide exists (`/resources/application-development/technical-due-diligence/`) | Explain the considerations and link the guide. Do not offer formal transaction diligence. Flag for the company. |
| ATAM / SEI training, cloud partner status, certifications | None | Say "ATAM-informed". Claim no partnership or certification. |

## B. Keyword research and mapping

**Data sources:**
- Only one repository datum exists: `metadata.searchVolume` "50.0 avg monthly (Keyword Planner import)" for "software architecture consulting".
- No other reliable volume or difficulty data was available, so none is quoted.
- The SERPs were checked with the search tool (US, 23 Dec 2026).

**SERP findings:**
- **Commercial heads are vendor pages:** consulting, services, company, firm, consultant. They rank N-iX, Vention, CHI Software, Binariks, Keyhole, Beetroot, Fresh Consulting, Softjourn, Zartis and others.
- "Consultant" also returns freelance marketplaces such as Toptal and Upwork.
- **Review, assessment, audit and ADR queries are informational.** They are won by SEI, Microsoft, AWS and Google documentation, Fowler, adr.github.io, InfoQ and madewithlove.
- **"Modular monolith vs microservices" is educational:** Thoughtworks, O'Reilly, Shopify.
- **"Technical due diligence software"** returns mixed guides, consulting pages and tool lists.
- **"Cloud architecture consulting"** is won by large consultancies and cloud marketplaces.

| Keyword | Intent | Priority | Target page | Placement | Reason |
|---|---|---|---|---|---|
| software architecture consulting | Commercial | Primary | This page | Title, H1, description, first paragraph, one H2 | The repo datum shows demand, and the SERP is vendor service pages |
| software architecture consulting services | Commercial | Secondary | This page | Services H2, Service schema `alternateName` | A close variant with the same SERP |
| software architecture consultant | Commercial (mixed freelance) | Secondary | This page | Hero copy, "Talk to a Software Architect" CTA, FAQ | The page explains what a consultant does and when you need one |
| software architecture consulting company / firm | Commercial | Secondary | This page | Choosing-a-partner section, once each at most | Same intent; avoids stuffing |
| software architecture review | Informational / commercial | Secondary | This page | Assessment H2 and process | Docs dominate, but buyers searching "review" want the service; method content can compete |
| software architecture assessment | Informational / commercial | Secondary | This page | Assessment H2, CTA "Plan Your Architecture Assessment" | Same |
| software architecture audit | Informational | Supporting | This page | Assessment section, one mention | Synonym used by buyers |
| software architecture design / system design consulting | Commercial | Supporting | This page | "Architecture for new software" H2 | A real service line |
| application architecture consulting | Commercial | Supporting | This page | Services card | Variant |
| architecture decision records | Informational | Supporting | This page (section) + `/resources/architecture/architecture-decision-records/` | ADR H2 | Docs own the head term. The service page shows how ADRs are used and links the guide. |
| modular monolith vs microservices | Informational | Supporting | `/compare/monolith-vs-microservices/` + this page (section) | Comparison H2, link to compare page | The compare page owns the head term; this page shows the decision in context |
| technical due diligence software | Mixed | Supporting | `/resources/application-development/technical-due-diligence/` | Due-diligence H2, link | Formal diligence is not a confirmed service |
| build vs buy software | Informational | Supporting | `/frameworks/build-vs-buy/` | Build-vs-buy H2, link | The framework page owns it |
| cloud architecture consulting / review | Commercial | Supporting | This page (section) | Cloud H2 | Large-consultancy SERP; covered as part of the service, not as a primary |
| microservices architecture consulting | Commercial | Supporting | `/services/microservices-development/` for build; this page for the decision | Patterns section, link | The microservices page owns "microservices development" |
| enterprise software architecture (consulting) | Commercial | Not targeted | Enterprise software development page | Link only | The enterprise page already targets "enterprise software architecture" |
| application modernization consulting / legacy architecture review | Commercial | Not targeted | `/services/legacy-software-modernization/` | Modernization H2, link | The legacy page owns modernization delivery |
| IT consulting / technology strategy | Commercial | Not targeted | `/services/it-consulting/` | Positioning note, link | Broader advisory |
| software scalability consulting / performance architecture review | Commercial | Supporting | This page | Scalability H2 | Natural subtopic |

### Keyword ownership (cannibalization)

| Page | Primary keyword | What it owns | How this page differs |
|---|---|---|---|
| `/software-development` (pillar) | software development services | Broad engineering capability | This page is one supporting child |
| **This page** | software architecture consulting | Assessments, reviews, design for new systems, trade-off analysis, ADRs, technology selection, roadmaps | Advice and documented decisions, not a build |
| `/services/it-consulting/` | it consulting services | Business and IT strategy, vendor and technology planning | Architecture works at system level (boundaries, data, integration, runtime), not IT portfolio level |
| Custom software development | custom software development | Building software around a workflow | We build; this page decides how |
| Enterprise software development | enterprise software development / enterprise software architecture | Large-system delivery, governance, integration | Enterprise builds; this page reviews and designs |
| `/services/legacy-software-modernization/` | legacy modernization services | Executing modernization | This page produces the assessment and roadmap; legacy delivers it |
| `/services/microservices-development/` | microservices development | Building microservices | This page decides whether to split at all |
| `/services/software-maintenance-support/` | software maintenance and support services | Ongoing operations | Linked for after-implementation support |
| `/services/dedicated-development-teams/` | dedicated development team | Ongoing capacity | Linked for implementation |

## C. Competitor research

Competitors come from the actual SERPs for the commercial queries. Documentation and educational sources (SEI, AWS, Microsoft, Google docs, Fowler, adr.github.io, madewithlove) were used as **technical sources**, not as competitors.

| Competitor | Strengths | Weaknesses |
|---|---|---|
| CHI Software (chisw.com) | Clearest structure: 7 services, 4-step process, named deliverables (prioritised findings, dependency and risk map, target diagram, recorded decisions with trade-offs, roadmap). References the Google Cloud and Azure frameworks. | Uptime and cost-cut percentages with no method behind them. A fixed 4-week promise. Generic pattern list. |
| Binariks | Three named deliverable bundles (assessment and risk map; target and roadmap; governance including ADRs). Covers auth, RBAC, secrets and consistency. FAQ. | Does not explain how findings are prioritised. NPS and ISO claims. |
| N-iX | Assessment and audit, re-architecture, PoC. FAQ on "signs you need it". | No named method or deliverables. Technical due diligence is only a link. Heavy trust stats. |
| Vention | Lists quality attributes and nine patterns. | Patterns have no trade-offs. Mostly scale claims (3K+ engineers, Clutch 4.9). |
| Keyhole Software | DDD, event-driven, monolith-to-modular, strangler modernization. Named case studies. "Talk to a Software Architect" CTA. | No FAQ, no process detail. |
| Beetroot | The only one naming TOGAF, AWS/Azure Well-Architected and ADRs. Threat modeling, FinOps. | Diffuse page with rates for development work. |
| Fresh Consulting | OWASP, PCI and HIPAA mentions. | Thin. |
| Zartis | — | Now a generic consulting hub; architecture is one tile. |

### Gap analysis (what ClickMasters can add without inventing claims)

1. **A named, sourced method.** No competitor names ATAM, quality-attribute scenarios, sensitivity and trade-off points, C4 or SLOs. The page describes an ATAM-informed review, without claiming SEI training.
2. **Patterns with real trade-offs.** Competitors list patterns without costs. Every pattern gets its fit, its cost, its team needs and its operational load (Fowler's microservice trade-offs).
3. **Modular monolith first, and when to split.** This appears only in educational SERPs. We add a 12-factor comparison table plus split criteria and an incremental decomposition plan.
4. **What an ADR actually contains**, with an illustrative ADR (Nygard's sections plus options considered; status lifecycle). Competitors mention ADRs but never show one.
5. **How findings are prioritised:** business impact, technical risk, operational risk, cost, complexity, urgency, plus cost-to-reverse.
6. **Deliverables tied to engagement type**, not a blanket list.
7. **When you do not need an architecture consultant.** This is absent everywhere and fits the existing honest-routing voice.
8. **Architecture consulting vs IT consulting vs code review.** Only CHI covers code audit; nobody covers IT consulting.
9. **Security by design with sources:** the Threat Modeling Manifesto's four questions, OWASP ASVS as a verification baseline, NIST SSDF.
10. **What to bring to an assessment.**
11. **Availability vs reliability vs resilience,** using SRE SLI, SLO, SLA and error-budget definitions.

## D. Search intent and page positioning

**Intent:**
- Commercial investigation by CTOs, technical founders, engineering leads and business owners who need a second opinion or a design before committing money.
- They want to know: what the service is, whether they need it, what is examined, what they receive, how it runs, what drives cost, and whether the consultant can also implement.

**Positioning:**
- An independent, documented view of the decisions that are expensive to reverse, each with its options and trade-offs, tied to the business's real workload and team.
- Honest routing is kept: the page says plainly when a separate engagement is not needed.
- Implementation is available but not assumed. Recommendations stand on their own and the client can take them to any team.

**Title:** "Software Architecture Consulting Services | ClickMasters" (55 characters).

**H1:** "Software Architecture Consulting for Decisions That Are Expensive to Reverse". This keeps the existing page's best idea.

**CTAs:**
- Primary: "Discuss Your Software Architecture"
- Hero secondary: "When you need a review"
- Assessment section: "Plan Your Architecture Assessment"
- Cost box: "Request an Architecture Review"
- Final: "Talk to a Software Architect"
- All point to the on-page form (`#plan`, formId `architecture_assessment`) or `/contact`.

### Content outline

1. **Hero.** Definition-led intro; verified stats (2014, 150+, 120+); "What happens when you get in touch" (reply aim, conversation, written quote); NDA and IP.
2. **What software architecture consulting is.** Architecture as expensive-to-reverse decisions; quality attributes; consulting vs implementation; "not just picking a framework".
3. **When you need it, and when you do not.** Two lists, plus how it differs from IT consulting and from code review.
4. **Our software architecture consulting services.** Cards: assessment and review, design for new software, technology selection and build vs buy, cloud and infrastructure review, data, API and integration architecture, security architecture review, scalability and reliability review, modernization roadmap, ADRs and documentation, implementation support.
5. **How an architecture assessment works.** Areas examined (table), prioritisation (table), deliverables by engagement type (table), ATAM-informed note.
6. **Architecture for new software.** Requirements, quality-attribute scenarios, constraints; "architecture follows requirements".
7. **Architecture patterns and their trade-offs.** A table of 10 patterns (what it is, fits, trade-offs, operational and team load).
8. **Modular monolith vs microservices.** 12-row table; when splitting is justified; incremental decomposition and the distributed-monolith risk.
9. **Cloud and infrastructure architecture.** Well-Architected frameworks named per vendor (not as universal standards); containers, Kubernetes vs simpler options, serverless, IaC, DR, observability.
10. **Data architecture.** Relational vs NoSQL table; consistency, transactions, caching, replication, migration.
11. **API and integration architecture.** Sync vs async table; versioning, idempotency, rate limits, retries.
12. **Security architecture.** Threat-modeling questions, identity, least privilege, secrets, ASVS, SSDF; no guarantees.
13. **Scalability, performance and reliability.** Evidence-based sizing; availability vs reliability vs resilience; SLI/SLO/SLA; timeouts, retries, circuit breakers, graceful degradation, DR.
14. **Architecture decision records.** What, why, sections, status, an illustrative ADR, and "an ADR does not replace validation".
15. **Technical debt and modernization options.** Symptoms; refactor, reengineer, replatform, rehost, incremental, replace (table with cost and risk).
16. **Build vs buy and technology selection.** Criteria table and when buying wins.
17. **Technical due diligence considerations.** Areas list; what we can and cannot offer.
18. **Consulting process.** 10 stages, each with what happens, inputs, what is evaluated, what you receive and how it is recorded.
19. **Cost and duration drivers.** Table plus a quote CTA; no prices.
20. **Illustrative review scenarios.** Labelled illustrative; no case study.
21. **Choosing a consultant.** What to prepare; questions to ask and our answers.
22. **Form, FAQ, related links, final CTA.**

## E. Content improvements

| Old page | New page |
|---|---|
| One content H2; all other sections H3 | 23 numbered H2 sections and 124 headings, with no level skips |
| Three-bullet "covers" list | 12 service cards, one for each engagement type, including implementation support kept as a separate scope |
| Generic "How We Deliver" house copy | A 10-stage consulting process. Each stage states what happens, what we need, what we evaluate, what you receive and how it is recorded. |
| One honest-routing paragraph | A full "When you need it, and when you do not" section with both lists, plus a table comparing architecture consulting, IT consulting, code review and development |
| Nothing on method | An assessment section: 11 areas examined, 7 prioritisation factors, deliverables by engagement type, and an ATAM-informed and C4 note |
| Nothing on patterns | A 10-pattern table, each with fit, trade-offs and operational and team load |
| — | A 12-factor modular monolith vs microservices table, split criteria, incremental decomposition steps and the distributed-monolith risk |
| — | Cloud and infrastructure, data, API and integration, security, and scalability and reliability sections (see F) |
| "ADRs for major builds" bullet | An ADR section: sections table, an illustrative ADR, status lifecycle, and "an ADR records reasoning, it does not prove it" |
| "Modernization roadmaps" bullet | Debt symptoms and a six-option table (refactor, rehost, replatform, reengineer, incremental, replace) with cost and risk; delivery routed to the legacy page |
| A build-vs-buy link | An 8-factor build vs buy table that says buying is often better, plus the technology-selection method |
| — | A technical due diligence section that is explicit about what is and is not offered |
| Price placeholder; 4–8 weeks; quarterly phasing | 12 cost and duration drivers plus a "Request an Architecture Review" quote CTA |
| Empty "Recent Work" | Four scenarios labelled illustrative, with a note that no architecture case study is published yet |
| — | A "Choosing a consultant" section: what to prepare, plus questions to ask with our answers |
| 5 generic FAQs | 9 architecture FAQs: what a consultant does, the IT consulting difference, microservices, deliverables, access, implementation, cost, due diligence, NDA and IP |
| `[Form] [Calendar embed]` | An on-page form (`formId="architecture_assessment"`) and the four requested CTAs |

## F. Technical architecture topics added

Sources are in §C; the statements are paraphrased, not copied.

- **Definition:** architecture is the set of significant, expensive-to-reverse structural decisions, and differs from technology selection. Quality attributes: maintainability, reliability, security, scalability and performance, operating cost, delivery speed.
- **Assessment method:** quality-attribute scenarios. Risks, sensitivity points and trade-off points come from SEI ATAM and are described as "informed by", with no training claim. Diagram levels follow the C4 model (context, container, component).
- **Patterns:**
  - Layered, modular monolith, hexagonal, clean, microservices, SOA, event-driven, serverless, distributed systems (with the partition-time consistency vs availability choice, not "pick 2 of 3"), API-first (OpenAPI).
  - Microservices pros and cons follow Fowler's Microservice Trade-Offs.
  - "Boundaries are hard to get right before the domain is understood" follows Fowler's MonolithFirst.
- **Monolith vs microservices:** 12 factors, split criteria, strangler fig decomposition, the distributed-monolith risk.
- **Cloud:**
  - Hosting models.
  - Kubernetes: "not a full platform; does not build code or provide databases", per the Kubernetes overview.
  - Storage, networking and CDN; IaC (Terraform, OpenTofu, CloudFormation, Bicep, Pulumi); RTO and RPO with tested restores; OpenTelemetry.
  - Well-Architected pillars: AWS 6, Azure 5, Google Cloud 6. Presented as provider checklists, not universal standards.
- **Data:** a relational vs NoSQL table (transactions described as "varies", not absolute); ownership, transaction boundaries, indexing, replication and caching trade-offs, zero-downtime migration, restore testing.
- **Integration:** REST, GraphQL, webhooks, queues and streams, each with when to use it and what to watch; versioning, OAuth 2.0 and OIDC, rate limiting, idempotency, timeouts and retries, third-party limits.
- **Security:**
  - The Threat Modeling Manifesto's four questions; identity, RBAC/ABAC and least privilege; TLS, encryption at rest and managed keys; secrets, network boundaries, audit logging; dependency scanning and SBOM.
  - NIST SP 800-218 SSDF practice groups (PO, PS, PW, RV); OWASP ASVS 5.0 as a verification baseline.
  - Explicit "architecture review does not certify compliance" and "no design makes software risk-free".
- **Reliability:**
  - Definitions of availability, reliability and resilience; SLI, SLO, SLA and error budget per the Google SRE book.
  - Failure domains, timeouts, backoff with jitter, and circuit breakers (closed/open/half-open, with Azure's "not for every call, not a substitute for error handling").
  - Graceful degradation, queues, DR.
  - "We do not promise uptime figures."
- **Scalability:** workload analysis first, profiling bottlenecks, vertical vs horizontal, caching, concurrency, capacity planning.

## G. Verified claims retained

- Founded 2014, 150+ projects delivered, 120+ clients served: hero stats from `lib/company.ts` constants.
- "We aim to reply within 24 hours" (`REPLY_TIME_HOURS`), worded as on the About page.
- NDA before you share code; free written quote with deliverables, milestones and expected timeline (About page).
- Code and IP assigned to you on payment (`/about/security` FAQ).
- Honest routing ("we will tell you if you do not need us"): the existing page's positioning, which the brief asked to keep.

## H. Unsupported claims removed or flagged

| Claim (old page or template) | Action |
|---|---|
| 4.9/5 rating (×4) | Removed. The dedicated component does not use the `HeroHeader` template. |
| 98% retention / satisfaction / success | Removed (same reason) |
| 24/7 Support, Enterprise Security, GDPR compliant | Removed |
| "Senior engineers" (meta and body) | Removed |
| "Fixed-milestone pricing", "every quote is fixed-milestone" | Removed |
| "4–8 weeks" first milestones; "phase quarterly" | Removed; replaced by duration drivers |
| "SLA-backed support" | Removed; the page says SLAs are contracts not every system needs |
| "Documentation and training included" | Replaced by deliverables tied to the scope in the written quote |
| "Your repositories from day one, no license fees" | Replaced by the verified "assigned to you on payment" |
| Technical due diligence | Not offered as formal transaction diligence; scoped technical review only, with the limits stated. **Flagged for the company.** |
| SEI ATAM | "Informed by"; no training or certification claim |
| Cloud partnerships or certifications | None claimed |
| Unhedged "We reply within 24 hours" in the MVP and desktop `services.ts` CTA strings | Changed to "We aim to reply within 24 hours" for consistency with the About page |

## I. Case-study placeholder resolution

- `content/case-studies.ts` holds three case studies: telehealth, fleet and e-commerce web and mobile platforms. None is an architecture consulting engagement, and no other approved material was found.
- The "Recent Work" placeholder was replaced with:
  - Four scenarios, each badged **Illustrative**: scale readiness before a growth event; split the monolith or not; architecture for a new multi-system platform; review before buying a product.
  - An illustrative ADR.
- The section lead says: "They are not client projects. We have not yet published an architecture consulting case study."
- No client names, metrics or outcomes are stated.

## J. Pricing and timeline changes

- Removed: `[PLACEHOLDER range]`, "4–8 weeks", "phase quarterly", "fixed-milestone".
- Added: 12 cost and duration drivers (the brief's list), and "We do not publish fixed prices or standard durations, because both follow the confirmed scope."
- Added: a quote box with a "Request an Architecture Review" button to `#plan`. The cost FAQ links to `#plan`.
- This follows the business decision of 23 Dec 2026: no pricing, a quote CTA instead.

## K. Internal links

**Outbound from the page:** 47 unique internal URLs in `<main>`, all returning 200 with no redirect (local build).

| Section | Destination | Anchor | Reason |
|---|---|---|---|
| Definition | /software-development | software development services | Parent pillar |
| When | /frameworks/build-vs-buy/ | build vs buy framework | Owns build-vs-buy |
| When | /services/it-consulting/ | IT consulting | Differentiation |
| New software | /software-development/saas-development | SaaS development | Tenancy architecture |
| Monolith | /resources/architecture/modular-monoliths/, /compare/monolith-vs-microservices/ | modular monolith, monolith vs microservices | Supporting guides own those terms |
| Monolith | /resources/architecture/strangler-fig-legacy-replacement/, /services/microservices-development/ | strangler fig approach, microservices development | Decomposition, build |
| Cloud | /compare/kubernetes-vs-serverless/, /resources/cloud-devops/{disaster-recovery-rto-rpo, monitoring-observability-stack, cloud-cost-optimization}/ | descriptive | Depth |
| Cloud | /services/cloud-migration/, /services/cloud-native-development/, /services/devops-services/ | service names | Implementation routes |
| Data | /resources/software-engineering/zero-downtime-database-migrations/, /resources/best-practices/database-design-best-practices/, /services/database-development/ | descriptive | Depth and build |
| Integration | api-versioning-strategies, rate-limiting-throttling, idempotency-in-apis, /compare/graphql-vs-rest/, api-design-best-practices, /services/api-development/ | descriptive | Depth and build |
| Security | /resources/cloud-devops/managing-secrets/, /resources/security-compliance/owasp-top-10-business-applications/, /services/cybersecurity-services/ | descriptive | Depth |
| Reliability | /resources/software-engineering/background-jobs-queues/, /resources/architecture/capacity-planning/, /resources/cloud-devops/sre-error-budgets-slos/, /resources/cloud-devops/multi-region-architecture/ | descriptive | Depth |
| ADR | /resources/architecture/architecture-decision-records/ | ADR guide | Owns the informational term |
| Modernization | /services/legacy-software-modernization/, true-cost-of-technical-debt, technical-debt-registers | descriptive | Delivery route and depth |
| Due diligence | /resources/application-development/technical-due-diligence/ | what to examine before you buy or invest | Owns the term |
| Scenarios | /case-studies | case studies | Transparency |
| Choosing | /services/dedicated-development-teams/, /resources/hiring-developers/ip-protection-outsourced-teams/ | descriptive | Capacity, IP |
| FAQ | /software-development/custom-software-development | custom software development | Implementation |
| Related | 10 services + 6 guides | names | Navigation |

**Inbound links rewritten** (both the slash and no-slash forms) to `/software-development/software-architecture-consulting`:
- `AppServices.tsx`
- `InsightsPillar`, `SoftwareDevelopmentPillar`, `TeamsModernizationPillar`
- The custom, enterprise and SaaS service components
- `content/blogs.ts`, `compare.ts`, `ebooks.ts`, `home.ts`, `resources.ts`, `services.ts`
- `lib/pillars.ts` (pillar nav and mega menu)

`lib/content-dates.json`: key moved, dated 2026-12-23.

27 references now point at the new URL. None remains to the old one; the `sourceFile` provenance path ending `.md` was deliberately left alone. `content/services.ts.bak` (git-ignored) still holds old URLs and was not touched.

## L. New URL implementation

- Route `app/software-development/software-architecture-consulting/page.tsx`, a static route that takes precedence over the CMS catch-all. It wraps metadata with `withEditedSeo`.
- Component `components/services/SoftwareArchitectureConsultingPage.tsx`, a server component built on the shared `ServicePageParts`, LongFormPillar blocks, `OnThisPage`, `FAQAccordion` and `ContactForm`.
- `content/services.ts` entry replaced with a lean pointer:
  - url `/software-development/software-architecture-consulting`, which drives `sitemap_services.xml`
  - parent `/software-development/` and siblings set
  - no FAQs or placeholders
- The `[slug]` route no longer generates the old path.

## M. Old URL redirect verification

Rules are in `next.config.ts`: the www host rule first, then the general rule, both `statusCode: 301`. Results from the local production build (`next start -p 3105`):

| Request | Result |
|---|---|
| `/software-development/software-architecture-consulting` | 200 |
| `/services/software-architecture-consulting` | 301 → `/software-development/software-architecture-consulting` (one hop, no loop) |
| `…?utm_source=test&x=1` | 301, query preserved |
| `Host: www.…` (curl) | 301 → `https://clickmastersapplicationdevelopment.com/software-development/software-architecture-consulting` |
| `/services/software-architecture-consulting/` | 308 (Next slash strip) → 301, two hops. A one-hop rule needs nginx; same as earlier pages. |

**Needs production:**
- Deploy, then re-run the checks on the live domain.
- The www TLS certificate does not cover www, so www requests fail before any redirect. This is site-wide.
- Optional nginx rule for the trailing-slash variant.

## N. Metadata and schema changes

- **Title:** "Software Architecture Consulting Services | ClickMasters" (55 characters; brand capitalisation fixed).
- **Description** (153 characters, shortened after the second audit): "Software architecture consulting: reviews of existing systems, designs for new ones and decision records with trade-offs, so your choices are defensible."
- **H1:** "Software Architecture Consulting for Decisions That Are Expensive to Reverse".
- **Canonical, og:url, og and twitter:** all on the new URL. `summary_large_image` with the default OG image. `robots: index, follow`.
- **JSON-LD @graph:**
  - Removed FAQPage (FAQ rich results are limited to government and health sites).
  - The global Organization is kept.
  - WebPage, with dateModified 2026-12-23.
  - Service: name "Software Architecture Consulting", alternateName, provider = Organization @id, areaServed US, isRelatedTo the pillar and IT consulting.
  - OfferCatalog: the 12 service names, with no prices.
  - BreadcrumbList: Home › Software Development › Software Architecture Consulting.
  - No ratings, reviews, prices, addresses, certifications or guarantees.
  - Parses cleanly (verify script).

## O. UX and technical improvements

- **Hero:** a definition-led value proposition; verified stats; a "What happens when you get in touch" panel; NDA and IP points.
- **Primary CTA:** "Discuss Your Software Architecture". Secondary: "When you need a review", an anchor that supports the honest-routing message.
- **Mid-page CTAs:** "Plan Your Architecture Assessment" (assessment section) and "Request an Architecture Review" (cost). Final: "Talk to a Software Architect". All go to the on-page form or `/contact`; no free consultation or guaranteed response is promised.
- **Navigation:** a sticky "On this page" bar on xl screens and a collapsible list below xl. Section numbers match the bar.
- **Tables:** all have screen-reader captions, `th scope` and horizontal scroll containers. No page-level overflow at 320, 360, 390, 768 or 1440 px (Playwright).
- **Images:** decorative icons only, `aria-hidden`; no content images, so no alt text is needed.
- **Form:** `ContactForm` gained three optional props (`messageLabel`, `messagePlaceholder`, `submitLabel`). The defaults keep the existing wording, so /contact and every other page are unchanged (checked: /contact still shows "Send project details"). On this page the form reads "What system or decision do you need reviewed?" with the button "Send assessment request".

## P. Files modified

**New:**
- `components/services/SoftwareArchitectureConsultingPage.tsx`
- `app/software-development/software-architecture-consulting/page.tsx`
- `docs/SEO-SOFTWARE-ARCHITECTURE-CONSULTING-2026-12.md`

**Changed:**
- `next.config.ts`: 2 × 301 rules.
- `content/services.ts`:
  - The architecture entry is now a lean pointer.
  - Inbound links rewritten.
  - IT consulting "covers" bullets now route architecture reviews and due diligence here (cannibalization fix).
  - Microservices intro links here.
  - The MVP and desktop CTA strings say "aim to reply".
- `content/resources.ts`: inbound links rewritten, plus a link from the `/resources/architecture/` hub.
- `content/blogs.ts`, `compare.ts`, `ebooks.ts`, `home.ts`: inbound links.
- `components/landingPage/AppServices.tsx`, `components/pillars/{Insights,SoftwareDevelopment,TeamsModernization}Pillar.tsx`, `components/services/{CustomSoftwareDevelopment,EnterpriseSoftwareDevelopment,SaasDevelopment}Page.tsx`: inbound links.
- `lib/pillars.ts` (navigation and mega menu) and `lib/content-dates.json` (key moved, 2026-12-23).
- `app/contact/contact-form.tsx`: the optional copy props described in §O. This is a shared change and backward-compatible.

## Q. Build and test results

Local production build, `next start -p 3105`, run after the audit fixes.

**Build and static checks:**
- `tsc --noEmit`: clean.
- ESLint on the changed files: clean.
- `next build`: succeeded. The new route is prerendered as static.

**Redirects and metadata:**
- Redirect matrix as in §M. Re-run after the fixes: new URL 200; old URL 301 in one hop; query kept; www → https apex.
- Metadata and canonical are correct.
- One H1, 124 headings, no level skips.

**Content and links:**
- No banned strings (placeholders, 98%, 4.9/5, 24/7, prices, "certified").
- JSON-LD parses: Organization, WebPage, Service, BreadcrumbList.
- Sitemap contains the new URL and not the old one.
- 47 of 47 internal links in `<main>` return 200 with no redirect. The auditor counted 49 unique links, including the form and privacy link, plus 23 `#` anchors, all present.
- Inbound links checked on `/`, `/software-development`, the custom, enterprise and SaaS pages, `/services/it-consulting/`, `/services/microservices-development/` and `/resources/architecture/`: new URL linked, old URL absent.

**Mobile:** Playwright at 320, 360, 390, 768 and 1440 px shows no horizontal page overflow.

**Lighthouse (mobile, local):**
- Run 1: Performance 61, Accessibility 100, Best Practices 100, SEO 100 (TBT 1.6 s).
- Run 2, performance only: Performance 67, LCP 4.0 s, TBT 790 ms, CLS 0.
- The site-wide header and menu JavaScript dominates, so performance matches the earlier pages.
- DOM size is 3,470 elements. The page is long (about 8,100 words in `<main>`, much of it in tables).

## R. Independent second audit scores

The audit was done by a separate agent with no access to this report. It read the code and the rendered page and checked facts against primary sources (Google Cloud framework, Kubernetes overview, Azure circuit breaker). It scored the page **82.2 / 100** before fixes. Scores are not a ranking prediction.

| # | Category | First audit | After fixes | Evidence and what changed | Remaining |
|---|---|---|---|---|---|
| 1 | Keyword research & targeting | 84 | 86 | Primary term about 20 times in about 8,000 words, which is natural. The IT consulting page no longer claims "architecture reviews" as its own. | No reliable volume data beyond the Keyword Planner import |
| 2 | Search intent alignment | 86 | 86 | Covers what, when and when not, deliverables, process and cost drivers | Long for a quick-scan buyer |
| 3 | Competitor differentiation | 80 | 85 | Honest routing, trade-off tables, a real ADR example, prioritisation method. The IT consulting overlap is fixed. | — |
| 4 | Technical depth & accuracy | 88 | 92 | C4 "first three of four levels"; Nygard template stated with our "options considered" addition; "Distributed systems" moved out of the pattern table into a note; stream ordering "within a partition or key" | "Refactor" is defined on the page but differs from AWS's 7 Rs usage |
| 5 | On-page SEO | 85 | 88 | Description cut from 160 to 153 characters; duplicate H3 renamed "Scaling the workload" | 23 H2s is a lot, by design (one per topic) |
| 6 | Technical SEO | 88 | 88 | One-hop 301 with query kept, www handled, sitemap correct | Trailing-slash variant needs nginx for one hop. WebPage `isPartOf` references the `#website` node output only on the home page, the same as the other pages in the series. |
| 7 | Internal linking | 80 | 87 | New contextual inbound links from IT consulting, microservices and the architecture hub | Legacy modernization page has no contextual link yet (its copy is outside scope) |
| 8 | E-E-A-T & factual trust | 74 | 76 | "First conversation" promise softened; no fabrication | No named author or reviewer; no architecture case study; "Talk to a Software Architect" CTA (requested in the brief) implies an architect role, which the company should confirm |
| 9 | UX & conversion | 74 | 80 | Form copy now fits an assessment request; "inquiry" spelling unified | Page length; the sticky header can cover a field that fails validation (shared form behaviour) |
| 10 | Mobile & accessibility | 83 | 83 | No overflow; labels, captions and `th` scope all present | Table scroll wrappers (shared `ServicePageParts.Table`) are not keyboard-focusable regions, left unchanged as a shared component |

**Average after fixes: about 85 / 100** (self-assessed re-score after the documented fixes; no second agent pass).

Not changed, with reasons:
- The CTA "Talk to a Software Architect" was specified by the brief. It is flagged in §S.
- Scroll-region focus and the form's scroll margin are shared components and would change every service page. Recommended as a separate site-wide fix.
- The reliability and database tables were kept. The brief asked for those topics, and they are compact.
- `datePublished` was not added because the original publish date is unknown.

## S. Remaining issues requiring company confirmation

1. **Technical due diligence:** confirm whether ClickMasters delivers formal pre-acquisition or investment technical diligence. The page currently offers a scoped technical review only, and says legal, financial and commercial diligence is not provided.
2. **Software architect role:** confirm a named person or role who leads these engagements, so the "Talk to a Software Architect" CTA is backed. A real, verified author or reviewer byline would also lift E-E-A-T.
3. **Architecture case study:** none exists. Publish one with client permission (context, problem, scope, options, recommendation, implementation role, verified outcome), or keep the illustrative scenarios.
4. **Methods:** confirm the team actually uses ATAM-style scenarios, C4 diagrams and ADRs in engagements as described. They are described as the method, without certification claims.
5. **IT consulting page:** still says "fixed-milestone pricing" and "senior engineers" and has a trust-bar placeholder. It is outside this page's scope and should be rebuilt in its own pass.
6. **Microservices development page:** intro still says "fixed-milestone pricing, senior engineers". Same as item 5.
7. **Production:**
   - Deploy, then re-run the checks on the live domain.
   - Fix the www TLS certificate, which is site-wide.
   - Optionally add an nginx rule so `/services/software-architecture-consulting/` (trailing slash) redirects in one hop.
   - Submit the new URL in Search Console.

**Final URL (after deployment):** https://clickmastersapplicationdevelopment.com/software-development/software-architecture-consulting

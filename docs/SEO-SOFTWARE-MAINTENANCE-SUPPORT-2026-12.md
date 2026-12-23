# Software Maintenance & Support page: audit, rewrite and URL migration (Dec 2026)

Branch: `fix/seo-audit-2026-12`. This is the seventh page in the series, after the custom, enterprise, SaaS, MVP, desktop and architecture pages.

- Old URL: `https://clickmastersapplicationdevelopment.com/services/software-maintenance-support`
- New URL: `https://clickmastersapplicationdevelopment.com/software-development/software-maintenance-support`

Sections A–D and the outline were written before any code changed.

## A. Initial audit findings (23 Dec 2026)

### Routing and repository

**How the page renders today**
- The page is a `content/services.ts` entry rendered by the generic `app/services/[slug]/page.tsx` template, which uses `HeroHeader` with the shared 4.9/5, 98% and 24/7 template stats.
- There is no special component.

**Does the new URL fit?**
- The Software Development pillar (`components/pillars/SoftwareDevelopmentPillar.tsx`, `lib/pillars.ts`) already lists "Software Maintenance & Support" as one of its services. It describes maintenance as covering software "whether we built the software or are taking it over from another team".
- The six earlier siblings already live under `/software-development/`.
- **The migration is consistent with the site structure.**

**Sitemap**
- `sitemap_services.xml` is built from the entry `url`.
- The `[slug]` route only generates `/services/*` URLs, so changing the url removes the old page from both.

**Inbound links**
- About 190 references to the old URL across 30 files. Most are template boilerplate: 94 in `content/services.ts` (the generic "support path" and "SLA-backed support" links in dozens of generated pages) and 57 in `content/solutions.ts`.
- The rest are spread across:
  - `app/about/page.tsx` and `app/contact/page.tsx`
  - `Footer.tsx`, `PostLaunchSection.tsx` (home page), `Services.tsx`, `AppServices.tsx` and `CustomApplicationDevelopment.tsx`
  - The Business Solutions, Industries, Insights, Mobile, Software Development, Teams & Modernization and Web pillars
  - The six migrated service components
  - `content/frameworks.ts`, `home.ts`, `industries.ts`, `platforms.ts`, `resources.ts` and `technologies.ts`
  - `lib/pillars.ts` and `lib/content-dates.json`

### Live page (curl, 23 Dec 2026)

**Status**
- Old URL: 200, no redirect.
- New URL: 404, because it is not deployed yet.
- The live site predates the local branch. Its menus still link every sibling at `/services/*`.
- The production www certificate does not cover www. This is a site-wide issue, already reported.

**Metadata**
- Title: "Software Maintenance & Support Company | Clickmasters". The brand casing is inconsistent.
- Description: "…senior engineers, fixed-milestone pricing & honest scoping. Talk to an expert." This is generic template text, and "fixed-milestone" is project language that does not fit a support service.
- Canonical and og:url point to the old URL. There is no robots meta tag.

**Headings**
- H1: "Software Maintenance & Support".
- One content H2. "How We Deliver", "When This Is the Right Investment", "Recent Work", the FAQ and the CTA are all H3s, so the outline is broken.

**Template leaks**
- The hero shows the visible labels "Service", "Tier 2", "Commercial" and the raw keyword.
- Eyebrow labels are truncated, for example "[ WHAT OUR SOFTWARE · 01 ]".
- A stray "— Support" appears.

**Thin content**
- Three bullets: "SLA response tiers with monitoring and patching", "Dependency currency and security updates" and "Standing improvement backlogs with quarterly roadmaps".
- "How We Deliver" is generic project copy (milestones, weekly demos), and its "support path" link points to the page itself.
- Missing entirely: maintenance types, incident process, takeover and onboarding, backups, compatibility, security process, and any difference from modernization, QA or DevOps.

**Placeholders**
- `[Trust bar: proof points]]`.
- "Recent Work" contains no work. The source asks for "1–2 verifiable case studies", and the visible section repeats the cost FAQ.
- `[PLACEHOLDER range]`.
- `[Form] [Calendar embed]`.
- The `productionNote` says "enrich … before indexing".

**Unverified claims**
- 4.9/5 (×2).
- "98% Retention" and "98% Satisfaction", which contradict each other.
- 24/7 Support, Enterprise Security, GDPR compliant.
- "SLA-backed maintenance", "SLA response tiers" and "SLA-backed support", with no tier, hours or times defined anywhere.
- "Senior engineers" and "fixed-milestone pricing".
- "4–8 weeks" and "phase quarterly". These are project milestones and are wrong for maintenance.
- "Documentation and training included" and "repositories from day one".

**FAQs**
- Five generic questions: cost (placeholder), delivery time (project), existing systems, IP, and after launch (a self-link).
- FAQPage JSON-LD duplicates them.

**Schema**
- Organization, Service (name "…Company", old URL), BreadcrumbList (Home › Services › …, the wrong hierarchy) and FAQPage.

**CTAs**
- Generic "Start Your Project", "Schedule a Call", "Get Started Now" and "Contact Us Today", all pointing to `/contact`. There is no maintenance-specific CTA.

**Images**
- Logo only.

**Internal links in the body**
- A self-link (×2), plus QA, build-vs-buy, cost guides (×2), staff augmentation and dedicated teams.
- There are no links to legacy modernization, reengineering, DevOps, performance optimization, cybersecurity or the takeover guides.

### Verified support commitments in the repo

- **Home page `PostLaunchSection`:** "Our post-launch support can cover: bug fixes, security updates, performance improvements, feature enhancements, compatibility updates, application monitoring, integration updates, scalability improvements." This is a capability list, not a service level.
- **Software Development pillar:** maintenance for software "whether we built the software or are taking it over"; "Issues handled to agreed response times". These are agreed, not fixed.
- **About page:** "Design, testing & support … maintenance once real users arrive", an NDA, a free written quote with milestones and expected timeline, and "We aim to answer every inquiry within 24 hours".
- **`/about/security` FAQ:** code and IP are assigned on payment.
- **Not found anywhere:** coverage hours, 24/7 availability, severity tiers, response or resolution times, uptime, service credits, maintenance-hour bundles, a monitoring toolset, or approved prices.

### Duplicate content

- "How We Deliver", the honest-routing paragraph and the FAQs are shared house text that appears almost word for word on dozens of generated service pages, including Android, architecture (before its rebuild) and outsourcing.
- Nothing on the current page is unique to maintenance.

### Claims check

| Claim | Evidence | Action |
|---|---|---|
| Founded 2014, 150+ projects, 120+ clients | `lib/company.ts` | Keep |
| NDA, free written quote, aim to reply within 24 hours | About page | Keep, with the About page wording |
| Code and IP assigned on payment | `/about/security` | Keep |
| Support for software built by other teams | Pillar copy, home `PostLaunchSection` | Keep, conditional on an onboarding assessment |
| Capability list: bug fixes, security updates, monitoring, compatibility, integrations, performance, enhancements | Home `PostLaunchSection` | Keep as what support "can cover", scoped per agreement |
| Agreed response times | Pillar ("agreed response times") | Keep as "agreed in your support agreement". No numbers. |
| 24/7, SLA tiers, response or resolution times, uptime, service credits | None | Remove. Explain the concepts and say they are set per agreement. |
| 4.9/5, 98%, Enterprise Security, GDPR compliant | None | Remove |
| Senior engineers, fixed-milestone pricing, 4–8 weeks, quarterly | None | Remove |
| Engagement models (retainer, hours, project fixes, dedicated team) | Dedicated teams and staff augmentation pages exist; no approved maintenance retainer terms | Describe as "options we can discuss", not as fixed products. **Flag.** |
| Maintenance case studies | None. The three published case studies are web and mobile builds. | Illustrative scenarios, labelled |
| Specific tools (Sentry, Datadog and so on) | No evidence ClickMasters standardizes on any | Describe categories of tooling. Work with the client's tools or recommend some during onboarding. |

## B. Keyword research and mapping

**Data sources**
- The only volume figure in the repo is `metadata.searchVolume` "500.0 avg monthly (Keyword Planner import)" for "software maintenance and support services". No other reliable volume or difficulty data was available, so none is given.
- The search results were checked on 23 Dec 2026 (US, standard search).

**What the results show**
- **Commercial head terms are vendor service pages.** "Software maintenance and support services", "software maintenance company" and "software maintenance services" all return ScienceSoft (several URLs), Itransition, Innowise, Cloudflight, Redwerk, SaM Solutions and others, plus the DesignRush directory.
- **"Application maintenance and support"** returns vendor application-maintenance pages, some enterprise.
- **"Application support services"** is mixed, including university IT pages.
- **Informational queries** are won by IEEE, SWEBOK, Wikipedia, university pages, ITSM guides and blogs:
  - maintenance types
  - "preventive corrective adaptive perfective"
  - "software maintenance SLA"
  - "software maintenance cost"
- **"Take over software from another developer"** is informational only. **No vendor owns it commercially.**

| Keyword | Intent | Priority | Target page | Placement | Reason |
|---|---|---|---|---|---|
| software maintenance and support services | Commercial | **Primary** | This page | Title, H1, description, first paragraph, one H2 | Repo datum (500/mo), and the results are vendor service pages |
| software maintenance services | Commercial | Secondary | This page | Hero copy, services H2 | Same results |
| software maintenance company | Commercial | Secondary | This page | "Choosing a … company" H2 | Same intent |
| application maintenance and support | Commercial | Secondary | This page | Definition section, Service `alternateName` | Strong variant |
| application support services / software support services | Commercial | Secondary | This page | Definition (maintenance vs support) | Variant |
| custom software maintenance / ongoing software maintenance | Commercial | Supporting | This page | Body copy, once each | Natural variants |
| software maintenance outsourcing / maintenance team | Commercial | Supporting | This page | Engagement options | Mixed results |
| legacy application support / maintenance for existing applications / third-party software maintenance | Commercial | Supporting | This page (takeover section) | Takeover H2 and FAQ | An underserved commercial angle |
| post-launch software support | Commercial | Supporting | This page | Definition section | Matches the home page wording |
| corrective / adaptive / perfective / preventive maintenance | Informational | Supporting | This page (section) | Maintenance types H2 and H3s | Educational results; a section-level answer suits buyers |
| application monitoring services | Commercial | Supporting | This page | Monitoring H2 | Part of the service |
| software security patching / dependency updates | Mixed | Supporting | This page | Security and dependencies H2s | Part of the service |
| software incident management | Informational | Supporting | This page | Incidents H2 | Process explanation |
| software maintenance SLA / contract | Informational | Supporting | This page | SLA H2, FAQ | Buyers need the definitions |
| application support and maintenance cost | Informational / commercial | Supporting | This page (cost drivers) | Cost H2 | No prices (business decision). The 15–20% rule of thumb from blogs is not repeated as ClickMasters data. |
| application performance optimization | Commercial | **Not targeted** | `/services/application-performance-optimization/` | Link from the performance section | That page owns the term |
| legacy modernization / application modernization | Commercial | **Not targeted** | `/services/legacy-software-modernization/` | Link | That page owns the term |
| QA / regression testing services | Commercial | **Not targeted** | `/services/qa-software-testing/` | Link | That page owns the term |
| DevOps / CI/CD / observability setup | Commercial | **Not targeted** | `/services/devops-services/` | Link | That page owns the term |
| dedicated team / staff augmentation | Commercial | **Not targeted** | The respective pages | Engagement options, link | Those pages own the terms |

### Keyword ownership

| Page | Owns | How this page differs |
|---|---|---|
| `/software-development` (pillar) | Broad software development lifecycle | This page is a supporting child |
| **This page** | Keeping live software working, secure and current: corrective, adaptive, perfective and preventive work, monitoring, incidents, updates, takeover | Operational care of production software over time |
| Legacy software modernization | Migrating, re-platforming or replacing outdated systems | Maintenance keeps the system running. A structural change is routed to modernization. |
| Software architecture consulting | Assessments, design and ADRs | Maintenance raises risks. Architecture decides structural fixes. |
| QA and software testing | Test strategy and automation as a service | Maintenance runs regression tests on each change; building a test program is QA |
| DevOps services | CI/CD, infrastructure and observability as a service | Maintenance uses pipelines and monitoring; building or rebuilding them is DevOps |
| Application performance optimization | Dedicated performance programs | Maintenance does routine, measure-first fixes; larger programs are routed there |
| Dedicated teams / staff augmentation | Capacity models | Linked as engagement options |
| Custom software development | New builds | New features beyond the agreed maintenance scope are scoped as development |

## C. Competitor research

The competitors below come from the actual results for the commercial head terms. Educational sources (SWEBOK, NIST, Google SRE, AWS docs) were used only as **technical references**.

| Competitor | Strengths | Weaknesses |
|---|---|---|
| ScienceSoft (scnsoft.com) | Covers all maintenance types plus emergency; L1–L4 support levels and P1–P4 priorities; coverage options from 8×5 to 24×7; onboarding and knowledge-transfer phases; the most transparent pricing | Long; tools and awards dominate; no explanation of response vs resolution vs uptime; experience figures are inconsistent |
| Itransition | The four types, L1–L3, and a 5-step transition (audit, proposal, roadmap, handover, support) | No service-level numbers; vague on security |
| Cloudflight | The strongest dependency content (Renovate/Dependabot, patch/minor/major upgrades); OpenTelemetry; EU regulation | No takeover process |
| Assemblysoft (specialist) | **The best takeover content**: discovery and onboarding phases, what the client hands over, credentials through a vault; compensating controls for end-of-life frameworks; a clear support vs migration vs modernization split; "Do you support software you didn't build?" FAQ | Numbers deferred to another page |
| Redwerk | The four types; named case studies | Unexplained "75% retention"; no onboarding |
| Innowise | Severity triage, root-cause analysis, updates tested before release | 1,600+ projects and ISO badges carry the page; generic |

### Gap analysis (what ClickMasters can add without inventing claims)

1. **Response vs resolution vs availability vs uptime**, defined and separated. No competitor defines them. This also explains why the page publishes no numbers: they are agreed per application.
2. **Severity classification.** Explain how a critical incident differs from a normal bug, with no times attached.
3. **Incident vs problem**: restoring service vs removing the cause, plus blameless postmortems (Google SRE).
4. **Inherited-software onboarding** in 11 steps: what the client provides, secure credential handover (a vault or the client's identity provider, never email, with rotation afterwards), and **an assessment before any coverage is promised**. This topic is underserved commercially.
5. **Maintenance vs new development boundary**, with an explicit split of the backlog.
6. **Maintenance vs modernization, architecture, QA and DevOps**, with routing.
7. **Backups are proven by restores**: RTO and RPO defined by the business (AWS DR whitepaper wording), with restore tests.
8. **Measure-first performance work** using the four golden signals.
9. **Runtime support windows as adaptive-maintenance drivers.** Use durable facts: Node.js LTS lines (about 30 months), .NET LTS (3 years) and STS (2 years), Python (about 5 years), PostgreSQL majors (5 years), and Google Play's annual target-API requirement. Avoid version-specific dates that go stale.
10. **Dependency hygiene**:
    - Security updates vs version updates (Dependabot).
    - SemVer major means breaking changes.
    - Forced automatic fixes can pull in major versions (`npm audit` docs).
    - SBOMs (CycloneDX).
    - OWASP Top 10:2025 A03 Software Supply Chain Failures, **not** the 2021 "A06" numbering.
11. **Exploited-first prioritization** using CISA KEV, **without** presenting federal directive deadlines as rules that apply to everyone.
12. **What you receive on exit** (reverse handover).

## D. Search intent and page positioning

**Intent**
- Businesses with live software (built by us, another vendor, or an in-house team that has moved on) want to know:
  - what maintenance covers
  - whether a provider will take over code it did not write
  - how bugs and incidents are handled
  - what service levels mean
  - how cost is set
  - how to start

**Positioning**
- Structured, proactive care for production software: monitoring, triage, planned security and dependency work, controlled releases and a visible improvement backlog.
- Every service level is agreed per application after an assessment. None is promised from a template.
- Takeover of other teams' software is a first-class path, gated by an onboarding assessment.

**Page basics**
- **Title:** "Software Maintenance and Support Services | ClickMasters".
- **H1:** "Software Maintenance and Support Services for Live Applications".

**CTAs**
- Hero primary: "Discuss Software Maintenance". Secondary: "Taking over existing software?" (an anchor to the takeover section).
- Takeover section: "Review Your Existing Software".
- Cost box: "Request an Application Assessment".
- Final: "Get Ongoing Application Support".
- All point to the on-page form (`#plan`, formId `maintenance_support`) or `/contact`. No free assessment and no guaranteed response time.

### Content outline

1. **Hero.** A definition-led value proposition; verified stats; a "What happens when you get in touch" panel; NDA and IP.
2. **What software maintenance and support are.** Maintenance vs support; why software decays (dependencies, runtimes, OS and browsers, vulnerabilities, APIs, requirements); building vs maintaining.
3. **Four types of software maintenance.** Corrective, adaptive, perfective and preventive, each with examples and when you need it. Cite ISO/IEC/IEEE 14764 and SWEBOK, including the correction and enhancement grouping.
4. **What our maintenance and support services cover.** Service cards based on the home-page capability list.
5. **Monitoring and proactive support.** What is watched (golden signals, logs, jobs, database, APIs); monitoring vs alerting vs incident response vs root-cause analysis vs prevention; "monitoring does not prevent outages".
6. **Bug fixes and incident management.** An 11-step flow; severity table (descriptions only); incident vs problem; postmortems.
7. **Security maintenance.** Patch management (NIST SP 800-40r4); KEV prioritization; dependency scanning, SBOM, OWASP A03:2025; access reviews, secrets, config, logging; "reduces risk, does not guarantee security".
8. **Dependency, framework and runtime upgrades.** SemVer; security vs version updates; support windows; plan, test, staged rollout, rollback.
9. **Performance and reliability maintenance.** A measure-first 5-step approach; typical fixes; link to the performance optimization page.
10. **Database maintenance.** Health, indexes, queries, storage, version upgrades, integrity, connections, replication. No database administration or 24/7 promise.
11. **Integrations and API maintenance.** Version changes, expiring credentials, webhooks, rate limits, sync, retries.
12. **Backup and recovery.** Backups vs proven recovery; RTO and RPO; restore tests; no frequency or recovery time promised.
13. **Compatibility and release management.** Browsers, operating systems, mobile OS, store requirements; release checklist.
14. **Improvements and new development.** A boundary table.
15. **Maintaining software built by another team.** 11 onboarding steps, what to provide, secure access, assessment before coverage.
16. **Service levels and support models.** Definitions table (response, resolution, availability, uptime and others); the dimensions agreed in a support agreement; engagement options to discuss.
17. **Maintenance process and deliverables.** 11 stages, each with what happens, why it matters and what you receive.
18. **Documentation and knowledge transfer.** Including the exit handover.
19. **Maintenance vs related services.** A routing table.
20. **Cost drivers.** Table plus a quote CTA; maintenance vs hosting and licence costs.
21. **Illustrative maintenance scenarios.** Labelled; no case study.
22. **Choosing a maintenance company.** What to prepare, and questions to ask with our answers.
23. **Form, FAQ, related links, final CTA.**

## E. Content improvements

| Old page | New page |
|---|---|
| One content H2; FAQ and CTA set as H3 | 24 numbered H2 sections, 127 headings, no level skips |
| Three bullets ("SLA response tiers…") | 12 service cards drawn from the home page's verified support list |
| Generic "How We Deliver" project copy that links to itself | An 11-stage maintenance process. Each stage states what happens, why it matters and what you receive. |
| No definition | Maintenance vs support; six reasons software needs ongoing work; building vs maintaining; proactive vs reactive |
| — | The four maintenance types, each with examples and when you need it, grouped as correction and enhancement |
| "Monitoring and patching" | A monitoring section covering eight signal areas, plus a table separating monitoring, alerting, incident response, root-cause analysis and prevention |
| — | Bug and incident flow (11 steps), severity table with no times, incident vs problem, blameless postmortems |
| "Dependency currency and security updates" | A security maintenance section (8 cards) and a dependency, framework and runtime upgrade section (SemVer table, planned upgrade steps, support windows) |
| — | Sections on performance (measure first), database, integrations and APIs, backup and recovery, and compatibility and release management |
| — | A maintenance vs new development boundary table |
| — | **Maintaining software built by another team:** 11 onboarding steps, what to provide, secure access and credential rotation, assessment before coverage, CTA |
| "SLA response tiers" | A service levels section: definitions of availability, response, resolution, uptime, severity, escalation, windows and reporting; what a support agreement sets out; engagement structures confirmed per quote |
| — | Documentation, knowledge transfer and exit handover |
| — | A routing table: maintenance vs modernization, re-engineering, architecture, QA, DevOps, performance, teams, staff augmentation |
| Price placeholder, 4–8 weeks, quarterly | 15 cost drivers; maintenance vs hosting and licence costs; quote CTA |
| Empty "Recent Work" | Four labelled illustrative scenarios and a note that no maintenance case study is published yet |
| 5 generic FAQs | 9 maintenance FAQs: definition, types, other teams' software, response vs resolution, out-of-hours support, maintenance vs development, security updates, cost, NDA and IP |
| `[Form] [Calendar embed]` | On-page form (`formId="maintenance_support"`) with support-specific wording, a "do not include passwords" note, and the four requested CTAs |

## F. Maintenance categories covered

The categories follow ISO/IEC/IEEE 14764 terminology and the SWEBOK definitions. Correction covers corrective and preventive; enhancement covers adaptive and perfective.

- **Corrective:** production defects, unexpected behaviour, root-cause investigation, regression testing, and an emergency workaround before the permanent fix.
- **Adaptive:** OS, browser and mobile OS changes; framework, runtime and database versions; third-party APIs; infrastructure; regulatory changes.
- **Perfective:** performance, usability, small features, workflows, code quality, user feedback.
- **Preventive:** dependency updates, patching, cleanup, technical debt, monitoring improvements, backup validation.

The 2022 edition's exact category list could not be fetched (iso.org returned 403), so the page does not claim any category additions from 2022.

## G. Technical maintenance topics added

Sources are in §C and were paraphrased, not copied.

- **Monitoring:**
  - The four golden signals (Google SRE).
  - Availability, errors, logs, resources, database, APIs and jobs.
  - "Monitoring finds problems sooner; it does not prevent every outage."
  - No toolset is claimed. We work with the client's tools or recommend options during onboarding.
- **Incidents:**
  - An 11-step flow.
  - Severity vs priority.
  - ITIL-style incident vs problem.
  - Blameless postmortems (Google SRE).
- **Security:**
  - Patch management as preventive maintenance (NIST SP 800-40r4).
  - KEV-first prioritization.
  - Software composition analysis (SCA), SBOMs and OWASP Top 10:2025 A03 Software Supply Chain Failures (not the 2021 "A06" numbering).
  - Access reviews, auth updates, secrets, configuration, logging.
  - Federal remediation timelines are described as not binding on private companies; BOD 22-01 is revoked and is not cited.
  - "Reduces risk; cannot guarantee security."
- **Upgrades:**
  - The SemVer patch/minor/major table.
  - The risk of automatic fixers pulling in major versions (npm audit `--force`).
  - Dependabot pull requests are reviewed and tested before merge.
  - Durable support windows: Node LTS about 30 months, .NET LTS 3 years and STS 2 years, Python about 5 years, PostgreSQL 5 years, with "check the vendor's current policy".
  - Version-specific end-of-life dates were left out because they go stale.
- **Performance:** a five-step measure-first approach. No improvement percentages.
- **Database:** health, indexes and queries, storage, version upgrades, zero-downtime migrations, integrity. Explicitly "not a standalone DBA service".
- **Integrations:** seven common breaking changes and how each is handled (deprecations, auth, expiring credentials and certificates, webhooks, rate limits, sync drift, outages).
- **Backup:**
  - Backup vs proven recovery.
  - RTO and RPO defined by the business (AWS DR wording).
  - Restore testing, retention, monitoring, DR plan.
  - No frequency or recovery time promised.
- **Compatibility:**
  - Browsers ship "every few weeks". Chrome's current cadence differs from the old 4-week figure, so no number is given.
  - Yearly mobile OS releases; Google Play target API requirement.
  - Release management.

## H. Existing software takeover improvements

- A dedicated `#takeover` section, linked from the hero's secondary CTA, the FAQ and the "Review Your Existing Software" CTA.
- The 11 onboarding steps are the brief's list. Each step has a concrete check, such as "confirm you own the repositories and accounts, and that we can build the code from source".
- What the client provides: 9 items.
- **Secure access:**
  - Named accounts in the client's own identity provider, repository host and cloud console, with least privilege.
  - Secrets shared only through a password manager or vault, never by email or chat.
  - The previous team's credentials are rotated.
  - The form also says "Please do not include passwords or keys".
- "We assess the application before promising coverage … not every application can be taken over in its current state without preparatory work."
- Links to the onboarding-external-team and switching-vendors guides.

## I. Verified SLA and support commitments retained

- **No SLA numbers, coverage hours, response or resolution times, uptime or service credits are published.** None exists in approved company material.
- Retained, from verified sources:
  - "Service levels are agreed for your application after we have assessed it" and "Response times are agreed in your support agreement". Source: the pillar's "agreed response times".
  - The support capability list, from the home page `PostLaunchSection`.
  - Support for software built by other teams, from the pillar.
  - The aim to reply to inquiries within 24 hours, from the About page. This is clearly about inquiries, not incidents.
  - NDA, free written quote, and IP assigned on payment.
- The severity table describes handling only, and says the targets are set in the agreement.

## J. Unsupported claims removed or flagged

| Claim | Action |
|---|---|
| 4.9/5, 98% retention or satisfaction, Enterprise Security, GDPR compliant | Removed: the dedicated component does not use the template stats |
| 24/7 Support | Removed. The FAQ says no standard coverage model is published and coverage is agreed per application. |
| "SLA-backed maintenance", "SLA response tiers", "SLA-backed support" | Removed from this page. **Flagged:** the anchor text "SLA-backed support" still appears in the generated boilerplate of dozens of other pages in `content/services.ts` and `content/solutions.ts`. The links now point to the new URL, but the wording is outside this page's scope. |
| Senior engineers, fixed-milestone pricing | Removed |
| 4–8 weeks; quarterly phasing | Removed |
| "Documentation and training included"; "repositories from day one" | Replaced with scope-based documentation and "assigned on payment" |
| Monitoring tools | None named as standard |
| Engagement models (ongoing agreement, capacity allocation, project fixes, dedicated team) | Shown as "ways maintenance can be structured", with "which we can offer … is confirmed in the written quote". **Flagged for confirmation.** |
| Database administration or round-the-clock database coverage | Explicitly not offered as a standalone service |

## K. Case-study placeholder resolution

- The three published case studies (telehealth, fleet, e-commerce) are platform builds, and no approved maintenance engagement material was found.
- "Recent Work" was replaced with four scenarios, each badged **Illustrative**: a takeover after a vendor left, a runtime reaching end of life, failing integrations, and care for a newly launched application.
- The lead says: "They are not client projects. We have not yet published a maintenance case study."

## L. Pricing and timeline changes

- Removed `[PLACEHOLDER range]`, "4–8 weeks", "phase quarterly" and "fixed-milestone".
- Added 15 cost drivers (the brief's list).
- Added: "We do not publish fixed prices or an average monthly fee. The estimate depends on the application assessment and the support coverage you agree."
- Maintenance is separated from hosting, licence and infrastructure costs.
- Added a "Request an Application Assessment" quote CTA. The CTA does not describe the assessment as free; only the written quote is described as free, per the About page.
- The "15–20% of build cost per year" rule of thumb from competitor blogs was deliberately not used.

## M. Internal links added or corrected

**Outbound from the page.** There are 28 unique internal URLs in `<main>`. All return 200 with no redirect on the local build. The auditor counted 26 unique links plus 24 `#` anchors; every anchor exists.

| Section | Destination | Anchor | Reason |
|---|---|---|---|
| Definition | /software-development | software development services | Parent pillar |
| Monitoring | /services/devops-services/, /resources/cloud-devops/monitoring-observability-stack/ | DevOps services, observability stack guide | Observability setup belongs to DevOps |
| Security | /services/cybersecurity-services/, /resources/security-compliance/third-party-dependency-risk/, /resources/cloud-devops/managing-secrets/ | descriptive | Penetration testing and compliance belong elsewhere; depth |
| Performance | /services/application-performance-optimization/ | application performance optimization | That page owns the term |
| Database | /services/database-development/, /resources/software-engineering/zero-downtime-database-migrations/ | descriptive | Larger database work; depth |
| Integrations | /resources/software-engineering/api-versioning-strategies/, /services/api-development/ | descriptive | New integrations |
| Backup | /resources/cloud-devops/disaster-recovery-rto-rpo/ | RTO and RPO | Depth |
| Compatibility | /services/qa-software-testing/ | QA and software testing | Test programs belong to QA |
| Improvements | /software-development/custom-software-development | custom software development | Larger features |
| Takeover | /resources/hiring-developers/onboarding-external-dev-team-codebase/ | onboarding an external team to your codebase | Depth |
| Service levels | /services/dedicated-development-teams/ | dedicated development teams | Capacity model |
| Boundaries | legacy modernization, re-engineering, architecture, QA, DevOps, performance, dedicated teams, staff augmentation | service names | The routing table |
| Cost | /resources/software-cost-guides/true-cost-of-technical-debt/ | the true cost of technical debt | Depth |
| Scenarios | /case-studies | case studies | Transparency |
| Choosing | /resources/hiring-developers/switching-development-vendors/ | switching development vendors | Exit handover |
| Related | 10 services, 6 guides | names | Navigation |

**Inbound links.**
- About 168 references were rewritten to `/software-development/software-maintenance-support`, covering both the slash and no-slash forms. They sit in 31 files:
  - `app/about`, `app/contact`
  - Footer, PostLaunchSection (home page), Services, AppServices, CustomApplicationDevelopment
  - Seven pillars
  - Six migrated service components
  - `content/frameworks`, `home`, `industries`, `platforms`, `resources`, `services`, `solutions` and `technologies`
  - `lib/pillars.ts`
- `lib/content-dates.json` has its key moved and dated 2026-12-23.
- No reference to the old URL remains. The `sourceFile` path ending in `.md` is provenance only.

**Inbound anchor text corrected** (follow-up to the second audit). These are links pointing at this page that claimed things not verified:
- `[SLA support]` (57) became `[maintenance and support]`, or `[Ongoing maintenance and support]` at the start of a sentence.
- `[SLA-backed support]` (41) became `[ongoing maintenance and support]`.
- `[maintenance SLAs](…) from **$500/month**` on the WordPress platform page became `[maintenance and support](…)`, with the price removed.
- `[the maintenance SLA]` became `[ongoing maintenance]`.
- The edits are in `content/services.ts`, `solutions.ts`, `home.ts` and `platforms.ts`. Only the anchor text and the one price in that link were changed; the surrounding copy was not touched.

## N. New URL implementation

- **Route.** `app/software-development/software-maintenance-support/page.tsx` is a static route, so it takes precedence over the CMS catch-all. It uses `withEditedSeo`.
- **Component.** `components/services/SoftwareMaintenanceSupportPage.tsx` is a server component. It uses `ServicePageParts`, the LongFormPillar blocks, `OnThisPage`, `FAQAccordion` and `ContactForm` with page-specific copy props.
- **`content/services.ts` entry.** It is now a lean pointer: url `/software-development/software-maintenance-support` (which feeds the sitemap), parent `/software-development/`, siblings set, and no FAQs or placeholders.

## O. Old URL redirect verification

These results come from the local production build on `next start -p 3105`, re-run after the fixes.

| Request | Result |
|---|---|
| New URL | 200 |
| `/services/software-maintenance-support` | 301 → new URL, one hop, no loop |
| With `?utm_source=test&x=1` | 301, query preserved |
| `Host: www.…` (curl) | 301 → `https://clickmastersapplicationdevelopment.com/software-development/software-maintenance-support` |
| `/services/software-maintenance-support/` | 308 → 301, two hops. Making this one hop needs an nginx rule (known, documented in `next.config.ts`). |

The rules live in `next.config.ts`: the www host rule first, then the general rule, both `statusCode: 301`. **Needs production:** deploy and re-run these checks; fix the www TLS certificate (site-wide); optionally add the nginx one-hop rule.

## P. Metadata and schema changes

- **Title:** "Software Maintenance and Support Services | ClickMasters" (56 characters).
- **Description** (154 characters): "Software maintenance and support services for live apps: monitoring, bug fixes, security and dependency updates, and takeover of software built by others."
- **H1:** "Software Maintenance and Support Services for Live Applications".
- **Canonical, og:url, og and twitter tags** use the new URL. Twitter card is `summary_large_image`. Robots is index, follow.
- **JSON-LD:**
  - FAQPage was removed.
  - WebPage, plus a Service named "Software Maintenance and Support" with `alternateName` "Application maintenance and support" and "Software maintenance services", areaServed US, and an OfferCatalog of 12 names with no prices.
  - BreadcrumbList: Home › Software Development › Software Maintenance & Support.
  - No ratings, prices, service levels or certifications.
  - Parses cleanly.

## Q. UX and technical improvements

- **Hero.** It leads with a definition. It states that service levels are "agreed for your application after we have assessed it". The secondary CTA "Taking over existing software?" jumps to the takeover section.
- **CTAs.** "Discuss Software Maintenance" (hero), "Review Your Existing Software" (takeover), "Request an Application Assessment" (cost), "Get Ongoing Application Support" (final). All go to `#plan` or `/contact`.
- **Form.** It uses support-specific wording ("What application needs support, and what is happening?" / "Send support request") and adds a "Please do not include passwords or keys" note.
- **Navigation.** "On this page" is sticky on xl screens and collapsible below; section numbers match.
- **Tables.** Nine tables, each with a caption, `th scope` and its own scroll container. Playwright found no page overflow at 320–1440 px.
- **Images.** Decorative icons only, with `aria-hidden`.

## R. Files modified

**New:**
- `components/services/SoftwareMaintenanceSupportPage.tsx`
- `app/software-development/software-maintenance-support/page.tsx`
- `docs/SEO-SOFTWARE-MAINTENANCE-SUPPORT-2026-12.md`

**Changed:**
- `next.config.ts`: two 301 rules.
- `content/services.ts`: lean entry, inbound links, anchor text.
- `content/solutions.ts`, `home.ts`, `platforms.ts`: inbound links and anchor text.
- `content/frameworks.ts`, `industries.ts`, `resources.ts`, `technologies.ts`: inbound links.
- `app/about/page.tsx`, `app/contact/page.tsx`: inbound links.
- `components/landingPage/{Footer,PostLaunchSection,Services,AppServices,CustomApplicationDevelopment}.tsx`: inbound links.
- `components/pillars/{BusinessSolutions,Industries,Insights,MobileAppDevelopment,SoftwareDevelopment,TeamsModernization,WebDevelopment}Pillar.tsx`: inbound links.
- `components/services/{Custom,Enterprise,Saas,Mvp,DesktopApplication,SoftwareArchitectureConsulting}…Page.tsx`: inbound links.
- `lib/pillars.ts`: navigation and mega menu.
- `lib/content-dates.json`.

## S. Build and test results

- **Static checks.** `tsc --noEmit` is clean. ESLint is clean on the new files. `next build` succeeds, and the new route is prerendered as static.
- **Re-run after fixes:**
  - Redirects behave as in §O.
  - Metadata is correct, with one H1 and 127 headings with no level skips.
  - No banned strings remain. The FAQ question was reworded to "out-of-hours or round-the-clock support".
  - JSON-LD parses. The sitemap lists the new URL and not the old one.
  - 28/28 links return 200.
  - No overflow at 5 widths.
  - `/platforms/wordpress/` no longer shows "$500/month". `/services/application-reengineering/` no longer shows "SLA-backed".
- **Lighthouse** (mobile, local): Performance 62 (LCP 4.1 s, TBT 1.24 s, CLS 0), Accessibility 100, Best Practices 100, SEO 100. These are in line with the earlier pages; the shared site JavaScript sets the ceiling. DOM size is 3,373 elements.

## T. Independent second audit scores

A separate agent ran the audit with no access to this report. It fetched primary sources and judged the page at **82.9 / 100** before fixes. These scores do not predict rankings.

| # | Category | Audit | After fixes | Changes | Remaining |
|---|---|---|---|---|---|
| 1 | Keyword research & targeting | 84 | 86 | "Application maintenance and support" added to the definition lead | No volume data beyond the Keyword Planner import |
| 2 | Search intent alignment | 85 | 85 | — | Cannot state coverage hours or prices until the company approves them |
| 3 | Competitor differentiation | 80 | 81 | — | No proof or case study yet |
| 4 | Content quality & accuracy | 86 | 91 | NIST definition corrected ("acquiring", with testing stated separately); ITIL "or potential cause"; "Golden signals" card; "four classic types"; Node.js annual-LTS note | The 14764:2022 category list could not be verified (iso.org 403) |
| 5 | On-page SEO | 85 | 87 | Duplicate H3s renamed ("Release process", "Runbooks and handover notes", "Database care") | Group-label H3s sit above H3 card titles (shared `IconCardGrid`, same as earlier pages). Long page. |
| 6 | Technical SEO | 92 | 92 | — | Trailing-slash variant takes two hops (nginx); dangling `#website`, as on the earlier pages |
| 7 | Internal linking | 80 | 88 | About 100 inbound anchors no longer promise SLAs; the $500/month link price was removed | Unlinked "SLA" wording elsewhere (see §U) |
| 8 | E-E-A-T & factual trust | 74 | 79 | Process statements softened ("reviewed before release", "can be followed by a postmortem", "regression testing agreed for your application"); the pre-quote step is no longer presented as a free assessment | No maintenance case study or author |
| 9 | UX & conversion | 78 | 78 | — | Length (about 6,500 words). The four CTA labels were kept because the brief specified them. |
| 10 | Mobile & accessibility | 85 | 85 | — | Table scroll wrappers are not focusable (shared component) |

**Average after fixes: about 85 / 100.** This is my own re-score after the documented fixes; no second agent pass was run.

Not changed:
- The page was not shortened, because the brief asked for every topic.
- The four CTA labels match the brief.
- The shared `IconCardGrid` heading level and the table focus behaviour would change every page that uses them.
- `twitter:site` was not added because no verified handle exists.

## U. Remaining issues requiring company confirmation

1. **Support model:** coverage hours (business hours, extended, out of hours); severity definitions; response and resolution targets; whether any uptime responsibility is accepted; service credits. None are published until approved.
2. **Engagement structures:** whether ongoing support agreements, monthly capacity allocations, project-based fixes and dedicated maintenance teams are all offered. The page presents them as options confirmed per quote.
3. **Pre-quote assessment:** whether an application assessment happens before the quote, and whether it is free or paid. The page currently says "an assessment where needed, before any coverage is agreed" and does not call it free.
4. **Practices to confirm:** review before release, postmortems for serious incidents, regression testing per release, and monitoring tool recommendations.
5. **Maintenance case study:** publish one with client permission, or keep the illustrative scenarios.
6. **Site-wide wording outside this page:**
   - `content/platforms.ts` (WordPress page) still says "a maintenance SLA after" in plain text.
   - The API development page says "Monitoring dashboards, alerting, and an SLA" and "that's the SLA's job".
   - Two "Ongoing support under SLA" bullets remain in `content/services.ts`.
   - Many generated pages still carry prices, "fixed-milestone" and "senior engineers".
   - A pre-existing broken markdown link ("Store rescue & takeover](…") sits on a platform page.
7. **Production:**
   - Deploy and re-run the checks.
   - Fix the www TLS certificate.
   - Optionally add the nginx one-hop rule for the trailing-slash URL.
   - Submit the new URL in Search Console.

**Final URL (after deployment):** https://clickmastersapplicationdevelopment.com/software-development/software-maintenance-support

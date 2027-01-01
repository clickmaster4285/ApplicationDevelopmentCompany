# Business Process Automation: SEO report (1 January 2027)

URL, unchanged: `/solutions/business-process-automation`. No redirect or second page was added.

## Implementation

| File | Change |
|---|---|
| `components/services/BusinessProcessAutomationPage.tsx` | New page content, metadata and JSON-LD |
| `app/solutions/business-process-automation/page.tsx` | Static route for the same URL; takes precedence over `[slug]` |
| `app/solutions/business-process-automation/opengraph-image.tsx` | Share image |
| `app/solutions/[slug]/page.tsx` | Skips solutions that have their own route, as `app/blogs/[slug]` does |
| `content/solutions.ts` | Title, description and keywords updated; old copy, FAQs and table removed. The entry still feeds the solutions index, sitemap and related links |
| `lib/content-dates.json`, `public/llms.txt` | Date and link |

## Initial audit

The live page was read and compared with the repository. Content matched.

| Priority | Issue |
|---|---|
| Critical | Unsupported claims: "typically 8–15 automation candidates", "roughly a third of every audit's findings", what happens "in our programs" |
| Critical | The "Book it" link pointed to `#audit`, which does not exist |
| High | The tool table appeared under "What It Does for Your Business", far from the text that introduced it |
| High | Nothing on integration, documents, exceptions, security, measurement or use cases |
| High | Jargon ("instrument taxonomy", "toil", "anything quoted before mapping is astrology") |
| Medium | No external sources; one generic form; 120+ clients and 150+ projects shown without evidence |

The brief expected placeholder case studies, ratings, retention figures and fixed prices. **None are on the live page or in the repository entry**, so there was nothing of that kind to remove. The 120+ and 150+ figures come from `lib/company.ts` through the shared template. The new page does not show them in its own content.

## Scores

One reviewer, who did not write the page, scored both versions from source.

| Category | Before | Final draft | Evidence |
|---|---|---|---|
| Search intent and keywords /15 | 8 | 13 | Covers services, process, cost, provider choice, use cases |
| Content quality and depth /25 | 13 | 20 | Worked examples and failure routes; some repetition |
| Technical accuracy /10 | 8 | 8 | Sound; one contradiction and one weak citation, both since fixed |
| On-page /10 | 6 | 9 | Title, description and headings match the query |
| Links and cannibalization /10 | 7 | 9 | Each sibling linked by role |
| E-E-A-T and trust /10 | 3 | 6 | No named expert; one loosely related case study |
| Technical SEO /10 | 7 | 7 | Points withheld: not built |
| UX and conversion /10 | 5 | 6 | Two tailored forms, but a long page |
| **Total /100** | **57** | **78** | |

All four must-fix items and most optional ones were corrected after scoring. The page was not scored again.

## Keywords

Judged from live search results. Ubersuggest was not signed in, so there are no volumes, difficulty or CPC.

| Keyword | Intent | Placement |
|---|---|---|
| **business process automation services** (primary) | Commercial | Title, H1, services H2. The results were vendor service pages, most using this title |
| business process automation company | Commercial | "How to choose" H2 |
| BPA consulting, automation opportunity assessment | Commercial | Assessment section and service card |
| BPA implementation | Commercial | Process H2 |
| end-to-end process automation, order-to-cash, procure-to-pay, hire-to-onboard | Commercial | End-to-end section |
| business process automation software | Mixed, mostly vendors | Platform or custom H2 |
| BPA cost, automation ROI | Research | Cost and measurement sections |
| what is BPA; BPA vs RPA, vs workflow automation | Informational | Definition and FAQs |

| Related page | Owns |
|---|---|
| `/solutions/workflow-automation` | Workflow software, approvals, SLAs |
| `/solutions/rpa-development` | Software robots |
| `/solutions/document-processing` | AI extraction |
| `/solutions/ai-agents`, AI agent development | Agents |
| Generative AI development | LLM applications |
| `/web-development/api-development` | APIs and integration |

There is **no AI Automation Development page**. That label in `lib/pillars.ts` points to this page.

## Competitors

| Competitor | Type | Strengths | Gaps |
|---|---|---|---|
| ScienceSoft | Custom development | Breadth, certifications, calculator | Exceptions, method; figures without a baseline |
| Velvetech | Custom development, Creatio partner | Reviews, six case studies | Method, cost, security, FAQ |
| Softweb Solutions | RPA and enterprise automation | Automation types, ten FAQs | Failure handling, cost; unsourced ROI figures |
| GTC | Custom development | Clear on exceptions and what not to automate | Retries, security, cost, proof |
| Akveo | Custom development | Engagement models, testimonials | Exceptions, security detail |
| HW.Tech (Helpware) | Custom development | Certifications, one measured case | Exceptions, method, integration |
| Toptal | Talent network | Broad service list | Governance, exceptions, FAQ |
| Itransition | BPM consultancy | BPM cycle, eight case studies | Exceptions, cost, FAQ |
| IBM Consulting | Enterprise consultancy | Scale, partners | Mid-market entry point, method |

UiPath, Appian, Camunda, Workato and similar firms sell platforms. They compete for "software" searches, not for this service, so they appear only as options in the platform table. Accenture, Deloitte and Genpact did not appear in the searches and were not reviewed.

**Used as differentiation:** failure routes for every step, retries without duplicates, steps not to automate, a ranking example, an ROI sum that includes running costs, and a technology table that says when not to use each tool.

**Where competitors are stronger:** client results, testimonials, certifications.

## Metadata and schema

Title, description, H1, self-canonical, Open Graph, Twitter card and share image are set. JSON-LD: WebSite, WebPage, Service with six offers, BreadcrumbList (Home, Solutions, this page). FAQPage was removed, as on the other rewritten pages. No ratings.

## Checks

| Check | Status |
|---|---|
| ESLint on changed TypeScript files | Passed |
| Internal link targets have a content entry or route | Checked in source |
| Section links match section ids; example arithmetic | Checked in source |
| External links support their sentences | Checked; NIST wording corrected |
| Sitemap entry, robots.txt | Listed in the live sitemap; not blocked in the repository's robots.txt |
| Production build and type check | **Not run**: blocked in this environment |
| Rendering, mobile layout, console, hydration, forms, share image, rich results test | **Not run** |

## Still open

1. Run the build and browser checks (375px, 768px, 1024px) before release.
2. Add proof: an approved BPA client result and a named reviewer.
3. Confirm that the practices the page describes match how the team works: mapping with baseline figures, runbooks, before-and-after report, assessment sold alone.
4. The case study on the page is described by features only. Its result figures have no evidence in the repository.
5. Decide whether "AI Automation Development" should be renamed in `lib/pillars.ts` or become its own page.
6. `/solutions/rpa-development` has no link to this page in its own text. It was out of scope.
7. `lib/pillars.ts` still links to `/services/machine-learning-development/` in the AI chooser, which now redirects.

## Sources

- https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types
- https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/concept/accuracy-confidence
- https://docs.stripe.com/api/idempotent_requests
- https://docs.stripe.com/webhooks
- https://docs.camunda.io/docs/components/concepts/incidents/
- https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html
- https://docs.temporal.io/workflow-execution
- https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final

# AI Agent Development: migration and SEO report (1 January 2027)

## Outcome

| Item | Result |
|---|---|
| Old URL | `/services/ai-agent-development` |
| New URL | `/ai-data-cloud-development/ai-agent-development` |
| Redirect | 301 rules added in `next.config.ts` (`www` host first, then general). **Not run yet** |
| Trailing slash | The old address with a trailing slash takes two hops (framework 308, then 301) |
| Canonical and sitemap | Self-canonical in code; `sitemap_services.xml` reads the new URL from `content/services.ts` |
| Internal links | All references in site source updated. The old URL remains only in the redirect rules, code comments, this report and two unserved files (`content/services.ts.bak`, `p.html`) |

## Initial audit

| Area | Current Condition | Identified Weakness | Impact | Required Improvement |
|---|---|---|---|---|
| Structure | About 50 headings, nearly all H3 | No hierarchy; topics repeated | Hard to scan | Ordered H2 sections, one topic each |
| Content | About 4,200 words | Mostly one-line fragments and arrow chains | Reads as a glossary | Explanations, tables, a worked example |
| Duplication | Use cases, guardrails, integrations and AgentOps each covered two to four times | Diluted focus | Length without value | Merge |
| FAQs | 20 questions | Repeat the body | No new information | Fewer, buyer-led questions |
| Trust | 150+/120+ figures in the hero | Not evidenced for agent work | Credibility risk | Leave out |
| Links | Services named, not linked | Weak topical signals | Lost relevance | Contextual links |
| Conversion | Literal "CTA:" text lines | Not clickable | Lost inquiries | Real buttons and forms |
| URL | Under `/services` | Outside its pillar | Unclear hierarchy | Move under AI, Data & Cloud |

## Scores

One independent reviewer scored both pages from source, plus the live old page. The new score was given **before** the corrections below; the page was not scored again.

| SEO Category | Before | After | Evidence of Improvement |
|---|---|---|---|
| Technical /20 | 14 | 15 | Canonical, schema graph, sitemap entry, 301 rules. Points withheld because nothing was built or run |
| On-page /20 | 11 | 18 | One H1, ordered H2s, 53-character title |
| Content /25 | 11 | 21 | Permission table, risks, evaluation method; little company proof |
| Intent and keywords /15 | 8 | 12 | Buyer-led; provider checklist was missing and has since been added |
| Links and relevance /10 | 3 | 9 | Links to pillar, related services and primary sources |
| UX, accessibility, conversion /10 | 3 | 7 | Labelled tables, contents list, two forms; layout not rendered |
| **Total /100** | **50** | **82** | |

**Corrected after the audit:** contradictory testing wording, two absolute claims, an empty table header, duplicate callout labels; added a provider checklist and a regulated-data FAQ.

## Second audit (same day)

A different reviewer, who did not write the page, scored it **79/100** from source: Technical 14/20, On-page 17/20, Content 20/25, Intent 13/15, Links 9/10, UX and conversion 6/10. This is a new, stricter scorer, so 79 and 82 are not directly comparable. The review ran after the first group of changes below and before the second; the page has not been scored since.

**Changed before the review**

| Weakness | Change |
|---|---|
| No answer to "is it worth it?" | Business-case section: four figures, a worked example with assumed numbers, when not to build |
| Eleven wide tables scrolled sideways on phones | Tables become labelled cards on small screens |
| One related project | Added the telehealth documentation project, stated plainly as not an agent |
| No starting scopes | Assessment, pilot and production scopes beside the form |
| Two commitments without support in the repository (model data terms, OWASP checklist) | Reworded |
| Default sharing image | Own `opengraph-image.tsx` |
| `/technologies/agentic-ai` targeted "company" searches | Retitled "Agentic AI Architecture & Components"; H1, intro and menu label changed to match |
| `/solutions/ai-agents` claimed 40-70% from "every successful deployment we've shipped" | Claim removed in both places |

**Changed after the review**

- Savings example now names correction time; refund example no longer conflicts with the permission table.
- "Pilot" and "proof of concept" are one stage, and the scopes name their process stages.
- The hero button goes to the form beside it.
- Cards are used up to 1024px, which removes sideways scrolling and the extra keyboard stops.
- Ownership and security wording matches `/about/security`.

**Not changed:** mobile card labels are CSS-generated; `sitemap_services.xml` gives every page today's date as `lastmod` (site-wide).

Also read for this audit: Intuz, Centric Consulting and Elinext (agent service pages). Intuz and Elinext publish timelines and, in different forms, prices; all three promote an assessment or consulting step first.

## Keywords

Intent was judged from search results. No volumes, difficulty or rankings were available.

| Keyword | Intent | Priority | Recommended Placement | Reason |
|---|---|---|---|---|
| AI agent development company | Commercial | Primary | Title, H1, provider checklist | Results are vendor service pages |
| AI agent development services | Commercial | High | Title, hero label, services H2 | Same intent |
| custom AI agent development | Commercial | High | Description, service card, FAQ | Separates from built-in agents |
| enterprise AI agent development | Commercial | Medium | Integration section | Buyers with CRM and ERP |
| multi-agent system development | Commercial | Medium | Service card, comparison | Distinct service |
| AI agent integration | Commercial | Medium | Service card, integration table | Main delivery work |
| AI agent consulting | Commercial | Medium | Service card | Early-stage buyers |

| Nearby page | Owns |
|---|---|
| `/solutions/ai-agents` | Use cases and business case |
| `/technologies/agentic-ai` | Agentic AI architecture and components |
| `/cost/ai-agent-cost` | Cost |
| `/resources/ai-development/*` | Guides |

## Competitors

Nine pages were read; LeewayHertz and Appinventiv were only partly readable.

| Competitor | Content Strengths | Content Weaknesses | Topics They Cover | Opportunity for ClickMasters |
|---|---|---|---|---|
| LeewayHertz | Layered architecture | No pricing seen | Architecture, AgentOps | Plain-language layers with controls |
| Azumo | Named integrations | Thin on permissions and testing | Integrations, SOC 2 | Permission table |
| Appinventiv | Broad; cost ranges | Metrics lack baselines | Services, cost | Avoid unsupported figures |
| Intuz | Pricing table, framework reasons | No evaluation method | Cost, guardrails | Explain testing |
| Intellectyx | Free workshop, named ERPs | No method detail | ERP use cases | Show the process |
| Emerline | Good evaluation metrics | No agent case studies | Metrics, build or buy | Tie metrics to method |
| EffectiveSoft | Clear service list | Duplicate text | Services | Tighter structure |
| Creole Studios | 18 FAQs, pricing | Repeated blocks | FAQs, cost | Fewer, better FAQs |
| Relevant Software | Strong multi-agent guidance | No cost or timeline factors | Multi-agent design | Cover both |

In the text we could read, none named prompt injection, showed a per-action permission table or explained how agents are evaluated.

## Content

- **Rewritten:** hero, services, agent types, process, technology, cost factors, provider checklist, FAQs (20 to 12).
- **Merged:** guardrails, human approval, governance and prompt injection into one security section; CRM, ERP, database and API into one integration table; RAG and memory; AgentOps, deployment and maintenance.
- **New:** agent-or-not comparison, step-by-step refund example, architecture diagram, single vs multi-agent table, permission table, risk table, evaluation table, related project.
- **Removed:** repeated use cases and FAQs, text addressed to ClickMasters itself, unverified client and project counts.

## Metadata and structured data

New title, description, H1, canonical, Open Graph and Twitter tags. JSON-LD: WebSite, WebPage, Service with six offers, BreadcrumbList. FAQPage removed, because Google no longer shows FAQ rich results. No ratings.

## Checks run

- ESLint passes on every changed TypeScript file.
- Every internal link target on the page has a content entry or route.
- **Not run:** production build, type check, redirects, page rendering, mobile layout, console, Lighthouse, form submission, rich results test, anything on the live site for the new URL.

## Sources consulted

- https://www.anthropic.com/engineering/building-effective-agents
- https://www.anthropic.com/engineering/multi-agent-research-system
- https://www.anthropic.com/research/demystifying-evals-for-ai-agents
- https://developers.openai.com/api/docs/guides/function-calling
- https://learn.microsoft.com/en-us/agent-framework/overview/
- https://modelcontextprotocol.io/docs/getting-started/intro
- https://genai.owasp.org/llmrisk/llm01-prompt-injection/
- https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/
- https://www.nist.gov/itl/ai-risk-management-framework

## Still open

1. Run the build, type check, redirect and browser checks (375px, 768px, 1024px) before release.
2. Add proof: an owner-approved result or a named expert for agent work. Case-study result figures need confirmation first.
3. The e-commerce industry page (`content/industries.ts`) still claims "40–70% auto-resolution". Nothing in the repository supports it.
4. A one-hop redirect for the trailing-slash address needs an nginx rule.

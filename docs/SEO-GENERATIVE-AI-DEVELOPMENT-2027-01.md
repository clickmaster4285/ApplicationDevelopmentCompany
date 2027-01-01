# Generative AI Development: migration and SEO report (1 January 2027)

## Outcome

| Item | Result |
|---|---|
| Old URL | `/services/generative-ai-development` |
| New URL | `/ai-data-cloud-development/generative-ai-development` |
| Redirect | 301 rules in `next.config.ts` (`www` host first, then general). **Not run yet** |
| Trailing slash | The old address with a trailing slash takes two hops (framework 308, then 301) |
| Canonical and sitemap | Self-canonical in code; `sitemap_services.xml` reads the new URL from `content/services.ts` |
| Internal links | All references in site source updated. The old URL remains only in the redirect rules, code comments, this report and two unserved files (`content/services.ts.bak`, `p.html`) |

## Initial audit

| SEO Area | Existing Condition | Weakness | SEO Impact | Required Fix |
|---|---|---|---|---|
| Structure | More than 50 topics; many titles were plain text, not headings | No usable hierarchy | Hard to scan and interpret | Ordered H2 sections |
| Content | About 4,500 words, mostly one-line lists and arrow chains | Lists topics without explaining them | Little value beyond competitors | Explanations, tables, worked examples |
| Duplication | RAG, security, evaluation and maintenance each covered several times | Diluted focus | Length without value | Merge |
| Intent | Title targeted "services USA" | Few answers to buyer questions | Weak commercial match | Buyer questions, cost, ownership |
| Overlap | Internal SEO notes shown to readers ("The Chatbot Development page should own…") | Unprofessional | Trust risk | Remove; separate the services clearly |
| FAQs | 20 questions, repeated body text | No new information | Thin content | 11 buyer questions |
| Links | Most services named, not linked; no external sources | Weak topical signals | Lost relevance | Contextual links and primary sources |
| Conversion | Literal "CTA:" text lines | Not clickable | Lost inquiries | Buttons and two forms |
| Accuracy | Fine-tuning offered with no note on provider availability | Out of date after December 2026 | Credibility | Current, sourced statement |
| URL | Under `/services` | Outside its pillar | Unclear hierarchy | Move under AI, Data & Cloud |

**Five most important problems:** glossary-style content, no heading hierarchy, repeated topics, internal notes visible to readers, and text in place of working calls to action.

## Scores

One reviewer, who did not write the page, scored it from source, before and after corrections. The live old page was scored from extracted text.

| SEO Category | Before | First draft | After fixes | Evidence |
|---|---|---|---|---|
| Technical /20 | 11 | 16 | 16 | Canonical, schema graph, direct 301 rules. Points withheld: not built or rendered |
| On-page /20 | 11 | 18 | 19 | One H1, ordered headings, title about 59 and description about 153 characters |
| Content /25 | 10 | 21 | 22 | Example answer path, test scorecard, running-cost example, sourced facts |
| Intent and keywords /15 | 9 | 12 | 13 | Buyer questions; keyword conflict with AI application page removed |
| Links and relevance /10 | 6 | 8 | 8 | Pillar, sibling services and primary sources; proof limited to two projects |
| UX, accessibility, conversion /10 | 5 | 7 | 7 | Two forms, labelled tables; long page, low form contrast |
| **Total /100** | **52** | **82** | **85** | |

Small wording fixes were made after the 85 and have not been scored.

## Keywords

Qualitative: intent was judged from search results. The Ubersuggest connection was not signed in, so no volumes, difficulty or CPC were available.

| Keyword | Search Intent | Priority | Placement | Reason |
|---|---|---|---|---|
| generative AI development company | Commercial | Primary | Title, H1, provider questions | Results are vendor service pages |
| generative AI development services | Commercial | High | Title, hero label, services H2 | Same intent |
| custom generative AI development | Commercial | High | Description, service card | Separates from ready-made tools |
| LLM integration | Commercial | High | Service card, own section | Common project type |
| LLM application development | Commercial | High | H1, service card | Distinct results |
| enterprise generative AI development | Commercial | Medium | Integration section | Buyers with CRM, ERP and access rules |
| generative AI consulting | Commercial | Medium | Service card | Early-stage buyers |
| generative AI integration | Commercial | Medium | Integration H2 | Existing software |
| RAG vs fine-tuning | Informational | Supporting | Comparison section | Recurs in competitor FAQs |
| generative AI development cost | Commercial research | Supporting | Cost section | Recurs in searches and FAQs |
| RAG development services | Commercial | Elsewhere | `/technologies/rag` | Existing page owns it |

| Nearby page | Owns |
|---|---|
| `/ai-data-cloud-development/ai-agent-development` | Agents, agentic AI, autonomous workflows |
| `/services/ai-application-development` | AI application development |
| `/services/chatbot-development` | Chatbots |
| `/services/machine-learning-development` | Prediction and classification models |
| `/technologies/nlp`, `/solutions/document-processing` | NLP; document extraction |
| `/cost/*` | Cost terms |

## Competitors

Ten pages were read; TechAhead and LeewayHertz only in part.

| Competitor | Strengths | Weaknesses | Topics Covered | Opportunity for ClickMasters |
|---|---|---|---|---|
| SPD Technology | Clear RAG or fine-tuning answer; results shown | Dated evaluation metrics; several dead buttons | Fine-tuning, RAG, MLOps | Explain testing in plain terms |
| LeewayHertz | Case studies, governance section | RAG not named; no cost factors | Consulting to monitoring | Show the whole answer path |
| Rapid Innovation | Good RAG detail; risks named | Blockchain testimonials; unsourced savings | 12 services | Sourced facts only |
| CMARIX | Model choice ladder; cost ranges | RAG shallow; proof off-topic | Build, buy or fine-tune | Decision steps based on tests |
| EffectiveSoft | Selection criteria, certification | No prompt injection; vague FAQs | Governance, integration | Specific risks and controls |
| Intuz | Cost and timeline ranges | Unsourced performance claims | Custom or API | Running-cost arithmetic |
| TechAhead | Partnerships, certifications | RAG and fine-tuning shallow | Nine services | Technical depth |
| N-iX (RAG) | Strong on permissions | No price guidance; terms not explained | RAG architecture | Same rigor for non-specialists |
| Code Brew | Broad use cases | Unrelated copy; old models listed | 15+ services | Current technology |
| RW Infotech | Short and readable | No models, evaluation or LLMOps | Assistants, content | Depth without jargon |

**Gaps addressed:** how a release decision is made, monthly running cost, permission-aware search, when not to use RAG or generative AI, current fine-tuning availability, model retirement.

**Where competitors are stronger:** published results, testimonials, ratings and certifications.

## Content

- **Rewritten:** every section.
- **Merged:** basic, enterprise, vector and hybrid RAG; knowledge bases; assistants and copilots; guardrails, privacy, security and governance; evaluation and hallucination control; deployment, LLMOps, cost control and maintenance.
- **Removed:** internal SEO notes, code-generation section, chatbot section, industry blurbs, nine FAQs.
- **New:** "which approach fits" table, eight-stage answer path, hosting comparison, decision steps, sample scorecard with invented numbers, running-cost example with assumed prices, questions with our answers, related projects.

## Metadata and structured data

New title, description, H1, canonical, Open Graph and Twitter tags, and share image. JSON-LD: WebSite, WebPage, Service with six offers, BreadcrumbList. FAQPage removed, because Google no longer shows FAQ rich results. No ratings.

## Checks

- ESLint passes on the changed TypeScript files.
- Every internal link target on the page has a content entry or route.
- The reviewer checked external claims against their sources; wording that went too far was corrected.
- **Not run** (blocked in this environment): production build, type check, redirects, rendering, mobile layout, console and hydration, Lighthouse, forms, share image, rich results test. Nothing was checked in production for the new URL.

## Sources

- https://developers.openai.com/api/docs/guides/structured-outputs
- https://developers.openai.com/api/docs/deprecations
- https://www.anthropic.com/engineering/contextual-retrieval
- https://platform.claude.com/docs/en/test-and-evaluate/develop-tests
- https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/tune-models
- https://aistudio.google.com/docs/models
- https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html
- https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview
- https://developers.llamaindex.ai/python/framework/module_guides/evaluating/
- https://genai.owasp.org/llm-top-10/
- https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/
- https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence

## Still open

1. **Data-training policy.** `/services/ai-application-development`, `/technologies/openai` and `/technologies/anthropic-claude` say client data is never used for training, under contract. The new page says it depends on the provider and plan. The business must confirm which is true, then use one answer.
2. Run the build, type check, redirect and browser checks (375px, 768px, 1024px) before release.
3. Add proof: a named technical reviewer, an approved client result or a sample test report.
4. The shared contact form has faint placeholder text and a weak focus ring (site-wide).
5. A one-hop redirect for the trailing-slash address needs an nginx rule.
6. Recheck the fine-tuning paragraph every few months; provider offers change.

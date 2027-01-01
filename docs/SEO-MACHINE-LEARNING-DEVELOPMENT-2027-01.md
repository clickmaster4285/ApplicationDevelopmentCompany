# Machine Learning Development: migration and SEO report (1 January 2027)

## Outcome

| Item | Result |
|---|---|
| Old URL | `/services/machine-learning-development` |
| New URL | `/ai-data-cloud-development/machine-learning-development` |
| Redirect | 301 rules in `next.config.ts` (`www` host first, then general). **Not run yet** |
| Trailing slash | The old address with a trailing slash takes two hops (framework 308, then 301), as on every migrated page |
| Canonical and sitemap | Self-canonical in code; `sitemap_services.xml` reads the new URL from `content/services.ts` |
| Internal links | All references in site source updated. The old URL remains only in the redirect rules, code comments, this report and two unserved files (`content/services.ts.bak`, `p.html`) |

## Merge order: read before release

The AI Agent and Generative AI migrations are on `claude/project-clickmasters-application-develop-20270101-151206-cc33`, not on `master`. Their new URLs return 404 on the live site today. This page therefore reads those two links from `lib/pillars.ts`: they work now and switch to the new URLs when that branch is merged.

Expect small merge conflicts where both branches edit neighbouring lines: `lib/pillars.ts` (chooser), `components/landingPage/AppServices.tsx`, `content/ebooks.ts` and the chatbot entry in `content/services.ts`. Keep the new URL from each side. The additions to `ServicePageParts.tsx` copy that branch's version.

## Initial audit

The live old page was read on 1 January 2027 and compared with the repository. The content matched.

| SEO area | Existing condition | Weakness | Required fix |
|---|---|---|---|
| Content | About 5,500 words in the source data, mostly one-line definitions and arrow chains | Names topics without helping a buyer decide | Explanations, tables, worked example |
| Professionalism | SEO planning notes shown to readers ("Predictive Analytics should remain semantically underneath…", "can form another specialist branch… where sufficient search demand supports a dedicated URL") | Trust risk | Remove |
| Structure | Many section titles were plain text, not headings; the cost table was a list of loose lines | Hard to scan and interpret | Ordered headings, real tables |
| Conversion | Literal "CTA:" text lines | Not clickable | Buttons and two forms |
| FAQs | 21 questions, mostly repeating the body | No new information | 12 buyer questions |
| Evidence | No external sources, no case studies | Weak credibility | Primary sources, two related projects |
| Keywords | "USA" and "company serving the USA" repeated | Reads as written for search engines | Natural wording |
| Hierarchy | Described as a child of AI Application Development | Conflicts with the pillar structure | Parent is AI, Data & Cloud |
| URL | Under `/services` | Outside its pillar | Move |

## Scores

One reviewer, who did not write the page, scored both versions from the live old page and the new source.

| Category | Before | First draft | After fixes | Evidence |
|---|---|---|---|---|
| Technical /20 | 12 | 15 | 15 | Canonical, schema graph, direct 301 rules. Points withheld: not built or rendered |
| On-page /20 | 12 | 17 | 17 | 51-character title, one H1, clean heading order; long |
| Content /25 | 9 | 19 | 21 | Correct worked example, leakage and drift guidance, sourced facts |
| Intent and keywords /15 | 8 | 12 | 13 | Clear ownership; some overlap with computer vision and recommendation pages |
| Links and relevance /10 | 5 | 8 | 8 | Relevant links; proof limited to two projects |
| UX, accessibility, conversion /10 | 4 | 8 | 8 | Labelled tables, two forms; not tested in a browser |
| **Total /100** | **50** | **79** | **82** | |

Small wording fixes were made after the 82 and have not been scored.

## Keywords

Qualitative only: intent was judged from live search results. The Ubersuggest connection was not signed in, so no volumes, difficulty or CPC were available.

| Keyword | Intent | Priority | Placement | Reason |
|---|---|---|---|---|
| machine learning development services | Commercial | Primary | Title, H1, services H2 | All ten results for the head query were vendor service pages, most using this title |
| machine learning development company | Commercial | High | "How to choose" H2 | Same results and buyers |
| custom machine learning development | Commercial | High | Description, hero label | Separates from ready-made tools |
| machine learning model development | Commercial | High | Service card, model types H2 | Core offer |
| machine learning application development | Commercial | High | Service card, integration H2 | The software around the model |
| machine learning integration | Commercial | High | Service card, integration H2 | Existing software |
| predictive analytics development | Commercial | Medium | Service card, use cases | Has its own results, but no page here owns it |
| machine learning model deployment, MLOps | Commercial and informational | Medium | Two sections | Recurs on competitor pages |
| machine learning consulting | Commercial | Medium | Service card | Early-stage buyers |
| machine learning development cost | Commercial research | Supporting | Cost section, FAQ | Mostly answered by articles |
| deep learning development, anomaly detection, time-series forecasting, edge machine learning | Mixed | Supporting | Sections and tables | Part of the service |
| computer vision development company | Commercial | Elsewhere | `/technologies/computer-vision` | Existing page owns it |
| recommendation engine development | Commercial | Elsewhere | `/solutions/recommendation-engines` | Existing page owns it |
| hire machine learning developers | Commercial | Not targeted | | Staffing intent, a different service |

| Nearby page | Owns |
|---|---|
| Generative AI development | LLM applications, RAG, copilots |
| AI agent development | Agents, autonomous workflows |
| `/services/ai-application-development` | Whole AI products |
| `/services/chatbot-development`, `/technologies/nlp` | Chatbots; NLP |
| `/services/data-engineering` | Pipelines and warehouses |
| `/services/data-analytics` | Dashboards and BI |
| `/technologies/pytorch`, `/technologies/tensorflow` | Framework terms |

## Competitors

Eight pages were read. LITSLINK also ranks but blocked access. Appinventiv and LeewayHertz were read up to the tool's length limit.

| Competitor | Strengths | Weaknesses | Opportunity |
|---|---|---|---|
| Itransition | Ten industries, testimonials, certifications | No FAQ, cost, edge or batch explanation; "risk-free" claim | Explain decisions, not only services |
| LeewayHertz | Wide linked use-case library | No outcomes, serving modes or limits of ML | Say when ML is wrong |
| ITRex | Clear on when not to use ML; cost ranges | No leakage; dismisses metrics | Show what metrics cost |
| TechMagic | Good on drift and feasibility | No cost or ownership; repeated keywords | Ownership and cost factors |
| Intelliarts | Six related case studies; clear process | No leakage, edge or cost | Evaluation method |
| Appinventiv | Breadth, named testimonials | Concepts named but not explained | Depth in plain words |
| SoluLab | Cost table, 13 FAQs | No leakage or ownership; off-topic testimonial | Buyer questions with answers |
| RaftLabs (forecasting) | Honest pitfalls and fit section | No backtesting or error measure | Baselines and backtests |

**Gaps addressed:** none of the eight explained data leakage or showed how the cost of mistakes sets the alert level. Few said when not to use machine learning, compared batch with real-time, or stated who owns the model.

**Where competitors are stronger:** published results, testimonials, certifications and price ranges.

## Content

- **Rewritten:** every section.
- **New:** "do you need a model" table, model types with how each is judged, use cases with the common trap, seven data checks, model choice table, worked cost example, seven-stage architecture using predictive maintenance, inference comparison, drift responses, questions with our answers, related projects.
- **Removed:** planning notes, repeated FAQs, arrow diagrams, generic industry paragraphs.
- **Corrected after review:** the alert level in the architecture example now agrees with the cost example; four statements about tree models, clustering, AWS monitoring and the PyTorch source were made more exact; unsupported delivery promises became things we agree with the client.
- **Case studies:** described by features only. Their result figures were left out because nothing in the repository verifies them.

## Metadata and structured data

New title, description, H1, canonical, Open Graph and Twitter tags, and share image. JSON-LD: WebSite, WebPage, Service with six offers, BreadcrumbList. FAQPage removed, following the other migrated pages. No ratings.

## Checks

| Check | Status |
|---|---|
| ESLint on changed TypeScript files | Passed |
| Every internal link target has a content entry or route | Checked in source |
| External links support the sentences that cite them | Checked by the reviewer; wording corrected |
| Old live URL returns the old page | Seen in production |
| Production build and type check | **Not run**: blocked in this environment |
| Redirects, rendering, mobile layout, console, hydration, forms, share image, rich results test | **Not run** |
| New URL in production | **Not available** until release |

## Still open

1. Run the build, type check, redirect and browser checks (375px, 768px, 1024px) before release.
2. Merge the AI Agent and Generative AI branch first if possible.
3. Add proof: an approved client result for a machine learning project and a named technical reviewer.
4. Confirm the working practices the page describes (baseline comparison, stop points, retraining review) match how the team works.
5. `/technologies/computer-vision`, `/solutions/recommendation-engines` and `/solutions/fraud-detection` are thin and do not link here. They were out of scope.
6. NIST published a draft successor to its AI risk framework in December 2026, open for comment until February 8, 2027. Recheck that link later in the year.
7. A one-hop redirect for the trailing-slash address needs an nginx rule.

## Sources

- https://scikit-learn.org/stable/common_pitfalls.html
- https://scikit-learn.org/stable/modules/classification_threshold.html
- https://scikit-learn.org/stable/modules/cross_validation.html
- https://scikit-learn.org/stable/model_persistence.html
- https://scikit-learn.org/stable/auto_examples/inspection/plot_causal_interpretation.html
- https://arxiv.org/abs/2207.08815
- https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html
- https://developers.google.com/machine-learning/guides/rules-of-ml
- https://developers.google.com/machine-learning/recommendation/collaborative/summary
- https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning
- https://learn.microsoft.com/en-us/azure/machine-learning/concept-endpoints
- https://learn.microsoft.com/en-us/azure/machine-learning/concept-model-monitoring
- https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html
- https://mlflow.org/docs/latest/ml/model-registry/
- https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html
- https://www.nist.gov/itl/ai-risk-management-framework
- https://owasp.org/www-project-machine-learning-security-top-10/

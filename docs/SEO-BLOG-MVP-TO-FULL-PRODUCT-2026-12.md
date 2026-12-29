# Blog: MVP to full product

Page: `/blog/mvp-to-full-product`. Component: `components/blog/MvpToFullProductArticle.tsx`. Published 2026-12-29 (local; not deployed).

## 1. Keyword decision

- Primary: **MVP to full product**. Search autocomplete suggests it, along with "MVP to full scale product" and "MVP vs full product", and no other page on the site targets it.
- No suggestions appeared for: scalable MVP development, how to scale an MVP, how to build an MVP that scales, MVP to scalable product, MVP scalability, MVP architecture best practices.
- "MVP architecture" is ambiguous: many suggestions concern the Model-View-Presenter coding pattern.
- Intent: informational. No volume, difficulty, CPC or ranking data was available, and none is claimed.

| Keyword | Section |
|---|---|
| MVP to full product | Title, H1, introduction, readiness, roadmap |
| MVP vs full product, MVP vs prototype | What an MVP is; FAQ |
| MVP features, feature prioritization | What to build |
| MVP architecture, modular monolith | Architecture |
| MVP tech stack | Technology stack |
| How to validate an MVP | Validating it |
| MVP technical debt | Technical debt |
| Refactor vs rewrite | Refactor or rewrite |
| MVP roadmap | Roadmap |
| What happens after an MVP | FAQ |

Left with other pages: "MVP development company" and process (service page), "MVP to SaaS" and "what comes after an MVP" (`/blog/mvp-to-saas`), "technical debt for startups", "modular monoliths", "monolith vs microservices".

## 2. Competitors

Read as extracted text: Imaginary Cloud, Near Coding, Kitrum, Agicent, Shakuro. Outline only: Asper Brothers, Designpluz. Not readable: Montech (404), Ramotion and Debut Infotech (403), InfoQ (405).

| Page | Strength | Gap |
|---|---|---|
| Imaginary Cloud | Six gates with exit signals | Business-led, sequential; little on diagnosing engineering problems |
| Near Coding | Code structure in depth | .NET focus; validation is thin |
| Kitrum | Short, readable | Little decision criteria; uses survey figures as argument |
| Agicent | Concrete database and API advice | Technology-led; little product evidence |
| Shakuro | Clear keep, refactor or rebuild split | Limited to AI-built MVPs; fixed day counts |

## 3. Original material and checks

- Readiness framework: seven areas of evidence, then a five-question ladder in which the first "no" points to one investment. Labeled in the article as our own aid, not a standard.
- Database test, PostgreSQL 19 (PGlite): table `estimates` with 200,000 generated rows, 500 garages, 40 waiting rows for the garage queried, primary key only. Without the index: 200,000 rows examined, 4,652 blocks. With it: 20 rows, 23 blocks. All blocks came from memory.
- The garage product is an illustration. No client names, results, statistics or prices.

## 4. Independent audit

Independent read-only audits of the rendered page, same auditor and rubric:

| Area | Max | First | Second |
|---|---|---|---|
| Search intent alignment | 15 | 13 | 14 |
| Keyword research and targeting | 10 | 8 | 8 |
| Content depth and usefulness | 20 | 17 | 18 |
| Originality and differentiation | 10 | 8 | 8 |
| Technical accuracy and trust | 10 | 8 | 9 |
| On-page SEO | 10 | 9 | 9 |
| Internal linking | 5 | 4 | 4 |
| UX and readability | 10 | 8 | 8 |
| Technical implementation | 5 | 4.5 | 5 |
| Conversion relevance | 5 | 4.5 | 4.5 |
| **Total** | **100** | **84** | **88** (87.5) |

The six small errors found in the second audit were corrected afterward and checked in the rendered page, but not rescored.

## 5. Open

- No keyword metrics; check Search Console after indexing.
- No named expert author.
- After the audit, the owner approved links to this article from the MVP development page, `/blog/mvp-to-saas` and the technical debt post, and a new title for `/blog/mvp-to-saas` ("... Into a Subscription Product") to reduce overlap. Not rescored.

# Data Engineering: migration and SEO report (1 January 2027)

## Outcome

| Item | Result |
|---|---|
| Old URL | `/services/data-engineering` |
| New URL | `/ai-data-cloud-development/data-engineering` |
| Redirect | 301 rules in `next.config.ts` (`www` host first, then general). **Not run yet** |
| Trailing slash | The old address with a trailing slash takes two hops (framework 308, then 301), as on every migrated page |
| Canonical and sitemap | Self-canonical in code; `sitemap_services.xml` reads the new URL from `content/services.ts` |
| Live site on 1 January 2027 | New URL returns 404 and the old URL still shows the old page, because this work is not released |

## Merging with master

`master` has the AI Agent and Generative AI migrations; this branch started before them. Compared line by line (a trial merge could not be run here):

| File | Overlap | Action |
|---|---|---|
| `content/solutions.ts`, business process automation entry | This branch replaced the old FAQ and table block; master changed two links inside it | **Conflict expected. Keep this branch's version.** |
| `content/technologies.ts`, Python page body | Both changed links on one very long line | Avoided: this branch's change was undone |
| `content/services.ts`, old machine learning body | Same | Avoided: this branch's change was undone. The text is not displayed |

After the merge, change these remaining old links to the new URL. They work through the redirect until then:

- `content/technologies.ts`, "Data engineering" in the Python page body
- `components/services/AiAgentDevelopmentPage.tsx` line 450 and `GenerativeAiDevelopmentPage.tsx` lines 407 and 791 (files that exist only on master)
- Old machine learning links in `lib/pillars.ts` (chooser), `components/landingPage/AppServices.tsx`, `content/ebooks.ts` and the chatbot entry in `content/services.ts`

## Audit of the rewritten page

| Limitation found | Fix |
|---|---|
| This report was named in the code but did not exist | Written |
| No section on schema changes or data contracts | New section, and a fifth silent failure: a column the job ignores |
| The three-layer (medallion) design was used but never named | Named and explained, with its limits |
| Nothing on sending data back to business software (reverse ETL) | New short section |
| Two buyer questions missing: integration or engineering, and which platform | Two FAQs |
| "Changes arrive in order" was too broad for change data capture | Limited to the changes of any one record |
| "dbt incremental models process only new rows" was incomplete | "New or changed rows" |
| "Query the table as it was last week" ignored retention | Added "as long as the old versions are kept" |
| Analytics, BI, data migration and database pages did not link here | One link added to each |

## Scores

Judged by the same assistant that made the fixes, not by an outside reviewer. Points are withheld for everything not tested.

| Category | Old page | Rewrite | After this audit | Evidence |
|---|---|---|---|---|
| Technical /20 | 12 | 15 | 15 | Canonical, schema graph, direct 301 rules; not built or rendered |
| On-page /20 | 11 | 17 | 17 | 48-character title, one H1, ordered headings; long page |
| Content /25 | 6 | 20 | 22 | The old page had three service bullets; now worked failures, comparisons and sourced facts |
| Intent and keywords /15 | 7 | 13 | 14 | Two more buyer questions; some overlap with the analytics page |
| Links and relevance /10 | 3 | 7 | 8 | Links from four sibling pages; two related projects, neither a warehouse |
| UX, accessibility, conversion /10 | 4 | 8 | 8 | Labelled tables, two forms; not tested in a browser |
| **Total /100** | **43** | **80** | **84** | |

## Keywords

Qualitative only. No volumes, difficulty or CPC were checked.

| Keyword | Role |
|---|---|
| data engineering services | Primary. All ten results for "data engineering services company" were vendor service pages |
| data engineering company, data engineering consulting | Commercial secondary |
| data pipeline development, ETL/ELT, data warehouse development, lakehouse development | Section topics |
| data quality, data observability, data contracts, data lineage, medallion architecture | Supporting topics |

| Nearby page | Owns |
|---|---|
| `/services/data-analytics` | Business questions and analysis |
| `/services/business-intelligence-development`, `/solutions/bi-dashboards` | Dashboards and reporting |
| `/services/database-development` | Databases behind live applications |
| `/services/data-migration` | One-time moves |
| Machine learning and generative AI pages | Models; RAG applications |

## Competitors

Seven pages were read. Tredence blocked access.

| Competitor | Strengths | Gaps |
|---|---|---|
| Kanerika | Starting prices, timelines, 16 FAQs, certifications | No advice on batch or streaming; reruns only defined |
| Azilen | Strong FAQ, mentions data contracts | Nothing on safe reruns; unsourced savings claim |
| STX Next | Named clients, eleven services | ETL and ELT not compared |
| TechMagic | Healthcare depth | ETL and ELT not discussed |
| LatentView | Timelines, enterprise cases | Tools named, not explained |
| Algoscale | Case-study figures, 18 FAQs | No ownership or exit terms |
| Brickclay | Cost factors, clear FAQ | No technical detail on how tools fit together |

**Where this page is stronger:** silent failures with worked numbers, storage and timing decisions, running cost, and who owns the work. **Where competitors are stronger:** published results, certifications, partner status, named engineers and, for Kanerika, prices.

## Checks

| Check | Status |
|---|---|
| ESLint on the page files | Passed |
| Internal link targets | Checked in source |
| External sources support the sentences that cite them | Checked on 1 January 2027 |
| Production build and type check | **Not run**: blocked in this environment |
| Redirects, rendering, mobile layout, console, hydration, forms, rich results test | **Not run** |

## Still open

1. Run the build, then check the redirect, the page at 375px, 768px and 1024px, and both forms.
2. Add proof: an approved client result for a pipeline or warehouse project, and a named technical reviewer.
3. The analytics page title says "Dashboards & Pipelines" and its text leads with pipelines. Move its focus to analysis when that page is rewritten.
4. Confirm that the working practices described (rerun tests, reconciliation sign-off, cost estimates) match how the team works.
5. The BI, data migration and database pages are thin templates and need their own rewrites.

## Sources

- https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html
- https://www.postgresql.org/docs/current/logicaldecoding-explanation.html
- https://debezium.io/documentation/faq/
- https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl
- https://learn.microsoft.com/en-us/azure/data-factory/introduction
- https://learn.microsoft.com/en-us/azure/databricks/lakehouse/medallion
- https://docs.delta.io/latest/delta-intro.html
- https://iceberg.apache.org/
- https://docs.snowflake.com/en/user-guide/warehouses-overview
- https://docs.snowflake.com/en/user-guide/intro-cloud-platforms
- https://docs.cloud.google.com/bigquery/docs/best-practices-costs
- https://docs.cloud.google.com/bigquery/docs/partitioned-tables
- https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-2/
- https://docs.getdbt.com/docs/build/incremental-models
- https://docs.getdbt.com/docs/build/data-tests
- https://docs.getdbt.com/docs/mesh/govern/model-contracts
- https://kafka.apache.org/44/design/design/
- https://openlineage.io/docs/
- https://www.nist.gov/privacy-framework

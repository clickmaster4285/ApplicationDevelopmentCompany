# Data Analytics: migration and SEO report (2 January 2027)

## Outcome

| Item | Result |
|---|---|
| Old URL | `/services/data-analytics` |
| New URL | `/ai-data-cloud-development/data-analytics` |
| Redirect | 301 rules in `next.config.ts` (`www` host first, then general). **Not run yet** |
| Trailing slash | The old address with a trailing slash takes two hops (framework 308, then 301), as on every migrated page |
| Canonical and sitemap | Self-canonical in code; `sitemap_services.xml` reads the new URL from `content/services.ts` |
| Live site on 2 January 2027 | New URL returns 404 and the old page is still live, because this work is not released |

## Scores

Each category is worth 5. Both audits were done by the same assistant that wrote the page, not by an outside reviewer. Points are withheld for anything not tested.

| Category | Old | New | Weakness of the old page | What changed, or what is still missing |
|---|---|---|---|---|
| Primary keyword | 3 | 5 | H1 split between analytics and BI | One term in title, H1 and introduction |
| Secondary keywords | 1 | 4 | None set | Customer, product, financial, operational and platform sections |
| Search intent | 2 | 5 | Opened by arguing that buyers need pipelines instead | Starts with the buyer's questions |
| Semantic coverage | 2 | 4 | No use cases, process or sources | All covered |
| Against competitors | 1 | 4 | Far thinner than every page read | Stronger on method, weaker on proof |
| Title and description | 2 | 4 | Title led towards dashboards and pipelines | 52 and about 154 characters |
| Headings | 3 | 5 | Few, generic | One H1, ordered H2 to H4 |
| Depth and usefulness | 1 | 4 | About five short paragraphs | Worked example, sample metric, six analysis errors |
| Topical authority | 2 | 3 | Isolated page | BI and dashboard pages are still thin templates |
| Internal links | 2 | 4 | Two services linked | Links to and from related services |
| Cannibalization | 1 | 4 | Overlapped data engineering and BI | Clear boundaries; some overlap in words is unavoidable |
| Trust | 2 | 2 | No proof | Two related projects, but no analytics client result or named reviewer |
| Technical accuracy | 4 | 4 | Sound but unsourced | Product claims link to official documentation; no specialist review |
| Structured data | 3 | 4 | FAQPage, which no longer earns a rich result | WebPage, Service and BreadcrumbList; not validated |
| Images | 1 | 4 | No image, generic share image | HTML architecture diagram and own share image; not rendered |
| Mobile | 3 | 3 | Not tested | Tables become cards below 1024px; not tested |
| Conversion | 3 | 4 | Generic call to action | Two forms that ask for the business question |
| Speed | 3 | 3 | Not measured | Not measured; longer page, no new dependencies |
| URL and canonical | 3 | 4 | Outside the parent section | Under the parent; redirect not run |
| Indexability | 5 | 4 | Live and in the sitemap | No noindex in code; not released |
| **Total /100** | **47** | **78** | | |

## Keywords

Qualitative only. Search volume, difficulty and CPC were **not available**: no keyword tool was connected, so none are given.

- **Primary: data analytics services.** For "data analytics services company", seven of nine results were vendor service pages and two were Wikipedia. The intent is commercial.
- "Data analytics development" results mix service pages with software vendors, so it is secondary.
- "Cost" and "questions to ask before hiring" searches return guides. They are answered in short sections and FAQs.
- "Custom vs Power BI or Tableau" searches return agency comparisons, which supports the build-or-buy section.

| Keyword or topic | Section |
|---|---|
| data analytics services | Title, H1, Services |
| data analytics company | Hero label, Choosing a company, FAQ |
| data analytics development | What it involves, Process, FAQ |
| data analytics consulting; customer, product, financial and operational analytics; reporting automation | Services |
| custom data analytics solutions; analytics platform | Hero, Services, Custom or off the shelf, FAQ |
| types of data analytics | What it involves |
| metric definitions, semantic layer, data modeling | Metric definitions |
| data analytics architecture | Architecture |
| data analytics integration | Data sources |
| data analytics tools | Technology |
| analytics vs BI vs data engineering | Which service fits, FAQ |
| cost, timeline | Cost and timeline, FAQ |

| Nearby page | Owns |
|---|---|
| `/ai-data-cloud-development/data-engineering` | Pipelines, warehouses, data quality tooling |
| `/services/business-intelligence-development`, `/solutions/bi-dashboards` | BI platforms and KPI reporting |
| `/solutions/analytics-dashboards` | Custom dashboard applications |
| `/ai-data-cloud-development/machine-learning-development` | Predictive models |

## Competitors

Eight service pages were read, through a tool that summarizes pages, so small details may be missed.

| Competitor | Strengths | Gaps |
|---|---|---|
| [ScienceSoft](https://www.scnsoft.com/data/analytics) | Price ranges by service, certifications, many projects | No FAQ or timelines; metric definitions not explained |
| [Innowise](https://innowise.com/data/analytics/) | Seven-step process, FAQ, client results | Long tool lists without advice on choosing |
| [Rishabh Software](https://www.rishabhsoft.com/services/data-analytics) | Case-study figures, named clients | No FAQ, pricing or reconciliation |
| [Algoscale](https://algoscale.com/data/data-analytics/) | Strongest: shared KPI definitions, 14 FAQs, IP terms | No worked definition; statistical care claimed, not shown |
| [Belitsoft](https://belitsoft.com/data-analytics-consulting) | Clear contract process | Mostly staffing; no tools or FAQ |
| [SR Analytics](https://sranalytics.io/services/data-analytics-services/) | Named testimonials | No process; result figures without a source |
| [Xavor](https://www.xavor.com/bi-data-analytics/) | Agreed KPI definitions, enterprise clients | No statistical checks or results in its case studies |
| [DataOx](https://data-ox.com/services/data-analytics-software-development/) | Practical FAQ, data-flow diagram | No metric definitions; no BI tool integration |

Not counted: SumatoSoft's analytics address now shows a Big Data page, BairesDev blocked access, and RTS Labs is a list article.

**Where this page is stronger:** none of the eight shows a worked analysis, a complete sample metric definition, or how a correct figure can mislead. **Where competitors are stronger:** published results, certifications, partner status, named staff and, for ScienceSoft, prices.

## Checks

| Check | Status |
|---|---|
| ESLint on the main changed files | Passed |
| Old URL no longer linked from site code or content | Checked by search |
| Internal link targets exist | Checked in source |
| Worked-example arithmetic | Checked by hand |
| Product claims against official documentation | Checked on 2 January 2027 |
| Type check and production build | **Not run**: blocked in this environment |
| Redirect, sitemap output, rendering, mobile, console, hydration, forms, rich results test | **Not run** |

## Second audit (2 January 2027)

| Problem found | Fix |
|---|---|
| Sample metric: the 90-day rule covered only the bottom of the formula, and the question mentioned discounts the formula ignores | Group defined once and used in both halves; question reworded; reason explained |
| Fleet case study text said profit appears beside the live dispatch view, which the case study does not say | Reworded to the published features |
| No section for enterprise data analytics | Short section added under Services |
| Dashboard and BI dashboard pages did not link here | One contextual link each |
| Machine learning page said the data analytics team builds dashboards | Now links to dashboard development |
| `sitemap_services.xml` gave every page today's date | Uses `lib/content-dates.json`; no date when unknown |
| `llms.txt` listed two redirected addresses | Updated to the final addresses |

The score stays at 78. These fixes correct errors, but the missing points depend on untested items and on client proof.

The retired `app/solutions/business-process-automation/` folder can be deleted; its 301 rule runs first.

## Third audit (2 January 2027)

| Problem found | Fix |
|---|---|
| The second audit's edit broke the first bullet on the dashboard and BI dashboard pages (`-**` without a space). Not released | Space restored |
| Grammar errors on the same two pages ("A analytics dashboard", "A business intelligence dashboards") | Corrected |
| Sample metric was checked against all paid orders although it leaves some out, so the totals could not match | Left-out orders are now listed in the check |
| The analytics dashboard page had no link up to the AI, Data & Cloud pillar | Added beside BI Dashboards in `lib/pillars.ts`, which links both ways |
| Solutions, platforms, technologies and cost sitemaps gave every page today's date | All use `lastmodTag` in `lib/sitemap.ts` with the real date |

The blogs, case studies, ebooks, industries, locations and resources sitemaps still use today's date. The score stays at 78 for the reasons above.

## Source research (2 January 2027)

Every external source cited on the page was opened again, and claims without a source were researched.

| Finding | Change on the page |
|---|---|
| Power BI row-level security also skips workspace contributors | Contributors added |
| The 48-refresh limit also covers Premium Per User and Fabric capacity | Wording completed |
| dbt's metric engine is open source; only the hosted Semantic Layer needs a paid plan | Both facts stated |
| Salesforce logs deal stage, amount and close date itself; most other fields need tracking switched on | The old text wrongly suggested that stage history must be switched on. Corrected |
| Google names search-term and demographic data as cases where rows are withheld | Examples added |
| In a 2026 preprint, three models answered 45.5–50.5% of 100 questions from the schema alone and 67.7–68.7% with written definitions | Added under metric definitions |

The Salesforce pages blocked direct reading, so that fact comes from search extracts of Salesforce's own documentation. The margin, average and conversion examples were recalculated and are correct.

Two more competitors were read. MetaDesign Solutions has certifications, named clients and ten FAQs, but headline figures without baselines. SumatoSoft still shows a Big Data page at its analytics address. Neither shows a worked analysis or a metric definition.

## Content gaps (2 January 2027)

The page was read again from a buyer's point of view and compared with current search results.

| Limitation | Improvement |
|---|---|
| Real-time analytics was one line in a service card | New section: when daily, hourly or live data is worth it, with Power BI limits |
| The worked example did not show the deliverable | Sample written answer, including what the data cannot show |
| Nothing on what the client must provide | List under Process |
| Nothing on what breaks after launch | Three cards under Process, including Power BI's four-failure and two-month rules |
| In-house or outsourced: many vendor articles cover it, this page did not | Comparison under Choosing a company |

Vendor blogs claim that real time costs 5 to 10 times more, and give ramp-up times in weeks, without showing data. Those figures were left out. The page is longer as a result. Scores were not redone.

## Still open

1. Run the build, then check the redirect, the page at 375px, 768px and 1024px, and both forms.
2. Add proof: an approved client result for an analytics project, and a named reviewer.
3. Confirm that the working practices described (signed-off metric lists, reconciliation notes, handover sessions) match how the team works.
4. Get volume and difficulty data from a keyword tool and recheck the choice of primary keyword.
5. Rewrite the BI and dashboard pages. They are thin, and two of them target almost the same terms.

## Sources

- https://plato.stanford.edu/entries/paradox-simpson/
- https://learn.microsoft.com/en-us/power-bi/guidance/star-schema
- https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh
- https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data
- https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security
- https://docs.getdbt.com/docs/use-dbt-semantic-layer/dbt-sl
- https://docs.getdbt.com/docs/build/about-metricflow
- https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityhistory.html
- https://arxiv.org/abs/2604.25149
- https://support.google.com/analytics/answer/9383630
- https://support.google.com/analytics/answer/9358801

# Cloud Migration: migration and SEO report (2 January 2027)

## Outcome

| Item | Result |
|---|---|
| Old URL | `/services/cloud-migration` |
| New URL | `/ai-data-cloud-development/cloud-migration` |
| Redirect | 301 rules in `next.config.ts` (`www` host first, then general). **Not run yet** |
| Trailing slash | The old address with a trailing slash takes two hops (framework 308, then 301), as on every migrated page. One hop needs an nginx rule |
| Canonical and sitemap | Self-canonical in code; `sitemap_services.xml` reads the new URL from `content/services.ts` |
| Menu label | "Cloud Infrastructure & Migration" is now "Cloud Migration" in `lib/pillars.ts` |

## The old page

- About five short paragraphs, mostly text shared with other service pages, and three one-line bullets about migration.
- FAQ text was generic ("What does cloud migration services cost?").
- The placeholder case study and price range named in the brief were **not** on the live page or in its content. Only a production note mentioned placeholders. The page linked to three case studies that are not migrations.
- It showed 120+ clients and 150+ projects, which come from `lib/company.ts` and are not verified here. The new page does not repeat them.

## Scores

Each category is worth 5. Both audits were done by the same assistant that wrote the page, not by an outside reviewer. Points are withheld for anything not tested.

| Category | Old | New | Weakness of the old page | What changed, or what is still missing |
|---|---|---|---|---|
| Primary keyword | 3 | 5 | In title and H1, little support in the text | Title, H1, introduction, services |
| Secondary keywords | 1 | 4 | "cloud migration services services" | Assessment, application, database, data center, AWS, Azure, hybrid |
| Search intent | 2 | 5 | Did not explain the service | Covers assessment to shutdown |
| Commercial relevance | 3 | 4 | Generic offer | Four starting points; no price |
| Semantic coverage | 1 | 4 | No dependencies, waves, cutover or rollback | All covered |
| Against competitors | 1 | 4 | Thinner than every page read | Stronger on method, weaker on proof |
| Title and description | 3 | 4 | Generic description | 56 and about 150 characters |
| Headings | 3 | 5 | Few, generic | One H1, ordered H2 and H3 |
| Depth | 1 | 4 | Very short | Sample plan, sample runbook, transfer times |
| Technical accuracy | 3 | 4 | Little to check | Sourced from provider documentation; no specialist review |
| Internal links | 2 | 4 | No AWS, Azure or DevOps links in the text | Links to and from related pages |
| Cannibalization | 2 | 4 | No boundaries | Comparison table; the cloud application page still also mentions migration |
| Trust | 2 | 2 | No proof | Still no migration case study, certification or named reviewer |
| Conversion | 3 | 4 | Generic call to action | Two forms with a migration question |
| Images | 1 | 4 | None, generic share image | HTML roadmap diagram and own share image; not rendered |
| Mobile | 3 | 3 | Not tested | Tables become cards below 1024px; not tested |
| Structured data | 3 | 4 | FAQPage, which no longer earns a rich result | WebPage, Service, BreadcrumbList; not validated |
| Indexability and canonical | 5 | 4 | Live | No noindex in code; not released |
| Speed | 3 | 3 | Not measured | Not measured; longer page, no new dependencies |
| Originality | 2 | 4 | Shared text | Written for this page |
| **Total /100** | **47** | **79** | | |

## Keywords

No keyword tool was connected. The repository holds an undated import of 5,000 searches a month for "cloud migration services". It could not be verified. No difficulty data was available.

- **Primary: cloud migration services.** Results mix provider pages with AWS, tool lists and "top companies" articles. The intent is mainly commercial.
- "6 Rs" and "cost estimation" are informational. The site already has a guide for each, so this page answers briefly and links.
- Cost and duration searches return articles with ranges that conflict widely. None were repeated.

| Keyword or topic | Section |
|---|---|
| cloud migration services | Title, H1, Services, What it involves |
| cloud migration company | Hero label, Choosing a company, FAQ |
| cloud migration consulting, assessment | Services, Assessment |
| cloud migration strategy, roadmap, planning | 6 Rs, Strategy and roadmap |
| 6 Rs, rehost, replatform, refactor, relocate | The 6 Rs, FAQ |
| application and database migration, legacy applications | Services, Applications and databases, FAQ |
| data center and infrastructure migration | Services |
| AWS, Azure, Google Cloud migration | Platforms, FAQ |
| cloud-to-cloud, hybrid cloud | Services, Platforms, FAQ |
| downtime, cutover, rollback | Downtime and rollback, FAQ |
| security, compliance, data residency | Security |
| cost optimization, right-sizing | After migration |
| migration vs modernization | Migrate or modernize, FAQ |
| cost, timeline | Cost and timeline, FAQ |

| Nearby page | Owns |
|---|---|
| `/services/cloud-application-development`, `/services/cloud-native-development` | New cloud software |
| `/services/legacy-software-modernization`, `/services/application-reengineering` | Changing existing code and design |
| `/ai-data-cloud-development/devops-services`, `/services/ci-cd-implementation` | Releases and daily operation |
| `/services/data-migration` | Moving records between systems |
| `/resources/cloud-devops/cloud-migration-6rs` | The "6 Rs" question |

There is no separate page for cloud infrastructure architecture, cloud integration or cloud application modernization. Those topics exist only as sections of the parent page, so nothing links to an invented address. Disaster recovery, cloud security and cost optimization exist as guides.

## Competitors

Eight pages were read, through a tool that summarizes pages, so small details may be missed.

| Competitor | Strengths | Gaps |
|---|---|---|
| [Andersen](https://andersenlab.com/services/cloud-development-services/cloud-migration-services-and-consulting) | Case studies with data volumes, 12 FAQs | Strategies only named; no rollback |
| [Sigma Software](https://sigma.software/services/cloud-migration-services) | AWS partner status, three-phase method | Mixes 6 and 7 Rs; no rollback plan |
| [Beyond Key](https://www.beyondkey.com/cloud-migration-services) | Microsoft badges, certifications, 6 Rs | Promises zero downtime; no rollback or data checks |
| [DBB Software](https://dbbsoftware.com/services/cloud-migration) | 12 FAQs, cost ranges, client reviews | Names few tools; no method for checking data |
| [SquareOps](https://squareops.com/cloud-migration/) | Strongest: prices, sample cutover window, partner status | No data reconciliation or go/no-go criteria |
| [ScienceSoft](https://www.scnsoft.com/cloud/migration) | Cost ranges, roles, sourcing models | A guide, not a service page; no FAQ or rollback plan |
| [Feathersoft](https://www.feathersoft.com/cloud-migration-services/) | Clear and short | One strategy; no cost, FAQ or rollback |
| [BetterWorld](https://www.betterworldtechnology.com/cloud-services/cloud-migration/) | Tested rollback, cost model before the move | Names AWS Server Migration Service, a superseded tool; no Google Cloud detail |

**Where this page is stronger:** none of the eight was seen to show a plan for a sample estate, the point after which rollback stops being simple, the limits of database tools, or provider tools that are closing. **Where competitors are stronger:** migration case studies, certifications, partner status and, for some, prices.

## Facts checked in provider documentation

| Finding | Source |
|---|---|
| AWS lists 7 Rs and does not recommend refactoring during large migrations | [AWS](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html) |
| AWS Migration Hub and Application Discovery Service retire on 31 March 2027. The brief asked for Migration Hub research; the page warns against planning on it | [AWS](https://docs.aws.amazon.com/migrationhub/latest/ug/whatishub.html) |
| Snowball Edge is closed to new customers | [AWS](https://docs.aws.amazon.com/snowball/latest/developer-guide/whatisedge.html) |
| Finalizing a cutover in AWS Transform MGN stops copying and discards replicated data | [AWS](https://docs.aws.amazon.com/mgn/latest/ug/what-is-application-migration-service.html) |
| AWS DMS does not create secondary indexes, foreign keys or user accounts; 32 KB default limit for large fields; no guaranteed speed | [AWS](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html) |
| DMS validation needs a primary key or unique index | [AWS](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html) |
| Shorten DNS cache times before critical changes | [AWS](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html) |
| Customers patch the operating system on rented servers | [AWS](https://aws.amazon.com/compliance/shared-responsibility-model/) |
| Azure Migrate was renamed Azure Catalyst in November 2026 | [Microsoft](https://learn.microsoft.com/en-us/azure/migrate/whats-new) |
| Azure first decides whether a system moves, then how | [Microsoft](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migration/rationalization-strategies) |
| Dependency data is read every five minutes | [Microsoft](https://learn.microsoft.com/en-us/azure/migrate/concepts-dependency-visualization) |
| Azure DMS moves to Azure SQL Database are offline only | [Microsoft](https://learn.microsoft.com/en-us/azure/dms/dms-overview) |
| Waves, deadlines and rollback limits | [Microsoft](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migration/roadmap-waves) |
| Windows Server license benefit | [Microsoft](https://learn.microsoft.com/en-us/azure/virtual-machines/windows/hybrid-use-benefit-licensing) |
| 60-day transfer credit when leaving Azure | [Microsoft](https://learn.microsoft.com/en-us/azure/cost-management-billing/manage/cancel-azure-subscription) |
| Six migration types; assess, plan, deploy, optimize | [Google](https://docs.cloud.google.com/architecture/migration-to-gcp-getting-started) |
| The old server stops at cut-over; going back is manual | [Google](https://docs.cloud.google.com/migrate/virtual-machines/docs/5.0/concepts/lifecycle) |
| Supported database moves | [Google](https://docs.cloud.google.com/database-migration/docs/overview) |
| Exit notice, and no partial moves | [Google](https://cloud.google.com/exit-cloud) |
| Terraform can take over existing infrastructure (background only) | [HashiCorp](https://developer.hashicorp.com/terraform/language/import) |

The body of the [AWS exit announcement](https://aws.amazon.com/blogs/aws/free-data-transfer-out-to-internet-when-moving-out-of-aws/) could not be read, and search extracts disagree on its time limit, so the page gives no time limit for AWS. The other AWS terms come from the [EC2 FAQ](https://aws.amazon.com/ec2/faqs/), see the second audit below.

The transfer times use 70% of the line: 1 TB at 100 Mbps is 8,000,000 megabits ÷ 70 = 31.7 hours. Latency example: 200 queries × 0.5 ms = 0.1 s, and × 20 ms = 4 s. The sample company is invented and labelled so.

## Second audit (2 January 2027)

The main provider claims were read again at the source. None was wrong, but several left out something a customer needs.

| Limitation found | Fix | Source |
|---|---|---|
| The advice on leaving a provider did not say that private lines can fall outside the credit, or that AWS wants two months' notice and approval before the move starts | Comparison table and a warning; FAQ updated | [AWS](https://aws.amazon.com/ec2/faqs/), [Microsoft](https://learn.microsoft.com/en-us/azure/cost-management-billing/manage/cancel-azure-subscription), [Google](https://cloud.google.com/exit-cloud) |
| Large database fields: the text did not say that values over the limit can be truncated, with a warning only in the task log | Added, with the preventive step | [AWS](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html) |
| Rows that change constantly cannot be validated by AWS DMS | Added | [AWS](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html) |
| Agentless copying in AWS Transform MGN is closed to new deployments and ends on 15 December 2027 | Added | [AWS](https://docs.aws.amazon.com/mgn/latest/ug/mgn-agentless-replication-end-of-support.html) |
| Closing AWS tools were named without their replacements | AWS Transform, DataSync and Data Transfer Terminal added | [Migration Hub](https://docs.aws.amazon.com/migrationhub/latest/ug/whatishub.html), [Snowball](https://docs.aws.amazon.com/snowball/latest/developer-guide/whatisedge.html) |
| Azure: nothing on PostgreSQL, on logins, or on changes made after a Data Box copy | Added | [PostgreSQL](https://learn.microsoft.com/en-us/azure/postgresql/migrate/migration-service/overview-migration-service-postgresql), [DMS](https://learn.microsoft.com/en-us/azure/dms/dms-overview), [Data Box](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migration/roadmap-waves) |
| Google: records created after the switch are not copied back | Added | [Google](https://docs.cloud.google.com/migrate/virtual-machines/docs/5.0/concepts/lifecycle) |
| Transfer times ignored daily changes | Added: 100 Mbps at 70% carries 756 GB a day; 10,000 GB ÷ (756 − 200) = 18 days | Own calculation |
| No mention of what the customer has to provide | "What we need from your team" | – |
| Sample runbook left test records in the live system | Step 5 corrected | – |
| "On-premises" and "cloud migration strategy" missing from the introduction and headings | Added once each | – |
| Two linked guides gave unsourced figures ("10–20% nobody uses", "the 20–35% recovery") | Removed from `content/resources.ts` | – |

The score is unchanged at 79. The largest gaps (proof, browser and speed tests) cannot be closed by editing text.

## Third audit (2 January 2027)

| Limitation found | Fix | Source |
|---|---|---|
| PostgreSQL number counters (sequences) are not carried over by AWS DMS, so new records can fail after the switch | Added to the tool limits and to step 3 of the sample runbook | [AWS](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.PostgreSQL.html) |
| Nothing on test copies that contact live systems | Added | [AWS](https://docs.aws.amazon.com/wellarchitected/latest/migration-lens/migrate-ops.html) |
| The runbook ignored scheduled jobs, which could run on both systems | Steps 2 and 6 corrected | – |
| "Most companies end up using several" strategies had no source | Reworded | – |

## Fourth audit (2 January 2027)

| Limitation found | Fix | Source |
|---|---|---|
| Nothing on versions whose support is ending, although this is a main reason to migrate | Table added: Windows Server 2016, SQL Server 2016, MySQL 8.0 on Amazon RDS | [Windows](https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2016), [SQL Server](https://learn.microsoft.com/en-us/lifecycle/products/sql-server-2016), [RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MySQL.Concepts.VersionMgmt.html) |
| Common advice says extended updates are free on Azure. That is wrong for Windows Server 2016 | Stated in the table | [Microsoft](https://learn.microsoft.com/en-us/windows-server/get-started/extended-security-updates-windows-server-2016) |
| The DNS advice appeared twice | Merged | – |

Live site, read on 2 January 2027: `/services/cloud-migration` still shows the old page, so this work is not released yet.

## Checks

| Check | Status |
|---|---|
| ESLint on the new page, route, redirects, pillar and content files | Passed |
| Old URL no longer linked from site code or content | Checked by search |
| Internal link targets exist | Checked in source |
| Type check and production build | **Not run**: blocked in this environment |
| Redirect, sitemap output, rendering, images, mobile, console, hydration, forms, rich results test | **Not run** |

## Still open

1. Run the build, then check the redirect, the page at 375px, 768px and 1024px, and both forms.
2. Add proof: an approved migration case study and a named reviewer.
3. Confirm that the working practices described (restore tests, masked test data, handover session, fallback period) match how the team works, and that the team takes on Google Cloud and non-SQL migrations.
4. Get volume and difficulty data from a keyword tool.
5. Recheck the platform table after 31 March 2027.
6. Done in the third audit: the unsourced "20–35%" savings figure was removed from the cloud application, AWS, Azure, comparison and cost guide pages.

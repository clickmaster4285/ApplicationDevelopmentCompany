# DevOps Services: migration and SEO report (2 January 2027)

## Outcome

| Item | Result |
|---|---|
| Old URL | `/services/devops-services` |
| New URL | `/ai-data-cloud-development/devops-services` |
| Redirect | 301 rules in `next.config.ts` (`www` host first, then general). **Not run yet** |
| Trailing slash | The old address with a trailing slash takes two hops (framework 308, then 301), as on every migrated page. One hop needs an nginx rule |
| Canonical and sitemap | Self-canonical in code; `sitemap_services.xml` reads the new URL from `content/services.ts` |
| Menu | Reads the address from `lib/pillars.ts`, updated |

## Concerns named in the brief

| Concern | Found | Action |
|---|---|---|
| Placeholder case studies | Not on the page. It listed three real case study titles that are not DevOps projects | Two are linked, and the page says what they are |
| Unverified client figures | "120+ clients", "150+ projects" from `lib/company.ts`; no proof in the repository | Not repeated |
| 20–35% cloud savings | Yes, twice, without a source | Removed. The FAQ now advises against percentages quoted in advance |
| Deployment frequency claims | "daily instead of monthly, with rollback in one click" | Removed |
| Incident reduction claims | None found | – |
| Fixed or monthly prices | None found | None added |
| Malformed links in the capabilities table | None on the live page or in the current record. They exist only in the unused `content/services.ts.bak`. Two links pointed to `#assessment` and `#faq`; no matching target was seen in the extracted page text | Table replaced; every on-page link has a target |
| 24/7 and SLA claims | None on this page. The cloud application page says "with SLAs" | The page says on-call cover is agreed separately |
| SOC 2 and HIPAA | "SOC 2 evidence trails", "HIPAA-eligible architectures" | Now states that evidence can be produced and that an auditor or adviser decides |
| Overlap | Cloud migration was listed as a DevOps capability | Comparison table with links |

## Scores

Each category is worth 5. Both audits were done by the same assistant that wrote the page, not by an outside reviewer. Points are withheld for anything not tested.

| Category | Old | New | Weakness of the old page | What changed, or what is still missing |
|---|---|---|---|---|
| Primary keyword | 4 | 5 | Used "DevOps services company" throughout | Title, H1, introduction, services |
| Secondary keywords | 3 | 4 | Consulting and implementation barely covered | Own sections or cards |
| Search intent | 3 | 5 | Little on what the buyer receives | Deliverables, models, process |
| Commercial relevance | 3 | 4 | Engagement models without responsibilities | Shows who runs production; no price |
| Semantic coverage | 3 | 5 | SRE, DevSecOps and GitOps in one line each | A section each |
| Against competitors | 2 | 4 | Thinner than most pages read | Stronger on method, weaker on proof |
| Title and description | 3 | 4 | Shortened title, generic description | 55 and about 150 characters |
| Headings | 2 | 5 | "What We Deliver" had no text below it | One H1, ordered H2 and H3 |
| Depth | 2 | 4 | One table and short paragraphs | Worked example, defaults, decision tables |
| Technical accuracy | 3 | 4 | No sources | Sourced from vendor documentation; no specialist review |
| Internal links | 3 | 4 | Good guide links, no comparison of services | Links to and from related pages |
| Cannibalization | 2 | 4 | Claimed cloud migration and CI/CD | Boundaries stated; the CI/CD page is still thin |
| Trust | 2 | 2 | No DevOps proof | Still no DevOps case study, certification or named reviewer |
| Conversion | 3 | 4 | Generic form text | Two forms that ask how releases work today |
| Images | 1 | 4 | None, generic share image | HTML pipeline diagram and own share image; not rendered |
| Mobile | 3 | 3 | Not tested | Tables become cards below 1024px; not tested |
| Structured data | 3 | 4 | FAQPage, which no longer earns a rich result | WebPage, Service, BreadcrumbList; not validated |
| Indexability and canonical | 4 | 4 | Live; tags not re-read in this audit | No noindex in code; not released |
| Speed | 3 | 3 | Not measured | Not measured; longer page, no new dependencies |
| Originality | 3 | 4 | Own voice, but shared blocks | Written for this page |
| **Total /100** | **55** | **80** | | |

## Keywords

No keyword tool was connected, and the repository holds no volume for this page. No search volume or difficulty is given.

- **Primary: devops services.** Results are almost all provider pages, which shows commercial intent. "Company", "consulting" and "provider" return the same type of page, so one page can serve them.
- "DevOps as a service" returns providers and buyer's guides with prices. The site publishes no prices, so the page explains scope and responsibility.
- "DevOps vs SRE vs platform engineering" is informational. The page answers in one table.

| Keyword or topic | Section |
|---|---|
| devops services | Title, H1, Services, What DevOps means |
| devops company, service provider | Hero label, Choosing a company, FAQ |
| devops consulting, assessment | Services, Ways to work with us, FAQ |
| devops implementation, transformation | Process, Ways to work with us |
| devops as a service, managed devops | Services, Ways to work with us, FAQ |
| ci/cd pipeline development, release methods, rollback | CI/CD pipelines |
| infrastructure as code, drift, GitOps, cloud automation | Infrastructure as code |
| docker, kubernetes | Containers and Kubernetes, FAQ |
| monitoring, observability, logs, traces | Monitoring |
| devsecops, secrets, supply chain | DevSecOps, FAQ |
| SRE, SLO, SLI, error budget, incidents | SRE, FAQ |
| platform engineering, golden path, developer portal | Platform engineering |
| AWS, Azure, Google Cloud devops | AWS, Azure, Google Cloud |
| DORA metrics, deployment frequency | Worked example, FAQ |
| cost, timeline | Cost and timeline, FAQ |

| Nearby page | Owns |
|---|---|
| `/services/ci-cd-implementation` | A pipeline as its own project. Now links back to this page |
| `/ai-data-cloud-development/cloud-migration` | Moving existing systems |
| `/services/cloud-application-development` | New cloud software |
| `/software-development/software-maintenance-support` | Fixing and updating the application |
| `/services/cybersecurity-services` | Security assessments |
| `/cost/devops-services-cost` | The cost question |

No service page exists for Kubernetes, Docker, infrastructure as code, SRE, DevSecOps, platform engineering or cloud infrastructure. Kubernetes, Docker and Terraform have technology pages; the other topics have guides under `/resources/cloud-devops/`. Nothing links to an invented address.

## Competitors

Eight pages were read, through a tool that summarizes pages, so small details may be missed.

| Competitor | Strengths | Gaps we can use |
|---|---|---|
| [SquareOps](https://squareops.com/devops/) | Strongest: five models, a monthly price range, partner status, 13 FAQs | No advice against Kubernetes, no error budgets, no comparison tables |
| [Veritis](https://www.veritis.com/solutions/devops/) | Roadmap, case studies, 8 FAQs | Unsourced figures; no SRE or infrastructure-as-code section |
| [Emorphis](https://www.emorphis.com/devops-consulting-services/) | SLOs, error budgets, platform engineering | Little on security scanning; no cost section or tables |
| [SaM Solutions](https://sam-solutions.com/services/software-engineering/devops-as-a-service/) | Long history, client logos | No FAQ, SRE or cost factors |
| [10Pearls](https://10pearls.com/devops-services/) | Certification badges, known clients | No defined models, no platform engineering |
| [Geniusee](https://geniusee.com/devops) | Reviews, video testimonials, AWS partner | No SRE, no Kubernetes advice |
| [SDH](https://sdh.global/services/devops-services/) | Published price tiers with response times | No SRE or platform engineering, thin on security |
| [InstaDevOps](https://instadevops.com/devops-as-a-service/) | Prices, comparison with hiring | No SRE; large savings claim |

**Where this page is stronger:** none of the eight was seen to show where a release loses time, tool defaults that surprise teams, when not to use Kubernetes, or who is responsible for production in each model. **Where competitors are stronger:** case studies with results, certifications, reviews and, for some, prices.

## Facts checked in official documentation

| Finding | Source |
|---|---|
| DORA now lists five measures and warns against targets and team comparisons | [DORA](https://dora.dev/guides/dora-metrics/) |
| Kubernetes only reports a stalled Deployment; a rollback restores only the Pod template | [Kubernetes](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) |
| Kubernetes does not build applications or dictate monitoring | [Kubernetes](https://kubernetes.io/docs/concepts/overview/) |
| Versions are supported for about 14 months | [Kubernetes](https://kubernetes.io/releases/patch-releases/) |
| Secrets are unencrypted in etcd by default | [Kubernetes](https://kubernetes.io/docs/concepts/configuration/secret/) |
| Ingress NGINX was retired in March 2026 (announced November 2025) | [Kubernetes](https://kubernetes.io/blog/2025/11/11/ingress-nginx-retirement/) |
| The ECS circuit breaker needs an earlier completed deployment | [AWS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html) |
| EKS extended support costs extra and is the default outside the console | [AWS](https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html) |
| App Runner is closed to new customers | [AWS](https://docs.aws.amazon.com/apprunner/latest/dg/what-is-apprunner.html) |
| Continuous delivery keeps a manual approval; continuous deployment does not | [AWS](https://aws.amazon.com/devops/continuous-delivery/) |
| Argo CD does not prune or self-heal by default; no rollback while automatic sync is on | [Argo CD](https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/) |
| Four GitOps principles | [OpenGitOps](https://opengitops.dev/) |
| Terraform stores secret values in state and plan files | [HashiCorp](https://developer.hashicorp.com/terraform/language/state/sensitive-data) |
| Drift is found only for tracked resources | [HashiCorp](https://developer.hashicorp.com/terraform/tutorials/state/resource-drift) |
| OpenTofu can encrypt state; losing the key loses the state | [OpenTofu](https://opentofu.org/docs/language/state/encryption/) |
| Deployment protection for private repositories is in GitHub Enterprise | [GitHub](https://docs.github.com/en/get-started/learning-about-github/githubs-plans) |
| Exact versions, fewest rights, short-lived credentials | [GitHub](https://docs.github.com/en/actions/reference/security/secure-use) |
| Deployment approvals are in GitLab Premium and Ultimate | [GitLab](https://docs.gitlab.com/ci/environments/deployment_approvals/) |
| Workload identity federation recommended; old issuer retires 1 July 2027 | [Microsoft](https://learn.microsoft.com/en-us/azure/devops/pipelines/library/connect-to-azure?view=azure-devops) |
| Container Apps has no direct Kubernetes access | [Microsoft](https://learn.microsoft.com/en-us/azure/container-apps/compare-options) |
| Cloud Run returns traffic at once without repeating health checks | [Google](https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration) |
| Pipelines can use Workload Identity Federation | [Google](https://docs.cloud.google.com/iam/docs/workload-identity-federation-with-deployment-pipelines) |
| OpenTelemetry is not a storage product | [OpenTelemetry](https://opentelemetry.io/docs/what-is-opentelemetry/) |
| Prometheus is not for data that must be 100% accurate | [Prometheus](https://prometheus.io/docs/introduction/overview/) |
| 100% is the wrong reliability target | [Google SRE](https://sre.google/workbook/implementing-slos/) |
| Rebuild images; fixed digests stop automatic fixes | [Docker](https://docs.docker.com/build/building/best-practices/) |
| A platform can begin as a wiki page | [CNCF](https://tag-app-delivery.cncf.io/whitepapers/platforms/) |

Downtime figures: 30 days is 43,200 minutes, so 99.9% allows 43.2 minutes. The team in the worked example is invented and labelled so: 11 hours of work, 7 working days of waiting.

## Second audit (2 January 2027)

| Limitation found | Fix | Source |
|---|---|---|
| The reliability table said 99.5% can be met by one person in working hours. It allows 3 h 36 min a month, so one night-time fault can use it all | Corrected, and the 99.9% row made consistent | Own calculation |
| "We followed one small change" described an invented team as if it were real | Reworded; figures also marked as invented | – |
| "Most start with an assessment", "takes minutes to fix", "becomes an incident" had no source | Reworded | – |
| Nothing on AI-written code | Section added | [DORA](https://dora.dev/insights/balancing-ai-tensions/) |
| Supply chain security was limited to scanning | Signed build records added, with their limits | [GitHub](https://docs.github.com/en/actions/concepts/security/artifact-attestations) |
| No answer to "hire or use a service?" | Table added | – |

## Third audit (2 January 2027)

| Limitation found | Fix | Source |
|---|---|---|
| Nothing on shorter certificate lifetimes, with the next step on 15 March 2027 | Section added | [CA/Browser Forum](https://cabforum.org/working-groups/server/baseline-requirements/requirements/) |
| No mention of what the customer has to provide | "What we need from your team". To be confirmed by the delivery team | – |

Live site, read on 2 January 2027: the new address returns 404, so this work is not released yet.

## Checks

| Check | Status |
|---|---|
| ESLint on the new page, route, redirects and edited content files | Passed |
| Old URL no longer linked from site code or content | Checked by search; only the redirect rules, code comments and two unused files (`content/services.ts.bak`, `p.html`) still contain it |
| Internal link targets exist | Checked in source |
| Type check and production build | **Not run**: refused in this environment |
| Redirect, sitemap output, rendering, images, mobile, console, hydration, forms, rich results test | **Not run** |

## Still open

1. Run the build, then check the redirect, the page at 375px, 768px and 1024px, and both forms.
2. Confirm with the delivery team: all five ways of working, platform engineering and SRE work, and the promise that client engineers carry out a release and a rollback before handover.
3. The repository shows work with AWS, Kubernetes, Docker and Terraform. It shows nothing for Jenkins, Ansible, OpenTofu, Argo CD, Flux, Prometheus, Grafana or OpenTelemetry. The page presents those as options, not as experience.
4. Add proof: an approved DevOps case study and a named reviewer.
5. Done in the second audit: the "20–35%" savings and "your number in a week" were removed from `content/technologies.ts`, `content/services.ts`, `content/resources.ts` and `content/compare.ts`. The "with SLAs" promise on the cloud application page was also replaced.
6. `/services/ci-cd-implementation` is thin and uses shared text. It is the best candidate for the next rewrite.
7. Get volume and difficulty data from a keyword tool.
8. Recheck the defaults table and the cloud table every few months.

// Software Architecture Consulting service page
// (/software-development/software-architecture-consulting).
// Supporting page of the Software Development pillar.
//
// Keyword ownership (see docs/SEO-SOFTWARE-ARCHITECTURE-CONSULTING-2026-12.md):
// - this page: "software architecture consulting" (+ services, consultant,
//   architecture review / assessment, architecture design).
// - IT consulting, legacy modernization, microservices development, enterprise
//   software development and the /compare, /frameworks and /resources guides
//   own their own terms and are linked, not repeated.
//
// Claims policy: company figures from lib/company.ts; NDA, written quote and
// 24-hour reply aim from the About page commitments; IP ownership from the
// /about/security FAQ. No price (user decision, Dec 2026), timeline, SLA,
// certification, cloud-partner or SEI-training claim. Method descriptions
// follow the public sources cited in the report (SEI ATAM, C4, Nygard ADRs,
// AWS / Azure / Google Cloud Well-Architected, Fowler, OWASP, NIST SSDF,
// Google SRE). Examples are labelled illustrative; there is no case study.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  Blocks,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Cloud,
  Compass,
  Database,
  FileText,
  Gauge,
  GitBranch,
  KeyRound,
  Layers,
  Lock,
  Network,
  Plug,
  Route,
  Scale,
  Search,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { canonicalUrl } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { CLIENTS_LABEL, FOUNDED_YEAR, PROJECTS_LABEL, REPLY_TIME_HOURS } from "@/lib/company";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ContactForm } from "@/app/contact/contact-form";
import { OnThisPage, type TocItem } from "./OnThisPage";
import { Header as SectionHeader, Section, Table, h2Class, rowHead, td, th, wrap, SoftwareDevelopmentSiblings } from "./ServicePageParts";
import { A, Bullets, IconCardGrid, LinkList, pillarStyles as s, type IconCard, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const ARCHITECTURE_PATH = "/software-development/software-architecture-consulting";
const CUSTOM_SOFTWARE_PATH = "/software-development/custom-software-development";
const ENTERPRISE_SOFTWARE_PATH = "/software-development/enterprise-software-development";
const SAAS_PATH = "/software-development/saas-development";

const TITLE = "Software Architecture Consulting Services | ClickMasters";
const DESCRIPTION =
  "Software architecture consulting: reviews of existing systems, designs for new ones and decision records with trade-offs, so your choices are defensible.";
const H1 = "Software Architecture Consulting for Decisions That Are Expensive to Reverse";
const LAST_UPDATED = "2026-12-23";
const KEYWORDS = [
  "software architecture consulting",
  "software architecture consulting services",
  "software architecture consultant",
  "software architecture review",
  "software architecture assessment",
  "software architecture design",
];

const TOC: TocItem[] = [
  { id: "what-is", label: "What architecture consulting is" },
  { id: "when", label: "When you need it, and when not" },
  { id: "services", label: "Our consulting services" },
  { id: "assessment", label: "Architecture assessments" },
  { id: "new-software", label: "Design for new software" },
  { id: "patterns", label: "Patterns and trade-offs" },
  { id: "monolith", label: "Modular monolith vs microservices" },
  { id: "cloud", label: "Cloud and infrastructure" },
  { id: "data", label: "Data architecture" },
  { id: "integration", label: "APIs and integration" },
  { id: "security", label: "Security architecture" },
  { id: "reliability", label: "Scalability and reliability" },
  { id: "adr", label: "Architecture decision records" },
  { id: "modernization", label: "Technical debt and modernization" },
  { id: "build-buy", label: "Build vs buy" },
  { id: "due-diligence", label: "Technical due diligence" },
  { id: "process", label: "Consulting process" },
  { id: "cost", label: "Cost and duration" },
  { id: "scenarios", label: "Illustrative reviews" },
  { id: "prepare", label: "Choosing a consultant" },
  { id: "plan", label: "Start an assessment" },
  { id: "faq", label: "FAQ" },
  { id: "related", label: "Related services" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Software Development", path: "/software-development" },
  { name: "Software Architecture Consulting", path: ARCHITECTURE_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader {...props} toc={TOC} />;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const QUALITIES: IconCard[] = [
  {
    icon: Wrench,
    title: "Maintainability",
    body: "Clear boundaries decide whether a change touches one module or twenty, and how quickly a new engineer can work safely.",
  },
  {
    icon: Activity,
    title: "Reliability",
    body: "How the system behaves when a dependency is slow, a node fails or a deployment goes wrong: degraded, or down.",
  },
  {
    icon: Lock,
    title: "Security",
    body: "Where identity is checked, how data is separated, where secrets live and which boundaries an attacker would have to cross.",
  },
  {
    icon: Gauge,
    title: "Scalability and performance",
    body: "Which parts can grow independently, where the bottlenecks sit and what happens to response times under real load.",
  },
  {
    icon: Scale,
    title: "Operating cost",
    body: "The infrastructure, licences and people needed to run the system every month, not only what it costs to build.",
  },
  {
    icon: GitBranch,
    title: "Delivery speed",
    body: "How independently teams can build, test and release, and how much coordination each change needs.",
  },
];

const NEED_IT = [
  "You are designing a new platform with several integrations, user types or strict availability needs",
  "Growth is expected and you need to know what will break first",
  "Reliability or performance problems keep coming back and nobody can say why",
  "You are planning a cloud migration or a move between hosting models",
  "A legacy system needs a modernization plan before money is committed",
  "Several systems must be integrated and data ownership is unclear",
  "You want an independent view of a technology stack or a vendor's proposal",
  "You are evaluating software before buying it or investing in it",
];

const SKIP_IT = [
  "The application is small and straightforward, with few integrations",
  "A proven reference architecture already fits your requirements",
  "An off-the-shelf product solves the problem well enough",
  "The decision is low-risk, easy to reverse and your team can make it",
];

const DIFFERS: { option: string; focus: string; output: string }[] = [
  {
    option: "Software architecture consulting",
    focus: "System-level structure: boundaries, data, integration, runtime, security and the quality attributes they serve",
    output: "Assessed risks, options with trade-offs, decision records, a target architecture and a roadmap",
  },
  {
    option: "IT consulting",
    focus: "The wider technology estate: IT strategy, vendor and platform choices, budgets and operating model",
    output: "Technology plans and vendor decisions across the organization",
  },
  {
    option: "Code review",
    focus: "Code quality inside one codebase: correctness, style, tests and maintainability of specific changes",
    output: "Comments and fixes on the code itself",
  },
  {
    option: "Software development",
    focus: "Building and releasing working software against agreed requirements",
    output: "Running software, tests and documentation",
  },
];

type ServiceItem = { icon: typeof Layers; title: string; body: ReactNode };

const SERVICES: ServiceItem[] = [
  {
    icon: Search,
    title: "Software architecture assessment and review",
    body: "A structured look at an existing system: structure, dependencies, data, deployment, security, reliability and technical debt, with findings ranked by risk and business impact.",
  },
  {
    icon: Compass,
    title: "Architecture design for new software",
    body: "Turning functional and non-functional requirements into a system design before development starts, with the main decisions recorded and the alternatives explained.",
  },
  {
    icon: Layers,
    title: "Application architecture consulting",
    body: "Internal structure of one application: modules, layering, domain boundaries and how the code is organized to stay changeable.",
  },
  {
    icon: Cloud,
    title: "Cloud and infrastructure architecture review",
    body: "Hosting model, networking, managed services, deployment pipelines, backup and disaster recovery, observability and cost, checked against your workload.",
  },
  {
    icon: Plug,
    title: "API and integration architecture",
    body: "How systems talk to each other: synchronous or asynchronous, contracts, versioning, idempotency, failure handling and monitoring.",
  },
  {
    icon: Database,
    title: "Data architecture",
    body: "Data models, ownership, transaction boundaries, consistency, database choice, caching, replication and migration paths.",
  },
  {
    icon: ShieldCheck,
    title: "Security architecture review",
    body: "Threat modeling, identity and access, secrets, encryption and network boundaries, scoped to the data you hold and the regulations you face.",
  },
  {
    icon: Gauge,
    title: "Scalability, performance and reliability review",
    body: "Workload analysis, bottlenecks, capacity planning, availability targets and failure handling, sized to evidence rather than hoped-for traffic.",
  },
  {
    icon: Scale,
    title: "Technology selection and build vs buy",
    body: "Comparing frameworks, platforms, databases and commercial products against your requirements, team and long-term costs, including the option not to build.",
  },
  {
    icon: Route,
    title: "Modernization and technology roadmaps",
    body: "A sequenced plan for moving from the current architecture to the target one, with the risky steps first and value delivered along the way.",
  },
  {
    icon: FileText,
    title: "Architecture documentation and ADRs",
    body: "Diagrams at the right level of detail and architecture decision records that explain why the system is built the way it is.",
  },
  {
    icon: Blocks,
    title: "Implementation support",
    body: "Where agreed, our engineers build or guide the recommended changes. The recommendations stand on their own, so you can also take them to your own team or another vendor.",
  },
];

const ASSESSMENT_AREAS: { area: string; examine: string }[] = [
  { area: "System structure and boundaries", examine: "Applications, modules and services; how responsibilities are split and where boundaries leak" },
  { area: "Code organization", examine: "Layering, dependency direction, duplicated logic and how hard it is to change one feature" },
  { area: "Dependencies", examine: "Service-to-service calls, shared libraries, third-party packages and their versions and licences" },
  { area: "Data architecture and database design", examine: "Data models, ownership, schemas, indexes, transactions and shared databases" },
  { area: "API contracts and integrations", examine: "Contract design, versioning, error handling, retries and how integrations fail" },
  { area: "Deployment and infrastructure", examine: "Environments, pipelines, infrastructure as code, hosting model and network layout" },
  { area: "Security controls", examine: "Authentication, authorization, secrets, encryption, logging and exposed attack surface" },
  { area: "Reliability and observability", examine: "Failure domains, redundancy, backups, alerting, logs, metrics and traces" },
  { area: "Performance and scalability", examine: "Hot paths, slow queries, resource limits and what scales with load" },
  { area: "Technical debt and maintainability", examine: "Areas that slow every change, outdated frameworks and missing tests" },
  { area: "Development workflow", examine: "Branching, review, testing and release practices that shape how safely the system changes" },
];

const PRIORITIZATION: { factor: string; question: string }[] = [
  { factor: "Business impact", question: "What does the issue cost in lost revenue, blocked work, customer experience or reputation?" },
  { factor: "Technical risk", question: "How likely is it to cause defects, data loss or a dead end for future features?" },
  { factor: "Operational risk", question: "Could it cause an outage, a security incident or a failed recovery, and how bad would that be?" },
  { factor: "Cost", question: "What will fixing it cost, and what does leaving it cost each month?" },
  { factor: "Complexity", question: "How many teams, systems and migrations does the fix involve?" },
  { factor: "Urgency", question: "Is there a deadline: a growth event, a contract, an end-of-support date or an audit?" },
  { factor: "Cost to reverse", question: "Will the problem get much harder to fix as more is built on top of it?" },
];

const DELIVERABLES: { engagement: string; typically: string }[] = [
  {
    engagement: "Architecture review of an existing system",
    typically: "Current-state overview and diagrams, findings and risks, a prioritized risk register and recommendations",
  },
  {
    engagement: "Architecture design for a new system",
    typically: "Quality-attribute requirements, options with trade-offs, target architecture diagrams and ADRs for the main decisions",
  },
  {
    engagement: "Scalability or reliability review",
    typically: "Workload and bottleneck analysis, failure-mode findings, availability recommendations and a capacity plan",
  },
  {
    engagement: "Modernization planning",
    typically: "Current and target architecture, modernization options compared, a sequenced roadmap and implementation priorities",
  },
  {
    engagement: "Technology selection or build vs buy",
    typically: "Evaluation criteria, options compared against them, a recommendation and the ADR that records it",
  },
];

const NEW_SOFTWARE: IconCard[] = [
  { icon: ClipboardList, title: "Functional requirements", body: "What users and other systems need the software to do, and which workflows matter most." },
  { icon: Gauge, title: "Non-functional requirements", body: "Measurable targets for availability, response time, security, recoverability and maintainability, written as scenarios." },
  { icon: Scale, title: "Business constraints", body: "Budget, deadlines, regulation, existing contracts and the skills of the team that will own the system." },
  { icon: Activity, title: "Workload and growth", body: "Users, transactions and data volumes now, and growth you can support with evidence, not round numbers." },
  { icon: Plug, title: "Integrations", body: "Systems the software must read from or write to, their interfaces, limits and how reliable they are." },
  { icon: ShieldCheck, title: "Security and availability", body: "The data's sensitivity, who may access what, and how much downtime and data loss the business can accept." },
  { icon: Database, title: "Data design", body: "Core entities, ownership, consistency needs and how data will be queried, reported and retained." },
  { icon: Cloud, title: "Deployment and operations", body: "Where it runs, how it is released, monitored and backed up, and who is on call." },
];

const PATTERNS: { pattern: string; what: string; fits: string; tradeoffs: string; load: string }[] = [
  {
    pattern: "Layered (n-tier)",
    what: "Code split into presentation, business and data layers, each calling the one below.",
    fits: "Business applications built mostly from forms, rules and records.",
    tradeoffs: "A feature change often touches every layer; layers can turn into pass-through code.",
    load: "Low. One deployable, one team.",
  },
  {
    pattern: "Modular monolith",
    what: "One deployable application divided into modules with enforced boundaries and their own data.",
    fits: "Most new products, and teams that do not yet need to release parts independently.",
    tradeoffs: "Scales and deploys as one unit; boundaries erode without tooling and review.",
    load: "Low. One pipeline; modules can map to teams.",
  },
  {
    pattern: "Hexagonal (ports and adapters)",
    what: "Core logic talks to the outside world only through interfaces (ports) implemented by adapters.",
    fits: "Rich domain logic, many integrations, and code that must be tested without real infrastructure.",
    tradeoffs: "More interfaces and indirection than a simple app needs.",
    load: "None extra at runtime. It is a code structure, not a deployment model.",
  },
  {
    pattern: "Clean architecture",
    what: "Concentric layers in which dependencies point inward to business rules and use cases.",
    fits: "Long-lived systems where business rules must outlast frameworks and databases.",
    tradeoffs: "Boilerplate and mapping code that slows simple CRUD features.",
    load: "None extra at runtime; needs team discipline.",
  },
  {
    pattern: "Microservices",
    what: "Independently deployable services, each owning its data and one business capability.",
    fits: "Several teams that need to release independently, or parts with very different scaling or availability needs.",
    tradeoffs: "Distributed calls, eventual consistency and much more operational work.",
    load: "High. Per-service pipelines, tracing, platform skills and on-call.",
  },
  {
    pattern: "Service-oriented architecture (SOA)",
    what: "Shared enterprise services exposed through standard contracts, often via an integration layer.",
    fits: "Organizations integrating many existing systems that share common capabilities.",
    tradeoffs: "A central integration layer can become a bottleneck and a single team's queue.",
    load: "Medium to high, depending on the integration platform.",
  },
  {
    pattern: "Event-driven",
    what: "Components publish events to a broker, and other components react to them asynchronously.",
    fits: "Workflows with many consumers, spiky load, audit trails and loosely coupled systems.",
    tradeoffs: "Harder to trace and debug; ordering, duplicates and schema changes need explicit handling.",
    load: "Medium to high. A broker to run, plus monitoring of lag and dead letters.",
  },
  {
    pattern: "Serverless",
    what: "Functions and managed services run by the cloud provider, billed per use.",
    fits: "Event-triggered and spiky workloads, scheduled jobs and integration glue.",
    tradeoffs: "Cold starts, execution limits, provider coupling and harder local testing.",
    load: "Low for servers, but cost and observability need active attention.",
  },
  {
    pattern: "API-first",
    what: "Interfaces are designed and agreed as contracts, for example in OpenAPI, before implementation.",
    fits: "Several clients or partners, or teams working in parallel on both sides of an interface.",
    tradeoffs: "Up-front design effort and the discipline to version contracts.",
    load: "Low to medium. Contract tests and versioning policy.",
  },
];

const MONOLITH_VS_MICRO: { factor: string; modular: string; micro: string }[] = [
  { factor: "Deployment complexity", modular: "One build and one release pipeline", micro: "A pipeline per service, plus coordinated releases when contracts change" },
  { factor: "Service boundaries", modular: "Module boundaries in code, enforced by tooling and review; cheap to move", micro: "Network boundaries; expensive to move once data and contracts depend on them" },
  { factor: "Data ownership", modular: "One database, with schemas or tables owned per module", micro: "A database per service; no shared tables" },
  { factor: "Communication", modular: "In-process calls: fast and type-checked", micro: "Network calls or messages: latency, serialization and versioning" },
  { factor: "Testing", modular: "Most tests run in one process; end-to-end tests are simpler", micro: "Contract tests between services and harder end-to-end environments" },
  { factor: "Observability", modular: "One log stream and stack traces", micro: "Distributed tracing and correlation IDs needed to follow one request" },
  { factor: "Infrastructure", modular: "A few instances behind a load balancer", micro: "Service discovery, gateways, often containers or Kubernetes" },
  { factor: "Team autonomy", modular: "Teams share a release train", micro: "Teams release independently once boundaries are stable" },
  { factor: "Scaling", modular: "Scale the whole application horizontally", micro: "Scale each service to its own load" },
  { factor: "Operational overhead", modular: "Low", micro: "High: monitoring, on-call and upgrades for every service" },
  { factor: "Development speed", modular: "Usually faster early on, while the domain is still being learned", micro: "Can be faster later for many teams, slower for one small team" },
  { factor: "Failure handling", modular: "A crash affects the whole process; fewer partial failures", micro: "Failures can be isolated, but only with timeouts, retries and circuit breakers" },
];

const SPLIT_WHEN = [
  "Teams are blocked by each other's releases, not just by slow builds",
  "One part needs very different scaling, availability or security from the rest",
  "Module boundaries have been stable for a while, so you know where to cut",
  "You can run the extra operations: pipelines, tracing, on-call and platform work",
];

const DECOMPOSE = [
  "Make the boundaries explicit inside the monolith first and remove shared tables",
  "Extract the part with the clearest business case, one service at a time",
  "Route traffic gradually, following the strangler fig approach",
  "Measure, then decide whether the next extraction is worth it",
];

const CLOUD: { decision: string; options: string; decides: ReactNode }[] = [
  {
    decision: "Hosting model",
    options: "Virtual machines, platform services, managed containers, Kubernetes, serverless functions",
    decides: "Workload shape, the team's operating skills, portability needs and cost at your real volume",
  },
  {
    decision: "Containers and Kubernetes",
    options: "Docker images on a managed container service, or on a Kubernetes cluster",
    decides: (
      <>
        Kubernetes manages containerized workloads, but it is not a full platform: it does not build your
        code or provide databases. It pays off with many services and a team able to run it; otherwise a
        managed container service is often simpler. See <A href="/compare/kubernetes-vs-serverless/">Kubernetes vs serverless</A>.
      </>
    ),
  },
  {
    decision: "Databases and storage",
    options: "Managed or self-hosted databases; object, block and file storage",
    decides: "Data model, consistency, recovery targets and how much database administration you want to own",
  },
  {
    decision: "Networking and delivery",
    options: "Private networks and subnets, load balancers, API gateways, a CDN for static and cacheable content",
    decides: "Where users are, what must be private, and which traffic can be served from the edge",
  },
  {
    decision: "Pipelines and infrastructure as code",
    options: "CI/CD pipelines; Terraform, OpenTofu, CloudFormation, Bicep or Pulumi",
    decides: "Repeatable, reviewed environments and how often you release",
  },
  {
    decision: "Backup and disaster recovery",
    options: "Backups, cross-zone or cross-region replicas, standby environments",
    decides: (
      <>
        Recovery time and recovery point objectives set by the business, and tested restores. See{" "}
        <A href="/resources/cloud-devops/disaster-recovery-rto-rpo/">RTO and RPO</A>.
      </>
    ),
  },
  {
    decision: "Monitoring and observability",
    options: "Logs, metrics and traces, often collected with OpenTelemetry; alerting on user-facing symptoms",
    decides: (
      <>
        What you need to know during an incident. See the{" "}
        <A href="/resources/cloud-devops/monitoring-observability-stack/">observability stack guide</A>.
      </>
    ),
  },
];

const DB_COMPARE: { factor: string; relational: string; nosql: string }[] = [
  { factor: "Data model", relational: "Tables with relations and constraints", nosql: "Documents, key-value pairs, wide columns or graphs, depending on the database" },
  { factor: "Transactions", relational: "Multi-row ACID transactions are standard", nosql: "Varies: often single-item or limited transactions, sometimes full ACID" },
  { factor: "Schema change", relational: "Explicit migrations", nosql: "Flexible schema, but the application must handle old and new shapes" },
  { factor: "Querying", relational: "Ad hoc queries, joins and reporting", nosql: "Fast for the access patterns the data was designed around; weaker for ad hoc queries" },
  { factor: "Scaling", relational: "Vertical scaling and read replicas; sharding is harder", nosql: "Many are built to partition data horizontally" },
  { factor: "Fits", relational: "Most business data, money, orders and anything needing integrity", nosql: "Very large or high-write workloads, flexible records, caches and graphs" },
];

const DATA_TOPICS: IconCard[] = [
  { icon: Database, title: "Modeling and ownership", body: "Each piece of data has one owner that writes it; others read through an API, an event or a replica." },
  { icon: Lock, title: "Transaction boundaries", body: "What must change together, atomically, and where eventual consistency is acceptable to the business." },
  { icon: Gauge, title: "Indexing and access patterns", body: "Indexes follow the real queries. We look at slow-query logs and query plans before suggesting new hardware." },
  { icon: Network, title: "Replication and caching", body: "Read replicas and caches take load off the primary, at the cost of stale reads and cache invalidation work." },
  { icon: Route, title: "Migration", body: (
    <>
      Schema and database changes planned so the system stays online. See{" "}
      <A href="/resources/software-engineering/zero-downtime-database-migrations/">zero-downtime migrations</A>.
    </>
  ) },
  { icon: ShieldCheck, title: "Backup and recovery", body: "Backups are only proven by restores. Recovery is tested against the agreed time and data-loss targets." },
];

const INTEGRATION: { style: string; how: string; fits: string; watch: string }[] = [
  { style: "REST", how: "Resource-oriented HTTP requests and responses", fits: "Public and partner APIs, CRUD operations, wide client support", watch: "Over- and under-fetching; versioning policy" },
  { style: "GraphQL", how: "Clients ask for exactly the fields they need from one endpoint", fits: "Several front ends with different data needs", watch: "Query cost limits, caching and authorization per field" },
  { style: "Webhooks", how: "One system calls another when something happens", fits: "Notifying partners and SaaS integrations", watch: "Signing, retries, duplicates and replay" },
  { style: "Message queues", how: "Work is placed on a queue and processed by consumers", fits: "Background jobs, load levelling and slow downstream systems", watch: "Dead-letter handling, idempotent consumers, queue depth alerts" },
  { style: "Event streaming", how: "Streams of events, ordered within a partition or key, that many consumers can read and replay", fits: "Many consumers, audit history and data pipelines", watch: "Schema evolution, ordering and retention" },
];

const INTEGRATION_TOPICS: IconCard[] = [
  { icon: GitBranch, title: "Versioning", body: (
    <>
      Contracts change without breaking clients: additive changes, deprecation windows and{" "}
      <A href="/resources/software-engineering/api-versioning-strategies/">a versioning strategy</A>.
    </>
  ) },
  { icon: KeyRound, title: "Authentication and authorization", body: "OAuth 2.0 and OpenID Connect for users and partners, scoped tokens or workload identity between services." },
  { icon: Gauge, title: "Rate limiting", body: (
    <>
      Protects shared resources and fair use. See{" "}
      <A href="/resources/software-engineering/rate-limiting-throttling/">rate limiting and throttling</A>.
    </>
  ) },
  { icon: Route, title: "Idempotency", body: (
    <>
      Retried requests must not charge twice or create duplicates. See{" "}
      <A href="/resources/software-engineering/idempotency-in-apis/">idempotency in APIs</A>.
    </>
  ) },
  { icon: Activity, title: "Errors, timeouts and retries", body: "Every call has a timeout, a clear error model and a retry policy that will not overload a struggling dependency." },
  { icon: Plug, title: "Third-party integrations", body: "Vendor limits, sandbox quality and outages are designed for, with monitoring on each integration." },
];

const SECURITY: IconCard[] = [
  { icon: ShieldCheck, title: "Threat modeling", body: "Four questions from the Threat Modeling Manifesto: what are we working on, what can go wrong, what are we going to do about it, and did we do a good enough job?" },
  { icon: KeyRound, title: "Identity, authentication and authorization", body: "One identity provider, strong authentication, and role-based or attribute-based access control that follows least privilege." },
  { icon: Lock, title: "Encryption and secure communication", body: "TLS in transit, encryption at rest, and keys held in a managed key service with rotation." },
  { icon: KeyRound, title: "Secrets management", body: (
    <>
      No secrets in code or images; a secrets manager with access logged. See{" "}
      <A href="/resources/cloud-devops/managing-secrets/">managing secrets</A>.
    </>
  ) },
  { icon: Network, title: "Network boundaries", body: "Private networks for data stores, controlled entry points, and service-to-service access limited to what is needed." },
  { icon: FileText, title: "Audit logging", body: "Who did what and when, for sensitive actions, stored where it cannot be quietly changed." },
  { icon: Blocks, title: "Dependency risk", body: "Known-vulnerability scanning, licence checks and a software bill of materials for what you ship." },
  { icon: ClipboardList, title: "Secure development lifecycle", body: "Practices grouped as in NIST SP 800-218 (SSDF): prepare the organization, protect the software, produce well-secured software, respond to vulnerabilities." },
];

const RELIABILITY_TERMS: { term: string; meaning: string }[] = [
  { term: "Availability", meaning: "The share of time, or of requests, in which the system does its job for users." },
  { term: "Reliability", meaning: "Whether the system keeps doing its job correctly over time, including the right results, not only being up." },
  { term: "Resilience", meaning: "How the system absorbs and recovers from failures: degrading gracefully instead of failing completely." },
  { term: "SLI", meaning: "A service level indicator: a measured value, such as the share of requests served successfully in under 300 ms." },
  { term: "SLO", meaning: "A service level objective: the target for an SLI, set by what users need, not 100%." },
  { term: "SLA", meaning: "A service level agreement: a contract with consequences if objectives are missed. Not every system needs one." },
  { term: "Error budget", meaning: "The unreliability an SLO allows, used to balance releasing new features against stability work." },
];

const RESILIENCE: IconCard[] = [
  { icon: Layers, title: "Failure domains and redundancy", body: "Knowing what fails together (a process, a zone, a region, a vendor) and adding redundancy only where the objective needs it." },
  { icon: Activity, title: "Timeouts and retries", body: "Timeouts on every remote call; retries with exponential backoff and jitter, only for operations that are safe to repeat." },
  { icon: ShieldCheck, title: "Circuit breakers", body: "Stop calling a dependency that is failing (closed, open, half-open states). Not needed for every call, and not a substitute for proper error handling." },
  { icon: Gauge, title: "Graceful degradation", body: "Keep the core journey working when a non-essential part fails: cached data, a reduced feature or a clear message." },
  { icon: ClipboardList, title: "Queues and background jobs", body: (
    <>
      Move slow work off the request path so spikes are absorbed. See{" "}
      <A href="/resources/software-engineering/background-jobs-queues/">background jobs and queues</A>.
    </>
  ) },
  { icon: Route, title: "Disaster recovery and incidents", body: "Restore procedures that have been tested, runbooks, and alerting tied to user-facing symptoms." },
];

const SCALING: IconCard[] = [
  { icon: Search, title: "Workload analysis", body: "Real traffic, data growth and peak patterns, from logs and metrics, before any redesign." },
  { icon: Gauge, title: "Bottlenecks", body: "Profiling finds the constraint. It is often one query, one lock or one synchronous call, not the architecture as a whole." },
  { icon: Layers, title: "Vertical vs horizontal scaling", body: "A bigger machine is simpler; more machines need stateless services, shared sessions and a load balancer." },
  { icon: Database, title: "Caching and database performance", body: "Indexes, query fixes and read replicas first; caches where stale data is acceptable." },
  { icon: Network, title: "Concurrency", body: "Connection pools, locks and contention points that set the real ceiling under load." },
  { icon: Activity, title: "Capacity planning", body: (
    <>
      Headroom based on measured load and forecast growth. See{" "}
      <A href="/resources/architecture/capacity-planning/">capacity planning</A>.
    </>
  ) },
];

const ADR_PARTS: { part: string; contains: string }[] = [
  { part: "Title and number", contains: "A short name for the decision, numbered so it can be referenced" },
  { part: "Status", contains: "Proposed, accepted, deprecated, or superseded by a later ADR" },
  { part: "Context", contains: "The problem, the forces at play and the constraints at the time" },
  { part: "Options considered", contains: "The realistic alternatives and why each was or was not chosen" },
  { part: "Decision", contains: "What was decided, stated plainly" },
  { part: "Consequences", contains: "What becomes easier, what becomes harder, and what must now be watched" },
];

const DEBT_SYMPTOMS = [
  "Tight coupling: small changes ripple across many modules",
  "Unclear module boundaries and duplicated business logic",
  "Outdated frameworks and dependencies near end of support",
  "Database bottlenecks and a shared database every service depends on",
  "Unstable integrations that fail silently",
  "Poor observability: incidents are diagnosed by guesswork",
  "Deployment limitations: releases are rare, manual or risky",
  "Security weaknesses built into the structure",
  "Code that is difficult to test, so changes are slow and nervous",
];

const MODERNIZATION: { option: string; what: string; when: string; risk: string }[] = [
  { option: "Refactor", what: "Improve the internal structure without changing behaviour", when: "The design is sound but the code has decayed", risk: "Low cost per step; needs tests to be safe" },
  { option: "Rehost", what: "Move the application to new infrastructure with minimal change", when: "A data centre exit or hardware end-of-life with a deadline", risk: "Fast, but carries existing problems into the new environment" },
  { option: "Replatform", what: "Move with targeted changes, such as a managed database or containers", when: "Specific platform gains are worth a moderate change", risk: "Moderate; scope can grow if boundaries are unclear" },
  { option: "Reengineer (re-architect)", what: "Redesign significant parts of the structure", when: "The structure itself blocks the business", risk: "High cost; best done in stages with measurable checkpoints" },
  { option: "Incremental modernization", what: "Replace the system piece by piece while it keeps running", when: "The system is business-critical and cannot stop", risk: "Lower risk per step; needs routing, data sync and patience" },
  { option: "Full replacement", what: "Rebuild or buy a new system and switch over", when: "The old system cannot be changed safely, or a product now fits", risk: "Highest risk: feature parity, data migration and cutover" },
];

const BUILD_BUY: { factor: string; buy: string; build: string }[] = [
  { factor: "Fit to the workflow", buy: "Your process matches how the product works", build: "The workflow is specific to you and changing it would cost more" },
  { factor: "Differentiation", buy: "The capability is standard (payroll, email, CRM basics)", build: "It is part of how you compete" },
  { factor: "Integration", buy: "The product has the APIs and connectors you need", build: "Integration needs are deep and specific to your systems" },
  { factor: "Licensing and operating cost", buy: "Subscription cost stays reasonable as you grow", build: "Per-seat or usage fees overtake the cost of owning software" },
  { factor: "Customization limits", buy: "Configuration covers your needs", build: "Workarounds are piling up around the product" },
  { factor: "Vendor lock-in and data ownership", buy: "Data export and contract terms are acceptable", build: "You need full control of data, roadmap and hosting" },
  { factor: "Maintenance and security", buy: "You want the vendor to carry updates and patching", build: "You can fund ongoing maintenance and security work" },
  { factor: "Time to value", buy: "You need it working soon", build: "The long-term benefit justifies a longer start" },
];

const DUE_DILIGENCE = [
  "Architecture and scalability: will it support the planned growth, and at what cost?",
  "Maintainability and code health: how hard is it to change, and where is the debt?",
  "Security: known vulnerabilities, access control, secrets and data handling",
  "Infrastructure and running costs: what it really costs to operate each month",
  "Dependency licences: open-source and third-party licences that affect use or sale",
  "Team and documentation dependency: how much knowledge lives only in a few heads",
  "Data: quality, ownership, and the effort to migrate or integrate it",
];

type Stage = { title: string; what: string; inputs: string; evaluates: string; receive: string[]; recorded: string };

const PROCESS: Stage[] = [
  {
    title: "Discovery and business context",
    what: "We learn the business goal behind the request and who depends on the system.",
    inputs: "Goals, users, deadlines, known pain points and the decision you need to make.",
    evaluates: "Whether architecture consulting is the right tool, or a simpler path fits better.",
    receive: ["A written summary of goals and scope", "Questions and the access we will need"],
    recorded: "Agreed scope and out-of-scope items in the engagement summary.",
  },
  {
    title: "Requirements and constraints",
    what: "We turn goals into measurable quality-attribute scenarios and list the constraints.",
    inputs: "Stakeholder interviews, existing requirements, budgets, regulations and team skills.",
    evaluates: "Which qualities matter most and where they conflict.",
    receive: ["Prioritized quality-attribute scenarios", "A constraints list"],
    recorded: "Scenarios form the yardstick for every later recommendation.",
  },
  {
    title: "Current-state assessment",
    what: "For existing systems, we map what is actually there, not what the old diagrams say.",
    inputs: "Read access to repositories, infrastructure as code, cloud accounts, monitoring and incident history.",
    evaluates: "Structure, dependencies, data flows and deployment.",
    receive: ["Current-state diagrams at context and container level"],
    recorded: "Diagrams and notes kept with the assessment.",
  },
  {
    title: "Technical and architecture review",
    what: "We examine each assessment area against the scenarios from stage 2.",
    inputs: "Walkthroughs with your engineers, code, metrics, logs and documentation.",
    evaluates: "Security, reliability, performance, scalability, data and maintainability.",
    receive: ["Findings with evidence for each"],
    recorded: "Each finding linked to the scenario it affects.",
  },
  {
    title: "Risk and bottleneck identification",
    what: "Findings are ranked by business impact, risk, cost, complexity and urgency.",
    inputs: "Your view of business impact and deadlines.",
    evaluates: "Which risks threaten the goals and which can wait.",
    receive: ["A prioritized technical risk register"],
    recorded: "Risks, sensitivity points and trade-off points listed separately.",
  },
  {
    title: "Options and trade-off analysis",
    what: "For each major problem, we set out the realistic options, including doing nothing.",
    inputs: "Team capacity, budget and appetite for change.",
    evaluates: "Cost, risk, effort and effect of each option on the quality attributes.",
    receive: ["Options compared side by side"],
    recorded: "Draft ADRs with status proposed.",
  },
  {
    title: "Recommended target architecture",
    what: "We describe the architecture the options lead to, at the level of detail you need.",
    inputs: "Your decisions on the options.",
    evaluates: "Whether the target meets the scenarios and constraints together.",
    receive: ["Target-state diagrams", "Technology recommendations where in scope"],
    recorded: "ADRs moved to accepted once you agree.",
  },
  {
    title: "Documentation and decision records",
    what: "Decisions and diagrams are finalized in a form your team can maintain.",
    inputs: "Your preferred tools and repository.",
    evaluates: "Whether a new engineer could understand the why from the documents alone.",
    receive: ["Architecture decision records", "Diagrams kept as editable sources"],
    recorded: "Stored in your repository or documentation system.",
  },
  {
    title: "Prioritized roadmap",
    what: "Changes are sequenced so the riskiest problems are tackled first and value arrives early.",
    inputs: "Release plans, budget cycles and team availability.",
    evaluates: "Dependencies between changes and points to re-check the plan.",
    receive: ["A sequenced roadmap with implementation priorities"],
    recorded: "Roadmap items linked to risks and ADRs.",
  },
  {
    title: "Review and implementation support",
    what: "Where agreed, we review progress, update decisions or help build the changes.",
    inputs: "Your team's progress and any new constraints.",
    evaluates: "Whether results match expectations and decisions still hold.",
    receive: ["Review notes, updated ADRs, or implementation work under a separate scope"],
    recorded: "Superseded decisions marked, so the history stays clear.",
  },
];

const COST_DRIVERS: { factor: string; effect: string }[] = [
  { factor: "System complexity", effect: "More components, user types and business rules mean more to examine and explain." },
  { factor: "Number of applications", effect: "Each application in scope adds its own review and its boundaries with the others." },
  { factor: "Number of integrations", effect: "Each integration has contracts, failure modes and owners to understand." },
  { factor: "Architecture maturity", effect: "Up-to-date diagrams, ADRs and tests shorten the current-state work." },
  { factor: "Cloud infrastructure", effect: "Several accounts, regions or providers widen the infrastructure review." },
  { factor: "Security requirements", effect: "Sensitive data or regulation adds threat modeling and control review." },
  { factor: "Documentation quality", effect: "Missing documentation must be rebuilt from code and interviews." },
  { factor: "Access to code and systems", effect: "Read access to repositories, cloud accounts and monitoring makes the review faster and better evidenced." },
  { factor: "Stakeholder interviews", effect: "More teams and decision-makers mean more interviews and alignment." },
  { factor: "Required deliverables", effect: "A short findings report takes less time than full target architecture, ADRs and a roadmap." },
  { factor: "Depth of assessment", effect: "A focused review of one risk is narrower than a full system assessment." },
  { factor: "Implementation support", effect: "Ongoing review or build work is scoped separately from the assessment." },
];

const SCENARIOS: { title: string; situation: string; review: string; outputs: string[] }[] = [
  {
    title: "Scale readiness before a growth event",
    situation: "A SaaS product expects a large customer onboarding and the team is unsure what will break first.",
    review: "Load profile, slow queries, tenant isolation, background jobs, autoscaling limits and on-call readiness.",
    outputs: ["Ranked bottlenecks with evidence", "A capacity plan for the expected load", "Fixes to make before the event, and ones that can wait"],
  },
  {
    title: "Split the monolith, or not?",
    situation: "Releases have slowed and a vendor has proposed rewriting the product as microservices.",
    review: "Where release delays really come from, module coupling, shared data, team structure and operating skills.",
    outputs: ["An ADR comparing a modular monolith, selective extraction and full microservices", "Boundary fixes inside the monolith", "Criteria for extracting the first service"],
  },
  {
    title: "Architecture for a new multi-system platform",
    situation: "A business is commissioning a platform that must integrate an ERP, a payment provider and a mobile app.",
    review: "Quality-attribute scenarios, integration styles per system, data ownership, security and hosting model.",
    outputs: ["Target architecture diagrams", "ADRs for the main choices", "An integration design with failure handling"],
  },
  {
    title: "Review before buying a software product",
    situation: "A company is considering buying a vendor-built product and wants a technical view before negotiating.",
    review: "Architecture, code health, security, hosting costs, dependency licences and knowledge concentration.",
    outputs: ["A technical risk register", "Questions to put to the vendor", "An estimate of the work needed after purchase, scoped separately"],
  },
];

const PREPARE = [
  "The decision you need to make, or the problem you need explained",
  "Any deadline: a launch, a growth event, a contract or an end-of-support date",
  "Existing diagrams, documentation or ADRs, however out of date",
  "Who can give us read access to repositories, cloud accounts and monitoring",
  "Recent incidents, performance complaints or audit findings",
  "Current SLOs or uptime expectations, if any",
];

const VENDOR_QUESTIONS: { q: string; ours: ReactNode }[] = [
  { q: "Will you tell us if we do not need you?", ours: "Yes. If a simpler option, an existing product or your own team can handle the decision, we say so as soon as it is clear." },
  { q: "Do you have a preferred architecture?", ours: "No. Recommendations follow your requirements, workload and team. A modular monolith is often the right starting point; microservices are a choice with costs." },
  { q: "What exactly will we receive?", ours: "The deliverables listed in the written quote for your engagement type, such as findings and a risk register, target diagrams, ADRs or a roadmap." },
  { q: "Are the recommendations tied to you building them?", ours: "No. They are written so your own team or another vendor can carry them out. Implementation by us is optional and scoped separately." },
  { q: "How do you work with our engineers?", ours: (
    <>
      Through walkthroughs and reviews with the people who know the system. Their knowledge is the best evidence we have. If you need
      more capacity afterwards, see <A href="/services/dedicated-development-teams/">dedicated development teams</A>.
    </>
  ) },
  { q: "Who owns the documents and code?", ours: (
    <>
      You do. Code and IP are assigned to you on payment. See{" "}
      <A href="/resources/hiring-developers/ip-protection-outsourced-teams/">IP protection with outsourced teams</A>.
    </>
  ) },
];

const FAQS = [
  {
    question: "What does a software architecture consultant do?",
    answer:
      "A software architecture consultant helps you make and document the decisions that shape a system: how it is divided, where data lives, how parts communicate, how it is deployed and how it handles failure and growth. For an existing system that means reviewing what is there and ranking the risks. For a new system it means turning requirements into a design and explaining the trade-offs of each option.",
  },
  {
    question: "How is software architecture consulting different from IT consulting?",
    answer:
      "IT consulting covers the wider technology estate: strategy, vendors, budgets and the operating model. Software architecture consulting works at the level of a system or a group of systems: boundaries, data, integrations, runtime, security and reliability. If your question is about the whole IT portfolio, see [IT consulting](/services/it-consulting/).",
  },
  {
    question: "Should we move to microservices?",
    answer:
      "Not by default. Microservices help when several teams need to release independently or when parts of the system have very different scaling needs, but they add distributed calls, eventual consistency and operational work. Many systems are better served by a well-structured modular monolith. See [monolith vs microservices](/compare/monolith-vs-microservices/) and the comparison on this page.",
  },
  {
    question: "What do we receive from an architecture review?",
    answer:
      "It depends on the agreed scope. A review of an existing system usually produces current-state diagrams, findings with evidence, a prioritized risk register and recommendations. Design work adds target architecture diagrams and architecture decision records. The written quote lists the deliverables for your engagement.",
  },
  {
    question: "What access do you need for an assessment?",
    answer:
      "Read access to source repositories, infrastructure as code, cloud accounts and monitoring makes the review faster and better evidenced, along with time with the engineers who know the system. If access is limited, we can work from walkthroughs and documents, and the findings state what could not be checked.",
  },
  {
    question: "Can you implement the recommendations?",
    answer:
      "Yes, where agreed, through our [custom software development](/software-development/custom-software-development) and related services. Implementation is scoped separately, and the recommendations are written so your own team or another vendor can carry them out instead.",
  },
  {
    question: "How much does software architecture consulting cost, and how long does it take?",
    answer:
      "Both depend on scope: the number of systems and integrations, the depth of assessment, the documentation that exists and the deliverables you need. [Contact us](/contact) and you receive a free written quote that sets out what is included, the milestones and the expected timeline.",
  },
  {
    question: "Do you provide technical due diligence?",
    answer:
      "We can review a system's architecture, code health, security and running costs as a scoped assessment, for example before buying a product. Formal investment or acquisition due diligence also involves legal, financial and commercial work that we do not provide, so tell us if your review supports a transaction and we will confirm what we can cover. See our [technical due diligence guide](/resources/application-development/technical-due-diligence/).",
  },
  {
    question: "Will you sign an NDA, and who owns the work?",
    answer:
      "Yes. We are happy to sign a non-disclosure agreement before you share code or detailed information. Code and intellectual property are assigned to you on payment under the contract.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "IT consulting", href: "/services/it-consulting/" },
  { label: "Legacy software modernization", href: "/services/legacy-software-modernization/" },
  { label: "Custom software development", href: CUSTOM_SOFTWARE_PATH },
  { label: "Enterprise software development", href: ENTERPRISE_SOFTWARE_PATH },
  { label: "Cloud-native development", href: "/services/cloud-native-development/" },
  { label: "Cloud migration", href: "/ai-data-cloud-development/cloud-migration" },
  { label: "API development and integration", href: "/web-development/api-development" },
  { label: "Cybersecurity services", href: "/services/cybersecurity-services/" },
  { label: "DevOps services", href: "/ai-data-cloud-development/devops-services" },
  { label: "Software maintenance and support", href: "/software-development/software-maintenance-support" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Architecture guides", href: "/resources/architecture/" },
  { label: "Architecture decision records", href: "/resources/architecture/architecture-decision-records/" },
  { label: "Modular monoliths", href: "/resources/architecture/modular-monoliths/" },
  { label: "How to modernize legacy systems", href: "/blogs/how-to-modernize-legacy-systems" },
  { label: "Multi-tenant SaaS architecture, step by step", href: "/blogs/how-to-build-multi-tenant-saas-application" },
  { label: "Evolutionary architecture", href: "/resources/architecture/evolutionary-architecture/" },
  { label: "SLOs and error budgets", href: "/resources/cloud-devops/sre-error-budgets-slos/" },
  { label: "The true cost of technical debt", href: "/resources/software-cost-guides/true-cost-of-technical-debt/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const softwareArchitectureConsultingMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: KEYWORDS,
  alternates: { canonical: canonicalUrl(ARCHITECTURE_PATH) },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: canonicalUrl(ARCHITECTURE_PATH),
    siteName: "ClickMasters",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(ARCHITECTURE_PATH);
  const offers = SERVICES.map((x) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: x.title },
  }));
  // No FAQPage (FAQ rich results are limited to government and health sites),
  // no price (none is published) and no rating markup.
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      websiteJsonLd(),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: TITLE,
        headline: H1,
        description: DESCRIPTION,
        inLanguage: "en-US",
        dateModified: LAST_UPDATED,
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORGANIZATION_ID },
        about: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "Software Architecture Consulting",
        alternateName: ["Software architecture consulting services", "Software architecture review"],
        serviceType: "Software architecture consulting",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "Software Development Services", url: canonicalUrl("/software-development") },
          { "@type": "Service", name: "IT Consulting", url: canonicalUrl("/services/it-consulting/") },
        ],
        hasOfferCatalog: { "@type": "OfferCatalog", name: "Software architecture consulting services", itemListElement: offers },
      },
      { ...breadcrumbJsonLd(CRUMBS), "@id": `${url}#breadcrumb` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2 text-sm text-white/65">
      {items.map((o) => (
        <li key={o} className="flex gap-2.5">
          <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300/80" />
          {o}
        </li>
      ))}
    </ul>
  );
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={`${s.cardBase} p-7`}>
      <h3 className="text-lg font-medium tracking-tight">{title}</h3>
      {children}
    </div>
  );
}

export function SoftwareArchitectureConsultingPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#050505] text-white">
      <JsonLd />

      {/* Hero */}
      <section aria-labelledby="hero-heading" className="relative overflow-hidden pb-20 pt-32 md:pb-24 md:pt-36">
        <div aria-hidden="true" className="grid-pattern absolute inset-0 opacity-60" />
        <div aria-hidden="true" className="floating-orb -left-32 top-10 h-[420px] w-[420px] bg-sky-500/15" />
        <div className={`${wrap} relative`}>
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/60">
              {CRUMBS.map((crumb, i) => (
                <li key={crumb.path} className="flex items-center gap-1.5">
                  {i === CRUMBS.length - 1 ? (
                    <span aria-current="page" className="text-white/75">
                      {crumb.name}
                    </span>
                  ) : (
                    <>
                      <HoverPrefetchLink href={crumb.path} className="transition-colors hover:text-white">
                        {crumb.name}
                      </HoverPrefetchLink>
                      <ChevronRight aria-hidden="true" className="h-3 w-3 text-white/25" />
                    </>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className={s.eyebrow}>Software architecture consulting services</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">
                {H1}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/65">
                Software architecture consulting from ClickMasters gives US businesses an independent view
                of the decisions that shape a system: how it is divided, where data lives, how parts
                communicate and how it copes with failure and growth. We review existing systems, design new
                ones and record each decision with its options and trade-offs. A software architecture
                review ends in findings ranked by risk, not a list of opinions. When a simpler path fits
                better, we say so.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#plan" className={s.ctaPrimary}>
                  Discuss Your Software Architecture
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#when" className={s.ctaSecondary}>
                  When you need a review
                </a>
              </div>
              <dl className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
                <div className="px-3 py-4 sm:px-5">
                  <dt className="text-xs text-white/60">Building software since</dt>
                  <dd className="mt-1 text-2xl font-medium">{FOUNDED_YEAR}</dd>
                </div>
                <div className="px-3 py-4 sm:px-5">
                  <dt className="text-xs text-white/60">Projects delivered</dt>
                  <dd className="mt-1 text-2xl font-medium">{PROJECTS_LABEL}</dd>
                </div>
                <div className="px-3 py-4 sm:px-5">
                  <dt className="text-xs text-white/60">Clients served</dt>
                  <dd className="mt-1 text-2xl font-medium">{CLIENTS_LABEL}</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs text-white/55">
                Last updated <time dateTime={LAST_UPDATED}>December 23, 2026</time>
              </p>
            </div>

            <HeroFormCard
              formId="architecture_assessment_hero"
              title="Tell us about your system"
              messageLabel="What system or decision do you need reviewed?"
              messagePlaceholder="What the system does, the decision you face, and any deadline..."
            />
          </div>

          <aside aria-labelledby="next-steps-heading" className={`${s.cardBase} mt-12 p-7 md:p-8`}>
            <h2 id="next-steps-heading" className="text-lg font-medium tracking-tight">
              What happens when you get in touch
            </h2>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                ["A reply from our team", `We aim to reply within ${REPLY_TIME_HOURS} hours, with questions about the system and the decision you face.`],
                ["A conversation about scope", "What needs reviewing or designing, what access is possible, and whether you need an engagement at all."],
                ["A written quote", "Once the scope is clear: the deliverables, the milestones and the expected timeline."],
              ].map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-xs text-cyan-200">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-medium text-white/90">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/55">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/10 pt-6 text-sm text-white/70">
              {["NDA before you share code", "Free written quote with deliverables and milestones", "Code and IP assigned to you on payment"].map((p) => (
                <li key={p} className="flex items-center gap-2.5">
                  <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-300" />
                  {p}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Body */}
      <div className={`${wrap} xl:grid xl:grid-cols-[minmax(0,1fr)_15rem] xl:gap-12`}>
        <aside className="hidden pt-20 xl:order-2 xl:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 [scrollbar-width:thin]">
            <OnThisPage items={TOC} cta={{ label: "Plan an assessment", href: "#plan" }} />
          </div>
        </aside>
        <div className="min-w-0 xl:order-1">
          <details className="mb-2 rounded-2xl border border-white/10 bg-white/[0.02] xl:hidden">
            <summary className="cursor-pointer list-none px-5 py-4 text-sm font-medium text-white/80 [&::-webkit-details-marker]:hidden">
              On this page <span aria-hidden="true" className="text-white/60">▾</span>
            </summary>
            <ol className="grid gap-1 px-5 pb-5 text-sm sm:grid-cols-2">
              {TOC.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="block py-1.5 text-white/65 transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </details>

          {/* What it is */}
          <Section id="what-is">
            <Header
              id="what-is-heading"
              copy={{
                kicker: "Definition",
                title: "What software architecture consulting is",
                lead: (
                  <>
                    Software architecture is the set of significant decisions about a system&rsquo;s structure:
                    its parts, how they relate, and the principles that guide how it changes. Many of those
                    decisions are expensive to reverse once code, data and teams depend on them. Software
                    architecture consulting is outside help to make, review and document those decisions
                    deliberately. It is one part of our <A href="/software-development">software development services</A>.
                  </>
                ),
              }}
            />
            <h3 className="mt-12 text-lg font-medium tracking-tight">What architecture decides</h3>
            <IconCardGrid items={QUALITIES} />
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <Card title="Not just picking a framework">
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Choosing React, PostgreSQL or a cloud provider is technology selection. Architecture is
                  the structure those choices sit in: boundaries, data ownership, communication, failure
                  handling and deployment. A good framework in a poor structure still produces a system
                  that is hard to change.
                </p>
              </Card>
              <Card title="Consulting vs implementation">
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Consulting produces understanding and decisions: findings, options, trade-offs and a
                  plan. Implementation produces running software. You can buy one without the other; we
                  offer both, and keep them separately scoped so the advice is not shaped by the build.
                </p>
              </Card>
            </div>
          </Section>

          {/* When */}
          <Section id="when">
            <Header
              id="when-heading"
              copy={{
                kicker: "Honest routing",
                title: "When you need an architecture consultant, and when you do not",
                lead: "A separate consulting engagement is worth it when a decision is costly to reverse or the cause of a problem is unclear. Otherwise it is overhead, and we will tell you.",
              }}
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <Card title="Architecture consulting helps when">
                <Bullets items={NEED_IT} className="mt-4 text-sm text-white/60" />
              </Card>
              <Card title="You may not need a separate engagement when">
                <Bullets items={SKIP_IT} className="mt-4 text-sm text-white/60" />
                <p className="mt-5 text-sm leading-relaxed text-white/55">
                  Not sure whether to build at all? Start with the <A href="/frameworks/build-vs-buy/">build vs buy framework</A>.
                </p>
              </Card>
            </div>
            <h3 className="mt-14 text-lg font-medium tracking-tight">How architecture consulting differs from related services</h3>
            <Table caption="Software architecture consulting compared with IT consulting, code review and software development" minWidth="min-w-[720px]" head={["Service", "Focus", "Typical output"]}>
              {DIFFERS.map((r) => (
                <tr key={r.option}>
                  <th scope="row" className={rowHead}>{r.option}</th>
                  <td className={td}>{r.focus}</td>
                  <td className={td}>{r.output}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              For portfolio-wide technology strategy and vendor planning, see <A href="/services/it-consulting/">IT consulting</A>.
            </p>
          </Section>

          {/* Services */}
          <Section id="services">
            <Header
              id="services-heading"
              copy={{
                kicker: "What we offer",
                title: "Our software architecture consulting services",
                lead: "Each engagement is scoped to the decision in front of you. Most combine two or three of these.",
              }}
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {SERVICES.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className={`${s.cardBase} flex flex-col p-7`}>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-sky-500/20 to-cyan-400/5 text-cyan-300">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-xl font-medium tracking-tight">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/60">{item.body}</p>
                  </article>
                );
              })}
            </div>
          </Section>

          {/* Assessment */}
          <Section id="assessment">
            <Header
              id="assessment-heading"
              copy={{
                kicker: "Assessment",
                title: "How a software architecture review and assessment works",
                lead: "An architecture review tests the system against what the business needs from it: measurable quality-attribute scenarios such as response time under peak load or recovery after a zone failure. Our method is informed by the SEI's Architecture Tradeoff Analysis Method (ATAM), which separates risks, sensitivity points and trade-off points.",
              }}
            />
            <h3 className="mt-12 text-lg font-medium tracking-tight">What we examine</h3>
            <Table caption="Areas examined in a software architecture assessment" minWidth="min-w-[640px]" head={["Area", "What we look at"]}>
              {ASSESSMENT_AREAS.map((r) => (
                <tr key={r.area}>
                  <th scope="row" className={rowHead}>{r.area}</th>
                  <td className={td}>{r.examine}</td>
                </tr>
              ))}
            </Table>
            <h3 className="mt-14 text-lg font-medium tracking-tight">How findings are prioritized</h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60">
              A long list of issues is not useful on its own. Each finding is weighed on these factors so the
              roadmap starts with what matters most.
            </p>
            <Table caption="Factors used to prioritize architecture findings" minWidth="min-w-[600px]" head={["Factor", "The question we ask"]}>
              {PRIORITIZATION.map((r) => (
                <tr key={r.factor}>
                  <th scope="row" className={rowHead}>{r.factor}</th>
                  <td className={td}>{r.question}</td>
                </tr>
              ))}
            </Table>
            <h3 className="mt-14 text-lg font-medium tracking-tight">Deliverables depend on the engagement</h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60">
              Not every engagement needs every document. The written quote lists what your engagement
              includes. Diagrams usually follow the first three of the C4 model&rsquo;s four levels (system context,
              container, component), so each audience gets the right amount of detail; the fourth, code, is
              rarely worth drawing by hand.
            </p>
            <Table caption="Typical deliverables by type of architecture engagement" minWidth="min-w-[640px]" head={["Engagement", "Typical deliverables"]}>
              {DELIVERABLES.map((r) => (
                <tr key={r.engagement}>
                  <th scope="row" className={rowHead}>{r.engagement}</th>
                  <td className={td}>{r.typically}</td>
                </tr>
              ))}
            </Table>
            <div className={`${s.cardBase} mt-10 flex flex-col items-start justify-between gap-6 p-7 md:flex-row md:items-center`}>
              <div>
                <h3 className="text-lg font-medium tracking-tight">Have a system that needs a second opinion?</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/60">
                  Tell us what it does and what worries you. We will suggest a scope, or tell you that you do not need one.
                </p>
              </div>
              <a href="#plan" className={`${s.ctaPrimary} shrink-0`}>
                Plan Your Architecture Assessment
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </a>
            </div>
          </Section>

          {/* New software */}
          <Section id="new-software">
            <Header
              id="new-software-heading"
              copy={{
                kicker: "Design",
                title: "Software architecture design for new systems",
                lead: "Architecture should follow requirements, not a preferred pattern. Before development starts, we work through these inputs and record the decisions they lead to.",
              }}
            />
            <IconCardGrid items={NEW_SOFTWARE} />
            <p className="mt-8 max-w-3xl text-sm leading-relaxed text-white/55">
              The output is a design your team can build: diagrams, technology choices with reasons, and
              decision records. Building a SaaS product? See <A href={SAAS_PATH}>SaaS development</A> for
              tenancy and billing architecture. Testing an idea first? <A href="/software-development/mvp-development">MVP development</A>{" "}
              keeps the architecture deliberately small until real users justify more.
            </p>
          </Section>

          {/* Patterns */}
          <Section id="patterns">
            <Header
              id="patterns-heading"
              copy={{
                kicker: "Patterns",
                title: "Software architecture patterns and their trade-offs",
                lead: "No pattern is best in general. Each one buys something and costs something, and several can be combined in one system. Hexagonal and clean architecture, for example, describe code structure and work inside a monolith or a service.",
              }}
            />
            <Table caption="Software architecture patterns: what each is, where it fits, its trade-offs and its operational and team load" minWidth="min-w-[960px]" head={["Pattern", "What it is", "Fits", "Trade-offs", "Operations and team"]}>
              {PATTERNS.map((r) => (
                <tr key={r.pattern}>
                  <th scope="row" className={rowHead}>{r.pattern}</th>
                  <td className={td}>{r.what}</td>
                  <td className={td}>{r.fits}</td>
                  <td className={td}>{r.tradeoffs}</td>
                  <td className={td}>{r.load}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              Any pattern that spreads the system across machines makes it a distributed system, with
              partial failures, network latency and, during a network partition, a choice between consistency
              and availability. Timeouts, retries, idempotency and tracing then become essential. Maintenance
              follows from the same choices: the more moving parts and network boundaries, the more there is to
              upgrade, monitor and keep consistent.
            </p>
          </Section>

          {/* Monolith vs microservices */}
          <Section id="monolith">
            <Header
              id="monolith-heading"
              copy={{
                kicker: "Decision",
                title: "Modular monolith vs microservices",
                lead: (
                  <>
                    Microservices bring strong module boundaries, independent deployment and freedom of technology,
                    at the cost of distributed calls, eventual consistency and operational complexity. Boundaries are
                    also hard to get right before the domain is well understood, which is why many systems start as
                    a <A href="/resources/architecture/modular-monoliths/">modular monolith</A>. For the general
                    comparison, see <A href="/compare/monolith-vs-microservices/">monolith vs microservices</A>.
                  </>
                ),
              }}
            />
            <Table caption="Modular monolith compared with microservices across twelve factors" minWidth="min-w-[760px]" head={["Factor", "Modular monolith", "Microservices"]}>
              {MONOLITH_VS_MICRO.map((r) => (
                <tr key={r.factor}>
                  <th scope="row" className={rowHead}>{r.factor}</th>
                  <td className={td}>{r.modular}</td>
                  <td className={td}>{r.micro}</td>
                </tr>
              ))}
            </Table>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <Card title="When splitting a monolith is justified">
                <Bullets items={SPLIT_WHEN} className="mt-4 text-sm text-white/60" />
              </Card>
              <Card title="Incremental decomposition">
                <ol className="mt-4 space-y-2 text-sm text-white/60">
                  {DECOMPOSE.map((d, i) => (
                    <li key={d} className="flex gap-3">
                      <span className="font-mono text-cyan-200">{i + 1}.</span>
                      {d}
                    </li>
                  ))}
                </ol>
              </Card>
            </div>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              The main migration risk is a distributed monolith: services that must still be deployed together
              and share data, with all the costs of distribution and none of the independence. The{" "}
              <A href="/resources/architecture/strangler-fig-legacy-replacement/">strangler fig approach</A>{" "}
              limits that risk by moving one capability at a time. When microservices are the right answer, our{" "}
              <A href="/services/microservices-development/">microservices development</A> team can build them.
            </p>
          </Section>

          {/* Cloud */}
          <Section id="cloud">
            <Header
              id="cloud-heading"
              copy={{
                kicker: "Infrastructure",
                title: "Cloud and infrastructure architecture",
                lead: "Cloud architecture should reflect your actual workload, availability, security and cost needs. These are the decisions we review, and what drives each one.",
              }}
            />
            <Table caption="Cloud and infrastructure architecture decisions, common options and what decides them" minWidth="min-w-[820px]" head={["Decision", "Common options", "What decides it"]}>
              {CLOUD.map((r) => (
                <tr key={r.decision}>
                  <th scope="row" className={rowHead}>{r.decision}</th>
                  <td className={td}>{r.options}</td>
                  <td className={td}>{r.decides}</td>
                </tr>
              ))}
            </Table>
            <div className={`${s.cardBase} mt-10 p-7`}>
              <h3 className="text-lg font-medium tracking-tight">AWS, Azure and Google Cloud review frameworks</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                Each major provider publishes a Well-Architected Framework. AWS uses six pillars (operational
                excellence, security, reliability, performance efficiency, cost optimization, sustainability),
                Microsoft Azure five, and Google Cloud six, including security, privacy and compliance. They are
                useful checklists for systems on that provider, not universal standards, and they show that
                improving one pillar often costs another. For cost in particular, see{" "}
                <A href="/resources/cloud-devops/cloud-cost-optimization/">cloud cost optimization</A>.
              </p>
            </div>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              Moving systems to the cloud is handled by our <A href="/ai-data-cloud-development/cloud-migration">cloud migration</A>{" "}
              service; building for containers and managed services by{" "}
              <A href="/services/cloud-native-development/">cloud-native development</A>; pipelines and
              infrastructure as code by <A href="/ai-data-cloud-development/devops-services">DevOps services</A>.
            </p>
          </Section>

          {/* Data */}
          <Section id="data">
            <Header
              id="data-heading"
              copy={{
                kicker: "Data",
                title: "Database and data architecture",
                lead: "Choose a database for the data model, consistency needs and access patterns, not for popularity. Most business systems are well served by a relational database; others need something different for specific workloads.",
              }}
            />
            <Table caption="Relational and NoSQL databases compared" minWidth="min-w-[680px]" head={["Factor", "Relational", "NoSQL"]}>
              {DB_COMPARE.map((r) => (
                <tr key={r.factor}>
                  <th scope="row" className={rowHead}>{r.factor}</th>
                  <td className={td}>{r.relational}</td>
                  <td className={td}>{r.nosql}</td>
                </tr>
              ))}
            </Table>
            <h3 className="mt-14 text-lg font-medium tracking-tight">Data decisions we review</h3>
            <IconCardGrid items={DATA_TOPICS} />
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              See also <A href="/resources/best-practices/database-design-best-practices/">database design best practices</A>, our guide to{" "}
              <A href="/blogs/database-design-for-business-applications">database design for business applications</A>{" "}
              and our <A href="/services/database-development/">database development</A> service.
            </p>
          </Section>

          {/* Integration */}
          <Section id="integration">
            <Header
              id="integration-heading"
              copy={{
                kicker: "Integration",
                title: "API and integration architecture",
                lead: "Synchronous calls are simpler to reason about but couple the caller to the callee's availability. Asynchronous messaging decouples them at the cost of eventual consistency and harder tracing. Most systems use both.",
              }}
            />
            <Table caption="API and integration styles: how each works, where it fits and what to watch" minWidth="min-w-[820px]" head={["Style", "How it works", "Fits", "Watch for"]}>
              {INTEGRATION.map((r) => (
                <tr key={r.style}>
                  <th scope="row" className={rowHead}>{r.style}</th>
                  <td className={td}>{r.how}</td>
                  <td className={td}>{r.fits}</td>
                  <td className={td}>{r.watch}</td>
                </tr>
              ))}
            </Table>
            <IconCardGrid items={INTEGRATION_TOPICS} />
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              Choosing between styles? See <A href="/compare/graphql-vs-rest/">GraphQL vs REST</A> and{" "}
              <A href="/resources/best-practices/api-design-best-practices/">API design best practices</A>.
              Building the APIs is covered by <A href="/web-development/api-development">API development and integration</A>.
            </p>
          </Section>

          {/* Security */}
          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Security",
                title: "Security architecture",
                lead: "Security requirements depend on the business, the data and the regulatory environment. Architecture decides how hard the system is to attack and how much damage a breach can do. No design makes software risk-free.",
              }}
            />
            <IconCardGrid items={SECURITY} />
            <div className={`${s.cardBase} mt-10 p-7`}>
              <h3 className="text-lg font-medium tracking-tight">Verification and compliance</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                For web applications and APIs, the OWASP Application Security Verification Standard (ASVS, version
                5.0) is a useful baseline for which controls to check. Where regulations such as HIPAA or PCI DSS
                apply, we design for the requirements you and your compliance advisers identify; architecture
                review does not certify compliance. See <A href="/resources/security-compliance/owasp-top-10-business-applications/">the OWASP Top 10 for business applications</A>{" "}
                and our <A href="/services/cybersecurity-services/">cybersecurity services</A>.
              </p>
            </div>
          </Section>

          {/* Reliability */}
          <Section id="reliability">
            <Header
              id="reliability-heading"
              copy={{
                kicker: "Scale and reliability",
                title: "Scalability, performance and reliability architecture",
                lead: "Size the architecture for evidence-based workload expectations, not speculative traffic. Over-building costs money every month; under-building shows up as incidents. Both are avoidable with measurement.",
              }}
            />
            <h3 className="mt-12 text-lg font-medium tracking-tight">Scaling the workload</h3>
            <IconCardGrid items={SCALING} />
            <h3 className="mt-14 text-lg font-medium tracking-tight">Availability, reliability and resilience</h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60">
              The terms are often used interchangeably, but they mean different things. The definitions of SLIs,
              SLOs and error budgets follow Google&rsquo;s Site Reliability Engineering book.
            </p>
            <Table caption="Reliability terms and what each means" minWidth="min-w-[560px]" head={["Term", "Meaning"]}>
              {RELIABILITY_TERMS.map((r) => (
                <tr key={r.term}>
                  <th scope="row" className={rowHead}>{r.term}</th>
                  <td className={td}>{r.meaning}</td>
                </tr>
              ))}
            </Table>
            <h3 className="mt-14 text-lg font-medium tracking-tight">Resilience techniques</h3>
            <IconCardGrid items={RESILIENCE} />
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              We do not promise uptime figures. Availability targets are set with you as SLOs and checked
              against measurements. See <A href="/resources/cloud-devops/sre-error-budgets-slos/">SLOs and error budgets</A>{" "}
              and <A href="/resources/cloud-devops/multi-region-architecture/">multi-region architecture</A>.
            </p>
          </Section>

          {/* ADR */}
          <Section id="adr">
            <Header
              id="adr-heading"
              copy={{
                kicker: "Documentation",
                title: "Architecture decision records (ADRs)",
                lead: (
                  <>
                    An architecture decision record is a short document that captures one significant decision,
                    its context and its consequences. The format comes from Michael Nygard&rsquo;s 2011 proposal and
                    is now recommended in AWS, Microsoft and Google Cloud architecture guidance. A log of ADRs tells
                    future engineers why the system looks the way it does, so they do not repeat old debates or undo
                    decisions by accident. Nygard&rsquo;s template has a title, status, context, decision and consequences;
                    we also record the options considered. Read more in our <A href="/resources/architecture/architecture-decision-records/">ADR guide</A>.
                  </>
                ),
              }}
            />
            <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1fr]">
              <div className="min-w-0 overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full min-w-[420px] border-collapse">
                  <caption className="sr-only">Sections of an architecture decision record</caption>
                  <thead className="bg-white/[0.03]">
                    <tr>
                      <th scope="col" className={th}>Section</th>
                      <th scope="col" className={th}>What it contains</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {ADR_PARTS.map((r) => (
                      <tr key={r.part}>
                        <th scope="row" className={rowHead}>{r.part}</th>
                        <td className={td}>{r.contains}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <figure className={`${s.cardBase} p-7`}>
                <span className="inline-block rounded-full border border-cyan-300/25 bg-cyan-300/[0.06] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-cyan-200">
                  Illustrative
                </span>
                <figcaption className="mt-3 text-lg font-medium tracking-tight">
                  ADR-007: Keep order processing inside the modular monolith
                </figcaption>
                <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                  <div>
                    <dt className="text-white/75">Status</dt>
                    <dd className="text-white/55">Accepted. To be reviewed if order volume or team count changes significantly.</dd>
                  </div>
                  <div>
                    <dt className="text-white/75">Context</dt>
                    <dd className="text-white/55">Checkout is slow at peak. A proposal suggests extracting order processing as a separate service.</dd>
                  </div>
                  <div>
                    <dt className="text-white/75">Options considered</dt>
                    <dd className="text-white/55">Extract a service; optimize queries and move confirmation emails to a queue; scale the monolith horizontally.</dd>
                  </div>
                  <div>
                    <dt className="text-white/75">Decision</dt>
                    <dd className="text-white/55">Optimize the two slow queries and queue the emails. Make the orders module boundary explicit so it can be extracted later.</dd>
                  </div>
                  <div>
                    <dt className="text-white/75">Consequences</dt>
                    <dd className="text-white/55">No new service to operate. Peak behaviour must be measured after the change; extraction remains possible if needs change.</dd>
                  </div>
                </dl>
              </figure>
            </div>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              An ADR records reasoning; it does not prove the decision works. Important decisions are still
              validated with prototypes, load tests or measurements, and the ADR is updated or superseded
              when the evidence changes.
            </p>
          </Section>

          {/* Modernization */}
          <Section id="modernization">
            <Header
              id="modernization-heading"
              copy={{
                kicker: "Modernization",
                title: "Technical debt and architecture modernization",
                lead: (
                  <>
                    Architecture consulting finds which technical debt actually slows the business and ranks it with
                    the same factors as any other finding. Delivery of large modernization programs sits with our{" "}
                    <A href="/services/legacy-software-modernization/">legacy software modernization</A> service.
                  </>
                ),
              }}
            />
            <div className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <Card title="Common symptoms we look for">
                <Bullets items={DEBT_SYMPTOMS} className="mt-4 text-sm text-white/60" />
              </Card>
              <div className="min-w-0 overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full min-w-[640px] border-collapse">
                  <caption className="sr-only">Modernization options: what each means, when it fits and its cost and risk</caption>
                  <thead className="bg-white/[0.03]">
                    <tr>
                      <th scope="col" className={th}>Option</th>
                      <th scope="col" className={th}>What it means</th>
                      <th scope="col" className={th}>When it fits</th>
                      <th scope="col" className={th}>Cost and risk</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {MODERNIZATION.map((r) => (
                      <tr key={r.option}>
                        <th scope="row" className={rowHead}>{r.option}</th>
                        <td className={td}>{r.what}</td>
                        <td className={td}>{r.when}</td>
                        <td className={td}>{r.risk}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              See <A href="/resources/software-cost-guides/true-cost-of-technical-debt/">the true cost of technical debt</A>{" "}
              and <A href="/resources/software-engineering/technical-debt-registers/">technical debt registers</A>.
            </p>
          </Section>

          {/* Build vs buy */}
          <Section id="build-buy">
            <Header
              id="build-buy-heading"
              copy={{
                kicker: "Technology selection",
                title: "Build vs buy and technology selection",
                lead: "Buying an existing product is often the better answer. We compare commercial products, SaaS platforms and custom software against the same criteria, and the recommendation is allowed to be the one that involves no development at all.",
              }}
            />
            <Table caption="Build vs buy: when each option is favoured" minWidth="min-w-[680px]" head={["Factor", "Buying is favoured when", "Building is favoured when"]}>
              {BUILD_BUY.map((r) => (
                <tr key={r.factor}>
                  <th scope="row" className={rowHead}>{r.factor}</th>
                  <td className={td}>{r.buy}</td>
                  <td className={td}>{r.build}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              The same approach applies to choosing frameworks, databases and cloud services: criteria first,
              then options scored against them, with the result recorded as an ADR. Work through the numbers with
              our <A href="/frameworks/build-vs-buy/">build vs buy framework</A>.
            </p>
          </Section>

          {/* Due diligence */}
          <Section id="due-diligence">
            <Header
              id="due-diligence-heading"
              copy={{
                kicker: "Evaluation",
                title: "Technical due diligence considerations",
                lead: "Before buying a product, investing in a company or adopting a platform, the technical questions are much the same as in an architecture review, asked with a different decision in mind.",
              }}
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <Card title="What a technical review examines">
                <Bullets items={DUE_DILIGENCE} className="mt-4 text-sm text-white/60" />
              </Card>
              <Card title="What we can and cannot cover">
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  We can review a system&rsquo;s architecture, code health, security and running costs as a
                  scoped assessment. Formal investment or acquisition due diligence also involves legal,
                  financial and commercial work that we do not provide. If your review supports a transaction,
                  tell us, and we will confirm what we can cover before any work starts.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/55">
                  Read <A href="/resources/application-development/technical-due-diligence/">what to examine before you buy or invest</A>.
                </p>
              </Card>
            </div>
          </Section>

          {/* Process */}
          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we work",
                title: "Our software architecture consulting process",
                lead: "Ten stages, scaled to the engagement. A focused review may combine several; a design for a new platform uses all of them. You see and agree the output of each stage.",
              }}
            />
            <ol className="mt-14 grid gap-5 md:grid-cols-2">
              {PROCESS.map((p, i) => (
                <li key={p.title} className={`${s.cardBase} flex flex-col p-6 md:p-7`}>
                  <span className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-xl font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{p.what}</p>
                  <dl className="mt-3 space-y-2 text-sm leading-relaxed text-white/55">
                    <div>
                      <dt className="inline text-white/75">What we need: </dt>
                      <dd className="inline">{p.inputs}</dd>
                    </div>
                    <div>
                      <dt className="inline text-white/75">What we evaluate: </dt>
                      <dd className="inline">{p.evaluates}</dd>
                    </div>
                  </dl>
                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">What you receive</p>
                  <CheckList items={p.receive} />
                  <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed text-white/55">
                    <span className="text-white/75">How it is recorded: </span>
                    {p.recorded}
                  </p>
                </li>
              ))}
            </ol>
          </Section>

          {/* Cost */}
          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budgeting",
                title: "Software architecture consulting cost and duration",
                lead: "Cost and timeline follow the confirmed scope, so contact us for a free written quote. A focused review of one risk is a much smaller engagement than a full assessment with a target architecture and roadmap. These factors decide where yours sits.",
              }}
            />
            <Table caption="What affects the cost and duration of software architecture consulting" minWidth="min-w-[560px]" head={["Factor", "How it affects cost and duration"]}>
              {COST_DRIVERS.map((r) => (
                <tr key={r.factor}>
                  <th scope="row" className={rowHead}>{r.factor}</th>
                  <td className={td}>{r.effect}</td>
                </tr>
              ))}
            </Table>
            <div className={`${s.cardBase} mt-10 flex flex-col items-start justify-between gap-6 p-7 md:flex-row md:items-center`}>
              <div>
                <h3 className="text-lg font-medium tracking-tight">Get a written quote for your architecture review</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/60">
                  Describe the system and the decision you face. The free written quote sets out the
                  deliverables, the milestones and the expected timeline.
                </p>
              </div>
              <a href="#plan" className={`${s.ctaPrimary} shrink-0`}>
                Request an Architecture Review
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </a>
            </div>
          </Section>

          {/* Scenarios */}
          <Section id="scenarios">
            <Header
              id="scenarios-heading"
              copy={{
                kicker: "Illustrative examples",
                title: "Example architecture review scenarios",
                lead: (
                  <>
                    These illustrative scenarios show how an engagement is shaped by the decision in front of the
                    client. They are not client projects. We have not yet published an architecture consulting case
                    study; our published <A href="/case-studies">case studies</A> cover web and mobile platforms.
                  </>
                ),
              }}
            />
            <ul className="mt-12 grid gap-6 lg:grid-cols-2">
              {SCENARIOS.map((c) => (
                <li key={c.title} className={`${s.cardBase} flex h-full flex-col p-7`}>
                  <span className="self-start rounded-full border border-cyan-300/25 bg-cyan-300/[0.06] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-cyan-200">
                    Illustrative
                  </span>
                  <h3 className="mt-3 text-xl font-medium tracking-tight">{c.title}</h3>
                  <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                    <div>
                      <dt className="text-white/75">The situation</dt>
                      <dd className="text-white/55">{c.situation}</dd>
                    </div>
                    <div>
                      <dt className="text-white/75">What the review looks at</dt>
                      <dd className="text-white/55">{c.review}</dd>
                    </div>
                  </dl>
                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">Likely outputs</p>
                  <CheckList items={c.outputs} />
                </li>
              ))}
            </ul>
          </Section>

          {/* Prepare */}
          <Section id="prepare">
            <Header
              id="prepare-heading"
              copy={{
                kicker: "Before you hire",
                title: "Choosing a software architecture consulting company",
                lead: "You do not need perfect documentation. Rough answers to these points make the first conversation far more useful.",
              }}
            />
            <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <Card title="What to prepare">
                <Bullets items={PREPARE} className="mt-4 text-sm text-white/60" />
              </Card>
              <div className="min-w-0 overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full min-w-[520px] border-collapse">
                  <caption className="sr-only">Questions to ask a software architecture consultant, and our answers</caption>
                  <thead className="bg-white/[0.03]">
                    <tr>
                      <th scope="col" className={th}>Ask every consultant</th>
                      <th scope="col" className={th}>Our answer</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {VENDOR_QUESTIONS.map((v) => (
                      <tr key={v.q}>
                        <th scope="row" className={rowHead}>{v.q}</th>
                        <td className={td}>{v.ours}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Section>

          {/* Form */}
          <Section id="plan">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300/80">
                  <span className="font-mono tracking-normal text-white/60">{String(TOC.findIndex((t) => t.id === "plan") + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-cyan-300/40" />
                  Start an assessment
                </p>
                <h2 id="plan-heading" className={h2Class}>
                  Discuss your software architecture with us
                </h2>
                <p className={s.lead}>
                  Tell us about the system and the decision you need to make. We aim to reply within{" "}
                  {REPLY_TIME_HOURS} hours with questions and a suggested scope, or with a note that you may not need an engagement.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">Helpful to include</h3>
                <Bullets
                  items={["What the system does and who uses it", "The decision or problem you face", "Any deadline or growth event", "What documentation and access exist"]}
                  className="mt-3 text-sm text-white/60"
                />
                <p className="mt-6 text-sm text-white/50">
                  Need an NDA first? Say so in your message. Prefer to talk? <A href="/contact">Contact us</A>.
                </p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm
                  compact
                  formId="architecture_assessment"
                  messageLabel="What system or decision do you need reviewed?"
                  messagePlaceholder="What the system does, the decision you face, and any deadline..."
                  submitLabel="Send assessment request"
                />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Software architecture consulting FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          {/* Related */}
          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related services" items={RELATED_SERVICES} />
              <LinkList title="Architecture and reliability guides" items={RELATED_GUIDES} />
            </div>
            <SoftwareDevelopmentSiblings current={ARCHITECTURE_PATH} />
            <Link href="/software-development" className={`${s.cardBase} group mt-6 flex items-center justify-between gap-4 p-6`}>
              <span>
                <span className="block text-xs uppercase tracking-[0.3em] text-white/60">Part of our practice</span>
                <span className="mt-2 block text-xl font-medium tracking-tight group-hover:text-cyan-100">
                  Software development services overview
                </span>
                <span className="mt-1 block text-sm text-white/55">
                  Custom, enterprise, SaaS, MVP and desktop software, plus architecture, maintenance and modernization.
                </span>
              </span>
              <Blocks aria-hidden="true" className="h-6 w-6 shrink-0 text-cyan-300" />
            </Link>
          </Section>
        </div>
      </div>

      {/* Final CTA */}
      <section aria-labelledby="final-cta-heading" className={`${wrap} pb-28 pt-8`}>
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-[#08090b] px-8 py-16 text-center md:px-16 md:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(14,165,233,0.22),transparent_70%)]" />
          <div className="relative">
            <Compass aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              Make the expensive decisions deliberately, and in writing
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              A review of the system you have, a design for the one you are about to build, or a second
              opinion on a proposal: tell us the decision you face.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#plan" className={s.ctaPrimary}>
                Talk to a Software Architect
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </a>
              <Link href="/contact" className={s.ctaSecondary}>
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

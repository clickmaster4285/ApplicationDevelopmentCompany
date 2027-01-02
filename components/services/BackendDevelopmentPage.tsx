// Backend Development service page (/web-development/backend-development).
// Supporting page of the Web Development pillar; moved from
// /services/backend-development (301 in next.config.ts).
// See docs/SEO-BACKEND-DEVELOPMENT-2026-12.md.
//
// Keyword ownership:
// - this page:  "backend development services" (+ backend development company,
//               custom backend development, server-side development, Node.js /
//               Python backend development, backend architecture).
// - /web-development/api-development: "API development and integration" (APIs and
//   system-to-system integration as the product). This page treats APIs as
//   one part of the server side and routes API-only work there.
// - frontend / web application / full-stack pages: the other layers and the
//   whole product; custom software: complete business systems.
//
// Content carried over from the previous page (content/services.ts,
// wave1-generated/services/backend-development.md): positioning, the three
// service lines, delivery approach, "right investment" section and FAQs.
// Claims policy as for the other migrated pages: company figures from
// lib/company.ts only; no prices, durations, uptime, scalability or security
// guarantees; case-study facts verbatim from content/case-studies.ts.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Database,
  GitBranch,
  KeyRound,
  Layers,
  Network,
  Plug,
  RefreshCw,
  Server,
  ShieldCheck,
  Smartphone,
  TestTube2,
  Workflow,
  Zap,
} from "lucide-react";
import { canonicalUrl } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { PILLARS } from "@/lib/pillars";
import { CLIENTS_LABEL, FOUNDED_YEAR, PROJECTS_LABEL, REPLY_TIME_HOURS } from "@/lib/company";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ContactForm } from "@/app/contact/contact-form";
import { OnThisPage, type TocItem } from "./OnThisPage";
import { Header as SectionHeader, InlineCta, Section, Table, h2Class, rowHead, td, wrap } from "./ServicePageParts";
import { A, Bullets, IconCardGrid, LinkList, pillarStyles as s, type IconCard, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const BACKEND_PATH = "/web-development/backend-development";
const PILLAR_PATH = "/web-development";
const WEB_APPLICATION_PATH = "/web-development/web-application-development";
const FRONTEND_PATH = "/web-development/frontend-development";
const API_PATH = "/web-development/api-development";

const TITLE = "Backend Development Services | ClickMasters";
const DESCRIPTION =
  "Backend development services for US businesses: APIs, databases, authentication, background jobs and integrations, built to be reliable and easy to extend.";
const H1 = "Backend Development Services for Reliable APIs, Data and Business Logic";
const LAST_UPDATED = "2026-12-28";
const KEYWORDS = [
  "backend development services",
  "backend development company",
  "custom backend development",
  "server-side development",
  "Node.js backend development",
  "Python backend development",
];

const TOC: TocItem[] = [
  { id: "what-is", label: "What backend development covers" },
  { id: "services", label: "Our backend services" },
  { id: "architecture", label: "Backend architecture" },
  { id: "database", label: "Database development" },
  { id: "api", label: "API development" },
  { id: "engineering", label: "How we build backends" },
  { id: "security", label: "Backend security" },
  { id: "performance", label: "Performance and scaling" },
  { id: "stack", label: "Choosing a backend stack" },
  { id: "existing", label: "Improving an existing backend" },
  { id: "work", label: "Project evidence" },
  { id: "process", label: "How we deliver" },
  { id: "cost", label: "What drives cost" },
  { id: "estimate", label: "Book a scoping call" },
  { id: "faq", label: "FAQs" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Web Development", path: PILLAR_PATH },
  { name: "Backend Development", path: BACKEND_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader {...props} toc={TOC} />;
}

/** External reference link, opened in a new tab. */
function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 transition-colors hover:text-white hover:decoration-cyan-200">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const POSITIONING: { need: string; service: LinkItem; scope: string }[] = [
  {
    need: "Business rules, data, APIs and jobs on the server",
    service: { label: "Backend development", href: BACKEND_PATH },
    scope: "This page: the server side of websites, applications and products",
  },
  {
    need: "An API product, or connecting systems that already exist",
    service: { label: "API development and integration", href: API_PATH },
    scope: "APIs and integrations as the main deliverable",
  },
  {
    need: "Screens, components, accessibility and browser performance",
    service: { label: "Frontend development", href: FRONTEND_PATH },
    scope: "The layer users see, which calls the backend",
  },
  {
    need: "A complete browser-based application",
    service: { label: "Web application development", href: WEB_APPLICATION_PATH },
    scope: "Frontend, backend, database and integrations as one project",
  },
  {
    need: "One team across frontend and backend",
    service: { label: "Full-stack development", href: "/web-development/full-stack-development" },
    scope: "Coordinated engineering across the whole application",
  },
  {
    need: "A complete business system built around your organization",
    service: { label: "Custom software development", href: "/software-development/custom-software-development" },
    scope: "Whole products and systems, whatever they run on",
  },
];

type ServiceItem = { icon: typeof Layers; title: string; body: ReactNode; deliverables: string[] };

// The previous page's three service lines first, then the work the parent
// pillar describes (stabilizing growing systems, shared logic, data jobs).
const SERVICES: ServiceItem[] = [
  {
    icon: Server,
    title: "Custom backend and business logic",
    body: (
      <>
        Custom backend development for the rules that make your business different: pricing,
        approvals, scheduling, eligibility or allocation, implemented once on the server so every
        screen, app and partner gets the same answer. This is server-side development in the plain
        sense, whatever the frontend is built with.
      </>
    ),
    deliverables: ["Domain model and business rules", "Unit tests around the business rules", "Admin and back-office endpoints", "Architecture decision records"],
  },
  {
    icon: Network,
    title: "APIs with validation, idempotency and audit trails",
    body: (
      <>
        REST or GraphQL APIs that web and mobile apps can rely on: validated inputs, consistent errors,
        versioning, and{" "}
        <A href="/resources/software-engineering/idempotency-in-apis/">idempotent operations</A> designed so a
        retried request does not charge or ship twice. Important changes are written to an audit trail.
      </>
    ),
    deliverables: ["API with OpenAPI or schema documentation", "Validation and error conventions", "Audit trail for key actions", "Contract tests in CI"],
  },
  {
    icon: Layers,
    title: "Multi-tenant SaaS server sides",
    body: (
      <>
        Backends where many customer organizations share one system safely: tenant-scoped data access,
        per-tenant limits and billing events. See{" "}
        <A href="/resources/architecture/multi-tenant-saas-architecture/">multi-tenant SaaS architecture</A>{" "}
        and our <A href="/software-development/saas-development">SaaS development</A> service.
      </>
    ),
    deliverables: ["Tenancy and data model", "Tenant isolation tests", "Per-tenant rate limits", "Usage and billing events"],
  },
  {
    icon: Workflow,
    title: "High-volume integration and queue architectures",
    body: (
      <>
        Integrations with CRMs, ERPs, payment providers such as{" "}
        <A href="/platforms/stripe/">Stripe</A> and marketplaces, with{" "}
        <A href="/resources/software-engineering/background-jobs-queues/">queues and background workers</A>{" "}
        absorbing spikes and{" "}
        <A href="/resources/software-engineering/webhooks-done-right/">webhooks handled safely</A>.
      </>
    ),
    deliverables: ["Integration map and data contracts", "Queue-based workers with retries", "Dead-letter handling and alerts", "Reconciliation reports"],
  },
  {
    icon: Database,
    title: "Database design and data processing",
    body: "Schemas modelled on your business, indexes matched to real queries, imports and scheduled jobs for data that arrives in batches, and migrations planned to change the schema without taking the application down where the change allows it.",
    deliverables: ["Data model and schema", "Index and query review", "Import and processing jobs", "Migration scripts and rollback plan"],
  },
  {
    icon: KeyRound,
    title: "Authentication and access control",
    body: (
      <>
        Sign-in, sessions and tokens, single sign-on where your organization uses it (see{" "}
        <A href="/resources/how-to/how-to-set-up-sso-for-your-saas-product/">how to set up SSO</A>),
        and role-based permissions checked on the server for every request.
      </>
    ),
    deliverables: ["Identity and session design", "Role and permission model", "Authorization tests", "Access audit logging"],
  },
  {
    icon: RefreshCw,
    title: "Backend reviews, stabilization and scaling",
    body: "Servers and databases struggling with growth, or a codebase you have inherited: we review the code, data and incidents, find the real bottlenecks with measurements, fix the slowest paths first and add the monitoring that shows when something is going wrong.",
    deliverables: ["Performance and reliability review", "Ranked list of fixes", "Monitoring and alerts", "Load test results"],
  },
  {
    icon: Smartphone,
    title: "Backends for mobile apps",
    body: (
      <>
        The server side of iOS and Android apps: sign-in, push notifications, file uploads and sync
        for users with patchy connections. Because older app versions stay installed for months, APIs
        are versioned so a new release does not break phones that have not updated. See{" "}
        <A href="/mobile-app-development/mobile-development">mobile app development</A>.
      </>
    ),
    deliverables: ["Versioned mobile API", "Push notification service", "Sync and conflict rules", "Device and session management"],
  },
];

// How a request moves through the layers of a backend.
const ARCHITECTURE: { layer: string; does: string; example: string }[] = [
  { layer: "API layer", does: "Receives requests, authenticates the caller and validates the input", example: "Rejects an order with a negative quantity before any rule runs" },
  { layer: "Application services", does: "Coordinates one use case from start to finish", example: "\"Place order\": reserve stock, take payment, create the shipment" },
  { layer: "Domain logic", does: "Holds the business rules, independent of web frameworks and databases", example: "Decides whether this customer may order on credit" },
  { layer: "Data access", does: "Reads and writes the database inside transactions", example: "Saves the order and the stock change together, or neither" },
  { layer: "Background workers", does: "Run slow or retryable work outside the request", example: "Sends the confirmation email and syncs the order to the ERP" },
  { layer: "Integrations", does: "Talk to outside systems through adapters with timeouts and retries", example: "Calls the payment provider; queues the call if it is down" },
];

const DATABASE: { topic: string; approach: ReactNode }[] = [
  {
    topic: "Relational or document database",
    approach: "Relational databases such as PostgreSQL or MySQL for records with relationships and transactions: customers, orders, invoices. Document databases such as MongoDB where records genuinely vary in shape. Many systems use both, each for what it does well.",
  },
  {
    topic: "Data modelling",
    approach: (
      <>
        Core records normalized so each fact is stored once, with deliberate exceptions for reporting.
        Names follow your business language. See{" "}
        <A href="/resources/best-practices/database-design-best-practices/">database design best practices</A>, or follow{" "}
        <A href="/blogs/database-design-for-business-applications">one business from rules to tables and reports</A>.
      </>
    ),
  },
  {
    topic: "Integrity",
    approach: "Foreign keys, unique and check constraints in the database as well as validation in the code, so bad data is refused even if a bug slips through.",
  },
  {
    topic: "Indexing and query performance",
    approach: (
      <>
        Indexes chosen from the queries the application actually runs and checked with query plans
        against realistic data volumes. See the{" "}
        <Ext href="https://www.postgresql.org/docs/current/indexes.html">PostgreSQL documentation on indexes</Ext>.
      </>
    ),
  },
  {
    topic: "Transactions and concurrency",
    approach: "Related changes committed together, with the isolation level and locking chosen for cases such as two people booking the last slot at the same moment.",
  },
  {
    topic: "Migrations",
    approach: (
      <>
        Schema changes as versioned scripts that run in the release pipeline, planned as{" "}
        <A href="/resources/software-engineering/zero-downtime-database-migrations/">zero-downtime migrations</A>{" "}
        where the change allows it.
      </>
    ),
  },
  {
    topic: "Backups and recovery",
    approach: (
      <>
        Automated backups, a tested restore, and recovery targets agreed in advance. See{" "}
        <A href="/resources/cloud-devops/disaster-recovery-rto-rpo/">RTO and RPO</A>.
      </>
    ),
  },
];

const API_PRACTICES: { title: string; body: ReactNode }[] = [
  {
    title: "Resources and documentation",
    body: (
      <>
        Predictable REST resources, or a GraphQL schema where clients need flexible queries, documented
        with the <Ext href="https://spec.openapis.org/oas/latest.html">OpenAPI Specification</Ext> so
        client code and tests can be generated from it.
      </>
    ),
  },
  {
    title: "Validation and errors",
    body: (
      <>
        Every input validated against the schema, and one error format across the API, such as{" "}
        <Ext href="https://www.rfc-editor.org/rfc/rfc9457">Problem Details (RFC 9457)</Ext>, with
        messages a client developer can act on.
      </>
    ),
  },
  {
    title: "Authentication and scopes",
    body: "Tokens with short lifetimes for users, scoped credentials for machines and partners, and every request checked against what that caller may do.",
  },
  {
    title: "Pagination, versioning and idempotency",
    body: (
      <>
        Paginated lists, a{" "}
        <A href="/resources/software-engineering/api-versioning-strategies/">versioning strategy</A>{" "}
        agreed before the first client ships, and{" "}
        <A href="/resources/software-engineering/idempotency-in-apis/">idempotency keys</A> on payments and other operations that must not run twice.
      </>
    ),
  },
];


const ENGINEERING: IconCard[] = [
  {
    icon: Server,
    title: "Business logic in one place",
    body: "Rules live in the backend, not scattered across screens, so web and mobile apps behave the same way and every rule can be tested.",
  },
  {
    icon: Clock,
    title: "Background jobs and queues",
    body: "Slow work such as emails, reports, imports and third-party calls moves to background workers, so requests stay fast and failures can be retried without the user waiting.",
  },
  {
    icon: Zap,
    title: "Caching and real-time features",
    body: (
      <>
        Caching where data is read far more than it changes, with clear rules for when it expires, and
        live updates over{" "}
        <A href="/resources/software-engineering/real-time-websockets-sse-polling/">WebSockets, server-sent events or polling</A>,
        whichever the feature actually needs.
      </>
    ),
  },
  {
    icon: RefreshCw,
    title: "Error handling and resilience",
    body: (
      <>
        Timeouts on every external call, retries with backoff only where operations are safe to repeat,{" "}
        <A href="/resources/software-engineering/rate-limiting-throttling/">rate limiting</A>, and
        graceful degradation when a dependency is down.
      </>
    ),
  },
  {
    icon: Activity,
    title: "Logging and observability",
    body: (
      <>
        Structured logs, metrics and traces with a request ID that follows each call through the
        system, and alerts on the measures users notice. See{" "}
        <A href="/resources/best-practices/logging-best-practices/">logging best practices</A>.
      </>
    ),
  },
  {
    icon: TestTube2,
    title: "Testing",
    body: (
      <>
        Unit tests around business rules, integration tests against a real database, and{" "}
        <A href="/resources/qa-testing/api-testing-postman-contract-ci/">API contract tests</A> in the
        pipeline, so changes on one side do not silently break the other.
      </>
    ),
  },
  {
    icon: GitBranch,
    title: "Deployment and infrastructure",
    body: (
      <>
        Containers or serverless chosen per workload (see{" "}
        <A href="/compare/kubernetes-vs-serverless/">Kubernetes vs serverless</A>), infrastructure as
        code, ideally in your own cloud account, and automated deployment through a pipeline. See{" "}
        <A href="/ai-data-cloud-development/devops-services">DevOps services</A>.
      </>
    ),
  },
];

const SECURITY_PRACTICES = [
  "Authorization checked on the server for every object a request touches",
  "Input validation and parameterized queries",
  "Short-lived sessions and tokens, revoked on sign-out and password change",
  "CORS limited to known origins; CSRF protection where cookies carry the session",
  "Least-privilege service and database accounts",
  "Secrets in a secrets manager, never in code",
  "Encryption in transit and at rest",
  "Rate limits and sensible resource limits per client",
  "Dependency scanning and patching on a schedule",
  "Security events logged and alerted on, including failed sign-ins and permission denials",
];

type Choice = { factor: string; question: string };

const STACK_FACTORS: Choice[] = [
  { factor: "Application requirements", question: "Is the work mostly I/O and APIs, heavy computation, data science or real-time messaging?" },
  { factor: "Existing ecosystem", question: "What do your other systems, cloud and libraries already use?" },
  { factor: "Team expertise", question: "Who will maintain it, and what can you hire for in your market?" },
  { factor: "Performance needs", question: "What volume and response times does the application actually have to meet?" },
  { factor: "Data requirements", question: "Relational records and transactions, flexible documents, or both?" },
  { factor: "Integrations", question: "Which SDKs and protocols do the systems you connect to support best?" },
  { factor: "Operational complexity", question: "How many moving parts can your team run and monitor confidently?" },
  { factor: "Long-term maintenance", question: "Is the ecosystem mature, well documented and likely to be supported for years?" },
];

const STACK: { layer: string; items: LinkItem[]; note: ReactNode }[] = [
  {
    layer: "Runtimes and frameworks",
    items: [
      { label: "Node.js", href: "/technologies/nodejs/" },
      { label: "TypeScript", href: "/technologies/typescript/" },
      { label: "NestJS", href: "/technologies/nestjs/" },
      { label: "Python", href: "/technologies/python/" },
      { label: "Django", href: "/technologies/django/" },
      { label: "FastAPI", href: "/technologies/fastapi/" },
      { label: "Go (Golang)", href: "/technologies/golang/" },
      { label: ".NET", href: "/technologies/dotnet/" },
      { label: "Java", href: "/technologies/java/" },
    ],
    note: (
      <>
        Node.js suits API-heavy and real-time work; Python suits data and AI features; Go, .NET and
        Java where performance or your existing ecosystem favours them. See{" "}
        <A href="/compare/nodejs-vs-python/">Node.js vs Python</A> and{" "}
        <A href="/compare/django-vs-laravel-vs-spring/">Django vs Laravel vs Spring</A>.
      </>
    ),
  },
  {
    layer: "Data",
    items: [
      { label: "PostgreSQL", href: "/technologies/postgresql/" },
      { label: "MySQL", href: "/technologies/mysql/" },
      { label: "MongoDB", href: "/technologies/mongodb/" },
      { label: "Redis", href: "/technologies/redis/" },
    ],
    note: "PostgreSQL for most relational data; MongoDB where documents genuinely fit better; Redis for caching, rate limits and lightweight queues, with managed queues such as Amazon SQS for high-volume work.",
  },
  {
    layer: "Infrastructure",
    items: [
      { label: "Docker", href: "/technologies/docker/" },
      { label: "AWS", href: "/technologies/aws/" },
      { label: "Azure", href: "/technologies/azure/" },
      { label: "Google Cloud", href: "/technologies/google-cloud/" },
      { label: "Kubernetes", href: "/technologies/kubernetes/" },
      { label: "Terraform", href: "/technologies/terraform/" },
    ],
    note: "Containers, Kubernetes or serverless chosen per workload, ideally in cloud accounts in your name, with infrastructure defined as code where the project calls for it.",
  },
];

// Facts as published on each case study page (content/case-studies.ts),
// chosen for their server-side work. Other pages use other facts.
const CASE_STUDIES = [
  {
    title: "E-commerce operations platform",
    client: "D2C consumer goods brand · E-commerce",
    href: "/case-studies/ecommerce-ops-platform/",
    relevance: "One inventory source fed by several sales channels, with integrations and reconciliation on the server",
    facts: ["Shopify, Amazon SP-API, Stripe and ShipStation integrations", "Oversell rate cut from 15% to 0.2%", "Inventory reconciliation from 4 hours a day to real time"],
  },
  {
    title: "Telehealth platform",
    client: "Telehealth startup · Healthcare",
    href: "/case-studies/healthcare-telehealth-platform/",
    relevance: "An integration layer connecting the platform to hospital record systems",
    facts: ["FHIR-based integration with Epic, Cerner and athenahealth", "HL7v2 for legacy systems", "99.95% system uptime"],
  },
];

type Phase = { title: string; text: ReactNode; outputs: string[] };

// The previous page's delivery approach, set out as stages.
const PROCESS: Phase[] = [
  {
    title: "Discovery",
    text: "Your real workflows, data, integrations and existing systems documented, so the scope reflects how the business actually runs.",
    outputs: ["Scope and priorities", "Integration and data map", "Written quote with milestones"],
  },
  {
    title: "Architecture and milestones",
    text: "Data model, API contracts and the main design decisions written down, with milestones you approve before build starts.",
    outputs: ["Architecture decision records", "API contracts", "Milestone plan with acceptance criteria"],
  },
  {
    title: "Build behind tests",
    text: "Endpoints, jobs and migrations delivered in small, reviewed changes to a staging environment, and demonstrated through your screens or API tools rather than slides.",
    outputs: ["Working endpoints on staging", "Source code in your repository", "API documentation kept current"],
  },
  {
    title: "Testing, security and documentation",
    text: (
      <>
        Automated tests, a security review and load tests at your expected volume, backed by our{" "}
        <A href="/services/qa-software-testing/">testing practice</A>, plus documentation your next team can inherit.
      </>
    ),
    outputs: ["Automated test suite", "Security findings and fixes", "API and operations documentation"],
  },
  {
    title: "Launch and after",
    text: (
      <>
        Deployment through your pipeline with monitoring in place, then a handover with documentation,
        or{" "}
        <A href="/software-development/software-maintenance-support">ongoing maintenance and support</A>.
      </>
    ),
    outputs: ["Production deployment", "Monitoring and alerts", "Handover or support plan"],
  },
];

const COST_DRIVERS = [
  "Number and quality of the systems you integrate with",
  "Complexity of the business rules and permissions",
  "Data volume, migrations from existing systems and reporting needs",
  "Real-time features and background processing",
  "Security and compliance requirements",
  "Expected traffic and how quickly it may grow",
];

const FAQS = [
  {
    question: "What does backend development cost?",
    answer:
      "It depends on the integrations, business rules, data and security requirements involved. [Contact us](/contact): after a scoping call you receive a free written quote with the milestones and the expected timeline.",
  },
  {
    question: "How long does backend development take?",
    answer:
      "Fixing one slow area or adding an integration is quicker than building a new platform backend, so the timeline is set from the scope and stated in the written quote. Larger backends are delivered in phases, each one putting working endpoints or jobs into production.",
  },
  {
    question: "Should we use SQL or NoSQL?",
    answer:
      "For most business systems, a relational (SQL) database such as PostgreSQL is the safer default: it enforces relationships and keeps related changes consistent. A document (NoSQL) database such as MongoDB fits data whose shape varies a lot or is read as whole documents. Many systems use both. The deciding questions are how the data is queried and how consistent it must be.",
  },
  {
    question: "Can you build the backend for our mobile app?",
    answer:
      "Yes. A mobile backend adds a few concerns to a web one: push notifications, sync for users who go offline, and API versioning, because older app versions stay installed long after a release. See [mobile app development](/mobile-app-development/mobile-development) if you need the app as well.",
  },
  {
    question: "Backend development or API development: which do we need?",
    answer:
      "If the API is the product, or the job is mainly connecting systems that already exist, see [API development and integration](/web-development/api-development). If the API is the front door to new business logic, data and jobs, that is backend development.",
  },
  {
    question: "What is the difference between frontend and backend development?",
    answer:
      "The frontend is what runs in the browser or app: screens, interactions and presentation. The backend runs on servers: it stores data, applies business rules, checks permissions and talks to other systems. The frontend asks the backend for data and actions through an API. See [frontend development](/web-development/frontend-development).",
  },
  {
    question: "How do APIs and databases work together?",
    answer:
      "The API is the backend's front door. A request arrives, the backend checks who is asking and whether they are allowed, validates the input, applies the business rules, then reads or writes the database inside a transaction where consistency matters. Clients never talk to the database directly.",
  },
  {
    question: "What are background jobs, and when do we need them?",
    answer:
      "Background jobs run work outside the user's request: sending emails, generating reports, importing files or calling slow third-party services. You need them when a task takes more than a moment or depends on a system that can fail, so the application stays responsive and the work can be retried.",
  },
  {
    question: "How do you secure a backend application?",
    answer:
      "By checking authorization on every request and object, validating input, keeping secrets out of code, encrypting data, limiting request rates, patching dependencies and logging sensitive actions. We review designs against the [OWASP API Security Top 10](https://api-security.owasp.org/editions/2023/en/0x11-t10/). No system can be guaranteed secure; the aim is to reduce risk and detect problems quickly.",
  },
  {
    question: "When should we rebuild our backend rather than improve it?",
    answer:
      "Rebuild when the platform is unsupported, when the data model no longer matches the business, or when every change causes incidents. Otherwise targeted fixes are usually cheaper. Larger replacements are best done in stages, moving one capability at a time, rather than in one big switch.",
  },
  {
    question: "Can you take over a backend another team built?",
    answer:
      "Yes. We start with a review of the code, database, infrastructure and recent incidents, then agree what to stabilize first. You can engage us as [embedded engineers](/services/it-staff-augmentation/), a [dedicated team](/services/dedicated-development-teams/) or for a defined project.",
  },
  {
    question: "Who owns the code and IP?",
    answer:
      "You do. IP in the code and infrastructure definitions is assigned to you on payment, and we recommend repositories and cloud accounts in your name with our access granted, so the backend can move to another team without a rebuild. See [how we approach security](/about/security).",
  },
  {
    question: "What happens after launch?",
    answer:
      "You choose a handover to your own team, with API and operations documentation, or [ongoing maintenance and support](/software-development/software-maintenance-support) covering monitoring, patching and dependency upgrades.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "API development and integration", href: API_PATH },
  { label: "Web application development", href: WEB_APPLICATION_PATH },
  { label: "SaaS development", href: "/software-development/saas-development" },
  { label: "Cloud migration", href: "/ai-data-cloud-development/cloud-migration" },
  { label: "DevOps services", href: "/ai-data-cloud-development/devops-services" },
  { label: "Software maintenance and support", href: "/software-development/software-maintenance-support" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Database design best practices", href: "/resources/best-practices/database-design-best-practices/" },
  { label: "API versioning strategies", href: "/resources/software-engineering/api-versioning-strategies/" },
  { label: "Monitoring and observability stack", href: "/resources/cloud-devops/monitoring-observability-stack/" },
  { label: "Finding slow APIs and database queries", href: "/blogs/web-application-performance-optimization" },
  { label: "OWASP Top 10 for business applications", href: "/resources/security-compliance/owasp-top-10-business-applications/" },
  { label: "Disaster recovery: RTO and RPO", href: "/resources/cloud-devops/disaster-recovery-rto-rpo/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const backendDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: KEYWORDS,
  alternates: { canonical: canonicalUrl(BACKEND_PATH) },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: canonicalUrl(BACKEND_PATH),
    siteName: "ClickMasters",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(BACKEND_PATH);
  const offers = SERVICES.map((x) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: x.title },
  }));
  // No FAQPage (FAQ rich results are limited to government and health sites)
  // and no rating markup (no verified review source).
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
        inLanguage: "en",
        dateModified: LAST_UPDATED,
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORGANIZATION_ID },
        about: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "Backend Development",
        alternateName: "Server-side development",
        serviceType: "Backend development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "Web Development Services", url: canonicalUrl(PILLAR_PATH) },
          { "@type": "Service", name: "Frontend Development", url: canonicalUrl(FRONTEND_PATH) },
          { "@type": "Service", name: "API Development & Integration", url: canonicalUrl(API_PATH) },
          { "@type": "Service", name: "Full-Stack Development", url: canonicalUrl("/web-development/full-stack-development") },
        ],
        hasOfferCatalog: { "@type": "OfferCatalog", name: "Backend development services", itemListElement: offers },
      },
      { ...breadcrumbJsonLd(CRUMBS), "@id": `${url}#breadcrumb` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function LinkedList({ items }: { items: LinkItem[] }) {
  return (
    <>
      {items.map((t, i) => (
        <span key={t.href}>
          {i > 0 && ", "}
          <A href={t.href}>{t.label}</A>
        </span>
      ))}
    </>
  );
}

/** The other services of the Web Development pillar, from lib/pillars.ts. */
function WebDevelopmentSiblings() {
  const items = PILLARS["web-development"].services.filter((x) => x.href !== BACKEND_PATH);
  return (
    <div className="mt-6">
      <h3 className="text-lg font-medium tracking-tight">More web development services</h3>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((x) => (
          <li key={x.href}>
            <Link href={x.href} className={`${s.cardBase} group flex h-full flex-col p-5`}>
              <span className="flex items-center justify-between gap-3 font-medium text-white/90 group-hover:text-cyan-100">
                {x.label}
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-300 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="mt-2 text-sm leading-relaxed text-white/55">{x.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BackendDevelopmentPage() {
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
              <p className={s.eyebrow}>Backend development services</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">
                {H1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                The backend decides whether an order is valid, who may see a record and what happens
                when a payment provider is down. ClickMasters is a backend development company for US
                businesses: we design and build custom server-side systems, the APIs, databases,
                business rules and background jobs, for web applications, mobile apps, SaaS products
                and portals, and improve backends that already run your business.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
                <a href="#estimate" className={s.ctaPrimary}>
                  Discuss Your Backend Requirements
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#services" className={s.ctaSecondary}>
                  See Our Backend Services
                </a>
              </div>
              <dl className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
                <div className="px-5 py-4">
                  <dt className="text-xs text-white/60">Building software since</dt>
                  <dd className="mt-1 text-2xl font-medium">{FOUNDED_YEAR}</dd>
                </div>
                <div className="px-5 py-4">
                  <dt className="text-xs text-white/60">Projects delivered</dt>
                  <dd className="mt-1 text-2xl font-medium">{PROJECTS_LABEL}</dd>
                </div>
                <div className="px-5 py-4">
                  <dt className="text-xs text-white/60">Clients served</dt>
                  <dd className="mt-1 text-2xl font-medium">{CLIENTS_LABEL}</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs text-white/55">
                Last updated <time dateTime={LAST_UPDATED}>December 28, 2026</time>
              </p>
            </div>

            <HeroFormCard formId="backend_development_hero" title="Tell us about your backend" />
          </div>

          <aside aria-labelledby="next-steps-heading" className={`${s.cardBase} mt-12 p-7 md:p-8`}>
            <p id="next-steps-heading" className="text-lg font-medium tracking-tight">
              What happens after you describe your backend
            </p>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                ["We read your brief", `We aim to reply within ${REPLY_TIME_HOURS} hours, with questions and a first view of the work.`],
                ["An honest read", "What to build, fix or leave alone, including when an existing product or a simpler option would serve you better."],
                ["A written quote", "Scope, milestones and the expected timeline for the first piece of work."],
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
              {["Permissions checked on the server", "Works with your existing systems", "IP assigned to you on payment"].map((p) => (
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
            <OnThisPage items={TOC} cta={{ label: "Book a scoping call", href: "#estimate" }} />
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
                title: "What backend development covers",
                lead: (
                  <>
                    Backend development is the server-side engineering behind an application: the data
                    and how it is stored, the business rules, who is allowed to do what, the jobs that
                    run in the background and the connections to other systems. It is one part of our{" "}
                    <A href={PILLAR_PATH}>web development services</A>. This table shows where it ends
                    and the neighbouring services begin.
                  </>
                ),
              }}
            />
            <Table caption="Backend development compared with related services" minWidth="min-w-[720px]" head={["If you need", "Service", "Scope"]}>
              {POSITIONING.map((r) => (
                <tr key={r.service.href}>
                  <th scope="row" className={rowHead}>{r.need}</th>
                  <td className={td}>
                    {r.service.href === BACKEND_PATH ? (
                      <span className="font-medium text-white/85">{r.service.label}</span>
                    ) : (
                      <A href={r.service.href}>{r.service.label}</A>
                    )}
                  </td>
                  <td className={td}>{r.scope}</td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Services */}
          <Section id="services">
            <Header
              id="services-heading"
              copy={{
                kicker: "What we deliver",
                title: "Our backend development services",
                lead: (
                  <>
                    From a new server side to a single slow endpoint. If your project is mainly an API
                    product or connecting existing systems, our{" "}
                    <A href={API_PATH}>API development and integration</A> service is the closer fit.
                  </>
                ),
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
                    <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">What you receive</p>
                    <Bullets items={item.deliverables} label={`${item.title} deliverables`} className="mt-3 text-sm text-white/60" />
                  </article>
                );
              })}
            </div>
          </Section>

          {/* Architecture */}
          <Section id="architecture">
            <Header
              id="architecture-heading"
              copy={{
                kicker: "Architecture",
                title: "Backend architecture: how a request moves through the system",
                lead: (
                  <>
                    Clear layers keep business rules testable and stop a change to the database or a
                    framework from rippling through everything. We usually start with a{" "}
                    <A href="/resources/architecture/modular-monoliths/">modular monolith</A> and split out
                    services only when one part needs to scale or release on its own (see{" "}
                    <A href="/compare/monolith-vs-microservices/">monolith vs microservices</A>). Slow or
                    unreliable work moves onto queues, which is the start of an event-driven design when
                    a system needs one.
                  </>
                ),
              }}
            />
            <Table caption="Layers of a backend and what each one does, with an order example" minWidth="min-w-[760px]" head={["Layer", "Responsibility", "Example: placing an order"]}>
              {ARCHITECTURE.map((r) => (
                <tr key={r.layer}>
                  <th scope="row" className={rowHead}>{r.layer}</th>
                  <td className={td}>{r.does}</td>
                  <td className={td}>{r.example}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/65">
              Placing an order looks simple until a payment times out or two people buy the last item. Our blog explains{" "}
              <A href="/blogs/ecommerce-checkout-architecture">how a reliable checkout handles payments, stock and orders</A>,
              following one purchase through each step.
            </p>
          </Section>

          {/* Database */}
          <Section id="database">
            <Header
              id="database-heading"
              copy={{
                kicker: "Data",
                title: "Database development and management",
                lead: "Most backend problems that reach users start in the data: a missing constraint, an unindexed query or a migration run at the wrong time. These are the decisions we make deliberately.",
              }}
            />
            <Table caption="Database development decisions and how we approach them" minWidth="min-w-[680px]" head={["Topic", "How we approach it"]}>
              {DATABASE.map((r) => (
                <tr key={r.topic}>
                  <th scope="row" className={rowHead}>{r.topic}</th>
                  <td className={td}>{r.approach}</td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* API */}
          <Section id="api">
            <Header
              id="api-heading"
              copy={{
                kicker: "APIs",
                title: "API development inside a backend",
                lead: (
                  <>
                    The API is the contract your web app, mobile app and partners build against, so it is
                    designed before it is coded. See our guide to{" "}
                    <A href="/blogs/api-first-development">API-first development</A>, and also{" "}
                    <A href="/resources/best-practices/api-design-best-practices/">API design best practices</A>{" "}
                    and <A href="/compare/graphql-vs-rest/">GraphQL vs REST</A>.
                  </>
                ),
              }}
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {API_PRACTICES.map((p) => (
                <div key={p.title} className={`${s.cardBase} p-6 md:p-7`}>
                  <h3 className="text-lg font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{p.body}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* Engineering */}
          <Section id="engineering">
            <Header
              id="engineering-heading"
              copy={{
                kicker: "Engineering",
                title: "How we build backends that stay easy to change",
                lead: "A backend usually changes far more after launch than before it. These practices keep those changes safe and affordable, whatever the stack.",
              }}
            />
            <IconCardGrid items={ENGINEERING} />
          </Section>

          {/* Security */}
          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Security",
                title: "Backend and API security",
                lead: (
                  <>
                    Several of the most serious API weaknesses are authorization mistakes, such as one customer reading
                    another&rsquo;s records by changing an ID. We review designs against the{" "}
                    <Ext href="https://api-security.owasp.org/editions/2023/en/0x11-t10/">OWASP API Security Top 10</Ext> (2023 edition)
                    and use the <Ext href="https://asvs.owasp.org/">OWASP Application Security Verification Standard</Ext>{" "}
                    as a checklist where your requirements call for it.
                  </>
                ),
              }}
            />
            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Controls we build in</h3>
                <Bullets items={SECURITY_PRACTICES} className="mt-4 text-sm text-white/60" />
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">What we do not promise</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/60">
                  No system can be guaranteed secure. The aim is to reduce risk, limit the damage of a
                  mistake and detect problems quickly. Where you need independent assurance, such as
                  a penetration test or a compliance audit, that is carried out by a separate party.
                  See <A href="/resources/security-compliance/penetration-testing-expectations/">what to expect from a penetration test</A>.
                </p>
              </div>
            </div>
          </Section>

          {/* Performance */}
          <Section id="performance">
            <Header
              id="performance-heading"
              copy={{
                kicker: "Performance",
                title: "Backend performance and scalability, measured rather than promised",
                lead: "Scalability is not a feature you buy with a framework. It comes from knowing where time is spent and removing the limits that matter for your expected load.",
              }}
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                ["Measure first", "Traces and query statistics show which requests and queries are slow. We fix those, not the ones that look slow."],
                ["Fix the common causes", "Missing indexes, repeated queries, slow work done inside requests and external calls without timeouts are among the most common causes of backend slowness."],
                ["Scale what needs it", "Stateless application servers that can run as several copies, caching, background workers and read replicas, added when load tests or real traffic show the need."],
              ].map(([title, text]) => (
                <div key={title} className={`${s.cardBase} p-6`}>
                  <h3 className="text-lg font-medium tracking-tight">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{text}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-3xl text-sm leading-relaxed text-white/55">
              Before launch we load-test at the volume you expect and agree recovery targets for backups
              (see <A href="/resources/cloud-devops/disaster-recovery-rto-rpo/">RTO and RPO</A>). Every
              system has limits; the goal is to know where yours are before your users find them.
            </p>
          </Section>

          {/* Stack */}
          <Section id="stack">
            <Header
              id="stack-heading"
              copy={{
                kicker: "Technology",
                title: "How we choose a backend technology stack",
                lead: "No framework is best for every project. We recommend a stack against these questions and record the reasoning.",
              }}
            />
            <Table caption="Questions that decide a backend technology stack" minWidth="min-w-[640px]" head={["Factor", "The question we ask"]}>
              {STACK_FACTORS.map((r) => (
                <tr key={r.factor}>
                  <th scope="row" className={rowHead}>{r.factor}</th>
                  <td className={td}>{r.question}</td>
                </tr>
              ))}
            </Table>
            <h3 className="mt-14 text-lg font-medium tracking-tight">Technologies we work with</h3>
            <Table caption="Backend technologies we work with, by layer" minWidth="min-w-[640px]" head={["Layer", "Technologies", "When we use them"]}>
              {STACK.map((r) => (
                <tr key={r.layer}>
                  <th scope="row" className={rowHead}>{r.layer}</th>
                  <td className={td}>
                    <LinkedList items={r.items} />
                  </td>
                  <td className={td}>{r.note}</td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Existing */}
          <Section id="existing">
            <Header
              id="existing-heading"
              copy={{
                kicker: "Existing systems",
                title: "Improving or replacing an existing backend",
                lead: (
                  <>
                    Most backend work starts with a system that already runs the business. We begin with
                    a review of the code, data, infrastructure and incidents, then choose the least
                    disruptive path. Larger replacements move one capability at a time, an approach based
                    on the <A href="/resources/architecture/strangler-fig-legacy-replacement/">strangler-fig pattern</A>.
                  </>
                ),
              }}
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                ["Fix in place", "The platform is supported and the data model still fits: add monitoring, fix the slowest paths and pay down the riskiest debt."],
                ["Replace in stages", "The platform is ageing or every change causes incidents: move capabilities to a new service one at a time, keeping data in sync."],
                ["Re-platform", (
                  <>
                    The system needs a new home as well as new code: plan it with{" "}
                    <A href="/ai-data-cloud-development/cloud-migration">cloud migration</A> or{" "}
                    <A href="/services/legacy-software-modernization/">legacy modernization</A>.
                  </>
                )],
              ].map(([title, text]) => (
                <div key={title as string} className={`${s.cardBase} p-6`}>
                  <h3 className="text-lg font-medium tracking-tight">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{text}</p>
                </div>
              ))}
            </div>
            <InlineCta
              label="Discuss Your Backend Requirements"
              text="Not sure whether to fix, replace or re-platform? Describe the system and what is going wrong, and we will suggest where to start."
            />
          </Section>

          {/* Evidence */}
          <Section id="work">
            <Header
              id="work-heading"
              copy={{
                kicker: "Project evidence",
                title: "Backend work in our published projects",
                lead: "Two published projects where integrations and data handling on the server carried the result. Figures are as reported on each case study page.",
              }}
            />
            <ul className="mt-12 grid gap-6 lg:grid-cols-2">
              {CASE_STUDIES.map((c) => (
                <li key={c.href}>
                  <article className={`${s.cardBase} group relative flex h-full flex-col p-7`}>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-cyan-300/25 bg-cyan-300/[0.06] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-cyan-200">
                        {c.client.split(" · ")[1]}
                      </span>
                      <span className="text-xs text-white/60">{c.client.split(" · ")[0]}</span>
                    </div>
                    <h3 className="mt-3 text-xl font-medium tracking-tight">
                      <Link href={c.href} className="after:absolute after:inset-0 after:content-[''] hover:text-cyan-100">
                        {c.title} case study
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/55">
                      <span className="text-white/75">Relevant because: </span>
                      {c.relevance}
                    </p>
                    <ul className="mt-5 space-y-2 text-sm text-white/75">
                      {c.facts.map((r) => (
                        <li key={r} className="flex gap-2.5">
                          <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300/80" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ul>
          </Section>

          {/* Process */}
          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we deliver",
                title: "How we deliver backend projects",
                lead: (
                  <>
                    The same delivery approach as every ClickMasters engagement, with version control,
                    testing, a security baseline and documentation throughout. If an off-the-shelf tool, a
                    simpler service or &ldquo;not yet&rdquo; serves you better, the scoping call says so,
                    using the <A href="/frameworks/build-vs-buy/">build-vs-buy framework</A> with your numbers.
                  </>
                ),
              }}
            />
            <ol className="mt-14 grid gap-5 md:grid-cols-2">
              {PROCESS.map((p, i) => (
                <li key={p.title} className={`${s.cardBase} flex flex-col p-6 md:p-7`}>
                  <span className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-xl font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{p.text}</p>
                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">What you receive</p>
                  <ul className="mt-3 space-y-2 text-sm text-white/65">
                    {p.outputs.map((o) => (
                      <li key={o} className="flex gap-2.5">
                        <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300/80" />
                        {o}
                      </li>
                    ))}
                  </ul>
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
                title: "What drives backend development cost",
                lead: "Integrations, business rules and data have the biggest effect on cost. Contact us and you receive a free written quote that sets out what is included, the milestones and the expected timeline.",
              }}
            />
            <div className="mt-12 grid items-start gap-8 lg:grid-cols-2">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Cost drivers</h3>
                <Bullets items={COST_DRIVERS} className="mt-4 text-sm text-white/60" />
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Plan for running costs too</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/60">
                  Hosting, databases, monitoring and third-party services grow with usage. They are
                  estimated alongside the build. A review of an existing backend is a low-risk way to
                  start and gives a realistic estimate for the rest.
                </p>
                <a href="#estimate" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-100">
                  Ask for a written quote
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Section>

          {/* Form */}
          <Section id="estimate">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300/80">
                  <span className="font-mono tracking-normal text-white/60">{String(TOC.findIndex((t) => t.id === "estimate") + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-cyan-300/40" />
                  Start a project
                </p>
                <h2 id="estimate-heading" className={h2Class}>
                  Book a backend scoping call
                </h2>
                <p className={s.lead}>
                  Tell us the goal. We aim to reply within {REPLY_TIME_HOURS} hours with questions and
                  the next step towards an honest read, a written quote and a timeline.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">Helpful to include</h3>
                <Bullets
                  items={["What the backend must do, or what is going wrong today", "The systems it connects to", "Your current stack and hosting, if any", "Expected users or volume, and any compliance needs"]}
                  className="mt-3 text-sm text-white/60"
                />
                <p className="mt-6 text-sm text-white/50">
                  Prefer to talk first? <A href="/contact">Contact us</A>.
                </p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm compact formId="backend_development_scoping" />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Backend development FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          {/* Related */}
          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related services" items={RELATED_SERVICES} />
              <LinkList title="Guides and comparisons" items={RELATED_GUIDES} />
            </div>
            <WebDevelopmentSiblings />
            <Link href={PILLAR_PATH} className={`${s.cardBase} group mt-6 flex items-center justify-between gap-4 p-6`}>
              <span>
                <span className="block text-xs uppercase tracking-[0.3em] text-white/60">Part of our practice</span>
                <span className="mt-2 block text-xl font-medium tracking-tight group-hover:text-cyan-100">
                  Web development services overview
                </span>
                <span className="mt-1 block text-sm text-white/55">
                  Web applications, frontend, backend, full-stack, e-commerce, websites and API integration.
                </span>
              </span>
              <Server aria-hidden="true" className="h-6 w-6 shrink-0 text-cyan-300" />
            </Link>
          </Section>
        </div>
      </div>

      {/* Final CTA */}
      <section aria-labelledby="final-cta-heading" className={`${wrap} pb-28 pt-8`}>
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-[#08090b] px-8 py-16 text-center md:px-16 md:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(14,165,233,0.22),transparent_70%)]" />
          <div className="relative">
            <Plug aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              Build a backend your business can rely on
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Bring the new product, the integration nobody trusts or the server that struggles every
              Monday morning. You will get an honest read on what to do first.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#estimate" className={s.ctaPrimary}>
                Discuss Your Backend Requirements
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

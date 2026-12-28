// Full-Stack Development service page (/web-development/full-stack-development).
// Supporting page of the Web Development pillar; moved from
// /services/full-stack-development (301 in next.config.ts).
// See docs/SEO-FULL-STACK-DEVELOPMENT-2026-12.md.
//
// Keyword ownership:
// - this page:  "full-stack development services" (+ full-stack development
//               company, full-stack web development, full-stack application
//               development). Angle: one team owning every layer.
// - frontend / backend pages: a single layer; web application page: the
//   product and its features; API page: APIs and system connectivity;
//   custom software: business software on any platform.
//
// Content carried over from the previous page (content/services.ts,
// wave1-generated/services/full-stack-development.md): positioning, the three
// service lines, delivery approach, "right investment" section and FAQs.
// Claims policy as for the other migrated pages: company figures from
// lib/company.ts; commitments from /about and /about/security only; no prices,
// durations, savings or guarantees; case-study facts verbatim from
// content/case-studies.ts.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  Database,
  GitBranch,
  Layers,
  Network,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Users,
  Workflow,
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

export const FULL_STACK_PATH = "/web-development/full-stack-development";
const PILLAR_PATH = "/web-development";
const WEB_APPLICATION_PATH = "/web-development/web-application-development";
const FRONTEND_PATH = "/web-development/frontend-development";
const BACKEND_PATH = "/web-development/backend-development";
const API_PATH = "/web-development/api-development";

const TITLE = "Full-Stack Development Services | ClickMasters";
const DESCRIPTION =
  "Full-stack development services: one team owning the interface, server, database, APIs and deployment of your web product, from first release onward.";
const H1 = "Full-Stack Development Services: One Team From Interface to Database";
const LAST_UPDATED = "2026-12-28";
const KEYWORDS = [
  "full-stack development services",
  "full-stack development company",
  "full-stack web development",
  "full-stack application development",
  "full-stack web developers",
];

const TOC: TocItem[] = [
  { id: "what-is", label: "What full-stack development is" },
  { id: "services", label: "Our full-stack services" },
  { id: "architecture", label: "End-to-end architecture" },
  { id: "benefits", label: "Why one team" },
  { id: "use-cases", label: "What we build" },
  { id: "process", label: "Development process" },
  { id: "stack", label: "Technology stack" },
  { id: "quality", label: "Security, speed and scale" },
  { id: "work", label: "Project evidence" },
  { id: "why-us", label: "Why ClickMasters" },
  { id: "cost", label: "What drives cost" },
  { id: "estimate", label: "Book a scoping call" },
  { id: "faq", label: "FAQs" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Web Development", path: PILLAR_PATH },
  { name: "Full-Stack Development", path: FULL_STACK_PATH },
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

// One practical example carried through every layer.
const LAYERS: { layer: string; does: string; example: string; link: LinkItem }[] = [
  {
    layer: "Frontend",
    does: "Screens, interactions and validation the user sees",
    example: "The form where a customer changes a delivery address",
    link: { label: "Frontend development", href: FRONTEND_PATH },
  },
  {
    layer: "API",
    does: "The contract between the interface and the server",
    example: "An endpoint that accepts the new address and returns the updated order",
    link: { label: "API development", href: API_PATH },
  },
  {
    layer: "Backend",
    does: "Business rules, permissions and background work",
    example: "Checks the order has not shipped, recalculates delivery cost, notifies the warehouse",
    link: { label: "Backend development", href: BACKEND_PATH },
  },
  {
    layer: "Database",
    does: "Stores data and keeps it consistent",
    example: "Updates the order and writes an audit record in one transaction",
    link: { label: "Backend development", href: BACKEND_PATH },
  },
  {
    layer: "Integrations and infrastructure",
    does: "Third-party systems, hosting, deployment and monitoring",
    example: "Sends the change to the shipping provider; alerts if that call fails",
    link: { label: "API development and integration", href: API_PATH },
  },
];

const POSITIONING: { need: string; service: LinkItem; scope: string }[] = [
  {
    need: "One team accountable for every layer of the product",
    service: { label: "Full-stack development", href: FULL_STACK_PATH },
    scope: "This page: how the work is organized across the whole stack",
  },
  {
    need: "Deciding what a browser-based product should do for its users",
    service: { label: "Web application development", href: WEB_APPLICATION_PATH },
    scope: "The product, its workflows and features",
  },
  {
    need: "Only the interface: components, accessibility, browser speed",
    service: { label: "Frontend development", href: FRONTEND_PATH },
    scope: "One layer, often alongside your own backend team",
  },
  {
    need: "Only the server: data, rules, jobs, reliability",
    service: { label: "Backend development", href: BACKEND_PATH },
    scope: "One layer, often alongside your own frontend team",
  },
  {
    need: "An API product or connections between existing systems",
    service: { label: "API development and integration", href: API_PATH },
    scope: "APIs and connectivity as the main deliverable",
  },
  {
    need: "Business software that is not only a web product",
    service: { label: "Custom software development", href: "/software-development/custom-software-development" },
    scope: "Desktop, mobile and web systems built around your organization",
  },
];

type ServiceItem = { icon: typeof Layers; title: string; body: ReactNode; deliverables: string[] };

// The previous page's three service lines first, then the work they imply.
const SERVICES: ServiceItem[] = [
  {
    icon: Layers,
    title: "End-to-end product builds with one accountable team",
    body: (
      <>
        A new web product built by one team that owns the interface, server, database, integrations
        and deployment, so nobody waits on another vendor to finish a feature. Typical results are
        portals, platforms and <A href={WEB_APPLICATION_PATH}>web applications</A>.
      </>
    ),
    deliverables: ["Working product, in your cloud account where possible", "Source code in your repositories", "Automated tests and CI/CD", "Architecture and operations documentation"],
  },
  {
    icon: Users,
    title: "Full-stack team extension",
    body: (
      <>
        Full-stack engineers who join your team and work in your codebase and rituals, taking
        features from database to interface. See{" "}
        <A href="/services/it-staff-augmentation/">IT staff augmentation</A> and{" "}
        <A href="/services/dedicated-development-teams/">dedicated development teams</A>.
      </>
    ),
    deliverables: ["Engineers who work across your stack", "Features shipped through your process", "Code reviewed and tested in your repositories", "Handover notes when the engagement ends"],
  },
  {
    icon: Rocket,
    title: "MVPs built without hand-offs",
    body: (
      <>
        A first release built by a small team that can change the screen, the API and the data model
        in the same day while you learn from early users. See{" "}
        <A href="/software-development/mvp-development">MVP development</A>.
      </>
    ),
    deliverables: ["Scoped first release", "Deployment pipeline from day one", "Feedback captured from early users", "Roadmap for the next release"],
  },
  {
    icon: Database,
    title: "Database, API and integration engineering",
    body: (
      <>
        The data model, the API the interface calls and the connections to outside systems, designed
        as one piece so a change to a record does not break a screen or a partner feed. Deeper
        server-side work is described on our <A href={BACKEND_PATH}>backend development</A> page.
      </>
    ),
    deliverables: ["Schema with versioned migrations", "Typed API contract", "Integration error handling", "Seed and test data"],
  },
  {
    icon: Workflow,
    title: "Feature development across an existing stack",
    body: "New features in a product you already run, delivered as complete slices: the screen, the API, the rules and the migration together, released behind a feature flag when that reduces risk.",
    deliverables: ["Feature slices with tests", "Database migrations", "Release notes", "Updated documentation"],
  },
  {
    icon: ShieldCheck,
    title: "Authentication, permissions and integrations",
    body: "Sign-in, single sign-on and role-based permissions enforced on the server and reflected in the interface, plus connections to the payment, CRM, ERP and identity systems your product depends on.",
    deliverables: ["Identity and permission model", "Integration map and error handling", "Authorization tests", "Audit logging"],
  },
  {
    icon: RefreshCw,
    title: "Modernization across the stack",
    body: (
      <>
        Replacing an ageing application layer by layer while it keeps running, so interface,
        API and data changes stay in step. See{" "}
        <A href="/services/legacy-software-modernization/">legacy software modernization</A>.
      </>
    ),
    deliverables: ["Code and architecture review", "Staged migration plan", "Data migration scripts", "Retirement plan for old components"],
  },
];

const BENEFITS: IconCard[] = [
  {
    icon: Network,
    title: "Fewer hand-offs",
    body: "A feature that touches the screen, the API and the database is planned, built and tested by the same people, so it is not held up between separate teams or vendors.",
  },
  {
    icon: Code2,
    title: "Consistent from database to button",
    body: (
      <>
        We usually work in <A href="/technologies/typescript/">TypeScript</A> end to end, so types,
        validation rules and naming stay consistent from the database to the interface.
      </>
    ),
  },
  {
    icon: Layers,
    title: "One architecture, decided once",
    body: "Decisions about data, APIs and rendering are made together, so the layers fit rather than being negotiated between teams after the fact.",
  },
  {
    icon: Users,
    title: "Clear ownership",
    body: "When something breaks, one team owns finding the cause, whether it is in the interface, the server or the data.",
  },
];

// Framed around why each product needs every layer to move together; the
// product-level catalogue lives on the web application page.
const USE_CASES: { title: string; text: string; link: LinkItem }[] = [
  { title: "SaaS platforms", text: "Sign-up, billing, tenant data and the admin console change together in most releases, so one team avoids cross-team scheduling on every feature.", link: { label: "SaaS development", href: "/software-development/saas-development" } },
  { title: "Business portals", text: "A portal screen is only as good as the permissions and internal data behind it; full-stack ownership keeps both honest.", link: { label: "Customer portals", href: "/solutions/customer-portal/" } },
  { title: "Dashboards and data-driven apps", text: "A slow chart is usually a query or an API shape problem. One team can fix it where it starts instead of caching around it.", link: { label: "Analytics dashboards", href: "/solutions/analytics-dashboards/" } },
  { title: "Workflow systems", text: "Approvals and status changes need the rule on the server, the state in the database and the button in the interface to agree.", link: { label: "Workflow automation", href: "/solutions/workflow-automation/" } },
  { title: "E-commerce operations", text: "Checkout, inventory and fulfilment integrations touch every layer at once.", link: { label: "E-commerce development", href: "/web-development/ecommerce-development" } },
  { title: "Offline-capable web apps", text: "Offline sync is a full-stack problem: local storage, conflict rules on the server and a clear status in the interface.", link: { label: "Progressive web apps", href: "/services/progressive-web-app-development/" } },
];

type Phase = { title: string; text: ReactNode; outputs: string[] };

const PROCESS: Phase[] = [
  {
    title: "Discovery and requirements",
    text: "Your users, workflows, existing systems and constraints documented, so the scope reflects how the business actually runs.",
    outputs: ["Scope and priorities", "Integration map", "Written quote with milestones"],
  },
  {
    title: "Architecture and technical planning",
    text: "Data model, API contracts, hosting and the main decisions written down with their trade-offs, before code.",
    outputs: ["Architecture decision records", "Data model and API contracts", "Milestone plan"],
  },
  {
    title: "UI/UX and frontend",
    text: (
      <>
        Clickable prototypes reviewed with real users, then built as reusable components. See{" "}
        <A href="/services/ui-ux-design/">UI/UX design</A>.
      </>
    ),
    outputs: ["Reviewed prototype", "Component library", "Responsive, accessible screens"],
  },
  {
    title: "Backend and database",
    text: "Business rules, permissions, background jobs and the database schema, built alongside the screens that use them.",
    outputs: ["API and business logic", "Schema and migrations", "Background jobs"],
  },
  {
    title: "Integration",
    text: "Connections to payment, identity, CRM, ERP or other systems, with retries and clear errors when they fail.",
    outputs: ["Working integrations", "Error handling and alerts", "Integration tests"],
  },
  {
    title: "Testing and quality assurance",
    text: (
      <>
        Unit, integration and end-to-end tests across the layers, plus security and load checks,
        backed by our <A href="/services/qa-software-testing/">testing practice</A>.
      </>
    ),
    outputs: ["Automated test suite", "Security findings and fixes", "Load test results"],
  },
  {
    title: "Deployment",
    text: "Releases through a pipeline, ideally into cloud accounts in your name, with monitoring in place from the first release.",
    outputs: ["Production environment", "CI/CD pipeline", "Monitoring and alerts"],
  },
  {
    title: "Maintenance and improvement",
    text: (
      <>
        A handover with documentation, or{" "}
        <A href="/software-development/software-maintenance-support">ongoing maintenance and support</A>{" "}
        with a planned improvement backlog.
      </>
    ),
    outputs: ["Handover or support plan", "Improvement backlog"],
  },
];

const STACK: { layer: string; items: LinkItem[]; note: string }[] = [
  {
    layer: "Language",
    items: [{ label: "TypeScript", href: "/technologies/typescript/" }],
    note: "Usually used end to end, so one set of types covers the whole product.",
  },
  {
    layer: "Frontend",
    items: [
      { label: "React", href: "/technologies/react/" },
      { label: "Next.js", href: "/technologies/nextjs/" },
    ],
    note: "Component-based interfaces with server rendering where pages must load fast or be indexed.",
  },
  {
    layer: "Backend",
    items: [
      { label: "Node.js", href: "/technologies/nodejs/" },
      { label: "NestJS", href: "/technologies/nestjs/" },
      { label: "Python", href: "/technologies/python/" },
      { label: "Django", href: "/technologies/django/" },
    ],
    note: "Node.js keeps one language across the stack; Python where data or AI work sits close to the product.",
  },
  {
    layer: "APIs",
    items: [
      { label: "REST", href: "/technologies/rest-api/" },
      { label: "GraphQL", href: "/technologies/graphql/" },
    ],
    note: "Chosen per product; see GraphQL vs REST on our comparison pages.",
  },
  {
    layer: "Data",
    items: [
      { label: "PostgreSQL", href: "/technologies/postgresql/" },
      { label: "MongoDB", href: "/technologies/mongodb/" },
      { label: "Redis", href: "/technologies/redis/" },
    ],
    note: "PostgreSQL for most relational data; MongoDB where documents fit better; Redis for caching and queues.",
  },
  {
    layer: "Infrastructure",
    items: [
      { label: "Docker", href: "/technologies/docker/" },
      { label: "AWS", href: "/technologies/aws/" },
      { label: "Azure", href: "/technologies/azure/" },
      { label: "Vercel", href: "/technologies/vercel/" },
    ],
    note: "Hosted ideally in cloud accounts in your name, with releases through a deployment pipeline.",
  },
];

// Facts as published on each case study page (content/case-studies.ts),
// chosen to show several layers built together. The web application,
// frontend and backend pages use other facts from these projects.
const CASE_STUDIES = [
  {
    title: "Fleet management platform",
    client: "Regional logistics company · Logistics",
    href: "/case-studies/logistics-fleet-management-platform/",
    relevance: "Three applications for three audiences, built on one platform",
    facts: [
      "Driver app, dispatch dashboard and customer portal",
      "React, React Native and Next.js on Node.js and Python, with PostgreSQL, MongoDB and Redis",
      "Driver settlement cut from 14 days to 3 days",
    ],
  },
  {
    title: "E-commerce operations platform",
    client: "D2C consumer goods brand · E-commerce",
    href: "/case-studies/ecommerce-ops-platform/",
    relevance: "Interfaces, integrations and one source of inventory data built together",
    facts: [
      "One operations platform in place of 14 disjointed apps",
      "Next.js and React, Node.js, PostgreSQL and Redis on AWS",
      "Order fulfillment time cut from 3 days to 12 hours",
    ],
  },
];

// End-to-end architecture decisions a full-stack team makes once, for every layer.
const ARCHITECTURE: { decision: string; options: string; approach: ReactNode }[] = [
  {
    decision: "Application shape",
    options: "Modular monolith, or separate services",
    approach: (
      <>
        Usually one deployable application with clear internal modules; a part becomes its own service
        only when it needs to scale or release on its own. See{" "}
        <A href="/compare/monolith-vs-microservices/">monolith vs microservices</A>.
      </>
    ),
  },
  {
    decision: "Codebase layout",
    options: "One repository for interface and server, or separate repositories",
    approach: "One repository when the same team owns both sides, so a feature is one change with one review; separate repositories when other teams or clients consume the API independently.",
  },
  {
    decision: "Shared types and validation",
    options: "Defined once and shared, or duplicated on each side",
    approach: "Request and response shapes and validation rules defined once and used by both the interface and the server, so a renamed field fails the build instead of failing in production.",
  },
  {
    decision: "API style",
    options: "REST or GraphQL",
    approach: (
      <>
        REST by default; GraphQL where many screens need very different shapes of the same data. See{" "}
        <A href="/compare/graphql-vs-rest/">GraphQL vs REST</A>.
      </>
    ),
  },
  {
    decision: "Rendering",
    options: "Server-rendered, static or client-rendered, per route",
    approach: "Public pages that must load fast or be indexed are rendered on the server or ahead of time; screens behind a login can render in the browser.",
  },
  {
    decision: "Data",
    options: "Relational, document, or both",
    approach: "A relational database for most business records, a document store where records vary in shape, with schema migrations versioned alongside the code.",
  },
  {
    decision: "Release",
    options: "Layers deployed separately, or together",
    approach: "One pipeline that tests and releases the interface, the API and the database migration in a safe order, with separate staging and production environments.",
  },
];

// What each layer contributes to security, speed and growth.
const QUALITY: { layer: string; security: string; performance: string; scaling: string }[] = [
  {
    layer: "Interface",
    security: "No secrets in browser code; output encoding; a Content Security Policy",
    performance: "Only the code each screen needs; sized images; fewer round trips",
    scaling: "Static assets served from a CDN",
  },
  {
    layer: "API",
    security: "Authentication on every request; input validated on the server; rate limits",
    performance: "Pagination and responses shaped for the screens that use them",
    scaling: "Stateless instances that can run in parallel",
  },
  {
    layer: "Business logic",
    security: "Permission checks on every record, not only on the screen",
    performance: "Slow work such as imports, reports and emails moved to background jobs",
    scaling: "Queues absorb bursts instead of failing requests",
  },
  {
    layer: "Database",
    security: "Least-privilege access, encryption at rest, tested backups",
    performance: "Indexes and query plans checked against real data volumes",
    scaling: "Caching, connection pooling and read replicas where measurements show the need",
  },
  {
    layer: "Infrastructure",
    security: "Secrets in a managed store; dependency scanning and patching",
    performance: "Monitoring of response times and errors from the first release",
    scaling: "Capacity added where monitoring and load tests point",
  },
];

// Commitments as published on /about and /about/security.
const WHY_US: { title: string; text: ReactNode }[] = [
  { title: `Building software since ${FOUNDED_YEAR}`, text: `${PROJECTS_LABEL} projects delivered for ${CLIENTS_LABEL} clients.` },
  { title: "A free, written quote", text: "What is included, the milestones and the expected timeline, before you commit." },
  { title: "An NDA when you need one", text: "Signed before detailed requirements are discussed, if your idea is confidential." },
  {
    title: "Your code and IP",
    text: (
      <>
        IP assigned to you on payment, with repositories and cloud accounts in your name where possible. See{" "}
        <A href="/about/security">how we approach security</A>.
      </>
    ),
  },
  { title: "Honest routing", text: "If an off-the-shelf tool or a smaller engagement serves you better, the scoping call says so." },
];

const COST_DRIVERS = [
  "Number of user roles, workflows and screens",
  "Integrations and the quality of the systems behind them",
  "Data migration from existing tools",
  "Security, compliance and accessibility requirements",
  "Whether you need a project team or engineers joining your own team",
  "Expected users and how quickly they may grow",
];

const FAQS = [
  {
    question: "What is full-stack development?",
    answer:
      "Full-stack development is building every layer of an application: the interface users see, the API it calls, the server-side business logic, the database, and the integrations and infrastructure around them. A full-stack team can deliver a feature end to end instead of splitting it between frontend and backend groups.",
  },
  {
    question: "Is one full-stack team better than separate frontend and backend teams?",
    answer:
      "Often, for products where most features touch several layers, because hand-offs disappear and one team owns the result. Separate specialists can be the better choice for very large systems, or when one layer is unusually demanding, such as an accessibility-critical interface or a high-volume data platform. See [frontend development](/web-development/frontend-development) and [backend development](/web-development/backend-development).",
  },
  {
    question: "What is the difference between full-stack development and web application development?",
    answer:
      "Web application development describes the product: what it does for its users and which workflows it supports. Full-stack development describes how the engineering is organized: one team working across the interface, server, database and integrations. Most web applications we build are delivered full-stack; see [web application development](/web-development/web-application-development) for the product view.",
  },
  {
    question: "How do you choose an architecture for a full-stack application?",
    answer:
      "We start from the simplest shape that fits: usually one application with clear modules, one database and one release pipeline. Services are split out only when a part needs to scale or ship independently. The decisions and their trade-offs are written down before build, so a future team can see why. See [monolith vs microservices](/compare/monolith-vs-microservices/).",
  },
  {
    question: "Which technology stack do you use?",
    answer:
      "Usually TypeScript with React and Next.js on the frontend, Node.js or Python on the backend and PostgreSQL for data, hosted on AWS, Azure or Vercel. Named stacks such as MERN (MongoDB, Express, React, Node.js) or MEAN (the same with Angular) are options rather than defaults: we choose by your team's skills, the data you store and the systems you already run, and record why.",
  },
  {
    question: "Can a full-stack application scale as we grow?",
    answer:
      "Yes, when it is designed for the load you expect and measured as it grows. Because one team owns every layer, a bottleneck can be fixed where it actually is, in a query, an API or the interface, rather than argued over between teams. Load testing runs before release, and caching, background jobs or extra capacity are added where measurements show the need.",
  },
  {
    question: "Can a full-stack team work on our existing product and alongside our developers?",
    answer:
      "Yes. Full-stack engineers can take complete features through your existing codebase, from the database migration to the screen, either [embedded in your team](/services/it-staff-augmentation/) or as a [dedicated team](/services/dedicated-development-teams/). An onboarding plan for your codebase comes first.",
  },
  {
    question: "What does full-stack development cost?",
    answer:
      "Cost follows scope: the number of user roles and workflows, the integrations, the data to migrate and whether you need a project team or engineers joining yours. [Contact us](/contact): after a scoping call you receive a free written quote with what is included, the milestones and the expected timeline.",
  },
  {
    question: "How long does a full-stack project take?",
    answer:
      "It depends on scope, and the timeline is part of the written quote. Larger products are delivered in phases, each one releasing working features across every layer rather than finishing the frontend or backend first.",
  },
  {
    question: "Who owns the code and IP?",
    answer:
      "You do. IP across every layer is assigned to you on payment, including work by every contributor, and we recommend that repositories and cloud accounts are in your name with our access granted. See [how we approach security](/about/security).",
  },
  {
    question: "What happens after launch?",
    answer:
      "You choose a handover to your own team, with handover documentation, or [ongoing maintenance and support](/software-development/software-maintenance-support) from the same team that built every layer.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Web application development", href: WEB_APPLICATION_PATH },
  { label: "API development and integration", href: API_PATH },
  { label: "E-commerce development", href: "/web-development/ecommerce-development" },
  { label: "Progressive web app development", href: "/services/progressive-web-app-development/" },
  { label: "Dedicated development teams", href: "/services/dedicated-development-teams/" },
  { label: "Software maintenance and support", href: "/software-development/software-maintenance-support" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Monolith vs microservices", href: "/compare/monolith-vs-microservices/" },
  { label: "GraphQL vs REST", href: "/compare/graphql-vs-rest/" },
  { label: "Staff augmentation vs dedicated team vs outsourcing", href: "/resources/hiring-developers/staff-augmentation-vs-dedicated-team-vs-outsourcing/" },
  { label: "Onboarding an external team to your codebase", href: "/resources/hiring-developers/onboarding-external-dev-team-codebase/" },
  { label: "Feature flags", href: "/resources/software-engineering/feature-flags/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const fullStackDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: KEYWORDS,
  alternates: { canonical: canonicalUrl(FULL_STACK_PATH) },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: canonicalUrl(FULL_STACK_PATH),
    siteName: "ClickMasters",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(FULL_STACK_PATH);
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
        name: "Full-Stack Development",
        alternateName: "Full-stack web development",
        serviceType: "Full-stack development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "Web Development Services", url: canonicalUrl(PILLAR_PATH) },
          { "@type": "Service", name: "Frontend Development", url: canonicalUrl(FRONTEND_PATH) },
          { "@type": "Service", name: "Backend Development", url: canonicalUrl(BACKEND_PATH) },
          { "@type": "Service", name: "Web Application Development", url: canonicalUrl(WEB_APPLICATION_PATH) },
        ],
        hasOfferCatalog: { "@type": "OfferCatalog", name: "Full-stack development services", itemListElement: offers },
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
  const items = PILLARS["web-development"].services.filter((x) => x.href !== FULL_STACK_PATH);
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

export function FullStackDevelopmentPage() {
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
              <p className={s.eyebrow}>Full-stack development services</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">
                {H1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                When one team owns the interface, the server, the database and the release pipeline,
                a feature moves from idea to production without waiting between departments or
                vendors. ClickMasters is a full-stack development company for US businesses: we build
                new web applications end to end, add engineers who work across your existing stack,
                and tell you plainly when a smaller or simpler option serves you better.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
                <a href="#estimate" className={s.ctaPrimary}>
                  Start Your Full-Stack Project
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#services" className={s.ctaSecondary}>
                  See Our Full-Stack Services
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

            <HeroFormCard formId="full_stack_development_hero" title="Tell us about your product" />
          </div>

          <aside aria-labelledby="next-steps-heading" className={`${s.cardBase} mt-12 p-7 md:p-8`}>
            <p id="next-steps-heading" className="text-lg font-medium tracking-tight">
              From first message to a full-stack plan
            </p>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                ["We read your brief", `We aim to reply within ${REPLY_TIME_HOURS} hours, with questions and a first view of the work.`],
                ["An honest read", "Whether you need a full project team, engineers joining your team, or something smaller."],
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
              {["One team accountable for every layer", "Works with your existing systems", "IP assigned to you on payment"].map((p) => (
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
                title: "What full-stack development is, and how the layers work together",
                lead: (
                  <>
                    Full-stack web development is engineering every layer of a web product, frontend and
                    backend, as one piece of work. It is not two services bolted together: a full-stack
                    engineer knows how a change on one layer affects the others. Here is one everyday feature, a customer changing a
                    delivery address, followed through the stack. It is one part of our{" "}
                    <A href={PILLAR_PATH}>web development services</A>.
                  </>
                ),
              }}
            />
            <Table caption="The layers of a full-stack application, with one feature followed through each" minWidth="min-w-[760px]" head={["Layer", "What it does", "In the example", "Specialist service"]}>
              {LAYERS.map((r) => (
                <tr key={r.layer}>
                  <th scope="row" className={rowHead}>{r.layer}</th>
                  <td className={td}>{r.does}</td>
                  <td className={td}>{r.example}</td>
                  <td className={td}>
                    <A href={r.link.href}>{r.link.label}</A>
                  </td>
                </tr>
              ))}
            </Table>
            <h3 className="mt-14 text-lg font-medium tracking-tight">Which service fits your project</h3>
            <Table caption="Full-stack development compared with related services" minWidth="min-w-[720px]" head={["If you need", "Service", "Scope"]}>
              {POSITIONING.map((r) => (
                <tr key={r.service.href}>
                  <th scope="row" className={rowHead}>{r.need}</th>
                  <td className={td}>
                    {r.service.href === FULL_STACK_PATH ? (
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
                title: "Our full-stack development services",
                lead: "Whether you need a whole product or engineers inside your team, the work covers the interface, the API, the database and the release pipeline. Each card lists what you receive.",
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
                title: "End-to-end application architecture, decided once",
                lead: "In full-stack application development the big decisions cut across every layer, so they are made together and written down before build. These are the ones that shape most projects.",
              }}
            />
            <Table caption="Architecture decisions that span the whole application" minWidth="min-w-[760px]" head={["Decision", "Options", "How we usually decide"]}>
              {ARCHITECTURE.map((r) => (
                <tr key={r.decision}>
                  <th scope="row" className={rowHead}>{r.decision}</th>
                  <td className={td}>{r.options}</td>
                  <td className={td}>{r.approach}</td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Benefits */}
          <Section id="benefits">
            <Header
              id="benefits-heading"
              copy={{
                kicker: "Benefits",
                title: "Why one team across the whole stack",
                lead: "The value is coordination, not a single person who knows everything.",
              }}
            />
            <IconCardGrid items={BENEFITS} />
            <div className={`${s.cardBase} mt-8 p-7`}>
              <h3 className="text-lg font-medium tracking-tight">When separate specialists are the better choice</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                Very large systems, or products where one layer is unusually demanding, such as an
                interface with strict accessibility requirements or a high-volume data platform,
                often benefit from dedicated <A href={FRONTEND_PATH}>frontend</A> or{" "}
                <A href={BACKEND_PATH}>backend</A> specialists. We will say so in the scoping call.
                If an off-the-shelf tool serves you better, the{" "}
                <A href="/frameworks/build-vs-buy/">build-vs-buy framework</A> shows it with your numbers.
              </p>
            </div>
          </Section>

          {/* Use cases */}
          <Section id="use-cases">
            <Header
              id="use-cases-heading"
              copy={{
                kicker: "Use cases",
                title: "What we build with full-stack teams",
                lead: "Products where most features touch several layers at once.",
              }}
            />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {USE_CASES.map((u) => (
                <li key={u.title} className={`${s.cardBase} flex flex-col p-6`}>
                  <h3 className="text-lg font-medium tracking-tight">{u.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{u.text}</p>
                  <p className="mt-auto pt-4 text-sm">
                    <A href={u.link.href}>{u.link.label}</A>
                  </p>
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
                title: "Our full-stack development process",
                lead: (
                  <>
                    Eight stages, with milestones you approve before build and regular demos of working
                    software. Version control, testing, a security baseline and documentation run
                    throughout. Read more about <A href="/process">how we run projects</A>.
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
            <InlineCta
              label="Start Your Full-Stack Project"
              text="Have a product idea or a backlog that touches every layer? Tell us what it needs to do and we will come back with questions, a first view of the architecture and the next step."
            />
          </Section>

          {/* Stack */}
          <Section id="stack">
            <Header
              id="stack-heading"
              copy={{
                kicker: "Technology",
                title: "Our full-stack technology stack",
                lead: (
                  <>
                    Our usual starting point, changed when your team or systems point elsewhere. See{" "}
                    <A href="/compare/graphql-vs-rest/">GraphQL vs REST</A> and{" "}
                    <A href="/compare/nextjs-vs-react/">Next.js vs React</A>.
                  </>
                ),
              }}
            />
            <Table caption="Technologies we use for full-stack development, by layer" minWidth="min-w-[640px]" head={["Layer", "Technologies", "How we use them"]}>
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

          {/* Quality */}
          <Section id="quality">
            <Header
              id="quality-heading"
              copy={{
                kicker: "Across every layer",
                title: "Security, performance and scalability across the stack",
                lead: (
                  <>
                    A fix in one layer can move a problem to another: a cache in the API hides a slow
                    query until the cache misses, and a hidden button is not a permission check. So each
                    concern is designed for in every layer, and measured rather than promised. Our
                    security practices are described on <A href="/about/security">how we approach security</A>,
                    and API risks are checked against the{" "}
                    <Ext href="https://api-security.owasp.org/editions/2023/en/0x11-t10/">OWASP API Security Top 10</Ext>.
                  </>
                ),
              }}
            />
            <Table caption="Security, performance and scalability by layer" minWidth="min-w-[860px]" head={["Layer", "Security", "Performance", "Scalability"]}>
              {QUALITY.map((r) => (
                <tr key={r.layer}>
                  <th scope="row" className={rowHead}>{r.layer}</th>
                  <td className={td}>{r.security}</td>
                  <td className={td}>{r.performance}</td>
                  <td className={td}>{r.scaling}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-8 max-w-3xl text-sm leading-relaxed text-white/60">
              No system can be guaranteed secure or infinitely scalable. What we commit to is a written
              list of the risks considered, load testing before release, and monitoring that shows when
              a layer needs attention.
            </p>
          </Section>

          {/* Evidence */}
          <Section id="work">
            <Header
              id="work-heading"
              copy={{
                kicker: "Project evidence",
                title: "Full-stack projects we have delivered",
                lead: "Two published projects where interfaces, servers, data and integrations were built together. Figures are as reported on each case study page.",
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

          {/* Why us */}
          <Section id="why-us">
            <Header
              id="why-us-heading"
              copy={{
                kicker: "Why ClickMasters",
                title: "Why work with ClickMasters on full-stack projects",
                lead: "Facts and commitments we can stand behind, rather than adjectives.",
              }}
            />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_US.map((w) => (
                <li key={w.title} className={`${s.cardBase} p-6`}>
                  <h3 className="text-lg font-medium tracking-tight">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{w.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          {/* Cost */}
          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budgeting",
                title: "What drives full-stack development cost",
                lead: "Full-stack cost follows the number of workflows and integrations far more than the size of the team. After a scoping call you receive a free written quote with what is included, the milestones and the expected timeline.",
              }}
            />
            <div className="mt-12 grid items-start gap-8 lg:grid-cols-2">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Cost drivers</h3>
                <Bullets items={COST_DRIVERS} className="mt-4 text-sm text-white/60" />
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Project team or team extension</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/60">
                  A project team is quoted on scope and milestones. Engineers joining your team are
                  planned by role and duration. Our{" "}
                  <A href="/resources/hiring-developers/staff-augmentation-vs-dedicated-team-vs-outsourcing/">engagement model comparison</A>{" "}
                  explains the trade-offs.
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
                  Book a full-stack scoping call
                </h2>
                <p className={s.lead}>
                  Tell us the goal. We aim to reply within {REPLY_TIME_HOURS} hours with questions and
                  the next step towards an honest read, a written quote and a timeline.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">Helpful to include</h3>
                <Bullets
                  items={["What the product must do, and for whom", "Whether you need a project team or engineers for your team", "Existing code, systems and integrations", "Your target date and any compliance needs"]}
                  className="mt-3 text-sm text-white/60"
                />
                <p className="mt-6 text-sm text-white/50">
                  Prefer to talk first? <A href="/contact">Contact us</A>.
                </p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm compact formId="full_stack_development_scoping" />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Full-stack development FAQs" }} />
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
              <Database aria-hidden="true" className="h-6 w-6 shrink-0 text-cyan-300" />
            </Link>
          </Section>
        </div>
      </div>

      {/* Final CTA */}
      <section aria-labelledby="final-cta-heading" className={`${wrap} pb-28 pt-8`}>
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-[#08090b] px-8 py-16 text-center md:px-16 md:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(14,165,233,0.22),transparent_70%)]" />
          <div className="relative">
            <GitBranch aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              One team, from the first screen to the database
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Bring the new product, the feature backlog or the application that needs a team who can
              change every layer. You will get an honest read on what to build first.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#estimate" className={s.ctaPrimary}>
                Start Your Full-Stack Project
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

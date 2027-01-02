// Custom Software Development service page
// (/software-development/custom-software-development). Supporting page of the
// Software Development pillar: the pillar targets the broad "software
// development services" intent; this page targets the commercial
// "custom software development company / services" intent.
//
// Design comes from the pillar building blocks in LongFormPillar so the two
// pages look like one practice. Every href is an existing route; every figure
// is either a published company figure (lib/company.ts, confirmed by the
// business) or quoted from a published page on this site (case studies). No
// prices are shown (business decision 2026-12-23: quote CTA only). Nothing here
// invents a client, statistic or certification.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Blocks,
  Bot,
  Boxes,
  Building2,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Cloud,
  Database,
  FileSpreadsheet,
  Gauge,
  GitBranch,
  KeyRound,
  Layers,
  Lock,
  MonitorSmartphone,
  Plug,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Store,
  TestTube2,
  TrendingUp,
  Unplug,
  Users,
  Workflow,
} from "lucide-react";
import { canonicalUrl } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import {
  CLIENTS_LABEL,
  FOUNDED_YEAR,
  PROJECTS_LABEL,
  REPLY_TIME_HOURS,
} from "@/lib/company";
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  breadcrumbJsonLd,
  serializeJsonLd,
  websiteJsonLd,
  type Crumb,
} from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ContactForm } from "@/app/contact/contact-form";
import { OnThisPage, type TocItem } from "./OnThisPage";
import { SoftwareDevelopmentSiblings } from "./ServicePageParts";
import {
  A,
  Bullets,
  IconCardGrid,
  LinkList,
  pillarStyles as s,
  type IconCard,
  type LinkItem,
} from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const CUSTOM_SOFTWARE_PATH = "/software-development/custom-software-development";

const TITLE = "Custom Software Development Company | ClickMasters";
const DESCRIPTION =
  "Custom software development company for US businesses: discovery, architecture, secure engineering and integrations. Free written quote; you own the code.";
const H1 = "Custom Software Development Company Built Around How Your Business Works";
/** Date this page's content was last revised (WebPage.dateModified). */
const LAST_UPDATED = "2026-12-23";
// Meta keywords are ignored by Google but read by some other engines and
// internal site search; kept to the page's mapped keywords, not stuffed.
const KEYWORDS = [
  "custom software development company",
  "custom software development services",
  "bespoke software development",
  "custom business software",
  "custom software vs off-the-shelf",
  "custom software development process",
  "custom software development cost",
];

/** Sections listed in the "On this page" bar; ids match the <Section> ids below. */
const TOC: TocItem[] = [
  { id: "what-is", label: "When custom software pays off" },
  { id: "problems", label: "Problems it solves" },
  { id: "services", label: "Our services" },
  { id: "types", label: "Types of software" },
  { id: "who", label: "Who we build for" },
  { id: "process", label: "Development process" },
  { id: "engineering", label: "Engineering standards" },
  { id: "stack", label: "Technology stack" },
  { id: "compare", label: "Custom vs off-the-shelf" },
  { id: "cost", label: "Cost and engagement" },
  { id: "work", label: "Case studies" },
  { id: "choose", label: "Choosing a partner" },
  { id: "why-custom", label: "Why custom software" },
  { id: "consulting", label: "Software consulting" },
  { id: "estimate", label: "Request an estimate" },
  { id: "faq", label: "FAQs" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Software Development", path: "/software-development" },
  { name: "Custom Software Development", path: CUSTOM_SOFTWARE_PATH },
];

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const BUILD_SIGNALS = [
  "The process is how you win work or serve customers better than competitors",
  "Your team runs core operations across spreadsheets, email and re-keyed data",
  "Per-seat SaaS fees are climbing faster than the value the tool delivers",
  "You need several systems to share one accurate record in real time",
  "Compliance or audit rules require controls a packaged tool cannot enforce",
];

const BUY_SIGNALS = [
  "The process is standard (payroll, email, basic accounting) and not a differentiator",
  "A mature product covers most of the workflow with configuration alone",
  "You need it running in weeks and can accept the vendor's way of working",
  "Nobody will own the software's roadmap once it is live",
];

const PROBLEMS: IconCard[] = [
  {
    icon: FileSpreadsheet,
    title: "Operations that live in spreadsheets",
    body: (
      <>
        Version conflicts, formulas only one person understands and no audit trail. We replace
        them with a system of record that keeps the familiar views. See{" "}
        <A href="/blog/migrating-spreadsheets-to-custom-software/">how a spreadsheet migration works</A>.
      </>
    ),
  },
  {
    icon: Unplug,
    title: "Systems that do not talk to each other",
    body: (
      <>
        Orders in one tool, invoices in another, stock in a third. Integration work connects
        them through APIs so data is entered once; our{" "}
        <A href="/resources/digital-transformation/integration-middleware-ipaas-vs-custom/">iPaaS vs custom integration guide</A>{" "}
        explains when each approach fits.
      </>
    ),
  },
  {
    icon: Workflow,
    title: "Approvals and hand-offs lost in email",
    body: (
      <>
        Rules-based routing, reminders and status tracking turn informal hand-offs into a
        process you can measure, the core of{" "}
        <A href="/solutions/workflow-automation/">workflow automation software</A>.
      </>
    ),
  },
  {
    icon: TrendingUp,
    title: "A tool you have outgrown",
    body: (
      <>
        A product that fit at 10 people often fails at 100: missing integrations, rigid
        workflows and licence costs that scale with headcount. We replace it, or build around
        it where replacing would waste a working investment.
      </>
    ),
  },
  {
    icon: RefreshCw,
    title: "Legacy software nobody wants to touch",
    body: (
      <>
        Ageing systems hold years of business rules but are slow to change and hard to staff.{" "}
        <A href="/services/legacy-software-modernization/">Legacy software modernization</A>{" "}
        keeps the logic and replaces the risk in stages.
      </>
    ),
  },
  {
    icon: Store,
    title: "Customer experiences you cannot configure",
    body: (
      <>
        Customers judge you on quoting, onboarding, self-service and portals. A{" "}
        <A href="/solutions/customer-portal/">custom customer portal</A>{" "}
        lets you design that customer experience yourself instead of renting someone else&rsquo;s.
      </>
    ),
  },
];

type ServiceItem = {
  icon: typeof Layers;
  title: string;
  href: string;
  linkText: string;
  body: ReactNode;
  deliverables: string[];
};

const SERVICES: ServiceItem[] = [
  {
    icon: ClipboardList,
    title: "Discovery and requirements engineering",
    href: "/resources/product-management/product-discovery-validating/",
    linkText: "Read our product discovery guide",
    body: "Interviews with the people who do the work, workflow mapping and a review of the systems you already run. Discovery turns an idea into a specification precise enough to price, so the quote that follows means something.",
    deliverables: [
      "Requirements and user-role matrix",
      "Clickable prototype of key screens",
      "Architecture outline and integration list",
      "Phased roadmap with a written quote",
    ],
  },
  {
    icon: Layers,
    title: "Custom business application development",
    href: "/web-development/web-application-development",
    linkText: "Explore web application development",
    body: "Browser-based applications for operations, sales, finance and service teams, engineered with a typed frontend, a tested backend and a database designed around your data rather than a generic schema.",
    deliverables: [
      "Production application with admin console",
      "Role-based access and audit trail",
      "Automated test suite and CI pipeline",
      "Technical and user documentation",
    ],
  },
  {
    icon: Plug,
    title: "API development and system integration",
    href: "/web-development/api-development",
    linkText: "See API development and integration",
    body: "Connecting your software to accounting, CRM, e-commerce, payment, logistics and identity platforms through documented APIs, with retries, monitoring and clear ownership of each data field.",
    deliverables: [
      "Versioned REST or GraphQL API",
      "Integration map and data-ownership rules",
      "Error handling, retries and alerts",
      "API documentation for your team",
    ],
  },
  {
    icon: Workflow,
    title: "Business process automation",
    href: "/solutions/business-process-automation/",
    linkText: "Learn about business process automation",
    body: "Approvals, document generation, notifications and data syncs that run on rules instead of reminders, designed so staff can see and override each automated step.",
    deliverables: [
      "Mapped current and target process",
      "Rules engine or workflow configuration",
      "Exception queues for human review",
      "Before-and-after time measurements",
    ],
  },
  {
    icon: BarChart3,
    title: "Data, reporting and dashboards",
    href: "/solutions/analytics-dashboards/",
    linkText: "View analytics dashboard development",
    body: "Reporting built on clean, joined data instead of manual exports, with dashboards that refresh on their own and definitions everyone agrees on.",
    deliverables: [
      "Data model and metric definitions",
      "Automated pipelines from source systems",
      "Role-specific dashboards",
      "Exports and scheduled reports",
    ],
  },
  {
    icon: Bot,
    title: "AI features inside business software",
    href: "/services/ai-application-development/",
    linkText: "Explore AI application development",
    body: "Document extraction, classification, search and assistants added where they remove real work, with human review on decisions that matter and costs tracked per request.",
    deliverables: [
      "Use-case shortlist with expected savings",
      "Evaluation set to measure accuracy",
      "Guardrails and human-in-the-loop review",
      "Usage and cost monitoring",
    ],
  },
  {
    icon: MonitorSmartphone,
    title: "Mobile and desktop companions",
    href: "/services/mobile-app-development/",
    linkText: "See mobile app development",
    body: (
      <>
        Field teams, drivers and technicians often need an app that works offline and syncs
        later. We add iOS and Android apps, or{" "}
        <A href="/software-development/desktop-application-development">desktop applications</A> for
        hardware and offline work, on the same backend.
      </>
    ),
    deliverables: [
      "Cross-platform or native app",
      "Offline storage and sync rules",
      "Push notifications and device features",
      "Store or managed-device release",
    ],
  },
  {
    icon: RefreshCw,
    title: "Application modernization and rebuilds",
    href: "/services/legacy-software-modernization/",
    linkText: "Explore legacy modernization",
    body: (
      <>
        Application modernization replaces an ageing system one module at a time, so the
        business keeps running while the old code is retired. Engineers know this approach as
        the{" "}
        <A href="/resources/architecture/strangler-fig-legacy-replacement/">strangler fig pattern</A>.
      </>
    ),
    deliverables: [
      "Code and data audit of the current system",
      "Migration plan with rollback points",
      "Rehearsed data migration",
      "Decommission plan for the old system",
    ],
  },
];

const SOFTWARE_TYPES: (LinkItem & { text: string })[] = [
  { label: "Custom ERP software", href: "/solutions/erp-development/", text: "Finance, inventory, purchasing and production in one system sized to your operation." },
  { label: "Custom CRM software", href: "/solutions/crm-development/", text: "Pipeline, account history and follow-ups modeled on how your team actually sells." },
  { label: "Inventory management", href: "/solutions/inventory-management-system/", text: "Stock levels, locations and reorder rules that stay accurate across channels." },
  { label: "Warehouse management", href: "/solutions/warehouse-management-system/", text: "Receiving, picking, packing and shipping workflows with scanner support." },
  { label: "HRMS software", href: "/solutions/hrms-development/", text: "Employee records, leave, onboarding and approvals for your policies." },
  { label: "Accounting software", href: "/solutions/accounting-software/", text: "Ledgers, invoicing and reconciliation for rules standard packages cannot express." },
  { label: "Customer portals", href: "/solutions/customer-portal/", text: "Self-service ordering, documents, tickets and account status for clients." },
  { label: "Employee portals", href: "/solutions/employee-portal/", text: "One place for internal tools, requests, policies and team information." },
  { label: "Vendor portals", href: "/solutions/vendor-portal/", text: "Supplier onboarding, purchase orders, invoices and compliance documents." },
  { label: "Field service management", href: "/solutions/field-service-management/", text: "Scheduling, dispatch, job records and mobile apps for technicians." },
  { label: "Document management", href: "/solutions/document-management-system/", text: "Versioned, searchable files with permissions and retention rules." },
  { label: "BI dashboards", href: "/solutions/bi-dashboards/", text: "Leadership reporting built on joined data from every core system." },
];

const AUDIENCES: IconCard[] = [
  {
    icon: Rocket,
    title: "Startups and new products",
    body: (
      <>
        Cut scope to the smallest release that tests your riskiest assumption, then build it on
        an architecture that can grow. Start with{" "}
        <A href="/software-development/mvp-development">MVP development</A>, or{" "}
        <A href="/software-development/saas-development">SaaS development</A> when you will sell the
        software to many customers.
      </>
    ),
  },
  {
    icon: Users,
    title: "Small and growing businesses",
    body: (
      <>
        Usually one costly manual process or a tool you have outgrown. A focused first release
        keeps the investment proportionate; our{" "}
        <A href="/resources/how-to/how-to-migrate-from-spreadsheets-to-custom-software/">spreadsheet migration guide</A>{" "}
        shows what that looks like.
      </>
    ),
  },
  {
    icon: Boxes,
    title: "Mid-market companies",
    body: (
      <>
        Several departments, several systems and data that disagrees between them. The work is
        mostly integration, permissions and reporting, delivered in phases so each team adopts
        it in turn.
      </>
    ),
  },
  {
    icon: Building2,
    title: "Enterprises",
    body: (
      <>
        Single sign-on, audit requirements, security reviews and change management across many
        teams. See{" "}
        <A href="/software-development/enterprise-software-development">enterprise software development</A>{" "}
        for how we handle multi-department platforms.
      </>
    ),
  },
];

const INDUSTRIES: (LinkItem & { text: string })[] = [
  { label: "Healthcare", href: "/industries/healthcare/", text: "Patient portals, scheduling and clinical workflows built with privacy, access control and interoperability in mind." },
  { label: "FinTech and finance", href: "/industries/fintech/", text: "Lending, payments and ledger systems where accuracy and audit trails come first." },
  { label: "Logistics", href: "/industries/logistics/", text: "Dispatch, tracking, driver apps and settlement, like our fleet platform case study." },
  { label: "E-commerce and retail", href: "/industries/ecommerce/", text: "Order, inventory and fulfillment systems that sit between storefronts and marketplaces." },
  { label: "Manufacturing", href: "/industries/manufacturing/", text: "Production planning, quality and maintenance records connected to ERP." },
  { label: "Professional services", href: "/industries/professional-services/", text: "Client portals, resource planning, time tracking and billing." },
];

type Phase = { title: string; duration?: string; text: string; outputs: string[]; you: string };

const PROCESS: Phase[] = [
  {
    title: "Discovery and requirements",
    duration: "Typically 1–3 weeks",
    text: "We interview the people who will use, run and pay for the software, map today's workflow, review existing systems and data, and agree how success will be measured.",
    outputs: ["Requirements document", "User roles and permissions", "Clickable prototype", "Written quote for the build"],
    you: "A decision-maker for 2–4 hours a week, plus access to the people who do the work.",
  },
  {
    title: "Architecture and planning",
    text: "We choose the architecture, data model, integration approach and hosting, write down each significant decision and why, and split the scope into releases.",
    outputs: ["Architecture decision records", "Data model", "Release plan and milestones", "Security and access model"],
    you: "Review and sign off the plan and the first-release scope.",
  },
  {
    title: "UI/UX design",
    text: "User journeys and screens are designed and tested with real users before development, because changing a design costs hours and changing code costs days.",
    outputs: ["User flows", "Approved UI designs", "Design system components", "Accessibility notes"],
    you: "Feedback on prototypes and access to a few real users for testing.",
  },
  {
    title: "Development in sprints",
    duration: "Two-week sprints",
    text: "Working software on a staging environment every sprint, with code review on every change and continuous integration. Sprint demos are where you steer, not status reports.",
    outputs: ["Working increments on staging", "Sprint demo and notes", "Updated backlog and estimate", "Source code in your repository"],
    you: "A one-hour demo every two weeks and quick answers to product questions.",
  },
  {
    title: "Quality assurance and security testing",
    text: "Unit, integration and end-to-end tests run on every change; before release we add performance testing at your expected load, an OWASP-aligned security review and user acceptance testing.",
    outputs: ["Automated test suite", "Performance test results", "Security review findings and fixes", "UAT sign-off"],
    you: "UAT with your own users against agreed acceptance criteria.",
  },
  {
    title: "Deployment and integration",
    text: "Releases go out through an automated pipeline, data migration is rehearsed on staging first, and every launch has a documented rollback plan.",
    outputs: ["Production environment in your cloud account", "Migrated and verified data", "Runbooks and rollback plan", "User training material"],
    you: "Approve the cut-over window and nominate internal champions.",
  },
  {
    title: "Maintenance and continuous improvement",
    text: "Monitoring, bug fixes, security patches, dependency upgrades and a prioritized improvement backlog, or a clean hand-over if your own team will run the software.",
    outputs: ["Monitoring and alerting", "Agreed support response times", "Patch and upgrade schedule", "Quarterly roadmap review"],
    you: "Prioritize the improvement backlog with us.",
  },
];

const ENGINEERING: IconCard[] = [
  {
    icon: Layers,
    title: "Architecture that matches the problem",
    body: (
      <>
        Most business software starts best as a{" "}
        <A href="/resources/architecture/modular-monoliths/">modular monolith</A>: one
        deployable system with clear internal boundaries. We move to services only when scale or
        team size requires it, and record why in{" "}
        <A href="/resources/architecture/architecture-decision-records/">architecture decision records</A>.
      </>
    ),
  },
  {
    icon: Database,
    title: "Database design around your data",
    body: (
      <>
        Entities, relationships and constraints are modeled from your real records, with
        migrations under version control and indexes planned for the reports you will run. Our{" "}
        <A href="/resources/best-practices/database-design-best-practices/">database design practices</A>{" "}
        cover the details.
      </>
    ),
  },
  {
    icon: Plug,
    title: "APIs and third-party integrations",
    body: (
      <>
        Documented, versioned APIs with authentication, rate limits and idempotent writes, so
        integrations survive retries and upgrades. See our{" "}
        <A href="/resources/best-practices/api-design-best-practices/">API design best practices</A>.
      </>
    ),
  },
  {
    icon: KeyRound,
    title: "Authentication and role-based access",
    body: (
      <>
        Single sign-on with your identity provider, multi-factor authentication and role-based
        permissions enforced on the server, not just hidden in the interface. Every sensitive
        action is written to an{" "}
        <A href="/resources/architecture/designing-for-auditability/">audit trail</A>.
      </>
    ),
  },
  {
    icon: Lock,
    title: "Data security",
    body: (
      <>
        Encryption in transit and at rest, secrets in a managed vault, least-privilege cloud
        access and dependency scanning in the pipeline, reviewed against the{" "}
        <A href="/resources/security-compliance/owasp-top-10-business-applications/">OWASP Top 10</A>.
      </>
    ),
  },
  {
    icon: Gauge,
    title: "Scalability and performance",
    body: (
      <>
        Load tested against your projected users and data volume, with caching, background jobs
        and query tuning where the numbers show a need. Our{" "}
        <A href="/resources/architecture/capacity-planning/">capacity planning guide</A> explains
        the method.
      </>
    ),
  },
  {
    icon: TestTube2,
    title: "Testing you can rely on",
    body: (
      <>
        A testing pyramid of fast unit tests, integration tests on APIs and a focused set of
        end-to-end journeys, run on every change. Read our{" "}
        <A href="/resources/qa-testing/test-automation-strategy-testing-pyramid/">test automation strategy</A>.
      </>
    ),
  },
  {
    icon: GitBranch,
    title: "Deployment and observability",
    body: (
      <>
        Infrastructure as code, automated deployments with rollback, backups with tested
        restores, and logs, metrics and alerts so issues are found before users report them. See{" "}
        <A href="/resources/cloud-devops/monitoring-observability-stack/">our observability stack</A>.
      </>
    ),
  },
];

const STACK: { layer: string; items: LinkItem[]; note: string }[] = [
  {
    layer: "Frontend",
    items: [
      { label: "React", href: "/technologies/react/" },
      { label: "Next.js", href: "/technologies/nextjs/" },
      { label: "TypeScript", href: "/technologies/typescript/" },
      { label: "Angular", href: "/technologies/angular/" },
    ],
    note: "Fast, accessible interfaces; server rendering where speed or search matters.",
  },
  {
    layer: "Backend",
    items: [
      { label: "Node.js", href: "/technologies/nodejs/" },
      { label: "Python", href: "/technologies/python/" },
      { label: ".NET", href: "/technologies/dotnet/" },
      { label: "Java", href: "/technologies/java/" },
    ],
    note: "Chosen for the workload and for the team that will maintain it.",
  },
  {
    layer: "Data",
    items: [
      { label: "PostgreSQL", href: "/technologies/postgresql/" },
      { label: "MySQL", href: "/technologies/mysql/" },
      { label: "MongoDB", href: "/technologies/mongodb/" },
      { label: "Redis", href: "/technologies/redis/" },
    ],
    note: "Relational by default; document stores and caches where the data calls for them.",
  },
  {
    layer: "Cloud and DevOps",
    items: [
      { label: "AWS", href: "/technologies/aws/" },
      { label: "Azure", href: "/technologies/azure/" },
      { label: "Google Cloud", href: "/technologies/google-cloud/" },
      { label: "Docker", href: "/technologies/docker/" },
      { label: "Kubernetes", href: "/technologies/kubernetes/" },
    ],
    note: "Deployed into accounts you own, with containers and orchestration when scale requires.",
  },
  {
    layer: "APIs",
    items: [
      { label: "REST", href: "/technologies/rest-api/" },
      { label: "GraphQL", href: "/technologies/graphql/" },
    ],
    note: "See GraphQL vs REST for how we choose.",
  },
  {
    layer: "Mobile and AI",
    items: [
      { label: "Flutter", href: "/technologies/flutter/" },
      { label: "React Native", href: "/technologies/react-native/" },
      { label: "OpenAI", href: "/technologies/openai/" },
      { label: "Claude", href: "/technologies/anthropic-claude/" },
    ],
    note: "Companion apps and AI features on the same backend.",
  },
];

const COMPARISON: { factor: string; offTheShelf: string; custom: string }[] = [
  { factor: "Time to start", offTheShelf: "Days to weeks", custom: "A first release in months, after discovery" },
  { factor: "Upfront cost", offTheShelf: "Low: subscription or licence", custom: "Higher: you fund the build" },
  { factor: "Ongoing cost", offTheShelf: "Per-seat or usage fees that grow with you", custom: "Hosting plus a maintenance budget; no per-seat fees" },
  { factor: "Fit to your process", offTheShelf: "You adapt to the product", custom: "The software follows your process" },
  { factor: "Integrations", offTheShelf: "Whatever the vendor supports", custom: "Built for the systems you actually run" },
  { factor: "Roadmap control", offTheShelf: "The vendor decides", custom: "You decide what is built next" },
  { factor: "Data and code ownership", offTheShelf: "Data in the vendor's platform; no code", custom: "You own the code, data and infrastructure" },
  { factor: "Main risk", offTheShelf: "Lock-in, price rises, discontinued features", custom: "Scope and delivery risk, managed through discovery" },
];

// Typical project scopes. No prices: each project is quoted in writing.
const COST_TIERS = [
  { scope: "Focused tool", example: "One workflow and one team, with few integrations" },
  { scope: "Departmental system", example: "Several workflows with 2–4 integrations" },
  { scope: "Company platform", example: "Cross-department system with portals and reporting" },
  { scope: "Enterprise program", example: "Phased multi-module delivery with compliance scope" },
];

const COST_DRIVERS = [
  "Number of user roles, workflows and screens",
  "Integrations, especially with older systems without good APIs",
  "Data migration volume and how clean the source data is",
  "Security, audit and compliance requirements",
  "Platforms: web only, or web plus mobile or desktop",
  "Delivery speed, which determines team size",
];

const ENGAGEMENT: IconCard[] = [
  {
    icon: ClipboardList,
    title: "Quoted after discovery",
    body: "Discovery produces a specification, and your written quote covers exactly that. Changes are estimated in writing before work starts. Best when the goal is clear.",
  },
  {
    icon: RefreshCw,
    title: "Time and materials",
    body: "Billed for the time used, with sprint-level reporting and a budget ceiling you control. Best for evolving products, research work and continuous improvement after launch.",
  },
  {
    icon: Users,
    title: "Dedicated team",
    body: (
      <>
        A stable team that works as an extension of yours, on your roadmap and in your tools.
        See <A href="/services/dedicated-development-teams/">dedicated development teams</A> and
        the <A href="/cost/dedicated-team-cost/">dedicated team cost guide</A>.
      </>
    ),
  },
];

// Results exactly as published on each case study page (content/case-studies.ts).
const CASE_STUDIES = [
  {
    title: "Telehealth platform",
    client: "Telehealth startup · Healthcare",
    href: "/case-studies/healthcare-telehealth-platform/",
    problem: "An existing platform without compliance features, EHR integration or room to grow.",
    built: "Telehealth platform with FHIR-based EHR integration, multi-state compliance rules and AI-assisted documentation.",
    results: ["80% reduction in provider documentation time", "60% reduction in patient no-shows", "99.95% system uptime"],
    stack: "Next.js, React Native, Node.js, Python, PostgreSQL, AWS",
  },
  {
    title: "Fleet management platform",
    client: "Regional logistics company · Logistics",
    href: "/case-studies/logistics-fleet-management-platform/",
    problem: "Manual dispatch, no real-time visibility and two-week driver settlement cycles.",
    built: "Dispatch, route optimization, driver app, customer portal and predictive maintenance analytics.",
    results: ["45% improvement in dispatch efficiency", "40% reduction in empty miles", "79% faster driver settlement"],
    stack: "React, React Native, Node.js, Python, PostgreSQL, Kubernetes",
  },
  {
    title: "E-commerce operations platform",
    client: "D2C consumer goods brand · E-commerce",
    href: "/case-studies/ecommerce-ops-platform/",
    problem: "Fourteen disconnected apps, manual inventory reconciliation and frequent overselling.",
    built: "One operations platform for inventory, orders, customer service and finance analytics, integrated with Shopify and Amazon.",
    results: ["98.7% reduction in oversells", "35% reduction in operational costs", "83% faster fulfillment time"],
    stack: "Next.js, Node.js, Python, PostgreSQL, Redis, AWS",
  },
];

const VENDOR_QUESTIONS: { q: string; why: ReactNode; ours: string }[] = [
  {
    q: "What exactly will discovery produce, and can we keep it?",
    why: "A vendor that quotes the whole project from one call is guessing.",
    ours: "A written specification, prototype and quote that are yours whether or not you continue with us.",
  },
  {
    q: "Who owns the code, the repositories and the cloud accounts?",
    why: (
      <>
        Ownership should be in the contract and in practice. See{" "}
        <A href="/resources/hiring-developers/ip-protection-outsourced-teams/">IP protection with outsourced teams</A>.
      </>
    ),
    ours: "You do, from the first commit: your repositories, your cloud accounts, your documentation.",
  },
  {
    q: "Who will actually work on our project?",
    why: "Senior people in the sales call and juniors on the code is a common pattern.",
    ours: "The team is named before work starts, with one accountable lead.",
  },
  {
    q: "How do we see progress, and how often?",
    why: "Status reports are not evidence; working software is.",
    ours: "Working software on a staging environment, demoed live each sprint.",
  },
  {
    q: "How are changes to scope priced?",
    why: "Unpriced changes are where budgets quietly double.",
    ours: "Every change is estimated in writing and approved before work begins.",
  },
  {
    q: "How do you test, and how do you handle security?",
    why: (
      <>
        Ask for specifics, not badges. Our{" "}
        <A href="/resources/hiring-developers/vetting-security-practices/">guide to vetting a vendor&rsquo;s security practices</A>{" "}
        lists what to check.
      </>
    ),
    ours: "Automated tests on every change, code review, dependency scanning and an OWASP-aligned review before release.",
  },
  {
    q: "What happens after launch, and if we part ways?",
    why: (
      <>
        Plan the exit before you start. See{" "}
        <A href="/resources/hiring-developers/switching-development-vendors/">switching development vendors</A>.
      </>
    ),
    ours: "Ongoing support with agreed response times, or a documented hand-over to your team or another partner.",
  },
];

const BRIEF_CHECKLIST = [
  "The problem or process you want to change, and who it affects",
  "The systems and tools you use today",
  "Rough number of users and user roles",
  "Any deadline, budget range or compliance requirement",
];

const FAQS = [
  {
    question: "What is custom software development?",
    answer:
      "Custom software development means designing, building and supporting software around how your business works, instead of adapting your work to a packaged product. At ClickMasters this covers operations platforms, system integrations and customer portals, from discovery and architecture through design, development, testing, deployment and maintenance.",
  },
  {
    question: "When is custom software development suitable for your business?",
    answer:
      "It fits when the process is how you win work or serve customers better than competitors, when core operations run across spreadsheets, email and re-keyed data, when per-seat SaaS fees are climbing faster than the value the tool delivers, when several systems need to share one accurate record in real time, or when compliance rules require controls a packaged tool cannot enforce. If the process is standard, such as payroll, email or basic accounting, buying a product is usually the better choice.",
  },
  {
    question: "How much does custom software development cost?",
    answer:
      "Cost depends on the number of user roles, workflows and screens, the integrations involved (especially with older systems without good APIs), the volume and cleanliness of data to migrate, whether you need web only or web plus mobile or desktop, and the delivery speed, which determines team size. We give a written quote after discovery, once the scope is written down. Engagement models include a build quoted after discovery, time and materials, and a dedicated team. You can contact us for a free written quote.",
  },
  {
    question: "What does the custom software development process look like?",
    answer:
      "There are seven phases: discovery and requirements, architecture and planning, UI/UX design, development in sprints, quality assurance and security testing, deployment and integration, and maintenance and continuous improvement. Discovery typically takes 1–3 weeks and ends in a requirements document, a clickable prototype and a written quote. Development runs in two-week sprints, with working software on a staging environment and a demo every sprint.",
  },
  {
    question: "How do you manage the security and quality of the software?",
    answer:
      "Unit, integration and end-to-end tests run on every change, and every change is code reviewed. Before release we add performance testing at your expected load, an OWASP-aligned security review and user acceptance testing. The software uses encryption in transit and at rest, secrets in a managed vault, least-privilege cloud access, dependency scanning, role-based permissions enforced on the server and an audit trail for sensitive actions.",
  },
  {
    question: "Is bespoke software development different from custom software development?",
    answer:
      "No. Bespoke software development and custom software development describe the same thing: software designed and built for one organization's processes rather than sold to many customers. \"Bespoke\" is more common in the UK, \"custom\" in the US. What matters is the process behind it, which is the same on this page whichever term you use.",
  },
  {
    question: "What do we get from the discovery phase, and do we have to continue with you?",
    answer:
      "Discovery produces a requirements document, user roles and permissions, a clickable prototype of the key screens, an architecture outline, an integration list and a written quote for the build. The documents are yours whether or not you continue with us, so you can use them to compare vendors or brief an internal team.",
  },
  {
    question: "How do you keep a project from going over budget?",
    answer:
      "By specifying the scope before we quote. Discovery removes the ambiguity that causes overruns; the quote covers the specification; any change is estimated in writing and approved before work starts. You see working software every two weeks, so problems surface early instead of at the end.",
  },
  {
    question: "How long does a custom software project take?",
    answer:
      "Discovery typically takes one to three weeks. After that, timelines depend on scope: a focused internal tool can launch within a few months, while company-wide platforms are delivered in phases, with the first useful release early and the rest following in planned increments. The discovery output includes a milestone plan.",
  },
  {
    question: "Can you take over software another vendor built?",
    answer:
      "Yes. We start with a code and infrastructure audit covering readability, test coverage, security, dependencies and documentation, so you get an honest picture before committing. Then we either stabilize and extend the system or recommend a staged rebuild. Our [software maintenance and support](/software-development/software-maintenance-support) service covers the ongoing care.",
  },
  {
    question: "Can custom software integrate with the tools we already use?",
    answer:
      "Usually, yes. If a system has an API, webhooks or a reliable export, we can integrate with it; our published projects include Shopify, Amazon, FHIR-based EHR and fleet telematics integrations. Older systems without APIs can often be connected through their database or files. Our [API integration cost guide](/cost/api-integration-cost/) explains what drives integration effort.",
  },
  {
    question: "How much should we budget after launch?",
    answer:
      "Plan an ongoing annual budget for hosting support, security patching, dependency upgrades and steady improvement. Software that stops being maintained becomes harder and more expensive to change, which is the hidden cost described in our guide to [the true cost of technical debt](/resources/software-cost-guides/true-cost-of-technical-debt/).",
  },
  {
    question: "Can you complete our security questionnaire and sign our contracts?",
    answer:
      "Yes. We routinely work through vendor security reviews, NDAs, MSAs and statements of work. Our [security practices page](/about/security/) covers access control, code and secrets handling, and our [NDA, MSA and SOW guide](/resources/hiring-developers/nda-msa-sow-contract-stack/) explains how the contract stack fits together.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Software maintenance and support", href: "/software-development/software-maintenance-support" },
  { label: "Custom application development", href: "/services/custom-application-development/" },
  { label: "Software development outsourcing", href: "/services/software-development-outsourcing/" },
  { label: "Software architecture consulting", href: "/software-development/software-architecture-consulting" },
  { label: "UI/UX design", href: "/services/ui-ux-design/" },
  { label: "QA and software testing", href: "/services/qa-software-testing/" },
  { label: "DevOps services", href: "/services/devops-services/" },
  { label: "Cloud application development", href: "/services/cloud-application-development/" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Outsourcing vs dedicated team vs staff augmentation", href: "/resources/hiring-developers/staff-augmentation-vs-dedicated-team-vs-outsourcing/" },
  { label: "In-house vs agency development rates", href: "/resources/hiring-developers/in-house-vs-agency-rates/" },
  { label: "Planning UAT and stakeholder sign-off", href: "/resources/qa-testing/uat-planning-stakeholder-signoff/" },
  { label: "Evolutionary architecture", href: "/resources/architecture/evolutionary-architecture/" },
  { label: "Technical debt: why startups should care", href: "/blog/technical-debt-why-startups-should-care/" },
  { label: "Custom software cost ebook", href: "/ebooks/custom-software-cost-guide/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const customSoftwareDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: KEYWORDS,
  alternates: { canonical: canonicalUrl(CUSTOM_SOFTWARE_PATH) },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: canonicalUrl(CUSTOM_SOFTWARE_PATH),
    siteName: "ClickMasters",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  // A page-level `twitter` object replaces the root one, so restate the image.
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(CUSTOM_SOFTWARE_PATH);
  // Only service/solution pages go in the offer catalog, not guides.
  const offers = SERVICES.filter((x) => /^\/(services|solutions)\//.test(x.href)).map((x) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: x.title, url: canonicalUrl(x.href) },
  }));
  // No FAQPage: Google limits FAQ rich results to authoritative government and
  // health sites, so the markup would add bytes without making the page eligible.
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
        keywords: KEYWORDS.join(", "),
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORGANIZATION_ID },
        about: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "Custom Software Development",
        alternateName: "Bespoke software development",
        serviceType: "Custom software development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: { "@type": "Service", name: "Software Development Services", url: canonicalUrl("/software-development") },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Custom software development services",
          itemListElement: offers,
        },
      },
      { ...breadcrumbJsonLd(CRUMBS), "@id": `${url}#breadcrumb` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const th = "px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60";
const td = "px-5 py-4 align-top text-sm leading-relaxed text-white/65";

/** One container for hero, body and CTA so every left edge lines up. */
const wrap = "mx-auto w-full max-w-7xl px-6";
const h2Class = "mt-4 text-3xl font-medium leading-[1.12] tracking-tight text-white md:text-4xl lg:text-[2.6rem]";

function Section({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`scroll-mt-24 border-t border-white/[0.06] py-20 first:border-t-0 ${className}`}>
      {children}
    </section>
  );
}

/** Section header with a running number that matches the "On this page" bar. */
function Header({ id, copy }: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  const n = TOC.findIndex((t) => `${t.id}-heading` === id);
  return (
    <header className="max-w-3xl">
      <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300/80">
        {n >= 0 && (
          <>
            <span className="font-mono tracking-normal text-white/60">{String(n + 1).padStart(2, "0")}</span>
            <span aria-hidden="true" className="h-px w-8 bg-cyan-300/40" />
          </>
        )}
        {copy.kicker}
      </p>
      <h2 id={id} className={h2Class}>
        {copy.title}
      </h2>
      {copy.lead && <div className="mt-5 text-lg leading-relaxed text-white/65">{copy.lead}</div>}
    </header>
  );
}

export function CustomSoftwareDevelopmentPage() {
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
                      <HoverPrefetchLink href={crumb.path} className="transition-colors hover:text-white max-md:-my-2 max-md:py-2">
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
              <p className={s.eyebrow}>Custom software development services</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">
                {H1}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/65">
                ClickMasters provides custom software development for US businesses that have
                outgrown off-the-shelf tools: operations platforms, system integrations and customer
                portals, designed, built and supported by one team. Discovery ends in a written spec and a written quote; you review working software
                throughout the build and own all of the code.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#estimate" className={s.ctaPrimary}>
                  Request a Project Estimate
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <Link href="/contact" className={s.ctaSecondary}>
                  Book a Consultation
                </Link>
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
            </div>

            <HeroFormCard formId="custom_software_hero" title="Tell us what you want to build" />
          </div>

          <aside aria-labelledby="next-steps-heading" className={`${s.cardBase} mt-12 p-7 md:p-8`}>
            <h2 id="next-steps-heading" className="text-lg font-medium tracking-tight">
              What happens after you get in touch
            </h2>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                ["Our team reads your brief", `You get a reply within ${REPLY_TIME_HOURS} hours, with questions or an honest view on whether custom software is the right fit.`],
                ["A 30-minute call about the problem", "We talk through the workflow, the systems involved and your constraints. No slide deck."],
                ["A discovery proposal", "A defined discovery phase that ends in a specification, a prototype and a written quote for the build."],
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
              {["You own the code, data and cloud accounts", "Written scope before the build is quoted", "Live demos of working software"].map((p) => (
                <li key={p} className="flex items-center gap-2.5">
                  <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-300" />
                  {p}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Body: sticky content bar beside the sections on wide screens */}
      <div className={`${wrap} xl:grid xl:grid-cols-[minmax(0,1fr)_15rem] xl:gap-12`}>
        <aside className="hidden pt-20 xl:order-2 xl:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 [scrollbar-width:thin]">
            <OnThisPage items={TOC} cta={{ label: "Request an estimate", href: "#estimate" }} />
          </div>
        </aside>
        <div className="min-w-0 xl:order-1">
          {/* Below xl: the same links as a collapsible list (no JS needed). */}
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

      {/* What it is / when it pays off */}
      <Section id="what-is">
        <Header
          id="what-is-heading"
          copy={{
            kicker: "Is custom software right for you?",
            title: "What custom software development involves, and when it pays off",
            lead: (
              <>
                Custom software development, sometimes called bespoke software development, is the
                specification, design, engineering, testing and long-term support of software built
                for one organization&rsquo;s processes, users and systems. Unlike a packaged product,
                it encodes your rules, connects to the tools you already use and belongs to you. It
                is also a real investment, so the honest first question is whether you need it. It
                is one part of our wider{" "}
                <A href="/software-development">software development services</A>.
              </>
            ),
          }}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <article className={`${s.cardBase} p-7 md:p-8`}>
            <h3 className="text-xl font-medium tracking-tight">Build custom software when&hellip;</h3>
            <Bullets items={BUILD_SIGNALS} className="mt-5 text-white/60" />
          </article>
          <article className={`${s.cardBase} p-7 md:p-8`}>
            <h3 className="text-xl font-medium tracking-tight">Buy or extend a product when&hellip;</h3>
            <Bullets items={BUY_SIGNALS} className="mt-5 text-white/60" />
            <p className="mt-5 text-sm leading-relaxed text-white/55">
              Many businesses land in between: buy for standard functions and build only the part
              that differentiates you. Our <A href="/frameworks/build-vs-buy/">build vs buy framework</A>{" "}
              helps you decide with your own numbers, and{" "}
              <A href="/compare/low-code-vs-custom-development/">low-code vs custom development</A>{" "}
              covers the middle ground.
            </p>
          </article>
        </div>
      </Section>

      {/* Problems */}
      <Section id="problems">
        <Header
          id="problems-heading"
          copy={{
            kicker: "Business problems",
            title: "Business problems custom software solves",
            lead: "Most projects we are asked about start with one of these. Each has a different emphasis, which is why discovery comes before any quote.",
          }}
        />
        <IconCardGrid items={PROBLEMS} />
      </Section>

      {/* Services */}
      <Section id="services">
        <Header
          id="services-heading"
          copy={{
            kicker: "What we deliver",
            title: "Our custom software development services",
            lead: "A custom software engagement combines several of these capabilities. Each card lists what you receive, not just what we do.",
          }}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SERVICES.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className={`${s.cardBase} group flex flex-col p-7`}>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-sky-500/20 to-cyan-400/5 text-cyan-300">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-xl font-medium tracking-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{item.body}</p>
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">What you receive</p>
                <Bullets items={item.deliverables} label={`${item.title} deliverables`} className="mt-3 text-sm text-white/60" />
                <div className="mt-auto pt-6">
                  <Link href={item.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-100 max-md:-my-2 max-md:py-2">
                    {item.linkText}
                    <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      {/* Types of software */}
      <Section id="types">
        <Header
          id="types-heading"
          copy={{
            kicker: "Custom business software",
            title: "Types of custom software solutions we build",
            lead: (
              <>
                The same engineering process produces very different systems. These are the custom
                business applications we are asked for most; each links to a page with typical
                features. See every option in our <A href="/business-solutions">business solutions</A> overview.
              </>
            ),
          }}
        />
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SOFTWARE_TYPES.map((t) => (
            <li key={t.href}>
              <Link href={t.href} className={`${s.cardBase} group flex h-full flex-col p-5`}>
                <span className="flex items-center justify-between gap-3 font-medium text-white/85 group-hover:text-white">
                  {t.label}
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-white/30 group-hover:text-cyan-300" />
                </span>
                <span className="mt-2 text-sm leading-relaxed text-white/50">{t.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Audiences */}
      <Section id="who">
        <Header
          id="who-heading"
          copy={{
            kicker: "Who we build for",
            title: "Custom software for startups, growing companies and enterprises",
            lead: "The process is the same; the emphasis changes with the size of the organization and how much is already in place.",
          }}
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((c) => {
            const Icon = c.icon;
            return (
              <article key={c.title} className={`${s.cardBase} p-6`}>
                <Icon aria-hidden="true" className="h-6 w-6 text-cyan-300" />
                <h3 className="mt-4 text-lg font-medium tracking-tight">{c.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/60">{c.body}</p>
              </article>
            );
          })}
        </div>
        <h3 className="mt-14 text-lg font-medium tracking-tight">Industry context we bring</h3>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind) => (
            <li key={ind.href}>
              <Link href={ind.href} className={`${s.cardBase} group flex h-full flex-col p-5`}>
                <span className="flex items-center justify-between gap-3 font-medium text-white/85 group-hover:text-white">
                  {ind.label} software
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-white/30 group-hover:text-cyan-300" />
                </span>
                <span className="mt-2 text-sm leading-relaxed text-white/50">{ind.text}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-white/55">
          Regulated work follows published checklists such as our{" "}
          <A href="/resources/security-compliance/hipaa-software-development-checklist/">HIPAA software development checklist</A>{" "}
          and <A href="/resources/security-compliance/pci-dss-applications-payments/">PCI DSS guide for payment applications</A>.
          Browse <A href="/industries">all industries</A>.
        </p>
      </Section>

      {/* Process */}
      <Section id="process">
        <Header
          id="process-heading"
          copy={{
            kicker: "How we deliver",
            title: "Our custom software development process, phase by phase",
            lead: (
              <>
                Seven phases, each with defined outputs and a clear ask of your team. You approve
                each milestone before the next begins. Read more about{" "}
                <A href="/process">how we run projects</A>.
              </>
            ),
          }}
        />
        <ol className="mt-14 space-y-5">
          {PROCESS.map((p, i) => (
            <li key={p.title} className={`${s.cardBase} grid gap-6 p-6 md:grid-cols-[auto_1.2fr_1fr] md:p-8`}>
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-sm text-cyan-200">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-xl font-medium tracking-tight">{p.title}</h3>
                {p.duration && <p className="mt-1 text-xs uppercase tracking-[0.18em] text-cyan-300/70">{p.duration}</p>}
                <p className="mt-3 text-sm leading-relaxed text-white/60">{p.text}</p>
                <p className="mt-4 text-sm leading-relaxed text-white/50">
                  <span className="font-medium text-white/75">Your part: </span>
                  {p.you}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">What you receive</p>
                <ul className="mt-3 space-y-2 text-sm text-white/65">
                  {p.outputs.map((o) => (
                    <li key={o} className="flex gap-2.5">
                      <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300/80" />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Engineering */}
      <Section id="engineering">
        <Header
          id="engineering-heading"
          copy={{
            kicker: "Engineering standards",
            title: "How we engineer software that stays secure, fast and maintainable",
            lead: "The decisions that make custom software cheap or expensive to own are made early. These are the standards every project starts from.",
          }}
        />
        <IconCardGrid items={ENGINEERING} />
      </Section>

      {/* Stack */}
      <Section id="stack">
        <Header
          id="stack-heading"
          copy={{
            kicker: "Technology",
            title: "Technology stack for custom software",
            lead: (
              <>
                We pick proven, well-supported technology based on your requirements and on who will
                maintain the software, and explain each choice in writing. Our{" "}
                <A href="/compare">technology comparisons</A> show how we weigh the options.
              </>
            ),
          }}
        />
        <div className="mt-12 overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[640px] border-collapse">
            <caption className="sr-only">Technologies used for custom software development, by layer</caption>
            <thead className="bg-white/[0.03]">
              <tr>
                <th scope="col" className={th}>Layer</th>
                <th scope="col" className={th}>Technologies</th>
                <th scope="col" className={th}>How we use them</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {STACK.map((row) => (
                <tr key={row.layer}>
                  <th scope="row" className={`${td} text-left font-medium text-white/85`}>{row.layer}</th>
                  <td className={td}>
                    {row.items.map((t, i) => (
                      <span key={t.href}>
                        {i > 0 && ", "}
                        <A href={t.href}>{t.label}</A>
                      </span>
                    ))}
                  </td>
                  <td className={td}>
                    {row.layer === "APIs" ? (
                      <>
                        See <A href="/compare/graphql-vs-rest/">GraphQL vs REST</A> for how we choose.
                      </>
                    ) : (
                      row.note
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Comparison */}
      <Section id="compare">
        <Header
          id="compare-heading"
          copy={{
            kicker: "Decision guide",
            title: "Custom software vs off-the-shelf software",
            lead: "Neither is better in general. Compare them on the factors that decide total cost and risk over several years, not just the first invoice.",
          }}
        />
        <div className="mt-12 overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[640px] border-collapse">
            <caption className="sr-only">Comparison of off-the-shelf and custom software</caption>
            <thead className="bg-white/[0.03]">
              <tr>
                <th scope="col" className={th}>Factor</th>
                <th scope="col" className={th}>Off-the-shelf software</th>
                <th scope="col" className={th}>Custom software</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {COMPARISON.map((row) => (
                <tr key={row.factor}>
                  <th scope="row" className={`${td} text-left font-medium text-white/85`}>{row.factor}</th>
                  <td className={td}>{row.offTheShelf}</td>
                  <td className={td}>{row.custom}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
          A worked example: our <A href="/compare/salesforce-vs-custom-crm/">Salesforce vs custom CRM comparison</A>{" "}
          shows where the crossover point usually falls as seat counts grow. For the full comparison, with a
          build-or-buy checklist, read{" "}
          <A href="/blog/custom-software-vs-off-the-shelf-software">custom software vs off-the-shelf software: how to choose</A>.
        </p>
      </Section>

      {/* Cost and engagement */}
      <Section id="cost">
        <Header
          id="cost-heading"
          copy={{
            kicker: "Budgeting",
            title: "Custom software development cost and engagement models",
            lead: (
              <>
                Cost follows scope. <A href="/contact">Contact us</A> with what you need and you receive a
                free written quote that sets out what is included, the milestones and the expected timeline.
              </>
            ),
          }}
        />
        <div className="mt-12 grid gap-8 items-start lg:grid-cols-[1.35fr_0.65fr]">
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[520px] border-collapse">
              <caption className="sr-only">Typical custom software project scopes and what they include</caption>
              <thead className="bg-white/[0.03]">
                <tr>
                  <th scope="col" className={th}>Scope</th>
                  <th scope="col" className={th}>What it usually includes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {COST_TIERS.map((t) => (
                  <tr key={t.scope}>
                    <th scope="row" className={`${td} whitespace-nowrap text-left font-medium text-white/85`}>{t.scope}</th>
                    <td className={td}>{t.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={`${s.cardBase} p-7`}>
            <h3 className="text-lg font-medium tracking-tight">What drives the cost</h3>
            <Bullets items={COST_DRIVERS} className="mt-4 text-sm text-white/60" />
            <p className="mt-5 text-sm leading-relaxed text-white/55">
              After launch, plan an annual budget for maintenance and improvement; how much depends on
              how often the software and its dependencies change. Starting smaller? See{" "}
              <A href="/software-development/mvp-development">MVP development</A>.
            </p>
          </div>
        </div>
        <h3 className="mt-14 text-lg font-medium tracking-tight">Engagement models</h3>
        <IconCardGrid items={ENGAGEMENT} />
      </Section>

      {/* Evidence */}
      <Section id="work">
        <Header
          id="work-heading"
          copy={{
            kicker: "Project evidence",
            title: "Custom software development case studies",
            lead: "Three published case studies. Results are as reported on each case study page, where you can read the full challenge, approach and timeline.",
          }}
        />
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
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
                  <span className="text-white/75">Problem: </span>
                  {c.problem}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  <span className="text-white/75">Built: </span>
                  {c.built}
                </p>
                <ul className="mt-5 space-y-2 text-sm text-white/75">
                  {c.results.map((r) => (
                    <li key={r} className="flex gap-2.5">
                      <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300/80" />
                      <span>
                        <strong className="font-semibold text-white">{r.split(" ")[0]}</strong> {r.split(" ").slice(1).join(" ")}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-auto pt-5 text-xs text-white/60">{c.stack}</p>
              </article>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-white/55">
          Browse all <A href="/case-studies">software development case studies</A>.
        </p>
      </Section>

      {/* Choosing a partner */}
      <Section id="choose">
        <Header
          id="choose-heading"
          copy={{
            kicker: "Choosing a partner",
            title: "How to choose a custom software development company",
            lead: (
              <>
                Ask every shortlisted vendor these questions, including us. Our{" "}
                <A href="/resources/hiring-developers/vendor-scorecards/">vendor scorecard</A> and{" "}
                <A href="/resources/hiring-developers/software-rfp-guide/">software RFP guide</A>{" "}
                turn them into a structured comparison.
              </>
            ),
          }}
        />
        <div className="mt-12 overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[720px] border-collapse">
            <caption className="sr-only">Questions to ask a custom software development company, and our answers</caption>
            <thead className="bg-white/[0.03]">
              <tr>
                <th scope="col" className={th}>Question to ask</th>
                <th scope="col" className={th}>Why it matters</th>
                <th scope="col" className={th}>Our answer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {VENDOR_QUESTIONS.map((v) => (
                <tr key={v.q}>
                  <th scope="row" className={`${td} text-left font-medium text-white/85`}>{v.q}</th>
                  <td className={td}>{v.why}</td>
                  <td className={td}>{v.ours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Why choose custom software */}
      <Section id="why-custom">
        <Header
          id="why-custom-heading"
          copy={{ kicker: "Why custom software", title: "Why choose custom software development" }}
        />
        <div className="mt-10 max-w-3xl space-y-5 text-base leading-relaxed text-white/65">
          <p>
            Custom software is built around how your business works, not around a vendor&rsquo;s way
            of working. That matters most when a process is how you win work or serve customers
            better than competitors.
          </p>
          <p>
            It also solves problems a packaged tool cannot. Several systems can share one accurate
            record in real time, and you can enforce the controls your compliance or audit rules
            require. Your team stops re-keying data between spreadsheets, email and separate tools.
          </p>
          <p>
            With ClickMasters you own the code, the data and the cloud accounts. If a mature product
            already covers most of your workflow, we will say so: many businesses buy for standard
            functions and build only the part that differentiates them.
          </p>
        </div>
      </Section>

      {/* Software consulting */}
      <Section id="consulting">
        <Header
          id="consulting-heading"
          copy={{ kicker: "Software consulting", title: "Software consulting before you commit to a build" }}
        />
        <div className="mt-10 max-w-3xl space-y-5 text-base leading-relaxed text-white/65">
          <p>
            Not every project should start with code. Our first reply gives an honest view on
            whether custom software is the right fit, and our{" "}
            <A href="/frameworks/build-vs-buy/">build vs buy framework</A> helps you decide with
            your own numbers.
          </p>
          <p>
            If you need an independent view of an existing or planned system, our{" "}
            <A href="/software-development/software-architecture-consulting">software architecture consulting</A>{" "}
            reviews how it is divided, where data lives, how parts communicate and how it copes with
            failure and growth. Each decision is written down with the reasoning behind it.
          </p>
          <p>
            Discovery then turns the idea into a specification, a prototype and a written quote, so
            you know the scope before the build is priced.
          </p>
        </div>
      </Section>

      {/* Estimate form */}
      <Section id="estimate">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300/80">
              <span className="font-mono tracking-normal text-white/60">{String(TOC.findIndex((t) => t.id === "estimate") + 1).padStart(2, "0")}</span>
              <span aria-hidden="true" className="h-px w-8 bg-cyan-300/40" />
              Start a project
            </p>
            <h2 id="estimate-heading" className={h2Class}>
              Tell us what you need to build
            </h2>
            <p className={s.lead}>
              Describe the problem in your own words. We aim to reply within{" "}
              {REPLY_TIME_HOURS} hours with questions, a view on whether custom software is the
              right answer, and the next step towards an estimate.
            </p>
            <h3 className="mt-8 text-base font-medium text-white/85">Helpful to include</h3>
            <Bullets items={BRIEF_CHECKLIST} className="mt-3 text-sm text-white/60" />
            <p className="mt-6 text-sm text-white/50">
              Prefer to talk first? <A href="/contact">Book a consultation</A>.
            </p>
          </div>
          <div className={`${s.cardBase} p-6 md:p-8`}>
            <ContactForm compact formId="custom_software_estimate" />
            <p className="mt-4 text-xs leading-relaxed text-white/60">
              We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
            </p>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Custom software development FAQs" }} />
        <div className="mt-12">
          <FAQAccordion faqs={FAQS} />
        </div>
      </Section>

      {/* Related */}
      <Section id="related">
        <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <LinkList title="Related software development services" items={RELATED_SERVICES} />
          <LinkList title="Guides for planning a custom build" items={RELATED_GUIDES} />
        </div>
        <SoftwareDevelopmentSiblings current={CUSTOM_SOFTWARE_PATH} />
        <Link
          href="/software-development"
          className={`${s.cardBase} group mt-6 flex items-center justify-between gap-4 p-6`}
        >
          <span>
            <span className="block text-xs uppercase tracking-[0.3em] text-white/60">Part of our practice</span>
            <span className="mt-2 block text-xl font-medium tracking-tight group-hover:text-cyan-100">
              Software development services overview
            </span>
            <span className="mt-1 block text-sm text-white/55">
              Enterprise, SaaS, MVP, desktop, architecture, maintenance and modernization.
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
            <Cloud aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              Discuss your custom software project with an engineer
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Bring the process that is slowing you down or the product you want to launch. You will
              get a straight answer, including when an existing product would serve you better.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#estimate" className={s.ctaPrimary}>
                Request a Project Estimate
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </a>
              <Link href="/contact" className={s.ctaSecondary}>
                Book a Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

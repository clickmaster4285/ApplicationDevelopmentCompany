// SaaS Development service page (/software-development/saas-development).
// Supporting page of the Software Development pillar.
//
// Keyword ownership (see docs/SEO-SAAS-DEVELOPMENT-2026-12.md):
// - this page:   "SaaS development company" (+ services, SaaS application
//                development, multi-tenant SaaS, subscription billing).
// - MVP page:    "MVP development company" (linked for MVP-only buyers).
// - custom page: single-organization software; enterprise page: internal
//                multi-department systems; product page: "software product
//                development company".
//
// Claims policy: company figures from lib/company.ts; no prices (business
// decision 2026-12-23: quote CTA only); project facts
// verbatim from content/case-studies.ts. There is no published SaaS case
// study, and the page says so. No certification, uptime or delivery-time
// promise is made.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Blocks,
  Bot,
  Boxes,
  Building2,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  CreditCard,
  Database,
  GitBranch,
  KeyRound,
  Layers,
  LifeBuoy,
  Plug,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Users,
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

export const SAAS_PATH = "/software-development/saas-development";
const CUSTOM_SOFTWARE_PATH = "/software-development/custom-software-development";
const ENTERPRISE_SOFTWARE_PATH = "/software-development/enterprise-software-development";

const TITLE = "SaaS Development Company | MVP to Scale | ClickMasters";
const DESCRIPTION =
  "SaaS development company for US founders and product teams: multi-tenant architecture, subscription billing, SSO and MVPs built to scale. You own the code.";
const H1 = "SaaS Development Company for Subscription Products Built to Scale";
const LAST_UPDATED = "2026-12-23";
const KEYWORDS = [
  "SaaS development company",
  "SaaS development services",
  "SaaS application development",
  "custom SaaS development",
  "multi-tenant SaaS development",
  "SaaS subscription billing integration",
  "SaaS development cost",
];

const TOC: TocItem[] = [
  { id: "what-is", label: "What SaaS development involves" },
  { id: "services", label: "Our SaaS services" },
  { id: "tenancy", label: "Multi-tenant architecture" },
  { id: "billing", label: "Subscriptions and billing" },
  { id: "accounts", label: "Identity and onboarding" },
  { id: "operations", label: "Running SaaS in production" },
  { id: "mvp", label: "SaaS MVP vs full product" },
  { id: "process", label: "Development lifecycle" },
  { id: "stack", label: "Technology stack" },
  { id: "who", label: "Who we build for" },
  { id: "cost", label: "Cost and build options" },
  { id: "work", label: "Project evidence" },
  { id: "prepare", label: "Before you hire" },
  { id: "estimate", label: "Book a scoping call" },
  { id: "faq", label: "FAQs" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Software Development", path: "/software-development" },
  { name: "SaaS Development", path: SAAS_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader {...props} toc={TOC} />;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const SAAS_VS_TRADITIONAL: { factor: string; traditional: string; saas: string }[] = [
  { factor: "Who it serves", traditional: "One organization, or copies installed per customer", saas: "Many customer organizations on one running product" },
  { factor: "Where it runs", traditional: "On the customer's servers or devices", saas: "In your cloud; customers sign in through a browser or app" },
  { factor: "How it is paid for", traditional: "Project fee or one-off licence", saas: "Recurring subscription, seats or usage" },
  { factor: "Releases", traditional: "Versions customers choose to install", saas: "Continuous releases every customer receives, so changes must be safe for all of them" },
  { factor: "Data", traditional: "Each customer's data in its own installation", saas: "Many customers' data in one system, kept apart by design" },
  { factor: "What success depends on", traditional: "Delivering the agreed scope", saas: "Activation, retention and expansion after launch" },
];

type ServiceItem = { icon: typeof Layers; title: string; href: string; linkText: string; body: ReactNode; deliverables: string[] };

const SERVICES: ServiceItem[] = [
  {
    icon: ClipboardList,
    title: "SaaS product discovery and validation",
    href: "/resources/product-management/product-discovery-validating/",
    linkText: "Read our product discovery guide",
    body: "Customer interviews, competitor review and a pricing hypothesis before code, so the first release targets a problem people will pay to solve.",
    deliverables: ["Target customer and problem statement", "Prioritized feature map", "Pricing and packaging hypothesis", "Clickable prototype"],
  },
  {
    icon: Rocket,
    title: "SaaS MVP development",
    href: "/software-development/mvp-development",
    linkText: "Explore MVP development",
    body: "The smallest product a customer will pay for: the core workflow, sign-up, one subscription plan and the analytics to learn from early users, on an architecture designed to avoid the common rewrites.",
    deliverables: ["Sellable first release", "Billing live at launch", "Activation and retention events", "Post-launch roadmap"],
  },
  {
    icon: Layers,
    title: "Custom SaaS platform development",
    href: "/web-development/web-application-development",
    linkText: "See web application development",
    body: "Full multi-tenant products with workspaces, roles, admin tools, integrations and a public API, for teams past the MVP stage or building a new product line.",
    deliverables: ["Multi-tenant web application", "Customer and internal admin consoles", "Automated test suite and CI/CD", "Architecture documentation"],
  },
  {
    icon: CreditCard,
    title: "Subscription billing and payments",
    href: "/solutions/payment-solutions/",
    linkText: "See payment solutions",
    body: (
      <>
        Plans, trials, upgrades, proration, dunning and usage metering on a billing provider such
        as <A href="/platforms/stripe/">Stripe</A>, connected to entitlements in your product.
      </>
    ),
    deliverables: ["Plan and entitlement model", "Checkout and customer billing portal", "Webhook handling with retries", "Revenue and churn reporting"],
  },
  {
    icon: Plug,
    title: "SaaS integrations and public APIs",
    href: "/web-development/api-development",
    linkText: "See API development and integration",
    body: "Integrations your customers expect, such as CRM, accounting, identity and messaging, plus a versioned API and webhooks so customers can build on your product.",
    deliverables: ["Versioned REST or GraphQL API", "Outbound webhooks", "Rate limits per tenant", "Developer documentation"],
  },
  {
    icon: Bot,
    title: "AI features in SaaS products",
    href: "/services/ai-application-development/",
    linkText: "Explore AI application development",
    body: (
      <>
        Assistants, search and document features with per-tenant data boundaries and model costs
        tracked per customer, so AI features do not erode your margins. See{" "}
        <A href="/resources/ai-development/ai-cost-optimization/">AI cost optimization</A>.
      </>
    ),
    deliverables: ["Use cases ranked by value", "Tenant-scoped retrieval", "Evaluation set and guardrails", "Cost per tenant dashboard"],
  },
  {
    icon: RefreshCw,
    title: "SaaS modernization and re-platforming",
    href: "/services/application-reengineering/",
    linkText: "See application re-engineering",
    body: (
      <>
        Turning single-customer software into multi-tenant SaaS, stabilizing a product inherited
        from another team, or moving it to the cloud with{" "}
        <A href="/ai-data-cloud-development/cloud-migration">cloud migration</A>, in stages that keep existing customers running.
      </>
    ),
    deliverables: ["Code and architecture audit", "Tenancy and data migration plan", "Staged release plan", "Technical debt register"],
  },
  {
    icon: LifeBuoy,
    title: "SaaS maintenance and product evolution",
    href: "/software-development/software-maintenance-support",
    linkText: "See maintenance and support",
    body: "Monitoring, security patches, dependency upgrades and a steady improvement cycle driven by product analytics, or a documented handover when you hire your own team.",
    deliverables: ["Monitoring and on-call process", "Patch and upgrade schedule", "Improvement cycles against metrics", "Handover documentation"],
  },
];

const TENANCY: { model: string; how: string; isolation: string; cost: string; fits: string }[] = [
  {
    model: "Pooled (shared database)",
    how: "All tenants share tables; every row carries a tenant ID",
    isolation: "Logical; enforced in code and, ideally, by database row-level security",
    cost: "Lowest per tenant; one system to operate",
    fits: "Most new B2B and B2C products, and plans with many small customers",
  },
  {
    model: "Bridge (schema per tenant)",
    how: "One database, a separate schema for each tenant",
    isolation: "Stronger; per-tenant backup and export are simpler",
    cost: "Moderate; migrations run once per schema",
    fits: "Hundreds rather than tens of thousands of tenants, with some isolation demands",
  },
  {
    model: "Siloed (database or stack per tenant)",
    how: "Each tenant gets its own database, or its own full deployment",
    isolation: "Strongest; supports data residency and customer-managed keys",
    cost: "Highest; more infrastructure and release automation per tenant",
    fits: "Enterprise or regulated tiers that pay for dedicated infrastructure",
  },
];

const TENANCY_PRACTICES: IconCard[] = [
  {
    icon: KeyRound,
    title: "Tenant-aware authorization",
    body: "The tenant is resolved from the signed-in session, or from a subdomain checked against the user's memberships, never from a field a user can edit. Every query is scoped to that tenant, and automated tests try to read another tenant's data on every build.",
  },
  {
    icon: Database,
    title: "Defense in depth for data",
    body: "Database row-level security as a second check behind application code, enforced for the application's database role so it cannot be bypassed and set per request on pooled connections, tenant IDs in every cache key and file path, and per-tenant encryption keys where the plan requires them.",
  },
  {
    icon: Activity,
    title: "Noisy-neighbour protection",
    body: (
      <>
        Per-tenant <A href="/resources/software-engineering/rate-limiting-throttling/">rate limits</A>, fair
        scheduling of background jobs and quotas on heavy operations, so one large customer cannot
        slow the product down for everyone else.
      </>
    ),
  },
  {
    icon: Boxes,
    title: "A path to stronger isolation",
    body: "Pooled products are designed so a tenant can later move to its own schema or database, which lets you sell an enterprise tier without rebuilding the product.",
  },
];

const BILLING_MODELS: { model: string; how: string; good: string; watch: string }[] = [
  { model: "Flat subscription", how: "One price per plan per month or year", good: "Simple to sell and forecast", watch: "Heavy users pay the same as light ones" },
  { model: "Per seat", how: "Price multiplied by active users", good: "Revenue grows with team adoption", watch: "Customers share logins to save money; seat sync needs care" },
  { model: "Usage-based", how: "Charged on metered events, such as API calls, documents or messages", good: "Price follows the value customers get", watch: "Less predictable revenue; metering must be accurate and auditable" },
  { model: "Hybrid", how: "A base subscription with included usage, then overage", good: "Predictable base, upside from heavy users", watch: "More complex invoices and entitlement rules" },
];

const BILLING_PRACTICES: IconCard[] = [
  {
    icon: RefreshCw,
    title: "The full subscription lifecycle",
    body: "Trial, active, past due, cancelled and reactivated, with upgrades and downgrades prorated, failed payments retried through dunning, and a clear rule for what each state allows in the product.",
  },
  {
    icon: ShieldCheck,
    title: "Entitlements separate from plans",
    body: "The product checks what a customer is entitled to, such as features, limits and seats, not which plan they are on. Pricing can then change without code changes across the product.",
  },
  {
    icon: BarChart3,
    title: "Metering you can audit",
    body: (
      <>
        Usage events are deduplicated with idempotency keys, aggregated per
        tenant and reconciled with invoices, so a customer who disputes a bill gets an answer from data.
      </>
    ),
  },
  {
    icon: Plug,
    title: "Billing webhooks that are safe to retry",
    body: (
      <>
        Payment provider events handled idempotently, verified by signature, retried safely and
        logged, as in our <A href="/resources/software-engineering/webhooks-done-right/">webhook practices</A>.
      </>
    ),
  },
];

const ACCOUNTS: IconCard[] = [
  {
    icon: Building2,
    title: "Organizations and workspaces",
    body: "An account model built for teams from the start: organizations, workspaces, invitations and ownership transfer. Adding teams to a single-user schema later is one of the most expensive SaaS rewrites.",
  },
  {
    icon: Users,
    title: "Roles and permissions per workspace",
    body: "Role-based access scoped to each workspace, enforced on the server, with custom roles as an upgrade for larger customers and an audit log of permission changes.",
  },
  {
    icon: KeyRound,
    title: "SSO and provisioning when buyers need it",
    body: (
      <>
        Email, social and passwordless sign-in at launch; SAML or OpenID Connect SSO, enforced MFA
        and SCIM provisioning when you sell to larger companies. See{" "}
        <A href="/resources/how-to/how-to-set-up-sso-for-your-saas-product/">how to set up SSO for a SaaS product</A>.
      </>
    ),
  },
  {
    icon: Rocket,
    title: "Onboarding designed around activation",
    body: (
      <>
        Self-serve sign-up that provisions a tenant automatically, guided first steps, sample data and
        helpful empty states, measured
        against the action that predicts a customer will stay.
      </>
    ),
  },
  {
    icon: ClipboardList,
    title: "Admin and support tools",
    body: "An internal console to find tenants, adjust plans, extend trials and view usage, with support access that the customer can see, is time-limited and is logged.",
  },
  {
    icon: Layers,
    title: "Notifications and background work",
    body: (
      <>
        Email, in-app and webhook notifications with user preferences, and background jobs for imports,
        exports and reports so the interface stays fast.
      </>
    ),
  },
];

const OPERATIONS: IconCard[] = [
  {
    icon: Activity,
    title: "Monitoring by tenant",
    body: (
      <>
        Logs, metrics and traces tagged with the tenant, so you can answer &ldquo;is it slow for this
        customer?&rdquo; in minutes, with alerts tied to service-level objectives.
      </>
    ),
  },
  {
    icon: GitBranch,
    title: "CI/CD with safe releases",
    body: (
      <>
        Automated tests on every change, deployments through a pipeline, and{" "}
        <A href="/resources/software-engineering/feature-flags/">feature flags</A> to release to a few
        tenants first. See <A href="/services/ci-cd-implementation/">CI/CD implementation</A>.
      </>
    ),
  },
  {
    icon: Database,
    title: "Backups and restore you have tested",
    body: (
      <>
        Point-in-time backups, restore drills against agreed recovery targets, and a plan for
        restoring one tenant without rolling back everyone else.
      </>
    ),
  },
  {
    icon: BarChart3,
    title: "Product analytics from day one",
    body: (
      <>
        Sign-up, activation, feature use, retention and expansion events in a{" "}
        <A href="/resources/product-management/product-analytics-stack/">product analytics stack</A>, tied to a north star metric.
      </>
    ),
  },
  {
    icon: CreditCard,
    title: "Cost per tenant",
    body: (
      <>
        Cloud and third-party costs attributed to customers and plans, so pricing covers what each
        tier really costs to serve. See <A href="/resources/cloud-devops/cloud-cost-optimization/">cloud cost optimization</A>.
      </>
    ),
  },
  {
    icon: ShieldCheck,
    title: "Security and SOC 2 readiness",
    body: (
      <>
        Encryption, secrets management, dependency scanning and audit logs that produce the
        evidence a SOC 2 auditor examines. That is the engineering part; policies, vendor and
        HR controls, and the audit itself are separate steps. See <A href="/resources/security-compliance/soc-2-compliance-for-saas/">SOC 2 for SaaS</A>.
      </>
    ),
  },
];

const MVP_VS_FULL: { area: string; mvp: string; full: string }[] = [
  { area: "Scope", mvp: "One core workflow that solves the main problem", full: "Several workflows, integrations and an ecosystem around them" },
  { area: "Tenancy", mvp: "Pooled multi-tenancy with tenant-scoped queries", full: "Isolation options per tier, data residency if required" },
  { area: "Billing", mvp: "One or two plans, card payments, trials", full: "Seats, usage metering, annual contracts, invoicing, tax" },
  { area: "Accounts", mvp: "Email sign-in, organizations, basic roles", full: "SSO, SCIM, custom roles, audit logs" },
  { area: "Integrations", mvp: "The one or two customers ask for first", full: "Public API, webhooks and a marketplace of integrations" },
  { area: "Operations", mvp: "Monitoring, backups, error tracking, analytics events", full: "SLOs, on-call, per-tenant cost tracking, multi-region where justified" },
];

type Phase = { title: string; text: string; outputs: string[] };

const PROCESS: Phase[] = [
  {
    title: "Product discovery",
    text: "Interviews with target customers, review of alternatives and a written view of the problem, the buyer and the pricing hypothesis.",
    outputs: ["Customer and problem brief", "Competitor and alternatives map", "Pricing hypothesis"],
  },
  {
    title: "Requirements and MVP scope",
    text: "User roles, journeys and the feature map, split into what the first paying customer needs and what can wait. This is where most budget is saved.",
    outputs: ["Prioritized feature map", "MVP scope document", "Written quote for the first release"],
  },
  {
    title: "UX and UI design",
    text: "Onboarding, the core workflow and billing screens designed and tested with target users before development.",
    outputs: ["User flows", "Tested clickable prototype", "Design system components"],
  },
  {
    title: "Architecture planning",
    text: "Tenancy model, data model, identity, billing integration, hosting and the decisions behind each, written down so later teams understand them.",
    outputs: ["Architecture decision records", "Tenancy and data model", "Security and access model"],
  },
  {
    title: "Development in sprints",
    text: "Two-week sprints with working software on staging, code review on every change and continuous integration. Billing and onboarding are built alongside features, not after them.",
    outputs: ["Working increments on staging", "Source code in your repository", "Sprint demos and updated forecast"],
  },
  {
    title: "Payments and subscription integration",
    text: "Plans, trials, checkout, the customer billing portal, webhooks and entitlement checks, tested against the payment provider's test environment.",
    outputs: ["Live plan and entitlement model", "Billing webhooks with retries", "Billing test scenarios"],
  },
  {
    title: "Quality assurance and security testing",
    text: "Automated unit, integration and end-to-end tests, cross-tenant access tests, load tests at expected launch volume and an OWASP-aligned security review.",
    outputs: ["Automated test suite", "Tenant isolation test results", "Security findings and fixes"],
  },
  {
    title: "Launch, monitoring and iteration",
    text: "Production deployment through the pipeline, monitoring and alerting, then improvement cycles driven by activation and retention data, with maintenance or a handover to your team.",
    outputs: ["Production environment in your cloud account", "Monitoring and runbooks", "Improvement backlog tied to metrics"],
  },
];

const STACK: { layer: string; items: LinkItem[]; note: ReactNode }[] = [
  {
    layer: "Frontend",
    items: [
      { label: "Next.js", href: "/technologies/nextjs/" },
      { label: "React", href: "/technologies/react/" },
      { label: "TypeScript", href: "/technologies/typescript/" },
    ],
    note: "Fast marketing pages and application screens from one codebase.",
  },
  {
    layer: "Backend",
    items: [
      { label: "Node.js", href: "/technologies/nodejs/" },
      { label: "Python", href: "/technologies/python/" },
      { label: ".NET", href: "/technologies/dotnet/" },
    ],
    note: (
      <>
        Chosen for the product and the team you will hire; see <A href="/compare/nodejs-vs-python/">Node.js vs Python</A>.
      </>
    ),
  },
  {
    layer: "Data",
    items: [
      { label: "PostgreSQL", href: "/technologies/postgresql/" },
      { label: "Redis", href: "/technologies/redis/" },
    ],
    note: "Relational data with row-level security for tenancy; Redis for caching, rate limits and queues.",
  },
  {
    layer: "Cloud and DevOps",
    items: [
      { label: "AWS", href: "/technologies/aws/" },
      { label: "Azure", href: "/technologies/azure/" },
      { label: "Google Cloud", href: "/technologies/google-cloud/" },
      { label: "Docker", href: "/technologies/docker/" },
      { label: "Terraform", href: "/technologies/terraform/" },
    ],
    note: (
      <>
        Infrastructure as code in your account; containers or serverless by workload (see{" "}
        <A href="/compare/kubernetes-vs-serverless/">Kubernetes vs serverless</A>).
      </>
    ),
  },
  {
    layer: "Billing",
    items: [{ label: "Stripe", href: "/platforms/stripe/" }],
    note: "Subscriptions, invoicing and customer portal; another provider where tax or merchant-of-record needs require it.",
  },
];

const AUDIENCES: IconCard[] = [
  {
    icon: Rocket,
    title: "Founders and startups",
    body: (
      <>
        A first release that proves customers will pay, built so it can grow. Start with discovery
        and an MVP; read <A href="/resources/product-management/the-mvp-trap/">the MVP trap</A> before
        you fix the scope. Already have an MVP? See{" "}
        <A href="/blogs/mvp-to-saas">how to turn an MVP into a SaaS product</A>. See also{" "}
        <A href="/industries/startups/">software for startups</A>.
      </>
    ),
  },
  {
    icon: Building2,
    title: "Established businesses launching SaaS",
    body: (
      <>
        Turning internal software or expertise into a product other companies buy. Tenancy, billing
        and support processes are new territory; internal tools for your own teams belong under{" "}
        <A href={CUSTOM_SOFTWARE_PATH}>custom software development</A>.
      </>
    ),
  },
  {
    icon: Layers,
    title: "Software companies scaling a product",
    body: (
      <>
        Enterprise readiness (SSO, audit logs, isolation tiers), performance work and extra capacity
        inside your codebase, through a <A href="/services/dedicated-development-teams/">dedicated team</A>.
      </>
    ),
  },
];

const INDUSTRIES: LinkItem[] = [
  { label: "FinTech SaaS", href: "/industries/fintech/" },
  { label: "Healthcare SaaS", href: "/industries/healthcare/" },
  { label: "EdTech and LMS platforms", href: "/solutions/lms-development/" },
  { label: "HR and recruitment SaaS", href: "/industries/hr-recruitment/" },
  { label: "Real estate SaaS", href: "/industries/real-estate/" },
  { label: "Logistics SaaS", href: "/industries/logistics/" },
];

// Typical stages. No prices: each release is quoted in writing.
const COST_TIERS = [
  { scope: "SaaS MVP", includes: "Core value loop, subscriptions, single-plan billing" },
  { scope: "Growth-stage platform", includes: "Plans and seats, admin, integrations, groundwork for security reviews such as SOC 2" },
  { scope: "Scale platform", includes: "Enterprise features: SSO, audit, white-label" },
];

const COST_DRIVERS = [
  "Number of core workflows and user roles",
  "Billing model: flat plans cost less to build than usage metering",
  "Tenancy and isolation requirements",
  "Integrations and a public API",
  "Compliance scope, such as SOC 2 readiness or HIPAA safeguards",
  "AI features and their running costs",
];

const BUILD_OPTIONS: { option: string; what: string; when: string; limits: string }[] = [
  { option: "Custom-built SaaS", what: "Your own product, code and roadmap", when: "The product is your business, or the workflow is new to the market", limits: "Highest upfront cost and time to launch" },
  { option: "White-label SaaS", what: "An existing product resold under your brand", when: "You need to test demand or sell a standard tool quickly", limits: "You share the vendor's roadmap, limits and margins; little defensibility" },
  { option: "Low-code platform", what: "An app assembled on a no-code or low-code platform", when: "Internal tools and early prototypes", limits: "Multi-tenancy, billing and scale hit platform limits; see low-code vs custom" },
];

// Facts as published on each case study page (content/case-studies.ts).
const CASE_STUDIES = [
  {
    title: "Telehealth platform",
    client: "Telehealth startup · Healthcare",
    href: "/case-studies/healthcare-telehealth-platform/",
    relevance: "One platform serving many providers and patients across 12 states",
    facts: ["Scaled from 50 to 200+ providers in 6 months", "Core platform built in 24 weeks", "99.95% system uptime"],
  },
  {
    title: "E-commerce operations platform",
    client: "D2C consumer goods brand · E-commerce",
    href: "/case-studies/ecommerce-ops-platform/",
    relevance: "Payment and marketplace integrations in one product",
    facts: ["14 separate apps replaced by one system", "Shopify, Amazon SP-API, Stripe and ShipStation integrations", "98.7% reduction in oversells"],
  },
  {
    title: "Fleet management platform",
    client: "Regional logistics company · Logistics",
    href: "/case-studies/logistics-fleet-management-platform/",
    relevance: "Customer portal, staff console and mobile app on one backend",
    facts: ["200+ vehicles across 15 states", "Driver app, dispatch console and customer portal", "Driver settlement cut from 14 days to 3"],
  },
];

const PREPARE = [
  "Who the customer is, and the problem they pay to solve today",
  "Evidence from conversations with potential customers",
  "A pricing hypothesis: per seat, per usage, flat or hybrid",
  "The must-have list for the first paying customer, and what can wait",
  "Integrations customers will expect on day one",
  "Security or compliance needs from your target buyers",
  "Your budget, your runway and who makes product decisions",
];

const VENDOR_QUESTIONS: { q: string; ours: ReactNode }[] = [
  { q: "Which tenancy model will you use, and how will you prove isolation?", ours: "A written tenancy decision, with automated cross-tenant access tests in the pipeline." },
  { q: "Is billing part of the first release?", ours: "Yes, when customers will sign up and pay on their own. For a small guided pilot, invoices can test willingness to pay first." },
  { q: "Who owns the code, cloud accounts and billing account?", ours: "You do, from the first commit, including the payment provider account." },
  { q: "What happens after launch?", ours: "Improvement cycles against your metrics, ongoing maintenance, or a documented handover to your own team." },
  {
    q: "Can you work with our existing team or code?",
    ours: (
      <>
        Yes. We start with a code review and work in your repositories and rituals; see{" "}
        <A href="/resources/hiring-developers/onboarding-external-dev-team-codebase/">onboarding an external team</A>.
      </>
    ),
  },
];

const FAQS = [
  {
    question: "What is the difference between SaaS and traditional software development?",
    answer:
      "Traditional software is built for one organization or installed separately for each customer. SaaS is one running product serving many customers, paid for by subscription and updated continuously. That adds work most projects never need: multi-tenant data isolation, subscription billing, self-serve onboarding, per-tenant monitoring and releases that must be safe for every customer at once. For software used only inside your own business, see [custom software development](/software-development/custom-software-development).",
  },
  {
    question: "Should we build multi-tenant from day one?",
    answer:
      "Usually yes, in its simplest form: a pooled model where every record carries a tenant ID and every query is scoped to it. It costs little extra at the start and avoids the most expensive SaaS rewrite. What usually waits is dedicated infrastructure per tenant, which is worth building when an enterprise contract pays for it. Our [multi-tenant SaaS architecture guide](/resources/architecture/multi-tenant-saas-architecture/) compares the models.",
  },
  {
    question: "How long does it take to build a SaaS MVP?",
    answer:
      "It depends on how many workflows, integrations and roles the first paying customer needs. The timeline is set in discovery, alongside the scope and a written quote. For a public launch, billing is included in the first release, so you can charge customers from day one.",
  },
  {
    question: "Should we charge per seat, flat or by usage?",
    answer:
      "Charge on the measure that grows with the value customers get. Seats suit collaboration tools, usage suits APIs and processing products, and flat tiers suit simple tools with predictable use. Many products settle on a hybrid. Build entitlements separately from plans so you can change pricing without rewriting the product. See [pricing and packaging for SaaS](/resources/product-management/pricing-packaging-saas/).",
  },
  {
    question: "Can you make our SaaS product SOC 2 ready?",
    answer:
      "We can build the controls and evidence that SOC 2 examines: access control, audit logging, change management through the pipeline, encryption, backups and monitoring. A SOC 2 report itself is issued by an independent CPA firm after it examines your organization, so readiness is the engineering part and the audit is a separate step. Our [SOC 2 compliance guide for SaaS](/resources/security-compliance/soc-2-compliance-for-saas/) explains the process.",
  },
  {
    question: "Can you take over an existing SaaS product?",
    answer:
      "Yes. We start with a code, infrastructure and security review covering tenancy, test coverage, dependencies and documentation, then agree on what to stabilize, what to keep and what to rebuild in stages, without interrupting existing customers.",
  },
  {
    question: "Is white-label SaaS cheaper than building our own?",
    answer:
      "At the start, almost always. White-label lets you test demand quickly, but you share the vendor's roadmap and margins and have little to differentiate on. Building makes sense when the product is the business. Our [build vs buy framework](/frameworks/build-vs-buy/) helps you decide with your own numbers.",
  },
  {
    question: "Who owns the code and the customer data?",
    answer:
      "You do. Code lives in your repositories, the product runs in your cloud account and the payment provider account is yours, from the first commit. If you hire an in-house team later, the documentation and decision records are already written.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "MVP development", href: "/software-development/mvp-development" },
  { label: "Software product development", href: "/services/software-product-development/" },
  { label: "Cloud-native development", href: "/services/cloud-native-development/" },
  { label: "UI/UX design", href: "/services/ui-ux-design/" },
  { label: "DevOps services", href: "/ai-data-cloud-development/devops-services" },
  { label: "QA and software testing", href: "/services/qa-software-testing/" },
  { label: "Enterprise software development", href: ENTERPRISE_SOFTWARE_PATH },
  { label: "Software architecture consulting", href: "/software-development/software-architecture-consulting" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "How to implement subscription billing", href: "/resources/how-to/how-to-implement-subscription-billing/" },
  { label: "Instrumenting product-led growth", href: "/resources/product-management/product-led-growth-instrumenting/" },
  { label: "API versioning strategies", href: "/resources/software-engineering/api-versioning-strategies/" },
  { label: "Multi-region architecture", href: "/resources/cloud-devops/multi-region-architecture/" },
  { label: "Scaling startup technology (ebook)", href: "/ebooks/scaling-startup-technology/" },
  { label: "Growing an MVP into a full product", href: "/blogs/mvp-to-full-product" },
  { label: "Technical debt: why startups should care", href: "/blogs/technical-debt-why-startups-should-care/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const saasDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: KEYWORDS,
  alternates: { canonical: canonicalUrl(SAAS_PATH) },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: canonicalUrl(SAAS_PATH),
    siteName: "ClickMasters",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(SAAS_PATH);
  // Names only: several cards link to a broader supporting page, so a url
  // here would misdescribe the offer.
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
        name: "SaaS Development",
        alternateName: "SaaS application development",
        serviceType: "SaaS development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "Software Development Services", url: canonicalUrl("/software-development") },
          { "@type": "Service", name: "MVP Development", url: canonicalUrl("/software-development/mvp-development") },
        ],
        hasOfferCatalog: { "@type": "OfferCatalog", name: "SaaS development services", itemListElement: offers },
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

export function SaasDevelopmentPage() {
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
              <p className={s.eyebrow}>SaaS development services</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">
                {H1}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/65">
                ClickMasters is a SaaS development company offering custom SaaS development for US
                founders, product teams and businesses launching software they sell by subscription. We take a product from
                discovery and MVP to a multi-tenant platform with subscription billing, team accounts,
                SSO and the monitoring to run it. Early architecture decisions are designed to avoid
                the common SaaS rewrites as customers arrive, and you own all of the code.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#estimate" className={s.ctaPrimary}>
                  Book a SaaS Scoping Call
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#process" className={s.ctaSecondary}>
                  See the Lifecycle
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
                Last updated <time dateTime={LAST_UPDATED}>December 23, 2026</time>
              </p>
            </div>

            <HeroFormCard formId="saas_development_hero" title="Tell us about your SaaS product" />
          </div>

          <aside aria-labelledby="next-steps-heading" className={`${s.cardBase} mt-12 p-7 md:p-8`}>
            <h2 id="next-steps-heading" className="text-lg font-medium tracking-tight">
              What a scoping call gives you
            </h2>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                ["Our team reads your idea", `A reply within ${REPLY_TIME_HOURS} hours, with questions and an honest first view, including whether a white-label or no-code test would be smarter first.`],
                ["A call about customers and scope", "Who pays, what the first release must do, the pricing model and the riskiest assumptions."],
                ["A discovery proposal", "A defined discovery phase ending in an MVP scope, an architecture outline and a written quote for the first release."],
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
              {["Billing in the first release", "Cross-tenant access tests in the pipeline", "Your code, cloud and payment accounts"].map((p) => (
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
                title: "What SaaS development involves",
                lead: (
                  <>
                    SaaS development, or SaaS application development, is building and operating software
                    that many customers use as a subscription service over the internet. The product is never finished. You run it
                    for every customer at once, charge them continuously and improve it from what
                    they do. That changes the engineering from the first line of code. It is one part
                    of our <A href="/software-development">software development services</A>.
                  </>
                ),
              }}
            />
            <Table caption="How SaaS differs from traditional software" minWidth="min-w-[680px]" head={["Factor", "Traditional software", "SaaS"]}>
              {SAAS_VS_TRADITIONAL.map((r) => (
                <tr key={r.factor}>
                  <th scope="row" className={rowHead}>{r.factor}</th>
                  <td className={td}>{r.traditional}</td>
                  <td className={td}>{r.saas}</td>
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
                title: "Our SaaS development services",
                lead: "From the first validated idea to a multi-tenant product built to grow. Each card lists what you receive, so proposals can be compared like for like.",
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
                      <Link href={item.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-100">
                        {item.linkText}
                        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </Section>

          {/* Tenancy */}
          <Section id="tenancy">
            <Header
              id="tenancy-heading"
              copy={{
                kicker: "Architecture",
                title: "Multi-tenant SaaS architecture and tenant isolation",
                lead: (
                  <>
                    A tenant is one customer organization. How tenants share infrastructure decides
                    your cost to serve, your security story and which customers you can sell to. There
                    is no single right model; it depends on customer size, data sensitivity, pricing and
                    growth plans. Our article on{" "}
                    <A href="/blogs/how-to-build-multi-tenant-saas-application">how to build a multi-tenant SaaS application</A>{" "}
                    goes deeper, and the{" "}
                    <A href="/resources/architecture/multi-tenant-saas-architecture/">multi-tenant architecture guide</A> is a
                    short summary.
                  </>
                ),
              }}
            />
            <Table caption="Multi-tenancy models compared: how they work, isolation, cost and fit" minWidth="min-w-[820px]" head={["Model", "How it works", "Isolation", "Cost to run", "Usually fits"]}>
              {TENANCY.map((r) => (
                <tr key={r.model}>
                  <th scope="row" className={rowHead}>{r.model}</th>
                  <td className={td}>{r.how}</td>
                  <td className={td}>{r.isolation}</td>
                  <td className={td}>{r.cost}</td>
                  <td className={td}>{r.fits}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              Single tenancy, a separate deployment for each customer, is the far end of the siloed
              model. It suits a few large customers with strict requirements, but every release has to
              be rolled out many times.
            </p>
            <IconCardGrid items={TENANCY_PRACTICES} />
          </Section>

          {/* Billing */}
          <Section id="billing">
            <Header
              id="billing-heading"
              copy={{
                kicker: "Revenue",
                title: "Subscription billing, pricing plans and usage metering",
                lead: (
                  <>
                    Billing is part of the product, not an add-on. Retrofitting it into a free beta
                    usually means reworking accounts, permissions and data. Our{" "}
                    <A href="/resources/how-to/how-to-implement-subscription-billing/">subscription billing guide</A> walks
                    through the build step by step.
                  </>
                ),
              }}
            />
            <Table caption="SaaS pricing models: how they work, strengths and what to watch" minWidth="min-w-[720px]" head={["Pricing model", "How it works", "Strength", "What to watch"]}>
              {BILLING_MODELS.map((r) => (
                <tr key={r.model}>
                  <th scope="row" className={rowHead}>{r.model}</th>
                  <td className={td}>{r.how}</td>
                  <td className={td}>{r.good}</td>
                  <td className={td}>{r.watch}</td>
                </tr>
              ))}
            </Table>
            <IconCardGrid items={BILLING_PRACTICES} />
          </Section>

          {/* Accounts */}
          <Section id="accounts">
            <Header
              id="accounts-heading"
              copy={{
                kicker: "Accounts",
                title: "Authentication, roles, onboarding and account management",
                lead: "Customers judge a SaaS product in its first minutes and its first security review. These are the account features that decide both.",
              }}
            />
            <IconCardGrid items={ACCOUNTS} />
          </Section>

          {/* Operations */}
          <Section id="operations">
            <Header
              id="operations-heading"
              copy={{
                kicker: "Operations",
                title: "Running, measuring and scaling a SaaS product",
                lead: (
                  <>
                    After launch, the product has to stay up for every customer, show you what they
                    do and cost less to serve as it grows. We set this up before launch, using our{" "}
                    <A href="/resources/cloud-devops/monitoring-observability-stack/">observability stack</A>.
                  </>
                ),
              }}
            />
            <IconCardGrid items={OPERATIONS} />
          </Section>

          {/* MVP */}
          <Section id="mvp">
            <Header
              id="mvp-heading"
              copy={{
                kicker: "Scope",
                title: "SaaS MVP development vs a full SaaS platform",
                lead: (
                  <>
                    An MVP is the smallest product someone will pay for, not a cut-down version of the
                    final vision. Building the right foundations early is what lets it grow into the full
                    platform. For MVPs that are not SaaS, see{" "}
                    <A href="/software-development/mvp-development">MVP development</A>.
                  </>
                ),
              }}
            />
            <Table caption="What a SaaS MVP includes compared with a full SaaS platform" minWidth="min-w-[640px]" head={["Area", "SaaS MVP", "Full platform"]}>
              {MVP_VS_FULL.map((r) => (
                <tr key={r.area}>
                  <th scope="row" className={rowHead}>{r.area}</th>
                  <td className={td}>{r.mvp}</td>
                  <td className={td}>{r.full}</td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Process */}
          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we deliver",
                title: "Our SaaS product development lifecycle",
                lead: (
                  <>
                    Eight stages from idea to a product that improves every sprint. You approve the
                    output of each stage before the next begins. Read more about{" "}
                    <A href="/process">how we run projects</A>.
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

          {/* Stack */}
          <Section id="stack">
            <Header
              id="stack-heading"
              copy={{
                kicker: "Technology",
                title: "SaaS technology stack",
                lead: "Our usual starting point is mainstream technology that is fast to build with and easy to hire for. We change it when the product needs something else, and record why.",
              }}
            />
            <Table caption="Technologies commonly used for SaaS development, by layer" minWidth="min-w-[640px]" head={["Layer", "Technologies", "How we use them"]}>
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

          {/* Who */}
          <Section id="who">
            <Header
              id="who-heading"
              copy={{
                kicker: "Who we build for",
                title: "SaaS development for startups, established businesses and software companies",
                lead: "The engineering is the same; what matters first is different at each stage.",
              }}
            />
            <IconCardGrid items={AUDIENCES} />
            <h3 className="mt-14 text-lg font-medium tracking-tight">Vertical SaaS by industry</h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60">
              Industry products add their own rules, such as payments regulation in fintech, patient
              data safeguards in healthcare and rostering in education: <LinkedList items={INDUSTRIES} />.
            </p>
          </Section>

          {/* Cost */}
          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budgeting",
                title: "SaaS development cost, and custom vs white-label",
                lead: (
                  <>
                    Cost follows scope and billing complexity. <A href="/contact">Contact us</A> and you
                    receive a free written quote that sets out what is included, the milestones and the expected timeline. For a first release only, see{" "}
                    <A href="/software-development/mvp-development">MVP development</A>.
                  </>
                ),
              }}
            />
            <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.35fr_0.65fr]">
              <div className="min-w-0 overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full min-w-[520px] border-collapse">
                  <caption className="sr-only">Typical SaaS product stages and what they include</caption>
                  <thead className="bg-white/[0.03]">
                    <tr>
                      <th scope="col" className={th}>Stage</th>
                      <th scope="col" className={th}>What it includes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {COST_TIERS.map((t) => (
                      <tr key={t.scope}>
                        <th scope="row" className={`${td} whitespace-nowrap text-left font-medium text-white/85`}>{t.scope}</th>
                        <td className={td}>{t.includes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">What drives SaaS cost</h3>
                <Bullets items={COST_DRIVERS} className="mt-4 text-sm text-white/60" />
                <p className="mt-5 text-sm leading-relaxed text-white/55">
                  Plan for running costs too: hosting, payment fees, email and any AI usage, all of
                  which grow with customers.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/55">
                  In the scale tier, &ldquo;white-label&rdquo; means letting your customers rebrand the
                  product with their own logo and domain. In the comparison below, it means reselling
                  another company&rsquo;s product under your brand.
                </p>
              </div>
            </div>

            <h3 className="mt-14 text-lg font-medium tracking-tight">Custom-built, white-label or low-code</h3>
            <Table caption="Custom-built SaaS compared with white-label and low-code options" minWidth="min-w-[720px]" head={["Option", "What it is", "When it fits", "Limits"]}>
              {BUILD_OPTIONS.map((r) => (
                <tr key={r.option}>
                  <th scope="row" className={rowHead}>{r.option}</th>
                  <td className={td}>{r.what}</td>
                  <td className={td}>{r.when}</td>
                  <td className={td}>
                    {r.option === "Low-code platform" ? (
                      <>
                        Multi-tenancy, billing and scale hit platform limits; see{" "}
                        <A href="/compare/low-code-vs-custom-development/">low-code vs custom development</A>
                      </>
                    ) : (
                      r.limits
                    )}
                  </td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Evidence */}
          <Section id="work">
            <Header
              id="work-heading"
              copy={{
                kicker: "Project evidence",
                title: "Platform work behind our SaaS practice",
                lead: "We have not yet published a case study for a subscription SaaS product. These three published projects show the platform engineering SaaS depends on: many users on one growing system, payment and marketplace integrations, and several user types on one backend. Figures are as reported on each case study page.",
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

          {/* Prepare */}
          <Section id="prepare">
            <Header
              id="prepare-heading"
              copy={{
                kicker: "Before you hire",
                title: "What to prepare before hiring a SaaS development company",
                lead: "You do not need a specification. These answers, even rough ones, make the first conversation far more useful and the quote far more accurate.",
              }}
            />
            <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Founder checklist</h3>
                <Bullets items={PREPARE} className="mt-4 text-sm text-white/60" />
              </div>
              <div className="min-w-0 overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full min-w-[520px] border-collapse">
                  <caption className="sr-only">Questions to ask a SaaS development company, and our answers</caption>
                  <thead className="bg-white/[0.03]">
                    <tr>
                      <th scope="col" className={th}>Ask every vendor</th>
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
          <Section id="estimate">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300/80">
                  <span className="font-mono tracking-normal text-white/60">{String(TOC.findIndex((t) => t.id === "estimate") + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-cyan-300/40" />
                  Start a project
                </p>
                <h2 id="estimate-heading" className={h2Class}>
                  Book a SaaS scoping call
                </h2>
                <p className={s.lead}>
                  Tell us about the product and who it is for. We aim to reply within{" "}
                  {REPLY_TIME_HOURS} hours with questions and the next step towards a scope and a
                  written quote for your first release.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">Helpful to include</h3>
                <Bullets
                  items={["The customer and the problem", "Where you are: idea, prototype, MVP or live product", "Your pricing idea and target launch date", "Any existing code, team or investors' requirements"]}
                  className="mt-3 text-sm text-white/60"
                />
                <p className="mt-6 text-sm text-white/50">
                  Prefer to talk first? <A href="/contact">Contact us</A>.
                </p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm compact formId="saas_development_scoping" />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "SaaS development FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          {/* Related */}
          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related software development services" items={RELATED_SERVICES} />
              <LinkList title="Guides for SaaS teams" items={RELATED_GUIDES} />
            </div>
            <SoftwareDevelopmentSiblings current={SAAS_PATH} />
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
            <Rocket aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              Turn your SaaS idea into a product customers pay for
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Bring the idea, the prototype or the product that has outgrown its first build. You will
              get a straight answer on scope, architecture and what to build first.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#estimate" className={s.ctaPrimary}>
                Book a SaaS Scoping Call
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

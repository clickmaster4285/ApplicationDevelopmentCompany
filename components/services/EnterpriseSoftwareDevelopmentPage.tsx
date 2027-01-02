// Enterprise Software Development service page
// (/software-development/enterprise-software-development). Supporting page of
// the Software Development pillar.
//
// Keyword ownership (see docs/SEO-ENTERPRISE-SOFTWARE-DEVELOPMENT-2026-12.md):
// - this page:      "enterprise software development" (+ company / services)
//                   and the multi-department concerns: architecture, identity,
//                   audit, reliability, integration, governance, adoption.
// - custom page:    "custom software development company", bespoke software.
// - enterprise web: "enterprise web development" (portals, intranets).
// - pillar:         "software development services".
//
// Claims policy: figures come from lib/company.ts (confirmed by the business)
// or published case studies. No prices are shown (business decision
// 2026-12-23: quote CTA only)
// (content/case-studies.ts). No certification, rating, retention figure or
// uptime promise is made on the company's behalf. NFR values in the
// requirements table are labelled as example wording, not commitments.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Blocks,
  Building2,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Database,
  FileCheck2,
  GitBranch,
  GraduationCap,
  KeyRound,
  Layers,
  LayoutGrid,
  Lock,
  Network,
  Plug,
  RefreshCw,
  Scale,
  ShieldCheck,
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
import { Header as SectionHeader, Section, Table, h2Class, rowHead, td, th, wrap, SoftwareDevelopmentSiblings } from "./ServicePageParts";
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

export const ENTERPRISE_SOFTWARE_PATH = "/software-development/enterprise-software-development";
const CUSTOM_SOFTWARE_PATH = "/software-development/custom-software-development";
const EAD_PATH = "/web-development/enterprise-web-development";

const TITLE = "Enterprise Software Development Company | ClickMasters";
const DESCRIPTION =
  "Enterprise software development for US organizations: integration audit, SSO, audit trails, tested recovery and phased rollout. Building software since 2014.";
const H1 = "Enterprise Software Development for Systems That Run Across Departments";
/** Date this page's content was last revised (WebPage.dateModified). */
const LAST_UPDATED = "2026-12-23";
const KEYWORDS = [
  "enterprise software development",
  "enterprise software development company",
  "enterprise software development services",
  "enterprise software solutions",
  "enterprise system integration",
  "enterprise software architecture",
  "legacy enterprise system modernization",
];

/** Sections listed in the "On this page" bar; ids match the <Section> ids below. */
const TOC: TocItem[] = [
  { id: "what-is", label: "What makes software enterprise" },
  { id: "challenges", label: "Problems it solves" },
  { id: "services", label: "Our services" },
  { id: "architecture", label: "Architecture and stack" },
  { id: "security", label: "Security and compliance" },
  { id: "reliability", label: "Reliability and recovery" },
  { id: "integration", label: "Integration and migration" },
  { id: "process", label: "Delivery process" },
  { id: "governance", label: "Governance and adoption" },
  { id: "engagement", label: "Engagement models" },
  { id: "industries", label: "Industries" },
  { id: "cost", label: "Cost and build vs buy" },
  { id: "work", label: "Project evidence" },
  { id: "choose", label: "Choosing a partner" },
  { id: "consult", label: "Book a consultation" },
  { id: "faq", label: "FAQs" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Software Development", path: "/software-development" },
  { name: "Enterprise Software Development", path: ENTERPRISE_SOFTWARE_PATH },
];

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

/** How an enterprise program differs from a single-team custom build. */
const DIFFERENCES: { factor: string; focused: string; enterprise: string }[] = [
  { factor: "Stakeholders", focused: "One sponsor and one team of users", enterprise: "Several departments with competing priorities, plus IT, security, legal and procurement" },
  { factor: "Existing systems", focused: "A few tools to connect", enterprise: "ERP, CRM, HRIS, identity, data warehouse and at least one legacy system that cannot be switched off" },
  { factor: "Access", focused: "A handful of roles", enterprise: "Roles per department and region, single sign-on, separation of duties and periodic access reviews" },
  { factor: "Evidence", focused: "Basic activity logs", enterprise: "Audit trails an auditor will sample, change history and documented controls" },
  { factor: "Failure cost", focused: "An inconvenience for one team", enterprise: "Stopped orders, missed payroll or a reportable incident, so recovery targets are written down" },
  { factor: "Rollout", focused: "One launch", enterprise: "Phased by department or region, with data migration, training and parallel running" },
];

const CHALLENGES: IconCard[] = [
  {
    icon: Unplug,
    title: "Departments working from different numbers",
    body: (
      <>
        Finance, operations and sales each keep their own version of the customer, order or stock
        record. An integration layer with clear data ownership gives every report the same source.
        Our <A href="/resources/digital-transformation/integration-middleware-ipaas-vs-custom/">iPaaS vs custom integration guide</A>{" "}
        explains the options.
      </>
    ),
  },
  {
    icon: RefreshCw,
    title: "A legacy core that blocks every change",
    body: (
      <>
        A system that holds twenty years of business rules but cannot be changed safely or
        staffed easily. Start with a{" "}
        <A href="/resources/digital-transformation/legacy-system-assessment/">legacy system assessment</A>, then
        replace it in stages instead of in one weekend. Our guide on{" "}
        <A href="/blogs/how-to-modernize-legacy-systems">how to modernize legacy systems</A> explains what to move first.
      </>
    ),
  },
  {
    icon: Workflow,
    title: "Cross-department approvals run on email",
    body: (
      <>
        Purchase requests, onboarding and exceptions that pass through four teams without a status
        anyone can see. We map the process first, as in our{" "}
        <A href="/resources/digital-transformation/process-mapping-before-automation/">process mapping guide</A>, then automate it.
      </>
    ),
  },
  {
    icon: KeyRound,
    title: "Access that nobody can fully explain",
    body: "Shared logins, leavers who still have access and permissions granted case by case. Auditors find it; attackers can too. Central identity, role design and logged changes fix the cause, not the symptom.",
  },
  {
    icon: BarChart3,
    title: "Reporting assembled by hand every month",
    body: (
      <>
        Analysts exporting from five systems into spreadsheets before every board meeting. A
        governed data model and{" "}
        <A href="/solutions/bi-dashboards/">BI dashboards</A> replace the monthly scramble with
        reports that refresh on their own.
      </>
    ),
  },
  {
    icon: Network,
    title: "Systems that slow down at the worst moment",
    body: (
      <>
        Quarter-close, open enrollment or seasonal peaks where the platform degrades exactly when
        the business needs it. The fix starts with measured load and{" "}
        <A href="/resources/architecture/capacity-planning/">capacity planning</A>, not guesswork.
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
    icon: Building2,
    title: "Enterprise platforms and systems of record",
    href: "/solutions/document-management-system/",
    linkText: "See document and records management",
    body: "Case, order, asset, contract and records platforms that several departments share, with one data model, field-level permissions and a full change history behind every record.",
    deliverables: ["Shared domain and data model", "Role and permission matrix", "Audit trail on sensitive records", "Admin console for business owners"],
  },
  {
    icon: LayoutGrid,
    title: "ERP and business management systems",
    href: "/services/erp-software-development/",
    linkText: "Explore ERP software development",
    body: "Custom ERP modules, or extensions that sit beside SAP, Dynamics or Oracle for the processes the package handles poorly, so you customize less of the core and upgrade it more easily.",
    deliverables: ["Module scope and fit-gap analysis", "Finance-safe posting rules", "Integration with the ERP core", "Module-by-module rollout plan"],
  },
  {
    icon: Plug,
    title: "Enterprise system integration and APIs",
    href: "/web-development/api-development",
    linkText: "See API development and integration",
    body: "An integration layer that replaces point-to-point scripts between ERP, CRM, HRIS, WMS and identity systems, with versioned APIs, retries, monitoring and a named owner for every data field.",
    deliverables: ["Integration map and data-ownership rules", "Versioned, documented APIs", "Dead-letter handling and alerts", "Integration runbooks"],
  },
  {
    icon: Workflow,
    title: "Enterprise workflow automation",
    href: "/solutions/workflow-automation/",
    linkText: "Learn about workflow automation",
    body: "Approval chains, delegations, SLAs and escalations across departments, configured as rules the business can read, with an exception queue for cases a rule should not decide.",
    deliverables: ["Current and target process maps", "Rules and approval matrix", "Exception and escalation queues", "Cycle-time measurements"],
  },
  {
    icon: RefreshCw,
    title: "Legacy enterprise system modernization",
    href: "/services/legacy-software-modernization/",
    linkText: "Explore legacy modernization",
    body: (
      <>
        Replacing an ageing core one capability at a time with the{" "}
        <A href="/resources/architecture/strangler-fig-legacy-replacement/">strangler fig pattern</A>,
        so the old system keeps running until each part has a tested replacement. Ageing installed
        Windows tools are rebuilt through{" "}
        <A href="/software-development/desktop-application-development">desktop application development</A>.
      </>
    ),
    deliverables: ["Code, data and dependency audit", "Capability-by-capability roadmap", "Parallel-run validation", "Decommission plan"],
  },
  {
    icon: Database,
    title: "Enterprise data, reporting and migration",
    href: "/services/data-migration/",
    linkText: "See data migration services",
    body: (
      <>
        Data models, pipelines and reporting with agreed metric definitions, plus migrations from
        old systems that are rehearsed and reconciled before cut-over. See also{" "}
        <A href="/ai-data-cloud-development/data-engineering">data engineering</A>.
      </>
    ),
    deliverables: ["Metric definitions and data dictionary", "Pipelines from source systems", "Migration rehearsal and reconciliation", "Role-specific dashboards"],
  },
  {
    icon: Users,
    title: "Employee, partner and customer portals",
    href: EAD_PATH,
    linkText: "See enterprise web development",
    body: (
      <>
        Portals and line-of-business applications that sit on the enterprise platform: an{" "}
        <A href="/solutions/employee-portal/">employee portal</A>,{" "}
        <A href="/solutions/vendor-portal/">vendor portal</A> or{" "}
        <A href="/solutions/customer-portal/">customer portal</A>, signed in through your identity
        provider.
      </>
    ),
    deliverables: ["Single sign-on for each audience", "Audience-specific permissions", "Accessible, responsive UI", "Usage analytics"],
  },
  {
    icon: ShieldCheck,
    title: "Security and identity engineering",
    href: "/services/cybersecurity-services/",
    linkText: "See cybersecurity services",
    body: "Single sign-on, automated provisioning, role design, encryption and audit logging added to new or existing systems, plus remediation of findings from a security review or penetration test.",
    deliverables: ["SSO and provisioning integration", "Role and access model", "Audit log design", "Remediation report"],
  },
];

/** Architecture decisions and what decides them. */
const DECISIONS: { decision: string; options: string; decides: ReactNode }[] = [
  {
    decision: "Application structure",
    options: "Modular monolith, or independently deployed services",
    decides: (
      <>
        How many teams must release independently and whether parts of the system scale very
        differently. Most programs start modular and split later; see{" "}
        <A href="/compare/monolith-vs-microservices/">monolith vs microservices</A>.
      </>
    ),
  },
  {
    decision: "Integration style",
    options: "Synchronous APIs, events and queues, or scheduled batch files",
    decides: (
      <>
        Whether the caller needs an answer immediately, the volume of changes and what the other
        system supports. Queued work follows our{" "}
        <A href="/resources/software-engineering/background-jobs-queues/">background jobs and queues</A> patterns.
      </>
    ),
  },
  {
    decision: "Data architecture",
    options: "One relational database with clear schemas, a database per service, plus a separate analytics store",
    decides: "How strictly records must stay consistent across modules, and how heavy reporting is compared with day-to-day transactions.",
  },
  {
    decision: "Hosting",
    options: "Your AWS, Azure or Google Cloud account, hybrid, or on-premises",
    decides: (
      <>
        Data residency, existing cloud contracts, regulation and your operations team&rsquo;s
        skills. Regulated hybrid setups are covered in{" "}
        <A href="/resources/cloud-devops/hybrid-cloud-regulated-industries/">hybrid cloud for regulated industries</A>.
      </>
    ),
  },
  {
    decision: "Tenancy",
    options: "Shared database with row-level isolation, schema per tenant, or dedicated stacks",
    decides: (
      <>
        Relevant when one platform serves subsidiaries, franchises or customers. Isolation needs
        and per-tenant reporting decide it; see{" "}
        <A href="/resources/architecture/multi-tenant-saas-architecture/">multi-tenant architecture</A>.
        Selling the platform to other companies makes it a product; see our{" "}
        <A href="/software-development/saas-development">SaaS development company</A> page.
      </>
    ),
  },
  {
    decision: "Identity",
    options: "Your identity provider over SAML 2.0 or OpenID Connect, with SCIM provisioning where supported",
    decides: "Which identity provider you run today, and whether partners or customers need separate sign-in.",
  },
];

const STACK: { layer: string; items: LinkItem[]; note: string }[] = [
  {
    layer: "Backend",
    items: [
      { label: ".NET", href: "/technologies/dotnet/" },
      { label: "Java", href: "/technologies/java/" },
      { label: "Spring Boot", href: "/technologies/spring-boot/" },
      { label: "Node.js", href: "/technologies/nodejs/" },
      { label: "Python", href: "/technologies/python/" },
    ],
    note: "Chosen to match the skills of the team that will own the system after launch.",
  },
  {
    layer: "Frontend",
    items: [
      { label: "React", href: "/technologies/react/" },
      { label: "Angular", href: "/technologies/angular/" },
      { label: "TypeScript", href: "/technologies/typescript/" },
    ],
    note: "Data-dense, keyboard-friendly interfaces built on a shared design system.",
  },
  {
    layer: "Data",
    items: [
      { label: "PostgreSQL", href: "/technologies/postgresql/" },
      { label: "MySQL", href: "/technologies/mysql/" },
      { label: "Redis", href: "/technologies/redis/" },
      { label: "MongoDB", href: "/technologies/mongodb/" },
    ],
    note: "Relational for systems of record; caches and document stores where the access pattern calls for them.",
  },
  {
    layer: "Cloud and operations",
    items: [
      { label: "AWS", href: "/technologies/aws/" },
      { label: "Azure", href: "/technologies/azure/" },
      { label: "Google Cloud", href: "/technologies/google-cloud/" },
      { label: "Kubernetes", href: "/technologies/kubernetes/" },
      { label: "Terraform", href: "/technologies/terraform/" },
    ],
    note: "Infrastructure as code in accounts you own; orchestration only where the workload justifies it.",
  },
  {
    layer: "APIs",
    items: [
      { label: "REST", href: "/technologies/rest-api/" },
      { label: "GraphQL", href: "/technologies/graphql/" },
    ],
    note: "Versioned contracts; see GraphQL vs REST for how we choose.",
  },
];

const SECURITY: IconCard[] = [
  {
    icon: KeyRound,
    title: "Single sign-on and identity lifecycle",
    body: (
      <>
        Sign-in through your identity provider, such as Okta or Microsoft Entra ID, over SAML 2.0
        or OpenID Connect, with multi-factor authentication enforced there. With SCIM provisioning,
        a leaver disabled in the directory is deprovisioned in the application as well, and their
        active sessions and tokens are revoked rather than left to expire. See{" "}
        <A href="/resources/how-to/how-to-set-up-sso-for-your-saas-product/">how SSO is set up</A>.
      </>
    ),
  },
  {
    icon: Users,
    title: "Role-based access and separation of duties",
    body: "Permissions by role, record and, where needed, field, enforced on the server rather than hidden in the interface. Conflicting duties are separated: the person who creates a supplier cannot approve that supplier's first payment.",
  },
  {
    icon: FileCheck2,
    title: "Audit trails auditors can use",
    body: (
      <>
        Append-only logs of who changed what, when, from where, and the value before and after,
        exportable for sampling. Our{" "}
        <A href="/resources/architecture/designing-for-auditability/">designing for auditability</A> guide shows the model.
      </>
    ),
  },
  {
    icon: Lock,
    title: "Encryption and secrets",
    body: (
      <>
        TLS in transit, encryption at rest with keys in your cloud&rsquo;s key management service,
        and secrets in a managed vault, never in code or tickets. See{" "}
        <A href="/resources/cloud-devops/managing-secrets/">managing secrets</A>.
      </>
    ),
  },
  {
    icon: GitBranch,
    title: "Secure development lifecycle",
    body: (
      <>
        Dependency, static and secret scanning on every merge, threat modeling for sign-in, payment
        and upload features, and{" "}
        <A href="/resources/security-compliance/owasp-top-10-business-applications/">OWASP Top 10</A>{" "}
        classes tested in QA. We plan for an independent{" "}
        <A href="/resources/security-compliance/penetration-testing-expectations/">penetration test</A> before go-live.
      </>
    ),
  },
  {
    icon: Database,
    title: "Data governance",
    body: (
      <>
        Every field has an owning system and an owning team, data is classified by sensitivity,
        retention rules are enforced by scheduled jobs, and test environments use{" "}
        <A href="/resources/qa-testing/test-data-management/">masked or synthetic data</A>.
      </>
    ),
  },
];

/** Non-functional requirements: example wording, not commitments. */
const NFRS: { req: string; means: string; example: string; verify: ReactNode }[] = [
  {
    req: "Availability",
    means: "How much downtime the business can accept",
    example: "Order API available 99.9% of each month, excluding announced maintenance windows",
    verify: (
      <>
        Uptime monitoring against a service-level objective (see{" "}
        <A href="/resources/cloud-devops/sre-error-budgets-slos/">SLOs and error budgets</A>)
      </>
    ),
  },
  {
    req: "Recovery time objective (RTO)",
    means: "How fast service must return after a failure",
    example: "Order processing restored within 4 hours of losing the primary region",
    verify: (
      <>
        Timed restore drill, repeated on a schedule (see{" "}
        <A href="/resources/cloud-devops/disaster-recovery-rto-rpo/">RTO and RPO</A>)
      </>
    ),
  },
  {
    req: "Recovery point objective (RPO)",
    means: "How much recent data the business can afford to lose",
    example: "No more than 15 minutes of committed transactions",
    verify: "Point-in-time recovery test that compares restored records with the source",
  },
  {
    req: "Peak load",
    means: "The busiest realistic hour, not the average day",
    example: "1,500 concurrent users at quarter-close with 95% of page loads under one second",
    verify: (
      <>
        Load test above the stated peak before go-live (see{" "}
        <A href="/resources/qa-testing/performance-testing-jmeter-k6/">performance testing with JMeter and k6</A>)
      </>
    ),
  },
  {
    req: "Auditability",
    means: "What must be provable later, and to whom",
    example: "Every change to a payment record logged with user, time, and old and new values",
    verify: "Audit log review as a UAT acceptance criterion",
  },
  {
    req: "Retention",
    means: "How long each record type is kept, and when it must be deleted",
    example: "Financial records kept for the period your auditors set; personal data purged on a verified request",
    verify: "Scheduled retention jobs with logged deletions",
  },
];

const RELIABILITY: IconCard[] = [
  {
    icon: BarChart3,
    title: "Observability before launch",
    body: (
      <>
        Structured logs, metrics, traces and alerts that page a named person, set up before the
        first user signs in. See our{" "}
        <A href="/resources/cloud-devops/monitoring-observability-stack/">observability stack</A>.
      </>
    ),
  },
  {
    icon: GitBranch,
    title: "Releases that can be reversed",
    body: (
      <>
        Automated pipelines, <A href="/resources/cloud-devops/blue-green-vs-canary/">blue-green or canary releases</A>{" "}
        and <A href="/resources/software-engineering/feature-flags/">feature flags</A>, so a bad
        change is switched off in minutes instead of fixed under pressure.
      </>
    ),
  },
  {
    icon: Database,
    title: "Schema changes without downtime",
    body: (
      <>
        Expand-and-contract database migrations that keep old and new code working during a
        release, as in our{" "}
        <A href="/resources/software-engineering/zero-downtime-database-migrations/">zero-downtime migrations</A> guide.
      </>
    ),
  },
  {
    icon: Network,
    title: "Resilience sized to the RTO",
    body: (
      <>
        Backups with tested restores for most systems; standby capacity or{" "}
        <A href="/resources/cloud-devops/multi-region-architecture/">multi-region architecture</A>{" "}
        only where the recovery target justifies the extra running cost.
      </>
    ),
  },
];

const INTEGRATION_METHODS: { method: string; use: string; watch: string }[] = [
  { method: "REST or GraphQL APIs", use: "Real-time reads and writes where both systems support them", watch: "Rate limits, versioning and idempotent writes so retries never create duplicates" },
  { method: "Webhooks and event streams", use: "Reacting to changes, such as a new order or a status update, without polling", watch: "Ordering, replays and a dead-letter queue for events that fail" },
  { method: "Message queues", use: "High-volume or slow work that must not block users", watch: "Back-pressure, retries with limits and monitoring of queue depth" },
  { method: "EDI and SFTP batch files", use: "Trading partners, banks and older systems that exchange files on a schedule", watch: "File validation, partial failures and reconciliation of totals" },
  { method: "Database-level or change data capture", use: "Legacy systems with no API, when the vendor allows it", watch: "Read-only access, schema changes and load on the source system" },
  { method: "Robotic process automation", use: "A last resort for screens with no other interface", watch: "Brittleness when the screen changes; plan to replace it" },
];

const INTEGRATION_TARGETS: { group: string; items: LinkItem[]; extra?: string }[] = [
  {
    group: "ERP and finance",
    items: [
      { label: "SAP", href: "/platforms/sap/" },
      { label: "Microsoft Dynamics", href: "/platforms/microsoft-dynamics/" },
      { label: "Oracle", href: "/platforms/oracle/" },
      { label: "Odoo", href: "/platforms/odoo/" },
    ],
    extra: "NetSuite and QuickBooks",
  },
  {
    group: "CRM and service",
    items: [
      { label: "Salesforce", href: "/platforms/salesforce/" },
      { label: "HubSpot", href: "/platforms/hubspot/" },
      { label: "ServiceNow", href: "/platforms/servicenow/" },
      { label: "Zoho", href: "/platforms/zoho/" },
    ],
  },
  {
    group: "Identity",
    items: [],
    extra: "Okta, Microsoft Entra ID and other SAML or OpenID Connect providers",
  },
  {
    group: "Payments",
    items: [{ label: "Stripe", href: "/platforms/stripe/" }],
    extra: "and bank file formats",
  },
  {
    group: "Healthcare",
    items: [{ label: "HL7 and FHIR", href: "/resources/industry-insights/hl7-fhir-integration-primer/" }],
    extra: "EHR systems",
  },
];

const MIGRATION_STEPS: { title: string; text: string }[] = [
  { title: "Profile", text: "Measure the source data: volumes, duplicates, missing values and records that break the rules the new system will enforce." },
  { title: "Map and agree rules", text: "Map every field to its destination and write cleansing rules that the owning team signs off, not the developers." },
  { title: "Rehearse", text: "Run the full migration on staging more than once, timing each run so the cut-over window is based on evidence." },
  { title: "Reconcile", text: "Compare record counts, financial totals and a sample of individual records between source and target, and publish the report." },
  { title: "Run in parallel", text: "Where risk is high, run old and new systems side by side for a period and compare their outputs." },
  { title: "Cut over with a way back", text: "A go/no-go checklist, a named decision-maker and a tested rollback plan for the cut-over window." },
];

type Phase = { title: string; text: string; outputs: string[]; risk: string };

const PROCESS: Phase[] = [
  {
    title: "Discovery with stakeholders and operational users",
    text: "We interview the sponsors and the people who do the work: the AP clerk, the dispatcher, the claims handler. We then reconcile what leadership wants with how the work is actually done.",
    outputs: ["Stakeholder map and RACI", "Current and target process maps", "Prioritized requirements", "Success measures agreed by the sponsor"],
    risk: "A system that matches the org chart but not the work, so users route around it.",
  },
  {
    title: "Integration audit and non-functional requirements",
    text: "Every system, interface and data flow the program touches is mapped and tested for access before any price is committed. Availability, recovery, load, retention and audit needs are written down as measurable requirements.",
    outputs: ["Integration inventory with owners", "Written non-functional requirements", "Data quality profile", "Risk register, first version"],
    risk: "Integration surprises in month six, which are the most common cause of enterprise overruns.",
  },
  {
    title: "Architecture and phase plan",
    text: "We choose the structure, data model, hosting and identity approach, and record each significant choice and its trade-offs. The scope is then split into phases that each deliver value on their own.",
    outputs: ["Architecture decision records", "Security and access model", "Phase plan with milestone gates", "Written quote for the first phase"],
    risk: "Big-bang scope, and decisions nobody can explain in year three.",
  },
  {
    title: "UX for enterprise users",
    text: "Screens designed for people who use the system all day: dense data, keyboard shortcuts and bulk actions, tested with real users before development. Built on a shared design system so every module feels like one product.",
    outputs: ["Role-based user journeys", "Tested prototypes", "Design system components", "Accessibility notes"],
    risk: "Low adoption because the new system is slower to use than the spreadsheet it replaced.",
  },
  {
    title: "Engineering in phases",
    text: "Two-week sprints, code review on every change and continuous integration, with working software on staging. Demos are held with the department receiving the phase, not only with the sponsor.",
    outputs: ["Working increments on staging", "Automated test suite", "Sprint demo notes", "Updated risk register and forecast"],
    risk: "Discovering at the end that the software does not fit, when changes cost the most.",
  },
  {
    title: "Testing: functional, load, security and UAT",
    text: "Unit, integration and end-to-end tests run on every change. Before each release we load test against the written peak, run a restore drill against the recovery targets, complete security testing and run user acceptance testing with each department.",
    outputs: ["Load and restore test results", "Security findings and fixes", "UAT sign-off per department", "Release readiness checklist"],
    risk: "Requirements that were written down but never proven.",
  },
  {
    title: "Phased rollout and data migration",
    text: "Each phase goes live for one department, region or workflow at a time, using a rehearsed and reconciled migration. A named decision-maker gives the go or no-go, and a rollback plan is ready.",
    outputs: ["Reconciliation reports", "Cut-over runbook", "Rollback plan", "Hypercare rota"],
    risk: "A single cut-over that stops the business if anything goes wrong.",
  },
  {
    title: "Adoption, support and handover",
    text: "Floor support during go-live, adoption tracked by role, and then either ongoing support with agreed response times or a documented handover to your own team.",
    outputs: ["Adoption measures by role", "Runbooks and support process", "Handover documentation", "Roadmap for the next phase"],
    risk: "Expensive software that is live but unused, or a system only the vendor understands.",
  },
];

const GOVERNANCE: IconCard[] = [
  {
    icon: ClipboardList,
    title: "Steering and clear ownership",
    body: "A steering group with the sponsor, department leads and IT meets on a fixed cadence. A RACI agreed in the first week names who decides scope, who accepts each phase and who owns each integration.",
  },
  {
    icon: CheckCircle2,
    title: "Milestone gates",
    body: "Each phase ends with acceptance criteria you approve before the next one starts, and you can stop between phases with working software and complete documentation.",
  },
  {
    icon: Scale,
    title: "Change control with the cost stated",
    body: "Every change request is estimated in writing, with its effect on cost and schedule, before anyone approves it. Short phases keep the gap between decisions and delivered software small.",
  },
  {
    icon: FileCheck2,
    title: "Written status and a live risk register",
    body: "Written status against the plan, a risk register reviewed at every steering meeting, and escalation paths named in the statement of work.",
  },
  {
    icon: GraduationCap,
    title: "Change management and adoption",
    body: (
      <>
        A champion in each department, role-based training before go-live, floor support during it
        and adoption measured by role afterwards. Our{" "}
        <A href="/resources/digital-transformation/change-management-software-rollouts/">change management guide</A> covers the method.
      </>
    ),
  },
  {
    icon: Blocks,
    title: "Long-term ownership",
    body: (
      <>
        Your repositories and cloud accounts from the first commit, plus decision records, runbooks
        and documentation your own team can take over. See{" "}
        <A href="/software-development/software-maintenance-support">software maintenance and support</A>.
      </>
    ),
  },
];

const ENGAGEMENT: IconCard[] = [
  {
    icon: ClipboardList,
    title: "Quoted phase by phase",
    body: "Each phase is specified and then quoted, so you fund one increment of value at a time instead of committing to the whole program upfront.",
  },
  {
    icon: RefreshCw,
    title: "Time and materials with a cap",
    body: "For research-heavy work or programs that are still being shaped. Billed for time used, with sprint-level reporting and a budget ceiling you control.",
  },
  {
    icon: Users,
    title: "Dedicated team",
    body: (
      <>
        A stable team for multi-year programs, working alongside your IT department on your
        roadmap and in your tools. See{" "}
        <A href="/services/dedicated-development-teams/">dedicated development teams</A>.
      </>
    ),
  },
];

const INDUSTRIES: (LinkItem & { text: ReactNode })[] = [
  {
    label: "Manufacturing",
    href: "/industries/manufacturing/",
    text: (
      <>
        Production, quality and maintenance records connected to ERP and shop-floor systems. See{" "}
        <A href="/resources/industry-insights/smart-manufacturing-iiot-mes/">IIoT and MES</A>.
      </>
    ),
  },
  {
    label: "Healthcare",
    href: "/industries/healthcare/",
    text: (
      <>
        Clinical and administrative workflows with HL7/FHIR interfaces and access controls that
        follow our <A href="/resources/security-compliance/hipaa-software-development-checklist/">HIPAA development checklist</A>.
      </>
    ),
  },
  {
    label: "Banking and finance",
    href: "/industries/banking/",
    text: (
      <>
        Ledgers, reconciliations and approval chains where every posting is traceable. See our{" "}
        <A href="/resources/architecture/fintech-ledger-reference-architecture/">ledger reference architecture</A>.
      </>
    ),
  },
  {
    label: "Insurance",
    href: "/industries/insurance/",
    text: "Policy, claims and document workflows built around legacy policy administration systems that cannot be switched off.",
  },
  {
    label: "Logistics",
    href: "/industries/logistics/",
    text: "Dispatch, tracking, settlement and telematics integration, as in our published fleet platform case study.",
  },
  {
    label: "Government",
    href: "/industries/government/",
    text: "Case and records systems where accessibility, records retention and procurement rules shape the design.",
  },
  {
    label: "Energy and utilities",
    href: "/industries/energy-utilities/",
    text: "Asset, field work and outage processes that span control rooms, field crews and customer service.",
  },
];

// Typical program scopes. No prices: each phase is quoted in writing.
// (content/cost.ts, /cost/custom-software-development-cost). Keep in step.
const COST_TIERS = [
  { scope: "Company platform", example: "Cross-department system with portals and reporting" },
  { scope: "Enterprise program", example: "Phased, multi-module delivery with compliance scope" },
];

const COST_DRIVERS = [
  "Number of departments, roles and approval paths",
  "Integrations, especially legacy systems without usable APIs",
  "Data migration volume, quality and the number of source systems",
  "Audit, retention and compliance evidence requirements",
  "Availability and recovery targets, which set the infrastructure",
  "Rollout model: regions, languages, training and parallel running",
];

const COST_GUIDES: LinkItem[] = [
  { label: "Custom software development cost", href: "/cost/custom-software-development-cost/" },
  { label: "Mid-market ERP implementation cost", href: "/cost/erp-implementation-cost-mid-market/" },
  { label: "Legacy modernization cost", href: "/cost/legacy-modernization-cost/" },
  { label: "API integration cost", href: "/cost/api-integration-cost/" },
  { label: "Cloud migration cost estimation", href: "/resources/software-cost-guides/cloud-migration-cost-estimation/" },
];

const BUILD_BUY: { title: string; when: string[] }[] = [
  {
    title: "Configure a package",
    when: ["The process is standard across your industry", "Per-seat licensing still works at your headcount", "You can accept the vendor's roadmap"],
  },
  {
    title: "Build the differentiating part",
    when: ["The process is how you compete or serve customers", "Customizing the package would cost more than building", "You need control of data, integrations and roadmap"],
  },
  {
    title: "Hybrid: keep the core, build around it",
    when: ["The package handles finance or HR well", "A few workflows do not fit and drive workarounds", "Upgrades matter, so the core stays uncustomized"],
  },
];

// Facts exactly as published on each case study page (content/case-studies.ts).
const CASE_STUDIES = [
  {
    title: "Telehealth platform",
    client: "Telehealth startup · Healthcare",
    href: "/case-studies/healthcare-telehealth-platform/",
    relevance: "Regulated data, audit trails and EHR integration",
    facts: [
      "FHIR and HL7v2 integration with Epic, Cerner and athenahealth",
      "Audit trails for all patient data access",
      "Compliance audit time cut from 2 weeks to 2 days; 99.95% uptime",
    ],
  },
  {
    title: "Fleet management platform",
    client: "Regional logistics company · Logistics",
    href: "/case-studies/logistics-fleet-management-platform/",
    relevance: "Multi-role operations platform with telematics integration",
    facts: [
      "200+ vehicles across 15 states on one dispatch view",
      "Samsara, ELD and mapping integrations",
      "Driver settlement cut from 14 days to 3",
    ],
  },
  {
    title: "E-commerce operations platform",
    client: "D2C consumer goods brand · E-commerce",
    href: "/case-studies/ecommerce-ops-platform/",
    relevance: "Consolidating disconnected systems into one source of truth",
    facts: [
      "14 separate apps replaced by one operations system",
      "Shopify, Amazon SP-API, Stripe and ShipStation integrations",
      "98.7% reduction in oversells",
    ],
  },
];

const VENDOR_QUESTIONS: { q: string; why: ReactNode; ours: ReactNode }[] = [
  {
    q: "Which certifications do you hold, and can we see the report?",
    why: "A vendor's own SOC 2 or ISO 27001 covers how the vendor operates, not the software it builds for you. Both questions matter, and they are different questions.",
    ours: (
      <>
        We answer from our current <A href="/about/security/">security documentation</A> and will
        not describe compliance support as certification.
      </>
    ),
  },
  {
    q: "How will you get through our security review and procurement?",
    why: "Enterprise deals often stall in vendor onboarding, not in engineering.",
    ours: "We complete security questionnaires and vendor assessments, and work through NDAs, MSAs and statements of work as standard.",
  },
  {
    q: "Who is on the team, and do you subcontract?",
    why: (
      <>
        You need to know who has access to your code and data. See{" "}
        <A href="/resources/hiring-developers/ip-protection-outsourced-teams/">IP protection with outsourced teams</A>.
      </>
    ),
    ours: "The team is named before work starts, and IP assignment flows down to every contributor.",
  },
  {
    q: "How will you prove the system meets our load and recovery needs?",
    why: "\"Scalable\" and \"highly available\" mean nothing without numbers and tests.",
    ours: "Written non-functional requirements, with load tests and restore drills before go-live.",
  },
  {
    q: "How will you verify our migrated data?",
    why: "Migration errors surface months later, in reports and invoices.",
    ours: "Rehearsed migrations with reconciliation reports that the data owners sign off.",
  },
  {
    q: "How will you work with our internal IT team?",
    why: "Unclear ownership between vendor and IT creates gaps nobody notices until an incident.",
    ours: "A RACI agreed in the first week; your standards for infrastructure, identity and change control apply.",
  },
  {
    q: "What happens if we part ways?",
    why: (
      <>
        Plan the exit before you start. See{" "}
        <A href="/resources/hiring-developers/switching-development-vendors/">switching development vendors</A>.
      </>
    ),
    ours: "Your repositories and accounts from day one, with documentation, decision records and runbooks as contract deliverables.",
  },
];

const BRIEF_CHECKLIST = [
  "The departments and processes involved, and who sponsors the work",
  "The systems in place today, including any that must stay",
  "Rough user numbers, regions and peak periods",
  "Security, audit or regulatory requirements you already know about",
  "Any deadline, budget range or procurement steps",
];

const FAQS = [
  {
    question: "What is the difference between enterprise software development and custom software development?",
    answer:
      "Both build software for one organization. Enterprise software development is custom development at organizational scale: several departments share the system, it connects to ERP, CRM and identity platforms, and it needs single sign-on, audit trails, written recovery targets and a phased rollout. A focused business tool for one team rarely needs all of that. For single-team or single-process projects, see our [custom software development](/software-development/custom-software-development) page.",
  },
  {
    question: "What is the difference between enterprise software development and enterprise web development?",
    answer:
      "We use enterprise software development for the whole program: architecture, integration, security, governance and rollout across departments. [Enterprise web development](/web-development/enterprise-web-development) covers the browser-based platforms built on that foundation, such as portals, intranets and approval tools. Many programs include both.",
  },
  {
    question: "How long does enterprise software development take?",
    answer:
      "Enterprise programs are delivered in phases, and the first phase is scoped so that one department or workflow gets usable software as early as possible. The full timeline depends on the number of departments, integrations and migrations, and on how quickly decisions are made. That is why the timeline is one of the outputs of discovery, along with the phase plan and a written quote for the first phase.",
  },
  {
    question: "Are you SOC 2, HIPAA or ISO 27001 certified?",
    answer:
      "We do not list any certifications on this site, so ask for our current security documentation during evaluation and judge us on that. It also helps to separate three things. First, building software with the controls a framework expects, which is our job. Second, your organization's compliance program. Third, independent attestation, such as a SOC 2 report issued by a CPA firm. There is no official HIPAA certification for software; HIPAA compliance depends on how the software is configured, operated and governed. The compliance panel in the security section above links to our guide for each framework.",
  },
  {
    question: "Can you work alongside our internal IT team?",
    answer:
      "Yes. Most enterprise programs are collaborations. Your team usually owns infrastructure, identity and standards, and we bring architecture and build capacity. A RACI agreed in the first week makes ownership explicit, and the handover documentation means your team can take over parts of the system whenever it is ready.",
  },
  {
    question: "What happens to our legacy system during the build?",
    answer:
      "It keeps running. We replace it one capability at a time, with parallel running and reconciliation where the risk justifies it, so there is no single cut-over that stops the business. Our [legacy software modernization](/services/legacy-software-modernization/) service and [legacy system assessment guide](/resources/digital-transformation/legacy-system-assessment/) explain the approach.",
  },
  {
    question: "How do you handle data migration?",
    answer:
      "As its own workstream. We profile the source data, agree cleansing rules with the teams that own the data, rehearse the migration on staging, and reconcile counts, totals and sampled records before cut-over. Every cut-over has a tested rollback plan. Our [data migration planning guide](/resources/digital-transformation/data-migration-planning/) covers the method.",
  },
  {
    question: "Who owns the code and the infrastructure?",
    answer:
      "You do. Code lives in your repositories and runs in your cloud accounts from the first commit, and IP assignment covers every contributor. Our [NDA, MSA and SOW guide](/resources/hiring-developers/nda-msa-sow-contract-stack/) describes the commitments.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Enterprise web development", href: EAD_PATH },
  { label: "Custom software development", href: CUSTOM_SOFTWARE_PATH },
  { label: "Software architecture consulting", href: "/software-development/software-architecture-consulting" },
  { label: "Microservices development", href: "/services/microservices-development/" },
  { label: "Cloud migration", href: "/ai-data-cloud-development/cloud-migration" },
  { label: "DevOps services", href: "/ai-data-cloud-development/devops-services" },
  { label: "QA and software testing", href: "/services/qa-software-testing/" },
  { label: "Digital transformation consulting", href: "/services/digital-transformation-consulting/" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Design systems for the enterprise", href: "/resources/ui-ux-design/design-systems-enterprise/" },
  { label: "Cloud security baseline", href: "/resources/cloud-devops/cloud-security-baseline/" },
  { label: "Writing a software RFP", href: "/resources/hiring-developers/software-rfp-guide/" },
  { label: "Enterprise AI governance", href: "/resources/ai-development/enterprise-ai-governance/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const enterpriseSoftwareDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: KEYWORDS,
  alternates: { canonical: canonicalUrl(ENTERPRISE_SOFTWARE_PATH) },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: canonicalUrl(ENTERPRISE_SOFTWARE_PATH),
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
  const url = canonicalUrl(ENTERPRISE_SOFTWARE_PATH);
  const offers = SERVICES.filter((x) => /^\/(services|solutions)\//.test(x.href)).map((x) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: x.title, url: canonicalUrl(x.href) },
  }));
  // No FAQPage: Google limits FAQ rich results to authoritative government and
  // health sites. No AggregateRating: there is no verified review source.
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
        name: "Enterprise Software Development",
        serviceType: "Enterprise software development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        audience: { "@type": "BusinessAudience", name: "Mid-market and large organizations" },
        isRelatedTo: [
          { "@type": "Service", name: "Software Development Services", url: canonicalUrl("/software-development") },
          { "@type": "Service", name: "Custom Software Development", url: canonicalUrl(CUSTOM_SOFTWARE_PATH) },
          { "@type": "Service", name: "Enterprise Web Development", url: canonicalUrl(EAD_PATH) },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Enterprise software development services",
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

/** Section header numbered against this page's content bar. */
function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader {...props} toc={TOC} />;
}

export function EnterpriseSoftwareDevelopmentPage() {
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
              <p className={s.eyebrow}>Enterprise software development company</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">
                {H1}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/65">
                ClickMasters provides enterprise software development services for US mid-market and
                large organizations. We build the platforms, integrations and modernized systems that
                several departments depend on at once. Every program starts with an integration
                audit and written requirements for security, load and recovery. Delivery is in
                phases your teams can adopt one at a time, and you own all of the code.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#consult" className={s.ctaPrimary}>
                  Book an Architecture Consultation
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#process" className={s.ctaSecondary}>
                  See How We Deliver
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

            <HeroFormCard formId="enterprise_software_hero" title="Tell us about your enterprise project" />
          </div>

          <aside aria-labelledby="next-steps-heading" className={`${s.cardBase} mt-12 p-7 md:p-8`}>
            <h2 id="next-steps-heading" className="text-lg font-medium tracking-tight">
              What an architecture consultation covers
            </h2>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                ["Our team reviews your brief", `A reply within ${REPLY_TIME_HOURS} hours, with questions and an honest first view, including when a package would serve you better.`],
                ["A working session on your landscape", "Current systems, the integration points that worry you, constraints from security and procurement, and what success looks like."],
                ["A proposal for discovery", "A defined discovery phase that ends in an integration audit, written requirements, a phase plan and a written quote for phase one."],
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
              {["Integration audit before phase one is quoted", "Written load, recovery and audit requirements", "Your repositories and cloud accounts"].map((p) => (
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
            <OnThisPage items={TOC} cta={{ label: "Book a consultation", href: "#consult" }} />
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
                title: "What enterprise software development involves",
                lead: (
                  <>
                    Enterprise software development is the design, engineering, integration and
                    long-term operation of systems that many departments rely on at the same time.
                    The code is often the easier part. The harder parts are the existing systems it
                    must work with, the people who must agree on it, the controls auditors will
                    test and the cost of it being unavailable. It is one part of our{" "}
                    <A href="/software-development">software development services</A>; for a
                    single team or process, <A href={CUSTOM_SOFTWARE_PATH}>custom software development</A>{" "}
                    is usually the better fit.
                  </>
                ),
              }}
            />
            <Table caption="How an enterprise program differs from a focused custom software project" minWidth="min-w-[680px]" head={["Factor", "Focused custom project", "Enterprise program"]}>
              {DIFFERENCES.map((row) => (
                <tr key={row.factor}>
                  <th scope="row" className={rowHead}>{row.factor}</th>
                  <td className={td}>{row.focused}</td>
                  <td className={td}>{row.enterprise}</td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Challenges */}
          <Section id="challenges">
            <Header
              id="challenges-heading"
              copy={{
                kicker: "Business problems",
                title: "Enterprise problems this work solves",
                lead: "Most enterprise programs start with one of these. Each calls for a different emphasis, so discovery comes before any commitment on scope or price.",
              }}
            />
            <IconCardGrid items={CHALLENGES} />
          </Section>

          {/* Services */}
          <Section id="services">
            <Header
              id="services-heading"
              copy={{
                kicker: "What we deliver",
                title: "Our enterprise software development services",
                lead: "Enterprise software solutions rarely come from one service. A program usually combines several of these, and each card lists what you receive so you can compare proposals like for like.",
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

          {/* Architecture */}
          <Section id="architecture">
            <Header
              id="architecture-heading"
              copy={{
                kicker: "Enterprise architecture",
                title: "Enterprise software architecture: decisions, not defaults",
                lead: (
                  <>
                    No architecture suits every enterprise. The right one depends on your business
                    requirements, the infrastructure you already run, your security obligations,
                    your workloads and who will own the system in five years. We make these
                    decisions explicitly and record each one in an{" "}
                    <A href="/resources/architecture/architecture-decision-records/">architecture decision record</A>.
                  </>
                ),
              }}
            />
            <Table caption="Enterprise architecture decisions, the usual options and what decides them" minWidth="min-w-[720px]" head={["Decision", "Usual options", "What decides it"]}>
              {DECISIONS.map((row) => (
                <tr key={row.decision}>
                  <th scope="row" className={rowHead}>{row.decision}</th>
                  <td className={td}>{row.options}</td>
                  <td className={td}>{row.decides}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              Our default starting point is a{" "}
              <A href="/resources/architecture/modular-monoliths/">modular monolith</A> with clear
              domain boundaries and API-first interfaces. Services are split out only when team
              structure or scaling needs make it worth the operational cost, which is the approach
              in <A href="/resources/architecture/evolutionary-architecture/">evolutionary architecture</A>.
            </p>

            <h3 className="mt-14 text-lg font-medium tracking-tight">Enterprise technology stack</h3>
            <Table caption="Technologies used for enterprise software development, by layer" minWidth="min-w-[640px]" head={["Layer", "Technologies", "How we use them"]}>
              {STACK.map((row) => (
                <tr key={row.layer}>
                  <th scope="row" className={rowHead}>{row.layer}</th>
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
                        Versioned contracts; see <A href="/compare/graphql-vs-rest/">GraphQL vs REST</A> for how we choose.
                      </>
                    ) : (
                      row.note
                    )}
                  </td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Security */}
          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Security and access",
                title: "Enterprise security, identity and compliance support",
                lead: "In enterprise systems, most security failures come down to identity and access: who can sign in, what each person can do and whether anyone can prove it later. These are the controls we design in from the start.",
              }}
            />
            <IconCardGrid items={SECURITY} />

            <div className={`${s.cardBase} mt-10 p-7 md:p-8`}>
              <h3 className="text-xl font-medium tracking-tight">Compliance support is not certification</h3>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60">
                Frameworks such as HIPAA, SOC 2, PCI DSS and SOX-related controls are often
                described loosely. Three different parties are involved, and a vendor should be
                clear about which part it does.
              </p>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {[
                  ["What we do", "Build the controls a framework expects into the software, such as access control, audit logs, encryption and change history, and produce the evidence your auditors ask for."],
                  ["What your organization does", "Own the compliance program: policies, risk assessments, staff training, vendor management and how the system is operated day to day."],
                  ["What an independent assessor does", "Examine and attest, for example a CPA firm issuing a SOC 2 report or a QSA assessing PCI DSS. HIPAA has no official certification for software."],
                ].map(([title, text]) => (
                  <div key={title} className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                    <p className="font-medium text-white/85">{title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">{text}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-white/55">
                Framework guides: <A href="/resources/security-compliance/soc-2-compliance-for-saas/">SOC 2</A>,{" "}
                <A href="/resources/security-compliance/hipaa-software-development-checklist/">HIPAA</A> and{" "}
                <A href="/resources/security-compliance/pci-dss-applications-payments/">PCI DSS</A>. How we
                protect your code and data as a vendor: <A href="/about/security/">our security practices</A>.
              </p>
            </div>
          </Section>

          {/* Reliability */}
          <Section id="reliability">
            <Header
              id="reliability-heading"
              copy={{
                kicker: "Scalability and reliability",
                title: "Non-functional requirements, written down and tested",
                lead: "\"Scalable\" and \"highly available\" are not requirements until they have numbers. In discovery we agree measurable targets with you, then prove each one before go-live.",
              }}
            />
            <Table caption="Non-functional requirements: what they mean, example wording and how they are verified" minWidth="min-w-[820px]" head={["Requirement", "What it means", "Example wording", "How it is verified"]}>
              {NFRS.map((row) => (
                <tr key={row.req}>
                  <th scope="row" className={rowHead}>{row.req}</th>
                  <td className={td}>{row.means}</td>
                  <td className={`${td} italic text-white/60`}>{row.example}</td>
                  <td className={td}>{row.verify}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-4 text-xs leading-relaxed text-white/55">
              Example wording only, to show the level of precision. Your targets come from what
              downtime and data loss would cost your business, and higher targets cost more to run.
            </p>
            <IconCardGrid items={RELIABILITY} />
          </Section>

          {/* Integration */}
          <Section id="integration">
            <Header
              id="integration-heading"
              copy={{
                kicker: "Integration and data",
                title: "Enterprise system integration and data migration",
                lead: (
                  <>
                    Integration is usually the largest source of risk in an enterprise program, so
                    we audit it first and choose the method per connection. Write operations are{" "}
                    <A href="/resources/software-engineering/idempotency-in-apis/">idempotent</A> and
                    event handling follows our <A href="/resources/software-engineering/webhooks-done-right/">webhook practices</A>.
                  </>
                ),
              }}
            />
            <Table caption="Enterprise integration methods, when to use each and what to watch" minWidth="min-w-[720px]" head={["Method", "When it fits", "What to watch"]}>
              {INTEGRATION_METHODS.map((row) => (
                <tr key={row.method}>
                  <th scope="row" className={rowHead}>{row.method}</th>
                  <td className={td}>{row.use}</td>
                  <td className={td}>{row.watch}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/60">
              For a fuller explanation of integration architectures, ERP and CRM data ownership and
              legacy integration, read our guide to{" "}
              <A href="/blogs/enterprise-software-integration">enterprise software integration</A>.
            </p>

            <h3 className="mt-14 text-lg font-medium tracking-tight">Systems enterprise programs typically connect to</h3>
            <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {INTEGRATION_TARGETS.map((g) => (
                <div key={g.group} className={`${s.cardBase} p-5`}>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">{g.group}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-white/65">
                    {g.items.map((t, i) => (
                      <span key={t.href}>
                        {i > 0 && ", "}
                        <A href={t.href}>{t.label}</A>
                      </span>
                    ))}
                    {g.extra && (g.items.length > 0 ? `, ${g.extra}` : g.extra)}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-white/55">
              Each connection is confirmed for access and limits during the integration audit,
              before it is priced. See our <A href="/cost/api-integration-cost/">API integration cost guide</A>.
            </p>

            <h3 className="mt-14 text-lg font-medium tracking-tight">How we migrate enterprise data</h3>
            <ol className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {MIGRATION_STEPS.map((step, i) => (
                <li key={step.title} className={`${s.cardBase} p-6`}>
                  <span className="font-mono text-xs text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-2 font-medium text-white/90">{step.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{step.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-white/55">
              The full method is in our <A href="/resources/digital-transformation/data-migration-planning/">data migration planning guide</A>.
            </p>
          </Section>

          {/* Process */}
          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we deliver",
                title: "Our enterprise software development process",
                lead: (
                  <>
                    Eight phases, each with defined outputs and a named risk it exists to remove.
                    Phases five to eight repeat for each rollout increment. Read more about{" "}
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
                    <p className="mt-3 text-sm leading-relaxed text-white/60">{p.text}</p>
                    <p className="mt-4 text-sm leading-relaxed text-white/50">
                      <span className="font-medium text-white/75">Risk it removes: </span>
                      {p.risk}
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
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              Phase four follows our guidance on{" "}
              <A href="/resources/ui-ux-design/enterprise-ux-power-users/">UX for enterprise power users</A>, and
              acceptance follows <A href="/resources/qa-testing/uat-planning-stakeholder-signoff/">UAT planning and stakeholder sign-off</A>.
            </p>
          </Section>

          {/* Governance */}
          <Section id="governance">
            <Header
              id="governance-heading"
              copy={{
                kicker: "Governance",
                title: "Project governance, change management and adoption",
                lead: "Enterprise programs rarely fail for lack of code. They fail on requirements drift, unclear ownership, integration surprises and software nobody adopts. These practices address each of those directly.",
              }}
            />
            <IconCardGrid items={GOVERNANCE} />
          </Section>

          {/* Engagement models */}
          <Section id="engagement">
            <Header
              id="engagement-heading"
              copy={{
                kicker: "Commercial terms",
                title: "Enterprise engagement models",
                lead: "Choose the model that fits how settled the scope is. Programs often change model between phases, for example a quoted first phase and a dedicated team afterwards.",
              }}
            />
            <IconCardGrid items={ENGAGEMENT} />
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-cyan-400/20 bg-white/[0.02] p-6">
              <p className="text-white/75">Ready to scope a first phase? Start with a working session on your systems and risks.</p>
              <a href="#consult" className={s.ctaPrimary}>
                Book an Architecture Consultation
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </a>
            </div>
          </Section>

          {/* Industries */}
          <Section id="industries">
            <Header
              id="industries-heading"
              copy={{
                kicker: "Industries",
                title: "Enterprise software for regulated and operations-heavy industries",
                lead: "The engineering is the same; the constraints differ. These are the requirements that shape enterprise systems in each sector.",
              }}
            />
            <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {INDUSTRIES.map((ind) => (
                <li key={ind.href} className={`${s.cardBase} flex h-full flex-col p-5`}>
                  <Link href={ind.href} className="group flex items-center justify-between gap-3 font-medium text-white/85 hover:text-white">
                    {ind.label} software
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-white/30 group-hover:text-cyan-300" />
                  </Link>
                  <span className="mt-2 text-sm leading-relaxed text-white/50">{ind.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-white/55">
              Browse <A href="/industries">all industries</A>.
            </p>
          </Section>

          {/* Cost */}
          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budgeting",
                title: "Enterprise software development cost, and when to build",
                lead: (
                  <>
                    <A href="/contact">Contact us</A> for a free written quote. Programs are quoted phase by
                    phase, with what is included, the milestones and the expected timeline. The number of
                    departments, integrations and migrations has the biggest effect.
                  </>
                ),
              }}
            />
            <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.35fr_0.65fr]">
              {/* min-w-0: lets the table scroll inside its box instead of widening the column. */}
              <div className="min-w-0">
                <div className="overflow-x-auto rounded-2xl border border-white/10">
                  <table className="w-full min-w-[520px] border-collapse">
                    <caption className="sr-only">Typical enterprise program scopes and what they include</caption>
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
                <p className="mt-4 text-sm leading-relaxed text-white/55">
                  After launch, plan an annual budget for support, security patching and steady
                  improvement. Related guides:{" "}
                  {COST_GUIDES.slice(1).map((g, i, arr) => (
                    <span key={g.href}>
                      <A href={g.href}>{g.label}</A>
                      {i < arr.length - 2 ? ", " : i === arr.length - 2 ? " and " : "."}
                    </span>
                  ))}
                </p>
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">What drives enterprise cost</h3>
                <Bullets items={COST_DRIVERS} className="mt-4 text-sm text-white/60" />
              </div>
            </div>

            <h3 className="mt-14 text-lg font-medium tracking-tight">Build, buy or hybrid</h3>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {BUILD_BUY.map((c) => (
                <article key={c.title} className={`${s.cardBase} p-6`}>
                  <h4 className="font-medium text-white/90">{c.title} when&hellip;</h4>
                  <Bullets items={c.when} className="mt-4 text-sm text-white/60" />
                </article>
              ))}
            </div>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              Work through the decision with your own numbers in our{" "}
              <A href="/frameworks/build-vs-buy/">build vs buy framework</A>. For CRM, the{" "}
              <A href="/compare/salesforce-vs-custom-crm/">Salesforce vs custom CRM comparison</A> shows
              how seat counts change the answer.
            </p>
          </Section>

          {/* Evidence */}
          <Section id="work">
            <Header
              id="work-heading"
              copy={{
                kicker: "Project evidence",
                title: "Published projects with enterprise-grade requirements",
                lead: "We have not yet published a case study for a large-enterprise client. These three published projects show the parts of the work that enterprise programs depend on: regulated data, multi-role platforms and consolidating disconnected systems. Figures are as reported on each case study page.",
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
            <p className="mt-6 text-sm text-white/55">
              Browse all <A href="/case-studies">software development case studies</A>.
            </p>
          </Section>

          {/* Choosing a partner */}
          <Section id="choose">
            <Header
              id="choose-heading"
              copy={{
                kicker: "Vendor selection",
                title: "How to choose an enterprise software development company",
                lead: (
                  <>
                    Put these questions to every shortlisted vendor, us included. Our{" "}
                    <A href="/resources/hiring-developers/vendor-scorecards/">vendor scorecard</A> and{" "}
                    <A href="/resources/hiring-developers/vetting-security-practices/">guide to vetting security practices</A>{" "}
                    turn the answers into a structured comparison.
                  </>
                ),
              }}
            />
            <Table caption="Questions to ask an enterprise software development company, and our answers" minWidth="min-w-[760px]" head={["Question to ask", "Why it matters", "Our answer"]}>
              {VENDOR_QUESTIONS.map((v) => (
                <tr key={v.q}>
                  <th scope="row" className={rowHead}>{v.q}</th>
                  <td className={td}>{v.why}</td>
                  <td className={td}>{v.ours}</td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Consultation form */}
          <Section id="consult">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300/80">
                  <span className="font-mono tracking-normal text-white/60">{String(TOC.findIndex((t) => t.id === "consult") + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-cyan-300/40" />
                  Start the conversation
                </p>
                <h2 id="consult-heading" className={h2Class}>
                  Book an architecture consultation
                </h2>
                <p className={s.lead}>
                  Describe the program in your own words. We aim to reply within{" "}
                  {REPLY_TIME_HOURS} hours to arrange a working session on your systems, risks and
                  options. The session is useful whether or not you go on to work with us.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">Helpful to include</h3>
                <Bullets items={BRIEF_CHECKLIST} className="mt-3 text-sm text-white/60" />
                <p className="mt-6 text-sm text-white/50">
                  Sending a security questionnaire or RFP? Mention it in your message, or{" "}
                  <A href="/contact">contact us directly</A>.
                </p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm compact formId="enterprise_software_consultation" />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Enterprise software development FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          {/* Related */}
          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related software development services" items={RELATED_SERVICES} />
              <LinkList title="Guides for enterprise programs" items={RELATED_GUIDES} />
            </div>
            <SoftwareDevelopmentSiblings current={ENTERPRISE_SOFTWARE_PATH} />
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
            <Building2 aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              Plan your enterprise program with a senior architect
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Bring the systems, the departments and the deadline. You will leave with a clearer
              view of the integration risks, the options and a realistic first phase, including
              when a package would serve you better.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#consult" className={s.ctaPrimary}>
                Book an Architecture Consultation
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

// Software Maintenance & Support service page
// (/software-development/software-maintenance-support).
// Supporting page of the Software Development pillar.
//
// Keyword ownership (see docs/SEO-SOFTWARE-MAINTENANCE-SUPPORT-2026-12.md):
// - this page: "software maintenance and support services" (+ software
//   maintenance services / company, application maintenance and support,
//   application support services, maintenance types, takeover of existing
//   software).
// - legacy modernization, architecture consulting, QA, DevOps, application
//   performance optimization, dedicated teams and staff augmentation own their
//   own terms and are linked, not repeated.
//
// Claims policy: company figures from lib/company.ts; NDA, written quote and
// 24-hour reply aim from the About page; IP ownership from the /about/security
// FAQ; the support capability list from the home page PostLaunchSection; the
// takeover of other teams' software and "agreed response times" from the
// Software Development pillar. No price (user decision, Dec 2026), coverage
// hours, response/resolution time, uptime, service credit, SLA tier, toolset or
// certification claim. Technical statements follow the sources cited in the
// report (ISO/IEC/IEEE 14764 / SWEBOK, NIST SP 800-40r4, CISA KEV, OWASP Top
// 10:2025, GitHub and npm docs, SemVer, vendor support policies, Google SRE,
// AWS backup and DR docs). Examples are labelled illustrative.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Blocks,
  Bug,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Database,
  FileText,
  Gauge,
  GitBranch,
  HardDrive,
  KeyRound,
  LifeBuoy,
  Lock,
  MonitorSmartphone,
  PackageCheck,
  Plug,
  RefreshCw,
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

export const MAINTENANCE_PATH = "/software-development/software-maintenance-support";
const CUSTOM_SOFTWARE_PATH = "/software-development/custom-software-development";
const ARCHITECTURE_PATH = "/software-development/software-architecture-consulting";

const TITLE = "Software Maintenance and Support Services | ClickMasters";
const DESCRIPTION =
  "Software maintenance and support services for live apps: monitoring, bug fixes, security and dependency updates, and takeover of software built by others.";
const H1 = "Software Maintenance and Support Services for Live Applications";
const LAST_UPDATED = "2026-12-23";
const KEYWORDS = [
  "software maintenance and support services",
  "software maintenance services",
  "software maintenance company",
  "application maintenance and support",
  "application support services",
  "legacy application support",
];

const TOC: TocItem[] = [
  { id: "what-is", label: "What maintenance and support are" },
  { id: "types", label: "Four types of maintenance" },
  { id: "services", label: "What our support covers" },
  { id: "monitoring", label: "Monitoring and proactive support" },
  { id: "incidents", label: "Bug fixes and incidents" },
  { id: "security", label: "Security maintenance" },
  { id: "upgrades", label: "Dependency and framework upgrades" },
  { id: "performance", label: "Performance and reliability" },
  { id: "database", label: "Database maintenance" },
  { id: "integrations", label: "Integrations and APIs" },
  { id: "backup", label: "Backup and recovery" },
  { id: "compatibility", label: "Compatibility and releases" },
  { id: "improvements", label: "Improvements vs new development" },
  { id: "takeover", label: "Software built by another team" },
  { id: "service-levels", label: "Service levels and support models" },
  { id: "process", label: "Maintenance process" },
  { id: "documentation", label: "Documentation and handover" },
  { id: "boundaries", label: "Maintenance vs related services" },
  { id: "cost", label: "Cost" },
  { id: "scenarios", label: "Illustrative scenarios" },
  { id: "prepare", label: "Choosing a maintenance company" },
  { id: "plan", label: "Start a support engagement" },
  { id: "faq", label: "FAQ" },
  { id: "related", label: "Related services" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Software Development", path: "/software-development" },
  { name: "Software Maintenance & Support", path: MAINTENANCE_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader {...props} toc={TOC} />;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const WHY_CHANGE: IconCard[] = [
  { icon: PackageCheck, title: "Dependencies move on", body: "Libraries and frameworks release fixes, deprecate features and eventually stop supporting old versions." },
  { icon: RefreshCw, title: "Runtimes reach end of life", body: "Language runtimes and databases have published support windows. After them, security fixes stop." },
  { icon: MonitorSmartphone, title: "Platforms change", body: "Browsers update every few weeks, and desktop and mobile operating systems change APIs, permissions and store rules." },
  { icon: ShieldCheck, title: "New vulnerabilities appear", body: "Code that was safe at launch can become exposed when a flaw is found in it or in a package it uses." },
  { icon: Plug, title: "Integrations change", body: "Third-party APIs are versioned, deprecated and rate-limited, and credentials and certificates expire." },
  { icon: ClipboardList, title: "Requirements evolve", body: "Users find friction, the business changes process, and regulations or contracts add new needs." },
];

const TYPES: { title: string; group: string; what: string; examples: string[]; when: string }[] = [
  {
    title: "Corrective maintenance",
    group: "Correction",
    what: "Fixing problems found after the software is in use.",
    examples: ["A production defect or failed calculation", "Unexpected behaviour reported by users", "Root-cause investigation of a recurring error", "Regression testing so the fix breaks nothing else"],
    when: "Whenever something does not work as intended. An emergency fix that restores service can come first, followed by the permanent correction.",
  },
  {
    title: "Adaptive maintenance",
    group: "Enhancement",
    what: "Keeping the software working in a changing environment.",
    examples: ["Operating-system, browser or mobile OS changes", "Framework, runtime or database version changes", "Third-party API changes", "New hosting or infrastructure", "Regulatory or business-rule changes"],
    when: "When something around the software changes, often on someone else's timetable, such as a vendor end-of-life date.",
  },
  {
    title: "Perfective maintenance",
    group: "Enhancement",
    what: "Improving software that already works.",
    examples: ["Performance and usability improvements", "Small feature enhancements and workflow changes", "Code quality and maintainability improvements", "Changes based on user feedback"],
    when: "When the software does its job but could do it better, faster or more simply for the people who use it.",
  },
  {
    title: "Preventive maintenance",
    group: "Correction",
    what: "Finding and fixing latent problems before they cause failures.",
    examples: ["Dependency updates and security patching", "Code cleanup and technical debt reduction", "Better monitoring and alerts", "Backup and restore validation"],
    when: "Continuously. It is the work that makes the other three rarer and smaller.",
  },
];

type ServiceItem = { icon: typeof Wrench; title: string; body: ReactNode };

const SERVICES: ServiceItem[] = [
  { icon: Bug, title: "Bug fixing and production issues", body: "Reported problems are reproduced, traced to their cause, fixed, tested and released, with the reason recorded." },
  { icon: Activity, title: "Application monitoring and alerting", body: "Health, errors, performance and background jobs watched, with alerts routed to the people who act on them." },
  { icon: ShieldCheck, title: "Security updates and patching", body: "Vulnerabilities in your code and its dependencies assessed and patched in order of real risk." },
  { icon: PackageCheck, title: "Dependency and framework upgrades", body: "Libraries, frameworks and runtimes kept within supported versions, planned and tested rather than applied blindly." },
  { icon: MonitorSmartphone, title: "Compatibility updates", body: "Changes for new browser, operating-system and app-store requirements before they break things for users." },
  { icon: Gauge, title: "Performance and reliability improvements", body: "Measured bottlenecks fixed: slow endpoints, heavy queries, memory growth and failing jobs." },
  { icon: Database, title: "Database care", body: "Index and query reviews, storage and growth checks, version upgrades and data-integrity checks." },
  { icon: Plug, title: "Integration and API updates", body: "Third-party API changes, expiring credentials, webhook failures and sync problems handled before they become outages." },
  { icon: HardDrive, title: "Backup and recovery checks", body: "Backups monitored and restores tested, so recovery is proven rather than assumed." },
  { icon: GitBranch, title: "Release process", body: "Changes released through a repeatable process with release notes and a rollback plan." },
  { icon: Wrench, title: "Feature enhancements", body: "Small improvements from a prioritized backlog. Larger new features are scoped as development work." },
  { icon: FileText, title: "Runbooks and handover notes", body: "Runbooks, environment notes and incident history kept current, so the knowledge stays with your organization." },
];

const MONITORED: IconCard[] = [
  { icon: Activity, title: "Availability and health", body: "Is the application up and answering correctly, checked from outside as a user would." },
  { icon: Gauge, title: "Golden signals", body: "Latency, traffic, errors and saturation: the four golden signals of monitoring from Google's SRE practice." },
  { icon: Bug, title: "Errors", body: "Exceptions and failed requests grouped, counted and linked to the release that introduced them." },
  { icon: FileText, title: "Logs", body: "Structured application and server logs, searchable when something needs explaining." },
  { icon: HardDrive, title: "Resources", body: "CPU, memory, disk and connection pools, with trends that show trouble before it arrives." },
  { icon: Database, title: "Database health", body: "Slow queries, locks, replication lag, storage growth and backup status." },
  { icon: Plug, title: "APIs and integrations", body: "Response codes, latency and failures for your APIs and the third-party services you depend on." },
  { icon: RefreshCw, title: "Background jobs", body: "Queues, scheduled tasks and imports: did they run, did they finish, and how far behind are they?" },
];

const OPS_TERMS: { term: string; what: string; output: string }[] = [
  { term: "Monitoring", what: "Collecting and displaying measurements about the system", output: "Dashboards and data to investigate with" },
  { term: "Alerting", what: "Notifying a person when a measurement crosses a threshold that needs action", output: "A notification to the right person" },
  { term: "Incident response", what: "Restoring normal service as quickly and safely as possible", output: "Service restored, sometimes with a temporary workaround" },
  { term: "Root-cause analysis", what: "Finding why the incident happened, beyond the immediate trigger", output: "A cause, contributing factors and follow-up actions" },
  { term: "Preventive maintenance", what: "Changing the system so the same class of problem is less likely", output: "Fixes, tests, better alerts or design changes" },
];

const INCIDENT_FLOW: { step: string; detail: string }[] = [
  { step: "Report", detail: "Issues arrive through the agreed channel or from an alert, with steps, screenshots and affected users." },
  { step: "Classify", detail: "Is it a defect, a request, a question, or an incident affecting live service?" },
  { step: "Set severity and priority", detail: "Severity describes impact; priority describes order. Both follow the definitions in your agreement." },
  { step: "Reproduce", detail: "Recreate the problem in a non-production environment where possible." },
  { step: "Investigate", detail: "Logs, traces, recent changes and data, until the cause is understood." },
  { step: "Fix", detail: "The smallest safe change that solves it, reviewed before release." },
  { step: "Test", detail: "The fix itself, plus regression tests around the change." },
  { step: "Deploy", detail: "Through the normal release process, or an agreed emergency path for critical issues." },
  { step: "Verify", detail: "Confirm in production that the problem is gone, with you or the reporting user." },
  { step: "Document", detail: "What happened, the cause, the fix and the time it took." },
  { step: "Prevent", detail: "Follow-up actions: a test, an alert or a backlog item so it does not recur." },
];

const SEVERITY: { level: string; example: string; handling: string }[] = [
  { level: "Critical", example: "The application is down, data is at risk, or a core business process is stopped for most users", handling: "Handled first within the agreed coverage hours; workaround first, then a permanent fix and a review of the cause" },
  { level: "High", example: "An important feature is broken or badly degraded, with no reasonable workaround", handling: "Prioritized ahead of planned work; fixed through the release process as soon as it is safe" },
  { level: "Medium", example: "A feature misbehaves but a workaround exists, or only some users are affected", handling: "Scheduled into the near-term maintenance backlog" },
  { level: "Low", example: "Cosmetic issues, minor inconvenience or questions", handling: "Planned with other backlog items" },
];

const SECURITY: IconCard[] = [
  { icon: ShieldCheck, title: "Patch management", body: "Identifying, prioritizing, acquiring, installing and verifying patches, which NIST SP 800-40 describes as preventive maintenance. Updates are tested before release." },
  { icon: AlertTriangle, title: "Exploited vulnerabilities first", body: "Flaws known to be exploited in the wild, such as those in CISA's Known Exploited Vulnerabilities catalog, move to the front of the queue." },
  { icon: PackageCheck, title: "Dependency vulnerability review", body: (
    <>
      Software composition analysis and a software bill of materials show which packages you ship. OWASP lists software supply
      chain failures as A03 in its 2025 Top 10. See <A href="/resources/security-compliance/third-party-dependency-risk/">third-party dependency risk</A>.
    </>
  ) },
  { icon: Lock, title: "Access control reviews", body: "Leavers removed, roles checked against least privilege, and admin access kept to the people who need it." },
  { icon: KeyRound, title: "Authentication and authorization", body: "Library and provider updates, session and token settings, and multi-factor authentication where it is missing." },
  { icon: KeyRound, title: "Secrets management", body: (
    <>
      Keys and passwords kept out of code, stored in a secrets manager and rotated, especially after a handover. See{" "}
      <A href="/resources/cloud-devops/managing-secrets/">managing secrets</A>.
    </>
  ) },
  { icon: Search, title: "Configuration review", body: "Security headers, TLS, storage permissions and debug settings checked, since misconfiguration is a common cause of breaches." },
  { icon: FileText, title: "Security logging", body: "Sign-ins, permission changes and sensitive actions logged and kept long enough to investigate." },
];

const UPDATES: { type: string; expect: string; handle: string }[] = [
  { type: "Patch (x.y.Z)", expect: "Backward-compatible bug or security fixes, under Semantic Versioning", handle: "Applied regularly after automated tests pass" },
  { type: "Minor (x.Y.z)", expect: "New backward-compatible features; deprecations may be announced", handle: "Grouped and tested, with release notes reviewed" },
  { type: "Major (X.y.z)", expect: "Breaking changes are expected", handle: "Planned as a task: read the migration guide, change code, test fully, stage and roll out" },
  { type: "Runtime or database version", expect: "New language or engine behaviour, removed features, performance changes", handle: "Tested in a separate environment first, with a rollback plan and data backup" },
  { type: "End-of-life framework", expect: "No more security fixes from the vendor", handle: "Upgrade or replace on a planned timeline, with temporary protective controls if needed" },
];

const UPGRADE_STEPS = [
  "Inventory every dependency, runtime and version in use",
  "Read the release notes and migration guides for breaking changes",
  "Resolve dependency conflicts in a branch, not in production",
  "Run automated and regression tests, and test by hand where coverage is thin",
  "Deploy to staging, then roll out gradually where the platform allows",
  "Keep a tested rollback path until the release has proved itself",
];

const PERF_STEPS = [
  { step: "Establish a baseline", detail: "Measure response times, error rates and resource use under normal load." },
  { step: "Identify the bottleneck", detail: "Profile and trace to find the constraint: often one query, one endpoint or one job." },
  { step: "Estimate the impact", detail: "Decide whether the fix is worth it in user experience or running cost." },
  { step: "Apply a targeted fix", detail: "An index, a query rewrite, caching, pagination, or moving work to a background job." },
  { step: "Test and compare", detail: "Measure again against the baseline and keep the change only if it helps." },
];

const PERF_TOPICS: IconCard[] = [
  { icon: Gauge, title: "Slow API endpoints", body: "Traced to the database call, external service or code path that is costing the time." },
  { icon: Database, title: "Queries and indexes", body: "Query plans reviewed, indexes added or removed, and N+1 queries removed." },
  { icon: RefreshCw, title: "Caching", body: "Added where slightly stale data is acceptable, with a clear way to invalidate it." },
  { icon: MonitorSmartphone, title: "Frontend performance", body: "Bundle size, images, render-blocking scripts and Core Web Vitals." },
  { icon: Activity, title: "Memory, CPU and capacity", body: "Leaks, runaway processes and the headroom left before the next growth step." },
  { icon: AlertTriangle, title: "Error rates", body: "Rising errors are often the first sign of a performance or capacity problem." },
];

const DATABASE: IconCard[] = [
  { icon: Activity, title: "Health checks", body: "Connections, locks, long-running queries, replication status where used, and error logs." },
  { icon: Search, title: "Index and query review", body: "Slow-query logs and query plans checked regularly, not only after complaints." },
  { icon: HardDrive, title: "Storage and growth", body: "Disk use, table growth and retention, so capacity is planned rather than discovered." },
  { icon: RefreshCw, title: "Version upgrades", body: "Database engines have support windows too; PostgreSQL, for example, supports each major version for five years." },
  { icon: GitBranch, title: "Migration planning", body: (
    <>
      Schema changes designed to avoid downtime. See <A href="/resources/software-engineering/zero-downtime-database-migrations/">zero-downtime migrations</A>.
    </>
  ) },
  { icon: CheckCircle2, title: "Data integrity checks", body: "Constraints, orphaned records and reconciliation against source systems." },
];

const INTEGRATIONS: { change: string; effect: string; handle: string }[] = [
  { change: "API version deprecated", effect: "Calls start failing on the provider's cut-off date", handle: "Track deprecation notices, test against the new version, release before the deadline" },
  { change: "Authentication changes", effect: "Sign-in to the provider stops working", handle: "Update the flow or scopes and test in the provider's sandbox" },
  { change: "Expired credentials or certificates", effect: "Sudden failures with no code change", handle: "Record expiry dates and alert well before them" },
  { change: "Webhook failures", effect: "Events are missed and data drifts apart", handle: "Signature checks, retries, idempotent handlers and alerts on failures" },
  { change: "Rate limits", effect: "Requests throttled at busy times", handle: "Back-off and retry, batching, and queueing outbound calls" },
  { change: "Data synchronization drift", effect: "Systems disagree about the same record", handle: "Reconciliation reports and a clear rule for which system wins" },
  { change: "Third-party outage", effect: "Your feature fails because theirs did", handle: "Timeouts, graceful degradation and a clear message to users" },
];

const BACKUP: IconCard[] = [
  { icon: ClipboardList, title: "Backup plan", body: "What is backed up (databases, files, configuration), how often, and where copies are kept, agreed for your application." },
  { icon: HardDrive, title: "Retention", body: "How long copies are kept, balancing recovery needs, storage cost and data-protection obligations." },
  { icon: Activity, title: "Backup monitoring", body: "Alerts when a backup fails or is missing, rather than discovering it during an emergency." },
  { icon: RefreshCw, title: "Restore testing", body: "Regular test restores into a separate environment. A backup that has never been restored is not yet proof of recovery." },
  { icon: Gauge, title: "Recovery objectives", body: "The recovery time objective (how long you can be down) and recovery point objective (how much data you can lose) are set by the business." },
  { icon: FileText, title: "Disaster recovery plan", body: (
    <>
      Written steps, owners and contact details for a major outage. See <A href="/resources/cloud-devops/disaster-recovery-rto-rpo/">RTO and RPO</A>.
    </>
  ) },
];

const COMPATIBILITY: IconCard[] = [
  { icon: MonitorSmartphone, title: "Browsers", body: "Major browsers release new versions every few weeks. We test supported browsers and fix issues found in beta versions where possible." },
  { icon: Blocks, title: "Operating systems", body: "Desktop operating-system updates can change permissions, APIs and installer behaviour." },
  { icon: MonitorSmartphone, title: "Mobile OS and app stores", body: "Major mobile OS versions ship yearly, and Google Play requires updates to target a recent Android API level, so apps need regular adaptive updates." },
  { icon: RefreshCw, title: "Runtimes and frameworks", body: "Upgrades are tested against the full application before they reach production." },
  { icon: Plug, title: "Third-party integrations", body: "Provider changes are tested in sandboxes before the live cut-over." },
  { icon: GitBranch, title: "Release management", body: "Versioned releases, release notes, staging checks, and a rollback plan for each release." },
];

const BOUNDARY: { work: string; usually: string }[] = [
  { work: "A defect fix, security patch or dependency update", usually: "Maintenance" },
  { work: "Changes needed because a browser, OS, runtime or API changed", usually: "Maintenance" },
  { work: "A small UI tweak, report change or workflow adjustment", usually: "Maintenance backlog, within the agreed scope" },
  { work: "Technical debt reduction in code we are already changing", usually: "Maintenance" },
  { work: "A new module, user type or major integration", usually: "A separately scoped development project" },
  { work: "Restructuring the architecture or moving platforms", usually: "Modernization or architecture work, scoped on its own" },
];

const TAKEOVER_STEPS: { step: string; detail: string }[] = [
  { step: "Initial discovery", detail: "What the application does, who uses it, what is going wrong and why the previous team is no longer involved." },
  { step: "Repository and access review", detail: "Confirm you own the repositories and accounts, and that we can build the code from source." },
  { step: "Technology stack identification", detail: "Languages, frameworks, libraries, hosting and third-party services actually in use." },
  { step: "Architecture review", detail: "How the parts fit together, where the risky areas are, and what documentation exists." },
  { step: "Dependency and version review", detail: "Outdated or unsupported packages, runtimes and frameworks, and known vulnerabilities." },
  { step: "Environment and deployment review", detail: "How code reaches production, whether environments match, and whether a release can be repeated safely." },
  { step: "Database and integration assessment", detail: "Data stores, backups, integrations, credentials and their expiry dates." },
  { step: "Monitoring and logging assessment", detail: "What is visible today, and what is missing to detect problems early." },
  { step: "Known issue review", detail: "Open bugs, user complaints, past incidents and workarounds people rely on." },
  { step: "Risk and priority assessment", detail: "Findings ranked by impact and urgency, separating what must be fixed first from what can wait." },
  { step: "Transition and support plan", detail: "Scope, service levels, communication, the first maintenance backlog and the date support begins." },
];

const PROVIDE = [
  "Source code or access to the repositories",
  "Details of each environment: production, staging and development",
  "How the application is built and deployed",
  "Database details and where backups are kept",
  "Third-party services and integrations, with account owners",
  "Existing documentation, however incomplete",
  "Known issues, past incidents and user complaints",
  "Current hosting arrangements and contracts",
  "Access to existing monitoring, logging and error tracking",
];

const SERVICE_TERMS: { term: string; meaning: string }[] = [
  { term: "Support availability (coverage hours)", meaning: "When the support team can be contacted and will work on issues, for example business hours in an agreed time zone, or extended hours for critical systems." },
  { term: "Response time", meaning: "How quickly the team acknowledges an issue and starts working on it. It is not the time to fix it." },
  { term: "Resolution time or target", meaning: "How long it takes to resolve the issue or provide a workaround. Because causes vary, it is usually a target rather than a guarantee." },
  { term: "Uptime", meaning: "The availability of the software service itself, which also depends on hosting, third parties and design, not only on support." },
  { term: "Severity", meaning: "The impact of an issue, which decides how urgently it is handled." },
  { term: "Escalation", meaning: "Who is involved, on both sides, when an issue is serious or is taking too long." },
  { term: "Maintenance window", meaning: "Agreed times for planned changes that may affect users." },
  { term: "Reporting", meaning: "What you receive regularly: issues handled, updates applied, risks found and recommendations." },
];

const AGREEMENT = [
  "Which applications, environments and integrations are covered",
  "Coverage hours and the channels for reporting issues",
  "Severity definitions, with the response and resolution targets for each",
  "The escalation path and named contacts",
  "Monitoring coverage, and who receives alerts",
  "Planned maintenance windows and release process",
  "How much maintenance capacity is available, and how improvements are prioritized",
  "Reporting frequency and content",
  "What is out of scope, such as hosting, licences or new features",
];

const ENGAGEMENTS = [
  "An ongoing support agreement for one or more applications",
  "A defined allocation of maintenance capacity each month",
  "Project-based fixes for a specific problem or upgrade",
  "A dedicated team that combines maintenance and continued development",
];

type Stage = { title: string; what: string; why: string; receive: string[] };

const PROCESS: Stage[] = [
  { title: "Application discovery", what: "We learn what the application does, who relies on it and what problems you see.", why: "Support has to match how critical the application is to the business.", receive: ["A summary of the application and your goals"] },
  { title: "Technical assessment", what: "Code, dependencies, environments, data, integrations and monitoring are reviewed.", why: "Coverage can only be promised for software that has been understood.", receive: ["An application assessment"] },
  { title: "Risk and priority classification", what: "Findings are ranked by impact, likelihood and urgency.", why: "Some risks, such as unsupported runtimes or missing backups, need action before routine work.", receive: ["An issue and risk register"] },
  { title: "Support scope definition", what: "Coverage, severity definitions, targets, channels and reporting are agreed.", why: "Clear scope prevents disputes about what is included.", receive: ["A maintenance plan and written quote"] },
  { title: "Monitoring and issue tracking setup", what: "Alerts, dashboards and an issue tracker are set up or connected.", why: "Problems should be found by monitoring, not by your customers.", receive: ["Agreed alerts and a shared issue tracker"] },
  { title: "Maintenance backlog creation", what: "Known bugs, risks, upgrades and requested improvements are collected and ordered.", why: "A visible backlog shows what is being done, and what is waiting.", receive: ["A prioritized maintenance backlog"] },
  { title: "Bug fixes and security updates", what: "Issues and vulnerabilities are handled in priority order.", why: "The highest-risk problems are reduced first.", receive: ["Fixes with patch records"] },
  { title: "Dependency and compatibility updates", what: "Packages, frameworks and runtimes are kept within support, with platform changes handled.", why: "Small, regular updates are safer than rare, large ones.", receive: ["Upgrade records"] },
  { title: "Testing and release management", what: "Changes are tested and released through a repeatable process.", why: "Controlled releases reduce the risk that a fix causes a new problem.", receive: ["Release notes"] },
  { title: "Performance and reliability reviews", what: "Monitoring data and incidents are reviewed for patterns.", why: "Recurring issues point to causes worth fixing properly.", receive: ["Incident reports and performance recommendations"] },
  { title: "Reporting and roadmap planning", what: "Work done, risks and recommendations are reviewed with you.", why: "You can see the state of the software and decide what to invest in next.", receive: ["Regular reports and an improvement roadmap"] },
];

const DOCUMENTATION = [
  "Architecture overview and system diagram",
  "Environment configuration and where settings live",
  "Deployment and rollback procedures",
  "Integration details: providers, accounts, credentials owners and expiry dates",
  "Recovery procedures and backup locations",
  "Incident history and postmortems",
  "Known issues and workarounds",
  "A handover pack if you move support to your own team or another provider",
];

const ROUTES: { need: string; service: ReactNode }[] = [
  { need: "Keep live software working, secure and current", service: "Software maintenance and support (this page)" },
  { need: "Replace, migrate or re-platform an outdated system", service: <A href="/services/legacy-software-modernization/">Legacy software modernization</A> },
  { need: "Restructure code without changing what it does", service: <A href="/services/application-reengineering/">Application re-engineering</A> },
  { need: "Decide on architecture or a technical roadmap", service: <A href={ARCHITECTURE_PATH}>Software architecture consulting</A> },
  { need: "Build a testing strategy or test automation", service: <A href="/services/qa-software-testing/">QA and software testing</A> },
  { need: "Set up CI/CD, infrastructure as code or observability", service: <A href="/ai-data-cloud-development/devops-services">DevOps services</A> },
  { need: "A dedicated performance program", service: <A href="/services/application-performance-optimization/">Application performance optimization</A> },
  { need: "Long-term engineering capacity for a product", service: <A href="/services/dedicated-development-teams/">Dedicated development teams</A> },
  { need: "Individual engineers inside your own team", service: <A href="/services/it-staff-augmentation/">IT staff augmentation</A> },
];

const COST_DRIVERS: { factor: string; effect: string }[] = [
  { factor: "Application complexity", effect: "More modules, user types and business rules take longer to understand and change safely." },
  { factor: "Codebase size and quality", effect: "Tests, clear structure and current dependencies make each change cheaper." },
  { factor: "Number of environments", effect: "Each environment has to be kept consistent, patched and monitored." },
  { factor: "Number of integrations", effect: "Each integration can break independently and must be watched." },
  { factor: "User volume", effect: "More users mean more reports, more load and higher stakes for each release." },
  { factor: "Criticality", effect: "Revenue- or safety-critical systems need faster handling and more careful releases." },
  { factor: "Coverage hours", effect: "Extended hours cost more than business-hours support." },
  { factor: "Severity targets", effect: "Tighter response targets need more people available." },
  { factor: "Monitoring requirements", effect: "Broader monitoring and alerting take setup and ongoing attention." },
  { factor: "Security requirements", effect: "Regulated or sensitive data adds reviews, logging and evidence." },
  { factor: "Release frequency", effect: "Frequent releases need more testing and release work." },
  { factor: "Existing backlog", effect: "A large backlog of bugs and overdue upgrades adds an initial catch-up phase." },
  { factor: "Required skills", effect: "Older or specialist technologies can be harder to staff." },
  { factor: "Existing documentation", effect: "Missing documentation must be rebuilt during onboarding." },
  { factor: "Hosting responsibilities", effect: "Managing infrastructure as well as the application widens the scope." },
];

const SCENARIOS: { title: string; situation: string; approach: string; outputs: string[] }[] = [
  {
    title: "Taking over after a vendor has left",
    situation: "A business-critical web application was built by a vendor that is no longer available. Nobody on staff can deploy it.",
    approach: "Confirm ownership of repositories and accounts, rotate credentials, reproduce the build, document environments and test a restore before any changes.",
    outputs: ["An application assessment and risk register", "A working, documented release process", "A first maintenance backlog"],
  },
  {
    title: "A runtime reaching end of life",
    situation: "An application runs on a framework version that will soon stop receiving security fixes.",
    approach: "Inventory dependencies, read migration guides, upgrade in a branch, expand tests around risky areas, stage and roll out with a rollback plan.",
    outputs: ["An upgrade plan with risks", "Upgrade records and release notes", "Follow-up items for anything deferred"],
  },
  {
    title: "Integrations that keep failing",
    situation: "Orders occasionally stop flowing from a store to an accounting system, and staff fix records by hand.",
    approach: "Add monitoring on the integration, trace failures to rate limits and expired tokens, add retries, idempotent handling and expiry alerts.",
    outputs: ["Root-cause findings", "Fixes and new alerts", "A reconciliation report to catch drift"],
  },
  {
    title: "Care for a newly launched application",
    situation: "A new application is live and users are reporting small issues and ideas.",
    approach: "Set up error tracking and alerts, agree severity definitions, triage reports weekly and keep a prioritized improvement backlog.",
    outputs: ["A maintenance plan", "Regular reports", "An improvement roadmap"],
  },
];

const PREPARE = [
  "What the application does, who uses it and how critical it is",
  "Who built it, and whether that team is still available",
  "The problems you see today and any deadlines",
  "Hosting, environments and third-party services you know about",
  "The support hours and urgency you think you need",
  "Who can grant access to repositories and accounts",
];

const VENDOR_QUESTIONS: { q: string; ours: ReactNode }[] = [
  { q: "Will you support software you did not build?", ours: "Yes, after an onboarding assessment. We do not promise coverage for software we have not reviewed." },
  { q: "What exactly are your response and resolution times?", ours: "They are set in your support agreement, per severity, after the assessment. We do not publish standard times because they depend on the application and coverage you need." },
  { q: "How do you handle credentials?", ours: "Through your identity provider or a secrets manager, never by email or chat, with credentials rotated after handover." },
  { q: "What is maintenance and what is new development?", ours: "Fixes, updates and small improvements are maintenance; larger features are scoped separately. The boundary is written into the agreement." },
  { q: "What reports will we receive?", ours: "Agreed in scope: typically issues handled, updates applied, risks found and recommendations." },
  { q: "What happens if we leave?", ours: (
    <>
      You receive a handover pack: documentation, runbooks and incident history. Code and IP are assigned to you on payment. See{" "}
      <A href="/resources/hiring-developers/switching-development-vendors/">switching development vendors</A>.
    </>
  ) },
];

const FAQS = [
  {
    question: "What is software maintenance and support?",
    answer:
      "Software maintenance is the work of changing software after it is live: fixing defects, adapting to new environments, improving it and preventing future problems. Application support is the service around it: monitoring, receiving and triaging issues, and keeping users working. Most engagements combine both.",
  },
  {
    question: "What are the four types of software maintenance?",
    answer:
      "Corrective maintenance fixes problems found in use. Adaptive maintenance keeps software working when its environment changes, such as a new operating system or API version. Perfective maintenance improves software that already works. Preventive maintenance finds and fixes latent problems before they cause failures. The categories come from the ISO/IEC/IEEE 14764 maintenance standard.",
  },
  {
    question: "Do you maintain software built by another company?",
    answer:
      "Yes. We start with an onboarding assessment of the code, dependencies, environments, data, integrations and monitoring, then agree a support plan. We do not promise coverage for an application before it has been assessed. See [maintaining software built by another team](#takeover).",
  },
  {
    question: "What is the difference between response time and resolution time?",
    answer:
      "Response time is how quickly the team acknowledges an issue and starts work. Resolution time is how long it takes to fix it or provide a workaround. Both are different from uptime, which is the availability of the software itself. Targets for each severity are set in your support agreement.",
  },
  {
    question: "Do you offer out-of-hours or round-the-clock support?",
    answer:
      "We do not publish a standard coverage model. Coverage hours, severity definitions and response targets are agreed per application in the support agreement, based on how critical the software is. Tell us what you need and we will confirm what we can provide.",
  },
  {
    question: "What is included in software maintenance, and what counts as new development?",
    answer:
      "Bug fixes, security and dependency updates, compatibility changes and small improvements are maintenance. New modules, major features or architectural changes are scoped as separate development work. The boundary is written into the agreement so there are no surprises.",
  },
  {
    question: "How do you handle security updates?",
    answer:
      "We track vulnerabilities in your code and dependencies, prioritize those that are exploited or exposed, test the updates and release them through the normal process, or an agreed emergency path for critical issues. Security maintenance reduces risk; it cannot guarantee that software is completely secure.",
  },
  {
    question: "How much do software maintenance and support services cost?",
    answer:
      "It depends on the application's complexity, criticality, integrations, coverage hours and the backlog of work needed. Maintenance costs are separate from hosting, third-party licences and infrastructure. [Contact us](/contact) and you receive a free written quote after we understand the scope.",
  },
  {
    question: "Will you sign an NDA, and who owns the code?",
    answer:
      "Yes. We are happy to sign a non-disclosure agreement before you share code or system details. Code and intellectual property are assigned to you on payment under the contract.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Legacy software modernization", href: "/services/legacy-software-modernization/" },
  { label: "Software architecture consulting", href: ARCHITECTURE_PATH },
  { label: "Custom software development", href: CUSTOM_SOFTWARE_PATH },
  { label: "QA and software testing", href: "/services/qa-software-testing/" },
  { label: "DevOps services", href: "/ai-data-cloud-development/devops-services" },
  { label: "Application performance optimization", href: "/services/application-performance-optimization/" },
  { label: "Cybersecurity services", href: "/services/cybersecurity-services/" },
  { label: "Database development", href: "/services/database-development/" },
  { label: "Dedicated development teams", href: "/services/dedicated-development-teams/" },
  { label: "IT staff augmentation", href: "/services/it-staff-augmentation/" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Onboarding an external team to your codebase", href: "/resources/hiring-developers/onboarding-external-dev-team-codebase/" },
  { label: "Switching development vendors", href: "/resources/hiring-developers/switching-development-vendors/" },
  { label: "Monitoring and observability stack", href: "/resources/cloud-devops/monitoring-observability-stack/" },
  { label: "When and how to modernize a legacy system", href: "/blogs/how-to-modernize-legacy-systems" },
  { label: "Technical debt registers", href: "/resources/software-engineering/technical-debt-registers/" },
  { label: "The true cost of technical debt", href: "/resources/software-cost-guides/true-cost-of-technical-debt/" },
  { label: "Software cost guides", href: "/resources/software-cost-guides/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const softwareMaintenanceSupportMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: KEYWORDS,
  alternates: { canonical: canonicalUrl(MAINTENANCE_PATH) },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: canonicalUrl(MAINTENANCE_PATH),
    siteName: "ClickMasters",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(MAINTENANCE_PATH);
  const offers = SERVICES.map((x) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: x.title },
  }));
  // No FAQPage (FAQ rich results are limited to government and health sites),
  // no price, no rating and no service-level claims.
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
        name: "Software Maintenance and Support",
        alternateName: ["Application maintenance and support", "Software maintenance services"],
        serviceType: "Software maintenance and support",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "Software Development Services", url: canonicalUrl("/software-development") },
          { "@type": "Service", name: "Legacy Software Modernization", url: canonicalUrl("/services/legacy-software-modernization/") },
        ],
        hasOfferCatalog: { "@type": "OfferCatalog", name: "Software maintenance and support services", itemListElement: offers },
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

function Steps({ items }: { items: { step: string; detail: string }[] }) {
  return (
    <ol className="mt-12 grid gap-4 md:grid-cols-2">
      {items.map((x, i) => (
        <li key={x.step} className={`${s.cardBase} flex gap-4 p-5`}>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-xs text-cyan-200">
            {i + 1}
          </span>
          <div>
            <p className="font-medium text-white/90">{x.step}</p>
            <p className="mt-1 text-sm leading-relaxed text-white/55">{x.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function CtaBox({ title, body, label }: { title: string; body: string; label: string }) {
  return (
    <div className={`${s.cardBase} mt-10 flex flex-col items-start justify-between gap-6 p-7 md:flex-row md:items-center`}>
      <div>
        <h3 className="text-lg font-medium tracking-tight">{title}</h3>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/60">{body}</p>
      </div>
      <a href="#plan" className={`${s.ctaPrimary} shrink-0`}>
        {label}
        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
      </a>
    </div>
  );
}

export function SoftwareMaintenanceSupportPage() {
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
              <p className={s.eyebrow}>Application maintenance and support</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">
                {H1}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/65">
                ClickMasters provides software maintenance and support services for US businesses whose software
                is already in use. We monitor it, fix what breaks, keep security patches and dependencies current,
                adapt it to platform changes and work through a planned improvement backlog, whether we built
                the software or are taking it over from another team. Service levels are agreed for your
                application after we have assessed it.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#plan" className={s.ctaPrimary}>
                  Discuss Software Maintenance
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#takeover" className={s.ctaSecondary}>
                  Taking over existing software?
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
              formId="maintenance_support_hero"
              title="Tell us about your software"
              messageLabel="What application needs support, and what is happening?"
              messagePlaceholder="What it does, who built it, current problems and the support you need..."
            />
          </div>

          <aside aria-labelledby="next-steps-heading" className={`${s.cardBase} mt-12 p-7 md:p-8`}>
            <h2 id="next-steps-heading" className="text-lg font-medium tracking-tight">
              What happens when you get in touch
            </h2>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                ["A reply from our team", `We aim to reply within ${REPLY_TIME_HOURS} hours, with questions about the application and what is going wrong.`],
                ["A look at the application", "Questions about the code, environments and integrations, and an assessment where needed, before any coverage is agreed."],
                ["A written quote", "The agreed scope, service levels and reporting, in writing."],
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
              {["NDA before you share code", "Free written quote with the agreed scope", "Code and IP assigned to you on payment"].map((p) => (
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
            <OnThisPage items={TOC} cta={{ label: "Discuss maintenance", href: "#plan" }} />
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
                title: "What software maintenance and support are",
                lead: (
                  <>
                    Software maintenance is changing software after it goes live: correcting faults, adapting to new
                    environments, improving it and preventing problems. Application support services cover what happens around it:
                    watching the system, receiving and triaging issues, and keeping users working. Together they make up
                    application maintenance and support, sometimes called post-launch software support, one part of our <A href="/software-development">software development services</A>.
                  </>
                ),
              }}
            />
            <h3 className="mt-12 text-lg font-medium tracking-tight">Why software needs ongoing maintenance</h3>
            <IconCardGrid items={WHY_CHANGE} />
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <Card title="Building software vs maintaining it">
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  A build has a defined scope and an end. Maintenance is continuous: it works on a live system with
                  real users and real data, so every change must be safe to release, reversible and documented. It
                  rewards steady, small changes and good visibility over big bursts of work.
                </p>
              </Card>
              <Card title="Why proactive maintenance matters">
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Purely reactive support waits for users to report failures. Proactive maintenance watches for
                  warning signs, keeps dependencies current and fixes small problems before they combine into an
                  outage. Neither approach guarantees uninterrupted service, but one makes surprises much rarer.
                </p>
              </Card>
            </div>
          </Section>

          {/* Types */}
          <Section id="types">
            <Header
              id="types-heading"
              copy={{
                kicker: "Maintenance types",
                title: "The four types of software maintenance",
                lead: "The ISO/IEC/IEEE 14764 maintenance standard and the IEEE SWEBOK guide describe four classic types. Corrective and preventive maintenance are grouped as correction; adaptive and perfective as enhancement. Most applications need all four in different proportions.",
              }}
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {TYPES.map((t) => (
                <article key={t.title} className={`${s.cardBase} flex flex-col p-7`}>
                  <span className="self-start rounded-full border border-white/15 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white/60">
                    {t.group}
                  </span>
                  <h3 className="mt-3 text-xl font-medium tracking-tight">{t.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{t.what}</p>
                  <CheckList items={t.examples} />
                  <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed text-white/55">
                    <span className="text-white/75">When you need it: </span>
                    {t.when}
                  </p>
                </article>
              ))}
            </div>
          </Section>

          {/* Services */}
          <Section id="services">
            <Header
              id="services-heading"
              copy={{
                kicker: "What we offer",
                title: "What our software maintenance and support services cover",
                lead: "The mix depends on your application and is set out in the support agreement. Each area below is explained in more detail further down the page.",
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

          {/* Monitoring */}
          <Section id="monitoring">
            <Header
              id="monitoring-heading"
              copy={{
                kicker: "Monitoring",
                title: "Application monitoring and proactive support",
                lead: "We work with the monitoring and error-tracking tools you already have, or recommend options during onboarding. What is monitored, and who is alerted, is agreed in the scope. Monitoring finds problems sooner; it does not prevent every outage.",
              }}
            />
            <h3 className="mt-12 text-lg font-medium tracking-tight">What can be monitored</h3>
            <IconCardGrid items={MONITORED} />
            <h3 className="mt-14 text-lg font-medium tracking-tight">Monitoring, alerting, incident response and prevention</h3>
            <Table caption="Monitoring, alerting, incident response, root-cause analysis and preventive maintenance compared" minWidth="min-w-[680px]" head={["Activity", "What it is", "Output"]}>
              {OPS_TERMS.map((r) => (
                <tr key={r.term}>
                  <th scope="row" className={rowHead}>{r.term}</th>
                  <td className={td}>{r.what}</td>
                  <td className={td}>{r.output}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              Setting up a full observability platform is DevOps work; see <A href="/ai-data-cloud-development/devops-services">DevOps services</A>{" "}
              and the <A href="/resources/cloud-devops/monitoring-observability-stack/">observability stack guide</A>.
            </p>
          </Section>

          {/* Incidents */}
          <Section id="incidents">
            <Header
              id="incidents-heading"
              copy={{
                kicker: "Issues",
                title: "Bug fixes and incident management",
                lead: "A normal bug report is planned into the backlog. A critical incident, where live service is down or data is at risk, is handled first: restore service, then fix the cause. Every issue follows the same flow, at a different speed.",
              }}
            />
            <Steps items={INCIDENT_FLOW} />
            <h3 className="mt-14 text-lg font-medium tracking-tight">Severity levels</h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60">
              A typical structure is shown below. The exact definitions, and the response and resolution targets for
              each level, are agreed in your support agreement.
            </p>
            <Table caption="Typical incident severity levels and how each is handled" minWidth="min-w-[680px]" head={["Severity", "Typical example", "How it is handled"]}>
              {SEVERITY.map((r) => (
                <tr key={r.level}>
                  <th scope="row" className={rowHead}>{r.level}</th>
                  <td className={td}>{r.example}</td>
                  <td className={td}>{r.handling}</td>
                </tr>
              ))}
            </Table>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <Card title="Incidents and problems">
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  An incident is an interruption or degradation of service. A problem is a cause, or potential cause, of one
                  or more incidents. Fixing the incident restores service; fixing the problem stops it coming back.
                  Both are tracked.
                </p>
              </Card>
              <Card title="Blameless postmortems">
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Serious incidents can be followed by a written postmortem: impact, timeline, causes and follow-up actions. Following
                  Google&rsquo;s SRE practice, it focuses on what allowed the failure, not on who to blame, so people
                  report problems openly.
                </p>
              </Card>
            </div>
          </Section>

          {/* Security */}
          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Security",
                title: "Security maintenance and patching",
                lead: (
                  <>
                    Security maintenance reduces risk; it cannot guarantee that software is completely secure. The work is
                    prioritized by how exposed the system is and how the vulnerability is being used. Security assessments,
                    penetration test support and compliance readiness are covered by our <A href="/services/cybersecurity-services/">cybersecurity services</A>.
                  </>
                ),
              }}
            />
            <IconCardGrid items={SECURITY} />
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              Remediation timelines published for US federal agencies are a useful reference but are not binding on
              private companies. Your own targets are agreed by severity. Restoring from backup is also part of
              security planning; see backup and recovery below.
            </p>
          </Section>

          {/* Upgrades */}
          <Section id="upgrades">
            <Header
              id="upgrades-heading"
              copy={{
                kicker: "Dependencies",
                title: "Dependency, framework and runtime upgrades",
                lead: "Not every update should go straight to production. Under Semantic Versioning, a major version signals breaking changes, and automatic fixers can pull in major versions you did not plan for. Updates are applied regularly, but tested first.",
              }}
            />
            <Table caption="Types of software update, what to expect and how each is handled" minWidth="min-w-[720px]" head={["Update", "What to expect", "How we handle it"]}>
              {UPDATES.map((r) => (
                <tr key={r.type}>
                  <th scope="row" className={rowHead}>{r.type}</th>
                  <td className={td}>{r.expect}</td>
                  <td className={td}>{r.handle}</td>
                </tr>
              ))}
            </Table>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <Card title="Planned upgrades">
                <Bullets items={UPGRADE_STEPS} className="mt-4 text-sm text-white/60" />
              </Card>
              <Card title="Support windows to watch">
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Vendors publish how long each version is supported. Node.js long-term support releases are typically
                  maintained for about 30 months (Node.js plans to make every major release an LTS release from version
                  27); .NET long-term support releases for three years and standard-term releases for two; Python
                  versions for about five years; PostgreSQL major versions for five years.
                  Schedules change, so we check the vendor&rsquo;s current policy when planning.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/55">
                  Automated tools such as GitHub Dependabot open pull requests for security fixes and routine version
                  updates. Each one is reviewed and tested before it is merged.
                </p>
              </Card>
            </div>
          </Section>

          {/* Performance */}
          <Section id="performance">
            <Header
              id="performance-heading"
              copy={{
                kicker: "Performance",
                title: "Performance and reliability maintenance",
                lead: (
                  <>
                    Measure first, then change. Guessing at performance problems wastes effort and can make things
                    worse. Larger performance programs are handled by{" "}
                    <A href="/services/application-performance-optimization/">application performance optimization</A>.
                  </>
                ),
              }}
            />
            <Steps items={PERF_STEPS} />
            <h3 className="mt-14 text-lg font-medium tracking-tight">Common performance and reliability work</h3>
            <IconCardGrid items={PERF_TOPICS} />
          </Section>

          {/* Database */}
          <Section id="database">
            <Header
              id="database-heading"
              copy={{
                kicker: "Data",
                title: "Database maintenance",
                lead: (
                  <>
                    Database care as part of application maintenance, not a standalone database administration service.
                    For new data models or larger database projects, see{" "}
                    <A href="/services/database-development/">database development</A>.
                  </>
                ),
              }}
            />
            <IconCardGrid items={DATABASE} />
          </Section>

          {/* Integrations */}
          <Section id="integrations">
            <Header
              id="integrations-heading"
              copy={{
                kicker: "Integrations",
                title: "Third-party integration and API maintenance",
                lead: "Your application can break without any change to your own code, because a provider changed theirs. These are the most common causes and how they are handled.",
              }}
            />
            <Table caption="Third-party integration changes, their effect on production and how they are handled" minWidth="min-w-[760px]" head={["Change", "Effect on production", "How we handle it"]}>
              {INTEGRATIONS.map((r) => (
                <tr key={r.change}>
                  <th scope="row" className={rowHead}>{r.change}</th>
                  <td className={td}>{r.effect}</td>
                  <td className={td}>{r.handle}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              See <A href="/resources/software-engineering/api-versioning-strategies/">API versioning strategies</A>. New
              integrations are built by our <A href="/web-development/api-development">API development and integration</A> service.
            </p>
          </Section>

          {/* Backup */}
          <Section id="backup">
            <Header
              id="backup-heading"
              copy={{
                kicker: "Recovery",
                title: "Backup and recovery",
                lead: "Taking backups and proving that recovery works are different things. Backup frequency, retention and recovery targets are agreed for your application; we do not promise them in advance.",
              }}
            />
            <IconCardGrid items={BACKUP} />
          </Section>

          {/* Compatibility */}
          <Section id="compatibility">
            <Header
              id="compatibility-heading"
              copy={{
                kicker: "Compatibility",
                title: "Application compatibility and release management",
                lead: "Testing against upcoming browser, operating-system and platform changes reduces unexpected production issues. Releases include the regression testing agreed for your application; building a full test automation program is a QA engagement.",
              }}
            />
            <IconCardGrid items={COMPATIBILITY} />
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              See <A href="/services/qa-software-testing/">QA and software testing</A> for test strategy and automation.
              Installed Windows, macOS and Linux software has its own signing and update channels, covered under{" "}
              <A href="/software-development/desktop-application-development">desktop application development</A>.
            </p>
          </Section>

          {/* Improvements */}
          <Section id="improvements">
            <Header
              id="improvements-heading"
              copy={{
                kicker: "Continuous improvement",
                title: "Feature improvements vs new development",
                lead: "Ongoing support can include small features, UI and workflow improvements, report changes, API enhancements and technical debt reduction from a prioritized backlog. Larger work is scoped separately so maintenance capacity is not quietly used up.",
              }}
            />
            <Table caption="How types of work are usually handled: maintenance or separately scoped development" minWidth="min-w-[600px]" head={["Type of work", "Usually handled as"]}>
              {BOUNDARY.map((r) => (
                <tr key={r.work}>
                  <th scope="row" className={rowHead}>{r.work}</th>
                  <td className={td}>{r.usually}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              New features beyond maintenance are delivered through{" "}
              <A href={CUSTOM_SOFTWARE_PATH}>custom software development</A>. A new product is scoped as{" "}
              <A href="/software-development/mvp-development">MVP development</A> or{" "}
              <A href="/software-development/saas-development">SaaS development</A>, and a system shared across
              departments as <A href="/software-development/enterprise-software-development">enterprise software development</A>.
            </p>
          </Section>

          {/* Takeover */}
          <Section id="takeover">
            <Header
              id="takeover-heading"
              copy={{
                kicker: "Existing software",
                title: "Maintaining software built by another team",
                lead: "Many maintenance engagements start with software someone else built: a former vendor, a freelancer or an in-house team that has moved on. Legacy application support starts with an assessment before we promise coverage, because not every application can be taken over in its current state without preparatory work.",
              }}
            />
            <Steps items={TAKEOVER_STEPS} />
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <Card title="What you may need to provide">
                <Bullets items={PROVIDE} className="mt-4 text-sm text-white/60" />
              </Card>
              <Card title="Secure access and credentials">
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Never send passwords or keys by email or chat. Access is best granted through your own accounts:
                  named user accounts in your identity provider, repository host and cloud console, with the least
                  privilege needed. Secrets that must be shared go through a password manager or secrets vault. After a
                  vendor change, credentials the previous team held are rotated.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/55">
                  See <A href="/resources/hiring-developers/onboarding-external-dev-team-codebase/">onboarding an external team to your codebase</A>.
                </p>
              </Card>
            </div>
            <CtaBox
              title="Inherited an application nobody fully understands?"
              body="Tell us what it does and what is going wrong. The first step is an assessment, so you know what you have before committing to ongoing support."
              label="Review Your Existing Software"
            />
          </Section>

          {/* Service levels */}
          <Section id="service-levels">
            <Header
              id="service-levels-heading"
              copy={{
                kicker: "Service levels",
                title: "Software maintenance SLAs and support models",
                lead: "Response times are agreed in your support agreement for each application. We do not publish standard coverage hours, response or resolution times, or uptime figures, because they depend on how critical the software is and what it runs on. These are the terms that agreement uses.",
              }}
            />
            <Table caption="Software support terms: availability, response time, resolution time, uptime and others" minWidth="min-w-[620px]" head={["Term", "What it means"]}>
              {SERVICE_TERMS.map((r) => (
                <tr key={r.term}>
                  <th scope="row" className={rowHead}>{r.term}</th>
                  <td className={td}>{r.meaning}</td>
                </tr>
              ))}
            </Table>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <Card title="What a support agreement sets out">
                <Bullets items={AGREEMENT} className="mt-4 text-sm text-white/60" />
              </Card>
              <Card title="Ways maintenance can be structured">
                <Bullets items={ENGAGEMENTS} className="mt-4 text-sm text-white/60" />
                <p className="mt-4 text-sm leading-relaxed text-white/55">
                  Which structure fits, and which we can offer for your application, is confirmed in the written quote.
                  For ongoing capacity, see <A href="/services/dedicated-development-teams/">dedicated development teams</A>.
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
                title: "Our software maintenance process",
                lead: "Eleven stages from first conversation to ongoing reporting. The early stages happen once; the later ones repeat for as long as we support the application.",
              }}
            />
            <ol className="mt-14 grid gap-5 md:grid-cols-2">
              {PROCESS.map((p, i) => (
                <li key={p.title} className={`${s.cardBase} flex flex-col p-6 md:p-7`}>
                  <span className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-xl font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{p.what}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">
                    <span className="text-white/75">Why it matters: </span>
                    {p.why}
                  </p>
                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">What you receive</p>
                  <CheckList items={p.receive} />
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              Deliverables are confirmed in the written quote for your engagement; not every engagement needs every item.
            </p>
          </Section>

          {/* Documentation */}
          <Section id="documentation">
            <Header
              id="documentation-heading"
              copy={{
                kicker: "Knowledge",
                title: "Documentation and knowledge transfer",
                lead: "When one team takes responsibility for software another team built, documentation is what makes it safe. We keep it current as part of maintenance, so knowledge stays with your organization, not with individuals.",
              }}
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <Card title="What we document">
                <Bullets items={DOCUMENTATION} className="mt-4 text-sm text-white/60" />
              </Card>
              <Card title="If you move support elsewhere">
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Bringing support in-house or changing provider should be uneventful. The handover includes current
                  documentation, open issues, access transfer and a walkthrough with your new team. Code and IP are
                  assigned to you on payment.
                </p>
              </Card>
            </div>
          </Section>

          {/* Boundaries */}
          <Section id="boundaries">
            <Header
              id="boundaries-heading"
              copy={{
                kicker: "Routing",
                title: "Maintenance vs modernization, architecture, QA and DevOps",
                lead: "Maintenance keeps a live system working and current. When the right answer is structural change, a testing program or new infrastructure, we say so and scope it as that service.",
              }}
            />
            <Table caption="Which ClickMasters service fits each need" minWidth="min-w-[600px]" head={["If you need to", "Service"]}>
              {ROUTES.map((r) => (
                <tr key={r.need}>
                  <th scope="row" className={rowHead}>{r.need}</th>
                  <td className={td}>{r.service}</td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Cost */}
          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budgeting",
                title: "What software maintenance services cost",
                lead: "Contact us for a free written quote. The estimate depends on the application assessment and the support coverage you agree. Maintenance costs are separate from hosting, third-party licences and infrastructure, which you pay to those providers.",
              }}
            />
            <Table caption="What affects the cost of software maintenance and support" minWidth="min-w-[560px]" head={["Factor", "How it affects cost"]}>
              {COST_DRIVERS.map((r) => (
                <tr key={r.factor}>
                  <th scope="row" className={rowHead}>{r.factor}</th>
                  <td className={td}>{r.effect}</td>
                </tr>
              ))}
            </Table>
            <CtaBox
              title="Get a written quote for maintaining your application"
              body="Describe the application and the support you need. The free written quote sets out the agreed scope, service levels and reporting."
              label="Request an Application Assessment"
            />
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              For what technical debt does to running costs, see <A href="/resources/software-cost-guides/true-cost-of-technical-debt/">the true cost of technical debt</A>.
            </p>
          </Section>

          {/* Scenarios */}
          <Section id="scenarios">
            <Header
              id="scenarios-heading"
              copy={{
                kicker: "Illustrative examples",
                title: "Common software maintenance scenarios",
                lead: (
                  <>
                    These illustrative scenarios show how maintenance work is typically shaped. They are not client
                    projects. We have not yet published a maintenance case study; our published{" "}
                    <A href="/case-studies">case studies</A> cover web and mobile platforms.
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
                      <dt className="text-white/75">Typical approach</dt>
                      <dd className="text-white/55">{c.approach}</dd>
                    </div>
                  </dl>
                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">Typical outputs</p>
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
                title: "Choosing a software maintenance company",
                lead: "You do not need complete documentation to start. Rough answers to these points make the first conversation far more useful.",
              }}
            />
            <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <Card title="What to prepare">
                <Bullets items={PREPARE} className="mt-4 text-sm text-white/60" />
              </Card>
              <div className="min-w-0 overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full min-w-[520px] border-collapse">
                  <caption className="sr-only">Questions to ask a software maintenance company, and our answers</caption>
                  <thead className="bg-white/[0.03]">
                    <tr>
                      <th scope="col" className={th}>Ask every provider</th>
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
                  Start a support engagement
                </p>
                <h2 id="plan-heading" className={h2Class}>
                  Discuss software maintenance with us
                </h2>
                <p className={s.lead}>
                  Tell us about the application and the support it needs. We aim to reply within {REPLY_TIME_HOURS} hours
                  with questions and the next step towards an assessment and a written quote.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">Helpful to include</h3>
                <Bullets
                  items={["What the application does and who uses it", "Who built it and the technologies, if known", "Current problems and any deadlines", "The support hours you think you need"]}
                  className="mt-3 text-sm text-white/60"
                />
                <p className="mt-6 text-sm text-white/50">
                  Please do not include passwords or keys. Need an NDA first? Say so in your message. Prefer to talk?{" "}
                  <A href="/contact">Contact us</A>.
                </p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm
                  compact
                  formId="maintenance_support"
                  messageLabel="What application needs support, and what is happening?"
                  messagePlaceholder="What it does, who built it, current problems and the support you need..."
                  submitLabel="Send support request"
                />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Software maintenance and support FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          {/* Related */}
          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related services" items={RELATED_SERVICES} />
              <LinkList title="Guides for running live software" items={RELATED_GUIDES} />
            </div>
            <SoftwareDevelopmentSiblings current={MAINTENANCE_PATH} />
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
            <LifeBuoy aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              Keep your software working, secure and current
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              An application we built, one another team left behind, or one that keeps surprising you: tell us
              what it does and what it needs.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#plan" className={s.ctaPrimary}>
                Get Ongoing Application Support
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

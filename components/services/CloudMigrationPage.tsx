// Cloud Migration service page (/ai-data-cloud-development/cloud-migration).
// Supporting page of the AI, Data & Cloud pillar; moved from /services/cloud-migration
// (301 in next.config.ts). See docs/SEO-CLOUD-MIGRATION-2027-01.md.
//
// Keyword ownership:
// - this page:  "cloud migration services" (+ company, consulting, strategy, assessment; application,
//               database and data center migration; AWS, Azure, Google Cloud; hybrid, cloud to cloud).
//               Angle: what moves together, in what order, and how to go back if it fails.
// - /services/cloud-application-development, /services/cloud-native-development: new cloud software.
// - /services/legacy-software-modernization, /services/application-reengineering: changing the code.
// - /ai-data-cloud-development/devops-services: CI/CD and running the platform afterwards.
// - /services/data-migration: moving data between systems when no hosting move is involved.
// - /resources/cloud-devops/cloud-migration-6rs: the informational "6 Rs" query.
//
// Claims policy: no prices, durations, savings, client counts, certifications or partnerships, and no
// promise of zero downtime. Working practices come from content/about.ts (security page). The linked
// case studies are new builds on AWS, and the page says so. Worked examples are invented and say so.
// Provider tools change names and close: recheck PLATFORMS and END_DATES against the linked documentation.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  AppWindow,
  ArrowRight,
  ArrowRightLeft,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  CloudUpload,
  Database,
  Network,
  Plug,
  Server,
} from "lucide-react";
import { canonicalUrl } from "@/lib/site";
import { REPLY_TIME_HOURS } from "@/lib/company";
import { PILLARS } from "@/lib/pillars";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ContactForm } from "@/app/contact/contact-form";
import { OnThisPage, type TocItem } from "./OnThisPage";
import { DataTable, Ext, Header as SectionHeader, InlineCta, Section, h2Class, wrap } from "./ServicePageParts";
import { A, Bullets, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const CLOUD_MIGRATION_PATH = "/ai-data-cloud-development/cloud-migration";
const PILLAR_PATH = "/ai-data-cloud-development";

/**
 * Current address of a sibling service, read from the pillar so it follows that page when
 * it moves. Fails the build, rather than linking to the wrong page, if the label changes.
 */
function siblingPath(label: string): string {
  const service = PILLARS["ai-data-cloud-development"].services.find((x) => x.label === label);
  if (!service) throw new Error(`No AI, Data & Cloud service labelled "${label}" in lib/pillars.ts`);
  return service.href;
}

const CLOUD_APPS_PATH = siblingPath("Cloud Application Development");
const DEVOPS_PATH = siblingPath("DevOps Services");
const SECURITY_SERVICES_PATH = siblingPath("Cybersecurity Services");
const MODERNIZATION_PATH = "/services/legacy-software-modernization/";
const REENGINEERING_PATH = "/services/application-reengineering/";
const DATA_MIGRATION_PATH = "/services/data-migration/";
const DATABASE_PATH = "/services/database-development/";
const API_PATH = "/web-development/api-development";
const SUPPORT_PATH = "/software-development/software-maintenance-support";
const AWS_PATH = "/technologies/aws/";
const AZURE_PATH = "/technologies/azure/";
const GOOGLE_CLOUD_PATH = "/technologies/google-cloud/";
const SIX_RS_GUIDE = "/resources/cloud-devops/cloud-migration-6rs/";
const COST_GUIDE = "/resources/software-cost-guides/cloud-migration-cost-estimation/";
const COMPARE_CLOUDS = "/compare/aws-vs-azure-vs-google-cloud/";

const TITLE = "Cloud Migration Services for US Businesses | ClickMasters";
const DESCRIPTION =
  "Cloud migration services for applications, databases and servers: dependency mapping, a plan for each workload, tested cutovers and a written way back.";
const H1 = "Cloud Migration Services With a Plan for Every Workload";
const CTA_LABEL = "Discuss Your Migration";
const LAST_UPDATED = "2027-01-02";

const TOC: TocItem[] = [
  { id: "services", label: "Services" },
  { id: "what", label: "What it involves" },
  { id: "strategies", label: "The 6 Rs" },
  { id: "assessment", label: "Assessment" },
  { id: "example", label: "Worked example" },
  { id: "roadmap", label: "Strategy and roadmap" },
  { id: "platforms", label: "AWS, Azure, Google Cloud" },
  { id: "workloads", label: "Applications and databases" },
  { id: "transfer", label: "Moving the data" },
  { id: "process", label: "Process" },
  { id: "cutover", label: "Downtime and rollback" },
  { id: "security", label: "Security" },
  { id: "challenges", label: "Common problems" },
  { id: "after", label: "After migration" },
  { id: "modernization", label: "Migrate or modernize?" },
  { id: "cost", label: "Cost and timeline" },
  { id: "choosing", label: "Choosing a company" },
  { id: "estimate", label: "Start a project" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "AI, Data & Cloud Development", path: PILLAR_PATH },
  { name: "Cloud Migration", path: CLOUD_MIGRATION_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader toc={TOC} {...props} />;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const HERO_POINTS = [
  "Connections between systems mapped before anything moves",
  "A strategy chosen for each workload, not one for everything",
  "Every cutover rehearsed, with a written way back",
];

const SERVICES: { icon: typeof Server; title: string; body: ReactNode; deliverables: string[] }[] = [
  {
    icon: ClipboardList,
    title: "Cloud migration assessment and consulting",
    body: "We list what you run, find out what talks to what, and recommend what should move, what should stay and what can be switched off. You can stop after this step and use the plan with another supplier.",
    deliverables: ["Inventory with owners and dependencies", "A recommended strategy for each workload", "Roadmap, risks and estimated running costs"],
  },
  {
    icon: AppWindow,
    title: "Application migration",
    body: "We move web applications, internal systems, APIs and background jobs, including older software that has lost its original developers. We change settings and code only where the new environment needs it.",
    deliverables: ["Compatibility findings", "Application running in a test environment", "Performance compared with the old system"],
  },
  {
    icon: Database,
    title: "Cloud database migration",
    body: "We move relational and NoSQL databases to the same engine or a different one, on managed services or on servers you control. Record counts and business totals are compared before the switch.",
    deliverables: ["Schema and version check", "Rehearsed data copy with timings", "Reconciliation report for your sign-off"],
  },
  {
    icon: Server,
    title: "Infrastructure and data center migration",
    body: "We move virtual machines, physical servers, file storage and the networking around them, in stages that fit your lease or hardware end date.",
    deliverables: ["Target network, accounts and access design", "Environments defined as code", "Shutdown checklist for the old site"],
  },
  {
    icon: ArrowRightLeft,
    title: "Cloud-to-cloud migration",
    body: "We move workloads from one provider to another, or combine accounts after an acquisition. First we check whether fixing the current setup would solve the problem for less.",
    deliverables: ["Service-by-service equivalents", "List of provider-specific features to replace", "Exit checklist, including data transfer fees"],
  },
  {
    icon: Network,
    title: "Hybrid cloud migration",
    body: "Some systems must stay on site because of equipment, regulation or response time. We connect them to the cloud and make sure the split does not slow either side.",
    deliverables: ["Written reason for each system that stays", "Private connection and shared sign-in", "Review date for what stayed behind"],
  },
];

const FIT: { service: string; link?: string; owns: string; say: string }[] = [
  { service: "Cloud migration", owns: "Moving software, data and servers you already have", say: "“Our data center contract ends next year.”" },
  { service: "Cloud application development", link: CLOUD_APPS_PATH, owns: "New software designed for the cloud", say: "“We want to launch a product that does not exist yet.”" },
  { service: "Legacy software modernization", link: MODERNIZATION_PATH, owns: "Changing or replacing how old software is built", say: "“Nobody can safely change this system.”" },
  { service: "DevOps services", link: DEVOPS_PATH, owns: "Automated releases, and running the platform day to day", say: "“Every release is a stressful evening.”" },
  { service: "Data migration", link: DATA_MIGRATION_PATH, owns: "Moving records from one system to another", say: "“We are replacing our CRM and need the history.”" },
];

const STRATEGIES: { name: string; what: string; suits: string; tradeoff: string }[] = [
  { name: "Rehost (lift and shift)", what: "Move the servers as they are", suits: "Stable software, a fixed deadline, or a team new to the cloud", tradeoff: "Quickest move, but old faults and oversized servers move too" },
  { name: "Replatform", what: "Keep the application and swap parts of its base, such as a self-run database for a managed one", suits: "Good software that takes too much patching and backup work", tradeoff: "Less upkeep afterward, but more testing before the move" },
  { name: "Refactor or re-architect", what: "Change the code or the design", suits: "The current design blocks growth or new features", tradeoff: "The largest gain and the most time, cost and risk" },
  { name: "Repurchase", what: "Replace the software with a subscription product", suits: "Common needs such as email, accounting or HR", tradeoff: "No servers to run, but you adapt to the product and must move your data" },
  { name: "Retain", what: "Leave it where it is for now", suits: "Recent upgrades, on-site equipment, or rules about where data is kept", tradeoff: "You keep paying for the old environment, so set a date to review it" },
  { name: "Retire", what: "Switch it off and archive what the law or your policy requires", suits: "Nobody uses it, or another system does the same job", tradeoff: "Cheapest result, but someone must confirm that nothing depends on it" },
];

const FRAMEWORKS: { provider: ReactNode; key: string; list: string; differs: string }[] = [
  {
    key: "aws",
    provider: <Ext href="https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html">AWS: 7 Rs</Ext>,
    list: "Retire, retain, rehost, relocate, repurchase, replatform, refactor or re-architect",
    differs: "Adds relocate: moving many servers at once to a cloud version of the same platform, or moving resources between AWS accounts or regions. Treats refactor and re-architect as one strategy",
  },
  {
    key: "azure",
    provider: <Ext href="https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migration/rationalization-strategies">Microsoft Azure: two steps</Ext>,
    list: "First retire, retain, replace or migrate. Then rehost, replatform, refactor, rearchitect or rebuild",
    differs: "Says replace instead of repurchase. Refactor means improving the code within the same architecture; changing the architecture is a separate choice",
  },
  {
    key: "google",
    provider: <Ext href="https://docs.cloud.google.com/architecture/migration-to-gcp-getting-started">Google Cloud: six types</Ext>,
    list: "Rehost, replatform, refactor, re-architect, rebuild, repurchase",
    differs: "Describes ways to move. Retire and retain are not among its six types",
  },
];

const ASSESS: { area: string; find: string; decides: string }[] = [
  { area: "Applications", find: "What each one does, who owns it, who uses it and what an hour without it costs", decides: "Priority, and whether to move it at all" },
  { area: "Servers and storage", find: "Real use of processor, memory and disk over time, not the size that was bought", decides: "Target size and running cost" },
  { area: "Dependencies", find: "Connections between systems, including scheduled jobs, file shares and fixed IP addresses", decides: "What must move together" },
  { area: "Databases", find: "Engine, version, size, daily change and features the target may not support", decides: "Same engine or a new one, and the copy method" },
  { area: "Network", find: "Available bandwidth, offices, VPNs, firewall rules and response-time needs", decides: "Transfer method and connection type" },
  { area: "Security and compliance", find: "Types of data, access rights, contracts, and rules on where data is stored", decides: "Region, controls, and what must stay" },
  { area: "Licenses", find: "What you own, and whether the terms allow use in a public cloud", decides: "Provider, server type and real cost" },
  { area: "Current costs", find: "Hosting, hardware, support contracts and staff time", decides: "Whether the move makes financial sense" },
];

/** Support dates read at the source on January 2, 2027. */
const END_DATES: { key: string; name: ReactNode; date: string; catchText: ReactNode; action: string }[] = [
  {
    key: "ws2016",
    name: <Ext href="https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2016">Windows Server 2016</Ext>,
    date: "January 12, 2027",
    catchText: (
      <>
        Microsoft sells security updates for up to three more years. They were free on Azure for the 2012 version, but{" "}
        <Ext href="https://learn.microsoft.com/en-us/windows-server/get-started/extended-security-updates-windows-server-2016">for 2016 they cost extra there too</Ext>, and each Azure server has to be opted in
      </>
    ),
    action: "Move the application to a newer Windows Server version, or budget for the updates and set an end date",
  },
  {
    key: "sql2016",
    name: <Ext href="https://learn.microsoft.com/en-us/lifecycle/products/sql-server-2016">SQL Server 2016</Ext>,
    date: "July 14, 2026",
    catchText: "Extended security updates run until July 2029. After that there are none",
    action: "Test a newer version during the migration, while you are testing the application anyway",
  },
  {
    key: "mysql80",
    name: <Ext href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MySQL.Concepts.VersionMgmt.html">MySQL 8.0 on Amazon RDS</Ext>,
    date: "July 31, 2026",
    catchText: (
      <>
        AWS now charges extra for this version. A database created by script{" "}
        <Ext href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/extended-support-creating-db-instance.html">is enrolled in the paid support unless you say otherwise</Ext>
      </>
    ),
    action: "Plan for version 8.4, or include the charge in the cost estimate",
  },
];

/** Invented company. Waves and reasons must stay consistent with each other. */
const ESTATE: { system: string; found: string; strategy: string; wave: string }[] = [
  { system: "Staff intranet", found: "Few users, few connections, no sensitive data", strategy: "Rehost", wave: "1, as the pilot" },
  { system: "Customer portal", found: "Keeps uploaded files on its own disk, so a second server would not see them", strategy: "Replatform: files move to cloud storage", wave: "2" },
  { system: "Order management", found: "Sends about 200 database queries for each screen", strategy: "Rehost the application", wave: "3" },
  { system: "Order database", found: "Supported version, routine patching done by hand", strategy: "Replatform to a managed database", wave: "3, with order management" },
  { system: "Stock updater", found: "On nobody’s list. Found because it connects to the order database every night", strategy: "Rehost", wave: "3, with the database" },
  { system: "Accounting server", found: "Version no longer supported. The vendor sells an online edition", strategy: "Repurchase", wave: "Separate project" },
  { system: "Label printing", found: "Controls printers on the warehouse floor", strategy: "Retain", wave: "Stays. Reviewed in a year" },
  { system: "Old reporting server", found: "No sign-ins for months, and its owner confirms it is not needed", strategy: "Retire", wave: "Archived and switched off first" },
];

const ROADMAP: { title: string; text: ReactNode }[] = [
  { title: "Target cloud", text: "Chosen from your licenses, skills, data rules and software, with the reasons written down." },
  { title: "Groups", text: "Systems that share a database, a file store or constant traffic are planned as one unit." },
  {
    title: "Waves",
    text: (
      <>
        Groups move in order. Microsoft’s guidance is that{" "}
        <Ext href="https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migration/roadmap-waves">fixed deadlines come first</Ext>; otherwise, start with valuable systems that are easy to move.
      </>
    ),
  },
  { title: "People and dates", text: "Who tests, who decides, who is on call, and which dates to avoid, such as month end or peak season." },
  { title: "Cost estimate", text: "The project, the new monthly bill, and the weeks when you pay for both environments." },
  { title: "Tests and way back", text: "What must work before each switch, who can stop it, and how far back you can go." },
];

const PLATFORMS: { key: string; name: ReactNode; servers: ReactNode; databases: ReactNode; know: ReactNode }[] = [
  {
    key: "aws",
    name: <A href={AWS_PATH}>AWS</A>,
    servers: (
      <>
        <Ext href="https://docs.aws.amazon.com/mgn/latest/ug/what-is-application-migration-service.html">AWS Transform MGN</Ext> copies physical, virtual and cloud servers continuously, and lets you start test copies before the switch. New projects need an agent on each server, because{" "}
        <Ext href="https://docs.aws.amazon.com/mgn/latest/ug/mgn-agentless-replication-end-of-support.html">agentless copying is being withdrawn</Ext>. DataSync moves files
      </>
    ),
    databases: "AWS Database Migration Service, to the same engine or a different one. Targets include Amazon RDS and Aurora",
    know: (
      <>
        <Ext href="https://docs.aws.amazon.com/migrationhub/latest/ug/whatishub.html">Migration Hub and Application Discovery Service retire on March 31, 2027</Ext>. AWS directs users to AWS Transform.{" "}
        <Ext href="https://docs.aws.amazon.com/snowball/latest/developer-guide/whatisedge.html">Snowball Edge devices are closed to new customers</Ext>, who are pointed to DataSync or a Data Transfer Terminal. Older plans may need updating
      </>
    ),
  },
  {
    key: "azure",
    name: <A href={AZURE_PATH}>Microsoft Azure</A>,
    servers: (
      <>
        <Ext href="https://learn.microsoft.com/en-us/azure/migrate/migrate-services-overview">Azure Catalyst, called Azure Migrate until November 2026</Ext>, finds, assesses and moves servers and web apps. Data Box ships large amounts of data on a device, but later changes still have to follow over the network
      </>
    ),
    databases: (
      <>
        Azure Database Migration Service, mainly for SQL Server. Moves to{" "}
        <Ext href="https://learn.microsoft.com/en-us/azure/dms/dms-overview">Azure SQL Database are offline only</Ext>; Managed Instance and virtual machines also support online moves. Logins are not moved. PostgreSQL has{" "}
        <Ext href="https://learn.microsoft.com/en-us/azure/postgresql/migrate/migration-service/overview-migration-service-postgresql">its own migration service</Ext>, online or offline
      </>
    ),
    know: (
      <>
        Windows Server licenses with active Software Assurance can{" "}
        <Ext href="https://learn.microsoft.com/en-us/azure/virtual-machines/windows/hybrid-use-benefit-licensing">lower the cost of virtual machines</Ext>. Sign-in can use the Microsoft Entra ID accounts your staff already have
      </>
    ),
  },
  {
    key: "google",
    name: <A href={GOOGLE_CLOUD_PATH}>Google Cloud</A>,
    servers: (
      <>
        <Ext href="https://docs.cloud.google.com/migrate/virtual-machines/docs/5.0/concepts/lifecycle">Migrate to Virtual Machines</Ext> copies servers from VMware, AWS and Azure, with test copies before the switch
      </>
    ),
    databases: (
      <>
        <Ext href="https://docs.cloud.google.com/database-migration/docs/overview">Database Migration Service</Ext> moves MySQL, PostgreSQL and SQL Server to Cloud SQL, and can convert Oracle or SQL Server to PostgreSQL
      </>
    ),
    know: "At the switch, the tool stops the old server and makes a final copy. If the new one fails, going back is a manual step, and records created on it are not copied back",
  },
];

/** Exit credit terms, read on January 2, 2027. AWS's own pages disagree on its time limit, so none is given. */
const EXIT_TERMS: { key: string; name: ReactNode; before: string; covers: string; excludes: string }[] = [
  {
    key: "aws",
    name: <Ext href="https://aws.amazon.com/ec2/faqs/">AWS</Ext>,
    before: "Ask at least two months ahead, and do not start until the credit is approved",
    covers: "Moving everything off AWS, or everything off one service",
    excludes: "Specialized transfer services such as Direct Connect and CloudFront",
  },
  {
    key: "azure",
    name: <Ext href="https://learn.microsoft.com/en-us/azure/cost-management-billing/manage/cancel-azure-subscription">Microsoft Azure</Ext>,
    before: "Open a support request with your start date and data volume",
    covers: "Up to 60 days of transfer, claimed after you cancel every subscription. Some UK customers have wider terms",
    excludes: "ExpressRoute, VPN, Front Door and CDN",
  },
  {
    key: "google",
    name: <Ext href="https://cloud.google.com/exit-cloud">Google Cloud</Ext>,
    before: "Submit an exit notice, then follow its dates for starting and finishing",
    covers: "Leaving an eligible service completely. Moving part of it does not count",
    excludes: "Transfers that do not use the internet",
  },
];

const PLATFORM_FACTORS: { factor: string; text: string }[] = [
  { factor: "Licenses you own", text: "Windows Server, SQL Server and Oracle terms differ by provider and can outweigh the price of the servers." },
  { factor: "Your software", text: "A vendor may support its product on only some clouds or database versions." },
  { factor: "Your team", text: "The provider your people already know is usually safer than one that is slightly cheaper." },
  { factor: "Where data must stay", text: "Check that the region offers every service you plan to use, not just servers." },
  { factor: "Distance", text: "Response time depends on how far the region is from your users and from the systems that stay behind." },
  { factor: "What you already use", text: "Sign-in, analytics or AI services on one platform can favor keeping the rest near them." },
];

const WORKLOADS: { type: string; check: string; approach: string }[] = [
  { type: "Large single applications", check: "Files saved on the server, fixed addresses, one-server assumptions", approach: "Usually rehost first. Split it up later, if there is a reason" },
  { type: "Web applications", check: "Sessions, uploads, scheduled jobs, certificates", approach: "Often suitable for a managed hosting service or containers" },
  { type: "APIs and background services", check: "Who calls them, retries, timeouts, allow lists at partners", approach: "Keep the address the same, and move callers and services in a planned order" },
  { type: "Packaged business software", check: "Vendor support, license terms, add-ons and integrations", approach: "Rehost a supported version, or move to the vendor’s online edition" },
  { type: "Older or unsupported software", check: "Operating system age, missing source code, hidden business rules", approach: "Isolate and rehost for a limited time, retain, or modernize" },
  { type: "Relational databases", check: "Version, extensions, stored code, sorting rules, large fields", approach: "Same engine where possible. A change of engine is a project of its own" },
  { type: "NoSQL databases", check: "Driver and API compatibility, consistency settings, indexes", approach: "Test real queries on the target. “Compatible” services do not always support every feature" },
  { type: "File storage", check: "Number of files, permissions, open files, applications that expect a drive letter", approach: "Copy in bulk, repeat for changes, then make the old share read-only" },
];

const DB_LIMITS: ReactNode[] = [
  <>
    <strong className="font-medium text-white/85">Missing parts.</strong> It creates tables and primary keys, but{" "}
    <Ext href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html">not secondary indexes, foreign keys or user accounts</Ext>. Skip them, and the new database holds the right data but runs slowly.
  </>,
  <>
    <strong className="font-medium text-white/85">Large fields.</strong> By default, long text and binary fields are copied up to a limit of 32 KB. Longer values can be cut short, with a warning{" "}
    <Ext href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html#CHAP_BestPractices.TaskLog">only in the task log</Ext>. Measure the longest value first and set the limit to match.
  </>,
  <>
    <strong className="font-medium text-white/85">Unchecked tables.</strong> Its row-by-row comparison{" "}
    <Ext href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html">needs a primary key or unique index</Ext>. Tables without one have to be checked another way, and so do rows that keep changing during the check.
  </>,
  <>
    <strong className="font-medium text-white/85">Number counters.</strong> Many databases give each new record the next number. With PostgreSQL as the target,{" "}
    <Ext href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.PostgreSQL.html#CHAP_Target.PostgreSQL.Limitations">these counters have to be updated by hand</Ext> once copying stops. Forget it, and the first new order after the switch can fail because its number is already taken.
  </>,
  <>
    <strong className="font-medium text-white/85">Delay.</strong> AWS states that ongoing copying is not real time and has no guaranteed speed. A heavy overnight job can put the copy minutes behind, just when you plan to switch.
  </>,
];

/** bytes × 8 ÷ (line speed × 0.7). Decimal units. 1 TB at 100 Mbps = 31.7 h; 10 TB = 13.2 days; 100 TB = 132 days.
 *  One day at 100 Mbps: 70 Mbps × 86,400 s ÷ 8 = 756 GB. With 200 GB of daily changes, 10 TB takes 10,000 ÷ 556 = 18 days. */
const TRANSFER: { size: string; slow: string; fast: string; suggests: string }[] = [
  { size: "1 TB", slow: "About 32 hours", fast: "About 3 hours", suggests: "Copy over the internet or a VPN" },
  { size: "10 TB", slow: "About 13 days", fast: "About 32 hours", suggests: "Copy in the background, then send only the changes" },
  { size: "100 TB", slow: "About 4 months", fast: "About 13 days", suggests: "A private connection, a shipped device where offered, or moving in parts" },
];

const PHASES: { title: string; text: ReactNode; output: string }[] = [
  { title: "Discovery and assessment", text: "We collect the inventory, watch real traffic between systems and interview the people who run them. Tools find connections. People know which ones matter.", output: "Verified inventory and dependency map" },
  { title: "Migration strategy", text: "Each workload gets one of the six strategies and a reason. You approve the list before design starts.", output: "Workload plan, waves and cost estimate" },
  { title: "Target architecture design", text: "Accounts, networks, regions, server sizes, databases, backup and recovery are designed around the workloads you approved.", output: "Design document with decisions and alternatives" },
  {
    title: "Environment, security and networking",
    text: (
      <>
        We build the landing zone: the accounts, network, sign-in, logging and spending alerts that everything else relies on. It is written as code, usually in <A href="/technologies/terraform/">Terraform</A>, so it can be reviewed and rebuilt.
      </>
    ),
    output: "Secured environment in your own cloud account",
  },
  { title: "Pilot migration", text: "One low-risk but real system goes first, from copy to switch to handover. It tests the method, the timings and the team.", output: "Working pilot, and a corrected runbook" },
  { title: "Migration waves", text: "Each group is copied, started in isolation and tested while the old system keeps working.", output: "Tested copy of each workload" },
  { title: "Application and data validation", text: "Your staff run their normal tasks. We compare record counts, business totals and response times with the figures taken before the move.", output: "Test results and reconciliation for approval" },
  { title: "Cutover", text: "We follow the rehearsed runbook, with a named person who can stop it at each checkpoint.", output: "Live workload and a log of what was done" },
  { title: "Stabilization", text: "We watch errors, speed and cost under real use. The old system stays available for the agreed fallback period.", output: "Closed issue list and signed acceptance" },
  { title: "Optimization and handover", text: "Sizes are corrected from real usage, backups are restored as a test, and the old environment is shut down.", output: "Runbooks, diagrams and a training session" },
];

const CLIENT_ROLE = [
  "One person who can decide on scope, dates and budget",
  "An owner for each system, who confirms what it connects to and whether it is still needed",
  "Read access for discovery, and an administrator who can approve firewall and sign-in changes",
  "People who use each system every day, to test it before the switch",
  "Contacts at software vendors and partners, for license questions and address changes",
];

/** Sample runbook. The order matters: checks come before the system reopens for writing. */
const CUTOVER: { step: string; happens: string; back: string }[] = [
  { step: "1. Days before", happens: "Shorten DNS cache times, freeze other changes, and confirm that the copy is keeping up", back: "Nothing has changed for users. Postpone" },
  { step: "2. Close for changes", happens: "The old system becomes read-only, its scheduled jobs stop, and the last changes are copied across", back: "Reopen the old system and restart its jobs" },
  { step: "3. Compare", happens: "Record counts and business totals are checked on both sides, and number counters are set on the new one", back: "Reopen the old system and look into the difference" },
  { step: "4. Switch", happens: "Traffic is pointed to the new system, while only testers can use it", back: "Point traffic back. No new records exist yet" },
  { step: "5. Decide", happens: "Testers complete real tasks, and their test records are removed. The named person says go or no-go", back: "The last simple way back" },
  { step: "6. Reopen", happens: "Scheduled jobs start on the new system only, and staff and customers begin creating new records there", back: "New records now exist only here. Going back means copying them to the old system or losing them" },
];

const SECURITY: { title: string; text: ReactNode }[] = [
  { title: "Access during the move", text: "Migration tools need broad rights for a short time. We use separate accounts with only the rights required, multi-factor sign-in and an end date, then review access and remove them." },
  { title: "Encryption and transfer", text: "Data is encrypted on the way and at rest, and old copies, exports and test databases are deleted on a list, not from memory." },
  { title: "Network separation", text: "Databases have no public address. Each environment has its own network, and only the connections found in discovery are opened." },
  { title: "Secrets", text: <>Passwords and keys found in settings files move to a managed store and are changed after the switch. See our guide to <A href="/resources/cloud-devops/managing-secrets/">managing secrets</A>.</> },
  { title: "Backups, logs and scanning", text: "A backup is taken and restored as a test before each cutover. Access is logged from the first day, and moved servers are scanned for known weaknesses before they go live." },
  { title: "Location and regulation", text: <>We record where each type of data may be stored, including backups and logs. For health data, start with our <A href="/resources/security-compliance/hipaa-software-development-checklist/">HIPAA checklist</A>.</> },
];

const CHALLENGES: { problem: string; looks: string; action: string }[] = [
  { problem: "Hidden dependencies", looks: "A nightly job fails because its file share stayed behind", action: "Record traffic over a full business cycle, including month end, and have owners confirm the map" },
  { problem: "Old software", looks: "The operating system is not supported on the target", action: "Test early on a copy. Upgrade, isolate or keep it on site" },
  { problem: "Slow transfer", looks: "The copy needs more time than the weekend allows", action: "Measure the real line speed and copy most of the data in advance" },
  { problem: "Downtime", looks: "Checks take longer than the agreed window", action: "Rehearse with full-size data and time every step" },
  { problem: "Security gaps", looks: "A storage area is opened for the move and never closed", action: "Temporary access with an end date, and a review after each wave" },
  { problem: "Unexpected bills", looks: "Both environments run for months, or test servers are left on", action: "Tags, budgets and alerts from the first day, and a shutdown date for the old site" },
  { problem: "Licenses", looks: "Terms tied to physical hardware do not carry over", action: "Check contracts during assessment, and get the vendor’s answer in writing" },
  { problem: "Slower screens", looks: "The application moved but its database did not", action: "Move them together and compare speed with figures taken before the move" },
  { problem: "Skills", looks: "Nobody knows who handles alerts on the first Monday", action: "Involve your team from the pilot, and agree who is responsible before cutover" },
  { problem: "Lock-in", looks: "Leaving later would mean rewriting the application", action: "Use provider-specific services where the benefit is worth it, and write down what leaving would take" },
];

const AFTER: { area: string; work: string; done: string }[] = [
  { area: "Server sizes", work: "Reduce or increase them from real usage", done: "Each size has a reason based on measurements" },
  { area: "Storage and compute costs", work: "Move old files to cheaper storage, schedule test systems, consider longer commitments once usage is steady", done: "Costs are visible by system and owner" },
  { area: "Performance", work: "Compare with the figures taken before the move", done: "Key tasks are as fast as agreed, or faster" },
  { area: "Monitoring and logs", work: "Set alerts for failures, slow responses and spending", done: "A test alert reached the right person" },
  { area: "Backup and recovery", work: "Restore a backup and rehearse losing a main component", done: "Recovery time is measured, not assumed" },
  { area: "Security", work: "Remove migration access and review open ports and roles", done: "Access list approved by you" },
  { area: "Old environment", work: "Archive, erase, cancel contracts and shut down", done: "You no longer pay for it" },
];

const APPROACH: { when: string; choose: string; why: string }[] = [
  { when: "The software works, and the building, contract or hardware is the problem", choose: "Rehost", why: "You solve the urgent problem without adding a second one" },
  { when: "The software works, but databases and servers take up staff time", choose: "Replatform", why: "The provider takes over part of the upkeep" },
  { when: "The design itself blocks growth, releases or security", choose: "Refactor", why: "Moving it unchanged would only rent a new home for the same problem" },
  { when: "A deadline is close, but the software also needs work", choose: "Rehost now, improve later", why: "Each step is smaller and easier to reverse" },
];

const COSTS: { factor: string; less: string; more: string }[] = [
  { factor: "Workloads", less: "A few, with known owners", more: "Many, with no current inventory" },
  { factor: "Applications", less: "Supported versions with documentation", more: "Old versions, missing source code, custom add-ons" },
  { factor: "Dependencies", less: "Systems that can move alone", more: "Many systems that share one database" },
  { factor: "Databases", less: "Same engine and version", more: "A new engine, with stored code to convert" },
  { factor: "Data", less: "Small, or changes slowly", more: "Very large, with constant updates" },
  { factor: "Downtime allowed", less: "A weekend", more: "Minutes" },
  { factor: "Strategy", less: "Mostly rehost or retire", more: "Code changes during the move" },
  { factor: "Security", less: "Standard controls", more: "Audits, strict data location rules, evidence for a regulator" },
  { factor: "Target", less: "One provider, one region", more: "Hybrid, several regions or several providers" },
  { factor: "Testing", less: "Automated tests and available testers", more: "Everything checked by hand" },
];

const CHOOSING: { ask: string; why: string; ours: ReactNode }[] = [
  { ask: "How will you find what we forgot to tell you about?", why: "An inventory from memory is never complete", ours: "We compare your list with observed network traffic and scheduled jobs, then ask each owner to confirm" },
  { ask: "What would you not move?", why: "A supplier who would move everything may not have looked", ours: "We mark systems to retain, replace or switch off, with reasons" },
  { ask: "When is it too late to go back?", why: "“We have a rollback plan” is not an answer", ours: "The runbook names the step, the person who decides and what going back costs after that point" },
  { ask: "How will you prove the data is complete?", why: "A copy that finished without errors can still be incomplete", ours: "Record counts, business totals and samples, compared on both sides and signed by you" },
  { ask: "Whose cloud account is it?", why: "You should be able to change supplier", ours: <>Yours. We work with access that you grant and can remove. See our <A href="/about/security">security commitments</A></> },
  { ask: "What happens in the month after?", why: "Many problems first appear at month end", ours: "We agree a stabilization period, then hand over or continue under a support agreement" },
];

/** No prices or durations. */
const SCOPES: { name: string; text: string }[] = [
  { name: "Assessment only", text: "Inventory, dependency map, a strategy for each workload and a cost estimate" },
  { name: "One application", text: "A single system and its database, from assessment to handover" },
  { name: "Data center exit", text: "All workloads in waves, working back from your end date" },
  { name: "Change of provider", text: "Workloads moved from one cloud to another, or accounts combined" },
];

const TO_SEND = [
  "Where your systems run today, and where you want them to run",
  "Roughly how many servers, applications and databases you have",
  "Any fixed date, such as a lease or support end",
  "Systems that cannot be offline, and for how long others can",
];

const FAQS = [
  {
    question: "What are cloud migration services?",
    answer:
      "They cover the work of moving existing applications, databases, files and servers to a cloud provider, or from one provider to another. That includes assessing what you have, choosing a strategy for each system, preparing the new environment, moving and testing, switching users over and shutting down what is no longer needed.",
  },
  {
    question: "What does a cloud migration company do?",
    answer:
      "It maps your systems, plans the order of the move, builds the target environment and carries out each cutover with your team. ClickMasters is a software development company, so we can also change application code when a system will not run in the cloud as it is.",
  },
  {
    question: "What are the 6 Rs of cloud migration?",
    answer:
      `Rehost, replatform, refactor, repurchase, retain and retire. They are six choices for what to do with each system. AWS now lists seven by adding relocate, and Microsoft and Google group the choices differently. Our [guide to the 6 Rs](${SIX_RS_GUIDE}) gives a short overview.`,
  },
  {
    question: "How do you decide which migration strategy to use?",
    answer:
      "System by system. We look at its value, condition, dependencies, license terms and deadline. Useful, stable software is usually rehosted or replatformed. Refactoring is kept for software whose design causes the problem. Unused systems are retired before anyone spends money moving them.",
  },
  {
    question: "How long does cloud migration take?",
    answer:
      "It depends on the number of systems, how closely they are connected, the amount of data and how much downtime you can accept. A single simple application is a small project. Leaving a data center takes several waves. Your written quote includes milestones and an expected timeline once we have seen the inventory.",
  },
  {
    question: "How much do cloud migration services cost?",
    answer:
      `We do not publish prices, because the same number of servers can mean very different work. Dependencies, databases, data volume and allowed downtime matter most. Our [cost estimation guide](${COST_GUIDE}) explains the parts of a budget. [Contact us](/contact) for a free written quote, or begin with an assessment.`,
  },
  {
    question: "Can you migrate applications from on-premises servers to AWS?",
    answer:
      `Yes. Servers can be copied to [AWS](${AWS_PATH}) while they stay in use, then tested there before the switch. We first check operating system versions, licenses and connections to systems that are staying on site. The same approach applies to [Azure](${AZURE_PATH}) and [Google Cloud](${GOOGLE_CLOUD_PATH}).`,
  },
  {
    question: "Can you move workloads from one cloud provider to another?",
    answer:
      "Yes. Virtual machines, containers and common databases are usually the easier part. Provider-specific services, such as queues, functions and sign-in, need a replacement or a code change. Ask about data transfer fees before copying anything: AWS, Microsoft and Google can credit them for customers who leave, but each must be told first, and AWS asks for at least two months’ notice.",
  },
  {
    question: "Can legacy applications be migrated to the cloud?",
    answer:
      `Often, but not always as they are. An old operating system, missing source code or a link to special hardware can prevent a simple move. The options are to isolate and rehost it for a limited time, keep it on site, replace it, or choose [legacy software modernization](${MODERNIZATION_PATH}).`,
  },
  {
    question: "How do you minimize downtime during cloud migration?",
    answer:
      "We copy data in advance while the old system keeps running, then send only the recent changes at the end. The switch is rehearsed and timed. Some systems can change over in minutes and others need a planned outage. We do not promise zero downtime, because the answer depends on how the application and its data work.",
  },
  {
    question: "Can databases be migrated without losing data?",
    answer:
      "That is the aim of every database move, and it has to be proved. We compare record counts, totals and samples on both sides, check tables that automatic tools skip, and keep the original until you approve the result. The main risk comes later: going back after people have added new records.",
  },
  {
    question: "How do you protect data during migration?",
    answer:
      "Data is encrypted while it moves and where it is stored. Access is limited to named people, logged and removed afterward. Backups are restored as a test before the switch, and temporary copies are deleted. Test environments use masked or made-up data where possible.",
  },
  {
    question: "What is the difference between cloud migration and modernization?",
    answer:
      "Migration changes where a system runs. Modernization changes how it is built or operated. Replatforming sits between the two. You can do one without the other, and doing them one after the other is often less risky than doing both at once.",
  },
  {
    question: "Do all applications need to move to the cloud?",
    answer:
      "No. Software that controls on-site equipment, was recently upgraded or must meet strict location rules may be better where it is. Steady workloads on hardware you have already paid for can also cost more in the cloud. Each system needs its own reason to move.",
  },
  {
    question: "What happens after migration?",
    answer:
      `We watch the systems under real use, correct sizes, test backups, remove temporary access and close the old environment. Your team receives the runbooks and training. After that you can run it yourselves, or choose [software maintenance and support](${SUPPORT_PATH}) or ongoing [DevOps services](${DEVOPS_PATH}).`,
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Cloud application development", href: CLOUD_APPS_PATH },
  { label: "Legacy software modernization", href: MODERNIZATION_PATH },
  { label: "DevOps services", href: DEVOPS_PATH },
  { label: "Data migration", href: DATA_MIGRATION_PATH },
  { label: "Database development", href: DATABASE_PATH },
  { label: "Cybersecurity services", href: SECURITY_SERVICES_PATH },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "AWS, Azure and Google Cloud compared", href: COMPARE_CLOUDS },
  { label: "Disaster recovery: RTO and RPO", href: "/resources/cloud-devops/disaster-recovery-rto-rpo/" },
  { label: "Hybrid cloud for regulated industries", href: "/resources/cloud-devops/hybrid-cloud-regulated-industries/" },
  { label: "Cloud security baseline", href: "/resources/cloud-devops/cloud-security-baseline/" },
  { label: "Planning a cloud exit", href: "/resources/cloud-devops/cloud-exit-strategy/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const cloudMigrationMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(CLOUD_MIGRATION_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(CLOUD_MIGRATION_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
  },
  // No `images` here: app/…/cloud-migration/opengraph-image.tsx supplies the share image,
  // and an explicit `images` value would override that file.
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

function JsonLd() {
  const url = canonicalUrl(CLOUD_MIGRATION_PATH);
  // No FAQPage (Google removed FAQ rich results in 2026) and no rating markup
  // (no verified review source).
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
        name: "Cloud Migration Services",
        serviceType: "Cloud migration",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "AI, Data & Cloud Development Services", url: canonicalUrl(PILLAR_PATH) },
          { "@type": "Service", name: "Cloud Application Development", url: canonicalUrl(CLOUD_APPS_PATH) },
          { "@type": "Service", name: "Legacy Software Modernization", url: canonicalUrl(MODERNIZATION_PATH) },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Cloud migration services",
          itemListElement: SERVICES.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.title } })),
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

const body = "max-w-3xl leading-relaxed text-white/65";
const h3Class = "mt-14 text-lg font-medium tracking-tight";

const WAVES: { name: string; items: string; note: string }[] = [
  { name: "First", items: "Old reporting server", note: "Archive and switch off. One system fewer to move" },
  { name: "Wave 1", items: "Staff intranet", note: "Pilot: proves the method on something real" },
  { name: "Wave 2", items: "Customer portal", note: "Files go to cloud storage before the switch" },
  { name: "Wave 3", items: "Order management, order database, stock updater", note: "One unit, one cutover" },
  { name: "Replace", items: "Accounting server", note: "Separate project: data moves to the vendor’s online edition" },
  { name: "On site", items: "Label printing", note: "Connected privately to the cloud, reviewed in a year" },
];

/** Migration waves as plain HTML, so the text is readable, crawlable and responsive. */
function WaveDiagram() {
  return (
    <figure className="mt-12 rounded-2xl border border-white/10 bg-[#0a0b0d] p-5 md:p-7">
      <ol>
        {WAVES.map((wave, i) => (
          <li key={wave.name} className="relative pb-3 last:pb-0">
            <div
              className={`grid gap-1 rounded-xl border px-5 py-4 lg:grid-cols-[6rem_1fr_1fr] lg:gap-5 ${
                wave.name === "Wave 3" ? "border-cyan-300/40 bg-cyan-300/[0.06]" : "border-white/10 bg-white/[0.03]"
              }`}
            >
              <p className="font-mono text-sm text-cyan-200">{wave.name}</p>
              <p className="text-sm font-medium text-white/90">{wave.items}</p>
              <p className="text-sm leading-relaxed text-white/65">{wave.note}</p>
            </div>
            {i < WAVES.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-8 h-3 w-px bg-cyan-300/50" />}
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 text-sm text-white/60">
        The example as a roadmap. The highlighted wave moves together because all three parts use the same database.
      </figcaption>
    </figure>
  );
}

export function CloudMigrationPage() {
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
              <p className={s.eyebrow}>Cloud migration company for US businesses</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.2rem]">
                {H1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                ClickMasters moves applications, databases and servers from on-premises hardware, a data center or
                another provider to AWS, Microsoft Azure or Google Cloud. The service suits companies with a contract about to
                end, aging hardware or systems that have become hard to maintain. We assess each workload first, because
                the right move for one system can be the wrong one for the next.
              </p>
              <ul className="mt-7 space-y-3 text-sm text-white/75 md:text-base">
                {HERO_POINTS.map((point) => (
                  <li key={point} className="flex gap-3">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300/80" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3 md:mt-9">
                <a href="#hero-form" className={s.ctaPrimary}>
                  {CTA_LABEL}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#example" className={s.ctaSecondary}>
                  See a Sample Plan
                </a>
              </div>
              <p className="mt-6 text-xs text-white/60">
                Last updated <time dateTime={LAST_UPDATED}>January 2, 2027</time>
              </p>
            </div>

            <HeroFormCard
              formId="cloud_migration_hero"
              title="What do you need to move?"
              messageLabel="What runs where today, and why move it?"
              messagePlaceholder="For example: 12 servers, two databases, lease ends in October..."
            />
          </div>
        </div>
      </section>

      {/* Body */}
      <div className={`${wrap} xl:grid xl:grid-cols-[minmax(0,1fr)_15rem] xl:gap-12`}>
        <aside className="hidden pt-20 xl:order-2 xl:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 [scrollbar-width:thin]">
            <OnThisPage items={TOC} cta={{ label: "Discuss your project", href: "#estimate" }} />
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

          <Section id="services">
            <Header
              id="services-heading"
              copy={{
                kicker: "What we do",
                title: "Our cloud migration services",
                lead: (
                  <>
                    Start with an assessment, one application or a whole data center. Migration is part of our{" "}
                    <A href={PILLAR_PATH}>AI, data and cloud practice</A>, so the same company can adapt the software
                    when a system needs more than a new address.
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
                    <p className="mt-3 text-sm leading-relaxed text-white/65">{item.body}</p>
                    <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">What you receive</p>
                    <Bullets items={item.deliverables} label={`${item.title} deliverables`} className="mt-3 text-sm text-white/65" />
                  </article>
                );
              })}
            </div>
          </Section>

          <Section id="what">
            <Header
              id="what-heading"
              copy={{
                kicker: "The basics",
                title: "What are cloud migration services?",
                lead: "They move systems you already have to a cloud provider, and keep the business running while it happens.",
              }}
            />
            <p className={`mt-8 ${body}`}>
              Almost anything that runs on a server can be a candidate: applications, databases, virtual machines, file
              storage, or a whole data center. Companies usually move because something is ending, such as a lease, a
              hardware warranty or software support. Others need more capacity, better recovery after a failure or fewer
              servers to look after.
            </p>
            <p className={`mt-4 ${body}`}>
              Copying the files is rarely the hard part. The trouble is in the connections: the report that reads
              another team’s database, the job that runs only at quarter end, the partner who allows just one IP
              address. That is why the work starts with an assessment and not with a copy.
            </p>
            <h3 className={h3Class}>Is migration the service you need?</h3>
            <p className={`mt-3 ${body}`}>Look for the sentence that sounds like your situation.</p>
            <DataTable
              caption="Cloud migration compared with cloud application development, modernization, DevOps and data migration"
              head={["Service", "What it covers", "What you might say"]}
              rows={FIT.map((r) => ({ key: r.service, cells: [r.link ? <A key="link" href={r.link}>{r.service}</A> : r.service, r.owns, r.say] }))}
            />
          </Section>

          <Section id="strategies">
            <Header
              id="strategies-heading"
              copy={{
                kicker: "Migration strategies",
                title: "The 6 Rs of cloud migration",
                lead: "Six options, chosen separately for each system. Unless you run only one or two, expect to use several of them.",
              }}
            />
            <DataTable
              caption="The six cloud migration strategies, when each one suits and its trade-off"
              head={["Strategy", "What happens", "Suits", "Trade-off"]}
              rows={STRATEGIES.map((r) => ({ key: r.name, cells: [r.name, r.what, r.suits, r.tradeoff] }))}
            />
            <h3 className={h3Class}>Why some suppliers say 5, 6 or 7 Rs</h3>
            <p className={`mt-3 ${body}`}>
              Each provider sorts the same ideas differently, and the word “refactor” does not mean the same thing
              everywhere. Agree on definitions before you compare two quotes.
            </p>
            <DataTable
              caption="Cloud migration strategies as named by AWS, Microsoft Azure and Google Cloud"
              head={["Provider", "Its list", "What is different"]}
              rows={FRAMEWORKS.map((r) => ({ key: r.key, cells: [r.provider, r.list, r.differs] }))}
            />
            <p className={`mt-8 ${body}`}>
              They also differ on timing. AWS does not recommend refactoring during a large migration and suggests
              modernizing afterward. Microsoft says that if you already plan to modernize a system within a year or two,
              it is often best to fund that work as part of the migration. Both can be right: the first is about moving
              hundreds of systems, the second about one system you already know you will change.
            </p>
          </Section>

          <Section id="assessment">
            <Header
              id="assessment-heading"
              copy={{
                kicker: "Discovery",
                title: "Cloud migration assessment",
                lead: "Each finding has to change a decision. If it does not, we do not spend your time collecting it.",
              }}
            />
            <DataTable
              caption="What a cloud migration assessment looks at and what each finding decides"
              head={["Area", "What we find out", "What it decides"]}
              rows={ASSESS.map((r) => ({ key: r.area, cells: [r.area, r.find, r.decides] }))}
            />
            <p className={`mt-8 ${body}`}>
              Tools help here. Microsoft’s, for example, records{" "}
              <Ext href="https://learn.microsoft.com/en-us/azure/migrate/concepts-dependency-visualization">network connections between servers every five minutes</Ext>{" "}
              and draws them as a map. A connection that lasts a few seconds can fall between two readings, and a yearly
              job will not appear in a month of data. So we also read job schedules and settings files, and ask the
              people who use each system.
            </p>
            <h3 className={h3Class}>Is your software still supported?</h3>
            <p className={`mt-3 ${body}`}>
              Moving an old version to the cloud does not make it new again. Three common products have reached, or are
              about to reach, the end of standard support. We checked the dates on January 2, 2027.
            </p>
            <DataTable
              caption="End of standard support for Windows Server 2016, SQL Server 2016 and MySQL 8.0 on Amazon RDS, and what it means for a migration"
              head={["Product", "Standard support ends", "What to know", "What we suggest"]}
              rows={END_DATES.map((r) => ({ key: r.key, cells: [r.name, r.date, r.catchText, r.action] }))}
            />
          </Section>

          <Section id="example">
            <Header
              id="example-heading"
              copy={{
                kicker: "Worked example",
                title: "Eight systems, five strategies, three waves",
                lead: "A wholesale company wants to close its server room. The company is invented, but each finding is a common one.",
              }}
            />
            <DataTable
              caption="Sample migration plan for eight systems, with the finding, strategy and wave for each"
              head={["System", "What the assessment found", "Strategy", "Wave"]}
              rows={ESTATE.map((r) => ({ key: r.system, cells: [r.system, r.found, r.strategy, r.wave] }))}
            />
            <WaveDiagram />
            <h3 className={h3Class}>Why the application and its database move on the same day</h3>
            <p className={`mt-3 ${body}`}>
              In the server room, each query to the order database takes about half a millisecond to travel there and
              back. With 200 queries for each screen, that adds a tenth of a second. Move only the application, to a
              region 20 milliseconds away, and the same screen waits four seconds. Nothing is broken and no error
              appears, but staff say the cloud is slow.
            </p>
            <p className={`mt-4 ${body}`}>
              Here refactoring applies to nothing, and that is a normal result. The order system could be improved later,
              once it has settled.
            </p>
            <InlineCta
              label="Ask About Your Systems"
              text="Do you know which of your systems share a database? Send us the list you have, even if it is incomplete."
            />
          </Section>

          <Section id="roadmap">
            <Header
              id="roadmap-heading"
              copy={{
                kicker: "Strategy and planning",
                title: "Cloud migration strategy and roadmap",
                lead: "The assessment says what should happen to each system. The roadmap says when, in what order and who decides.",
              }}
            />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {ROADMAP.map((x) => (
                <div key={x.title} className={`${s.cardBase} p-6`}>
                  <h3 className="font-medium text-white/90">{x.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{x.text}</p>
                </div>
              ))}
            </div>
            <p className={`mt-8 ${body}`}>
              Moving everything in one weekend looks quicker on paper. If it goes wrong, though, every system is down at
              once and nobody can tell which change caused it. In waves, a fault affects one group, and the lessons from
              each move improve the next. The price is a longer period with two environments, so the roadmap also needs
              an end date.
            </p>
          </Section>

          <Section id="platforms">
            <Header
              id="platforms-heading"
              copy={{
                kicker: "Cloud platforms",
                title: "AWS, Azure and Google Cloud migration",
                lead: "Each provider has its own tools, and they change. We checked this table against the providers’ documentation on January 2, 2027.",
              }}
            />
            <DataTable
              caption="Migration tools and points to know for AWS, Microsoft Azure and Google Cloud"
              head={["Platform", "Servers and files", "Databases", "Know before you plan"]}
              rows={PLATFORMS.map((r) => ({ key: r.key, cells: [r.name, r.servers, r.databases, r.know] }))}
            />
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Named products are examples of suitable tools, not partnerships or certifications.
            </p>
            <h3 className={h3Class}>How to choose the platform</h3>
            <dl className="mt-6 divide-y divide-white/[0.06] rounded-2xl border border-white/10 bg-[#0a0b0d]">
              {PLATFORM_FACTORS.map((row) => (
                <div key={row.factor} className="grid gap-1 px-5 py-4 md:grid-cols-[12rem_1fr] md:gap-6 md:px-7">
                  <dt className="text-sm font-medium text-white/90">{row.factor}</dt>
                  <dd className="text-sm leading-relaxed text-white/65">{row.text}</dd>
                </div>
              ))}
            </dl>
            <p className={`mt-8 ${body}`}>
              Systems that stay on site can connect to any of the three through a VPN or a private line. Our{" "}
              <A href={COMPARE_CLOUDS}>comparison of AWS, Azure and Google Cloud</A> covers the choice in more depth.
            </p>
            <h3 className={h3Class}>Leaving a provider</h3>
            <p className={`mt-3 ${body}`}>
              Providers normally charge for data sent out of their network, but all three may credit the cost when you
              leave. The order matters: start copying before you ask, and you may lose the credit.
            </p>
            <DataTable
              caption="Terms for data transfer credits when leaving AWS, Microsoft Azure or Google Cloud"
              head={["Leaving", "Before you copy anything", "What is covered", "What is not"]}
              rows={EXIT_TERMS.map((r) => ({ key: r.key, cells: [r.name, r.before, r.covers, r.excludes] }))}
            />
            <p className={`mt-8 ${body}`}>
              This affects the design. A private line can be the faster route for a large move, yet fall outside the
              credit, so compare both costs before choosing. Terms change. Confirm them with the provider in writing.
            </p>
            <h3 className={h3Class}>Our work on AWS</h3>
            <p className={`mt-3 ${body}`}>
              Our <A href="/case-studies/healthcare-telehealth-platform/">telehealth</A>,{" "}
              <A href="/case-studies/logistics-fleet-management-platform/">fleet management</A> and{" "}
              <A href="/case-studies/ecommerce-ops-platform/">e-commerce operations</A> case studies describe platforms
              that run on AWS. They were built as new software, not migrated, so read them as examples of our
              engineering and not as migration results.
            </p>
          </Section>

          <Section id="workloads">
            <Header
              id="workloads-heading"
              copy={{
                kicker: "Applications and databases",
                title: "Application and database migration",
                lead: "Each type of system has its own usual surprises. We check for these before choosing a strategy.",
              }}
            />
            <DataTable
              caption="Types of workload, what to check before migration and the usual approach"
              head={["Workload", "What we check", "Usual approach"]}
              rows={WORKLOADS.map((r) => ({ key: r.type, cells: [r.type, r.check, r.approach] }))}
            />
            <h3 className={h3Class}>What a database migration tool does not do</h3>
            <p className={`mt-3 ${body}`}>
              Automatic tools are useful, and they have limits that appear only in the documentation. AWS Database
              Migration Service is a good example:
            </p>
            <Bullets items={DB_LIMITS} className="mt-5 max-w-3xl text-white/65" />
            <p className={`mt-8 ${body}`}>
              Our checks therefore go beyond the tool’s own report. We compare totals the business recognizes, such as
              open orders and account balances, and run the slowest screens against the new database. If the data is
              moving to a different application, see <A href={DATA_MIGRATION_PATH}>data migration</A>; for a redesign,
              see <A href={DATABASE_PATH}>database development</A>.
            </p>
          </Section>

          <Section id="transfer">
            <Header
              id="transfer-heading"
              copy={{
                kicker: "Data transfer",
                title: "How long does it take to move the data?",
                lead: "This simple sum is worth doing first, because it can rule out a weekend migration straight away.",
              }}
            />
            <DataTable
              caption="Approximate transfer time for 1, 10 and 100 terabytes at two connection speeds"
              head={["Data", "At 100 Mbps", "At 1 Gbps", "What that suggests"]}
              rows={TRANSFER.map((r) => ({ key: r.size, cells: [r.size, r.slow, r.fast, r.suggests] }))}
            />
            <p className={`mt-8 ${body}`}>
              These are our own calculations. They assume that the copy can use 70% of the line, so check what is really
              free during working hours. Millions of small files take longer than the total suggests. Most of the data
              can be copied while people keep working, so the outage depends on the final changes and the checks, not on
              the full volume.
            </p>
            <h3 className={h3Class}>Will the copy ever catch up?</h3>
            <p className={`mt-3 ${body}`}>
              Check the daily changes as well as the total. On the same assumption, a 100 Mbps line carries about 750 GB
              a day. If your systems change 200 GB a day, a 10 TB copy takes about 18 days instead of 13, because part of
              the line is busy keeping up. If they change more than the line can carry, the copy never finishes. You
              then need a faster connection or smaller groups.
            </p>
          </Section>

          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we work",
                title: "Our cloud migration process",
                lead: (
                  <>
                    Steps six to nine repeat for each wave. Our <A href="/process">general process</A> covers milestones
                    and approvals.
                  </>
                ),
              }}
            />
            <ol className="mt-12 space-y-4">
              {PHASES.map((p, i) => (
                <li key={p.title} className={`${s.cardBase} grid gap-3 p-6 md:grid-cols-[14rem_1fr] md:gap-8`}>
                  <div>
                    <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-1 text-lg font-medium tracking-tight">{p.title}</h3>
                  </div>
                  <div>
                    <p className="leading-relaxed text-white/65">{p.text}</p>
                    <p className="mt-3 text-sm text-white/80">
                      <span className="text-white/60">You receive: </span>
                      {p.output}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <h3 className={h3Class}>What we need from your team</h3>
            <Bullets items={CLIENT_ROLE} className="mt-5 max-w-3xl text-white/65" />
            <p className={`mt-6 ${body}`}>
              A late answer can delay a wave as much as a technical fault, so the roadmap gives each of these a name and
              a date.
            </p>
          </Section>

          <Section id="cutover">
            <Header
              id="cutover-heading"
              copy={{
                kicker: "Business continuity",
                title: "Downtime, cutover and rollback",
                lead: "“We can always roll back” is true only until people start using the new system. This sample runbook shows where that point is.",
              }}
            />
            <DataTable
              caption="Sample cutover runbook, with the way back at each step"
              head={["Step", "What happens", "Way back"]}
              rows={CUTOVER.map((r) => ({ key: r.step, cells: [r.step, r.happens, r.back] }))}
            />
            <p className={`mt-8 ${body}`}>
              Steps five and six matter most. Agree beforehand what counts as failure, such as orders that cannot be
              placed or totals that do not match, and who makes the call. If you need a way back after reopening, we can
              copy new records to the old system as they arrive. That has to be built and tested before the cutover, and
              it is harder when the two databases use different engines.
            </p>
            <h3 className={h3Class}>How much downtime should you expect?</h3>
            <p className={`mt-3 ${body}`}>
              It depends on the application, its data and the strategy. A planned outage is simpler and cheaper.
              Continuous copying shortens it, but adds tools, testing and cost, and some applications still need a short
              pause at the end. We ask what an hour of downtime costs each system, and spend effort where the answer
              justifies it. Running old and new side by side helps with checks, but only one of them should accept
              changes unless the software was designed for two.
            </p>
            <h3 className={h3Class}>Three details that catch teams out</h3>
            <Bullets
              items={[
                <>Test copies: a copied server still has its old settings. Start it with an open network, and it may email customers, run the nightly jobs or write to the live database. AWS warns that this{" "}<Ext href="https://docs.aws.amazon.com/wellarchitected/latest/migration-lens/migrate-ops.html">can cause outages and corrupt data</Ext>, so test in an isolated network</>,
                <>DNS: devices remember the old address until its cache time runs out.{" "}<Ext href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html">Shorten that time well before the switch</Ext>, or some users will keep reaching the old system</>,
                "Cleanup: in AWS Transform MGN, finalizing a cutover stops the copying and deletes the replicated data. Do it after you accept the new system, not on the night",
              ]}
              className="mt-5 max-w-3xl text-white/65"
            />
            <p className={`mt-6 ${body}`}>
              For planning beyond the move itself, see our guide to{" "}
              <A href="/resources/cloud-devops/disaster-recovery-rto-rpo/">recovery time and data loss targets</A>.
            </p>
          </Section>

          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Security and compliance",
                title: "Security before, during and after the move",
                lead: "For a few weeks there are two environments, extra copies of your data and unusual access rights. That period needs its own rules.",
              }}
            />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SECURITY.map((x) => (
                <div key={x.title} className={`${s.cardBase} p-6`}>
                  <h3 className="font-medium text-white/90">{x.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{x.text}</p>
                </div>
              ))}
            </div>
            <p className={`mt-8 ${body}`}>
              Moving to the cloud does not hand over all responsibility. With rented servers,{" "}
              <Ext href="https://aws.amazon.com/compliance/shared-responsibility-model/">you still patch the operating system</Ext>{" "}
              and control the firewall. With managed services the provider does more, but access and data remain yours to
              protect. We can build the controls your policies require. Whether they satisfy a law or standard is for
              your legal or compliance team to confirm. For a separate review, see{" "}
              <A href={SECURITY_SERVICES_PATH}>cybersecurity services</A>.
            </p>
          </Section>

          <Section id="challenges">
            <Header
              id="challenges-heading"
              copy={{
                kicker: "Risks",
                title: "Cloud migration challenges and how we handle them",
                lead: "Most of these cost little to prevent during assessment, and a lot to fix on the night of a cutover.",
              }}
            />
            <DataTable
              caption="Common cloud migration problems, how they appear and how to prevent them"
              head={["Problem", "How it shows up", "What we do"]}
              rows={CHALLENGES.map((r) => ({ key: r.problem, cells: [r.problem, r.looks, r.action] }))}
            />
          </Section>

          <Section id="after">
            <Header
              id="after-heading"
              copy={{
                kicker: "Post-migration",
                title: "Post-migration optimization and handover",
                lead: "A migration is finished when the new system has proved itself and the old one is switched off.",
              }}
            />
            <DataTable
              caption="Work after migration and how to know each part is finished"
              head={["Area", "What we do", "Finished when"]}
              rows={AFTER.map((r) => ({ key: r.area, cells: [r.area, r.work, r.done] }))}
            />
            <p className={`mt-8 ${body}`}>
              This work belongs to the migration and has an end. Automated releases, upgrades and daily operation are
              separate, continuing work, covered by <A href={DEVOPS_PATH}>DevOps services</A>. Our guide to{" "}
              <A href="/resources/cloud-devops/cloud-cost-optimization/">cloud cost optimization</A> explains what to
              review once usage is steady.
            </p>
          </Section>

          <Section id="modernization">
            <Header
              id="modernization-heading"
              copy={{
                kicker: "Migration or modernization",
                title: "Cloud migration vs. cloud modernization",
                lead: "Migration changes where a system runs. Modernization changes how it is built. Doing both at once makes it hard to tell which one caused a fault.",
              }}
            />
            <DataTable
              caption="When to rehost, replatform, refactor or combine migration and modernization"
              head={["Your situation", "Usual choice", "Why"]}
              rows={APPROACH.map((r) => ({ key: r.when, cells: [r.when, r.choose, r.why] }))}
            />
            <p className={`mt-8 ${body}`}>
              If the code is the real problem, start with{" "}
              <A href={MODERNIZATION_PATH}>legacy software modernization</A> or{" "}
              <A href={REENGINEERING_PATH}>application reengineering</A>. If you would be better off with a new product,
              see <A href={CLOUD_APPS_PATH}>cloud application development</A>. Where old and new must work together for a
              while, an <A href={API_PATH}>API layer</A> between them lets you replace one part at a time.
            </p>
          </Section>

          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budget",
                title: "What affects cloud migration cost and timeline",
                lead: "The number of servers tells you little. How they are connected tells you more.",
              }}
            />
            <DataTable
              caption="Factors that lower or raise cloud migration cost and time"
              head={["Factor", "Quicker and cheaper when", "Slower and costlier when"]}
              rows={COSTS.map((r) => ({ key: r.factor, cells: [r.factor, r.less, r.more] }))}
            />
            <h3 className={h3Class}>Costs that are often left out of a quote</h3>
            <Bullets
              items={[
                "Paying for both environments until the old one is closed",
                "Data transfer charges, if you are leaving another provider",
                "New licenses, or changes to existing ones",
                "Your own people’s time for testing and decisions",
                "Support after the switch, and training",
              ]}
              className="mt-5 max-w-3xl text-white/65"
            />
            <p className={`mt-8 ${body}`}>
              The cloud is not always cheaper. A steady workload moved unchanged can cost more than hardware you already
              own. The assessment compares both, and we do not promise a saving before it. Our{" "}
              <A href={COST_GUIDE}>cloud migration cost guide</A> explains how the parts add up.
            </p>
          </Section>

          <Section id="choosing">
            <Header
              id="choosing-heading"
              copy={{
                kicker: "Why ClickMasters",
                title: "How to choose a cloud migration company",
                lead: "Ask every provider these six questions, including us. Our answers are in the last column.",
              }}
            />
            <DataTable
              caption="Questions to ask a cloud migration company, and ClickMasters’ answers"
              head={["Ask", "Why it matters", "Our answer"]}
              rows={CHOOSING.map((r) => ({ key: r.ask, cells: [r.ask, r.why, r.ours] }))}
            />
            <p className={`mt-8 ${body}`}>
              We are software developers as well as migration engineers. When an application saves files in the wrong
              place or relies on a fixed address, we can correct the code instead of building a workaround around it.
            </p>
          </Section>

          <Section id="estimate">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300/80">
                  <span className="font-mono tracking-normal text-white/60">{String(TOC.findIndex((t) => t.id === "estimate") + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-cyan-300/40" />
                  Next step
                </p>
                <h2 id="estimate-heading" className={h2Class}>
                  Start your cloud migration
                </h2>
                <p className={s.lead}>Choose a starting point, or describe the situation and we will suggest one.</p>
                <ul className="mt-8 space-y-3">
                  {SCOPES.map((x) => (
                    <li key={x.name} className="rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4">
                      <h3 className="text-sm font-medium text-white/90">{x.name}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/65">{x.text}</p>
                    </li>
                  ))}
                </ul>
                <h3 className="mt-10 text-lg font-medium tracking-tight">Helpful to include</h3>
                <Bullets items={TO_SEND} className="mt-4 text-sm text-white/65" />
              </div>
              <div className={`${s.cardBase} self-start p-6 md:p-8`}>
                <h3 className="text-xl font-medium tracking-tight">Discuss your project</h3>
                <p className="mb-6 mt-2 text-sm leading-relaxed text-white/65">
                  We aim to reply within {REPLY_TIME_HOURS} hours with questions. Once the scope is clear, you
                  receive a free written quote with what is included, the milestones and an expected timeline.
                </p>
                <ContactForm
                  compact
                  formId="cloud_migration_project"
                  messageLabel="What runs where today, and why move it?"
                  messagePlaceholder="Systems, databases, current hosting and any fixed date..."
                />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  Please do not send passwords, access keys or network diagrams through this form. We use your details
                  to respond to your inquiry; see our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Cloud migration FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related services" items={RELATED_SERVICES} />
              <LinkList title="Guides for planning your project" items={RELATED_GUIDES} />
            </div>
            <Link href={PILLAR_PATH} className={`${s.cardBase} group mt-6 flex items-center justify-between gap-4 p-6`}>
              <span>
                <span className="block text-xs uppercase tracking-[0.3em] text-white/60">Part of our practice</span>
                <span className="mt-2 block text-xl font-medium tracking-tight group-hover:text-cyan-100">
                  AI, Data &amp; Cloud Development overview
                </span>
                <span className="mt-1 block text-sm text-white/60">Compare every AI, data and cloud service in one place.</span>
              </span>
              <Plug aria-hidden="true" className="h-6 w-6 shrink-0 text-cyan-300" />
            </Link>
          </Section>
        </div>
      </div>

      {/* Final CTA */}
      <section aria-labelledby="final-cta-heading" className={`${wrap} pb-28 pt-8`}>
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-[#08090b] px-8 py-16 text-center md:px-16 md:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(14,165,233,0.22),transparent_70%)]" />
          <div className="relative">
            <CloudUpload aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              What has to move, and by when?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Tell us what you run today and what is pushing the decision. We will suggest what to move first, what to
              leave alone and what we would need to know to quote it.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#estimate" className={s.ctaPrimary}>
                {CTA_LABEL}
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

// Data Engineering service page (/ai-data-cloud-development/data-engineering).
// Supporting page of the AI, Data & Cloud pillar; moved from /services/data-engineering
// (301 in next.config.ts). See docs/SEO-DATA-ENGINEERING-2027-01.md.
//
// Keyword ownership:
// - this page:  "data engineering services" (+ data engineering company, data engineering
//               consulting, data pipeline development, ETL/ELT development, data warehouse and
//               lakehouse development, data quality, data observability). Angle: the costly
//               failures are the ones that raise no error, so design for them.
//   Pipelines, warehouses, integration and data management have no pages of their own.
// - /services/data-analytics: business questions. /services/business-intelligence-development and
//   /solutions/bi-dashboards: dashboards and reporting.
// - /services/database-development: application databases. /services/data-migration: one-off moves.
// - Machine learning and generative AI pages: models, RAG applications. This page only feeds them.
//
// Claims policy: no prices, durations, client counts, results, certifications or partnerships.
// Commitments (IP, NDAs) come from content/about.ts; case-study facts are features from
// content/case-studies.ts, never result figures. Worked examples use invented numbers and say so.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  Boxes,
  CheckCircle2,
  ChevronRight,
  Compass,
  Database,
  GitBranch,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { canonicalUrl } from "@/lib/site";
import { REPLY_TIME_HOURS } from "@/lib/company";
import { PILLARS } from "@/lib/pillars";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ContactForm } from "@/app/contact/contact-form";
import { OnThisPage, type TocItem } from "./OnThisPage";
import { DataTable, Ext, Header as SectionHeader, InlineCta, LinkedList, Section, h2Class, wrap } from "./ServicePageParts";
import { A, Bullets, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const DATA_ENGINEERING_PATH = "/ai-data-cloud-development/data-engineering";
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

const MACHINE_LEARNING_PATH = siblingPath("Machine Learning Development");
const GENERATIVE_AI_PATH = siblingPath("Generative AI Development");
const DATA_ANALYTICS_PATH = siblingPath("Data Analytics & Business Intelligence");
const CLOUD_APPS_PATH = siblingPath("Cloud Application Development");
const CLOUD_MIGRATION_PATH = siblingPath("Cloud Infrastructure & Migration");
const DEVOPS_PATH = siblingPath("DevOps Services");
const BI_PATH = "/services/business-intelligence-development/";
const DATABASE_PATH = "/services/database-development/";
const DATA_MIGRATION_PATH = "/services/data-migration/";
const API_PATH = "/web-development/api-development";
const SUPPORT_PATH = "/software-development/software-maintenance-support";

const TITLE = "Data Engineering Services Company | ClickMasters";
const DESCRIPTION =
  "Data engineering services for US businesses: tested pipelines, warehouses and integrations that give reports, apps and AI data you can trust.";
const H1 = "Data Engineering Services for Reliable Pipelines and Warehouses";
const CTA_LABEL = "Discuss Your Data Project";
const LAST_UPDATED = "2027-01-01";

const TOC: TocItem[] = [
  { id: "services", label: "Services" },
  { id: "fit", label: "Which service fits?" },
  { id: "pipelines", label: "Data pipelines" },
  { id: "silent-failures", label: "Silent failures" },
  { id: "ingestion", label: "Data sources" },
  { id: "etl-elt", label: "ETL vs ELT" },
  { id: "storage", label: "Warehouse or lakehouse" },
  { id: "modeling", label: "Data modeling" },
  { id: "streaming", label: "Batch vs streaming" },
  { id: "quality", label: "Quality and observability" },
  { id: "governance", label: "Governance and security" },
  { id: "migration", label: "Modernization" },
  { id: "consumers", label: "Analytics and AI" },
  { id: "industries", label: "Industry examples" },
  { id: "technology", label: "Technology" },
  { id: "process", label: "Process" },
  { id: "cost", label: "Cost and timeline" },
  { id: "choosing", label: "Choosing a company" },
  { id: "estimate", label: "Start a project" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "AI, Data & Cloud Development", path: PILLAR_PATH },
  { name: "Data Engineering", path: DATA_ENGINEERING_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader toc={TOC} {...props} />;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const HERO_POINTS = [
  "Pipelines that can be rerun without creating duplicates",
  "Totals checked against the source system, not assumed",
  "An architecture sized for your data, not for a trend",
];

const SERVICES: { icon: typeof Database; title: string; body: ReactNode; deliverables: string[] }[] = [
  {
    icon: Compass,
    title: "Data engineering consulting and architecture",
    body: "We list your sources, look at real records and ask who needs which figure, and how fresh it must be. The result is a design you can build with us, with your own team or with someone else.",
    deliverables: ["Source inventory with known problems", "Target architecture and the reasons for it", "Work split into stages you can approve one by one"],
  },
  {
    icon: GitBranch,
    title: "Data pipeline development",
    body: "Automated jobs that collect, check, reshape and deliver data, using ETL or ELT. Each one has a schedule or trigger, an owner and an alert.",
    deliverables: ["Version-controlled pipeline code", "Tests, retries and failure alerts", "Instructions for rerunning any past day"],
  },
  {
    icon: Database,
    title: "Data warehouse development",
    body: "One place where sales, finance, operations and customer records agree. We model it around the questions people ask, and keep history so last year’s report does not change.",
    deliverables: ["Documented fact and dimension tables", "Written definitions for shared metrics", "Limits and monitoring for query cost"],
  },
  {
    icon: Boxes,
    title: "Data lake and lakehouse development",
    body: "Low-cost storage for files, events, images and large tables, with enough structure that people can find and trust what is there.",
    deliverables: ["Raw, cleaned and ready-to-use layers", "Open table format where it helps", "Access rules and a data catalog"],
  },
  {
    icon: ShieldCheck,
    title: "Data quality and observability",
    body: "Checks added to pipelines you already have, so that your team hears about missing or wrong data before a customer or director does.",
    deliverables: ["Automated tests on key tables", "Freshness and volume alerts", "Lineage from report back to source"],
  },
  {
    icon: RefreshCw,
    title: "Data platform modernization",
    body: "Moving from scripts, spreadsheets, old ETL tools or an on-premises warehouse to something your team can maintain. Old and new run side by side until the numbers match.",
    deliverables: ["Inventory of old jobs, including unused ones", "Reconciliation report, table by table", "Cutover and rollback plan"],
  },
];

const FIT: { need: string; option: string; link?: string; why: string }[] = [
  { need: "“Our systems each give a different sales figure.”", option: "Data engineering", why: "The records must be joined and defined once, before anyone builds a report" },
  { need: "“Why did margin fall in the third quarter?”", option: "Data analytics", link: DATA_ANALYTICS_PATH, why: "The data exists; the question needs analysis" },
  { need: "“Managers need a live view of their targets.”", option: "Business intelligence", link: BI_PATH, why: "The work is in the reports and dashboards" },
  { need: "“Our application is slow when it loads orders.”", option: "Database development", link: DATABASE_PATH, why: "This is a schema, index or query problem in the live application" },
  { need: "“We are replacing our CRM and must move the records.”", option: "Data migration", link: DATA_MIGRATION_PATH, why: "It is a one-time move, not a pipeline that runs every day" },
  { need: "“Our store should create invoices in the accounting system.”", option: "API development", link: API_PATH, why: "Two applications need to act on each other, one record at a time" },
  { need: "“Which customers are likely to leave?”", option: "Machine learning", link: MACHINE_LEARNING_PATH, why: "The answer is a prediction, built on prepared data" },
];

const FLOW: { step: string; does: string; example: string }[] = [
  { step: "Sources", does: "Applications, databases, files and devices hold the original records.", example: "An online store, a point-of-sale system and an accounting package all record sales." },
  { step: "Ingestion", does: "Jobs copy new and changed records, and note how far they got.", example: "Orders changed since the last run arrive every hour." },
  { step: "Raw storage", does: "Data is kept as it arrived, so it can be processed again later.", example: "Each response is saved with its source and the time it was received." },
  { step: "Validation", does: "Records are checked. Bad ones are set aside, not silently dropped.", example: "Three orders have no store number. They go to a review table and raise an alert." },
  { step: "Transformation and modeling", does: "Records are cleaned, matched and shaped by shared business rules.", example: "Refunds become negative sales, and one customer with two emails becomes one customer." },
  { step: "Delivery", does: "Ready-to-use data reaches reports, applications and models.", example: "The finance dashboard and the stock forecast read the same daily sales table." },
];

const ACROSS = ["Orchestration: order, schedule and retries", "Monitoring: freshness, volume and failures", "Lineage: what came from where", "Access: who may see which data"];

/** Invented example: 1,200 orders on Monday. */
const SILENT: { event: string; result: string; prevention: ReactNode }[] = [
  {
    event: "A job stops after loading 700 of 1,200 orders, then runs again",
    result: "1,900 rows. Sales look more than 50% too high",
    prevention: (
      <>
        Update matching rows or replace the whole day, so a rerun gives the same result. Airflow’s own guide{" "}
        <Ext href="https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html">warns against plain inserts on a rerun</Ext>
      </>
    ),
  },
  {
    event: "30 orders from Monday arrive on Wednesday, after a store lost its connection",
    result: "A job that asks only for records newer than its last one skips them",
    prevention: "Reload the last few days on every run, and match on the order number",
  },
  {
    event: "Someone deletes 15 test orders in the source system",
    result: "The warehouse keeps them, because a deleted row never shows up as “changed”",
    prevention: "Read deletions from the database log, or compare the full list of order numbers regularly",
  },
  {
    event: "An update sends prices in cents instead of dollars",
    result: "Every row loads, the type is still a number, and revenue is 100 times too high",
    prevention: "Test that values stay in a sensible range, and compare daily totals with the source",
  },
  {
    event: "An update moves discounts out of the price and into a new column",
    result: "The job keeps loading the columns it knows. Discounts disappear and revenue looks too high",
    prevention: (
      <>
        Compare the columns with the expected list on every run. Tools may not do this for you: by default, dbt’s incremental models{" "}
        <Ext href="https://docs.getdbt.com/docs/build/incremental-models">leave new columns out</Ext>
      </>
    ),
  },
];

const INGESTION: { method: string; suits: string; watch: ReactNode }[] = [
  { method: "Scheduled API extraction", suits: "CRM, accounting, e-commerce and other SaaS tools", watch: "Rate limits, and API versions that are withdrawn" },
  { method: "Webhooks", suits: "Reacting quickly to an event, such as a paid order", watch: "Calls can be missed or repeated, so a scheduled check should fill gaps" },
  {
    method: "Change data capture",
    suits: "Busy databases where you need every change, including most deletions",
    watch: (
      <>
        It needs care at the source. In PostgreSQL, a stopped reader{" "}
        <Ext href="https://www.postgresql.org/docs/current/logicaldecoding-explanation.html">keeps old log files from being removed</Ext>, which can fill the disk
      </>
    ),
  },
  { method: "Files and spreadsheets", suits: "Supplier lists, budgets and bank exports", watch: "Renamed columns and changed date formats. Validate each file on arrival" },
  { method: "Event streams", suits: "IoT devices, clicks and application events", watch: "Late, repeated and out-of-order messages" },
  { method: "Managed connectors", suits: "Common SaaS sources that many companies use", watch: "Price often follows volume, and unusual fields may not be supported" },
];

const ETL_ELT: { question: string; etl: string; elt: string }[] = [
  { question: "Order of work", etl: "Extract, transform, then load", elt: "Extract, load, then transform" },
  { question: "Where data is reshaped", etl: "In a separate engine, before it reaches the destination", elt: "Inside the warehouse or lakehouse" },
  { question: "Good fit", etl: "Sensitive fields must be removed first, or the destination has little spare power", elt: "A cloud warehouse with computing power that scales, and rules that change often" },
  { question: "When a rule changes", etl: "You may need to extract the data again", elt: "You can usually rebuild from the raw copy" },
  { question: "Main risk", etl: "Raw detail is lost if nobody kept it", elt: "Raw personal data sits in the warehouse, and computing cost grows unnoticed" },
];

const STORAGE: { option: string; suits: string; enough: string; watch: string }[] = [
  { option: "Reporting database", suits: "A few sources and a modest number of users", enough: "A separate PostgreSQL database refreshed each night answers your questions in seconds", watch: "Heavy analysis slows down as tables and users grow" },
  { option: "Data warehouse", suits: "Business tables, many reports and shared metrics", enough: "Most of your data is rows and columns, and most users write SQL or open dashboards", watch: "Cost of careless queries; less natural for images, audio and raw files" },
  { option: "Data lake", suits: "Large volumes of files, logs, images and sensor data", enough: "Specialists process the files and few business users need direct access", watch: "Without owners and a catalog, nobody knows what is in it" },
  { option: "Data lakehouse", suits: "Reports and machine learning on the same large data", enough: "You would otherwise copy the same data between a lake and a warehouse", watch: "More parts to run and more skills to hire for" },
];

const TIMING: { mode: string; fresh: string; suits: string; cost: string }[] = [
  { mode: "Scheduled batch", fresh: "Hours to a day old", suits: "Finance, inventory planning, management reports", cost: "Lowest. Easy to rerun and to test" },
  { mode: "Frequent small batches", fresh: "Minutes old", suits: "Order status, support queues, campaign tracking", cost: "Moderate. Watch the minimum charge for each run" },
  { mode: "Streaming", fresh: "Seconds old or less", suits: "Payment fraud, machine alarms, live vehicle positions", cost: "Highest. Always running, harder to test, and needs someone on call" },
];

const QUALITY: { dimension: string; question: string; check: string }[] = [
  { dimension: "Completeness", question: "Is anything missing?", check: "Every store sent sales for yesterday" },
  { dimension: "Accuracy", question: "Does it match reality?", check: "Monthly revenue equals the accounting system, within an agreed limit" },
  { dimension: "Consistency", question: "Do systems agree?", check: "Every order belongs to a customer that exists" },
  { dimension: "Validity", question: "Is it in an allowed form?", check: "Status is one of five known values; prices are in range" },
  { dimension: "Uniqueness", question: "Is it recorded once?", check: "No order number appears twice" },
  { dimension: "Freshness", question: "Is it recent enough?", check: "The newest order is less than two hours old" },
];

const OBSERVE: { question: string; infra: string; data: string }[] = [
  { question: "What it watches", infra: "Servers, memory, job status and run time", data: "Row counts, freshness, structure and values" },
  { question: "Typical alert", infra: "“The orders job failed at 2:14 a.m.”", data: "“The orders job succeeded, but loaded 60% fewer rows than a normal Tuesday”" },
  { question: "What it misses", infra: "A job that finishes on time with wrong data", data: "Why a server ran out of memory" },
];

const GOVERNANCE: { title: string; text: string }[] = [
  { title: "Ownership", text: "Each important table has a named person who decides what it means and who may use it. Software cannot settle that." },
  { title: "Classification", text: "We mark personal, financial and confidential fields at the start, because the label decides storage, masking and access." },
  { title: "Role-based access", text: "People and services get only the tables, rows or columns they need. Pipelines use their own accounts, not someone’s login." },
  { title: "Encryption and secrets", text: "Data is encrypted in transit and at rest. Passwords and keys stay in a secrets manager, never in pipeline code." },
  { title: "Retention and deletion", text: "A deletion request must also reach raw copies, backups and extracts. We plan that route before the first load." },
  { title: "Catalog and audit trail", text: "Descriptions, owners and lineage sit together, and access to sensitive tables is logged." },
];

const MIGRATION: { title: string; text: string }[] = [
  { title: "Assess", text: "List every job, table and report, and check which are still used. Anything nobody opens can be retired instead of moved." },
  { title: "Profile and map", text: "Look at real values, not only column names. Old systems hold codes and workarounds that no document mentions." },
  { title: "Move in slices", text: "Migrate one subject at a time, such as sales, with its reports. Each slice delivers something people can use." },
  { title: "Run in parallel", text: "Keep both systems running and compare counts, totals and samples. Explain each difference; sometimes the old figure was wrong." },
  { title: "Cut over", text: "Switch users once the business owner signs off. Keep the old system readable, with a tested way back, until an agreed date." },
];

const INDUSTRIES: { industry: string; link: string; sources: string; result: string }[] = [
  { industry: "Retail and e-commerce", link: "/industries/retail/", sources: "Store, marketplace, warehouse and advertising data", result: "Margin per product after returns, fees and ad spend" },
  { industry: "Manufacturing", link: "/industries/manufacturing/", sources: "Machine readings, work orders and quality checks", result: "Scrap traced back to a machine, shift or material batch" },
  { industry: "Logistics and supply chain", link: "/industries/logistics/", sources: "Vehicle positions, carrier files and warehouse scans", result: "One delivery record from three carriers that use different status codes" },
  { industry: "Financial services", link: "/industries/finance/", sources: "Transactions, bank files and ledgers", result: "Daily reconciliation, with unmatched items listed for review" },
  { industry: "Healthcare administration", link: "/industries/healthcare/", sources: "Scheduling, billing and claims systems", result: "Denied claims grouped by payer and reason, with restricted access to patient fields" },
  { industry: "SaaS and technology", link: "/software-development/saas-development", sources: "Product events, subscriptions and support tickets", result: "Usage and revenue per account, with one definition of “active”" },
  { industry: "Professional services", link: "/industries/professional-services/", sources: "Timesheets, projects and invoices", result: "Profit per project while it is still running" },
];

const TECHNOLOGY: { role: string; items: LinkItem[]; also: string; when: string }[] = [
  { role: "Languages", items: [{ label: "Python", href: "/technologies/python/" }], also: "SQL, and Scala or Java for some Spark work", when: "SQL wherever the database can do the job; Python for connections and special logic" },
  { role: "Orchestration", items: [], also: "Apache Airflow, Dagster, Prefect or a cloud scheduler", when: "A simple scheduler for a few jobs. A full orchestrator when jobs depend on each other and past days must be rerun" },
  { role: "Transformation", items: [], also: "dbt, plain SQL", when: "dbt when several people share many models and want tests and documentation beside the code" },
  { role: "Large-scale processing", items: [], also: "Apache Spark", when: "Only when the data no longer fits comfortably in a warehouse query or one large server" },
  { role: "Streaming", items: [{ label: "Redis", href: "/technologies/redis/" }], also: "Apache Kafka, Amazon Kinesis, Google Pub/Sub", when: "A managed queue first. Kafka when many systems read the same events or need to replay them" },
  { role: "Warehouses", items: [{ label: "PostgreSQL", href: "/technologies/postgresql/" }], also: "Snowflake, BigQuery, Amazon Redshift, Microsoft Fabric", when: "Usually the cloud you already use, then the billing model that suits how you query" },
  { role: "Lakes and lakehouses", items: [], also: "Databricks, Delta Lake, Apache Iceberg, object storage", when: "Iceberg or Delta Lake when several engines must share the same tables safely" },
  { role: "Cloud and infrastructure", items: [{ label: "AWS", href: "/technologies/aws/" }, { label: "Azure", href: "/technologies/azure/" }, { label: "Google Cloud", href: "/technologies/google-cloud/" }, { label: "Terraform", href: "/technologies/terraform/" }, { label: "Docker", href: "/technologies/docker/" }], also: "", when: "Close to your main sources, because moving data between clouds costs time and money" },
  { role: "Quality, lineage and catalog", items: [], also: "dbt tests, Great Expectations, OpenLineage, DataHub", when: "Start with tests in the pipeline. Add a catalog when people can no longer find or explain tables" },
];

const PLATFORM: { option: string; choose: string; avoid: string; depend: string }[] = [
  { option: "Managed cloud services", choose: "You have a small team and want little to maintain", avoid: "Volume is high and steady, and usage pricing adds up", depend: "Medium to high: features and formats vary by provider" },
  { option: "Ready-made ETL/ELT platform", choose: "Your sources are common SaaS tools", avoid: "Key sources are unusual, or transformations are complex", depend: "High for the connectors; lower if the logic is plain SQL" },
  { option: "Open-source frameworks", choose: "You have engineers to run and upgrade them", avoid: "Nobody will own updates and security fixes", depend: "Low, but the work is yours" },
  { option: "Custom pipelines", choose: "A source or rule is specific to your business", avoid: "A connector already does the same job", depend: "Low if the code is documented and yours" },
  { option: "A mix", choose: "Most companies: buy the common parts, build the unusual ones", avoid: "You end up with four tools doing one job", depend: "Depends on where the business rules live. Keep those in code you own" },
];

const PHASES: { title: string; text: string; output: string }[] = [
  { title: "Business and data discovery", text: "We start with the decisions and systems waiting for data, then work back to the sources.", output: "Priority list of questions, users and freshness needs" },
  { title: "Source assessment and profiling", text: "We read samples of real data and check access, limits, gaps, duplicates and personal fields.", output: "Findings for each source, with open risks" },
  { title: "Architecture and technology", text: "We compare two or three workable designs on cost, effort and the skills your team has.", output: "Chosen design, written reasons and a running-cost estimate" },
  { title: "Security and access design", text: "We agree on roles, masking, retention and environments before any production data moves.", output: "Access matrix and data handling rules" },
  { title: "Pipeline development", text: "We build one source all the way to one useful result, then add the next.", output: "First working pipeline in a test environment" },
  { title: "Transformation and modeling", text: "We write shared definitions with the people who own them and turn them into tested code.", output: "Documented tables and metric definitions" },
  { title: "Quality validation", text: "We compare results with the source and with reports you trust, and explain every difference.", output: "Reconciliation report signed off by the data owner" },
  { title: "Deployment", text: "Releases run through version control and automated checks. New and old reports overlap where needed.", output: "Live pipelines and an operating guide" },
  { title: "Monitoring, optimization and maintenance", text: "We watch freshness, failures and cost, then tune what is slow or expensive. Your team can take over at any point.", output: "Alerts, cost view and a handover session" },
];

const COSTS: { factor: string; less: string; more: string }[] = [
  { factor: "Sources", less: "A few systems with good APIs", more: "Many systems, old databases, or files sent by email" },
  { factor: "Data condition", less: "Shared customer and product numbers", more: "No common key, so records must be matched by name or address" },
  { factor: "Freshness", less: "Daily updates", more: "Updates within seconds, day and night" },
  { factor: "History", less: "Start from today", more: "Ten years of records in formats that changed along the way" },
  { factor: "Volume", less: "Fits in one database", more: "Needs distributed processing and careful layout" },
  { factor: "Definitions", less: "Departments already agree", more: "Three meanings of “active customer” to settle first" },
  { factor: "Controls", less: "Internal, low-risk data", more: "Regulated data, audit needs and separate regions" },
];

const RUN_COSTS = [
  "Warehouse computing and storage",
  "Connector, orchestration and monitoring licenses",
  "Data transfer between clouds or regions",
  "Changes when a source system is updated",
  "Someone to respond to alerts",
];

const CHOOSING: { ask: string; why: string; ours: ReactNode }[] = [
  { ask: "What happens if a job runs twice?", why: "It will, and duplicates are hard to spot later", ours: "The result must be the same. We test reruns before release" },
  { ask: "How will we know the numbers are right?", why: "A job that finished is not a job that was correct", ours: "Counts and totals are compared with the source, and the data owner signs off" },
  { ask: "Do we need this much platform?", why: "Large platforms bring large bills", ours: "Often not. If a nightly PostgreSQL copy is enough, we recommend that" },
  { ask: "What will it cost to run each month?", why: "The build price is only the first part", ours: "We estimate running cost for each design option and set limits and alerts" },
  { ask: "Who can maintain it after you leave?", why: "Pipelines change whenever their sources do", ours: "We choose tools your team can support, and include documentation and handover" },
  { ask: "What do we own?", why: "You may want to change supplier", ours: <>The pipeline code, models and documentation. IP is assigned on payment, including work by subcontractors; open-source parts keep their own licenses. See our <A href="/about/security">security and contract commitments</A></> },
];

const RELATED_PROJECTS: { sector: string; title: string; text: string; link: LinkItem }[] = [
  {
    sector: "E-commerce",
    title: "One inventory record across sales channels",
    text: "An online brand sold through its own store, a marketplace and retail partners. The platform brings Shopify, Amazon and warehouse stock into a single record, and matches bank entries with platform payments automatically.",
    link: { label: "Read the e-commerce platform case study", href: "/case-studies/ecommerce-ops-platform/" },
  },
  {
    sector: "Logistics",
    title: "Live vehicle data for dispatch and reporting",
    text: "A fleet platform collects data from telematics and electronic logging devices through their APIs. The same data supports the live dispatch view and the reports on fuel, drivers and cost per load.",
    link: { label: "Read the fleet management case study", href: "/case-studies/logistics-fleet-management-platform/" },
  },
];

/** No prices or durations. */
const SCOPES: { name: string; text: string }[] = [
  { name: "Data assessment", text: "Your sources, problems and options reviewed, with a recommended design" },
  { name: "First pipeline", text: "One source group taken from raw data to a result people use" },
  { name: "Full data platform", text: "Pipelines, warehouse or lakehouse, quality checks, monitoring and handover" },
  { name: "Pipeline rescue", text: "Existing jobs reviewed, repaired, tested and documented" },
];

const TO_SEND = [
  "The report, product or decision that needs better data",
  "The systems involved, and roughly how much data they hold",
  "How fresh the data needs to be",
  "What you use today, including spreadsheets",
];

const FAQS = [
  {
    question: "What does a data engineering company do?",
    answer:
      "It builds and runs the systems that move data from where it is created to where it is used. That covers connections to source systems, pipelines, warehouses or lakehouses, quality checks, access control and monitoring. You can hire one for a whole platform, a single pipeline, or to repair what you have.",
  },
  {
    question: "What is the difference between data engineering, data analytics and data science?",
    answer:
      `Data engineering makes data available and dependable. [Data analytics](${DATA_ANALYTICS_PATH}) uses it to explain what happened and why. Data science builds models that estimate what may happen next. On small teams one person may do all three, but the engineering has to come first.`,
  },
  {
    question: "Is data engineering the same as data integration?",
    answer:
      "No. Data integration connects systems so that records can pass between them. Data engineering includes that step, then adds storage, shared definitions, quality checks and history. If two applications only need to exchange orders or contacts, integration alone may be enough.",
  },
  {
    question: "Do we need a data warehouse, or is our database enough?",
    answer:
      "Your application database is enough if the reports are simple, cover one system and do not slow it down. Consider a separate reporting database or a warehouse when you join several systems, need history that the application overwrites, or see reports affecting live users.",
  },
  {
    question: "What is the difference between a data lake, a data warehouse and a lakehouse?",
    answer:
      "A warehouse stores structured tables that are ready for reporting. A lake stores any kind of file cheaply and leaves the structure until later. A lakehouse adds table features, such as reliable updates and version history, to files in a lake, so reports and machine learning can share them.",
  },
  {
    question: "Should we choose Snowflake, BigQuery, Databricks or Microsoft Fabric?",
    answer:
      "Start with the cloud and the skills you already have. BigQuery belongs to Google Cloud and Fabric to Microsoft, while Snowflake and Databricks run on AWS, Azure and Google Cloud. Databricks often suits teams that write code for large data or machine learning; the others are comfortable for teams that mostly use SQL. Then test two of them with your own queries, because each one bills differently.",
  },
  {
    question: "When does a business need real-time data pipelines?",
    answer:
      "When someone or something will act within seconds or minutes: blocking a payment, stopping a machine, rerouting a driver. If the figures are reviewed each morning, a nightly or hourly load gives the same decision at lower cost.",
  },
  {
    question: "What is data orchestration?",
    answer:
      "It is the control layer that runs pipeline steps in the right order, waits for what each step needs, retries failures and records what happened. Without it, teams rely on fixed start times and hope the earlier job has finished.",
  },
  {
    question: "Can you connect our ERP, CRM and accounting software?",
    answer:
      `Usually, through an [API](${API_PATH}), a database connection or a scheduled export. The harder part is often matching the records, because the same customer may have a different name and number in each system. We check this with sample data before quoting the full work.`,
  },
  {
    question: "Can we keep the tools and dashboards we already use?",
    answer:
      "In most cases, yes. A new warehouse can feed the reporting tool you have, and pipelines that work can stay. We replace a part when it is unsupported, cannot be tested or costs more to keep than to change.",
  },
  {
    question: "Does AI need data engineering?",
    answer:
      `It needs dependable input. A model trained on duplicated or outdated records learns those faults, and an assistant that searches old documents gives old answers. You do not always need a full platform first, though. One clean, well-understood data set can be enough to begin a [machine learning](${MACHINE_LEARNING_PATH}) or [generative AI](${GENERATIVE_AI_PATH}) project.`,
  },
  {
    question: "How much do data engineering services cost?",
    answer:
      "The number and condition of your sources usually matter more than the amount of data. Freshness, history and security needs come next. We do not publish prices, because similar requests can differ widely once the data is opened. [Contact us](/contact) for a free written quote, or start with the assessment alone.",
  },
  {
    question: "How long does a data engineering project take?",
    answer:
      "It depends on the factors in the cost section, and very often on how quickly access is approved and definitions are agreed. We work in slices, so the first useful result does not have to wait for the whole platform. Your written quote includes milestones and an expected timeline.",
  },
  {
    question: "Who looks after the pipelines after launch?",
    answer:
      `Your team, ours or both. Source systems change, so someone must own the alerts and small repairs. We hand over documentation in every case, and ongoing care can be part of [software maintenance and support](${SUPPORT_PATH}).`,
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Data analytics services", href: DATA_ANALYTICS_PATH },
  { label: "Business intelligence development", href: BI_PATH },
  { label: "Database development", href: DATABASE_PATH },
  { label: "Data migration", href: DATA_MIGRATION_PATH },
  { label: "Machine learning development", href: MACHINE_LEARNING_PATH },
  { label: "Generative AI development", href: GENERATIVE_AI_PATH },
  { label: "Cloud application development", href: CLOUD_APPS_PATH },
  { label: "DevOps services", href: DEVOPS_PATH },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Database design for business applications", href: "/blogs/database-design-for-business-applications/" },
  { label: "How enterprise software integration works", href: "/blogs/enterprise-software-integration/" },
  { label: "Planning a data migration", href: "/resources/digital-transformation/data-migration-planning/" },
  { label: "Integration platform or custom code?", href: "/resources/digital-transformation/integration-middleware-ipaas-vs-custom/" },
  { label: "Controlling cloud costs", href: "/resources/cloud-devops/cloud-cost-optimization/" },
  { label: "Designing dashboards people read", href: "/resources/ui-ux-design/dashboard-design-data-users-read/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const dataEngineeringMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(DATA_ENGINEERING_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(DATA_ENGINEERING_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
  },
  // No `images` here: app/…/data-engineering/opengraph-image.tsx supplies the share image,
  // and an explicit `images` value would override that file.
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

function JsonLd() {
  const url = canonicalUrl(DATA_ENGINEERING_PATH);
  // No FAQPage (Google no longer shows FAQ rich results for it) and no rating markup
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
        name: "Data Engineering Services",
        serviceType: "Data engineering",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "AI, Data & Cloud Development Services", url: canonicalUrl(PILLAR_PATH) },
          { "@type": "Service", name: "Data Analytics", url: canonicalUrl(DATA_ANALYTICS_PATH) },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Data engineering services",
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

/** Pipeline architecture as plain HTML, so the text is readable, crawlable and responsive. */
function FlowDiagram() {
  return (
    <figure className="mt-12 rounded-2xl border border-white/10 bg-[#0a0b0d] p-5 md:p-7">
      <div aria-hidden="true" className="mb-4 hidden gap-5 px-5 text-xs text-white/60 lg:grid lg:grid-cols-[12rem_1fr_1fr]">
        <span>Stage</span>
        <span>What happens</span>
        <span>Example: daily sales</span>
      </div>
      <ol>
        {FLOW.map((f, i) => (
          <li key={f.step} className="relative pb-3 last:pb-0">
            <div className="grid gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 lg:grid-cols-[12rem_1fr_1fr] lg:gap-5">
              <h3 className="flex items-baseline gap-3 font-medium text-white/90">
                <span aria-hidden="true" className="font-mono text-xs text-cyan-200">{i + 1}</span>
                {f.step}
              </h3>
              <p className="text-sm leading-relaxed text-white/65">{f.does}</p>
              <p className="border-l border-cyan-300/30 pl-4 text-sm leading-relaxed text-white/75">
                <span className="text-white/60 lg:sr-only">Example: </span>
                {f.example}
              </p>
            </div>
            {i < FLOW.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-8 h-3 w-px bg-cyan-300/50" />}
          </li>
        ))}
      </ol>
      <div className="mt-5 rounded-xl border border-cyan-300/25 bg-cyan-300/[0.04] px-5 py-4">
        <p className="text-sm font-medium text-white/90">Running across every stage</p>
        <ul className="mt-3 grid gap-2 text-sm text-white/65 sm:grid-cols-2">
          {ACROSS.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-5 text-sm text-white/60">
        Data pipeline architecture, from source systems to reports and models. The example is invented.
      </figcaption>
    </figure>
  );
}

export function DataEngineeringPage() {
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
              <p className={s.eyebrow}>Data engineering company for US businesses</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.2rem]">
                {H1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                ClickMasters brings together data from your applications, databases, files and devices. We clean
                it, check it and deliver it to the reports, software and AI tools that depend on it, so that
                every team works from the same numbers.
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
                <a href="#pipelines" className={s.ctaSecondary}>
                  See How a Pipeline Works
                </a>
              </div>
              <p className="mt-6 text-xs text-white/60">
                Last updated <time dateTime={LAST_UPDATED}>January 1, 2027</time>
              </p>
            </div>

            <HeroFormCard
              formId="data_engineering_hero"
              title="Which data is holding you back?"
              messageLabel="What should your data help you do?"
              messagePlaceholder="The systems involved, and what goes wrong today..."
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
                title: "Our data engineering services",
                lead: (
                  <>
                    Data engineering is the work of collecting data from the systems that create it and turning
                    it into something people and software can rely on. It is the foundation of our{" "}
                    <A href={PILLAR_PATH}>AI, data and cloud practice</A>.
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

          <Section id="fit">
            <Header
              id="fit-heading"
              copy={{
                kicker: "Right service",
                title: "Do you need data engineering or something else?",
                lead: "Data problems sound alike but need different work. Find the sentence closest to yours.",
              }}
            />
            <DataTable
              caption="Common data problems and the service that fits each one"
              head={["What you might say", "What fits", "Why"]}
              rows={FIT.map((r) => ({ key: r.option, cells: [r.need, r.link ? <A key="link" href={r.link}>{r.option}</A> : r.option, r.why] }))}
            />
          </Section>

          <Section id="pipelines">
            <Header
              id="pipelines-heading"
              copy={{
                kicker: "Pipelines",
                title: "How data pipeline development works",
                lead: "A pipeline is an automated route from source to use. Six stages do the work, and four concerns run through all of them.",
              }}
            />
            <FlowDiagram />
            <p className={`mt-8 ${body}`}>
              Keeping the raw copy is what makes the rest forgiving. When a rule turns out to be wrong, we correct
              it and process the same data again. Without that copy, you have to ask the source for it a second
              time, and the source may have changed.
            </p>
          </Section>

          <Section id="silent-failures">
            <Header
              id="silent-failures-heading"
              copy={{
                kicker: "Reliability",
                title: "The pipeline failures nobody gets an error for",
                lead: "A crash is easy to deal with, because someone notices. These five problems end with a green check mark and a wrong report. The numbers are invented: 1,200 orders placed on Monday.",
              }}
            />
            <DataTable
              caption="Five data pipeline failures that raise no error, what each does to the data and how to prevent it"
              head={["What happens", "What the report shows", "How we prevent it"]}
              rows={SILENT.map((r) => ({ key: r.event, cells: [r.event, r.result, r.prevention] }))}
            />
            <p className={`mt-8 ${body}`}>
              The first row has a name: a job that gives the same result however often it runs is{" "}
              <strong className="font-medium text-white/85">idempotent</strong>. It matters most during a backfill,
              when months of past data are processed again after a fix. If each day can be replaced safely, a
              backfill is routine. If not, it is a risk.
            </p>
            <InlineCta
              label="Have Your Pipelines Checked"
              text="Do two reports disagree, or does a total change for no clear reason? Tell us which figure you doubt and where it comes from."
            />
          </Section>

          <Section id="ingestion">
            <Header
              id="ingestion-heading"
              copy={{
                kicker: "Ingestion and integration",
                title: "Data integration: getting data out of your systems",
                lead: "Each source allows some methods and not others. We choose by how fast the data changes, how much there is and what the source can tolerate.",
              }}
            />
            <DataTable
              caption="Data ingestion methods, the sources they suit and what to watch for"
              head={["Method", "Suits", "Watch for"]}
              rows={INGESTION.map((r) => ({ key: r.method, cells: [r.method, r.suits, r.watch] }))}
            />
            <p className={`mt-8 ${body}`}>
              Change data capture reads a database’s own log instead of querying its tables. Tools such as{" "}
              <Ext href="https://debezium.io/documentation/faq/">Debezium</Ext> then pass on inserts, updates and
              deletes, with the changes to any one record kept in order. After a crash the same change may be sent twice, so the receiving side still has to
              cope with repeats. If a system has no usable interface, we can build one through{" "}
              <A href={API_PATH}>API development</A>.
            </p>
          </Section>

          <Section id="etl-elt">
            <Header
              id="etl-elt-heading"
              copy={{
                kicker: "ETL and ELT",
                title: "ETL vs ELT: where should data be transformed?",
                lead: "Both extract data from a source and load it somewhere else. The difference is whether you reshape it before or after loading.",
              }}
            />
            <DataTable
              caption="ETL and ELT compared"
              head={["Question", "ETL", "ELT"]}
              rows={ETL_ELT.map((r) => ({ key: r.question, cells: [r.question, r.etl, r.elt] }))}
            />
            <p className={`mt-8 ${body}`}>
              ELT became common because cloud warehouses can add computing power when needed. Microsoft’s
              architecture guide adds a fair warning: it{" "}
              <Ext href="https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl">
                only works well when the target system is powerful enough
              </Ext>
              . Many real pipelines use both. They mask or drop sensitive fields on the way in, then do the rest
              inside the warehouse.
            </p>
          </Section>

          <Section id="storage">
            <Header
              id="storage-heading"
              copy={{
                kicker: "Storage",
                title: "Data warehouse, data lake or lakehouse?",
                lead: "Start with the smallest option that answers your questions. Moving up later is easier than paying for a platform you do not fill.",
              }}
            />
            <DataTable
              caption="Reporting database, data warehouse, data lake and data lakehouse compared"
              head={["Option", "Suits", "It is enough when", "Watch for"]}
              rows={STORAGE.map((r) => ({ key: r.option, cells: [r.option, r.suits, r.enough, r.watch] }))}
            />
            <h3 className={h3Class}>What makes a lakehouse different from a folder of files</h3>
            <p className={`mt-3 ${body}`}>
              An open table format. <Ext href="https://docs.delta.io/latest/delta-intro.html">Delta Lake</Ext> and{" "}
              <Ext href="https://iceberg.apache.org/">Apache Iceberg</Ext> add a record of which files make up a
              table at each moment. Readers never see a half-finished update, columns can change without rewriting
              the data, and you can query the table as it was last week, as long as the old versions are kept.
              Storage and computing are separate, so different engines can work on the same tables.
            </p>
            <p className={`mt-4 ${body}`}>
              Inside a lakehouse, tables are often sorted into three layers called bronze, silver and gold: raw,
              checked and ready to use. This is the{" "}
              <Ext href="https://learn.microsoft.com/en-us/azure/databricks/lakehouse/medallion">medallion architecture</Ext>.
              It is a helpful convention, not a rule. A small project may need only two layers.
            </p>
            <h3 className={h3Class}>Why two warehouses with the same data can have very different bills</h3>
            <p className={`mt-3 ${body}`}>
              Billing rules shape good design. Snowflake charges per second, but with{" "}
              <Ext href="https://docs.snowflake.com/en/user-guide/warehouses-overview">a 60-second minimum each time a warehouse starts</Ext>.
              Suppose a 10-second job runs every five minutes, and the warehouse stops in between. That is 48
              minutes of work a day, billed as at least 4.8 hours. Running it every hour, or together with other
              jobs, may cost far less.
            </p>
            <p className={`mt-4 ${body}`}>
              BigQuery’s on-demand pricing follows the amount of data a query reads. Adding a limit of ten rows{" "}
              <Ext href="https://docs.cloud.google.com/bigquery/docs/best-practices-costs">does not reduce that on a table without clustering</Ext>,
              whereas{" "}
              <Ext href="https://docs.cloud.google.com/bigquery/docs/partitioned-tables">dividing a table by date</Ext>{" "}
              lets a query skip the days it does not need. We plan for these rules from the start, because they are
              harder to fix once a hundred reports depend on the tables.
            </p>
          </Section>

          <Section id="modeling">
            <Header
              id="modeling-heading"
              copy={{
                kicker: "Transformation and modeling",
                title: "Data modeling: one meaning for each number",
                lead: "Transformation fixes formats, removes duplicates and applies business rules. Modeling then arranges the result so that a correct answer is also the easy one.",
              }}
            />
            <div className="mt-12 space-y-10">
              <article className="max-w-3xl">
                <h3 className="text-xl font-medium tracking-tight">Facts and dimensions</h3>
                <p className="mt-3 leading-relaxed text-white/65">
                  In a dimensional model, fact tables hold events you can count or add up, such as order lines.
                  Dimension tables describe them: customer, product, store, date. The first decision is what one row
                  means. If some rows are orders and others are order lines, every total that uses the table will be
                  wrong.
                </p>
              </article>
              <article className="max-w-3xl">
                <h3 className="text-xl font-medium tracking-tight">Keeping history</h3>
                <p className="mt-3 leading-relaxed text-white/65">
                  A customer moves from Texas to Ohio in March. If the warehouse overwrites the address, last
                  year’s Texas sales move to Ohio as well, and an old report no longer matches itself. Where it
                  matters, we{" "}
                  <Ext href="https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-2/">add a new row with dates</Ext>{" "}
                  instead, so each sale keeps the address that was true at the time. Where it does not, overwriting
                  is simpler and we leave it at that.
                </p>
              </article>
              <article className="max-w-3xl">
                <h3 className="text-xl font-medium tracking-tight">Reusable logic with dbt</h3>
                <p className="mt-3 leading-relaxed text-white/65">
                  If “net sales” is calculated separately in six reports, it will soon have six values. Tools such
                  as dbt keep each calculation in one version-controlled SQL file that others build on. For large
                  tables,{" "}
                  <Ext href="https://docs.getdbt.com/docs/build/incremental-models">incremental models</Ext> process
                  only new or changed rows. That saves time, but needs the protections for late and deleted records described
                  above.
                </p>
              </article>
            </div>
            <p className={`mt-10 ${body}`}>
              The database behind a live application follows different rules, because it must handle many small
              changes quickly. That design belongs to <A href={DATABASE_PATH}>database development</A>.
            </p>
          </Section>

          <Section id="streaming">
            <Header
              id="streaming-heading"
              copy={{
                kicker: "Timing",
                title: "Batch or real-time data pipelines?",
                lead: "Ask what someone would do differently with data that is one minute old instead of one hour old. If the answer is “nothing”, batch is the better choice.",
              }}
            />
            <DataTable
              caption="Batch, small-batch and streaming data processing compared"
              head={["Mode", "How fresh", "Suits", "Cost and effort"]}
              rows={TIMING.map((r) => ({ key: r.mode, cells: [r.mode, r.fresh, r.suits, r.cost] }))}
            />
            <h3 className={h3Class}>What streaming adds</h3>
            <p className={`mt-3 ${body}`}>
              In a streaming design, applications and devices publish events to a message broker such as Apache
              Kafka. Processors read them, combine or filter them, and pass the results on. Two properties need
              planning from the first day:
            </p>
            <Bullets
              className="mt-6 max-w-3xl text-white/65"
              items={[
                <span key="order">
                  <strong className="font-medium text-white/85">Order.</strong> Kafka keeps order within one partition, not
                  across a whole topic. Events that must stay in sequence, such as those of one bank account, need the
                  same key.
                </span>,
                <span key="delivery">
                  <strong className="font-medium text-white/85">Delivery.</strong> “Exactly once” has limits. Inside Kafka it can
                  be configured, but when results go to another system,{" "}
                  <Ext href="https://kafka.apache.org/44/design/design/">that system has to take part too</Ext>. Otherwise,
                  expect some repeats and make them harmless.
                </span>,
              ]}
            />
            <p className={`mt-8 ${body}`}>
              Events also arrive late. A phone may send a morning’s activity when it reconnects in the evening, so we
              agree how long a result stays open for corrections. For sensors and gateways, see{" "}
              <A href="/mobile-app-development/iot-development">IoT development</A>.
            </p>
          </Section>

          <Section id="quality">
            <Header
              id="quality-heading"
              copy={{
                kicker: "Quality and observability",
                title: "Data quality engineering and observability",
                lead: "People stop using a dashboard after it has been wrong twice. Quality checks exist to find the problem first.",
              }}
            />
            <DataTable
              caption="Six dimensions of data quality with an example check for each"
              head={["Dimension", "Question", "Example of an automated check"]}
              rows={QUALITY.map((r) => ({ key: r.dimension, cells: [r.dimension, r.question, r.check] }))}
            />
            <p className={`mt-8 ${body}`}>
              Some of these come ready-made. dbt, for example, includes{" "}
              <Ext href="https://docs.getdbt.com/docs/build/data-tests">four tests</Ext> for uniqueness, missing
              values, allowed values and relationships between tables. Accuracy is harder, because software cannot
              know the true figure. It needs a comparison with a trusted source.
            </p>
            <p className={`mt-4 ${body}`}>
              We also agree what a failed check should do. A duplicate invoice may stop the load. A missing phone
              number only needs a note. If every check raises an alarm, people soon ignore them all.
            </p>
            <h3 className={h3Class}>Schema changes and data contracts</h3>
            <p className={`mt-3 ${body}`}>
              Source systems change without asking the people who use their data. A data contract is a written
              agreement about what a source will send: the fields, their types and units, how fresh they are and who
              gives notice before a change. We check incoming data against it, so a surprise stops at the door. dbt
              can apply the same idea to the tables it builds:{" "}
              <Ext href="https://docs.getdbt.com/docs/mesh/govern/model-contracts">if the columns or types do not match, the table is not built</Ext>.
              For outside suppliers who will not sign up to a contract, the check alone still gives you a warning.
            </p>
            <h3 className={h3Class}>Infrastructure monitoring and data observability</h3>
            <DataTable
              caption="Infrastructure monitoring and data observability compared"
              head={["Question", "Infrastructure monitoring", "Data observability"]}
              rows={OBSERVE.map((r) => ({ key: r.question, cells: [r.question, r.infra, r.data] }))}
            />
            <h3 className={h3Class}>Data lineage</h3>
            <p className={`mt-3 ${body}`}>
              Lineage records which tables and jobs each result came from. It answers two questions: “this figure
              looks wrong, where did it start?” and “if we change this column, what breaks?” It can be collected
              while jobs run, and{" "}
              <Ext href="https://openlineage.io/docs/">OpenLineage</Ext> is an open standard for doing so across
              tools such as Airflow, Spark and dbt.
            </p>
          </Section>

          <Section id="governance">
            <Header
              id="governance-heading"
              copy={{
                kicker: "Governance and security",
                title: "Data governance built into the platform",
                lead: "Bringing data together makes it more useful and more sensitive. Policies only help when the platform enforces them.",
              }}
            />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {GOVERNANCE.map((x) => (
                <div key={x.title} className={`${s.cardBase} p-6`}>
                  <h3 className="font-medium text-white/90">{x.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{x.text}</p>
                </div>
              ))}
            </div>
            <p className={`mt-8 ${body}`}>
              The{" "}
              <Ext href="https://www.nist.gov/privacy-framework">NIST Privacy Framework</Ext> is a voluntary way to
              structure the privacy side. We can build the controls your policies call for, but software alone does
              not make a company compliant. Your legal or compliance team should confirm which rules apply.
            </p>
          </Section>

          <Section id="migration">
            <Header
              id="migration-heading"
              copy={{
                kicker: "Modernization",
                title: "Data warehouse migration and modernization",
                lead: "Old databases, on-premises warehouses and aging ETL tools usually hold years of business rules that nobody wrote down. Finding those rules is most of the job.",
              }}
            />
            <ol className="mt-12 space-y-4">
              {MIGRATION.map((m, i) => (
                <li key={m.title} className={`${s.cardBase} grid gap-2 p-6 md:grid-cols-[12rem_1fr] md:gap-8`}>
                  <h3 className="flex items-baseline gap-3 font-medium text-white/90">
                    <span aria-hidden="true" className="font-mono text-xs text-cyan-200">{i + 1}</span>
                    {m.title}
                  </h3>
                  <p className="leading-relaxed text-white/65">{m.text}</p>
                </li>
              ))}
            </ol>
            <p className={`mt-8 ${body}`}>
              Platforms move on too. Microsoft now calls Data Factory in Fabric{" "}
              <Ext href="https://learn.microsoft.com/en-us/azure/data-factory/introduction">the next generation of Azure Data Factory</Ext>{" "}
              and suggests that newcomers start there. That does not force a change on anyone, but it belongs in any
              new decision. To move records once between two applications, see{" "}
              <A href={DATA_MIGRATION_PATH}>data migration</A>. To move servers and applications, see{" "}
              <A href={CLOUD_MIGRATION_PATH}>cloud migration</A>.
            </p>
          </Section>

          <Section id="consumers">
            <Header
              id="consumers-heading"
              copy={{
                kicker: "What it supports",
                title: "Data engineering for analytics, BI and AI",
                lead: "The pipelines are shared, but each use asks something different of them.",
              }}
            />
            <div className="mt-12 space-y-10">
              <article className="max-w-3xl">
                <h3 className="text-xl font-medium tracking-tight">Analytics and business intelligence</h3>
                <p className="mt-3 leading-relaxed text-white/65">
                  Reports need agreed definitions, predictable refresh times and tables that answer quickly. Our part
                  ends with a dependable data set. <A href={DATA_ANALYTICS_PATH}>Data analytics</A> finds the
                  reasons behind the figures, and <A href={BI_PATH}>business intelligence</A> puts them in front of
                  managers.
                </p>
              </article>
              <article className="max-w-3xl">
                <h3 className="text-xl font-medium tracking-tight">Everyday business software</h3>
                <p className="mt-3 leading-relaxed text-white/65">
                  Prepared data can also travel back into the tools people work in, such as an account’s payment
                  history shown in the CRM. This is called reverse ETL. We decide first which system may change each
                  field, so that two systems do not keep overwriting each other.
                </p>
              </article>
              <article className="max-w-3xl">
                <h3 className="text-xl font-medium tracking-tight">Machine learning</h3>
                <p className="mt-3 leading-relaxed text-white/65">
                  Training data must show what was known at the time, not what was learned later. It should also be
                  saved as a fixed version, so that a result can be repeated. We build the pipelines that prepare
                  model inputs in the same way for training and for live use. Choosing and testing the model is{" "}
                  <A href={MACHINE_LEARNING_PATH}>machine learning development</A>.
                </p>
              </article>
              <article className="max-w-3xl">
                <h3 className="text-xl font-medium tracking-tight">Generative AI and document search</h3>
                <p className="mt-3 leading-relaxed text-white/65">
                  An assistant that answers from your documents needs a pipeline as well. It collects files, extracts
                  the text, splits it and updates a search index. Two details are easy to forget: a withdrawn
                  document must leave the index, and each passage should keep the access rules of its original file.
                  The assistant itself is <A href={GENERATIVE_AI_PATH}>generative AI development</A>.
                </p>
              </article>
            </div>
          </Section>

          <Section id="industries">
            <Header
              id="industries-heading"
              copy={{
                kicker: "Use cases",
                title: "Data engineering examples by industry",
                lead: "These are typical scenarios, not client results. Each one starts with records that already exist but have never been joined.",
              }}
            />
            <DataTable
              caption="Data engineering use cases by industry, with the data brought together and the result"
              head={["Industry", "Data brought together", "What it makes possible"]}
              rows={INDUSTRIES.map((r) => ({ key: r.industry, cells: [<A key="link" href={r.link}>{r.industry}</A>, r.sources, r.result] }))}
            />
            <h3 className={h3Class}>Related work from our case studies</h3>
            <p className={`mt-3 ${body}`}>
              Both projects are operational platforms rather than warehouse builds. They show the same problem of
              joining data from several outside systems.
            </p>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {RELATED_PROJECTS.map((p) => (
                <article key={p.link.href} className={`${s.cardBase} flex flex-col p-6 md:p-7`}>
                  <p className="text-xs font-medium text-cyan-200">{p.sector}</p>
                  <h4 className="mt-2 text-xl font-medium tracking-tight">{p.title}</h4>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{p.text}</p>
                  <p className="mt-auto pt-4 text-sm">
                    <A href={p.link.href}>{p.link.label}</A>
                  </p>
                </article>
              ))}
            </div>
          </Section>

          <Section id="technology">
            <Header
              id="technology-heading"
              copy={{
                kicker: "Technology",
                title: "Data engineering tools, and how we choose them",
                lead: "No project needs all of these. We look at your workload, existing systems, team skills and budget, then pick as few tools as possible.",
              }}
            />
            <DataTable
              caption="Data engineering technologies by role and when each is a good choice"
              head={["Role", "Options", "How we choose"]}
              rows={TECHNOLOGY.map((r) => ({
                key: r.role,
                cells: [
                  r.role,
                  <span key="items">
                    <LinkedList items={r.items} />
                    {r.items.length > 0 && r.also && ", "}
                    {r.also}
                  </span>,
                  r.when,
                ],
              }))}
            />
            <p className="mt-4 text-sm leading-relaxed text-white/60">Named products are examples, not partnerships.</p>
            <h3 className={h3Class}>Managed platform, open source or custom?</h3>
            <DataTable
              caption="Managed services, ready-made platforms, open-source frameworks and custom pipelines compared"
              head={["Approach", "Choose it when", "Think twice when", "Vendor dependency"]}
              rows={PLATFORM.map((r) => ({ key: r.option, cells: [r.option, r.choose, r.avoid, r.depend] }))}
            />
            <p className={`mt-8 ${body}`}>
              Our <A href="/frameworks/build-vs-buy/">build or buy guide</A> covers the wider decision.
            </p>
          </Section>

          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we work",
                title: "Our data engineering process",
                lead: (
                  <>
                    We complete one useful path first, then widen it. Our <A href="/process">general process</A>{" "}
                    covers milestones and approvals.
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
            <p className={`mt-8 ${body}`}>
              Pipelines are software, so they get code review, separate environments and automated releases. Our{" "}
              <A href={DEVOPS_PATH}>DevOps services</A> cover that side in depth.
            </p>
          </Section>

          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budget",
                title: "Data engineering cost and timeline",
                lead: "A small company with messy records can need more work than a large one with clean ones. These factors move a quote most.",
              }}
            />
            <DataTable
              caption="Factors that lower or raise data engineering cost and time"
              head={["Factor", "Quicker and cheaper when", "Slower and costlier when"]}
              rows={COSTS.map((r) => ({ key: r.factor, cells: [r.factor, r.less, r.more] }))}
            />
            <div className={`${s.cardBase} mt-8 p-7`}>
              <h3 className="text-lg font-medium tracking-tight">What you pay after launch</h3>
              <Bullets items={RUN_COSTS} className="mt-4 text-sm text-white/65" />
            </div>
            <p className={`mt-8 ${body}`}>
              We do not publish fixed prices or promise a date before seeing sample data. The assessment can be
              ordered alone, so that the larger quote rests on facts.
            </p>
          </Section>

          <Section id="choosing">
            <Header
              id="choosing-heading"
              copy={{
                kicker: "Why ClickMasters",
                title: "How to choose a data engineering company",
                lead: "Put these six questions to every provider, including us. The last column is what we answer.",
              }}
            />
            <DataTable
              caption="Questions to ask a data engineering company, and ClickMasters’ answers"
              head={["Ask", "Why it matters", "Our answer"]}
              rows={CHOOSING.map((r) => ({ key: r.ask, cells: [r.ask, r.why, r.ours] }))}
            />
            <p className={`mt-8 ${body}`}>
              We also build the applications at both ends of a pipeline. When the real fix is a better form in the
              source system, we can make that change instead of cleaning the same error every night.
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
                  Start your data engineering project
                </h2>
                <p className={s.lead}>Begin with one of these, or describe the problem and we will suggest a starting point.</p>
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
                  formId="data_engineering_project"
                  messageLabel="What should your data help you do?"
                  messagePlaceholder="The systems involved, and what goes wrong today..."
                />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  Please do not send data files, passwords or customer records through this form. We use your
                  details to respond to your inquiry; see our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Data engineering FAQs" }} />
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
              <Activity aria-hidden="true" className="h-6 w-6 shrink-0 text-cyan-300" />
            </Link>
          </Section>
        </div>
      </div>

      {/* Final CTA */}
      <section aria-labelledby="final-cta-heading" className={`${wrap} pb-28 pt-8`}>
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-[#08090b] px-8 py-16 text-center md:px-16 md:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(14,165,233,0.22),transparent_70%)]" />
          <div className="relative">
            <Database aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              Which number does your team argue about?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              That is a good place to start. Tell us where the figure comes from, and we will suggest the smallest
              piece of work that would settle it.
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

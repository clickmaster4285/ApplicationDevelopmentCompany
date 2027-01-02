// Data Analytics service page (/ai-data-cloud-development/data-analytics).
// Supporting page of the AI, Data & Cloud pillar; moved from /services/data-analytics
// (301 in next.config.ts). See docs/SEO-DATA-ANALYTICS-2027-01.md.
//
// Keyword ownership:
// - this page:  "data analytics services" (+ data analytics company, custom data analytics
//               solutions, data analytics development, data analytics consulting; customer,
//               product, financial and operational analytics). Angle: getting from a business
//               question to an answer that holds up, which means agreed metrics and checked logic.
// - /ai-data-cloud-development/data-engineering: pipelines, ingestion, warehouses, data quality tooling.
// - /services/business-intelligence-development, /solutions/bi-dashboards: BI platforms, KPI reporting.
// - /solutions/analytics-dashboards: custom dashboard applications and interfaces.
// - Machine learning page: predictive models. This page stops where a trained model starts.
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
  BarChart3,
  Boxes,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Plug,
  Users,
  Wallet,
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

export const DATA_ANALYTICS_PATH = "/ai-data-cloud-development/data-analytics";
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

const DATA_ENGINEERING_PATH = siblingPath("Data Engineering");
const MACHINE_LEARNING_PATH = siblingPath("Machine Learning Development");
const AI_AUTOMATION_PATH = siblingPath("AI Automation Development");
const BI_PATH = "/services/business-intelligence-development/";
const DASHBOARDS_PATH = "/solutions/analytics-dashboards/";
const DATABASE_PATH = "/services/database-development/";
const API_PATH = "/web-development/api-development";
const SUPPORT_PATH = "/software-development/software-maintenance-support";

const TITLE = "Data Analytics Services & Development | ClickMasters";
const DESCRIPTION =
  "Custom data analytics services for US businesses: agreed metrics, checked analysis and reporting built on the systems you already run. Free written quote.";
const H1 = "Data Analytics Services Built Around Your Business Questions";
const CTA_LABEL = "Discuss Your Analytics Project";
const LAST_UPDATED = "2027-01-02";

const TOC: TocItem[] = [
  { id: "services", label: "Services" },
  { id: "what", label: "What it involves" },
  { id: "fit", label: "Which service fits?" },
  { id: "use-cases", label: "Use cases" },
  { id: "example", label: "Worked example" },
  { id: "metrics", label: "Metric definitions" },
  { id: "mistakes", label: "Misleading numbers" },
  { id: "architecture", label: "Architecture" },
  { id: "freshness", label: "Real time or daily" },
  { id: "sources", label: "Data sources" },
  { id: "technology", label: "Technology" },
  { id: "governance", label: "Governance and security" },
  { id: "custom", label: "Custom or off the shelf" },
  { id: "industries", label: "Industry examples" },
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
  { name: "Data Analytics", path: DATA_ANALYTICS_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader toc={TOC} {...props} />;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const HERO_POINTS = [
  "One written definition for every metric that matters",
  "Results checked against figures you already trust",
  "Works with the BI tool you have, or a custom application",
];

const SERVICES: { icon: typeof BarChart3; title: string; body: ReactNode; deliverables: string[] }[] = [
  {
    icon: Compass,
    title: "Data analytics consulting",
    body: "We turn a broad request such as “we need better reporting” into a short list of questions, the decision behind each one and the data it needs. Sometimes the finding is that a report you already own can answer it.",
    deliverables: ["Ranked list of business questions", "Check of which data exists and can be used", "Recommended approach, with reasons"],
  },
  {
    icon: Users,
    title: "Customer and product analytics",
    body: "Which customers come back, where new users give up, and which features people with long subscriptions use. We plan the events to record before writing any report, because a missing event cannot be analyzed later.",
    deliverables: ["Event plan for your website or app", "Cohort, funnel and retention analysis", "Customer segments with written rules"],
  },
  {
    icon: Wallet,
    title: "Financial and sales analytics",
    body: "Margin by product, channel and customer after returns, fees and freight. Finance agrees the rules, and totals are tied back to the accounting system.",
    deliverables: ["Margin and revenue models", "Price, volume and mix breakdown", "Plan against actual, with reasons for the gap"],
  },
  {
    icon: Activity,
    title: "Operational analytics",
    body: "Where time, stock and capacity are lost between an order and its delivery. We measure each handover, not only the total, so a delay can be traced to the step that caused it.",
    deliverables: ["Time and volume at each step", "Exception lists people can act on", "Comparison by site, shift, carrier or team"],
  },
  {
    icon: Boxes,
    title: "Analytics platform development",
    body: "A custom analytics application when the analysis has to live inside your own product or process: for your customers, with your permissions, or next to an action button.",
    deliverables: ["Calculation service with tests", "Web application or embedded views", "API so other software can use the results"],
  },
  {
    icon: Clock,
    title: "Reporting automation and live analytics",
    body: "We replace monthly copy-and-paste work with reports that rebuild themselves. Live figures are added only where someone will act on them within minutes.",
    deliverables: ["Scheduled, repeatable reports", "Alerts when a figure leaves its normal range", "Old and new versions compared before the switch"],
  },
];

const TYPES: { type: string; question: string; example: string; needs: string }[] = [
  { type: "Descriptive", question: "What happened?", example: "Repeat orders fell from May to June", needs: "Clean records and one definition" },
  { type: "Diagnostic", question: "Why did it happen?", example: "The fall is limited to customers whose first order arrived late", needs: "Detail you can split by customer, product and time" },
  { type: "Predictive", question: "What is likely next?", example: "These accounts look likely to cancel", needs: "Enough history, and often a trained model" },
  { type: "Prescriptive", question: "What should we do?", example: "Call these 40 accounts first", needs: "A prediction, a cost for each action and a person who owns the decision" },
];

const FIT: { service: string; link?: string; owns: string; say: string; result: string }[] = [
  { service: "Data analytics", owns: "Questions, metrics, analysis and the logic behind them", say: "“Sales are up but profit is not. Why?”", result: "An explained answer, and a method you can run again" },
  { service: "Data engineering", link: DATA_ENGINEERING_PATH, owns: "Pipelines, storage and dependable delivery of data", say: "“Our data sits in six systems and never matches.”", result: "Joined, tested tables that refresh on schedule" },
  { service: "Business intelligence development", link: BI_PATH, owns: "BI platforms, KPI reporting and self-service for managers", say: "“Every department needs the same monthly KPIs.”", result: "Governed reports in a BI tool" },
  { service: "Analytics dashboard development", link: DASHBOARDS_PATH, owns: "Custom dashboard applications and their interface", say: "“Our customers should see their usage inside our product.”", result: "A dashboard application with your design and logins" },
  { service: "Machine learning", link: MACHINE_LEARNING_PATH, owns: "Models that learn from past data to make predictions", say: "“Which orders will probably be returned?”", result: "A tested model with a known error rate" },
];

const USE_CASES: { title: string; data: string; questions: string; decision: string }[] = [
  { title: "Customer acquisition and retention", data: "Orders, subscriptions, sign-up source, support history", questions: "Which sources bring customers who buy again? When do people leave?", decision: "Where to spend on acquisition, and when to step in" },
  { title: "Revenue and margin trends", data: "Invoices, product costs, discounts, returns, freight", questions: "Which products and customers earn money after all costs? What moved the margin?", decision: "Prices, discount limits and which products to drop" },
  { title: "Product usage", data: "Application events, plans, account details", questions: "Which early actions are common among customers who stay?", decision: "What to change in onboarding, and what to test next" },
  { title: "Marketing channels", data: "Ad spend, website visits, CRM stages, closed sales", questions: "What did each channel cost for each paying customer, not each click?", decision: "How to move budget between channels" },
  { title: "Sales performance", data: "Deals, stages, dates, owners, activity", questions: "At which stage do deals stall, and for which type of buyer?", decision: "Which deals to qualify out, and what to coach" },
  { title: "Supply chain delays", data: "Purchase orders, carrier scans, receipts", questions: "Is the delay at the supplier, in transit or at our own dock?", decision: "Supplier talks, safety stock and carrier choice" },
  { title: "Inventory and demand", data: "Stock levels, sales, stockouts, lead times", questions: "Which items sell slowly, and which only look slow because they were out of stock?", decision: "Reorder points and clearance" },
  { title: "Financial planning", data: "Ledger, budget, pipeline, headcount", questions: "Which assumptions in the plan have already proved wrong?", decision: "Revised forecast and spending holds" },
];

/** Invented figures. Q2 margin 350/1,000 = 35.0%; Q3 margin 377/1,200 = 31.4%. */
const MARGIN: { channel: string; q2: string; q3: string; change: string }[] = [
  { channel: "Wholesale", q2: "$400,000 at 20% margin", q3: "$700,000 at 21% margin", change: "Margin up 1 point" },
  { channel: "Online store", q2: "$600,000 at 45% margin", q3: "$500,000 at 46% margin", change: "Margin up 1 point" },
  { channel: "Whole company", q2: "$1,000,000 at 35.0% margin", q3: "$1,200,000 at 31.4% margin", change: "Margin down 3.6 points" },
];

/** The written answer to the margin example. Same invented figures as MARGIN. */
const ANSWER: { field: string; value: string }[] = [
  { field: "Short answer", value: "Discounts are not the cause. Margin fell because wholesale grew while the online store shrank" },
  { field: "Evidence", value: "Sales mix: minus 4.6 points. Margins within the channels: plus 1 point. Total: minus 3.6 points" },
  { field: "Checked against", value: "Revenue and cost of goods in the closed ledger for both quarters" },
  { field: "What we cannot say", value: "Why online sales fell. Order records show that they did, not the reason" },
  { field: "Decision it supports", value: "Do not cut discounts because of this drop" },
  { field: "Next question", value: "Did the online store lose visitors, conversion or order value?" },
];

const METRIC_SPEC: { field: string; value: string }[] = [
  { field: "Name", value: "90-day repeat purchase rate" },
  { field: "Question it answers", value: "Do new customers buy again within three months?" },
  { field: "Who is counted", value: "Customers whose first paid order was at least 90 days ago, grouped by the month of that order" },
  { field: "Formula", value: "Those with a second paid order within 90 days of the first, divided by everyone in the same group" },
  { field: "Leaves out", value: "Fully refunded orders, staff purchases and test orders" },
  { field: "Time rule", value: "Payment date, US Eastern Time" },
  { field: "Checked against", value: "Paid order count in the store platform, every month. Orders left out above are listed, so the two totals can be matched" },
  { field: "Known limit", value: "People who check out as guests with a new email address count as new customers" },
  { field: "Owner", value: "Head of customer marketing. Changes need this person’s approval and a dated note" },
];

const MISTAKES: { trap: string; example: string; reading: string; check: string }[] = [
  { trap: "Groups change size", example: "Every channel improves while the total gets worse, as in the margin example", reading: "“Performance is falling everywhere”", check: "Split the change into mix and rate" },
  { trap: "Young customers look loyal", example: "January customers have had a year to leave. November customers have had a month", reading: "“Retention is improving”", check: "Compare each group at the same age" },
  { trap: "An average of averages", example: "One store converts 5 of 10 visitors, another 10 of 990. The average of the two rates is 25.5%; the real rate is 1.5%", reading: "“A quarter of visitors buy”", check: "Add up the parts first, then divide" },
  { trap: "One large order", example: "Nine orders of $50 and one of $1,000 average $145", reading: "“A typical order is $145”", check: "Show the median too. Here it is $50" },
  { trap: "Too few cases", example: "Page A sells to 4 of 50 visitors and page B to 6 of 50", reading: "“B is 50% better”", check: "Two sales are not evidence. Decide the sample size before the test" },
  { trap: "Credit claimed twice", example: "Three ad platforms report 60, 50 and 40 sales. The store had 100", reading: "“Ads brought 150 sales”", check: "Start from real orders and share the credit by one rule" },
];

type Layer = { name: string; does: string; example: string; owner: string; here?: boolean };

const LAYERS: Layer[] = [
  { name: "Business systems", does: "Hold the original records", example: "Orders in the store, costs in the ERP, tickets in the help desk", owner: "Your existing software" },
  { name: "Data integration and storage", does: "Copies records on a schedule and keeps their history", example: "A nightly load into a reporting database or warehouse", owner: "Data engineering" },
  { name: "Analytical data model", does: "Arranges records around the things you ask about", example: "One row per order line, linked to customer, product and date", owner: "Data analytics", here: true },
  { name: "Metric definitions", does: "Hold each calculation once, with its owner and exclusions", example: "“Net sales” is the same formula in every report", owner: "Data analytics", here: true },
  { name: "Analysis and calculation", does: "Compares, splits and tests the figures", example: "Mix and rate, cohorts, alerts on unusual values", owner: "Data analytics", here: true },
  { name: "Reports and applications", does: "Put the answer where the decision is made", example: "A BI report, a page in your product or a list sent to a manager", owner: "BI or dashboard development" },
];

const ACROSS = ["Access: who may see which rows and fields", "Freshness: the age of the data shown beside it", "Tests: totals compared with the source", "Documentation: what each figure includes"];

const FRESHNESS: { speed: string; suits: string; how: string; cost: string }[] = [
  { speed: "By the next morning", suits: "Margin, retention, budgets, monthly reporting", how: "One scheduled load overnight", cost: "Lowest. A failed load can often be rerun before anyone needs it" },
  { speed: "Every hour or so", suits: "Stock levels, open orders, support queues", how: "Small, frequent loads of what has changed", cost: "Higher. More runs to pay for and watch" },
  { speed: "Within seconds", suits: "Suspected fraud, machine faults, usage shown to your own customers", how: "Events processed as they arrive", cost: "Highest. It runs all the time, and must cope with late and repeated events" },
];

const SOURCES: { source: string; items: LinkItem[]; gives: string; watch: ReactNode }[] = [
  { source: "CRM", items: [{ label: "Salesforce", href: "/platforms/salesforce/" }, { label: "HubSpot", href: "/platforms/hubspot/" }], gives: "Deals, stages, accounts and activity", watch: "Many fields show only the current value. Salesforce, for example, logs changes to deal stage, amount and close date, but history for most other fields starts only when someone switches it on" },
  { source: "ERP and finance", items: [{ label: "Microsoft Dynamics", href: "/platforms/microsoft-dynamics/" }, { label: "SAP", href: "/platforms/sap/" }, { label: "Odoo", href: "/platforms/odoo/" }], gives: "Invoices, costs, stock and purchasing", watch: "Closed periods can be adjusted later, so last month may change" },
  { source: "E-commerce", items: [{ label: "Shopify", href: "/platforms/shopify/" }, { label: "WooCommerce", href: "/platforms/woocommerce/" }], gives: "Orders, returns, products and customers", watch: "A refund can arrive weeks after the sale it belongs to" },
  {
    source: "Website and product events",
    items: [],
    gives: "Visits, clicks, feature use and sign-ups",
    watch: (
      <>
        Consent choices and ad blockers leave gaps. Google Analytics reports may also{" "}
        <Ext href="https://support.google.com/analytics/answer/9383630">withhold rows when few users are involved</Ext>, for example in search-term or demographic data
      </>
    ),
  },
  { source: "Marketing platforms", items: [], gives: "Spend, impressions and claimed sales", watch: "Each platform gives itself credit by its own rules" },
  { source: "Operational databases", items: [{ label: "PostgreSQL", href: "/technologies/postgresql/" }], gives: "The records behind your own software", watch: "Heavy reports can slow the live system. Read from a copy" },
  { source: "Spreadsheets", items: [], gives: "Budgets, targets and manual corrections", watch: "They often hold rules found nowhere else. Agree who maintains them" },
];

const TECHNOLOGY: { role: string; items: LinkItem[]; also: string; when: ReactNode }[] = [
  { role: "Query and calculation", items: [{ label: "Python", href: "/technologies/python/" }], also: "SQL", when: "SQL for joins, totals and most metrics. Python for statistics, simulations and repeated analysis that SQL makes awkward" },
  { role: "Analytical storage", items: [{ label: "PostgreSQL", href: "/technologies/postgresql/" }], also: "BigQuery, Snowflake, Amazon Redshift", when: "PostgreSQL is enough for many companies. A cloud warehouse earns its cost with larger data, many users or several heavy sources" },
  {
    role: "Shared metrics",
    items: [],
    also: "dbt, or the semantic model in your BI tool",
    when: (
      <>
        If you use one BI tool, its own model may do. Consider dbt when several tools need the same figures. Its metric engine,{" "}
        <Ext href="https://docs.getdbt.com/docs/build/about-metricflow">MetricFlow, is open source</Ext>, but feeding those metrics to other tools through the dbt Semantic Layer{" "}
        <Ext href="https://docs.getdbt.com/docs/use-dbt-semantic-layer/dbt-sl">requires a Starter or Enterprise plan</Ext>
      </>
    ),
  },
  {
    role: "Reporting tools",
    items: [],
    also: "Microsoft Power BI, Tableau, Looker, Metabase",
    when: (
      <>
        Usually the one you already pay for. Check its limits first: Power BI Pro allows{" "}
        <Ext href="https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh">up to 8 scheduled refreshes a day</Ext>, while Premium Per User and Premium or Fabric capacity allow up to 48
      </>
    ),
  },
  { role: "Custom applications", items: [{ label: "React", href: "/technologies/react/" }, { label: "Next.js", href: "/technologies/nextjs/" }], also: "a charting library", when: "When analysis belongs inside your product or next to an action" },
  { role: "Very large data", items: [], also: "Apache Spark", when: "Rarely needed for analysis alone. Use it when a warehouse query can no longer do the job" },
];

const GOVERNANCE: { title: string; text: ReactNode }[] = [
  { title: "Owners for definitions", text: "Each key metric has one named person who approves changes. Without that, two correct reports can still disagree." },
  { title: "Reconciliation", text: "Totals are compared with a figure you trust, such as the closed ledger. We agree the accepted difference and explain anything larger." },
  {
    title: "Role-based access",
    text: (
      <>
        A regional manager sees one region. This needs testing with real accounts: in Power BI, row-level security{" "}
        <Ext href="https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security">applies only to workspace viewers</Ext>, not to contributors, members or admins.
      </>
    ),
  },
  { title: "Sensitive data", text: "Most analysis does not need names, emails or card details. We leave them out or replace them with a code, and limit who can reverse it." },
  { title: "Visible freshness", text: "Each report shows when its data was last updated. If a source stops, the page says so instead of showing old numbers as new." },
  { title: "A record of changes", text: "Calculations sit in version control, so you can see who changed a formula, when and why last year’s figure is different." },
];

const CUSTOM: { option: string; choose: string; avoid: string; cost: string }[] = [
  { option: "Your existing BI software", choose: "Staff need internal reports on standard data", avoid: "Hundreds of outside users need access, or people must act on the data in the same screen", cost: "License fees, often for each user" },
  { option: "A custom analytics application", choose: "Analysis is part of your product, rules are unusual, or permissions follow your own customer structure", avoid: "You want charts on a clean spreadsheet, or nobody will maintain the software", cost: "Development first, then hosting and maintenance" },
  { option: "A mix of both", choose: "Managers explore in a BI tool while customers or front-line staff use a built-in view. Both read the same metric definitions", avoid: "The definitions are not shared. You would then have two versions of every number", cost: "Some of each, with one data model to look after" },
];

const INDUSTRIES: { industry: string; link: string; question: string; care: string }[] = [
  { industry: "Healthcare", link: "/industries/healthcare/", question: "Which appointment types have the most no-shows, and how long do patients wait?", care: "Patient privacy. Small groups can identify a person even without a name" },
  { industry: "Finance", link: "/industries/finance/", question: "Which fees, products and client groups are profitable after servicing costs?", care: "Every figure must be traceable to a transaction" },
  { industry: "Retail and e-commerce", link: "/industries/retail/", question: "Which products still earn money after returns and advertising?", care: "Promotions and holidays distort simple month-to-month comparisons" },
  { industry: "Manufacturing", link: "/industries/manufacturing/", question: "Do scrap and downtime follow the machine, the material or the shift?", care: "These often change together, so separate them before blaming one" },
  { industry: "Logistics", link: "/industries/logistics/", question: "Which routes and customers lose money once waiting time is counted?", care: "“On time” needs one meaning: the promised date or the revised one?" },
  { industry: "SaaS and technology", link: "/software-development/saas-development", question: "What do accounts that later cancel do differently in their first month?", care: "Accounts and users are different things. Choose one before counting" },
  { industry: "Education", link: "/industries/education/", question: "At which point in a course do students stop, and was there an early sign?", care: "Student records need strict access, and a flag should prompt help, not a penalty" },
  { industry: "Real estate", link: "/industries/real-estate/", question: "Which listings and sources lead to signed leases, not only inquiries?", care: "Few deals and long cycles make short-term rates jump around" },
];

const PROJECTS: { sector: string; title: string; text: string; link: LinkItem }[] = [
  {
    sector: "E-commerce",
    title: "Margin for every order, value for every channel",
    text: "An operations platform for an online brand includes contribution margin per order, customer lifetime value by acquisition channel, and sell-through rate for each product. Bank entries are matched with platform payments automatically.",
    link: { label: "Read the e-commerce platform case study", href: "/case-studies/ecommerce-ops-platform/" },
  },
  {
    sector: "Logistics",
    title: "Profit by load and route",
    text: "A fleet platform reports fuel use by driver, vehicle and route, keeps driver scorecards, and shows profit for each load and route. Dispatchers use the same platform to see every vehicle live.",
    link: { label: "Read the fleet management case study", href: "/case-studies/logistics-fleet-management-platform/" },
  },
];

const PHASES: { title: string; text: ReactNode; output: string }[] = [
  { title: "Questions and decisions", text: "We ask what you would do differently if you knew the answer. Questions that change nothing go to the bottom of the list.", output: "Agreed questions, each with a decision and an owner" },
  { title: "Source and quality assessment", text: "We look at samples of real records for gaps, duplicates and missing history, and tell you which questions the data cannot answer yet.", output: "Findings for each source, including what is not possible" },
  {
    title: "Analytics architecture",
    text: (
      <>
        We decide where calculations run, which tools stay and how fresh the data must be. If pipelines or a warehouse are missing, that is <A href={DATA_ENGINEERING_PATH}>data engineering work</A>, and we quote it separately so you can see what each part costs.
      </>
    ),
    output: "Design with the reasons for each choice",
  },
  { title: "Data modeling and metric definitions", text: "We write the definitions with the people who use the numbers, and settle disagreements before they are built into a report.", output: "Signed-off metric list and data model" },
  { title: "Analysis and calculation logic", text: "We build one question from start to finish first. Calculations are code, so they are reviewed and tested like any other software.", output: "First working answer on your own data" },
  { title: "Reports and integration", text: "Results go to your BI tool, a custom screen, another system through an API, or a scheduled message.", output: "Working views for a small group of users" },
  { title: "Validation and reconciliation", text: "We compare the new figures with trusted ones and explain each gap. Sometimes the old report was the one that was wrong.", output: "Reconciliation notes approved by the metric owner" },
  { title: "Release and monitoring", text: "Access, refresh times and alerts are checked with real users, and your team is shown how to read and change the reports.", output: "Live analytics, documentation and a handover session" },
  { title: "Improvement", text: "We review which reports people open. Unused ones are removed, and new questions join the list.", output: "Updated question list for the next stage" },
];

const YOUR_PART = [
  "A person who can decide what a metric means when two departments disagree",
  "Someone who knows how the records are really entered, including the shortcuts",
  "Read-only access to the systems, approved by whoever looks after them",
  "One figure you already trust, so that there is something to check against",
  "A few people who will use the first version and say what is wrong with it",
];

const UPKEEP: { title: string; text: ReactNode }[] = [
  { title: "A source changes", text: "Someone adds an order status or changes how a field is used. Nothing crashes, but the total is now wrong. Tests should flag values they have not seen before." },
  {
    title: "A refresh stops",
    text: (
      <>
        Power BI, for example, turns off a refresh schedule{" "}
        <Ext href="https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh">after four failures in a row, and pauses it after two months without a viewer</Ext>. Alerts should go to a team, not to one person who may have left.
      </>
    ),
  },
  { title: "The business changes", text: "A new product line or sales region may not fit the old definition. The owner decides, and the report shows the date of the change." },
];

const COSTS: { factor: string; less: string; more: string }[] = [
  { factor: "Questions", less: "A few, clearly stated", more: "“Show us everything”" },
  { factor: "Definitions", less: "One team owns the numbers", more: "Departments disagree on what counts as a sale or a customer" },
  { factor: "Data readiness", less: "Records already sit together in one place", more: "Sources must be joined, cleaned or recorded for the first time" },
  { factor: "History", less: "Past values are kept", more: "Systems overwrite them, so history must be rebuilt or started now" },
  { factor: "Delivery", less: "Reports in a tool you already own", more: "A custom application for outside users" },
  { factor: "Access rules", less: "Everyone may see everything", more: "Different rows and fields for each role, region or client" },
  { factor: "Freshness", less: "Updated each morning", more: "Updated within seconds" },
];

const CHOOSING: { ask: string; why: string; ours: ReactNode }[] = [
  { ask: "What will you ask us before you build anything?", why: "A supplier who starts with chart types has skipped the hard part", ours: "Which decision each report supports, who owns the figure and what it must match" },
  { ask: "How will you show that a number is right?", why: "A polished chart can carry a wrong total", ours: "We reconcile against a figure you trust and give you the written differences" },
  { ask: "Will you tell us when the data cannot answer the question?", why: "A confident guess costs more than an honest gap", ours: "Yes, during the source assessment. We also say what to start recording" },
  { ask: "Do we have to change our BI tool?", why: "Some suppliers earn from licenses", ours: "No. We recommend a change only when a limit of the tool blocks something you need" },
  { ask: "Can our own people change the reports later?", why: "You should not need us for a new filter", ours: "Yes. Definitions are documented and your team is shown how to change them" },
  { ask: "What do we own?", why: "You may want to change supplier", ours: <>The models, calculation code and documentation. IP is assigned on payment; open-source parts keep their own licenses. See our <A href="/about/security">security and contract commitments</A></> },
];

const STAFFING: { option: string; fits: string; watch: string }[] = [
  { option: "Your own analyst", fits: "New questions arrive every week, and knowing the business matters most", watch: "One person rarely covers analysis, data modeling and software. Knowledge can leave with them" },
  { option: "An outside company", fits: "You have a defined project, or need several skills for a limited time", watch: "It has to learn your business, which takes your people’s time. Insist on documentation" },
  { option: "Both", fits: "The company builds the data model and shared metrics, and your analyst uses them to answer daily questions", watch: "Agree who may change a definition, and how the other side is told" },
];

/** No prices or durations. */
const SCOPES: { name: string; text: string }[] = [
  { name: "One question answered", text: "A single business question, analyzed on your data, with the method written down" },
  { name: "Metrics clean-up", text: "Conflicting reports compared, differences explained and definitions agreed" },
  { name: "Analytics on your BI tool", text: "Data model, shared metrics and reports in the software you already use" },
  { name: "Custom analytics application", text: "Analysis built into your product, portal or internal system" },
];

const TO_SEND = [
  "One or two questions you cannot answer today",
  "The decision that depends on them",
  "The systems that hold the data",
  "The reports or BI tool you use now",
];

const FAQS = [
  {
    question: "What are data analytics development services?",
    answer:
      "They cover the work of turning business records into answers people can use: choosing the questions, defining the metrics, building the data model and calculations, and delivering the result in a report or application. “Development” means the analysis is built as tested software that runs again, not as a one-time slide deck.",
  },
  {
    question: "What does a data analytics company do?",
    answer:
      "It works with your team to define what should be measured, checks whether your data can support it, builds the analysis and keeps it accurate. Some companies mainly advise, some supply staff and some build software. ClickMasters is a software development company, so our focus is on analytics that runs inside your systems.",
  },
  {
    question: "What is the difference between data analytics and data engineering?",
    answer:
      `Data engineering moves, stores and checks data. Data analytics uses it to answer questions. If reports are late, incomplete or fed by hand, start with [data engineering](${DATA_ENGINEERING_PATH}). If the data is sound but nobody can explain what changed, start with analytics.`,
  },
  {
    question: "What is the difference between data analytics and business intelligence?",
    answer:
      `The terms overlap, and suppliers use them differently. We use [business intelligence](${BI_PATH}) for regular, governed reporting that shows how the business is doing, and data analytics for finding out why, by splitting, comparing and testing the figures. Most companies need both, built on the same definitions.`,
  },
  {
    question: "Can you build a custom data analytics platform?",
    answer:
      "Yes. It makes sense when analysis is part of a product you sell, when outside users need their own secure view, or when your rules do not fit a standard tool. For ordinary internal reporting, a BI tool is usually cheaper, and we will say so.",
  },
  {
    question: "Can you add analytics to our existing ERP or CRM?",
    answer:
      `In most cases. We read the data through an [API](${API_PATH}), a database copy or a scheduled export, and can show results beside the record or in a separate report. The first check is whether the system keeps history, since many store only the latest value.`,
  },
  {
    question: "Can you work with our Power BI, Tableau, Looker or Metabase setup?",
    answer:
      "Yes. We review the model and calculations behind your reports first, because that is where most conflicting numbers come from. Reports that work stay as they are.",
  },
  {
    question: "Do we need a data warehouse before we start?",
    answer:
      "Not always. One system and a few questions can often be handled with a read-only copy of its database. A warehouse becomes worthwhile when you regularly join several systems, need history they do not keep, or have many people running heavy reports.",
  },
  {
    question: "Our data is messy. Should we wait?",
    answer:
      "Usually not. Starting with one real question shows which errors matter and which do not. Cleaning everything first takes longer and often fixes fields nobody uses.",
  },
  {
    question: "Can AI do our data analysis?",
    answer:
      `It can help write queries, summarize results and let people ask questions in plain English. It does not know which of your three revenue figures is correct, so the definitions and checks on this page matter even more. For predictions, see [machine learning](${MACHINE_LEARNING_PATH}); for work such as reading invoices, see [AI automation](${AI_AUTOMATION_PATH}).`,
  },
  {
    question: "How much does custom data analytics development cost?",
    answer:
      "It depends mostly on how ready your data is, how many definitions must be agreed, and whether you need reports in an existing tool or a custom application. We do not publish prices. [Contact us](/contact) for a free written quote, or begin with a single question to keep the first step small.",
  },
  {
    question: "How long does a data analytics project take?",
    answer:
      "One question on data that is already in one place is a small project. A platform that joins several systems is a large one. Access approval and agreement on definitions often take longer than the building. Your written quote includes milestones and an expected timeline.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Data engineering", href: DATA_ENGINEERING_PATH },
  { label: "Business intelligence development", href: BI_PATH },
  { label: "Analytics dashboard development", href: DASHBOARDS_PATH },
  { label: "Machine learning development", href: MACHINE_LEARNING_PATH },
  { label: "Database development", href: DATABASE_PATH },
  { label: "API development and integration", href: API_PATH },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Setting up product analytics", href: "/resources/product-management/product-analytics-stack/" },
  { label: "Choosing a north star metric for B2B SaaS", href: "/resources/product-management/north-star-metrics-b2b-saas/" },
  { label: "Designing dashboards people read", href: "/resources/ui-ux-design/dashboard-design-data-users-read/" },
  { label: "Build or buy: how to decide", href: "/frameworks/build-vs-buy/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const dataAnalyticsMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(DATA_ANALYTICS_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(DATA_ANALYTICS_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
  },
  // No `images` here: app/…/data-analytics/opengraph-image.tsx supplies the share image,
  // and an explicit `images` value would override that file.
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

function JsonLd() {
  const url = canonicalUrl(DATA_ANALYTICS_PATH);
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
        name: "Data Analytics Services",
        serviceType: "Data analytics",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "AI, Data & Cloud Development Services", url: canonicalUrl(PILLAR_PATH) },
          { "@type": "Service", name: "Data Engineering", url: canonicalUrl(DATA_ENGINEERING_PATH) },
          { "@type": "Service", name: "Business Intelligence Development", url: canonicalUrl(BI_PATH) },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Data analytics services",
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

/** Analytics architecture as plain HTML, so the text is readable, crawlable and responsive. */
function ArchitectureDiagram() {
  return (
    <figure className="mt-12 rounded-2xl border border-white/10 bg-[#0a0b0d] p-5 md:p-7">
      <ol>
        {LAYERS.map((layer, i) => (
          <li key={layer.name} className="relative pb-3 last:pb-0">
            <div
              className={`grid gap-2 rounded-xl border px-5 py-4 lg:grid-cols-[13rem_1fr_11rem] lg:gap-5 ${
                layer.here ? "border-cyan-300/40 bg-cyan-300/[0.06]" : "border-white/10 bg-white/[0.03]"
              }`}
            >
              <h3 className="font-medium text-white/90">{layer.name}</h3>
              <div className="text-sm leading-relaxed">
                <p className="text-white/75">{layer.does}</p>
                <p className="mt-1 text-white/60">{layer.example}</p>
              </div>
              <p className={`text-xs lg:text-right ${layer.here ? "text-cyan-200" : "text-white/60"}`}>
                <span className="sr-only">Handled by: </span>
                {layer.owner}
              </p>
            </div>
            {i < LAYERS.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-8 h-3 w-px bg-cyan-300/50" />}
          </li>
        ))}
      </ol>
      <div className="mt-5 rounded-xl border border-white/10 px-5 py-4">
        <p className="text-sm font-medium text-white/90">Applied at every layer</p>
        <ul className="mt-3 grid gap-2 text-sm text-white/65 sm:grid-cols-2">
          {ACROSS.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-5 text-sm text-white/60">
        Data analytics architecture, from business systems to reports. The highlighted layers are the subject of this page.
      </figcaption>
    </figure>
  );
}

export function DataAnalyticsPage() {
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
              <p className={s.eyebrow}>Data analytics company for US businesses</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.2rem]">
                {H1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                Why did margin drop? Which customers come back? Where do orders get stuck? ClickMasters builds custom
                data analytics solutions that answer questions like these from the systems you already run. They suit
                growing companies and departments whose reports show what happened but not why, or whose rules do not
                fit a ready-made tool.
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
                  See a Worked Example
                </a>
              </div>
              <p className="mt-6 text-xs text-white/60">
                Last updated <time dateTime={LAST_UPDATED}>January 2, 2027</time>
              </p>
            </div>

            <HeroFormCard
              formId="data_analytics_hero"
              title="What do you need to know?"
              messageLabel="Which question can’t you answer today?"
              messagePlaceholder="The question, and the systems that hold the data..."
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
                title: "Our data analytics services",
                lead: (
                  <>
                    You can start with one question or a whole platform. Data analytics is part of our{" "}
                    <A href={PILLAR_PATH}>AI, data and cloud practice</A>, so the same company can handle the systems
                    around it.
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
            <h3 className={h3Class}>Enterprise data analytics</h3>
            <p className={`mt-3 ${body}`}>
              In a large organization the calculations are rarely the hardest part. Sales, finance and operations each
              have a figure called “revenue”, and each has a good reason for it. We start with one department and a few
              shared metrics, keep the versions that need to differ under separate names, and set access by role and
              region. The next department then builds on agreed definitions instead of adding its own.
            </p>
          </Section>

          <Section id="what">
            <Header
              id="what-heading"
              copy={{
                kicker: "The basics",
                title: "What is data analytics development?",
                lead: "It is the work of building software that turns business records into answers, and produces the same answer by the same rules next month.",
              }}
            />
            <p className={`mt-8 ${body}`}>
              A reporting tool gives you charts. It does not tell you whether a refunded order counts as a sale, why two
              departments report different totals, or whether a change is real or chance. Someone has to decide those
              things and build them in. That is the development part, and you need it whether the result appears in a
              bought tool or a custom one.
            </p>
            <h3 className={h3Class}>Four types of data analytics</h3>
            <DataTable
              caption="Descriptive, diagnostic, predictive and prescriptive analytics compared"
              head={["Type", "Question", "Example", "What it needs"]}
              rows={TYPES.map((r) => ({ key: r.type, cells: [r.type, r.question, r.example, r.needs] }))}
            />
            <p className={`mt-8 ${body}`}>
              Start with the first two. A prediction built on figures that nobody agrees on only moves the argument into
              the future. When you are ready for forecasts from a trained model, that is{" "}
              <A href={MACHINE_LEARNING_PATH}>machine learning development</A>.
            </p>
          </Section>

          <Section id="fit">
            <Header
              id="fit-heading"
              copy={{
                kicker: "Right service",
                title: "Data analytics, BI, data engineering or a dashboard?",
                lead: "These services work together but solve different problems. Look for the sentence you have heard in a meeting.",
              }}
            />
            <DataTable
              caption="Data analytics compared with data engineering, business intelligence, dashboard development and machine learning"
              head={["Service", "What it covers", "What you might say", "What you get"]}
              rows={FIT.map((r) => ({ key: r.service, cells: [r.link ? <A key="link" href={r.link}>{r.service}</A> : r.service, r.owns, r.say, r.result] }))}
            />
          </Section>

          <Section id="use-cases">
            <Header
              id="use-cases-heading"
              copy={{
                kicker: "Use cases",
                title: "Business questions data analytics can answer",
                lead: "Each row runs from the records you probably have to the decision they can support.",
              }}
            />
            <DataTable
              caption="Data analytics use cases with the data used, questions answered and decisions supported"
              head={["Area", "Data analyzed", "Questions", "Decision it supports"]}
              rows={USE_CASES.map((r) => ({ key: r.title, cells: [r.title, r.data, r.questions, r.decision] }))}
            />
          </Section>

          <Section id="example">
            <Header
              id="example-heading"
              copy={{
                kicker: "Worked example",
                title: "“Margin is down. Are we discounting too much?”",
                lead: "This is how analysis differs from reporting. The company and its figures are invented.",
              }}
            />
            <DataTable
              caption="Revenue and gross margin by channel in the second and third quarters"
              head={["Channel", "Second quarter", "Third quarter", "Change"]}
              rows={MARGIN.map((r) => ({ key: r.channel, cells: [r.channel, r.q2, r.q3, r.change] }))}
            />
            <p className={`mt-8 ${body}`}>
              A dashboard would show the last row, and a manager might react by cutting discounts. Yet margin rose in both
              channels. The total fell because wholesale, which always earns less per dollar, grew from 40% to 58% of
              sales.
            </p>
            <p className={`mt-4 ${body}`}>
              Splitting the change makes this plain. The new sales mix took 4.6 points off the margin, and better margins
              within the channels gave 1 point back. Gross profit actually rose, from $350,000 to $377,000. The useful
              question is a different one: why did online sales fall by $100,000?
            </p>
            <p className={`mt-4 ${body}`}>
              When every group moves one way and the total moves the other, statisticians call it{" "}
              <Ext href="https://plato.stanford.edu/entries/paradox-simpson/">Simpson’s paradox</Ext>. We build this
              split into the report, so the next change in margin comes with its explanation.
            </p>
            <h3 className={h3Class}>What the finished answer looks like</h3>
            <p className={`mt-3 ${body}`}>
              A chart leaves the reader to work out the meaning. We write the conclusion down, together with what the
              data does not show. For this example, it would read:
            </p>
            <dl className="mt-8 divide-y divide-white/[0.06] rounded-2xl border border-white/10 bg-[#0a0b0d]">
              {ANSWER.map((row) => (
                <div key={row.field} className="grid gap-1 px-5 py-4 md:grid-cols-[12rem_1fr] md:gap-6 md:px-7">
                  <dt className="text-sm font-medium text-white/90">{row.field}</dt>
                  <dd className="text-sm leading-relaxed text-white/65">{row.value}</dd>
                </div>
              ))}
            </dl>
            <InlineCta
              label="Ask About Your Numbers"
              text="Is there a figure in your business that moved and nobody can say why? Tell us which one and where it comes from."
            />
          </Section>

          <Section id="metrics">
            <Header
              id="metrics-heading"
              copy={{
                kicker: "Data modeling and metrics",
                title: "How we define a metric",
                lead: "Reports often disagree because each one answers a slightly different question. Writing the definition down ends the debate. Here is a sample.",
              }}
            />
            <dl className="mt-12 divide-y divide-white/[0.06] rounded-2xl border border-white/10 bg-[#0a0b0d]">
              {METRIC_SPEC.map((row) => (
                <div key={row.field} className="grid gap-1 px-5 py-4 md:grid-cols-[12rem_1fr] md:gap-6 md:px-7">
                  <dt className="text-sm font-medium text-white/90">{row.field}</dt>
                  <dd className="text-sm leading-relaxed text-white/65">{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className={`mt-8 ${body}`}>
              The “at least 90 days ago” rule is easy to miss. Without it, last week’s customers count as people who never
              came back, and the rate drops whenever you win new ones. It must apply to both halves of the formula: if
              recent customers who already bought twice are counted on top but not below, the rate looks too high.
            </p>
            <h3 className={h3Class}>One definition, used everywhere</h3>
            <p className={`mt-3 ${body}`}>
              The definition then becomes code in a shared layer, often called a semantic layer. Reports ask it for the
              metric instead of calculating their own version, so a change is made once. Below it sits a data model with
              events such as order lines in one table and descriptions such as product or date in others. Microsoft
              recommends this layout, a <Ext href="https://learn.microsoft.com/en-us/power-bi/guidance/star-schema">star schema</Ext>,
              for Power BI as well.
            </p>
            <p className={`mt-4 ${body}`}>
              Written definitions matter even more if people will ask an AI assistant about the numbers. In{" "}
              <Ext href="https://arxiv.org/abs/2604.25149">a 2026 benchmark of 100 questions</Ext>, three leading models
              answered about half correctly when they saw only the database structure, and about two thirds once they
              were also given a short document of definitions. That is a clear gain, and still one wrong answer in three,
              so the checks below apply to AI answers too.
            </p>
          </Section>

          <Section id="mistakes">
            <Header
              id="mistakes-heading"
              copy={{
                kicker: "Checking the logic",
                title: "Six ways a correct number leads to a wrong decision",
                lead: "Clean data and a correct formula are not enough. We check for these before a result reaches you. All figures are invented.",
              }}
            />
            <DataTable
              caption="Six common errors in data analysis, how each is misread and how to check for it"
              head={["Trap", "Example", "Tempting conclusion", "What we do"]}
              rows={MISTAKES.map((r) => ({ key: r.trap, cells: [r.trap, r.example, r.reading, r.check] }))}
            />
            <p className={`mt-8 ${body}`}>
              One more applies to nearly every project. Customers who use a feature may stay longer, but the feature may
              not be the reason: keen customers use more of everything. Past records can suggest a cause. Showing it
              normally takes a controlled test, and we say which of the two you are looking at.
            </p>
          </Section>

          <Section id="architecture">
            <Header
              id="architecture-heading"
              copy={{
                kicker: "Architecture",
                title: "What a data analytics solution is made of",
                lead: "Six layers, each with a clear job. Small projects may combine some of them in a single database.",
              }}
            />
            <ArchitectureDiagram />
            <p className={`mt-8 ${body}`}>
              The main design choice is where calculations live. If they sit inside each report, every new report can
              introduce a new version. If they sit in the middle layers, you can change the BI tool, add a mobile view or
              feed another system without working out the numbers again.
            </p>
          </Section>

          <Section id="freshness">
            <Header
              id="freshness-heading"
              copy={{
                kicker: "Real-time analytics",
                title: "Do you need real-time data analytics?",
                lead: "Ask what someone would do at 10:05 that could not wait until tomorrow. If there is no answer, a daily update is enough.",
              }}
            />
            <DataTable
              caption="Daily, hourly and real-time data analytics compared"
              head={["Data is current", "Suits", "How it works", "Cost and effort"]}
              rows={FRESHNESS.map((r) => ({ key: r.speed, cells: [r.speed, r.suits, r.how, r.cost] }))}
            />
            <p className={`mt-8 ${body}`}>
              Newer figures are also less finished. Today’s sales still include orders that will be canceled or
              returned, so a live total keeps moving after people have quoted it. We label such figures as provisional
              and use settled ones for comparisons.
            </p>
            <p className={`mt-4 ${body}`}>
              The tool sets limits too. Power BI aims to start a scheduled refresh within 15 minutes of its time slot,
              but{" "}
              <Ext href="https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh">a delay of up to an hour can occur</Ext>.
              Its DirectQuery mode avoids the wait by{" "}
              <Ext href="https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data">querying the source whenever a report does</Ext>,
              which puts that load on the source system. Processing events within seconds needs its own pipeline, which
              is <A href={DATA_ENGINEERING_PATH}>data engineering</A>.
            </p>
          </Section>

          <Section id="sources">
            <Header
              id="sources-heading"
              copy={{
                kicker: "Data analytics integration",
                title: "Data sources we connect, and what to watch for",
                lead: "Connecting is often the easy part. Each kind of system also has habits that can distort an analysis.",
              }}
            />
            <DataTable
              caption="Common data sources for analytics, what each provides and what can distort the analysis"
              head={["Source", "What it provides", "Watch for"]}
              rows={SOURCES.map((r) => ({
                key: r.source,
                cells: [
                  <span key="source">
                    {r.source}
                    {r.items.length > 0 && (
                      <span className="mt-1 block text-sm font-normal text-white/60">
                        Such as <LinkedList items={r.items} />
                      </span>
                    )}
                  </span>,
                  r.gives,
                  r.watch,
                ],
              }))}
            />
            <p className={`mt-8 ${body}`}>
              We connect through <A href={API_PATH}>APIs</A>, database copies or scheduled exports. For detailed website
              analysis, Google Analytics can send{" "}
              <Ext href="https://support.google.com/analytics/answer/9358801">raw event data to BigQuery</Ext>; standard
              properties are limited to one million events a day in the daily export.
            </p>
          </Section>

          <Section id="technology">
            <Header
              id="technology-heading"
              copy={{
                kicker: "Technology",
                title: "Data analytics tools, and when each one fits",
                lead: "The right set depends on what you already run, how much data you have, who needs access and what you want to spend each month.",
              }}
            />
            <DataTable
              caption="Data analytics technologies by role and when each is a good choice"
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
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              No project uses all of these. Named products are examples, not partnerships.
            </p>
          </Section>

          <Section id="governance">
            <Header
              id="governance-heading"
              copy={{
                kicker: "Governance and security",
                title: "Keeping analytics accurate, private and trusted",
                lead: "After a wrong report or two, people go back to their own spreadsheets. These six practices help keep their trust.",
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
              We can build the controls your policies require. Whether they satisfy a particular law or standard is for
              your legal or compliance team to confirm. Checks inside the pipelines themselves are covered under{" "}
              <A href={`${DATA_ENGINEERING_PATH}#quality`}>data quality engineering</A>.
            </p>
          </Section>

          <Section id="custom">
            <Header
              id="custom-heading"
              copy={{
                kicker: "Build or buy",
                title: "Custom analytics or an off-the-shelf tool?",
                lead: "Many businesses do not need a custom analytics platform. Good definitions in a standard BI tool solve more problems than new software does.",
              }}
            />
            <DataTable
              caption="Existing BI software, custom analytics applications and a mixed approach compared"
              head={["Option", "Choose it when", "Think twice when", "How you pay"]}
              rows={CUSTOM.map((r) => ({ key: r.option, cells: [r.option, r.choose, r.avoid, r.cost] }))}
            />
            <p className={`mt-8 ${body}`}>
              A sensible order is to prove the metrics in a BI tool, then build a custom view for the few that people act
              on every day. Our <A href={DASHBOARDS_PATH}>analytics dashboard development</A> page covers that
              interface, and the <A href={BI_PATH}>business intelligence</A> page covers reporting for managers.
            </p>
          </Section>

          <Section id="industries">
            <Header
              id="industries-heading"
              copy={{
                kicker: "By industry",
                title: "Data analytics examples by industry",
                lead: "These are typical questions, not client results. The last column is where analysis in that field usually goes wrong.",
              }}
            />
            <DataTable
              caption="Data analytics questions by industry and what needs care in each"
              head={["Industry", "A question worth asking", "What needs care"]}
              rows={INDUSTRIES.map((r) => ({ key: r.industry, cells: [<A key="link" href={r.link}>{r.industry}</A>, r.question, r.care] }))}
            />
            <h3 className={h3Class}>Analytics inside platforms we have built</h3>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {PROJECTS.map((p) => (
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

          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we work",
                title: "Our data analytics development process",
                lead: (
                  <>
                    We take one question all the way to a usable answer, then add the next. Our{" "}
                    <A href="/process">general process</A> covers milestones and approvals.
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
            <p className={`mt-3 ${body}`}>
              Nobody outside your company can settle what your numbers should mean. Projects slow down when these are
              missing:
            </p>
            <Bullets items={YOUR_PART} className="mt-5 max-w-3xl text-white/65" />
            <h3 className={h3Class}>What can go wrong after launch</h3>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {UPKEEP.map((x) => (
                <div key={x.title} className={`${s.cardBase} p-6`}>
                  <h4 className="font-medium text-white/90">{x.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{x.text}</p>
                </div>
              ))}
            </div>
            <p className={`mt-8 ${body}`}>
              After release, your team can run everything alone, or we can include it in{" "}
              <A href={SUPPORT_PATH}>maintenance and support</A>.
            </p>
          </Section>

          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budget",
                title: "What affects data analytics cost and timeline",
                lead: "The number of charts matters little. These factors matter more.",
              }}
            />
            <DataTable
              caption="Factors that lower or raise data analytics cost and time"
              head={["Factor", "Quicker and cheaper when", "Slower and costlier when"]}
              rows={COSTS.map((r) => ({ key: r.factor, cells: [r.factor, r.less, r.more] }))}
            />
            <p className={`mt-8 ${body}`}>
              Plan for running costs too: licenses, storage and computing, and someone’s time to keep definitions
              current. We do not publish fixed prices or promise a date before seeing sample data.
            </p>
          </Section>

          <Section id="choosing">
            <Header
              id="choosing-heading"
              copy={{
                kicker: "Why ClickMasters",
                title: "How to choose a data analytics company",
                lead: "Ask every provider these six questions, including us. Our answers are in the last column.",
              }}
            />
            <DataTable
              caption="Questions to ask a data analytics company, and ClickMasters’ answers"
              head={["Ask", "Why it matters", "Our answer"]}
              rows={CHOOSING.map((r) => ({ key: r.ask, cells: [r.ask, r.why, r.ours] }))}
            />
            <p className={`mt-8 ${body}`}>
              We also build software. If a question cannot be answered because your application never records the event,
              we can change the application.
            </p>
            <h3 className={h3Class}>Hire an analyst or use a data analytics company?</h3>
            <DataTable
              caption="Hiring an in-house analyst, using a data analytics company, or both"
              head={["Option", "Fits when", "Watch for"]}
              rows={STAFFING.map((r) => ({ key: r.option, cells: [r.option, r.fits, r.watch] }))}
            />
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
                  Start your data analytics project
                </h2>
                <p className={s.lead}>Choose a starting point, or describe the problem and we will suggest one.</p>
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
                  formId="data_analytics_project"
                  messageLabel="Which question can’t you answer today?"
                  messagePlaceholder="The question, and the systems that hold the data..."
                />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  Please do not send data files, passwords or customer records through this form. We use your
                  details to respond to your inquiry; see our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Data analytics FAQs" }} />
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
            <BarChart3 aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              What would you decide differently if you knew?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Send us that question. We will tell you whether your data can answer it, and what the smallest useful
              first step would be.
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

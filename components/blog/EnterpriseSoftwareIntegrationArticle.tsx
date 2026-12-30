// Blog article: Enterprise Software Integration
// (/blogs/enterprise-software-integration).
//
// A dedicated component rather than the generic markdown blog template, for
// the same reasons as CustomVsOffTheShelfArticle: the generic renderer drops
// paragraphs after lists, demotes headings and has no tables or table of
// contents. The post is still registered in content/blogs.ts for the blog
// index, the blog sitemap and "More articles" lists.
//
// Keyword ownership: this post targets the informational queries
// "enterprise software integration" and "enterprise application integration".
// The commercial queries ("enterprise software development company /
// services") and the service-page H2 "Enterprise system integration and data
// migration" stay with /software-development/enterprise-software-development.
// Research and audit: docs/SEO-BLOG-ENTERPRISE-SOFTWARE-INTEGRATION-2026-12.md
//
// Claims policy: no client names, results, statistics, prices or timelines.
// Examples are labelled illustrative. Technical claims link to primary sources.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { canonicalUrl, SITE_URL } from "@/lib/site";
import { REPLY_TIME_HOURS } from "@/lib/company";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { OnThisPage, type TocItem } from "@/components/services/OnThisPage";
import { Header as SectionHeader, Section, Table, rowHead, td, wrap } from "@/components/services/ServicePageParts";
import { A, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const ARTICLE_PATH = "/blogs/enterprise-software-integration";
const SERVICE_PATH = "/software-development/enterprise-software-development";

const TITLE = "Enterprise Software Integration: A Practical Business Guide";
const DESCRIPTION =
  "How enterprise software integration connects ERP, CRM, HR and finance systems: methods, architecture, data ownership, security and legacy systems.";
const H1 = "Enterprise Software Integration: How to Connect ERP, CRM, HR, and Other Business Systems";
export const PUBLISHED = "2026-12-23";
const MODIFIED = "2026-12-23";
const READ_TIME = "17 min read";

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blogs" },
  { name: "Enterprise Software Integration", path: ARTICLE_PATH },
];

const TOC: TocItem[] = [
  { id: "what-is", label: "What integration is" },
  { id: "why", label: "Why businesses need it" },
  { id: "systems", label: "Systems that connect" },
  { id: "methods", label: "Integration methods" },
  { id: "architecture", label: "Choosing an architecture" },
  { id: "erp-crm", label: "How ERP and CRM integrate" },
  { id: "data", label: "Data consistency" },
  { id: "security", label: "Security and governance" },
  { id: "legacy", label: "Legacy systems" },
  { id: "challenges", label: "Common challenges" },
  { id: "process", label: "Integration process" },
  { id: "cost", label: "Cost drivers" },
  { id: "custom", label: "When to build custom" },
  { id: "faq", label: "FAQs" },
  { id: "next", label: "Next steps" },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader {...props} toc={TOC} />;
}

/** External link with the article's link styling. */
function X({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 hover:text-white" target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const KINDS: [string, string][] = [
  ["Data integration", "Getting the same facts into several places: customer, product or employee records kept consistent, or data combined into a warehouse for reporting."],
  ["Application integration", "One application calling another while work is happening, such as a CRM asking the ERP for a customer's credit status before a quote is sent."],
  ["Process integration", "A business process that runs across systems, such as order-to-cash or hire-to-retire, coordinated so each step starts when the previous one finishes."],
  ["API integration", "The mechanism, not the goal: connecting systems through their application programming interfaces. Most modern integration uses APIs somewhere."],
  ["Enterprise application integration (EAI)", "The established name for the discipline as a whole: the architecture, middleware and practices used to connect an organization's applications."],
];

const SYSTEMS: { pair: string; flow: string }[] = [
  { pair: "CRM ↔ ERP", flow: "Won deals become customers and sales orders; order status, invoices and balances return to sales." },
  { pair: "HR ↔ payroll and identity", flow: "A new hire, role change or leaver in the HR system updates payroll and creates, changes or removes accounts in the identity platform." },
  { pair: "ERP ↔ finance and banking", flow: "Invoices, payments and journal entries reach the general ledger; bank files are reconciled against expected payments." },
  { pair: "ERP ↔ inventory and warehouse", flow: "Orders reserve stock; the warehouse confirms picks, shipments and returns." },
  { pair: "ERP ↔ supply chain and suppliers", flow: "Purchase orders, confirmations, advance shipping notices and supplier invoices, often over EDI." },
  { pair: "Portals ↔ core systems", flow: "Customers, vendors or partners see their own orders, documents and statements without staff re-keying them." },
  { pair: "All systems → reporting", flow: "A data warehouse or BI platform receives governed copies of data so every report uses the same definitions." },
];

const METHODS: { method: string; how: string; fits: string; watch: string }[] = [
  { method: "Direct API calls", how: "One system calls another's REST, SOAP or GraphQL API", fits: "Real-time lookups and updates between a few systems with good APIs", watch: "Rate limits, versioning, timeouts and retries that create duplicates" },
  { method: "Middleware or integration platform", how: "A layer between systems handles mapping, routing, retries and monitoring", fits: "Several systems and flows that need one place to operate and observe them", watch: "Logic piling up in the middle; it becomes a system you must maintain" },
  { method: "Event-driven integration", how: "Systems publish events (\"order placed\") to a broker; interested systems subscribe", fits: "Many consumers reacting to the same change; loose coupling between teams", watch: "Duplicates, ordering, eventual consistency and harder end-to-end tracing" },
  { method: "Message queues", how: "Work is placed on a queue and processed by consumers at their own pace", fits: "Absorbing load spikes and slow back-end systems such as ERP posting", watch: "Poison messages, queue depth and dead-letter handling" },
  { method: "Batch / ETL", how: "Scheduled jobs extract, transform and load data in bulk", fits: "Reporting, data warehouses and systems that only accept bulk loads", watch: "Latency, partial failures and reconciling totals after each run" },
  { method: "File-based (SFTP, EDI)", how: "Files exchanged on a schedule in agreed formats", fits: "Banks, trading partners and legacy systems that support nothing else", watch: "File validation, duplicates, missing files and manual re-runs" },
  { method: "iPaaS", how: "A cloud integration platform with prebuilt connectors and visual mapping", fits: "Standard SaaS-to-SaaS flows that a business team can maintain", watch: "Per-task or volume pricing, connector limits and logic held in a vendor tool" },
];

const ARCHITECTURES: { name: string; shape: string; fits: string; risk: string }[] = [
  { name: "Point-to-point", shape: "Each pair of systems connected directly", fits: "Two or three systems and a handful of flows", risk: "Connections grow quickly with each new system; no single place to monitor" },
  { name: "Hub-and-spoke", shape: "Every system connects once to a central hub", fits: "A growing number of systems that exchange similar data", risk: "The hub is a central dependency and must be made resilient" },
  { name: "Enterprise service bus", shape: "A shared bus with mediation, transformation and routing", fits: "Heterogeneous, protocol-heavy estates with central governance", risk: "Heavy platform and team; business logic accumulating in the bus" },
  { name: "Event-driven", shape: "Producers publish events; consumers subscribe independently", fits: "Many systems reacting to the same business events", risk: "Eventual consistency and duplicate or out-of-order events must be designed for" },
  { name: "API-led", shape: "Layers of reusable APIs (a model popularised by MuleSoft): system APIs expose core systems, process APIs combine them, experience APIs serve specific apps", fits: "Organizations reusing the same core data across many channels", risk: "Too many thin layers, and governance overhead for each API" },
  { name: "Hybrid", shape: "A mix chosen per flow: APIs for lookups, events for changes, batch for reporting", fits: "Most real enterprise estates", risk: "Needs clear standards so the mix stays deliberate rather than accidental" },
];

const OWNERSHIP: { data: string; owner: string; direction: string }[] = [
  { data: "Leads, contacts and opportunities", owner: "CRM", direction: "Stay in CRM; only won deals move on" },
  { data: "Customer account: legal name, billing address, tax details, credit terms", owner: "ERP, once the account is approved", direction: "ERP → CRM, read-only in CRM" },
  { data: "Products and price lists", owner: "ERP (or a product information system)", direction: "ERP → CRM for quoting" },
  { data: "Sales orders, once submitted", owner: "ERP", direction: "Status ERP → CRM" },
  { data: "Invoices, payments and balances", owner: "ERP / finance", direction: "Summary ERP → CRM" },
  { data: "Stock availability", owner: "ERP or warehouse system", direction: "Read on demand through an API, not copied" },
  { data: "Employees, roles and managers", owner: "HR system", direction: "HR → identity platform, payroll and approval routing" },
];

const ERP_CRM_FLOW: { system: string; text: string }[] = [
  { system: "CRM", text: "A lead is captured and qualified. Nothing reaches the ERP yet: most leads never become customers." },
  { system: "CRM", text: "Sales wins the deal. A conversion request with the agreed customer details and the order is sent to the integration layer." },
  { system: "Integration", text: "The request is validated: required fields, tax details, a duplicate check against existing customers. Failures go to a review queue, not into the ERP." },
  { system: "ERP", text: "Finance approves the account and credit terms. The ERP creates the customer and the sales order, then handles fulfilment, invoicing and revenue." },
  { system: "CRM", text: "The ERP customer number, order status, invoices and outstanding balance appear in CRM so sales and service see the same picture." },
  { system: "Reporting", text: "The data warehouse receives both systems' data, joined on the shared customer identifier, so pipeline and revenue reports agree." },
];

const CHALLENGES: { challenge: string; mitigation: string }[] = [
  { challenge: "Incompatible data formats and models", mitigation: "A documented canonical model for shared entities and explicit field mappings, reviewed by the data owners" },
  { challenge: "Poor or missing API documentation", mitigation: "Test against a sandbox early; write an OpenAPI description of what you discover and agree it with the vendor" },
  { challenge: "Legacy systems without APIs", mitigation: "Adapters, change data capture or file exports, behind a layer that hides them from new systems" },
  { challenge: "Authentication complexity", mitigation: "One pattern per integration type, service accounts per integration and secrets held in a vault" },
  { challenge: "Poor data quality", mitigation: "Profile and clean data before go-live; validate on entry so bad records are rejected, not copied" },
  { challenge: "Real-time expectations", mitigation: "Agree per flow how fresh the data must be; many flows are fine with minutes, and batch is usually cheaper" },
  { challenge: "Network failures and timeouts", mitigation: "Retries with backoff and limits, timeouts on every call and a dead-letter queue for what still fails" },
  { challenge: "Duplicate or out-of-order events", mitigation: "Idempotent consumers keyed on a message or business ID; version numbers or timestamps for ordering" },
  { challenge: "Silent failures", mitigation: "Monitoring of flow volumes and error rates, alerts with an owner, and a correlation ID across systems" },
  { challenge: "Vendor limits and plan tiers", mitigation: "Confirm API quotas, bulk endpoints and licence terms for integration users before design is fixed" },
  { challenge: "Change management", mitigation: "Versioned interfaces, contract tests and notice periods when a connected system changes" },
  { challenge: "Ownership gaps between departments", mitigation: "A named business owner for each data domain and a technical owner for each integration" },
];

const PROCESS: { step: string; validate: string }[] = [
  { step: "Stakeholder and requirements discovery", validate: "Which processes break today, who feels it and what better looks like, in measurable terms" },
  { step: "Existing system inventory", validate: "Every system, its owner, version, hosting, API or export options, limits and licence terms" },
  { step: "Integration and data-flow mapping", validate: "Each flow: trigger, data, direction, frequency, volume and what happens when it fails" },
  { step: "Data ownership definition", validate: "One system of record per data element, signed off by the business owner" },
  { step: "Architecture selection", validate: "Pattern per flow, justified against latency, volume, governance and the team that will run it" },
  { step: "Security and governance planning", validate: "Authentication, scopes, secrets, logging, retention and who approves new integrations" },
  { step: "Proof of concept where useful", validate: "The riskiest connection proven first: an undocumented API, a legacy system or a volume limit" },
  { step: "Incremental implementation", validate: "One flow at a time to production, rather than everything at once" },
  { step: "Integration testing", validate: "Contract tests, end-to-end tests with realistic data, failure and retry scenarios, load at expected peaks" },
  { step: "Data reconciliation", validate: "Counts, totals and samples match between systems after migration and after the first live runs" },
  { step: "Monitoring and production rollout", validate: "Dashboards, alerts with owners, runbooks and a rollback plan before switching on" },
  { step: "Ongoing maintenance", validate: "Vendor API changes, credential rotation, failed-message handling and periodic access reviews" },
];

const COST_DRIVERS: [string, string][] = [
  ["Number of systems and flows", "Each flow needs mapping, error handling, testing and monitoring. Flows, not systems, are the better unit of estimate."],
  ["API availability and quality", "A documented API with bulk endpoints is far cheaper to integrate than a system that only exports files or has no interface at all."],
  ["Data volume and freshness", "Real-time synchronization usually costs more to build and run than an hourly or nightly batch. Pay for it only where the business needs it."],
  ["Complexity of business rules", "Transformations, approvals, conditional routing and conflict rules account for much of the effort."],
  ["Legacy technology", "Older protocols, undocumented schemas and systems that cannot be changed add adapter work and testing."],
  ["Security and governance", "Identity integration, audit logging, data protection reviews and approval processes are real work, not an afterthought."],
  ["Data migration and testing", "Cleaning, mapping and reconciling historical data is often underestimated."],
  ["Platform and running costs", "iPaaS or middleware subscriptions, plan tiers needed for API access, and the monitoring, failed-message handling and upgrade work that continues after launch."],
];

const FAQS = [
  {
    question: "What is enterprise software integration?",
    answer:
      "Connecting business applications such as ERP, CRM, HR, finance and warehouse systems so they share accurate data and coordinate processes. It covers the methods (APIs, events, middleware, batch and files), the architecture that organizes them, and the rules for data ownership, security and monitoring.",
  },
  {
    question: "What is the difference between system integration and API integration?",
    answer:
      "System integration is the goal: making separate systems work together. API integration is one way to achieve it. A project may also use events, queues, batch jobs or files where APIs are missing or unsuitable.",
  },
  {
    question: "Do we need an ESB, or is an API gateway enough?",
    answer:
      "They do different jobs. An API gateway controls access to APIs: authentication, rate limits, routing and usage data. An ESB or integration platform transforms, orchestrates and queues messages between systems. Many organizations need a gateway for the APIs they expose and something lighter than an ESB, such as an integration platform or event broker, for flows between systems.",
  },
  {
    question: "What is enterprise application integration (EAI)?",
    answer:
      "The established name for connecting an organization's applications through shared architecture and middleware rather than one-off connections, using patterns such as hub-and-spoke, ESB, messaging, events and API-led designs.",
  },
  {
    question: "What is middleware in enterprise integration?",
    answer:
      "Software between applications that handles transformation, routing, retries, queuing and monitoring so each connection does not have to. Integration platforms, ESBs, message brokers and iPaaS products are all middleware.",
  },
  {
    question: "Who should own integrations after launch?",
    answer:
      "Two owners: a technical owner who runs each integration, watches alerts and clears failed messages, and a business owner for each data domain who decides the rules. Without both, failures sit in a dead-letter queue until someone notices the numbers are wrong.",
  },
  {
    question: "How do we test integrations before go-live?",
    answer:
      "Contract tests against each API's description, end-to-end tests in sandboxes with realistic and messy data, failure tests (timeouts, duplicate and out-of-order messages, a system offline), load tests at expected peaks, and a reconciliation run that compares results between systems before switching on.",
  },
  {
    question: "How long does enterprise software integration take?",
    answer:
      "It depends on the number of flows, API quality, data migration and how quickly ownership decisions are made. A discovery and inventory phase is the only reliable basis for a timeline.",
  },
  {
    question: "Is custom integration better than prebuilt connectors?",
    answer:
      "Not in general. Connectors usually suit standard SaaS-to-SaaS flows; custom integration suits complex rules, proprietary systems, high volumes or a long-term platform. Many organizations use both. See [iPaaS vs custom integration](/resources/digital-transformation/integration-middleware-ipaas-vs-custom).",
  },
  {
    question: "How do you secure enterprise application integrations?",
    answer:
      "Authenticate every caller, authorize each request down to the record, give each integration least-privilege credentials kept in a vault, encrypt data in transit and at rest, rate-limit APIs and monitor activity. HTTPS alone does not decide who may read which record.",
  },
];

const RELATED_READING: LinkItem[] = [
  { label: "iPaaS vs custom integration", href: "/resources/digital-transformation/integration-middleware-ipaas-vs-custom" },
  { label: "API-first development for web apps", href: "/blogs/api-first-development" },
  { label: "API versioning strategies", href: "/resources/software-engineering/api-versioning-strategies" },
  { label: "Background jobs and queues", href: "/resources/software-engineering/background-jobs-queues" },
  { label: "HL7 and FHIR integration primer", href: "/resources/industry-insights/hl7-fhir-integration-primer" },
  { label: "Migrating spreadsheets to custom software", href: "/blogs/migrating-spreadsheets-to-custom-software" },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Software development services", href: "/software-development" },
  { label: "API development and integration", href: "/web-development/api-development" },
  { label: "ERP development", href: "/solutions/erp-development" },
  { label: "CRM development", href: "/solutions/crm-development" },
  { label: "Data migration services", href: "/services/data-migration" },
  { label: "Software architecture consulting", href: "/software-development/software-architecture-consulting" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const enterpriseIntegrationMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(ARTICLE_PATH) },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  authors: [{ name: "ClickMasters", url: `${SITE_URL}/` }],
  openGraph: {
    type: "article",
    url: canonicalUrl(ARTICLE_PATH),
    siteName: "ClickMasters",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    publishedTime: PUBLISHED,
    modifiedTime: MODIFIED,
    authors: ["ClickMasters"],
    section: "Enterprise Software",
    tags: ["Enterprise software integration", "Enterprise application integration", "ERP integration", "CRM integration", "Integration architecture"],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

function JsonLd() {
  const url = canonicalUrl(ARTICLE_PATH);
  // BlogPosting + BreadcrumbList. No FAQPage: FAQ rich results are limited to
  // government and health sites, and the rest of the site follows that rule.
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      websiteJsonLd(),
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: H1,
        description: DESCRIPTION,
        url,
        mainEntityOfPage: url,
        image: { "@type": "ImageObject", url: `${url}/opengraph-image`, width: 1200, height: 630 },
        datePublished: PUBLISHED,
        dateModified: MODIFIED,
        inLanguage: "en-US",
        author: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "ClickMasters", url: `${SITE_URL}/` },
        publisher: { "@id": ORGANIZATION_ID },
        isPartOf: { "@id": WEBSITE_ID },
        articleSection: "Enterprise Software",
        keywords: ["enterprise software integration", "enterprise application integration", "ERP and CRM integration", "enterprise integration architecture", "legacy system integration"],
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      { ...breadcrumbJsonLd(CRUMBS), "@id": `${url}#breadcrumb` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

/* ------------------------------------------------------------------ */
/* Page pieces                                                         */
/* ------------------------------------------------------------------ */

const prose = "mt-5 max-w-3xl text-base leading-relaxed text-white/65";
const strong = "font-medium text-white/85";

function Points({ items }: { items: [string, string][] }) {
  return (
    <dl className="mt-10 grid gap-4 md:grid-cols-2">
      {items.map(([title, body]) => (
        <div key={title} className={`${s.cardBase} p-6`}>
          <dt className="font-medium text-white/90">{title}</dt>
          <dd className="mt-2 text-sm leading-relaxed text-white/60">{body}</dd>
        </div>
      ))}
    </dl>
  );
}

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-5 max-w-3xl space-y-3 text-base leading-relaxed text-white/65">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/70" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Six systems on a circle (viewBox 240×200). */
const NODES = ["ERP", "CRM", "HR", "Finance", "WMS", "BI"].map((label, i) => {
  const angle = ((-90 + i * 60) * Math.PI) / 180;
  return { label, x: 120 + 78 * Math.cos(angle), y: 100 + 74 * Math.sin(angle) };
});

function TopologyPanel({ mode }: { mode: "mesh" | "hub" }) {
  const lines: [number, number, number, number][] = [];
  if (mode === "mesh") {
    for (let a = 0; a < NODES.length; a++)
      for (let b = a + 1; b < NODES.length; b++) lines.push([NODES[a].x, NODES[a].y, NODES[b].x, NODES[b].y]);
  } else {
    for (const n of NODES) lines.push([120, 100, n.x, n.y]);
  }
  const title = mode === "mesh" ? "Point-to-point: 15 connections" : "Hub-and-spoke: 6 connections";
  return (
    <div className={`${s.cardBase} p-5`}>
      <p className="text-sm font-medium text-white/85">{title}</p>
      <svg viewBox="0 0 240 200" role="img" aria-label={`${title} between six systems: ERP, CRM, HR, Finance, WMS and BI`} className="mt-3 w-full">
        {lines.map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(103,232,249,0.45)" strokeWidth={1.2} />
        ))}
        {mode === "hub" && (
          <g>
            <circle cx={120} cy={100} r={20} fill="#0b2530" stroke="rgba(103,232,249,0.8)" />
            <text x={120} y={103.5} textAnchor="middle" fontSize={10} fill="#cffafe">Hub</text>
          </g>
        )}
        {NODES.map((n) => (
          <g key={n.label}>
            <circle cx={n.x} cy={n.y} r={19} fill="#0a0f14" stroke="rgba(255,255,255,0.35)" />
            <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize={n.label.length > 4 ? 8.5 : 10} fill="#e5e7eb">
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function EnterpriseSoftwareIntegrationArticle() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#050505] text-white">
      <JsonLd />

      {/* Hero */}
      <header className="relative overflow-hidden pb-16 pt-32 md:pt-36">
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
          <p className={s.eyebrow}>Blog · Enterprise software</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight md:text-[3.2rem]">{H1}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-white/65">
            Enterprise software integration connects ERP, CRM, HR, finance and other business systems so they share
            accurate data and hand work to each other automatically. Without it, sales closes a deal in the CRM and
            someone retypes the customer into the ERP, IT creates accounts from an HR email, and finance finds mismatched
            invoices at month end. This guide explains the methods, how to choose an architecture, who should own which
            data, and how to keep integrations secure and reliable.
          </p>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/55">
            <span>By the ClickMasters team</span>
            <span aria-hidden="true">·</span>
            <span>
              Published <time dateTime={PUBLISHED}>23 December 2026</time>
            </span>
            <span aria-hidden="true">·</span>
            <span>{READ_TIME}</span>
          </p>
        </div>
      </header>

      {/* Body */}
      <div className={`${wrap} xl:grid xl:grid-cols-[minmax(0,1fr)_17rem] xl:gap-12`}>
        <aside aria-label="Table of contents" className="hidden pt-20 xl:order-2 xl:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <OnThisPage items={TOC} />
          </div>
        </aside>
        <article className="min-w-0 xl:order-1">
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

          {/* What is */}
          <Section id="what-is">
            <Header
              id="what-is-heading"
              copy={{
                kicker: "Definition",
                title: "What is enterprise software integration (EAI)?",
                lead: "Enterprise software integration, also called enterprise application integration (EAI), is the practice of connecting an organization's business applications so data moves between them accurately and processes continue across them without manual hand-offs. It is less about any single connection than about the rules every connection follows.",
              }}
            />
            <p className={prose}>
              Several related terms are used, sometimes interchangeably. They describe different layers of the same work:
            </p>
            <Points items={KINDS} />
          </Section>

          {/* Why */}
          <Section id="why">
            <Header
              id="why-heading"
              copy={{
                kicker: "The business case",
                title: "Why disconnected business systems hold a business back",
                lead: "Each department usually chooses the best system for its own work. The problems appear between the systems.",
              }}
            />
            <List
              items={[
                <><strong className={strong}>Data silos.</strong> Customer, product and employee facts live in several systems, and nobody is sure which copy is right.</>,
                <><strong className={strong}>Duplicate records and repeated entry.</strong> The same customer is typed into three systems, each slightly differently.</>,
                <><strong className={strong}>Manual reconciliation.</strong> Staff compare exports in spreadsheets to find mismatches between orders, invoices and payments.</>,
                <><strong className={strong}>Delayed reporting.</strong> Management reports are assembled by hand, so decisions are made on last month&rsquo;s numbers.</>,
                <><strong className={strong}>Disconnected approvals.</strong> A process that spans departments stalls in email between systems.</>,
                <><strong className={strong}>Inconsistent customer experience.</strong> Sales cannot see an overdue invoice; service cannot see what was promised.</>,
                <><strong className={strong}>Access risk.</strong> When HR and identity systems are not connected, leavers can keep accounts they should no longer have.</>,
              ]}
            />
            <p className={prose}>
              Integration does not fix bad processes or bad data on its own. It makes the agreed process run the same way
              every time, which is why the ownership and validation rules later in this guide matter as much as the
              technology.
            </p>
          </Section>

          {/* Systems */}
          <Section id="systems">
            <Header
              id="systems-heading"
              copy={{
                kicker: "Scope",
                title: "Common enterprise systems that need to work together",
                lead: "Typical integration flows in a mid-sized or large organization. Your landscape will differ, but most of these pairs appear somewhere.",
              }}
            />
            <Table caption="Common enterprise system pairs and the data or work that flows between them" minWidth="min-w-[640px]" head={["Systems", "What flows between them"]}>
              {SYSTEMS.map((r) => (
                <tr key={r.pair}>
                  <th scope="row" className={rowHead}>{r.pair}</th>
                  <td className={td}>{r.flow}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-3 text-xs text-white/50 md:hidden">Scroll the table sideways to see all columns.</p>
            <p className={prose}>
              Identity and access management sits underneath all of them: employees should sign in once through single
              sign-on, and their access should follow their role in the HR system rather than a ticket queue.
            </p>
          </Section>

          {/* Methods */}
          <Section id="methods">
            <Header
              id="methods-heading"
              copy={{
                kicker: "Methods",
                title: "Integration methods compared",
                lead: "No method is best in general. Most organizations use several, chosen per flow.",
              }}
            />
            <Table caption="Enterprise integration methods: how each works, where it fits and what to watch for" minWidth="min-w-[820px]" head={["Method", "How it works", "Good fit", "Watch for"]}>
              {METHODS.map((r) => (
                <tr key={r.method}>
                  <th scope="row" className={rowHead}>{r.method}</th>
                  <td className={td}>{r.how}</td>
                  <td className={td}>{r.fits}</td>
                  <td className={td}>{r.watch}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-3 text-xs text-white/50 md:hidden">Scroll the table sideways to see all columns.</p>
            <h3 className="mt-12 text-lg font-medium tracking-tight">APIs and middleware are not alternatives</h3>
            <p className={prose}>
              An API is an interface a system exposes. Middleware sits between systems and uses those interfaces, adding
              mapping, routing, queuing, retries and monitoring. The choice is about where integration logic lives and who
              operates it, not whether APIs are used. Describing each API with the{" "}
              <X href="https://spec.openapis.org/oas/latest.html">OpenAPI Specification</X> helps either way.
            </p>
            <h3 className="mt-10 text-lg font-medium tracking-tight">Synchronous or asynchronous</h3>
            <p className={prose}>
              A synchronous caller waits for the answer, which suits lookups such as a price or credit check. An
              asynchronous sender hands over a message and carries on, so a slow ERP cannot block users, but the systems
              are only eventually consistent and must handle messages that arrive twice, late or out of order.
            </p>
          </Section>

          {/* Architecture */}
          <Section id="architecture">
            <Header
              id="architecture-heading"
              copy={{
                kicker: "Architecture",
                title: "Choosing the right enterprise integration architecture",
                lead: "Architecture decides how the methods fit together as the number of systems grows.",
              }}
            />
            <figure className="mt-10">
              <div className="grid gap-4 sm:grid-cols-2">
                <TopologyPanel mode="mesh" />
                <TopologyPanel mode="hub" />
              </div>
              <figcaption className="mt-3 max-w-3xl text-xs leading-relaxed text-white/55">
                Connecting every pair of n systems directly needs n(n−1)/2 connections: 15 for six systems, 45 for ten.
                A hub needs one connection per system, if each pair shares one two-way link. The hub saves mappings only when every system maps to a shared canonical model; otherwise the pairwise transformations move into the hub.
              </figcaption>
            </figure>
            <Table caption="Enterprise integration architectures compared" minWidth="min-w-[760px]" head={["Architecture", "Shape", "Fits when", "Main risk"]}>
              {ARCHITECTURES.map((r) => (
                <tr key={r.name}>
                  <th scope="row" className={rowHead}>{r.name}</th>
                  <td className={td}>{r.shape}</td>
                  <td className={td}>{r.fits}</td>
                  <td className={td}>{r.risk}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-3 text-xs text-white/50 md:hidden">Scroll the table sideways to see all columns.</p>
            <h3 className="mt-12 text-lg font-medium tracking-tight">What should drive the choice</h3>
            <List
              items={[
                <><strong className={strong}>System count and growth.</strong> Point-to-point is reasonable for two or three systems and becomes hard to govern beyond that.</>,
                <><strong className={strong}>Latency.</strong> Seconds, minutes or overnight? Only pay for real-time where a business decision depends on it.</>,
                <><strong className={strong}>Volume.</strong> High volumes favour queues, events and bulk APIs, and can make per-task pricing expensive.</>,
                <><strong className={strong}>Governance.</strong> Regulated data and audit requirements favour fewer, centrally observed paths.</>,
                <><strong className={strong}>Operating capability.</strong> An event broker or ESB needs people who can run it. A simpler design your team can operate beats a sophisticated one it cannot.</>,
              ]}
            />
            <p className={prose}>
              The{" "}
              <X href="https://www.enterpriseintegrationpatterns.com/">Enterprise Integration Patterns</X> catalogue
              documents 65 messaging patterns, and Microsoft&rsquo;s guide to the{" "}
              <X href="https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven">event-driven architecture style</X>{" "}
              covers its trade-offs. Record significant choices in an{" "}
              <A href="/resources/architecture/architecture-decision-records">architecture decision record</A> for whoever
              maintains the integration later.
            </p>
          </Section>

          {/* ERP-CRM */}
          <Section id="erp-crm">
            <Header
              id="erp-crm-heading"
              copy={{
                kicker: "Worked example",
                title: "How ERP and CRM integration works",
                lead: "An illustrative lead-to-cash flow, not a specific client project. The point is that each step has one system in charge.",
              }}
            />
            <ol className="mt-10 grid max-w-3xl gap-3">
              {ERP_CRM_FLOW.map((x, i) => (
                <li key={i} className={`${s.cardBase} flex gap-4 p-5`}>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-xs text-cyan-200">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300/80">{x.system}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/70">{x.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h3 className="mt-12 text-lg font-medium tracking-tight">Who owns which data</h3>
            <p className={prose}>
              Each data element needs one system of record: the only place it is created or changed. Other systems receive
              copies or read it on demand. An example split:
            </p>
            <Table caption="Example system-of-record split for ERP, CRM and HR data" minWidth="min-w-[680px]" head={["Data", "System of record", "How it flows"]}>
              {OWNERSHIP.map((r) => (
                <tr key={r.data}>
                  <th scope="row" className={rowHead}>{r.data}</th>
                  <td className={td}>{r.owner}</td>
                  <td className={td}>{r.direction}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-3 text-xs text-white/50 md:hidden">Scroll the table sideways to see all columns.</p>
            <p className={prose}>
              Resist synchronizing every field in both directions. Two-way sync of the same field means two systems can
              change it at once, and then you need conflict rules that someone must maintain. Most fields should flow one
              way, and many should not be copied at all.
            </p>
            <p className={prose}>
              The same rule applies when customers or suppliers see this data in a portal. Our guide to{" "}
              <A href="/blogs/enterprise-web-portal-development">building an enterprise web portal</A>{" "}follows one credit request from
              approval to the ERP, including what happens when the ERP&rsquo;s reply is lost.
            </p>
          </Section>

          {/* Data */}
          <Section id="data">
            <Header
              id="data-heading"
              copy={{
                kicker: "Data",
                title: "Keeping data consistent across systems",
                lead: "A successful integration is not one that moves data. It is one where the data is still right after retries, outages and a year of changes.",
              }}
            />
            <List
              items={[
                <><strong className={strong}>Mapping and transformation.</strong> Fields, codes and units are translated between systems, with a written rule for every value that does not map cleanly.</>,
                <><strong className={strong}>Validation.</strong> Required fields, formats and references are checked before a record is written. Invalid records go to a review queue instead of spreading.</>,
                <><strong className={strong}>Duplicate detection.</strong> Matching rules (tax number, email, normalized name and address) are applied before creating a customer or supplier.</>,
                <><strong className={strong}>Idempotency.</strong> Every write carries a unique key so a retried request updates the same record rather than creating a second order. See{" "}<A href="/resources/software-engineering/idempotency-in-apis">idempotency in APIs</A>.</>,
                <><strong className={strong}>Conflict resolution.</strong> Where two systems can change the same data, the rule (owner wins, latest wins, manual review) is agreed in advance.</>,
                <><strong className={strong}>Reconciliation.</strong> Scheduled checks compare counts and totals between systems and report differences to a named owner.</>,
                <><strong className={strong}>Auditability.</strong> Each change records which integration made it, when and from which source message.</>,
              ]}
            />
            <h3 className="mt-12 text-lg font-medium tracking-tight">Delivery is not the same as processing exactly once</h3>
            <p className={prose}>
              Many messaging services deliver at least once, so a message can arrive twice; Amazon&rsquo;s documentation for{" "}
              <X href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html">SQS standard queues</X>{" "}
              tells developers to make applications idempotent for this reason. Exactly-once delivery, where offered, comes
              with conditions:{" "}
              <X href="https://docs.cloud.google.com/pubsub/docs/exactly-once-delivery">Google Cloud Pub/Sub</X> limits it
              to pull subscriptions within a cloud region. Even then, the ERP posts an invoice once only if the
              consumer&rsquo;s write is idempotent. Two related techniques: a{" "}
              <strong className={strong}>transactional outbox</strong> records an event in the same database transaction
              as the change, so neither is lost without the other (its relay can still publish twice, so consumers stay idempotent), and{" "}
              <strong className={strong}>compensating actions</strong> reverse already-committed steps with a new business action, such as a credit note or a cancellation, when a later step fails, because
              there is usually no transaction spanning the ERP and the CRM.
            </p>
            <h3 className="mt-10 text-lg font-medium tracking-tight">Replication is not master data management</h3>
            <p className={prose}>
              Copying customer records between systems is replication. Master data management decides which record is the
              trusted one, how duplicates are matched and merged, and who approves changes. If several systems create
              customers today, that governance has to exist before integration, or the integration will copy the
              confusion faster. Moving historical data is its own project; see{" "}
              <A href="/resources/digital-transformation/data-migration-planning">data migration planning</A>.
            </p>
          </Section>

          {/* Security */}
          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Security and governance",
                title: "Security and governance in enterprise integration",
                lead: "Integrations hold some of the most powerful credentials in an organization, because they read and write across systems without a person watching.",
              }}
            />
            <List
              items={[
                <><strong className={strong}>Authentication is not authorization.</strong> Authentication establishes who is calling; authorization decides what that caller may do. Broken object level authorization, where a caller can reach records it should not, is the first risk in the{" "}<X href="https://api-security.owasp.org/editions/2023/en/0x11-t10">OWASP API Security Top 10 (2023)</X>.</>,
                <><strong className={strong}>OAuth 2.0 for scoped, token-based access.</strong>{" "}<X href="https://www.rfc-editor.org/rfc/rfc6749">OAuth 2.0</X> is an authorization framework that grants limited access through tokens and scopes. Flows acting for a user use the authorization code grant; service-to-service integrations, where no user is involved, use the client credentials grant. Follow the current{" "}<X href="https://www.rfc-editor.org/rfc/rfc9700">OAuth 2.0 Security Best Current Practice</X>.{" "}<X href="https://openid.net/developers/how-connect-works/">OpenID Connect</X> adds authentication of users on top of OAuth 2.0.</>,
                <><strong className={strong}>API keys are bearer secrets.</strong> A key identifies a client but does not prove who is holding it, so anyone with the key can use it. Scope keys narrowly, rotate them and never embed them in code.</>,
                <><strong className={strong}>Secrets management.</strong> Keep credentials in a vault with rotation and access logging, as the{" "}<X href="https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html">OWASP Secrets Management Cheat Sheet</X> recommends. More in{" "}<A href="/resources/cloud-devops/managing-secrets">managing secrets</A>.</>,
                <><strong className={strong}>Least privilege per integration.</strong> One service account per integration, with only the permissions that flow needs, so a compromise or bug is contained.</>,
                <><strong className={strong}>SSO and identity federation for people.</strong> Users sign in through your identity provider over SAML 2.0 or OpenID Connect, and role-based access follows their role in the HR system.</>,
                <><strong className={strong}>Encryption and retention.</strong> Encrypt data in transit and at rest, including queues, staging files and logs, which often hold full payloads with personal data, and delete them on a set schedule.</>,
                <><strong className={strong}>Rate limits and network controls.</strong> Limit request rates and payload sizes, restrict which networks reach integration endpoints, and treat data from other APIs as untrusted input.</>,
                <><strong className={strong}>Audit logs, monitoring and alerting.</strong> Record who and what changed data, watch for unusual volumes or failures, and route alerts to an owner. See{" "}<A href="/resources/architecture/designing-for-auditability">designing for auditability</A>.</>,
              ]}
            />
            <p className={prose}>
              HTTPS protects data on the wire, and an API gateway can enforce authentication and rate limits, but neither
              decides whether a given caller should see a given record. NIST&rsquo;s{" "}
              <X href="https://csrc.nist.gov/pubs/sp/800/228/upd1/final">SP 800-228, Guidelines for API Protection for Cloud-Native Systems</X>{" "}
              is a useful checklist for the controls around enterprise APIs.
            </p>
            <div role="note" aria-labelledby="compliance-note" className="mt-8 max-w-3xl rounded-2xl border border-cyan-400/20 bg-cyan-300/[0.04] p-5 text-sm leading-relaxed text-white/70">
              <p id="compliance-note" className="font-medium text-white/90">A note on compliance</p>
              <p className="mt-2">
                Integrations move regulated data between systems, so they fall within the scope of the regulations that
                apply to that data. Using a certified platform does not make an integration compliant; that depends on the
                data, your jurisdiction and how the integration is designed, configured and operated.
              </p>
            </div>
          </Section>

          {/* Legacy */}
          <Section id="legacy">
            <Header
              id="legacy-heading"
              copy={{
                kicker: "Legacy systems",
                title: "Integrating legacy systems with modern applications",
                lead: "Legacy systems often hold the most important data and the least documented rules. Integrating with them first is usually safer than replacing them all at once.",
              }}
            />
            <List
              items={[
                <><strong className={strong}>Use the best interface available.</strong> A vendor API if one exists; otherwise change data capture, a read replica where the vendor permits it, or scheduled exports. Screen automation is a last resort because it breaks when the screen changes.</>,
                <><strong className={strong}>Put an adapter in front of it.</strong> An{" "}<X href="https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer">anti-corruption layer</X> translates between the legacy model and the new one, so new systems never depend on the old system&rsquo;s quirks.</>,
                <><strong className={strong}>Replace gradually.</strong> The{" "}<X href="https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig">strangler fig pattern</X> routes one piece of functionality at a time to new components until the old system can be retired. Our guide to{" "}<A href="/resources/architecture/strangler-fig-legacy-replacement">strangler fig legacy replacement</A> covers it in practice.</>,
                <><strong className={strong}>Run in parallel and reconcile.</strong> For high-risk flows, run old and new paths side by side and compare outputs before switching.</>,
                <><strong className={strong}>Plan the way back.</strong> Every cutover needs a tested rollback plan and a named person who decides go or no-go.</>,
              ]}
            />
            <p className={prose}>
              A big-bang replacement can make sense when the legacy system is small, well understood or no longer
              supportable. When it encodes years of undocumented business rules, integrating first and replacing in stages
              limits the risk to one piece at a time. Where modernization is the goal, see{" "}
              <A href="/services/legacy-software-modernization">legacy software modernization</A>.
            </p>
          </Section>

          {/* Challenges */}
          <Section id="challenges">
            <Header
              id="challenges-heading"
              copy={{
                kicker: "Risks",
                title: "Common integration challenges",
                lead: "Most integration problems are predictable. They are cheaper to design for than to discover in production.",
              }}
            />
            <Table caption="Common enterprise integration challenges and how to mitigate them" minWidth="min-w-[640px]" head={["Challenge", "Mitigation"]}>
              {CHALLENGES.map((r) => (
                <tr key={r.challenge}>
                  <th scope="row" className={rowHead}>{r.challenge}</th>
                  <td className={td}>{r.mitigation}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-3 text-xs text-white/50 md:hidden">Scroll the table sideways to see all columns.</p>
            <p className={prose}>
              Event-driven and webhook flows add their own failure modes, such as replays, signature checks and ordering;{" "}
              <A href="/resources/software-engineering/webhooks-done-right">webhooks done right</A> covers them, and a{" "}
              <A href="/resources/cloud-devops/monitoring-observability-stack">monitoring and observability stack</A> is
              what turns silent failures into alerts.
            </p>
          </Section>

          {/* Process */}
          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "Delivery",
                title: "The enterprise software integration process",
                lead: "A realistic sequence, with what each stage should prove before the next one starts.",
              }}
            />
            <ol className="mt-10 grid gap-3 md:grid-cols-2">
              {PROCESS.map((x, i) => (
                <li key={x.step} className={`${s.cardBase} flex gap-4 p-5`}>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-xs text-cyan-200">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-medium text-white/90">{x.step}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/60">
                      <span className="text-white/75">Validate: </span>
                      {x.validate}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className={prose}>
              Integrations are never finished: connected systems are upgraded, APIs are versioned and credentials expire.
              Budget for that as ongoing{" "}
              <A href="/software-development/software-maintenance-support">software maintenance and support</A>, not as a
              one-off project.
            </p>
          </Section>

          {/* Cost */}
          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budget",
                title: "How much does enterprise software integration cost?",
                lead: "There is no meaningful average price, because cost depends on the flows, not on the number of systems alone. These are the drivers that decide it.",
              }}
            />
            <Points items={COST_DRIVERS} />
            <p className={prose}>
              Not every integration needs custom middleware or an enterprise platform. A native connector or an iPaaS flow
              can be the cheapest correct answer for a standard SaaS-to-SaaS connection. An inventory of flows, with each
              system&rsquo;s API limits checked, is the only sound basis for an estimate.
            </p>
          </Section>

          {/* Custom */}
          <Section id="custom">
            <Header
              id="custom-heading"
              copy={{
                kicker: "Build or buy",
                title: "When should a business consider custom enterprise integration development?",
                lead: "Start with what exists: native connectors, then an integration platform. Custom development is justified when those leave real gaps.",
              }}
            />
            <List
              items={[
                "Business rules that connectors cannot express, such as approvals that depend on amount, region, customer type and exceptions.",
                "Proprietary or legacy systems that no platform supports.",
                "Several systems with conflicting data models that need a shared canonical model and real master data rules.",
                "Access controls finer than a connector offers, such as record-level permissions or separation of duties across systems.",
                "Volumes at which per-task or per-connector pricing costs more than running your own integration layer.",
                "An integration layer that will become a long-term platform for portals, reporting and future systems.",
              ]}
            />
            <p className={prose}>
              The same reasoning appears in{" "}
              <A href="/blogs/custom-software-vs-off-the-shelf-software">custom software vs off-the-shelf software</A>: buy
              where your needs are standard, build where they are not. When integration is the main requirement, the API
              layer is usually built as part of{" "}
              <A href="/web-development/api-development">API development and integration</A> work.
            </p>
            <div className="mt-10 rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-cyan-400/[0.07] to-transparent p-6 md:p-8">
              <p className="text-lg font-medium leading-snug text-white">
                Need to connect complex business systems or build an enterprise platform around your workflows?
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65">
                Explore our <A href={SERVICE_PATH}>enterprise software development</A> approach, from the integration audit
                and data-ownership rules to phased delivery and long-term support.
              </p>
            </div>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Frequently asked questions" }} />
            <div className="mt-10 max-w-3xl divide-y divide-white/5 overflow-hidden rounded-2xl border border-white/5">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          {/* Next steps */}
          <Section id="next">
            <Header
              id="next-heading"
              copy={{
                kicker: "Summary",
                title: "Integration is an architecture decision, not a connector",
                lead: "Successful enterprise software integration comes from a few deliberate decisions: an architecture chosen per flow, one owner for every piece of data, security designed into every connection, monitoring that catches failures, and delivery in phases rather than a single cutover.",
              }}
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={SERVICE_PATH} className={s.ctaPrimary}>
                Explore enterprise software development
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </Link>
              <Link href="/contact" className={s.ctaSecondary}>
                Talk to us about your systems
              </Link>
            </div>
            <p className="mt-4 text-sm text-white/55">We aim to reply within {REPLY_TIME_HOURS} hours.</p>
            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related articles and guides" items={RELATED_READING} />
              <LinkList title="Related services" items={RELATED_SERVICES} />
            </div>
          </Section>
        </article>
      </div>
    </main>
  );
}

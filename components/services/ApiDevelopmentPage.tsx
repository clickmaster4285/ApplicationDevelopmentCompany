// API Development service page (/web-development/api-development).
// Supporting page of the Web Development pillar; moved from
// /services/api-development (301 in next.config.ts).
// See docs/SEO-API-DEVELOPMENT-2026-12.md.
//
// Keyword ownership:
// - this page:  "API development services" (+ API development company, custom API
//               development, REST / GraphQL API development, API integration
//               services, API modernization). Angle: the API or the connection is
//               the deliverable, across its whole life.
// - backend page: business logic, data, jobs and servers; treats the API as one
//   part and routes API-only work here.
// - /technologies/rest-api, /technologies/graphql and /compare/graphql-vs-rest own
//   the technology and comparison terms; /blogs/enterprise-software-integration owns
//   "enterprise software integration".
//
// Content carried over from the previous page (content/services.ts,
// wave0-batch2/08-api-development.md): service lines, integration examples,
// engineering standards, process and FAQs. Claims policy as for the other migrated
// pages: company figures from lib/company.ts; commitments from content/about.ts; no
// prices, durations, SLAs or guarantees; case-study facts from content/case-studies.ts.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Braces,
  Building2,
  CheckCircle2,
  ChevronRight,
  Network,
  Plug,
  RefreshCw,
  Share2,
  Smartphone,
  Waypoints,
} from "lucide-react";
import { canonicalUrl, SITE_URL } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { PILLARS } from "@/lib/pillars";
import { CLIENTS_LABEL, FOUNDED_YEAR, PROJECTS_LABEL, REPLY_TIME_HOURS } from "@/lib/company";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ContactForm } from "@/app/contact/contact-form";
import { OnThisPage, type TocItem } from "./OnThisPage";
import { Header as SectionHeader, InlineCta, Section, Table, h2Class, rowHead, td, wrap } from "./ServicePageParts";
import { A, Bullets, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const API_DEVELOPMENT_PATH = "/web-development/api-development";
const PILLAR_PATH = "/web-development";
const BACKEND_PATH = "/web-development/backend-development";
const MAINTENANCE_PATH = "/software-development/software-maintenance-support";
const DESIGN_GUIDE = "/resources/best-practices/api-design-best-practices/";
const COMPARE_PATH = "/compare/graphql-vs-rest/";
const MIDDLEWARE_GUIDE = "/resources/digital-transformation/integration-middleware-ipaas-vs-custom/";
const OWASP_API = "https://api-security.owasp.org/editions/2023/en/0x11-t10/";

const TITLE = "API Development Services & Integration | ClickMasters";
const DESCRIPTION =
  "Custom API development services for US businesses: REST and GraphQL APIs, third-party integrations, documentation and support for the systems you rely on.";
const H1 = "API Development Services for Connected Business Systems";
const CTA_LABEL = "Discuss Your API Project";
const LAST_UPDATED = "2026-12-28";
const IMAGE = {
  src: "/images/api.webp",
  width: 1200,
  height: 896,
  alt: "Illustration of separate systems joined through a central hub by bundles of glowing data cables",
};

const TOC: TocItem[] = [
  { id: "development-vs-integration", label: "Development or integration" },
  { id: "services", label: "API services" },
  { id: "custom-api", label: "Custom API design" },
  { id: "rest", label: "REST APIs" },
  { id: "graphql", label: "GraphQL APIs" },
  { id: "integration", label: "API integration" },
  { id: "security", label: "Security and scale" },
  { id: "use-cases", label: "Use cases" },
  { id: "process", label: "Process" },
  { id: "technology", label: "Technology" },
  { id: "work", label: "Project evidence" },
  { id: "why-us", label: "Why ClickMasters" },
  { id: "estimate", label: "Start a project" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Web Development", path: PILLAR_PATH },
  { name: "API Development", path: API_DEVELOPMENT_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader toc={TOC} {...props} />;
}

/** External reference: official standards and documentation only. */
function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 transition-colors hover:text-white hover:decoration-cyan-200"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const DEV_VS_INTEGRATION: { question: string; development: string; integration: string }[] = [
  { question: "What gets built", development: "A new interface to your own data or functions", integration: "A connection between systems that already have interfaces" },
  { question: "Who uses it", development: "Your apps, customers, partners or other teams", integration: "Your own operations, usually without noticing it" },
  { question: "What you control", development: "The whole contract: endpoints, fields, versions", integration: "Your side only; the vendor decides its limits and changes" },
  { question: "Main risk", development: "Choices that are hard to change once others depend on them", integration: "Missing, duplicated or late records when one side fails" },
  { question: "You probably need it when", development: "Partners ask for access, or a mobile app needs your data", integration: "Staff copy the same record from one system into another" },
];

type ServiceItem = { icon: typeof Plug; title: string; body: ReactNode; deliverables: string[] };

const SERVICES: ServiceItem[] = [
  {
    icon: Waypoints,
    title: "API architecture and design",
    body: "The contract is agreed before code: which data is exposed, who may use it, how errors look and how it will change. You can take this as a stand-alone piece of work.",
    deliverables: ["API contract your developers can review", "Permission model by type of caller", "Versioning and deprecation rules"],
  },
  {
    icon: Braces,
    title: "Custom REST and GraphQL APIs",
    body: (
      <>
        New APIs for your product, portal or partners, built around your business rules. See our{" "}
        <A href="/technologies/rest-api/">REST</A> and <A href="/technologies/graphql/">GraphQL</A> pages
        for each technology.
      </>
    ),
    deliverables: ["Working endpoints with automated tests", "Reference documentation", "Test environment with sample data"],
  },
  {
    icon: Plug,
    title: "Third-party API integration",
    body: "Connections to the tools you already pay for, such as CRM, accounting, payment, shipping and industry systems, including what happens when one of them is down.",
    deliverables: ["Field mapping approved by the data owners", "Retry and failure handling", "Reports that compare both systems"],
  },
  {
    icon: Smartphone,
    title: "APIs for web and mobile apps",
    body: (
      <>
        One API serving your website, app and internal tools. If the business logic and data also need
        building, that is <A href={BACKEND_PATH}>backend development</A>.
      </>
    ),
    deliverables: ["Endpoints shaped around real screens", "Sign-in and session handling", "Support for older app versions still in use"],
  },
  {
    icon: Building2,
    title: "Enterprise and partner APIs",
    body: "Controlled access for other companies or departments: separate credentials, usage limits and a record of who called what.",
    deliverables: ["Scoped credentials for each partner", "Rate limits and usage logs", "Onboarding guide for partner developers"],
  },
  {
    icon: RefreshCw,
    title: "API modernization and maintenance",
    body: (
      <>
        Older APIs improved without cutting off the systems that depend on them, and vendor changes
        handled before they break a connection. Ongoing care comes under{" "}
        <A href={MAINTENANCE_PATH}>maintenance and support</A>.
      </>
    ),
    deliverables: ["Inventory of endpoints and their callers", "Staged move to the new version", "Monitoring of errors and slow calls"],
  },
  {
    icon: BookOpen,
    title: "API documentation and developer support",
    body: "Documentation written so that another developer can make a first successful call without booking a meeting with you.",
    deliverables: ["OpenAPI file or GraphQL schema", "Quick start with working examples", "Error list and change log"],
  },
  {
    icon: Bot,
    title: "APIs for AI agents",
    body: (
      <>
        Selected business functions exposed to AI tools through narrow, permission-checked interfaces or{" "}
        <A href="/technologies/mcp/">Model Context Protocol</A> servers, with human approval for actions
        that matter.
      </>
    ),
    deliverables: ["List of allowed actions", "Approval steps for sensitive actions", "Log of every agent request"],
  },
];

const DESIGN_DECISIONS: { decision: string; ask: string; why: string }[] = [
  { decision: "Requirements and data flow", ask: "Which system owns each field? Who changes it, and who only reads it?", why: "Stops two systems from overwriting each other" },
  { decision: "Endpoints", ask: "What does the caller want to achieve: place an order, or update six tables?", why: "Callers do not have to know how your database is built" },
  { decision: "Requests and responses", ask: "Which fields are required, optional or private?", why: "Private fields are left out unless deliberately allowed, and new fields are easier to add" },
  { decision: "Validation and errors", ask: "What should the caller do when this fails?", why: "Fewer support tickets, because the message says what to fix" },
  { decision: "Authentication and authorization", ask: "Is this a person, a partner or a machine, and which records may they see?", why: "Each caller gets only the access they need" },
  { decision: "Versioning", ask: "Who breaks if this changes, and how will they find out?", why: "You can improve the API without surprising customers" },
];

const EXAMPLE_REQUEST = `POST /v1/orders
Authorization: Bearer <token>
Idempotency-Key: 7c9e6679-7425-40de-944b-e07fc1f90ae7
Content-Type: application/json

{
  "customer_id": "cus_381",
  "items": [
    { "sku": "PUMP-20", "quantity": 0 }
  ]
}`;

const EXAMPLE_ERROR = `HTTP/1.1 422 Unprocessable Content
Content-Type: application/problem+json

{
  "type": "https://api.example.com/errors/validation",
  "title": "The order is not valid",
  "status": 422,
  "detail": "Quantity must be at least 1.",
  "errors": [
    { "field": "items[0].quantity", "min": 1 }
  ]
}`;

const REST_PRACTICES: { topic: string; practice: ReactNode }[] = [
  {
    topic: "Resources",
    practice: "Each URL names a thing, such as /orders/1042/shipments, and follows the same pattern across the API, so developers can work out the next one.",
  },
  {
    topic: "Methods",
    practice: (
      <>
        GET reads, POST creates, PUT replaces, PATCH changes part of a record and DELETE removes it. Under{" "}
        <Ext href="https://www.rfc-editor.org/rfc/rfc9110.html#name-idempotent-methods">the HTTP standard</Ext>,
        repeating a PUT or DELETE has the same intended effect as sending it once. POST has no such rule, so
        retries need their own protection.
      </>
    ),
  },
  {
    topic: "Status codes",
    practice: "401 when the caller has not proved who they are, 403 when they are known but not allowed, 404 when nothing is there, 422 when the content breaks a rule and 429 when they are sending too many requests.",
  },
  {
    topic: "Formats and errors",
    practice: (
      <>
        JSON in both directions, with one error format throughout.{" "}
        <Ext href="https://www.rfc-editor.org/rfc/rfc9457.html">RFC 9457</Ext> defines a standard one, shown
        in the example above.
      </>
    ),
  },
  {
    topic: "Authentication",
    practice: "Scoped API keys or OAuth 2.0 client credentials for systems; short-lived tokens for people.",
  },
  {
    topic: "Versioning",
    practice: (
      <>
        Adding an optional field rarely needs a new version, as long as callers ignore fields they do not recognize. Removing or renaming one does. Old versions get an
        announced end date. See <A href="/resources/software-engineering/api-versioning-strategies/">API versioning strategies</A>.
      </>
    ),
  },
  {
    topic: "Speed and reliability",
    practice: "Long lists are split into pages, HTTP caching is used for data that changes rarely, and slow work runs in the background while the caller gets an immediate answer.",
  },
];

const GRAPHQL_FIT = [
  "Several apps show the same data in very different shapes",
  "Screens combine many related records, such as a dashboard",
  "Frontend teams need to change what they fetch without waiting for new endpoints",
];
const REST_FIT = [
  "Outside partners will use it with whatever tools they have",
  "Responses can be cached by browsers or a CDN",
  "The API is mostly simple create, read and update actions, file transfers or webhooks",
];

const INTEGRATIONS: { system: string; links: LinkItem[]; flow: string; watch: string }[] = [
  {
    system: "CRM",
    links: [{ label: "Salesforce", href: "/platforms/salesforce/" }, { label: "HubSpot", href: "/platforms/hubspot/" }],
    flow: "Leads, contacts and deal status, with billing and support activity added back",
    watch: "Duplicate contacts, and daily request limits on some plans",
  },
  {
    system: "ERP and accounting",
    links: [{ label: "SAP", href: "/platforms/sap/" }, { label: "Microsoft Dynamics", href: "/platforms/microsoft-dynamics/" }],
    flow: "Orders, invoices, stock and customer accounts",
    watch: "Custom fields and approval rules that differ from the standard product",
  },
  {
    system: "Payments",
    links: [{ label: "Stripe", href: "/platforms/stripe/" }],
    flow: "Charges, refunds and payouts matched to orders",
    watch: "A timeout does not mean the payment failed, so retries must never charge twice",
  },
  {
    system: "Inventory and fulfillment",
    links: [{ label: "Shopify", href: "/platforms/shopify/" }, { label: "Inventory systems", href: "/solutions/inventory-management-system/" }],
    flow: "Stock levels out to sales channels, orders and tracking numbers back",
    watch: "Overselling when an update arrives late",
  },
  {
    system: "SaaS tools",
    links: [{ label: "Twilio", href: "/platforms/twilio/" }, { label: "ServiceNow", href: "/platforms/servicenow/" }],
    flow: "Messages, tickets and events, often sent by webhook",
    watch: "Webhooks that arrive twice, late or in the wrong order",
  },
  {
    system: "Internal and older systems",
    links: [{ label: "Legacy modernization", href: "/services/legacy-software-modernization/" }],
    flow: "Records read through a new API placed in front of the old system",
    watch: "No official API; file exchange or database access may be the only route",
  },
  {
    system: "External data services",
    links: [{ label: "Data engineering for larger feeds", href: "/ai-data-cloud-development/data-engineering" }],
    flow: "Maps, rates, identity checks or market data pulled into your screens",
    watch: "License terms on how long you may store the data",
  },
];

const RELIABILITY: { title: string; body: ReactNode }[] = [
  {
    title: "Retries that are safe to repeat",
    body: (
      <>
        Failed calls are tried again after a growing pause, with{" "}
        <A href="/resources/software-engineering/idempotency-in-apis/">idempotency keys</A> where the
        receiving system supports them, and duplicate checks on our side where it does not. For payments, see{" "}
        <A href="/blogs/ecommerce-checkout-architecture">how to prevent duplicate charges and orders</A>.
      </>
    ),
  },
  {
    title: "A place for failures",
    body: "Records that still fail go to a queue where someone can see the reason, fix it and send them again. Failures stay visible.",
  },
  {
    title: "Signed webhooks",
    body: (
      <>
        Incoming events are checked for a valid signature and handled once, even if they arrive twice. See{" "}
        <A href="/resources/software-engineering/webhooks-done-right/">webhooks done right</A>.
      </>
    ),
  },
  {
    title: "Regular comparison",
    body: "A scheduled report compares totals in both systems, so a difference is found by the report and not by a customer.",
  },
];

const SECURITY: { concern: string; practice: string; why: string }[] = [
  { concern: "Authentication", practice: "OAuth 2.0, signed tokens with short lifetimes, or scoped keys that can be revoked one by one", why: "A leaked key gives limited access and can be switched off" },
  { concern: "Authorization", practice: "Every request checks the role and the specific record, not just that the caller is signed in", why: "Broken object-level authorization is the first item on the OWASP list" },
  { concern: "Input and output", practice: "Requests checked against the schema; responses built from an allowed list of fields", why: "Blocks malformed input and keeps internal fields internal" },
  { concern: "Rate and size limits", practice: "Limits per caller on requests, page size and, for GraphQL, query depth and complexity", why: "Lowers the chance that one client slows the service for others" },
  { concern: "Data protection", practice: "HTTPS for all traffic, encrypted storage for sensitive data, secrets kept in a vault", why: "Reduces what is exposed if one part fails" },
  { concern: "Error handling", practice: "Useful messages for callers; stack traces and queries only in internal logs", why: "Errors reveal less about how the system is built" },
  { concern: "Logging and monitoring", practice: "Errors, response times and denied requests recorded for each endpoint, with alerts", why: "Problems show up before they are reported" },
  { concern: "Gateway and management", practice: "Where several APIs or partners are involved, a gateway handles keys, limits, routing and usage reports in one place", why: "Rules are applied the same way everywhere; a single small API may not need one" },
  { concern: "Growth", practice: "Stateless services that can run in several copies, caching, queues and tuned queries", why: "Capacity can be added where measurements show it is needed" },
];

const USE_CASES: { title: string; text: string }[] = [
  { title: "Joining separate applications", text: "A new customer is entered once in the CRM and appears in billing and support, instead of being typed three times with three spellings." },
  { title: "Giving a mobile app its data", text: "Technicians see jobs and send photos from a phone, while the office works on the same records in a browser." },
  { title: "Opening your product to customers", text: "A trade customer’s purchasing system sends orders straight to yours, with its own credentials and limits." },
  { title: "Connecting internal systems", text: "Stock, purchasing and finance share one set of product codes, so month-end does not start with matching spreadsheets." },
  { title: "Feeding dashboards and reports", text: "Managers see figures collected from several tools, with a visible time of last update." },
  { title: "Working with outside platforms", text: "Listings, prices and availability are published to a marketplace, and its orders come back automatically." },
  { title: "Running a data exchange", text: "A supplier still sends files. They are collected, checked and loaded on a schedule, and bad rows are reported to a named person." },
];

const PROCESS: { title: string; text: string; output: string }[] = [
  { title: "Requirements discovery", text: "We list the systems, the people who own the data and the tasks that go wrong today. For each vendor we check what its API really allows on your plan, because sales pages and documentation often differ.", output: "System list, data flows and open questions" },
  { title: "API architecture and planning", text: "We choose between direct connections, a shared integration layer and an off-the-shelf connector, and record the reasons.", output: "Architecture note and milestones" },
  { title: "API design", text: "Endpoints, fields, permissions and errors are written as a contract. Your team and any partner developers can comment before code exists.", output: "OpenAPI file or GraphQL schema" },
  { title: "Development", text: "Endpoints are built in small, reviewed changes. A mock version lets app developers start before the real one is finished.", output: "Working endpoints in a test environment" },
  { title: "Integration", text: "We connect to vendor test accounts first, then run realistic records through the mapping, including the awkward ones.", output: "Approved field mapping and sync rules" },
  { title: "Testing and validation", text: "Contract, permission and failure tests run automatically: expired tokens, duplicate events, a vendor that does not answer. Load tests are added where volume matters.", output: "Test suite and results" },
  { title: "Documentation", text: "Reference pages are generated from the contract, and contract tests check that the code matches it. We add a quick start, examples and notes for the people who will run it.", output: "Developer and operations guides" },
  { title: "Deployment", text: "For a replacement, old and new run side by side until their results agree. Then callers move over in groups.", output: "Release plan and comparison report" },
  { title: "Ongoing maintenance", text: "We watch errors, vendor notices and version end dates, or hand that over to your team with the documentation.", output: "Alerts and a list of upcoming changes" },
];

const TECHNOLOGY: { role: string; items: LinkItem[]; when: string }[] = [
  { role: "API services", items: [{ label: "Node.js", href: "/technologies/nodejs/" }, { label: "NestJS", href: "/technologies/nestjs/" }, { label: "FastAPI", href: "/technologies/fastapi/" }, { label: "Laravel", href: "/technologies/laravel/" }], when: "Node.js and NestJS for most integration work, FastAPI when Python data or AI code is involved, Laravel for existing PHP systems" },
  { role: "Protocols", items: [{ label: "REST", href: "/technologies/rest-api/" }, { label: "GraphQL", href: "/technologies/graphql/" }], when: "REST by default; GraphQL for varied clients; webhooks for events. For older partner systems we work with what they offer, such as SOAP or file exchange" },
  { role: "Data and caching", items: [{ label: "PostgreSQL", href: "/technologies/postgresql/" }, { label: "Redis", href: "/technologies/redis/" }], when: "PostgreSQL for records and sync history, Redis for caching and rate-limit counters" },
  { role: "Testing", items: [{ label: "Postman and contract tests", href: "/resources/qa-testing/api-testing-postman-contract-ci/" }, { label: "Load tests with k6 or JMeter", href: "/resources/qa-testing/performance-testing-jmeter-k6/" }], when: "Contract tests on every change; load tests when expected traffic justifies them" },
  { role: "Hosting", items: [{ label: "AWS", href: "/technologies/aws/" }, { label: "Azure", href: "/technologies/azure/" }, { label: "Docker", href: "/technologies/docker/" }], when: "Usually the cloud you already use, so data and access rules stay in one place" },
];

// Facts from content/case-studies.ts. The backend page shows other facts.
const CASE_STUDIES = [
  {
    href: "/case-studies/logistics-fleet-management-platform/",
    sector: "Logistics",
    title: "Fleet management platform",
    relevance: "vehicle data, maps and a customer portal had to work as one system.",
    facts: ["Samsara, Google Maps and ELD API integrations", "Live data from ELD devices with alerts for idling, speeding and harsh braking", "Customer access to proof of delivery, invoices and delivery reports"],
  },
  {
    href: "/case-studies/healthcare-telehealth-platform/",
    sector: "Healthcare",
    title: "Telehealth platform",
    relevance: "clinical records had to move between the platform and outside systems.",
    facts: ["FHIR APIs, with HL7v2 for legacy systems", "E-prescription with pharmacy routing", "Patient record synchronization"],
  },
];

const WHY_US: { title: string; text: ReactNode }[] = [
  { title: "The business rule comes first", text: "“Which system wins when both changed the record?” is a question for you, not for the code. We settle those answers before building." },
  { title: "Simple architecture by default", text: <>If a ready-made connector is enough, we will say so. The <A href={MIDDLEWARE_GUIDE}>iPaaS or custom guide</A> shows how we compare them.</> },
  { title: "Built for the next developer", text: "Contract, tests and documentation are part of the work, so another team can take over without asking us how it works." },
  { title: "Failure is planned for", text: "Vendors go offline and change their APIs. We agree in advance what happens then, and who is told." },
  { title: "You own it", text: "IP is assigned to you on payment. Repositories and cloud accounts are in your name where possible." },
  { title: `Building software since ${FOUNDED_YEAR}`, text: <>{PROJECTS_LABEL} projects delivered for {CLIENTS_LABEL} clients. How we handle code, access and secrets is on our <A href="/about/security">security practices page</A>.</> },
];

const COST_DRIVERS = [
  "Number of systems, and how good each vendor’s API is",
  "One-way or two-way data flow",
  "Number of endpoints and types of caller",
  "Data volume, and how fresh the data must be",
  "Security, audit and compliance requirements",
  "Older systems with no API of their own",
];

const FAQS = [
  {
    question: "What are API development services?",
    answer:
      "They cover planning, designing, building, testing, documenting and maintaining the interfaces that let software exchange data. Most providers, including us, also connect existing systems through their APIs, which is called API integration.",
  },
  {
    question: "What is custom API development?",
    answer:
      "Building an API around your own data, rules and users instead of using a generic one. For example, a wholesaler might offer customers an ordering API that applies their agreed terms and only shows products they may buy.",
  },
  {
    question: "What is the difference between REST and GraphQL?",
    answer:
      "REST offers separate addresses for each type of record and returns a fixed set of fields. GraphQL usually offers one address where the caller asks for exactly the fields it wants. REST is easier for outside partners and for caching. GraphQL helps when different apps need different data. Our [GraphQL vs REST comparison](/compare/graphql-vs-rest/) goes further.",
  },
  {
    question: "How much does custom API development cost?",
    answer:
      "It depends on the number of systems, the quality of vendor APIs, two-way syncing, data volume and security needs. [Contact us](/contact) with the systems involved and we will send a free written quote.",
  },
  {
    question: "How long does API development take?",
    answer:
      "One well-documented integration is much quicker than a public API or a layer joining several systems. Vendor access and test accounts often cause the longest waits, so we ask for them early. Your written quote includes milestones and an expected timeline.",
  },
  {
    question: "Can you connect a system that has no API?",
    answer:
      "Often, yes. Options include scheduled file exchange, EDI, read access to the database or placing a new API in front of the old system. Each has limits, which we explain first. Sometimes replacing the system is the better answer.",
  },
  {
    question: "Should we use Zapier or Make instead of custom integration?",
    answer:
      "For simple, low-volume tasks where an occasional failure is harmless, yes. Custom work makes sense when volume is high, data is sensitive, records sync both ways or a missed step costs money. See [iPaaS or custom integration](/resources/digital-transformation/integration-middleware-ipaas-vs-custom/).",
  },
  {
    question: "How are APIs secured?",
    answer:
      "By checking who is calling, what they may do and which records they may see on every request, then validating input, limiting request rates, encrypting traffic and logging activity. We use the OWASP API Security Top 10 as a checklist. No API can be guaranteed completely secure.",
  },
  {
    question: "Can an existing API be updated without breaking the apps that use it?",
    answer:
      "Usually. We first find out who calls each endpoint, then add the new version beside the old one, move callers over in stages and retire the old version on an announced date.",
  },
  {
    question: "What documentation should an API include?",
    answer:
      "A quick start, how to sign in, every endpoint with example requests and responses, error meanings, rate limits, versioning rules and a change log. A machine-readable OpenAPI file or GraphQL schema lets developers generate client code and tests.",
  },
  {
    question: "Can one API serve both our website and mobile app?",
    answer:
      "Yes, and it keeps the rules in one place. The API must allow for older app versions, because people do not all update at once, and for phones on slow connections.",
  },
  {
    question: "How is API performance tested and maintained?",
    answer:
      "We agree on targets, test with realistic traffic and data, then track response times and error rates for each endpoint after release. Typical fixes are better queries, caching, smaller responses and moving slow work into a queue.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Backend development", href: BACKEND_PATH },
  { label: "Microservices development", href: "/services/microservices-development/" },
  { label: "Enterprise software development", href: "/software-development/enterprise-software-development" },
  { label: "Software architecture consulting", href: "/software-development/software-architecture-consulting" },
  { label: "Data engineering", href: "/ai-data-cloud-development/data-engineering" },
  { label: "Mobile app development", href: "/mobile-app-development/mobile-development" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "API-first development guide", href: "/blogs/api-first-development" },
  { label: "API design best practices", href: DESIGN_GUIDE },
  { label: "GraphQL vs REST", href: COMPARE_PATH },
  { label: "Rate limiting and throttling", href: "/resources/software-engineering/rate-limiting-throttling/" },
  { label: "What drives API integration cost", href: "/cost/api-integration-cost/" },
  { label: "HL7 and FHIR integration primer", href: "/resources/industry-insights/hl7-fhir-integration-primer/" },
  { label: "Enterprise software integration", href: "/blogs/enterprise-software-integration/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const apiDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(API_DEVELOPMENT_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(API_DEVELOPMENT_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(API_DEVELOPMENT_PATH);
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
        primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}${IMAGE.src}`, width: IMAGE.width, height: IMAGE.height },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "API Development",
        alternateName: "API development and integration",
        serviceType: "API development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "Web Development Services", url: canonicalUrl(PILLAR_PATH) },
          { "@type": "Service", name: "Backend Development", url: canonicalUrl(BACKEND_PATH) },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "API development services",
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

function CodeSample({ title, code }: { title: string; code: string }) {
  return (
    <figure className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#0a0b0d]">
      <figcaption className="border-b border-white/10 px-5 py-3 text-sm font-medium text-white/80">{title}</figcaption>
      <pre tabIndex={0} aria-label={title} className="overflow-x-auto p-5 text-[13px] leading-relaxed text-cyan-100/90">
        <code>{code}</code>
      </pre>
    </figure>
  );
}

/** The other services of the Web Development pillar, from lib/pillars.ts. */
function WebDevelopmentSiblings() {
  const items = PILLARS["web-development"].services.filter((x) => x.href !== API_DEVELOPMENT_PATH);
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
              <span className="mt-2 text-sm leading-relaxed text-white/60">{x.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ApiDevelopmentPage() {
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
              <p className={s.eyebrow}>API development and integration</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">
                {H1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                ClickMasters builds custom APIs and integrations for US businesses whose applications,
                customers or partners need to share data. We design them to be secure, documented and
                easy to maintain, so your team stops copying records by hand and new apps have something
                dependable to build on.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
                <a href="#estimate" className={s.ctaPrimary}>
                  {CTA_LABEL}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#services" className={s.ctaSecondary}>
                  See API Services
                </a>
              </div>
              <dl className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
                {[
                  ["Building software since", FOUNDED_YEAR],
                  ["Projects delivered", PROJECTS_LABEL],
                  ["Clients served", CLIENTS_LABEL],
                ].map(([label, value]) => (
                  <div key={label} className="px-4 py-4 sm:px-5">
                    <dt className="text-xs text-white/60">{label}</dt>
                    <dd className="mt-1 text-2xl font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-white/60">
                Last updated <time dateTime={LAST_UPDATED}>December 28, 2026</time>
              </p>
            </div>

            <HeroFormCard
              formId="api_development_hero"
              title="Tell us about your API project"
              messageLabel="What needs to connect?"
              messagePlaceholder="The systems involved, and what should happen between them..."
            />
          </div>
        </div>
      </section>

      {/* Body */}
      <div className={`${wrap} xl:grid xl:grid-cols-[minmax(0,1fr)_15rem] xl:gap-12`}>
        <aside className="hidden pt-20 xl:order-2 xl:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 [scrollbar-width:thin]">
            <OnThisPage items={TOC} cta={{ label: CTA_LABEL, href: "#estimate" }} />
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

          <Section id="development-vs-integration">
            <Header
              id="development-vs-integration-heading"
              copy={{
                kicker: "Start here",
                title: "API development vs API integration: which do you need?",
                lead: (
                  <>
                    An API is a set of rules that lets one program ask another for data or actions. API
                    development means creating that interface. API integration means connecting systems
                    through interfaces they already have. We do both, as part of our{" "}
                    <A href={PILLAR_PATH}>web development services</A>.
                  </>
                ),
              }}
            />
            <Table caption="API development compared with API integration" minWidth="min-w-[680px]" head={["", "API development", "API integration"]}>
              {DEV_VS_INTEGRATION.map((r) => (
                <tr key={r.question}>
                  <th scope="row" className={rowHead}>{r.question}</th>
                  <td className={td}>{r.development}</td>
                  <td className={td}>{r.integration}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-8 max-w-3xl leading-relaxed text-white/65">
              Many projects need both. A customer portal, for example, needs its own API for the screens
              and an integration that brings in invoices from the accounting system.
            </p>
          </Section>

          <Section id="services">
            <Header
              id="services-heading"
              copy={{
                kicker: "What we do",
                title: "Our API development services",
                lead: "Choose one part or the whole life of an API, from first design to retiring an old version.",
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

          <Section id="custom-api">
            <Header
              id="custom-api-heading"
              copy={{
                kicker: "Custom API development",
                title: "Custom APIs start with business questions",
                lead: "Many API problems start with a decision nobody made. These are the ones we settle with you before development.",
              }}
            />
            <Table caption="Design decisions in custom API development" minWidth="min-w-[720px]" head={["Decision", "What we ask", "What it gives you"]}>
              {DESIGN_DECISIONS.map((r) => (
                <tr key={r.decision}>
                  <th scope="row" className={rowHead}>{r.decision}</th>
                  <td className={td}>{r.ask}</td>
                  <td className={td}>{r.why}</td>
                </tr>
              ))}
            </Table>
            <h3 className="mt-14 text-lg font-medium tracking-tight">An example: rejecting a bad order clearly</h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/65">
              A partner sends an order with a quantity of zero. The reply names the exact field, so their
              developer can fix it without contacting you. The API also stores each idempotency key with
              its result, so sending an identical request again after a lost connection does not create a second
              order. A corrected order uses a new key. This is an illustration, not client code.
            </p>
            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              <CodeSample title="Request from the partner" code={EXAMPLE_REQUEST} />
              <CodeSample title="Reply from the API" code={EXAMPLE_ERROR} />
            </div>
          </Section>

          <Section id="rest">
            <Header
              id="rest-heading"
              copy={{
                kicker: "REST API development",
                title: "REST APIs that are easy to predict",
                lead: (
                  <>
                    REST uses the web’s own rules, so almost every language and tool can work with it. It is
                    our usual choice for partner APIs, mobile apps and system connections. We describe each one with the{" "}
                    <Ext href="https://spec.openapis.org/oas/latest.html">OpenAPI Specification</Ext>.
                  </>
                ),
              }}
            />
            <dl className="mt-12 divide-y divide-white/[0.06] rounded-2xl border border-white/10">
              {REST_PRACTICES.map((r) => (
                <div key={r.topic} className="grid gap-2 px-5 py-5 md:grid-cols-[11rem_1fr] md:gap-6">
                  <dt className="font-medium text-white/85">{r.topic}</dt>
                  <dd className="text-sm leading-relaxed text-white/65">{r.practice}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="graphql">
            <Header
              id="graphql-heading"
              copy={{
                kicker: "GraphQL API development",
                title: "When GraphQL is worth it, and when REST is the better fit",
                lead: "With GraphQL, the caller lists the fields it wants and gets them in one reply. That flexibility is useful for some products and extra work for others.",
              }}
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">GraphQL tends to fit when</h3>
                <Bullets items={GRAPHQL_FIT} className="mt-4 text-sm text-white/65" />
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">REST tends to fit when</h3>
                <Bullets items={REST_FIT} className="mt-4 text-sm text-white/65" />
              </div>
            </div>
            <p className="mt-8 max-w-3xl leading-relaxed text-white/65">
              GraphQL also needs its own safeguards. A single query can ask for far too much, so we limit
              depth and complexity, page long lists and batch database calls, in line with the{" "}
              <Ext href="https://graphql.org/learn/performance/">official performance guidance</Ext>. Some
              products use both: REST for partners, GraphQL for their own screens. Our{" "}
              <A href={COMPARE_PATH}>GraphQL vs REST comparison</A> covers the choice in detail.
            </p>
          </Section>

          <Section id="integration">
            <Header
              id="integration-heading"
              copy={{
                kicker: "API integration services",
                title: "Connecting the systems you already use",
                lead: "Integration removes re-typing, and the errors that come with it. It also shows every team the same record. These are common connections and what tends to go wrong with each.",
              }}
            />
            <Table caption="Common API integrations, the data that moves and what to watch for" minWidth="min-w-[820px]" head={["System", "What usually moves", "What to watch for", "Learn more"]}>
              {INTEGRATIONS.map((r) => (
                <tr key={r.system}>
                  <th scope="row" className={rowHead}>{r.system}</th>
                  <td className={td}>{r.flow}</td>
                  <td className={td}>{r.watch}</td>
                  <td className={td}><LinkedList items={r.links} /></td>
                </tr>
              ))}
            </Table>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              The linked products are examples, not partnerships. What is possible depends on your edition
              and plan, so we check that first.
            </p>
            <h3 className="mt-14 text-lg font-medium tracking-tight">What keeps an integration trustworthy</h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {RELIABILITY.map((r) => (
                <div key={r.title} className={`${s.cardBase} p-6`}>
                  <h4 className="font-medium text-white/90">{r.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{r.body}</p>
                </div>
              ))}
            </div>
            <InlineCta
              label={CTA_LABEL}
              text="Not sure whether your systems can be connected? Send us their names and what should move between them."
            />
          </Section>

          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Security and scale",
                title: "Secure, scalable API architecture",
                lead: (
                  <>
                    An API is a door into your data, so access rules matter more than anything else. We use
                    the <Ext href={OWASP_API}>OWASP API Security Top 10</Ext> (2023) as a checklist during design
                    and testing. Using it lowers risk; it does not remove it.
                  </>
                ),
              }}
            />
            <Table caption="API security and scalability practices" minWidth="min-w-[760px]" head={["Concern", "What we do", "Why it matters"]}>
              {SECURITY.map((r) => (
                <tr key={r.concern}>
                  <th scope="row" className={rowHead}>{r.concern}</th>
                  <td className={td}>{r.practice}</td>
                  <td className={td}>{r.why}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-8 max-w-3xl text-sm leading-relaxed text-white/65">
              Health, payment or other regulated data changes the design. We agree with you and your
              compliance adviser which rules apply, what may pass through the API and what must be logged,
              before any real data is used.
            </p>
          </Section>

          <Section id="use-cases">
            <Header
              id="use-cases-heading"
              copy={{
                kicker: "Use cases",
                title: "When businesses need API development",
                lead: "Typical situations, described in general terms. They are not client projects.",
              }}
            />
            <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <ul className="space-y-6">
                {USE_CASES.map((u) => (
                  <li key={u.title} className="border-l border-cyan-300/30 pl-5">
                    <h3 className="text-lg font-medium tracking-tight">{u.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/65">{u.text}</p>
                  </li>
                ))}
              </ul>
              <Image
                src={IMAGE.src}
                alt={IMAGE.alt}
                width={IMAGE.width}
                height={IMAGE.height}
                sizes="(min-width: 1024px) 400px, 92vw"
                className="h-auto w-full rounded-2xl border border-white/10"
              />
            </div>
          </Section>

          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we work",
                title: "Our API development process",
                lead: (
                  <>
                    Nine stages for a full project; a single integration combines several of them. You approve
                    the scope and milestones before the build starts. More on <A href="/process">how we run projects</A>.
                  </>
                ),
              }}
            />
            <ol className="mt-14 grid gap-5 md:grid-cols-2">
              {PROCESS.map((p, i) => (
                <li key={p.title} className={`${s.cardBase} flex flex-col p-6 md:p-7`}>
                  <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-xl font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{p.text}</p>
                  <p className="mt-auto pt-4 text-sm text-white/75">
                    <span className="text-white/60">Result: </span>
                    {p.output}
                  </p>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="technology">
            <Header
              id="technology-heading"
              copy={{
                kicker: "Technology",
                title: "What we build APIs with",
                lead: "We normally follow your existing stack. For something new, this is where we start.",
              }}
            />
            <Table caption="Technologies used for API development, by role" minWidth="min-w-[640px]" head={["Role", "Technologies", "When we use them"]}>
              {TECHNOLOGY.map((r) => (
                <tr key={r.role}>
                  <th scope="row" className={rowHead}>{r.role}</th>
                  <td className={td}><LinkedList items={r.items} /></td>
                  <td className={td}>{r.when}</td>
                </tr>
              ))}
            </Table>
          </Section>

          <Section id="work">
            <Header
              id="work-heading"
              copy={{
                kicker: "Project evidence",
                title: "API integration in our published projects",
                lead: "Two projects where connections to outside systems were central to the work.",
              }}
            />
            <ul className="mt-12 grid gap-6 lg:grid-cols-2">
              {CASE_STUDIES.map((c) => (
                <li key={c.href}>
                  <article className={`${s.cardBase} group relative flex h-full flex-col p-7`}>
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-cyan-200">{c.sector}</p>
                    <h3 className="mt-3 text-xl font-medium tracking-tight">
                      <Link href={c.href} className="after:absolute after:inset-0 after:content-[''] hover:text-cyan-100">
                        {c.title} case study
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/60">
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

          <Section id="why-us">
            <Header
              id="why-us-heading"
              copy={{
                kicker: "Why ClickMasters",
                title: "Why choose ClickMasters as your API development company",
                lead: "How we approach API work, and the terms we put in writing.",
              }}
            />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_US.map((w) => (
                <li key={w.title} className={`${s.cardBase} p-6`}>
                  <h3 className="text-lg font-medium tracking-tight">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{w.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="estimate">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300/80">
                  <span className="font-mono tracking-normal text-white/60">{String(TOC.findIndex((t) => t.id === "estimate") + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-cyan-300/40" />
                  Start a project
                </p>
                <h2 id="estimate-heading" className={h2Class}>
                  Discuss your API project
                </h2>
                <p className={s.lead}>
                  Tell us which systems are involved and what should happen between them. We aim to reply
                  within {REPLY_TIME_HOURS} hours with questions and the next step toward a free written quote.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">What affects your quote</h3>
                <Bullets items={COST_DRIVERS} className="mt-3 text-sm text-white/65" />
                <p className="mt-6 text-sm text-white/60">
                  Prefer another way to reach us? <A href="/contact">Contact us</A>. Please do not send
                  passwords or API keys through the form.
                </p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm
                  compact
                  formId="api_development_project"
                  messageLabel="What needs to connect?"
                  messagePlaceholder="The systems involved, and what should happen between them..."
                />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "API development FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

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
                <span className="mt-1 block text-sm text-white/60">Compare every web service in one place.</span>
              </span>
              <Network aria-hidden="true" className="h-6 w-6 shrink-0 text-cyan-300" />
            </Link>
          </Section>
        </div>
      </div>

      {/* Final CTA */}
      <section aria-labelledby="final-cta-heading" className={`${wrap} pb-28 pt-8`}>
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-[#08090b] px-8 py-16 text-center md:px-16 md:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(14,165,233,0.22),transparent_70%)]" />
          <div className="relative">
            <Share2 aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              Let your systems do the copying
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Tell us which record your team types twice, or who is asking for access to your data. We will
              suggest the simplest dependable way to connect it.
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

// Web Application Development service page
// (/web-development/web-application-development). Supporting page of the
// Web Development pillar; moved from /services/web-application-development
// (301 in next.config.ts). See docs/SEO-WEB-APPLICATION-DEVELOPMENT-2026-12.md.
//
// Keyword ownership:
// - this page:        "web application development company/services" (+ custom
//                     web application development, web portals, browser-based
//                     business applications).
// - /web-development/custom-web-development: marketing and corporate websites.
// - frontend / backend / full-stack pages: a single discipline or team shape.
// - SaaS page: multi-tenant subscription products; custom / enterprise pages:
//   software in general, whatever it runs on.
//
// Content is carried over from the previous page (content/services.ts entry,
// wave0-batch1/04). Claims policy, as for the other migrated pages: company
// figures from lib/company.ts; no prices or delivery durations (business
// decision 2026-12-23: quote CTA only); project facts verbatim from
// content/case-studies.ts; no certification, SLA or uptime promise.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Database,
  Gauge,
  KeyRound,
  Layers,
  LayoutDashboard,
  ShieldCheck,
  Users,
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

export const WEB_APPLICATION_PATH = "/web-development/web-application-development";
const PILLAR_PATH = "/web-development";

const TITLE = "Web Application Development Services | ClickMasters";
const DESCRIPTION =
  "Custom web application development for US businesses: portals, dashboards and workflow systems with the features, integrations and security they need.";
const H1 = "Web Application Development Services for Portals, Dashboards and Workflows";
const LAST_UPDATED = "2026-12-28";
const KEYWORDS = [
  "web application development services",
  "web application development company",
  "web application development",
  "custom web application development",
  "web app development services",
  "business web applications",
  "custom web portals",
];

const TOC: TocItem[] = [
  { id: "what-is", label: "What a web application is" },
  { id: "build", label: "Web applications we build" },
  { id: "architecture", label: "How web apps are built" },
  { id: "features", label: "Features and integrations" },
  { id: "stack", label: "Technology stack" },
  { id: "quality", label: "Security and scalability" },
  { id: "process", label: "Development process" },
  { id: "industries", label: "Industries" },
  { id: "work", label: "Project evidence" },
  { id: "cost", label: "What drives cost" },
  { id: "estimate", label: "Get an estimate" },
  { id: "faq", label: "FAQs" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Web Development", path: PILLAR_PATH },
  { name: "Web Application Development", path: WEB_APPLICATION_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader {...props} toc={TOC} />;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

// Where this service sits next to its neighbours, so buyers land on the right page.
const POSITIONING: { need: string; service: LinkItem; why: string }[] = [
  {
    need: "Users sign in, work with data and complete tasks in the browser",
    service: { label: "Web application development", href: WEB_APPLICATION_PATH },
    why: "This page: the product, its workflows, features and integrations",
  },
  {
    need: "A site that presents your company, ranks and captures enquiries",
    service: { label: "Custom web development", href: "/web-development/custom-web-development" },
    why: "Informational and marketing websites",
  },
  {
    need: "Only the interface needs building or fixing",
    service: { label: "Frontend development", href: "/web-development/frontend-development" },
    why: "One layer: components, performance, accessibility",
  },
  {
    need: "Only the server, database or performance under load",
    service: { label: "Backend development", href: "/web-development/backend-development" },
    why: "One layer: APIs, data, jobs, infrastructure",
  },
  {
    need: "A single team to own the whole product over time",
    service: { label: "Full-stack development", href: "/web-development/full-stack-development" },
    why: "A team shape rather than a project",
  },
  {
    need: "A product you sell to many customers by subscription",
    service: { label: "SaaS development", href: "/software-development/saas-development" },
    why: "Adds multi-tenancy, billing and self-serve onboarding",
  },
  {
    need: "Software that is not browser-first, or spans many departments",
    service: { label: "Custom software development", href: "/software-development/custom-software-development" },
    why: "See also enterprise software development",
  },
];

// Application types carried over from the previous page's "What We Build" table.
const APP_TYPES: { type: string; does: string; link?: LinkItem }[] = [
  {
    type: "Customer, partner and employee portals",
    does: "Self-service accounts, orders, documents and support for customers; shared records and ordering for partners; requests and records for staff",
    link: { label: "Customer portal development", href: "/solutions/customer-portal/" },
  },
  {
    type: "Operations platforms and internal tools",
    does: "The system of record that replaces a web of spreadsheets: workflows, approvals and audit trails",
    link: { label: "Workflow automation", href: "/solutions/workflow-automation/" },
  },
  {
    type: "Dashboards and reporting",
    does: "Live data from several systems in one place, with drill-down and alerts",
    link: { label: "Analytics dashboards", href: "/solutions/analytics-dashboards/" },
  },
  {
    type: "SaaS products",
    does: "Browser-based products you sell to other businesses, from first release to scale",
    link: { label: "SaaS development", href: "/software-development/saas-development" },
  },
  {
    type: "Marketplaces",
    does: "Two-sided platforms with payments, matching and trust mechanics",
    link: { label: "Marketplace development", href: "/solutions/marketplace-development/" },
  },
  {
    type: "Booking and scheduling",
    does: "Availability, payments, reminders and calendars for service businesses",
    link: { label: "Booking systems", href: "/solutions/booking-system/" },
  },
  {
    type: "Legacy web application rebuilds",
    does: "Replacing ageing PHP, ASP.NET WebForms or ColdFusion applications with a modern architecture",
    link: { label: "Legacy modernization", href: "/services/legacy-software-modernization/" },
  },
];

// The main ways a web application can be delivered to the browser.
const RENDERING: { pattern: string; what: string; fits: string; tradeoff: string }[] = [
  {
    pattern: "Single-page application (SPA)",
    what: "The browser loads the application once and updates screens with data from an API",
    fits: "Tools people work in all day behind a login, such as dashboards and editors",
    tradeoff: "Slower first load and weaker search visibility for public pages",
  },
  {
    pattern: "Server-rendered application",
    what: "Each page is built on the server and sent as HTML",
    fits: "Content-heavy and public pages that must load fast and be indexed",
    tradeoff: "Rich interactions need extra client-side code",
  },
  {
    pattern: "Hybrid, such as Next.js",
    what: "Server rendering or static pages where they help, client-side interactivity where it is needed, chosen per route",
    fits: "Products with both public pages and a signed-in application",
    tradeoff: "More decisions to make per page, so conventions matter",
  },
  {
    pattern: "Progressive web app (PWA)",
    what: "A web application that can be installed and keep working offline",
    fits: "Field teams and users with unreliable connections",
    tradeoff: "Offline sync and conflict handling add real complexity",
  },
];

// Product-level features: what users get, and the decision each one needs.
const FEATURES: { feature: string; does: string; decide: ReactNode }[] = [
  {
    feature: "Sign-in and single sign-on",
    does: "Accounts, password and MFA policies, or sign-in with your company identity provider",
    decide: (
      <>
        Which users sign in how, and whether you need{" "}
        <A href="/resources/how-to/how-to-set-up-sso-for-your-saas-product/">SAML or OpenID Connect</A>
      </>
    ),
  },
  {
    feature: "Roles and permissions",
    does: "Each user sees and changes only what their role allows",
    decide: "Roles, record-level rules (for example, own region only) and who administers them",
  },
  {
    feature: "Workflows and approvals",
    does: "Requests move through steps, with owners, deadlines and status",
    decide: "Which steps are fixed in code and which administrators can configure",
  },
  {
    feature: "Dashboards and reporting",
    does: "Live figures, filters, drill-down and exports",
    decide: "Which numbers matter to whom, how fresh they must be, and whether reporting needs its own data store",
  },
  {
    feature: "Notifications",
    does: "Email, SMS and in-app messages triggered by events",
    decide: "Which events notify whom, digests versus instant alerts, and user preferences",
  },
  {
    feature: "Audit trail",
    does: "A record of who changed what and when",
    decide: "Which actions must be recorded and how long records are kept",
  },
  {
    feature: "Files and documents",
    does: "Uploads, generated PDFs, e-signature and secure sharing",
    decide: "File types and sizes, virus scanning, retention and who can download what",
  },
  {
    feature: "Search and data management",
    does: "Search, bulk edits, imports and exports",
    decide: "How much data users search, and which imports must be validated before they land",
  },
  {
    feature: "Payments",
    does: "Card payments, invoices and subscriptions through a payment provider",
    decide: (
      <>
        Which provider, refunds and failed-payment handling; see <A href="/platforms/stripe/">Stripe</A>
      </>
    ),
  },
  {
    feature: "Third-party integrations",
    does: "Data exchanged with your CRM, ERP, accounting or identity systems",
    decide: (
      <>
        Real-time webhooks or scheduled sync, which system owns each record, and what happens when a
        connection fails; see <A href="/web-development/api-development">API development and integration</A>
      </>
    ),
  },
];

const STACK: { layer: string; items: LinkItem[]; note: ReactNode }[] = [
  {
    layer: "Frontend",
    items: [
      { label: "React", href: "/technologies/react/" },
      { label: "Next.js", href: "/technologies/nextjs/" },
      { label: "Angular", href: "/technologies/angular/" },
      { label: "Vue", href: "/technologies/vuejs/" },
    ],
    note: "React with Next.js by default: server rendering for speed, a component model that scales and the largest hiring pool if you bring development in-house. Angular or Vue where your team already uses them.",
  },
  {
    layer: "Backend",
    items: [
      { label: "Node.js", href: "/technologies/nodejs/" },
      { label: "Python", href: "/technologies/python/" },
      { label: "Django", href: "/technologies/django/" },
      { label: ".NET", href: "/technologies/dotnet/" },
      { label: "Java", href: "/technologies/java/" },
    ],
    note: "Node.js for API-centric and real-time systems; Python and Django where data and AI features sit close to the product; .NET or Java where your organization standardizes on them.",
  },
  {
    layer: "Data and cloud",
    items: [
      { label: "PostgreSQL", href: "/technologies/postgresql/" },
      { label: "AWS", href: "/technologies/aws/" },
      { label: "Azure", href: "/technologies/azure/" },
    ],
    note: "PostgreSQL for most business data; AWS or Azure, ideally in cloud accounts in your name, with infrastructure defined as code where the project calls for it.",
  },
  {
    layer: "AI features",
    items: [
      { label: "RAG", href: "/technologies/rag/" },
      { label: "AI agents", href: "/technologies/agentic-ai/" },
      { label: "OpenAI", href: "/technologies/openai/" },
      { label: "Claude", href: "/technologies/anthropic-claude/" },
    ],
    note: (
      <>
        Only where they earn their place: search over your documents, or agents for workflow steps.
        See <A href="/services/ai-application-development/">AI application development</A>.
      </>
    ),
  },
];

const QUALITY: IconCard[] = [
  {
    icon: ShieldCheck,
    title: "Application security",
    body: "Permissions enforced on the server for every request, input validated, secrets kept out of code, dependencies monitored, and a review against the OWASP Top 10 before release.",
  },
  {
    icon: KeyRound,
    title: "Data protection",
    body: "Encryption in transit and at rest, personal data limited to what the workflow needs, tested backups, and an audit trail for sensitive records.",
  },
  {
    icon: Gauge,
    title: "Scalability",
    body: "Servers that can run as several copies, slow work moved to background jobs, caching where data is read far more than it changes, and load testing at the number of users you expect before release.",
  },
  {
    icon: Users,
    title: "Speed and accessibility",
    body: (
      <>
        Core Web Vitals checked as features are built, and keyboard, contrast and screen-reader
        support designed in. Deeper interface work is covered on our{" "}
        <A href="/web-development/frontend-development">frontend development</A> page.
      </>
    ),
  },
  {
    icon: Database,
    title: "Regulated data",
    body: "Where an application falls under HIPAA, SOC 2 or PCI DSS, the controls are designed into the architecture from the start. Certification and audits are separate steps carried out by your organization and its auditors.",
  },
];

type Phase = { title: string; text: ReactNode; outputs: string[] };

// The previous page's six stages, with unverified commitments removed.
const PROCESS: Phase[] = [
  {
    title: "Discovery",
    text: "Workflows mapped, integrations reviewed and a clickable prototype produced, so the quote is based on how your business actually works.",
    outputs: ["Workflow and integration map", "Prioritized feature list", "Written quote with milestones"],
  },
  {
    title: "Design",
    text: "Clickable prototypes reviewed with the people who will use the application. You sign off before development starts.",
    outputs: ["User flows and screens", "Reviewed prototype", "Design system components"],
  },
  {
    title: "Sprint development",
    text: "Features delivered in short cycles to a staging environment, demonstrated as they are finished, with room to reprioritize between cycles.",
    outputs: ["Working increments on staging", "Source code in your repository", "Sprint demos"],
  },
  {
    title: "Hardening",
    text: "Automated tests, load testing at your expected number of users, a security review against the OWASP Top 10 and user acceptance testing.",
    outputs: ["Automated test suite", "Load test results", "Security findings and fixes"],
  },
  {
    title: "Launch",
    text: "A planned data migration from the system being replaced, a staged rollout where it reduces risk, and guidance for your first users.",
    outputs: ["Production environment, in your cloud account where possible", "Data migration plan", "User guidance"],
  },
  {
    title: "Run",
    text: (
      <>
        Monitoring, patching and a planned roadmap, through{" "}
        <A href="/software-development/software-maintenance-support">maintenance and support</A> or a
        documented handover to your own team.
      </>
    ),
    outputs: ["Monitoring and alerts", "Patch and upgrade plan", "Improvement backlog"],
  },
];

const INDUSTRIES: LinkItem[] = [
  { label: "Healthcare", href: "/industries/healthcare/" },
  { label: "FinTech", href: "/industries/fintech/" },
  { label: "Insurance", href: "/industries/insurance/" },
  { label: "Logistics", href: "/industries/logistics/" },
  { label: "Real estate", href: "/industries/real-estate/" },
  { label: "Manufacturing", href: "/industries/manufacturing/" },
  { label: "Education", href: "/industries/education/" },
  { label: "Legal", href: "/industries/legal/" },
];

// Facts as published on each case study page (content/case-studies.ts),
// chosen for the browser applications users work in. Other pages use other facts.
const CASE_STUDIES = [
  {
    title: "Telehealth platform",
    client: "Telehealth startup · Healthcare",
    href: "/case-studies/healthcare-telehealth-platform/",
    relevance: "A patient portal and provider dashboard on one web platform",
    facts: ["Patient portal with appointment scheduling", "Provider dashboard showing patient history and medications", "10,000+ patients served across 12 states"],
  },
  {
    title: "Fleet management platform",
    client: "Regional logistics company · Logistics",
    href: "/case-studies/logistics-fleet-management-platform/",
    relevance: "A customer portal and dispatch dashboard used in the browser",
    facts: ["Customers track shipments with ETAs and alerts", "Self-service rescheduling and instant access to delivery documents", "On-time delivery up from 82% to 96%"],
  },
];

const COST_DRIVERS = [
  "Number of integrations, and whether the systems have usable APIs",
  "User roles and how detailed the permissions are",
  "Real-time features such as live updates, chat or tracking",
  "Compliance scope, such as HIPAA, SOC 2 or PCI DSS",
  "Data migration from the system being replaced",
  "AI features and their running costs",
];

// Carried over from the previous page; durations, hosting prices and
// unverified experience claims removed.
const FAQS = [
  {
    question: "What's the difference between a website and a web application?",
    answer:
      "A website presents information; a web application does work. It has signed-in users, data they create and change, and workflows it runs. For a marketing site, see [custom website development](/web-development/custom-web-development). For software in the browser, this page. Many businesses need both, on one stack.",
  },
  {
    question: "How long does web application development take?",
    answer:
      "It depends on the number of workflows, user roles and integrations. A focused tool or portal is quicker than a platform that replaces several systems. The timeline is set in discovery, alongside the scope and a written quote, and you see working software on staging during every sprint.",
  },
  {
    question: "How much does web application development cost?",
    answer:
      "Cost follows scope: the number of workflows and user roles, the integrations and how usable their APIs are, data migration, compliance needs and any real-time or AI features. [Contact us](/contact): after discovery you receive a free written quote with what is included, the milestones and the expected timeline, plus an estimate of running costs.",
  },
  {
    question: "Should we build a custom web application or buy off-the-shelf software?",
    answer:
      "Buy when a product covers most of the workflow at a sensible cost; build when the workflow is what makes your business different, or when subscriptions and workarounds cost more over a few years than building. Many businesses do both and connect them. See [custom vs off-the-shelf software](/blogs/custom-software-vs-off-the-shelf-software) and our [build-vs-buy framework](/frameworks/build-vs-buy/).",
  },
  {
    question: "How do you keep a web application secure?",
    answer:
      "Permissions are enforced on the server for every request, inputs are validated, data is encrypted in transit and at rest, secrets stay out of code and dependencies are monitored. Before release the application is reviewed against the OWASP Top 10. No application can be guaranteed secure, so monitoring and an audit trail help detect problems early.",
  },
  {
    question: "Will the application scale as our users grow?",
    answer:
      "It is designed for the number of users you expect, load-tested at that level before release, and monitored afterwards. When growth shows a limit, the usual steps are caching, moving slow work to background jobs and running more server copies, rather than a rewrite. Our guide to [web application performance optimization](/blogs/web-application-performance-optimization) shows how to find which limit you have reached.",
  },
  {
    question: "What if our requirements change during the project?",
    answer:
      "They usually do. Work is planned in milestones, and you can reprioritize between delivery cycles. Changes that add scope are estimated before they start, so you decide with the cost and timeline impact in front of you.",
  },
  {
    question: "Which technology should our web app use?",
    answer:
      "For most US businesses: React and Next.js, Node.js or Python, and PostgreSQL on AWS. It is mainstream, fast and easy to hire for later. The right answer still depends on your integrations, team and constraints, which is what discovery settles. Comparisons: [React vs Angular vs Vue](/compare/react-vs-angular-vs-vue/), [Node.js vs Python](/compare/nodejs-vs-python/).",
  },
  {
    question: "Can a web app work offline or on phones?",
    answer:
      "Yes. Responsive design is standard, and where field conditions demand it we build offline-tolerant [progressive web apps](/services/progressive-web-app-development/) that sync when a connection returns. If you need app store distribution or deep hardware access, see [mobile app development](/mobile-app-development/mobile-development).",
  },
  {
    question: "Can you integrate with our existing systems, such as QuickBooks, Salesforce or our ERP?",
    answer:
      "Yes. Integrations are often where most of the value is. We connect through official APIs, and where a system has none, discovery looks at options such as EDI or scheduled file exchange. See [API development and integration](/web-development/api-development).",
  },
  {
    question: "Can you rebuild our old web application?",
    answer:
      "Yes. We extract the business rules your current system has refined over years and move them to a modern platform in stages rather than in one big switch, usually with the [strangler-fig approach](/resources/architecture/strangler-fig-legacy-replacement/). See [legacy software modernization](/services/legacy-software-modernization/).",
  },
  {
    question: "Who hosts the application, and who owns the code?",
    answer:
      "You do. IP is assigned to you on payment, and we recommend the application's repositories and cloud account are in your name, with our access granted, so you are never locked in. Hosting costs depend on traffic, data and services used, and are estimated in the quote.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes, through [maintenance and support](/software-development/software-maintenance-support): monitoring, patching, dependency updates and a planned improvement backlog. Service levels are agreed for each application.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "SaaS development", href: "/software-development/saas-development" },
  { label: "Custom software development", href: "/software-development/custom-software-development" },
  { label: "Enterprise software development", href: "/software-development/enterprise-software-development" },
  { label: "Progressive web app development", href: "/services/progressive-web-app-development/" },
  { label: "UI/UX design", href: "/services/ui-ux-design/" },
  { label: "QA and software testing", href: "/services/qa-software-testing/" },
  { label: "Mobile app development", href: "/mobile-app-development/mobile-development" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "API-first development for web apps", href: "/blogs/api-first-development" },
  { label: "How to find and fix a slow web application", href: "/blogs/web-application-performance-optimization" },
  { label: "Monolith vs microservices", href: "/compare/monolith-vs-microservices/" },
  { label: "React vs Angular vs Vue", href: "/compare/react-vs-angular-vs-vue/" },
  { label: "Node.js vs Python", href: "/compare/nodejs-vs-python/" },
  { label: "How to set up SSO", href: "/resources/how-to/how-to-set-up-sso-for-your-saas-product/" },
  { label: "Strangler-fig legacy replacement", href: "/resources/architecture/strangler-fig-legacy-replacement/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const webApplicationDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: KEYWORDS,
  alternates: { canonical: canonicalUrl(WEB_APPLICATION_PATH) },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: canonicalUrl(WEB_APPLICATION_PATH),
    siteName: "ClickMasters",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(WEB_APPLICATION_PATH);
  const offers = APP_TYPES.map((x) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: x.type },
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
        name: "Web Application Development",
        alternateName: "Custom web application development",
        serviceType: "Web application development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "Web Development Services", url: canonicalUrl(PILLAR_PATH) },
          { "@type": "Service", name: "Full-Stack Development", url: canonicalUrl("/web-development/full-stack-development") },
          { "@type": "Service", name: "API Development & Integration", url: canonicalUrl("/web-development/api-development") },
          { "@type": "Service", name: "SaaS Development", url: canonicalUrl("/software-development/saas-development") },
        ],
        hasOfferCatalog: { "@type": "OfferCatalog", name: "Web applications we build", itemListElement: offers },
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
  const items = PILLARS["web-development"].services.filter((x) => x.href !== WEB_APPLICATION_PATH);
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

export function WebApplicationDevelopmentPage() {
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
              <p className={s.eyebrow}>Web application development services</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">
                {H1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                A web application is software your team or customers use in a browser to get work
                done: placing orders, approving requests, tracking jobs, reading reports. ClickMasters
                is a web application development company for US businesses. We plan and build custom
                web applications around your workflows, including customer portals, operations
                platforms, dashboards and SaaS products, connected to the systems you already use.
                You own all of the code.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
                <a href="#estimate" className={s.ctaPrimary}>
                  Discuss Your Web Application
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#build" className={s.ctaSecondary}>
                  See What We Build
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

            <HeroFormCard formId="web_application_hero" title="Tell us about your web application" />
          </div>

          <aside aria-labelledby="next-steps-heading" className={`${s.cardBase} mt-12 p-7 md:p-8`}>
            <p id="next-steps-heading" className="text-lg font-medium tracking-tight">
              What happens after you get in touch
            </p>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                ["We read your brief", `We aim to reply within ${REPLY_TIME_HOURS} hours, with questions and a first view of the scope.`],
                ["A call about users and workflows", "Who uses the application, what they need to get done and which systems it must connect to."],
                ["A written quote", "Scope, milestones and the expected timeline, usually after a short discovery phase."],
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
              {["Role-based access enforced on the server", "Cloud accounts in your name where possible", "IP assigned to you on payment"].map((p) => (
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
            <OnThisPage items={TOC} cta={{ label: "Get an estimate", href: "#estimate" }} />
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
                title: "What a web application is, and when you need one",
                lead: (
                  <>
                    A website presents information. A web application does work: people sign in,
                    create and change data, and complete tasks that the application checks and
                    records. Because it runs in the browser, your field team&rsquo;s phone, your
                    customer&rsquo;s laptop and your office desktops all use the same version, and an
                    improvement reaches everyone with one deployment. It is one part of our{" "}
                    <A href={PILLAR_PATH}>web development services</A>.
                  </>
                ),
              }}
            />
            <Table caption="Which service fits your project" minWidth="min-w-[720px]" head={["If you need", "Service", "Scope"]}>
              {POSITIONING.map((r) => (
                <tr key={r.service.href}>
                  <th scope="row" className={rowHead}>{r.need}</th>
                  <td className={td}>
                    {r.service.href === WEB_APPLICATION_PATH ? (
                      <span className="font-medium text-white/85">{r.service.label}</span>
                    ) : (
                      <A href={r.service.href}>{r.service.label}</A>
                    )}
                  </td>
                  <td className={td}>
                    {r.service.href === "/software-development/custom-software-development" ? (
                      <>
                        See also <A href="/software-development/enterprise-software-development">enterprise software development</A>
                      </>
                    ) : (
                      r.why
                    )}
                  </td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Build */}
          <Section id="build">
            <Header
              id="build-heading"
              copy={{
                kicker: "What we build",
                title: "Custom web applications we build",
                lead: "Custom web application development usually produces one of these shapes, and many projects combine two, such as a customer portal on top of an operations platform.",
              }}
            />
            <Table caption="Types of web applications and what they do" minWidth="min-w-[720px]" head={["Application type", "What it does", "Learn more"]}>
              {APP_TYPES.map((r) => (
                <tr key={r.type}>
                  <th scope="row" className={rowHead}>{r.type}</th>
                  <td className={td}>{r.does}</td>
                  <td className={td}>{r.link ? <A href={r.link.href}>{r.link.label}</A> : "Covered on this page"}</td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Architecture */}
          <Section id="architecture">
            <Header
              id="architecture-heading"
              copy={{
                kicker: "Architecture",
                title: "How a web application is built and delivered",
                lead: (
                  <>
                    Every web application has an interface in the browser, a server that applies the
                    business rules, a database and connections to other systems. The detailed engineering
                    of each layer is covered on our <A href="/web-development/frontend-development">frontend</A>,{" "}
                    <A href="/web-development/backend-development">backend</A> and{" "}
                    <A href="/web-development/full-stack-development">full-stack development</A> pages. The
                    product decision that shapes the rest is how the application reaches the browser:
                  </>
                ),
              }}
            />
            <Table caption="Ways to deliver a web application to the browser, and when each fits" minWidth="min-w-[860px]" head={["Pattern", "What it is", "Fits", "Trade-off"]}>
              {RENDERING.map((r) => (
                <tr key={r.pattern}>
                  <th scope="row" className={rowHead}>{r.pattern}</th>
                  <td className={td}>{r.what}</td>
                  <td className={td}>{r.fits}</td>
                  <td className={td}>{r.tradeoff}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-8 max-w-3xl text-sm leading-relaxed text-white/60">
              Most business applications start as one well-structured application with one database,
              which is simpler to build, test and run. See{" "}
              <A href="/compare/monolith-vs-microservices/">monolith vs microservices</A> before anyone
              proposes splitting a 40-user internal tool into services.
            </p>
          </Section>

          {/* Features */}
          <Section id="features">
            <Header
              id="features-heading"
              copy={{
                kicker: "Features",
                title: "Custom features and integrations business web apps need",
                lead: "Most of the cost and value of a business application sits in these features. Each one needs a decision early, because it shapes the data model and the screens.",
              }}
            />
            <Table caption="Common web application features, what they do and the decision each needs" minWidth="min-w-[760px]" head={["Feature", "What it does", "What to decide"]}>
              {FEATURES.map((r) => (
                <tr key={r.feature}>
                  <th scope="row" className={rowHead}>{r.feature}</th>
                  <td className={td}>{r.does}</td>
                  <td className={td}>{r.decide}</td>
                </tr>
              ))}
            </Table>
            <InlineCta
              label="Discuss Your Web Application"
              text="Have a list of features or a spreadsheet you want to replace? Send it over and we will map it to users, workflows and integrations."
            />
          </Section>

          {/* Stack */}
          <Section id="stack">
            <Header
              id="stack-heading"
              copy={{
                kicker: "Technology",
                title: "Our web application technology stack",
                lead: "Mainstream technologies that are well documented and easy to hire for, so your application does not depend on us to keep running.",
              }}
            />
            <Table caption="Technologies we use for web application development, by layer" minWidth="min-w-[640px]" head={["Layer", "Technologies", "How we use them"]}>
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
                kicker: "Built in",
                title: "Web application security and scalability",
                lead: "Scalable web applications are designed that way from the first release; security and data protection are not added just before launch.",
              }}
            />
            <IconCardGrid items={QUALITY} />
          </Section>

          {/* Process */}
          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we deliver",
                title: "Our web application development process",
                lead: (
                  <>
                    Six stages, each with outputs you approve before the next begins. Read more about{" "}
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

          {/* Industries */}
          <Section id="industries">
            <Header
              id="industries-heading"
              copy={{
                kicker: "Industries",
                title: "Web applications by industry",
                lead: "The engineering is the same; the rules differ, such as patient data in healthcare, payments regulation in fintech and dispatch in logistics.",
              }}
            />
            <p className="mt-8 max-w-3xl text-sm leading-relaxed text-white/60">
              <LinkedList items={INDUSTRIES} />, or see <A href="/industries/">all industries</A>.
            </p>
          </Section>

          {/* Evidence */}
          <Section id="work">
            <Header
              id="work-heading"
              copy={{
                kicker: "Project evidence",
                title: "Web applications we have delivered",
                lead: "Two published projects where customers, patients and staff do their work in a browser application. Features and figures are as reported on each case study page.",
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

          {/* Cost */}
          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budgeting",
                title: "What drives web application development cost",
                lead: "The number of workflows, roles and integrations moves the price of a web application far more than the choice of framework. Discovery turns them into a free written quote with what is included, the milestones and the expected timeline.",
              }}
            />
            <div className="mt-12 grid items-start gap-8 lg:grid-cols-2">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Cost drivers</h3>
                <Bullets items={COST_DRIVERS} className="mt-4 text-sm text-white/60" />
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Plan for running costs too</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/60">
                  Hosting, email, third-party services and any AI usage grow with your users. They
                  are estimated alongside the build so the total cost of ownership is clear before
                  you commit.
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
                  Get a free project estimate
                </h2>
                <p className={s.lead}>
                  Describe the application in a few sentences. We aim to reply within{" "}
                  {REPLY_TIME_HOURS} hours with questions and the next step towards a scope and a
                  written quote.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">Helpful to include</h3>
                <Bullets
                  items={["Who will use it, and what they need to get done", "The systems it must connect to", "What you use today, such as spreadsheets or an old application", "Your target launch date and any compliance needs"]}
                  className="mt-3 text-sm text-white/60"
                />
                <p className="mt-6 text-sm text-white/50">
                  Prefer to talk first? <A href="/contact">Contact us</A>.
                </p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm compact formId="web_application_development_estimate" />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Web application development FAQs" }} />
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
              <LayoutDashboard aria-hidden="true" className="h-6 w-6 shrink-0 text-cyan-300" />
            </Link>
          </Section>
        </div>
      </div>

      {/* Final CTA */}
      <section aria-labelledby="final-cta-heading" className={`${wrap} pb-28 pt-8`}>
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-[#08090b] px-8 py-16 text-center md:px-16 md:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(14,165,233,0.22),transparent_70%)]" />
          <div className="relative">
            <Layers aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              Move the work out of spreadsheets and into the browser
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Bring the workflow, the portal idea or the old application that has outgrown itself.
              You will get a straight answer on scope, stack and what to build first.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#estimate" className={s.ctaPrimary}>
                Discuss Your Web Application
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

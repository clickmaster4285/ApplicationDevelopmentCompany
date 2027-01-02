// Custom Web Development service page (/web-development/custom-web-development).
// Supporting page of the Web Development pillar; moved from
// /services/web-development (301 in next.config.ts).
// See docs/SEO-CUSTOM-WEB-DEVELOPMENT-2026-12.md.
//
// Keyword ownership:
// - this page:  "custom web development" (+ custom website development, custom
//               web development company, business website development, website
//               redesign). Angle: sites and web platforms built for one business.
// - /web-development: "web development services / company", the overview that
//   compares every service.
// - web application, frontend, backend, full-stack, e-commerce, CMS, API and PWA
//   pages own their own terms; this page summarizes and links to them.
//
// Content carried over from the previous page (content/services.ts,
// wave0-batch4/16-web-development.md): website vs web application routing,
// marketing sites, landing systems, CMS choice, rebuilds that keep SEO,
// engineering standards and FAQs. Claims policy as for the other migrated pages:
// company figures from lib/company.ts; commitments from content/about.ts only; no
// prices, durations or guarantees; case-study facts from content/case-studies.ts.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  FileText,
  Globe,
  Megaphone,
  Plug,
  RefreshCw,
  ShieldCheck,
  Wrench,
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
import { A, Bullets, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const CUSTOM_WEB_PATH = "/web-development/custom-web-development";
const PILLAR_PATH = "/web-development";
const WEB_APPLICATION_PATH = "/web-development/web-application-development";
const FRONTEND_PATH = "/web-development/frontend-development";
const BACKEND_PATH = "/web-development/backend-development";
const FULL_STACK_PATH = "/web-development/full-stack-development";
const ECOMMERCE_PATH = "/web-development/ecommerce-development";
const ENTERPRISE_PATH = "/web-development/enterprise-web-development";
const API_PATH = "/web-development/api-development";
const PWA_PATH = "/services/progressive-web-app-development/";
const CMS_PATH = "/services/cms-development/";
const MAINTENANCE_PATH = "/software-development/software-maintenance-support";
const VITALS_GUIDE = "/resources/best-practices/web-performance-core-web-vitals/";

const TITLE = "Custom Web Development Services | ClickMasters";
const DESCRIPTION =
  "Custom web development for growing businesses: company websites, portals, content platforms and rebuilds, designed around your goals and existing systems.";
const H1 = "Custom Web Development Services for Growing Businesses";
const CTA_LABEL = "Discuss Your Web Development Project";
const LAST_UPDATED = "2026-12-28";

const TOC: TocItem[] = [
  { id: "what-is", label: "What it is" },
  { id: "services", label: "What we build" },
  { id: "which-service", label: "Which service you need" },
  { id: "solutions", label: "Types of web solutions" },
  { id: "industries", label: "Industries" },
  { id: "technology", label: "Technology" },
  { id: "process", label: "Process" },
  { id: "performance", label: "Performance" },
  { id: "security", label: "Security and reliability" },
  { id: "seo", label: "SEO foundations" },
  { id: "work", label: "Project evidence" },
  { id: "why-us", label: "Why ClickMasters" },
  { id: "estimate", label: "Start a project" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Web Development", path: PILLAR_PATH },
  { name: "Custom Web Development", path: CUSTOM_WEB_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader toc={TOC} {...props} />;
}

/** External reference: official documentation only. */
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

const APPROACHES: { option: string; suits: string; limits: string }[] = [
  {
    option: "Template or site builder",
    suits: "A simple site that must go live quickly, with standard pages and few integrations",
    limits: "Layout, speed and features stay within what the theme and its plugins allow",
  },
  {
    option: "WordPress with a custom theme",
    suits: "Content-led sites where editors publish often and already know the tool",
    limits: "Needs a short, maintained plugin list; not a good base for complex signed-in software",
  },
  {
    option: "Fully custom, with a headless CMS",
    suits: "Distinct design, several integrations, more than one site or app sharing content",
    limits: "More to plan and build at the start, and it needs a developer for structural changes",
  },
];

type ServiceItem = { icon: typeof Globe; title: string; body: ReactNode; deliverables: string[] };

const SERVICES: ServiceItem[] = [
  {
    icon: Globe,
    title: "Company and marketing websites",
    body: (
      <>
        A site with two jobs: help the right people find you, and make it easy for them to get in
        touch. We usually build on <A href="/technologies/nextjs/">Next.js</A>, with pages planned
        around the questions your buyers ask.
      </>
    ),
    deliverables: ["Page structure and content plan", "Responsive design and build", "Inquiry forms connected to your inbox or CRM"],
  },
  {
    icon: Megaphone,
    title: "Landing page systems",
    body: "Campaigns stall when every new page needs a developer. We build a set of approved page sections your marketing team can assemble, so new pages stay on brand and load quickly.",
    deliverables: ["Reusable page sections", "Editing guidance for your team", "Analytics events for each form and button"],
  },
  {
    icon: FileText,
    title: "Content platforms and CMS builds",
    body: (
      <>
        Sanity, Contentful, Strapi or <A href="/platforms/wordpress/">WordPress</A>, chosen by how
        your team writes, reviews and publishes. Our <A href={CMS_PATH}>CMS development</A> page
        covers the options in more depth.
      </>
    ),
    deliverables: ["Content model matched to your workflow", "Roles, drafts and preview", "Migration of the content worth keeping"],
  },
  {
    icon: RefreshCw,
    title: "Website redesigns and rebuilds",
    body: "For sites that are slow, hard to change or no longer reflect the business. Before anything is replaced we list the pages that earn traffic and inquiries, so they are carried over on purpose.",
    deliverables: ["Audit of the current site", "Old-to-new URL map with permanent redirects", "Search and error checks after the switch"],
  },
  {
    icon: Plug,
    title: "Integrated web features",
    body: (
      <>
        Quote requests, booking, gated documents, calculators and customer log-ins, joined to the
        systems you already run. Where the integration is the main work, see{" "}
        <A href={API_PATH}>API development and integration</A>.
      </>
    ),
    deliverables: ["Connections to CRM, ERP, payment or email tools", "Handling for failed or delayed syncs", "Notes on what each connection sends"],
  },
  {
    icon: Wrench,
    title: "Care and improvement after launch",
    body: (
      <>
        A website is never finished. We handle updates, fixes and small improvements, or hand over
        with documentation if your own team will run it.{" "}
        <A href={MAINTENANCE_PATH}>Maintenance and support</A> explains how that works.
      </>
    ),
    deliverables: ["Dependency and security updates", "Error and performance monitoring", "A prioritized list of improvements"],
  },
];

// Ten services, each with the problem it solves and a link to its own page.
const ROUTES: { service: string; href: string; covers: string; problem: string }[] = [
  { service: "Custom web development", href: CUSTOM_WEB_PATH, covers: "Websites, portals and content platforms shaped around one business", problem: "A template no longer fits your brand, content or systems" },
  { service: "Web application development", href: WEB_APPLICATION_PATH, covers: "Signed-in software: accounts, workflows, permissions", problem: "Work is stuck in spreadsheets and email threads" },
  { service: "Frontend development", href: FRONTEND_PATH, covers: "Screens, components, accessibility, browser performance", problem: "The interface is slow, inconsistent or hard to use" },
  { service: "Backend development", href: BACKEND_PATH, covers: "Databases, business logic, queues, server performance", problem: "Data is unreliable or the server struggles under load" },
  { service: "Full-stack development", href: FULL_STACK_PATH, covers: "One team across interface, server and database", problem: "Features wait on hand-offs between teams or vendors" },
  { service: "E-commerce development", href: ECOMMERCE_PATH, covers: "Storefronts, checkout, B2B ordering, stock and order sync", problem: "The shop cannot support how you sell or fulfil" },
  { service: "Enterprise web development", href: ENTERPRISE_PATH, covers: "Multi-department systems with single sign-on and audit history", problem: "Departments run separate tools that do not agree" },
  { service: "API development and integration", href: API_PATH, covers: "REST and GraphQL APIs, webhooks, system connections", problem: "People re-type data from one system into another" },
  { service: "Progressive web app development", href: PWA_PATH, covers: "Installable web apps with offline support", problem: "Staff or customers need app-like access without an app store" },
  { service: "Software maintenance and support", href: MAINTENANCE_PATH, covers: "Upgrades, fixes, monitoring and staged rebuilds", problem: "The site works, but every change feels risky" },
];

const SOLUTIONS: { type: string; link?: LinkItem; purpose: string; features: string; example: string }[] = [
  { type: "Business websites", purpose: "Explain what you do and turn visitors into inquiries", features: "Service pages, forms, CMS, analytics", example: "A regional firm replacing a dated brochure site" },
  { type: "Custom web portals", link: { label: "Customer portal development", href: "/solutions/customer-portal/" }, purpose: "Give one audience a private place to get things done", features: "Log-in, documents, requests, messages", example: "Suppliers checking purchase orders and payment status" },
  { type: "Customer dashboards", link: { label: "Analytics dashboards", href: "/solutions/analytics-dashboards/" }, purpose: "Show customers their own data without a phone call", features: "Charts, filters, exports, alerts", example: "Usage and invoice history for account holders" },
  { type: "Enterprise web platforms", link: { label: "Employee portals", href: "/solutions/employee-portal/" }, purpose: "Support many departments from one place", features: "Single sign-on, roles, approvals, audit log", example: "An employee portal replacing several intranet tools" },
  { type: "E-commerce platforms", link: { label: "E-commerce development", href: ECOMMERCE_PATH }, purpose: "Sell online with accurate stock and orders", features: "Catalog, checkout, account terms, order tracking", example: "A distributor letting trade customers reorder online" },
  { type: "SaaS web applications", link: { label: "SaaS development", href: "/software-development/saas-development" }, purpose: "Sell software by subscription", features: "Tenants, plans, billing, onboarding", example: "An industry specialist turning a process into a product" },
  { type: "Booking and scheduling systems", link: { label: "Booking systems", href: "/solutions/booking-system/" }, purpose: "Let people reserve time without calling", features: "Live availability, deposits, reminders, calendar sync", example: "A clinic or studio with several locations" },
  { type: "Internal management systems", link: { label: "Workflow automation", href: "/solutions/workflow-automation/" }, purpose: "Run daily operations in one shared tool", features: "Task queues, approvals, reports, permissions", example: "Job tracking that replaces a shared spreadsheet" },
  { type: "Self-service web applications", link: { label: "Ticketing systems", href: "/solutions/ticketing-system/" }, purpose: "Reduce routine requests to your team", features: "Guided forms, status updates, knowledge base", example: "Customers changing details or raising a ticket" },
  { type: "Data-driven web platforms", link: { label: "Data analytics", href: "/ai-data-cloud-development/data-analytics" }, purpose: "Turn stored data into something people can search and use", features: "Search, filtering, imports, scheduled updates", example: "A directory or market-data site with a large catalog" },
];

const INDUSTRIES: { name: string; href: string; text: string }[] = [
  { name: "Healthcare", href: "/industries/healthcare/", text: "Patient portals, appointment scheduling, admin tools and controlled access to sensitive records." },
  { name: "Finance and FinTech", href: "/industries/fintech/", text: "Client portals, onboarding steps, account dashboards and interfaces with strong sign-in." },
  { name: "E-commerce and retail", href: "/industries/ecommerce/", text: "Online stores, product catalogs, order tracking and stock connections." },
  { name: "Education", href: "/industries/education/", text: "Learning portals, course management, enrollment and administrative systems." },
  { name: "Real estate", href: "/industries/real-estate/", text: "Listings, property search, agent portals and inquiry management." },
  { name: "Logistics", href: "/industries/logistics/", text: "Shipment tracking pages, dispatch dashboards and customer portals." },
  { name: "Manufacturing", href: "/industries/manufacturing/", text: "Dealer portals, production dashboards and workflows connected to ERP." },
  { name: "Professional services", href: "/industries/professional-services/", text: "Firm websites, client portals, document sharing and project tracking." },
];

const TECHNOLOGY: { role: string; items: LinkItem[]; when: string; solves: string }[] = [
  {
    role: "Interface",
    items: [{ label: "React", href: "/technologies/react/" }, { label: "Next.js", href: "/technologies/nextjs/" }, { label: "TypeScript", href: "/technologies/typescript/" }],
    when: "Sites that need search visibility and interactive parts on the same pages",
    solves: "Pages arrive as finished HTML, then become interactive where needed",
  },
  {
    role: "Existing Vue or Angular code",
    items: [{ label: "Vue.js", href: "/technologies/vuejs/" }, { label: "Angular", href: "/technologies/angular/" }],
    when: "Your team already maintains one of them",
    solves: "Avoids a rewrite that brings no benefit to users",
  },
  {
    role: "Server and APIs",
    items: [{ label: "Node.js", href: "/technologies/nodejs/" }, { label: "Python", href: "/technologies/python/" }, { label: "Laravel", href: "/technologies/laravel/" }],
    when: "Node.js for shared TypeScript code, Python for data-heavy work, Laravel for existing PHP systems",
    solves: "Business rules live in one place instead of in each screen",
  },
  {
    role: "Data",
    items: [{ label: "PostgreSQL", href: "/technologies/postgresql/" }, { label: "MongoDB", href: "/technologies/mongodb/" }, { label: "Redis", href: "/technologies/redis/" }],
    when: "PostgreSQL by default; MongoDB for variable documents; Redis for caching and sessions",
    solves: "Keeps records consistent and repeat reads fast",
  },
  {
    role: "Content editing",
    items: [{ label: "WordPress", href: "/platforms/wordpress/" }, { label: "Headless CMS", href: CMS_PATH }],
    when: "WordPress for familiar editing; headless when content feeds several sites or apps",
    solves: "Editors publish without waiting for a release",
  },
  {
    role: "Hosting and delivery",
    items: [{ label: "Vercel", href: "/platforms/vercel/" }, { label: "AWS", href: "/technologies/aws/" }, { label: "Cloudflare", href: "/platforms/cloudflare/" }],
    when: "Vercel for Next.js sites, AWS when you need more control, Cloudflare for caching and protection",
    solves: "Serves pages close to visitors and absorbs traffic spikes",
  },
];

const PROCESS: { title: string; text: string }[] = [
  { title: "Requirements and discovery", text: "We talk to the people who own the site and the people who use it, review analytics and current content, and agree what the project must change. You get a written scope that also says what is left out." },
  { title: "Technical planning and architecture", text: "We decide how each type of page is rendered, which CMS and hosting fit, and how your systems connect. For a rebuild, this is where every existing URL is listed and given a destination." },
  { title: "UI/UX design", text: "Page structure first, then visual design, starting from the phone layout. If your brand agency already has Figma files, we build from those and point out anything costly before it is approved." },
  { title: "Frontend engineering", text: "Designs become reusable components with real headings, labels and keyboard support. You review working pages on a staging site rather than screenshots." },
  { title: "Backend engineering", text: "Forms, accounts, permissions and business rules are built on the server, where a visitor cannot bypass them. Automated tests cover the rules that would hurt most if they broke." },
  { title: "Integration and data management", text: "Content is migrated, CRM or ERP connections are tested with realistic data, and failed syncs are logged and retried instead of disappearing." },
  { title: "Quality assurance", text: "We check browsers, devices, forms, accessibility and security, and load test where traffic or features call for it. Remaining issues are listed with an agreed decision on each." },
  { title: "Deployment and launch", text: "Redirects, analytics, metadata and monitoring are verified as part of the release, using our launch checklist. Repositories and hosting accounts are in your name where possible." },
  { title: "Ongoing maintenance", text: "Updates, monitoring and planned improvements continue under a support arrangement, or your team takes over with documentation." },
];

const PERFORMANCE: { area: string; practice: ReactNode }[] = [
  { area: "Loading (LCP)", practice: "Prioritize the main image or heading, and keep anything that delays it out of the first request. Google’s “good” threshold is 2.5 seconds or less." },
  { area: "Responsiveness (INP)", practice: "Ship less JavaScript and break up long tasks so taps and clicks get a quick response. The threshold is 200 milliseconds or less." },
  { area: "Visual stability (CLS)", practice: "Reserve space for images, banners and fonts so the page does not jump. The threshold is 0.1 or less." },
  { area: "Rendering", practice: "Static pages for content that changes rarely, server rendering for content that must be current, and browser rendering only for truly interactive parts." },
  { area: "Images and layout", practice: "Modern formats, correctly sized files for each screen, and lazy loading for images further down the page." },
  { area: "Caching and database", practice: "CDN and server caching for repeat requests, plus indexes and query checks for pages built from large tables." },
];

const SECURITY: { area: string; practice: string }[] = [
  { area: "Sign-in and sessions", practice: "Established authentication libraries or your identity provider, multi-factor options, and sessions that expire and can be revoked." },
  { area: "Permissions", practice: "Role-based access checked on the server for every request, not just hidden buttons." },
  { area: "Input and APIs", practice: "Validation of everything a visitor or partner system sends, parameterized queries, rate limits and scoped API keys." },
  { area: "Data protection", practice: "HTTPS throughout, access limited to the people who need it, and only the personal data the feature requires." },
  { area: "Dependencies and secrets", practice: "Dependency, static and secret scanning run before code is merged." },
  { area: "Monitoring and recovery", practice: "Error alerts, useful logs, scheduled backups and a restore procedure agreed for the project." },
];

const SEO_FOUNDATIONS = [
  "Logical structure with crawlable links and short, readable URLs",
  "Semantic HTML with one clear main heading per page",
  "Unique titles, descriptions and canonical tags",
  "Structured data that matches what the page shows",
  "XML sitemaps that list only live, indexable pages",
  "Responsive pages with the same content on mobile and desktop",
  "Compressed images with useful alternative text",
  "Permanent redirects for every moved page",
];

// Facts from content/case-studies.ts.
const CASE_STUDIES = [
  {
    href: "/case-studies/logistics-fleet-management-platform/",
    sector: "Logistics",
    title: "Fleet management platform",
    relevance: "a customer-facing portal built on live operational data.",
    facts: ["Customer portal where customers see their shipments with ETAs and alerts", "Dispatch dashboard with a live view of vehicles, status and location"],
  },
  {
    href: "/case-studies/ecommerce-ops-platform/",
    sector: "Consumer goods",
    title: "E-commerce operations platform",
    relevance: "self-service for shoppers, connected to several sales channels.",
    facts: ["Self-service returns portal with automated processing", "One source of inventory across Shopify, Amazon and warehouses"],
  },
];

const WHY_US: { title: string; text: ReactNode }[] = [
  { title: `Building software since ${FOUNDED_YEAR}`, text: `${PROJECTS_LABEL} projects delivered for ${CLIENTS_LABEL} clients.` },
  { title: "Website and application in one team", text: "Many businesses need a public site and a signed-in area. The same team can build both, so design and data stay consistent." },
  { title: "Advice that includes “do less”", text: <>If a template, a theme rebuild or a small fix is enough, we will say so. The <A href="/frameworks/build-vs-buy/">build-vs-buy framework</A> helps you check our reasoning.</> },
  { title: "A written quote first", text: "You receive scope, milestones and an expected timeline before you commit to anything. We are happy to sign an NDA first." },
  { title: "You own the result", text: "IP is assigned to you on payment, and repositories and cloud accounts are set up in your name where possible." },
  { title: "Security practices in writing", text: <>Access control, code review and secret handling are described on our <A href="/about/security">security practices page</A>.</> },
];

const COST_DRIVERS = [
  "Number of different page types, not the number of pages",
  "Custom design, or build from existing designs",
  "Systems to connect, and how good their APIs are",
  "Log-ins, roles and other application features",
  "Amount of content to move, rewrite or translate",
];

const FAQS = [
  {
    question: "What does custom web development include?",
    answer:
      "Usually discovery, content structure, design, frontend and backend development, CMS setup, integrations, testing, launch and care afterwards. You can also take part of it, such as development from your own designs. The written quote lists exactly what is included.",
  },
  {
    question: "What is the difference between a website and a web application?",
    answer:
      "A website mainly presents information. A web application has people signing in to create, change and track something. If yours is mostly the second, start with [web application development](/web-development/web-application-development). Many projects combine both, ideally on one stack.",
  },
  {
    question: "Do I need a custom website, or is a template enough?",
    answer:
      "A template is often enough for a small site with standard pages. Custom work makes sense when you need a distinct design, connections to business systems, strict performance targets or features a theme cannot provide without a pile of plugins.",
  },
  {
    question: "Should we use WordPress or a headless CMS?",
    answer:
      "WordPress suits teams that publish often and value a familiar editor, provided the plugin list stays short and maintained. A headless CMS suits sites that need more design freedom or share content across several channels. We work with both and put the recommendation in writing.",
  },
  {
    question: "How much does custom web development cost?",
    answer:
      "It depends on the page types, design work, integrations, log-in features and content migration. [Contact us](/contact) with a short description and we will send a free written quote with scope and milestones.",
  },
  {
    question: "How long does a custom website take to build?",
    answer:
      "It depends on scope and on how quickly content and approvals are ready, which is often the slowest part. Your quote includes an expected timeline by milestone, so you can plan around real dates.",
  },
  {
    question: "Will rebuilding our website hurt our search rankings?",
    answer:
      "Some movement is normal while search engines process a change. The usual cause of lasting losses is avoidable: missing redirects, dropped pages or changed content. We map every old URL, use permanent redirects, keep important content and check indexing after launch. No one can guarantee rankings.",
  },
  {
    question: "Can you modernize our website without starting again?",
    answer:
      "Often, yes. We review the code, content and performance first. Options include upgrading the framework, replacing only the frontend, or rebuilding one section at a time while the current site stays live.",
  },
  {
    question: "Can the website connect to our CRM or ERP?",
    answer:
      "Yes, if the system offers an API, webhooks or another supported way to exchange data. We confirm that early, because the quality of the other system’s API often decides how much work the connection takes.",
  },
  {
    question: "Can you work with our designers or brand agency?",
    answer:
      "Yes. We build from existing Figma files and design systems, and tell you early if something in the design will be slow, inaccessible or expensive to build.",
  },
  {
    question: "Who hosts and maintains the site after launch?",
    answer:
      "We deploy to hosting such as Vercel, AWS or Cloudflare, in your own accounts where possible. After that you can use our [maintenance and support](/software-development/software-maintenance-support) or run it with your own team.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "CMS development", href: CMS_PATH },
  { label: "UI/UX design", href: "/services/ui-ux-design/" },
  { label: "Custom software development", href: "/software-development/custom-software-development" },
  { label: "SaaS development", href: "/software-development/saas-development" },
  { label: "Mobile app development", href: "/mobile-app-development" },
  { label: "Cloud application development", href: "/services/cloud-application-development/" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Website launch checklist", href: "/resources/checklists/website-launch-checklist/" },
  { label: "Core Web Vitals guide", href: VITALS_GUIDE },
  { label: "Accessibility for business apps", href: "/resources/ui-ux-design/accessibility-wcag-business-apps/" },
  { label: "Form design that converts", href: "/resources/ui-ux-design/form-design-conversion/" },
  { label: "Next.js vs React", href: "/compare/nextjs-vs-react/" },
  { label: "Custom vs off-the-shelf software", href: "/blogs/custom-software-vs-off-the-shelf-software/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const customWebDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(CUSTOM_WEB_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(CUSTOM_WEB_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(CUSTOM_WEB_PATH);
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
        name: "Custom Web Development",
        alternateName: "Custom website development",
        serviceType: "Custom web development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "Web Development Services", url: canonicalUrl(PILLAR_PATH) },
          { "@type": "Service", name: "Web Application Development", url: canonicalUrl(WEB_APPLICATION_PATH) },
          { "@type": "Service", name: "CMS Development", url: canonicalUrl(CMS_PATH) },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Custom web development services",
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

/** Two-column "area / what we do" grid used by the performance and security sections. */
function PracticeGrid({ items }: { items: { area: string; practice: ReactNode }[] }) {
  return (
    <dl className="mt-12 grid gap-5 md:grid-cols-2">
      {items.map((x) => (
        <div key={x.area} className={`${s.cardBase} p-6`}>
          <dt className="font-medium text-white/90">{x.area}</dt>
          <dd className="mt-2 text-sm leading-relaxed text-white/65">{x.practice}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The other services of the Web Development pillar, from lib/pillars.ts. */
function WebDevelopmentSiblings() {
  const items = PILLARS["web-development"].services.filter((x) => x.href !== CUSTOM_WEB_PATH);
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

export function CustomWebDevelopmentPage() {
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
              <p className={s.eyebrow}>Custom web development</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">
                {H1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                ClickMasters designs and builds company websites, content platforms and customer portals
                for US businesses that have outgrown a template, and rebuilds the sites that hold them
                back. You get a site that fits how you work, connects to the systems you already use,
                and can be updated by your own team.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
                <a href="#estimate" className={s.ctaPrimary}>
                  {CTA_LABEL}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#services" className={s.ctaSecondary}>
                  Explore Our Services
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

            <HeroFormCard formId="custom_web_development_hero" title="Tell us about your web project" />
          </div>

          <aside aria-labelledby="next-steps-heading" className={`${s.cardBase} mt-12 p-7 md:p-8`}>
            <p id="next-steps-heading" className="text-lg font-medium tracking-tight">
              What happens after you get in touch
            </p>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                ["We read your message", `We aim to reply within ${REPLY_TIME_HOURS} hours, with questions about your goals and current site.`],
                ["We suggest a route", "New build, staged rebuild, theme work or a smaller fix, with the reasons."],
                ["You get a written quote", "Free, with scope, milestones and an expected timeline."],
              ].map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-xs text-cyan-200">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-medium text-white/90">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/60">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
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

          <Section id="what-is">
            <Header
              id="what-is-heading"
              copy={{
                kicker: "Definition",
                title: "What custom web development means",
                lead: (
                  <>
                    Custom web development is designing and coding a website or web platform around one
                    business, instead of fitting the business into a ready-made theme. It is one of our{" "}
                    <A href={PILLAR_PATH}>web development services</A>.
                  </>
                ),
              }}
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">The parts of a modern website</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  The <strong className="font-medium text-white/85">frontend</strong> is what visitors see, and
                  it has to adapt to phones, tablets and desktops. The{" "}
                  <strong className="font-medium text-white/85">backend</strong> stores content in a database,
                  runs business rules and talks to other systems through APIs. Speed, security and
                  regular updates cut across both, so they are planned from the start.
                </p>
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Website or web application?</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  If the site presents your business, you need a website and this is the right page. If
                  people sign in and do work there, you need{" "}
                  <A href={WEB_APPLICATION_PATH}>web application development</A>. If you need both, such as
                  a public site with a customer area, we plan them together.
                </p>
              </div>
            </div>
            <h3 className="mt-14 text-lg font-medium tracking-tight">Template, WordPress or fully custom</h3>
            <Table caption="Three ways to build a business website" minWidth="min-w-[680px]" head={["Approach", "Suits", "Trade-offs"]}>
              {APPROACHES.map((r) => (
                <tr key={r.option}>
                  <th scope="row" className={rowHead}>{r.option}</th>
                  <td className={td}>{r.suits}</td>
                  <td className={td}>{r.limits}</td>
                </tr>
              ))}
            </Table>
          </Section>

          <Section id="services">
            <Header
              id="services-heading"
              copy={{
                kicker: "What we build",
                title: "Custom website development, from first page to upkeep",
                lead: "Take the whole project or only the part you are missing. Each card lists what you receive.",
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

          <Section id="which-service">
            <Header
              id="which-service-heading"
              copy={{
                kicker: "Find your starting point",
                title: "Which web development service do you need?",
                lead: "Start from the problem. If your project is mainly one of these, its own page goes deeper.",
              }}
            />
            <Table caption="Ten web development services and the problem each one solves" minWidth="min-w-[720px]" head={["If this sounds familiar", "Service", "What it covers"]}>
              {ROUTES.map((r) => (
                <tr key={r.service}>
                  <th scope="row" className={rowHead}>{r.problem}</th>
                  <td className={td}>
                    {r.href === CUSTOM_WEB_PATH ? (
                      <span className="font-medium text-white/85">{r.service} (this page)</span>
                    ) : (
                      <A href={r.href}>{r.service}</A>
                    )}
                  </td>
                  <td className={td}>{r.covers}</td>
                </tr>
              ))}
            </Table>
          </Section>

          <Section id="solutions">
            <Header
              id="solutions-heading"
              copy={{
                kicker: "Types of solutions",
                title: "Where your project fits, and what it usually needs",
                lead: "The type of project decides most of the features. Larger applications have their own service pages, linked in the last column. Examples show where each type fits; they are not client references.",
              }}
            />
            <Table caption="Types of web solutions with purpose, common features and an example" minWidth="min-w-[860px]" head={["Type", "Purpose", "Common features", "Example and related page"]}>
              {SOLUTIONS.map((r) => (
                <tr key={r.type}>
                  <th scope="row" className={rowHead}>{r.type}</th>
                  <td className={td}>{r.purpose}</td>
                  <td className={td}>{r.features}</td>
                  <td className={td}>
                    {r.example}
                    {r.link && (
                      <span className="mt-2 block">
                        <A href={r.link.href}>{r.link.label}</A>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </Table>
          </Section>

          <Section id="industries">
            <Header
              id="industries-heading"
              copy={{
                kicker: "Industries",
                title: "Custom web projects by industry",
                lead: "Typical requests in each sector. Any regulatory duties that apply to you are confirmed with your own advisers during discovery and built into the scope.",
              }}
            />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2">
              {INDUSTRIES.map((x) => (
                <li key={x.name} className={`${s.cardBase} p-6`}>
                  <h3 className="text-lg font-medium tracking-tight">
                    <A href={x.href}>{x.name}</A>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{x.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="technology">
            <Header
              id="technology-heading"
              copy={{
                kicker: "Technology",
                title: "Technology, by the job it does",
                lead: "No stack is best for everything. This is where we usually start, and when we would choose something else.",
              }}
            />
            <Table caption="Web technologies by role, when they fit and what they solve" minWidth="min-w-[860px]" head={["Role", "Technologies", "When it fits", "What it solves"]}>
              {TECHNOLOGY.map((r) => (
                <tr key={r.role}>
                  <th scope="row" className={rowHead}>{r.role}</th>
                  <td className={td}><LinkedList items={r.items} /></td>
                  <td className={td}>{r.when}</td>
                  <td className={td}>{r.solves}</td>
                </tr>
              ))}
            </Table>
          </Section>

          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we work",
                title: "Our custom web development process",
                lead: (
                  <>
                    Nine stages. You approve the scope and milestones before the build starts, and smaller
                    projects combine some of them. See also <A href="/process">how we run projects</A> and the{" "}
                    <A href="/resources/checklists/website-launch-checklist/">website launch checklist</A>.
                  </>
                ),
              }}
            />
            <ol className="mt-14 grid gap-5 md:grid-cols-2">
              {PROCESS.map((p, i) => (
                <li key={p.title} className={`${s.cardBase} p-6 md:p-7`}>
                  <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-xl font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{p.text}</p>
                </li>
              ))}
            </ol>
            <InlineCta
              label={CTA_LABEL}
              text="Planning a new site, or worried about replacing an old one? Send us the address and what you want to change."
            />
          </Section>

          <Section id="performance">
            <Header
              id="performance-heading"
              copy={{
                kicker: "Performance",
                title: "How we keep a custom website fast",
                lead: (
                  <>
                    Google measures real visits with three{" "}
                    <Ext href="https://web.dev/articles/vitals">Core Web Vitals</Ext>, judged at the 75th
                    percentile on mobile and desktop separately. We set targets early and measure
                    against them; actual results also depend on content, third-party scripts and visitors’ devices.
                  </>
                ),
              }}
            />
            <PracticeGrid items={PERFORMANCE} />
            <p className="mt-8 text-sm leading-relaxed text-white/65">
              Our <A href={VITALS_GUIDE}>Core Web Vitals guide</A> explains the common causes of a slow page.
            </p>
          </Section>

          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Security and reliability",
                title: "Security and reliability, even on “just a website”",
                lead: (
                  <>
                    A defaced or leaking website is a business problem whatever its size. We use the{" "}
                    <Ext href="https://top10.owasp.org/2025">OWASP Top 10:2025</Ext> as a checklist of common
                    risks. It is a reference, not a certification, and no site can be guaranteed secure.
                  </>
                ),
              }}
            />
            <PracticeGrid items={SECURITY} />
          </Section>

          <Section id="seo">
            <Header
              id="seo-heading"
              copy={{
                kicker: "Search",
                title: "Web development and SEO",
                lead: "Development gives search engines a site they can crawl and understand. It does not guarantee rankings, which also depend on your content, competition and reputation.",
              }}
            />
            <div className={`${s.cardBase} mt-12 p-7`}>
              <h3 className="text-lg font-medium tracking-tight">Built into every site</h3>
              <Bullets items={SEO_FOUNDATIONS} className="mt-4 grid gap-x-8 text-sm text-white/65 sm:grid-cols-2" />
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">JavaScript and rendering</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  Google can run JavaScript, but its{" "}
                  <Ext href="https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics">own guidance</Ext>{" "}
                  still calls server-side or pre-rendering a good idea, because it is faster for users and
                  not every bot runs scripts. So we deliver content pages as complete HTML.
                </p>
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Moving an existing site</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  We redirect each old page straight to its closest new match, not to the homepage, and
                  recommend keeping redirects for at least a year, in line with{" "}
                  <Ext href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes">Google’s site move advice</Ext>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="work">
            <Header
              id="work-heading"
              copy={{
                kicker: "Project evidence",
                title: "Web-based systems we have delivered",
                lead: "Two published projects with customer-facing web portals. We have not yet published a case study for a marketing website, so ask us about relevant work when you get in touch.",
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
                title: "What you can expect from working with us",
                lead: "What we do, and what we agree with you in writing.",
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
                  Discuss your web development project
                </h2>
                <p className={s.lead}>
                  Tell us what the site needs to do. We aim to reply within {REPLY_TIME_HOURS} hours with
                  questions and the next step towards a free written quote.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">What affects your quote</h3>
                <Bullets items={COST_DRIVERS} className="mt-3 text-sm text-white/65" />
                <p className="mt-6 text-sm text-white/60">
                  Prefer another way to reach us? <A href="/contact">Contact us</A>.
                </p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm compact formId="custom_web_development_project" />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Custom web development FAQs" }} />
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
              <Globe aria-hidden="true" className="h-6 w-6 shrink-0 text-cyan-300" />
            </Link>
          </Section>
        </div>
      </div>

      {/* Final CTA */}
      <section aria-labelledby="final-cta-heading" className={`${wrap} pb-28 pt-8`}>
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-[#08090b] px-8 py-16 text-center md:px-16 md:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(14,165,233,0.22),transparent_70%)]" />
          <div className="relative">
            <ShieldCheck aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              A website built around your business
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Bring the current site, a sketch or a list of problems. We will tell you what is worth
              keeping and what to build first.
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

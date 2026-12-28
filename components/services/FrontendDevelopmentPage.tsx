// Frontend Development service page (/web-development/frontend-development).
// Supporting page of the Web Development pillar; moved from
// /services/frontend-development (301 in next.config.ts).
// See docs/SEO-FRONTEND-DEVELOPMENT-2026-12.md.
//
// Keyword ownership:
// - this page:  "frontend development services" (+ frontend development company,
//               React / Next.js frontend development, frontend performance,
//               frontend modernization).
// - web application page: the whole browser application; backend page: server
//   side; full-stack page: one team across both; /technologies/react/ and
//   /technologies/nextjs/: the frameworks themselves.
//
// Content carried over from the previous page (content/services.ts,
// wave1-generated/services/frontend-development.md): positioning, the three
// service lines, delivery approach, the "right investment" section and the
// FAQs. Claims policy as for the other migrated pages: company figures from
// lib/company.ts only; no prices, delivery durations, ratings, retention or
// 24/7 promises; no project outcomes we cannot point to. Core Web Vitals
// thresholds are from web.dev (checked 2026-12-28).
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Accessibility,
  ArrowRight,
  Blocks,
  CheckCircle2,
  ChevronRight,
  Code2,
  Gauge,
  GitBranch,
  Layers,
  LayoutDashboard,
  MonitorSmartphone,
  Network,
  RefreshCw,
  ShieldCheck,
  TestTube2,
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

export const FRONTEND_PATH = "/web-development/frontend-development";
const PILLAR_PATH = "/web-development";
const WEB_APPLICATION_PATH = "/web-development/web-application-development";

const TITLE = "Frontend Development Services | ClickMasters";
const DESCRIPTION =
  "Frontend development services for US businesses: React and Next.js interfaces, design systems, accessibility and Core Web Vitals work. You own the code.";
const H1 = "Frontend Development Services for Fast, Accessible Business Interfaces";
const LAST_UPDATED = "2026-12-28";
const KEYWORDS = [
  "frontend development services",
  "frontend development company",
  "React frontend development",
  "Next.js frontend development",
  "frontend performance optimization",
  "frontend modernization",
];

const TOC: TocItem[] = [
  { id: "what-is", label: "What frontend development covers" },
  { id: "services", label: "Our frontend services" },
  { id: "technologies", label: "Frontend technologies" },
  { id: "ui-implementation", label: "From design to interface" },
  { id: "engineering", label: "How we build frontends" },
  { id: "performance", label: "Performance and Core Web Vitals" },
  { id: "accessibility", label: "Responsive and accessible" },
  { id: "challenges", label: "Common problems we fix" },
  { id: "modernization", label: "Modernizing a frontend" },
  { id: "work", label: "Project evidence" },
  { id: "process", label: "How we deliver" },
  { id: "fit", label: "When it is the right investment" },
  { id: "cost", label: "What drives cost" },
  { id: "estimate", label: "Book a scoping call" },
  { id: "faq", label: "FAQs" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Web Development", path: PILLAR_PATH },
  { name: "Frontend Development", path: FRONTEND_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader {...props} toc={TOC} />;
}

/** External reference link, opened in a new tab. */
function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 transition-colors hover:text-white hover:decoration-cyan-200">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const POSITIONING: { need: string; service: LinkItem; scope: string }[] = [
  {
    need: "The interface is slow, inconsistent, inaccessible or hard to change",
    service: { label: "Frontend development", href: FRONTEND_PATH },
    scope: "This page: what runs in the browser, from components to rendering and performance",
  },
  {
    need: "A complete application: screens, server, database and integrations",
    service: { label: "Web application development", href: WEB_APPLICATION_PATH },
    scope: "The whole product, of which the frontend is one layer",
  },
  {
    need: "APIs, business logic, data and authentication services",
    service: { label: "Backend development", href: "/web-development/backend-development" },
    scope: "The server side the frontend talks to",
  },
  {
    need: "One team that owns both sides of an evolving product",
    service: { label: "Full-stack development", href: "/web-development/full-stack-development" },
    scope: "Frontend and backend engineering coordinated by one team",
  },
  {
    need: "Research, user flows and visual design before any code",
    service: { label: "UI/UX design", href: "/services/ui-ux-design/" },
    scope: "Design; frontend development turns it into working software",
  },
  {
    need: "A marketing or company website with a CMS",
    service: { label: "Custom web development", href: "/web-development/custom-web-development" },
    scope: "Informational sites rather than application interfaces",
  },
];

type ServiceItem = { icon: typeof Layers; title: string; body: ReactNode; deliverables: string[] };

// The previous page's three service lines, followed by the work the parent
// pillar already describes (rebuilds, component libraries, data-heavy screens).
const SERVICES: ServiceItem[] = [
  {
    icon: Code2,
    title: "React frontend development with Next.js",
    body: (
      <>
        New interfaces for business applications, portals and products, built in{" "}
        <A href="/technologies/react/">React</A> with <A href="/technologies/nextjs/">Next.js</A> and{" "}
        <A href="/technologies/typescript/">TypeScript</A>, connected to your existing backend or one we
        build alongside it. <A href="/technologies/angular/">Angular</A> or{" "}
        <A href="/technologies/vuejs/">Vue</A> where your team already uses them.
      </>
    ),
    deliverables: ["Typed, componentized codebase", "Responsive screens from your designs", "API integration layer", "Automated tests in CI"],
  },
  {
    icon: Blocks,
    title: "Design-system implementation",
    body: (
      <>
        Turning a design system into a shared component library: tokens, components with documented
        states and accessibility built in, so every team builds consistent screens faster. See{" "}
        <A href="/resources/ui-ux-design/design-systems-enterprise/">design systems for enterprise teams</A>.
      </>
    ),
    deliverables: ["Design tokens", "Reusable component library", "Usage documentation", "Versioned releases for consuming apps"],
  },
  {
    icon: Gauge,
    title: "Core Web Vitals and performance rescue",
    body: "Finding why an existing interface is slow, using field data from real users rather than guesses, and fixing the causes: render-blocking work, oversized bundles, unoptimized images and layout shifts.",
    deliverables: ["Performance audit with causes ranked", "Fixes delivered in priority order", "Performance budgets in the pipeline", "Before-and-after measurements"],
  },
  {
    icon: RefreshCw,
    title: "Frontend modernization and rebuilds",
    body: "Replacing a dated or fragile interface screen by screen, such as an old jQuery, AngularJS or server-templated frontend, while the existing backend keeps running.",
    deliverables: ["Code and dependency audit", "Incremental migration plan", "Shared components for old and new screens", "Retirement plan for legacy code"],
  },
  {
    icon: LayoutDashboard,
    title: "Complex, data-heavy screens and dashboards",
    body: "Tables, filters, charts and forms that handle large datasets and many user actions without freezing, with loading, empty and error states designed rather than left to chance.",
    deliverables: ["Virtualized tables and charts", "Form validation and error handling", "Loading, empty and error states", "Usability checks with real data"],
  },
  {
    icon: Accessibility,
    title: "Accessibility remediation",
    body: "Auditing existing interfaces against WCAG and fixing what blocks keyboard and screen-reader users, then keeping it fixed with automated checks.",
    deliverables: ["Accessibility audit", "Prioritized remediation", "Automated checks in CI", "Manual test notes"],
  },
];

const ENGINEERING: IconCard[] = [
  {
    icon: Layers,
    title: "Architecture and components",
    body: "Features organized by domain, small components with clear responsibilities, and shared UI separated from business screens, so the codebase stays easy to change as the application grows.",
  },
  {
    icon: Code2,
    title: "TypeScript throughout",
    body: (
      <>
        Typed components, API responses and state, so many mistakes are caught while building rather
        than by users. See the <Ext href="https://www.typescriptlang.org/docs/">TypeScript documentation</Ext>.
      </>
    ),
  },
  {
    icon: Network,
    title: "State and API integration",
    body: (
      <>
        Server data fetched and cached through one layer, local state kept close to where it is used,
        and a typed contract with the backend over REST or GraphQL (see{" "}
        <A href="/compare/graphql-vs-rest/">GraphQL vs REST</A>).
      </>
    ),
  },
  {
    icon: MonitorSmartphone,
    title: "Rendering strategy per page",
    body: (
      <>
        Static generation, server rendering or client rendering chosen per route, based on how often
        data changes and whether the page must be indexed. See the{" "}
        <Ext href="https://nextjs.org/docs">Next.js documentation</Ext> and{" "}
        <A href="/compare/nextjs-vs-react/">Next.js vs React</A>.
      </>
    ),
  },
  {
    icon: MonitorSmartphone,
    title: "Responsive and cross-browser",
    body: "Mobile-first layouts that work from small phones to wide monitors, tested on the browsers and devices agreed at the start, typically current Chrome, Safari, Firefox and Edge.",
  },
  {
    icon: ShieldCheck,
    title: "Frontend security",
    body: (
      <>
        No secrets in browser code, output encoding against cross-site scripting, a{" "}
        <Ext href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP">Content Security Policy</Ext>,
        careful token handling and dependency monitoring. Permissions are always enforced on the server
        as well.
      </>
    ),
  },
  {
    icon: TestTube2,
    title: "Testing",
    body: (
      <>
        Unit and component tests for logic and UI states, end-to-end tests for critical journeys and
        accessibility checks in the pipeline. See{" "}
        <A href="/resources/qa-testing/unit-vs-integration-vs-e2e/">unit vs integration vs end-to-end tests</A>.
      </>
    ),
  },
  {
    icon: GitBranch,
    title: "Documentation and maintainability",
    body: "A README that gets a new developer running, documented components, recorded architecture decisions and dependency upgrades on a schedule, so your next team can inherit the code.",
  },
];

const VITALS: { metric: string; measures: string; good: string; levers: string }[] = [
  {
    metric: "Largest Contentful Paint (LCP)",
    measures: "Loading: when the main content appears",
    good: "2.5 seconds or less",
    levers: "Server response time, render-blocking resources, image size and priority",
  },
  {
    metric: "Interaction to Next Paint (INP)",
    measures: "Responsiveness: delay between a user action and the screen updating",
    good: "200 milliseconds or less",
    levers: "Long JavaScript tasks, heavy re-renders, third-party scripts",
  },
  {
    metric: "Cumulative Layout Shift (CLS)",
    measures: "Visual stability: how much content moves unexpectedly",
    good: "0.1 or less",
    levers: "Reserved space for images, ads and embeds; font loading",
  },
];

const PERFORMANCE_PRACTICES = [
  "Field data from real users first, lab tools second",
  "Less JavaScript in the browser: content that needs no interactivity rendered on the server",
  "Code splitting so each route loads only what it needs",
  "Below-the-fold images and heavy components lazy-loaded; the main image prioritized",
  "Responsive, correctly sized images in modern formats",
  "Fonts subset and loaded without blocking or shifting text",
  "Third-party scripts audited and deferred",
  "Bundle-size budgets in the pipeline where agreed",
];

const ACCESSIBILITY_PRACTICES = [
  "Mobile-first layouts with touch targets large enough to use",
  "Semantic HTML before ARIA",
  "Full keyboard operation with visible focus",
  "Sufficient color contrast and resizable text",
  "Labelled forms with clear error messages",
  "Screen-reader testing of key journeys",
  "Automated checks in the pipeline, plus manual review",
];

// Technologies by the job they do, rather than as a list of names.
const TECHNOLOGIES: { name: ReactNode; role: string; when: ReactNode }[] = [
  {
    name: "HTML and CSS",
    role: "Structure and presentation: semantic elements that assistive technology understands, and layout that adapts to the screen",
    when: "Always. Styling through design tokens with CSS modules or utility CSS such as Tailwind CSS, chosen to match your design system",
  },
  {
    name: <A href="/technologies/typescript/">TypeScript</A>,
    role: "Types for components, state and API responses",
    when: "On every new codebase; added gradually to existing JavaScript ones",
  },
  {
    name: <A href="/technologies/react/">React</A>,
    role: "Component model for building interfaces from small, reusable pieces",
    when: "Interactive business applications and products, and where you want the largest hiring pool",
  },
  {
    name: <A href="/technologies/nextjs/">Next.js</A>,
    role: "React framework adding routing, server rendering, static generation and image optimization",
    when: "Public pages that must load fast and be indexed, and large applications that benefit from server rendering",
  },
  {
    name: (
      <>
        <A href="/technologies/angular/">Angular</A> and <A href="/technologies/vuejs/">Vue</A>
      </>
    ),
    role: "Alternative frameworks with their own conventions for structure and state",
    when: "When your team or existing product already uses them",
  },
  {
    name: "Data fetching and state",
    role: "A caching layer for server data, and local state kept next to the component that uses it",
    when: "Every application that talks to an API; global state only where several screens genuinely share it",
  },
  {
    name: "Testing tools",
    role: "Component tests for states and logic, end-to-end tests in a real browser for critical journeys, automated accessibility checks",
    when: (
      <>
        Chosen per project; see{" "}
        <A href="/resources/qa-testing/selenium-vs-playwright-vs-cypress/">Selenium vs Playwright vs Cypress</A>
      </>
    ),
  },
];

// Design-to-code: what a frontend team has to decide that a design file does not.
const UI_IMPLEMENTATION: IconCard[] = [
  {
    icon: Blocks,
    title: "Tokens before screens",
    body: "Colours, type, spacing and radii turned into design tokens first, so a brand change is one edit instead of a hunt through hundreds of files.",
  },
  {
    icon: Layers,
    title: "Every state, not just the happy path",
    body: (
      <>
        Default, hover, focus, disabled, loading, empty and error states for each component. Missing
        states are the most common gap in a design handoff; see{" "}
        <A href="/resources/ui-ux-design/empty-loading-error-states/">empty, loading and error states</A>.
      </>
    ),
  },
  {
    icon: MonitorSmartphone,
    title: "Behaviour between breakpoints",
    body: "What collapses, wraps, scrolls or hides between the phone and desktop designs is agreed with the designer rather than improvised in code.",
  },
  {
    icon: Code2,
    title: "Real content and edge cases",
    body: "Long names, missing photos, large numbers and translated text tested in the components, because real data rarely looks like the mock-up.",
  },
  {
    icon: Accessibility,
    title: "Motion and preferences",
    body: "Animation used to explain changes, and reduced for users who ask their system for less motion.",
  },
  {
    icon: GitBranch,
    title: "A shared source of truth",
    body: (
      <>
        Components documented with their states so designers and developers review the same thing.
        See <A href="/resources/ui-ux-design/design-handoff-figma-to-production/">design handoff from Figma to production</A>.
      </>
    ),
  },
];

const CHALLENGES: { problem: string; cause: string; fix: string }[] = [
  {
    problem: "Screens look slightly different everywhere",
    cause: "Styles copied between screens instead of shared components and tokens",
    fix: "Extract a component library from the screens used most, then replace one-offs as screens are touched",
  },
  {
    problem: "Pages load slowly or freeze when clicked",
    cause: "Large JavaScript bundles, unoptimized images, heavy re-renders, third-party scripts",
    fix: "Measure with field data, then cut bundle size, defer scripts and move non-interactive rendering to the server",
  },
  {
    problem: "Keyboard and screen-reader users get stuck",
    cause: "Clickable divs, missing labels, focus lost in dialogs, low contrast",
    fix: "Semantic elements, managed focus, labelled controls, and automated plus manual checks on key journeys",
  },
  {
    problem: "It breaks in one browser or on one phone",
    cause: "Untested browser features, fixed widths, hover-only interactions",
    fix: "An agreed support matrix, mobile-first layouts and end-to-end tests run across those browsers",
  },
  {
    problem: "Every change breaks something else",
    cause: "Business logic mixed into components, no types, no tests",
    fix: "Separate data and logic from presentation, add TypeScript at the boundaries and tests around the risky areas first",
  },
  {
    problem: "Forms lose data or confuse users",
    cause: "Validation only on submit, unclear errors, no handling of slow or failed requests",
    fix: "Inline validation that matches the server rules, specific error messages and saved progress on long forms",
  },
];

// Facts as published on each case study page (content/case-studies.ts),
// chosen for their interface work. Other pages use other facts.
const CASE_STUDIES = [
  {
    title: "E-commerce operations platform",
    client: "D2C consumer goods brand · E-commerce",
    href: "/case-studies/ecommerce-ops-platform/",
    relevance: "A customer service console that puts orders, tickets and actions on one screen",
    facts: ["Next.js, React and Tailwind CSS frontend", "One-click refunds, replacements and expedited shipping", "Support time per ticket cut from 1.5 hours to 0.3 hours"],
  },
  {
    title: "Telehealth platform",
    client: "Telehealth startup · Healthcare",
    href: "/case-studies/healthcare-telehealth-platform/",
    relevance: "A patient portal designed for people on phones and weak connections",
    facts: ["Patient portal with appointment scheduling", "Mobile-first design for rural patients", "Offline-capable symptom intake forms"],
  },
];

type Phase = { title: string; text: ReactNode; outputs: string[] };

// Frontend-specific stages; the general approach is described on /process.
const PROCESS: Phase[] = [
  {
    title: "Discovery and design review",
    text: "Your users, devices, browsers and existing code reviewed, and the designs checked for missing states and breakpoints before anything is built.",
    outputs: ["Scope and priorities", "Browser and device support matrix", "Written quote with milestones"],
  },
  {
    title: "Component planning",
    text: "The designs broken into tokens, shared components and screens, so the order of work builds reusable pieces first.",
    outputs: ["Component inventory", "Token set", "Milestone plan"],
  },
  {
    title: "Implementation and API integration",
    text: "Screens built from the components and connected to the backend through a typed API layer, with loading and error handling for every request.",
    outputs: ["Working screens on staging", "API integration layer", "Source code in your repository"],
  },
  {
    title: "Testing and accessibility checks",
    text: (
      <>
        Component and end-to-end tests, automated accessibility checks plus manual keyboard and
        screen-reader passes on key journeys, backed by our{" "}
        <A href="/services/qa-software-testing/">testing practice</A>.
      </>
    ),
    outputs: ["Automated test suite", "Accessibility test notes", "Cross-browser results"],
  },
  {
    title: "Performance optimization",
    text: "Measurements against the Core Web Vitals thresholds, then the fixes that move them most.",
    outputs: ["Before-and-after measurements", "Remaining issues, ranked"],
  },
  {
    title: "Launch and after",
    text: (
      <>
        Release through your pipeline, then a handover with documentation for your developers, or{" "}
        <A href="/software-development/software-maintenance-support">ongoing maintenance and support</A>.
      </>
    ),
    outputs: ["Production release", "Developer documentation", "Handover or support plan"],
  },
];

const COST_DRIVERS = [
  "Number of screens and how complex their interactions are",
  "Whether designs and a design system already exist",
  "State of the existing code, for modernization work",
  "Accessibility and browser-support requirements",
  "Number of APIs the interface depends on, and their quality",
  "Performance targets and the devices your users have",
];

const FAQS = [
  {
    question: "What does frontend development cost?",
    answer:
      "It depends on the number of screens, the state of existing code and designs, and your accessibility and performance targets. [Contact us](/contact): after a scoping call you receive a free written quote with the milestones and the expected timeline.",
  },
  {
    question: "How long does a frontend project take?",
    answer:
      "A focused performance or accessibility fix is quicker than a new application frontend or a rebuild, and whether finished designs exist makes a large difference. The timeline is part of the written quote; rebuilds are phased so improved screens go live as they are ready.",
  },
  {
    question: "Should we choose React, Angular or Vue?",
    answer:
      "All three can build excellent business interfaces. React has the largest ecosystem and hiring pool, Angular brings strong conventions that suit large teams, and Vue is approachable and productive. If your team already knows one, that usually decides it. See [React vs Angular vs Vue](/compare/react-vs-angular-vs-vue/).",
  },
  {
    question: "Will the interface work well on phones and tablets?",
    answer:
      "Yes. We design layouts mobile-first, size touch targets for fingers, and test on the devices and browsers agreed at the start. If users need offline use or installation on their home screen, a [progressive web app](/services/progressive-web-app-development/) may fit better.",
  },
  {
    question: "What does accessibility work involve?",
    answer:
      "An audit of key journeys against WCAG 2.2 AA with automated tools and manual keyboard and screen-reader testing, a ranked list of fixes, the fixes themselves, and automated checks so problems do not return. A formal conformance statement is a separate, independent exercise.",
  },
  {
    question: "What do you need from us to start?",
    answer:
      "Whatever exists: designs or a design system, access to the current code and APIs, analytics showing how people use the interface, and the browsers and devices that matter. If there are no designs yet, we can start with [UI/UX design](/services/ui-ux-design/).",
  },
  {
    question: "Can you work alongside our developers?",
    answer:
      "Yes. Frontend engineers can join your team, follow your conventions and review process, and leave documented components behind. See [IT staff augmentation](/services/it-staff-augmentation/) and [dedicated development teams](/services/dedicated-development-teams/).",
  },
  {
    question: "Should we use React or Next.js for a business application?",
    answer:
      "Next.js is a framework built on React, so the choice is about how much the framework should provide. Next.js adds routing, server rendering and build optimizations, which suit public pages and large applications. A plain React setup can suit an internal tool behind a login. Neither guarantees speed or search visibility on its own; that comes from how the application is built. See [Next.js vs React](/compare/nextjs-vs-react/).",
  },
  {
    question: "When should we rebuild our frontend rather than improve it?",
    answer:
      "Rebuild when the framework is no longer supported, when every change breaks something else, or when the interface cannot meet accessibility or performance needs without rewriting most of it. Otherwise, improving it in place is usually cheaper. Either way we recommend migrating screen by screen rather than in one big switch.",
  },
  {
    question: "How should the frontend and backend communicate?",
    answer:
      "Through a documented API, usually REST or GraphQL, with typed contracts so both sides change safely. The frontend never holds secrets and never relies on hiding buttons for security: the backend checks every permission. See [backend development](/web-development/backend-development).",
  },
  {
    question: "Who owns the code and IP?",
    answer:
      "You do. IP in the code and component libraries is assigned to you on payment, and we recommend the repositories are in your name with our access granted. See [how we approach security](/about/security).",
  },
  {
    question: "What happens after launch?",
    answer:
      "You choose a handover to your own team, with component and developer documentation, or [ongoing maintenance and support](/software-development/software-maintenance-support) for dependency upgrades, browser changes and new screens.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Web application development", href: WEB_APPLICATION_PATH },
  { label: "UI/UX design", href: "/services/ui-ux-design/" },
  { label: "Progressive web app development", href: "/services/progressive-web-app-development/" },
  { label: "QA and software testing", href: "/services/qa-software-testing/" },
  { label: "IT staff augmentation", href: "/services/it-staff-augmentation/" },
  { label: "Software maintenance and support", href: "/software-development/software-maintenance-support" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Web performance and Core Web Vitals", href: "/resources/best-practices/web-performance-core-web-vitals/" },
  { label: "Accessibility (WCAG) for business apps", href: "/resources/ui-ux-design/accessibility-wcag-business-apps/" },
  { label: "Empty, loading and error states", href: "/resources/ui-ux-design/empty-loading-error-states/" },
  { label: "React vs Angular vs Vue", href: "/compare/react-vs-angular-vs-vue/" },
  { label: "Selenium vs Playwright vs Cypress", href: "/resources/qa-testing/selenium-vs-playwright-vs-cypress/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const frontendDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: KEYWORDS,
  alternates: { canonical: canonicalUrl(FRONTEND_PATH) },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: canonicalUrl(FRONTEND_PATH),
    siteName: "ClickMasters",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(FRONTEND_PATH);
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
        name: "Frontend Development",
        alternateName: "Front-end development services",
        serviceType: "Frontend development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "Web Development Services", url: canonicalUrl(PILLAR_PATH) },
          { "@type": "Service", name: "Web Application Development", url: canonicalUrl(WEB_APPLICATION_PATH) },
          { "@type": "Service", name: "Full-Stack Development", url: canonicalUrl("/web-development/full-stack-development") },
          { "@type": "Service", name: "Backend Development", url: canonicalUrl("/web-development/backend-development") },
        ],
        hasOfferCatalog: { "@type": "OfferCatalog", name: "Frontend development services", itemListElement: offers },
      },
      { ...breadcrumbJsonLd(CRUMBS), "@id": `${url}#breadcrumb` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

/** The other services of the Web Development pillar, from lib/pillars.ts. */
function WebDevelopmentSiblings() {
  const items = PILLARS["web-development"].services.filter((x) => x.href !== FRONTEND_PATH);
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

export function FrontendDevelopmentPage() {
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
              <p className={s.eyebrow}>Frontend development services</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">
                {H1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                The frontend is where users judge your software: how fast it responds, whether it
                works on their phone, and whether they can use it with a keyboard or screen reader.
                ClickMasters is a frontend development company for US businesses. We build custom,
                responsive interfaces in React and Next.js, turn designs into component libraries, and
                fix frontends that have become slow, inconsistent or hard to change.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
                <a href="#estimate" className={s.ctaPrimary}>
                  Start Your Frontend Project
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#services" className={s.ctaSecondary}>
                  See Our Frontend Services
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

            <HeroFormCard formId="frontend_development_hero" title="Tell us about your frontend" />
          </div>

          <aside aria-labelledby="next-steps-heading" className={`${s.cardBase} mt-12 p-7 md:p-8`}>
            <p id="next-steps-heading" className="text-lg font-medium tracking-tight">
              What happens after you share your interface
            </p>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                ["We read your brief", `We aim to reply within ${REPLY_TIME_HOURS} hours, with questions and a first view of the work.`],
                ["An honest read", "What to fix, rebuild or leave alone, including when a simpler option would serve you better."],
                ["A written quote", "Scope, milestones and the expected timeline for the first piece of work."],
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
              {["Works with your existing backend", "Accessibility checks in the pipeline", "IP assigned to you on payment"].map((p) => (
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
                title: "What frontend development covers",
                lead: (
                  <>
                    Frontend development is the engineering of everything that runs in the user&rsquo;s
                    browser: the interface, its components and interactions, how pages are rendered,
                    and how quickly and reliably all of it responds. It is one part of our{" "}
                    <A href={PILLAR_PATH}>web development services</A>. This table shows where it ends
                    and the neighbouring services begin.
                  </>
                ),
              }}
            />
            <Table caption="Frontend development compared with related services" minWidth="min-w-[720px]" head={["If you need", "Service", "Scope"]}>
              {POSITIONING.map((r) => (
                <tr key={r.service.href}>
                  <th scope="row" className={rowHead}>{r.need}</th>
                  <td className={td}>
                    {r.service.href === FRONTEND_PATH ? (
                      <span className="font-medium text-white/85">{r.service.label}</span>
                    ) : (
                      <A href={r.service.href}>{r.service.label}</A>
                    )}
                  </td>
                  <td className={td}>{r.scope}</td>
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
                title: "Our frontend development services",
                lead: "Custom frontend development for new products and for interfaces you already run. Each card lists what you receive.",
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
                    <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">What you receive</p>
                    <Bullets items={item.deliverables} label={`${item.title} deliverables`} className="mt-3 text-sm text-white/60" />
                  </article>
                );
              })}
            </div>
          </Section>

          {/* Technologies */}
          <Section id="technologies">
            <Header
              id="technologies-heading"
              copy={{
                kicker: "Technology",
                title: "Frontend technologies and the job each one does",
                lead: (
                  <>
                    A frontend stack is a set of decisions rather than a list of logos. This is what each
                    part is for and when we reach for it. Comparisons:{" "}
                    <A href="/compare/nextjs-vs-react/">Next.js vs React</A> and{" "}
                    <A href="/compare/react-vs-angular-vs-vue/">React vs Angular vs Vue</A>.
                  </>
                ),
              }}
            />
            <Table caption="Frontend technologies, their role and when we use them" minWidth="min-w-[760px]" head={["Technology", "Role", "When we use it"]}>
              {TECHNOLOGIES.map((r, i) => (
                <tr key={i}>
                  <th scope="row" className={rowHead}>{r.name}</th>
                  <td className={td}>{r.role}</td>
                  <td className={td}>{r.when}</td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* UI implementation */}
          <Section id="ui-implementation">
            <Header
              id="ui-implementation-heading"
              copy={{
                kicker: "UI and UX implementation",
                title: "From design file to a working, consistent interface",
                lead: (
                  <>
                    A design shows what screens should look like; frontend engineering decides how they
                    behave with real data, on every device and for every user. These are the gaps we close
                    when turning <A href="/services/ui-ux-design/">UI/UX design</A> into code.
                  </>
                ),
              }}
            />
            <IconCardGrid items={UI_IMPLEMENTATION} />
          </Section>

          {/* Engineering */}
          <Section id="engineering">
            <Header
              id="engineering-heading"
              copy={{
                kicker: "Engineering",
                title: "How we build maintainable frontends",
                lead: (
                  <>
                    The framework matters less than the decisions made inside it. These are the
                    practices we apply on every frontend, whatever the stack. See also the{" "}
                    <Ext href="https://react.dev/learn">React documentation</Ext>.
                  </>
                ),
              }}
            />
            <IconCardGrid items={ENGINEERING} />
          </Section>

          {/* Performance */}
          <Section id="performance">
            <Header
              id="performance-heading"
              copy={{
                kicker: "Performance",
                title: "Frontend performance and Core Web Vitals",
                lead: (
                  <>
                    Core Web Vitals are Google&rsquo;s measures of loading, responsiveness and visual
                    stability, assessed at the 75th percentile of real page visits. The thresholds below
                    are from <Ext href="https://web.dev/articles/vitals">web.dev</Ext>. Our{" "}
                    <A href="/resources/best-practices/web-performance-core-web-vitals/">Core Web Vitals guide</A>{" "}
                    covers the fixes in more depth.
                  </>
                ),
              }}
            />
            <Table caption="Core Web Vitals: what each measures, the good threshold and the usual causes" minWidth="min-w-[720px]" head={["Metric", "What it measures", "Good", "Usual levers"]}>
              {VITALS.map((r) => (
                <tr key={r.metric}>
                  <th scope="row" className={rowHead}>{r.metric}</th>
                  <td className={td}>{r.measures}</td>
                  <td className={td}>{r.good}</td>
                  <td className={td}>{r.levers}</td>
                </tr>
              ))}
            </Table>
            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">How we improve them</h3>
                <Bullets items={PERFORMANCE_PRACTICES} className="mt-4 text-sm text-white/60" />
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">What a framework does not do for you</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/60">
                  React and Next.js make fast, indexable pages possible, but they do not guarantee
                  them. A Next.js site can still ship large bundles, unoptimized images and slow
                  third-party scripts. Google can render JavaScript, but{" "}
                  <Ext href="https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics">its own guidance</Ext>{" "}
                  notes that server-side rendering or pre-rendering is still a good idea, because not
                  all crawlers run JavaScript. We
                  measure the result rather than assume it.
                </p>
              </div>
            </div>
          </Section>

          {/* Accessibility */}
          <Section id="accessibility">
            <Header
              id="accessibility-heading"
              copy={{
                kicker: "Accessibility",
                title: "Responsive, accessible interfaces aligned with WCAG 2.2 AA",
                lead: (
                  <>
                    Responsive frontend development starts from the smallest screen and adds space, rather
                    than squeezing a desktop layout onto a phone. An accessible interface works for people
                    using keyboards, screen readers, zoom or voice control, and is usually easier for
                    everyone else too. We build and test against
                    the <Ext href="https://www.w3.org/WAI/standards-guidelines/wcag/">W3C&rsquo;s WCAG guidelines</Ext>;
                    see our <A href="/resources/ui-ux-design/accessibility-wcag-business-apps/">accessibility guide for business apps</A>.
                  </>
                ),
              }}
            />
            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">What we build in</h3>
                <Bullets items={ACCESSIBILITY_PRACTICES} className="mt-4 text-sm text-white/60" />
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">What alignment means</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/60">
                  Automated tools find only part of the problems, so key journeys are also tested by
                  hand. We report what was tested and what was found. A formal conformance statement
                  or legal opinion is a separate exercise, usually carried out by an independent
                  auditor. See <A href="/resources/qa-testing/accessibility-testing-tools/">accessibility testing tools</A>.
                </p>
              </div>
            </div>
          </Section>

          {/* Challenges */}
          <Section id="challenges">
            <Header
              id="challenges-heading"
              copy={{
                kicker: "Problems and fixes",
                title: "Common frontend problems and how we fix them",
                lead: "Most frontend projects start with a symptom. These are the ones we see most often, what usually causes them, and the fix that lasts.",
              }}
            />
            <Table caption="Common frontend problems, their usual causes and fixes" minWidth="min-w-[760px]" head={["Problem", "Usual cause", "How we fix it"]}>
              {CHALLENGES.map((r) => (
                <tr key={r.problem}>
                  <th scope="row" className={rowHead}>{r.problem}</th>
                  <td className={td}>{r.cause}</td>
                  <td className={td}>{r.fix}</td>
                </tr>
              ))}
            </Table>
            <InlineCta
              label="Start Your Frontend Project"
              text="Recognize one of these? Send us the URL or a screen recording and we will tell you where we would start."
            />
          </Section>

          {/* Modernization */}
          <Section id="modernization">
            <Header
              id="modernization-heading"
              copy={{
                kicker: "Modernization",
                title: "Modernizing an existing frontend without stopping the business",
                lead: (
                  <>
                    Most frontend work is on interfaces that already exist. We start with an audit of
                    the code, dependencies, performance and accessibility, then replace the interface
                    screen by screen behind the existing URLs, an approach based on the{" "}
                    <A href="/resources/architecture/strangler-fig-legacy-replacement/">strangler-fig pattern</A>.
                    Your existing backend keeps running, and old and new screens share components
                    during the transition.
                  </>
                ),
              }}
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                ["Improve in place", "The framework is supported and the structure is sound: fix performance, accessibility and the worst components."],
                ["Migrate screen by screen", "The framework is outdated or every change is risky: rebuild incrementally, starting with the screens used most."],
                ["Rebuild with the backend", (
                  <>
                    The interface and the server both need replacing: plan it as a{" "}
                    <A href={WEB_APPLICATION_PATH}>web application project</A> instead.
                  </>
                )],
              ].map(([title, text]) => (
                <div key={title as string} className={`${s.cardBase} p-6`}>
                  <h3 className="text-lg font-medium tracking-tight">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{text}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* Evidence */}
          <Section id="work">
            <Header
              id="work-heading"
              copy={{
                kicker: "Project evidence",
                title: "Interfaces in our published projects",
                lead: "Two published projects where the interface was central to the result. Figures and features are as reported on each case study page.",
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

          {/* Process */}
          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we deliver",
                title: "Our frontend development process",
                lead: (
                  <>
                    Six stages from design review to release, with milestones you approve and code review
                    on every change. Read more about <A href="/process">how we run projects</A>.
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

          {/* Fit */}
          <Section id="fit">
            <Header
              id="fit-heading"
              copy={{
                kicker: "Honest routing",
                title: "When frontend work is the right investment, and when it isn't",
                lead: (
                  <>
                    If an off-the-shelf tool, a simpler service or &ldquo;not yet&rdquo; serves you
                    better, the scoping call says so, using the{" "}
                    <A href="/frameworks/build-vs-buy/">build-vs-buy framework</A> with your numbers.
                  </>
                ),
              }}
            />
            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Usually worth it</h3>
                <Bullets
                  items={[
                    "Users abandon tasks because screens are slow or confusing",
                    "Every interface change takes longer and breaks something else",
                    "Customers or contracts require accessibility",
                    "Several products need one consistent design system",
                  ]}
                  className="mt-4 text-sm text-white/60"
                />
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Often not the first step</h3>
                <Bullets
                  items={[
                    "The real problem is a slow API or database: start with the backend",
                    "A standard tool already covers the workflow",
                    "The design has not been validated with users yet: start with UI/UX design",
                  ]}
                  className="mt-4 text-sm text-white/60"
                />
              </div>
            </div>
          </Section>

          {/* Cost */}
          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budgeting",
                title: "What drives frontend development cost",
                lead: "Scope and the state of existing code have the biggest effect on cost. Contact us and you receive a free written quote that sets out what is included, the milestones and the expected timeline.",
              }}
            />
            <div className="mt-12 grid items-start gap-8 lg:grid-cols-2">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Cost drivers</h3>
                <Bullets items={COST_DRIVERS} className="mt-4 text-sm text-white/60" />
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Ways to start small</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/60">
                  A performance or accessibility audit, or one migrated screen, gives you a measured
                  result and a realistic estimate for the rest before you commit to a larger program.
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
                  Book a frontend scoping call
                </h2>
                <p className={s.lead}>
                  Tell us the goal. We aim to reply within {REPLY_TIME_HOURS} hours with questions and
                  the next step towards an honest read, a written quote and a timeline.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">Helpful to include</h3>
                <Bullets
                  items={["A link to the current interface, if there is one", "The framework and backend you use today", "Whether designs or a design system exist", "Your target date and any accessibility requirements"]}
                  className="mt-3 text-sm text-white/60"
                />
                <p className="mt-6 text-sm text-white/50">
                  Prefer to talk first? <A href="/contact">Contact us</A>.
                </p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm compact formId="frontend_development_scoping" />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Frontend development FAQs" }} />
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
              <MonitorSmartphone aria-hidden="true" className="h-6 w-6 shrink-0 text-cyan-300" />
            </Link>
          </Section>
        </div>
      </div>

      {/* Final CTA */}
      <section aria-labelledby="final-cta-heading" className={`${wrap} pb-28 pt-8`}>
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-[#08090b] px-8 py-16 text-center md:px-16 md:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(14,165,233,0.22),transparent_70%)]" />
          <div className="relative">
            <Gauge aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              Make your interface fast, accessible and easy to change
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Bring the slow screen, the design system or the frontend nobody wants to touch. You will
              get an honest read on what to fix first.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#estimate" className={s.ctaPrimary}>
                Start Your Frontend Project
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

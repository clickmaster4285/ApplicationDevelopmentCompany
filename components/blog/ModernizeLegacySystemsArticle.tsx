// Blog article: How to modernize legacy systems
// (/blogs/how-to-modernize-legacy-systems).
//
// A dedicated component rather than the generic markdown blog template, for
// the same reasons as CustomVsOffTheShelfArticle. The post is still registered
// in content/blogs.ts for the blog index, sitemap and "More articles" lists.
//
// Keyword ownership: this post targets the how-to query "how to modernize
// legacy systems". These stay with other pages and must not become headings:
//   "legacy software modernization (services/company)"  /services/legacy-software-modernization
//   "strangler fig pattern"      /resources/architecture/strangler-fig-legacy-replacement
//   "legacy system assessment"   /resources/digital-transformation/legacy-system-assessment
//   "legacy modernization cost"  /cost/legacy-modernization-cost
//   "monolith vs microservices"  /compare/monolith-vs-microservices
// Research and audit: docs/SEO-BLOG-MODERNIZE-LEGACY-SYSTEMS-2026-12.md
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
import { Header as SectionHeader, InlineCta, Section, Table, rowHead, td, wrap } from "@/components/services/ServicePageParts";
import { A, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const ARTICLE_PATH = "/blogs/how-to-modernize-legacy-systems";
const ENTERPRISE_PATH = "/software-development/enterprise-software-development";
const ARCHITECTURE_PATH = "/software-development/software-architecture-consulting";
const MAINTENANCE_PATH = "/software-development/software-maintenance-support";
const API_PATH = "/web-development/api-development";
const MODERNIZATION_PATH = "/services/legacy-software-modernization";

const TITLE = "How to Modernize Legacy Systems: A 10-Step Roadmap";
const DESCRIPTION =
  "How to modernize legacy systems in 10 steps: assess, choose from seven strategies, decide rewrite vs refactor, move data safely and retire the old system.";
const H1 = "How to Modernize Legacy Systems Without Starting From Scratch";
export const PUBLISHED = "2026-12-29";
const MODIFIED = "2026-12-29";
const READ_TIME = "21 min read";

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blogs" },
  { name: "How to Modernize Legacy Systems", path: ARTICLE_PATH },
];

const TOC: TocItem[] = [
  { id: "legacy", label: "Is it really legacy?" },
  { id: "assess", label: "Assess the system" },
  { id: "strategies", label: "Seven strategies" },
  { id: "rewrite", label: "Rewrite vs refactor" },
  { id: "first", label: "What to modernize first" },
  { id: "disruption", label: "Avoiding disruption" },
  { id: "data", label: "Data and integrations" },
  { id: "architecture", label: "Architecture decisions" },
  { id: "roadmap", label: "10-step roadmap" },
  { id: "cost", label: "Business case and cost" },
  { id: "after", label: "After modernization" },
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

const SIGNS: { sign: string; check: string; first: string }[] = [
  { sign: "A dependency, database or operating system no longer gets security fixes", check: "Vendor support dates, and whether the component is reachable from the internet", first: "Contain or upgrade it now; do not wait for the larger program" },
  { sign: "Small changes take weeks", check: "Where the time goes: understanding, coding, testing or approval", first: "Add tests and automate deployment around the slow area" },
  { sign: "Releases often cause incidents", check: "Which modules the last ten incidents came from", first: "Fix the release process before touching the architecture" },
  { sign: "Only one or two people understand it", check: "What happens when they are on leave", first: "Record their knowledge while they are available" },
  { sign: "Other systems cannot connect to it", check: "Which integrations the business is waiting for", first: "Put an API in front of the capability that is needed" },
  { sign: "It is slow or fails at peak times", check: "Measurements: queries, locks, memory and batch jobs", first: "Tune first; the cause may be a single query or job" },
];

const ASSESSMENT: { area: string; question: string; evidence: string }[] = [
  { area: "Business role", question: "What stops if this system stops, and how soon does it hurt?", evidence: "Process owners, usage logs, busiest dates" },
  { area: "Business rules", question: "What does it really do, including the exceptions?", evidence: "Production data, support tickets, interviews with daily users" },
  { area: "Code and dependencies", question: "Which parts change often, and which are out of support?", evidence: "Version history, dependency scan, build from a clean machine" },
  { area: "Data", question: "Who writes each table, and how clean is it?", evidence: "Database permissions, query logs, counts of duplicates and orphans" },
  { area: "Integrations", question: "Who depends on it without telling you?", evidence: "Network and access logs, scheduled jobs, file drops, spreadsheets with live connections" },
  { area: "Security", question: "Who can reach what, and with which credentials?", evidence: "Account list, shared passwords, open ports, known vulnerabilities" },
  { area: "Operations", question: "Can you rebuild and restore it?", evidence: "A timed restore on a separate server" },
];

const STRATEGIES: { name: string; changes: string; stays: string; benefit: string; fits: string; risk: string }[] = [
  { name: "Retain", changes: "Nothing major; support and monitoring improve", stays: "Everything", benefit: "Money and attention go where they matter more", fits: "The system is stable, supported and rarely changes", risk: "Quietly becoming a problem because nobody reviews it" },
  { name: "Rehost", changes: "Where it runs", stays: "Code and architecture", benefit: "Leaves failing hardware or an expiring contract quickly", fits: "Hardware or a data center must be vacated by a date", risk: "Every existing weakness moves with it" },
  { name: "Replatform", changes: "The platform under it, such as a managed database", stays: "Most code and all behavior", benefit: "Less patching, backup and server work", fits: "Operating the platform is the burden, not the application", risk: "Small differences in database or runtime behavior" },
  { name: "Refactor", changes: "Internal code structure", stays: "Behavior and architecture", benefit: "Changes become quicker and safer, with little visible disruption", fits: "The design is sound but the code is hard to change", risk: "Breaking behavior that no test describes" },
  { name: "Rearchitect", changes: "How the parts are divided and communicate", stays: "Business capabilities, and often much of the logic", benefit: "Parts can be scaled, released or connected separately", fits: "The structure itself blocks scaling, releases or integration", risk: "Cost, and distributed complexity you did not need" },
  { name: "Rebuild or replace", changes: "The whole application, custom-built or bought", stays: "The business need and the data", benefit: "Removes a platform nobody can support", fits: "The platform cannot be supported, or a product now does the job", risk: "Lost business rules, and a difficult cutover" },
  { name: "Retire", changes: "The system is switched off", stays: "Records you must keep", benefit: "Ends its cost, risk and upkeep completely", fits: "Usage shows few people need it", risk: "A forgotten dependency or retention duty" },
];

const STARTING: { system: string; hard: string; move: string }[] = [
  { system: "Desktop program that talks straight to a database", hard: "Rules live in both the screens and the database, and every computer needs updates", move: "Move rules into a backend with an API, then replace screens one at a time" },
  { system: "Web application on an unsupported framework", hard: "One upgrade is blocked by many outdated add-ons", move: "Add tests, remove unused add-ons, then upgrade one version at a time, or replace it page by page" },
  { system: "Mainframe or midrange system", hard: "Nightly batch jobs, scarce skills and rules only the code records", move: "Copy its data out for reporting first, then move one business function at a time" },
  { system: "Spreadsheet or small office database that became essential", hard: "No permissions, no history and several versions in use", move: "Agree on one official copy and its rules, then build or buy a small replacement" },
  { system: "Heavily customized package near its end of support", hard: "Customizations block the vendor's upgrades", move: "List every customization, drop those the current product now covers, and move the rest outside it" },
];

const DECISION: { question: string; refactor: string; rewrite: string }[] = [
  { question: "Can the platform still be patched and hired for?", refactor: "Yes, or it can be upgraded in steps", rewrite: "No, and there is no upgrade path" },
  { question: "Does the core data model still match the business?", refactor: "Mostly", rewrite: "No: each new requirement fights it" },
  { question: "Can you run it in a test environment?", refactor: "Yes, so changes can be verified", rewrite: "No, and it cannot be made possible; record its behavior in production first" },
  { question: "Do you know what it does?", refactor: "Partly: you can learn as you go", rewrite: "Yes: rules are documented and confirmed by users" },
  { question: "Can both versions run side by side?", refactor: "Not needed", rewrite: "Yes, so parts can move one at a time" },
  { question: "How long can other improvements wait?", refactor: "They cannot; features must continue", rewrite: "The business accepts a slower period and has funded it" },
];

const SCORES: { module: string; pain: number; change: number; coupling: number; proof: number; decision: string }[] = [
  { module: "Reporting", pain: 3, change: 4, coupling: 1, proof: 1, decision: "First: it only reads data, so mistakes are easy to spot and reverse" },
  { module: "Inventory", pain: 5, change: 4, coupling: 3, proof: 3, decision: "Second: the most painful module, tackled once the approach is proven" },
  { module: "Customer records", pain: 4, change: 3, coupling: 5, proof: 3, decision: "Third: everything depends on it, so agree on ownership first" },
  { module: "Invoicing", pain: 2, change: 1, coupling: 4, proof: 5, decision: "Last: stable and costly to get wrong, so keep it for now, but set a date, because it keeps the old platform running" },
];

const OWNERSHIP: { approach: string; how: string; use: string; watch: string }[] = [
  { approach: "Old system owns, new one reads", how: "Changes are copied to the new database, often with change data capture", use: "Early phases, reporting and read-only screens", watch: "The copy lags; show users how fresh it is" },
  { approach: "New system owns, old one reads", how: "The new module writes, and updates flow back for screens still on the old system", use: "After a module has moved", watch: "Block every write to the old tables except the sync itself, or old jobs will change them unnoticed" },
  { approach: "Shared database", how: "Both applications use the same tables", use: "A short step when the schema is stable", watch: "Neither side can change the schema freely; set an end date" },
  { approach: "Both write to both", how: "The application saves each change in two places", use: "Avoid where you can", watch: "One write can fail while the other succeeds, and the two drift apart" },
];

const ARCH: { decision: string; start: string; change: string }[] = [
  { decision: "Application structure", start: "One application with clear internal modules", change: "Teams block each other's releases, or one part needs very different scaling" },
  { decision: "Interfaces", start: "Documented, versioned APIs around each capability", change: "Many consumers need to react to the same change; add events" },
  { decision: "Database", start: "Keep the engine if it is supported, and give each module its own tables", change: "Licensing, support or workload makes the engine the problem" },
  { decision: "Identity", start: "One sign-in for old and new, with permission checks on the server", change: "Rarely; settle this before the first module ships" },
  { decision: "Hosting", start: "Wherever your team can patch, monitor and restore it", change: "Scaling, resilience or a data center exit justifies a move to the cloud" },
  { decision: "Deployment", start: "Automated, repeatable releases with a way back", change: "Risk is high enough to need gradual rollout to a share of users" },
  { decision: "Observability", start: "The same logs, metrics and request IDs across old and new", change: "Rarely; without it you cannot compare the two systems" },
];

const ROADMAP: { step: string; purpose: string; output: string }[] = [
  { step: "Discovery and inventory", purpose: "Find what exists, who uses it and what connects to it", output: "A list of systems, owners, integrations and support dates" },
  { step: "Business and technical assessment", purpose: "Separate real problems from old age", output: "Findings backed by evidence, ranked by business effect" },
  { step: "Risk and dependency mapping", purpose: "See what breaks when each part changes", output: "A dependency map, plus a list of what must never fail" },
  { step: "Strategy per module", purpose: "Choose one of the seven options for each part", output: "Written decisions with the reasons and rejected options" },
  { step: "Architecture and migration plan", purpose: "Design the target, and the temporary state in between", output: "Target design, data ownership per phase, rollback plan" },
  { step: "Pilot", purpose: "Prove the approach on something useful and low-risk", output: "One module in production, its old part switched off, and corrected estimates" },
  { step: "Build and test in phases", purpose: "Move one capability at a time", output: "Working releases checked against the old system's results" },
  { step: "Controlled rollout", purpose: "Limit how many people a mistake can reach", output: "Users moved in groups, with agreed stop conditions" },
  { step: "Stabilize and switch off", purpose: "Fix what real use reveals, then remove the old part", output: "Old module retired, data archived, licenses ended" },
  { step: "Maintain and review", purpose: "Stop the new system becoming the next legacy one", output: "Named owner, update schedule, yearly review" },
];

const COST: [string, string][] = [
  ["Undocumented rules", "Working out what the system does can take longer than replacing it. Good documentation, or a long-serving expert, shortens this most."],
  ["Integrations", "Each connection needs a replacement, a test and an owner on the other side who has time to help."],
  ["Data", "Volume matters less than quality. Duplicates, missing links and fields used for several purposes need decisions from the business."],
  ["Continuity needs", "A system that can close for a weekend is far simpler to move than one that must run at all hours."],
  ["Security and regulation", "Audit trails, validation records and approvals add work to every phase, not only the last."],
];

const FAQS = [
  {
    question: "When should a legacy system be replaced?",
    answer:
      "When its platform can no longer be secured or supported, when its core data model no longer matches the business, or when an existing product now covers the need well. Age alone is not a reason. A stable, supported system that rarely changes is often best left in place and reviewed yearly.",
  },
  {
    question: "Can you modernize a legacy system without downtime?",
    answer:
      "Sometimes, but treat it as a requirement to design and pay for, not a default. Gradual routing, copied data and reversible releases can shrink interruptions to short, planned windows. Some steps, such as a final data switch, may still need a brief pause in writes.",
  },
  {
    question: "How do you modernize a monolithic application?",
    answer:
      "Give it clear internal modules first, with tests around the behavior that matters. Many monoliths can stop there. Extract a module into its own service only when it has a specific need, such as independent releases or different scaling. See [monolith vs microservices](/compare/monolith-vs-microservices).",
  },
  {
    question: "What if nobody understands the old system?",
    answer:
      "Treat its behavior as the documentation. Record real inputs and outputs, and watch experienced users work through unusual cases. Turn what you learn into tests, then have the process owner confirm which behavior is intended.",
  },
  {
    question: "What are the main risks of legacy system modernization?",
    answer:
      "Losing business rules nobody wrote down, splitting data between two systems, breaking an unknown integration, and stopping halfway with two systems to run. Discovery, one owner per record and phases that are useful on their own reduce all four.",
  },
];

const RELATED_READING: LinkItem[] = [
  { label: "API-first development guide", href: "/blogs/api-first-development" },
  { label: "The strangler fig pattern for legacy replacement", href: "/resources/architecture/strangler-fig-legacy-replacement" },
  { label: "Planning a data migration", href: "/resources/digital-transformation/data-migration-planning" },
  { label: "Enterprise software integration guide", href: "/blogs/enterprise-software-integration" },
  { label: "Custom software vs off-the-shelf software", href: "/blogs/custom-software-vs-off-the-shelf-software" },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Legacy software modernization services", href: MODERNIZATION_PATH },
  { label: "Enterprise software development", href: ENTERPRISE_PATH },
  { label: "Software architecture consulting", href: ARCHITECTURE_PATH },
  { label: "Software maintenance and support", href: MAINTENANCE_PATH },
  { label: "API development and integration", href: API_PATH },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const modernizeLegacyMetadata: Metadata = {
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
    tags: ["Legacy systems", "Application modernization", "Technical debt", "Software architecture", "Data migration"],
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
        keywords: ["how to modernize legacy systems", "legacy system modernization strategies", "rewrite vs refactor", "modernization vs migration", "legacy data migration strategy"],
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
const h3 = "mt-12 max-w-3xl text-xl font-medium tracking-tight text-white/90";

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

function ScrollHint() {
  return <p className="mt-3 text-xs text-white/50 md:hidden">Scroll the table sideways to see all columns.</p>;
}

function Example({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside aria-label={title} className="mt-10 max-w-3xl rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-7">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-300/80">Illustrative example</p>
      <p className="mt-3 text-lg font-medium text-white/90">{title}</p>
      <div className="mt-3 space-y-4 text-base leading-relaxed text-white/65">{children}</div>
    </aside>
  );
}

const MODULES = ["Reporting", "Inventory", "Customers", "Invoicing"];

/** One stage of the gradual replacement: which modules have moved so far. */
function StagePanel({ title, moved, router, alt }: { title: string; moved: number; router: boolean; alt: string }) {
  const oldOnes = MODULES.slice(moved);
  const newOnes = MODULES.slice(0, moved);
  const column = (names: string[], x: number, isNew: boolean) =>
    names.map((name, i) => (
      <g key={name}>
        <rect x={x} y={104 + i * 27} width={88} height={22} rx={5} fill={isNew ? "#0b2530" : "#0a0f14"} stroke={isNew ? "rgba(103,232,249,0.85)" : "rgba(255,255,255,0.35)"} />
        <text x={x + 44} y={119 + i * 27} textAnchor="middle" fontSize={10.5} fill="#e5e7eb">{name}</text>
      </g>
    ));
  const oldX = moved ? 18 : 76;
  const line = "rgba(103,232,249,0.5)";
  return (
    <div className={`${s.cardBase} p-5`}>
      <p className="text-sm font-medium text-white/85">{title}</p>
      <svg viewBox="0 0 240 216" role="img" aria-label={alt} className="mt-3 w-full">
        <rect x={86} y={4} width={68} height={22} rx={5} fill="#0a0f14" stroke="rgba(255,255,255,0.35)" />
        <text x={120} y={19} textAnchor="middle" fontSize={10.5} fill="#e5e7eb">Users</text>
        {router ? (
          <>
            <path d="M120 26 V44" stroke={line} />
            <rect x={70} y={44} width={100} height={22} rx={5} fill="#0b2530" stroke="rgba(103,232,249,0.85)" />
            <text x={120} y={59} textAnchor="middle" fontSize={10.5} fill="#cffafe">Routing layer</text>
            <path d={`M105 66 L${oldX + 44} 86`} stroke={line} />
            <path d="M135 66 L178 86" stroke={line} />
          </>
        ) : (
          <path d="M120 26 V86" stroke={line} />
        )}
        <text x={oldX + 44} y={98} textAnchor="middle" fontSize={9.5} fill="#a5b4c0">Old system</text>
        {column(oldOnes, oldX, false)}
        {moved > 0 && (
          <>
            <text x={178} y={98} textAnchor="middle" fontSize={9.5} fill="#a5b4c0">New modules</text>
            {column(newOnes, 134, true)}
          </>
        )}
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function ModernizeLegacySystemsArticle() {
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
            To modernize a legacy system, find out what it really does, choose the smallest change that solves each problem,
            and replace one part at a time while the business keeps running. Starting again from nothing is rarely the first
            choice. This guide gives business and technology leaders a way to decide what to keep, what to change first and
            when a rewrite is justified, and then a 10-step roadmap for doing it.
          </p>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/55">
            <span>By the ClickMasters team</span>
            <span aria-hidden="true">·</span>
            <span>
              Published <time dateTime={PUBLISHED}>December 29, 2026</time>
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

          {/* Short answer */}
          <aside aria-labelledby="short-answer" className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-6 md:p-7">
            <p id="short-answer" className="text-lg font-medium text-white/90">The short answer</p>
            <List
              items={[
                <><strong className={strong}>Decide part by part.</strong> One system can contain modules to keep, modules to improve and modules to replace.</>,
                <><strong className={strong}>Learn what it does first.</strong> The old system is often the only complete record of your business rules.</>,
                <><strong className={strong}>Start with a low-risk module</strong> that people care about, and prove the approach in production.</>,
                <><strong className={strong}>Give every record one owner</strong> while old and new run together, and know when rollback stops being possible.</>,
                <><strong className={strong}>Finish each phase</strong> by switching the old part off.</>,
              ]}
            />
          </aside>

          {/* Legacy */}
          <Section id="legacy">
            <Header
              id="legacy-heading"
              copy={{
                kicker: "Diagnosis",
                title: "Does your legacy system actually need modernizing?",
                lead: "Only if it is holding the business back or putting it at risk. A legacy system is one the business still depends on but can no longer change, connect or secure easily. Age alone is not the test. If it is supported, understood and rarely needs changes, a yearly review may be enough.",
              }}
            />
            <p className={prose}>
              A five-year-old application that nobody dares to deploy may need help sooner than a stable one from fifteen years
              ago. Look for these signs, and notice that the first response is seldom a rewrite.
            </p>
            <Table caption="Signs a legacy system needs attention, what to check and the first response" minWidth="min-w-[680px]" head={["Sign", "What to check", "First response"]}>
              {SIGNS.map((r) => (
                <tr key={r.sign}>
                  <th scope="row" className={rowHead}>{r.sign}</th>
                  <td className={td}>{r.check}</td>
                  <td className={td}>{r.first}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              If the main complaint is speed, measure before you plan a replacement. Our guide to{" "}
              <A href="/blogs/web-application-performance-optimization">finding what makes an application slow</A>{" "}
              shows how to split the wait between the browser, the code and the database. Sometimes one query is the whole problem.
            </p>
            <h3 className={h3}>Modernization vs migration</h3>
            <p className={prose}>
              Migration moves something: an application to new hosting, or data to a new database. Modernization improves how the
              system can be changed, secured or run. You can migrate without modernizing, which is what happens when an unchanged
              application is copied to the cloud with its problems intact.
            </p>
          </Section>

          {/* Assess */}
          <Section id="assess">
            <Header
              id="assess-heading"
              copy={{
                kicker: "Discovery",
                title: "What should you find out before changing anything?",
                lead: "Find out what the system does, who relies on it, what connects to it and which parts are dangerous to touch. A legacy system assessment should use evidence from the running system, such as logs and production data. Documents and memory describe how it was meant to work.",
              }}
            />
            <Table caption="Checklist for assessing a legacy system" minWidth="min-w-[680px]" head={["Area", "Question to answer", "Where the evidence is"]}>
              {ASSESSMENT.map((r) => (
                <tr key={r.area}>
                  <th scope="row" className={rowHead}>{r.area}</th>
                  <td className={td}>{r.question}</td>
                  <td className={td}>{r.evidence}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              Collect logs across a full business cycle where you can. A job that runs only at year end will not appear in a
              two-week sample, and it may be the one finance cannot work without. Our{" "}
              <A href="/resources/digital-transformation/legacy-system-assessment">legacy assessment guide</A> covers how to reach a verdict on each whole system: retain, rehabilitate, replace or retire. The strategies below go a level deeper, module by module.
            </p>
            <p className={prose}>
              Some findings should not wait. If a component is exposed to the internet and has a flaw listed in CISA&rsquo;s{" "}
              <X href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog">Known Exploited Vulnerabilities catalog</X>,
              it has already been exploited in real attacks. Patch it, isolate it or take it offline before planning anything else.
            </p>
          </Section>

          {/* Strategies */}
          <Section id="strategies">
            <Header
              id="strategies-heading"
              copy={{
                kicker: "Options",
                title: "Seven legacy system modernization strategies compared",
                lead: "The seven strategies are retain, rehost, replatform, refactor, rearchitect, rebuild or replace, and retire. Choose one per module, and prefer the smallest change that solves the actual problem. Modules in one application share its platform, so keeping one means keeping that platform supported.",
              }}
            />
            <Table caption="Seven legacy modernization strategies: what changes, what stays, main benefit, when each fits and main risk" minWidth="min-w-[920px]" head={["Strategy", "What changes", "What stays", "Main benefit", "Fits when", "Main risk"]}>
              {STRATEGIES.map((r) => (
                <tr key={r.name}>
                  <th scope="row" className={rowHead}>{r.name}</th>
                  <td className={td}>{r.changes}</td>
                  <td className={td}>{r.stays}</td>
                  <td className={td}>{r.benefit}</td>
                  <td className={td}>{r.fits}</td>
                  <td className={td}>{r.risk}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              Vendors draw these lines differently, so agree on meanings before comparing proposals. AWS, for example, uses{" "}
              <X href="https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html">
                seven migration strategies
              </X>{" "}
              that treat refactoring and rearchitecting as one, while{" "}
              <X href="https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migration/rationalization-strategies">
                Microsoft separates them
              </X>
              : refactoring improves the structure of the code, and rearchitecting changes how the components fit together.
            </p>
            <p className={prose}>
              Strategies can also follow one another. For large migrations, AWS advises moving first and modernizing afterward. For a single system with no deadline, moving first may only postpone the work you set out to do.
            </p>
            <p className={prose}>
              Putting an API in front of an old system, sometimes called wrapping or encapsulating it, can be a useful first
              move alongside most of these. It lets other software connect, but the system behind it still has to be maintained.
              Design that API around what the business needs, not around the old tables. Our guide to{" "}
              <A href="/blogs/api-first-development">API-first development</A> shows how to agree on it first.
            </p>
            <h3 className={h3}>Where to start, by type of legacy system</h3>
            <p className={prose}>These are common starting points. Check them against your own assessment.</p>
            <Table caption="Common types of legacy system, what makes each hard and a sensible first move" minWidth="min-w-[700px]" head={["What you have", "What makes it hard", "Sensible first move"]}>
              {STARTING.map((r) => (
                <tr key={r.system}>
                  <th scope="row" className={rowHead}>{r.system}</th>
                  <td className={td}>{r.hard}</td>
                  <td className={td}>{r.move}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
          </Section>

          {/* Rewrite */}
          <Section id="rewrite">
            <Header
              id="rewrite-heading"
              copy={{
                kicker: "The big decision",
                title: "Should you rewrite or refactor legacy software?",
                lead: "Refactor by default: improve the code in steps while it keeps working. Rewrite a part only when its platform or data model cannot be saved, you know what it does, and old and new can run side by side. If only the first is true, do the discovery work before you commit.",
              }}
            />
            <Table caption="Rewrite versus refactor decision framework" minWidth="min-w-[660px]" head={["Question", "Points to refactoring", "Points to rewriting"]}>
              {DECISION.map((r) => (
                <tr key={r.question}>
                  <th scope="row" className={rowHead}>{r.question}</th>
                  <td className={td}>{r.refactor}</td>
                  <td className={td}>{r.rewrite}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <h3 className={h3}>Why &ldquo;the same, but modern&rdquo; is a trap</h3>
            <p className={prose}>
              Asking for a new system that does exactly what the old one does sounds safe. Thoughtworks engineers call it{" "}
              <X href="https://martinfowler.com/articles/patterns-legacy-displacement/feature-parity.html">feature parity</X> and
              generally advise against it, because teams underestimate the effort and rebuild features nobody uses. For each
              function, ask who used it this year. Then keep, simplify or drop it on purpose.
            </p>
            <p className={prose}>
              The opposite mistake is assuming the odd parts are junk. A strange rounding rule may exist because one large customer
              negotiated it.
            </p>
            <h3 className={h3}>If you do rewrite, agree on when to stop</h3>
            <p className={prose}>
              Before the first line is written, name one module that must be live, with real users, by a set date. If that date is
              missed, go back to improving the old system in stages. Without such a rule, the usual answer to a late rewrite is
              more time, and the old system goes without improvements while everyone waits.
            </p>
            <h3 className={h3}>Can AI modernize legacy code?</h3>
            <p className={prose}>
              It can help with parts of the job: explaining unfamiliar code, drafting documentation and tests, and translating
              routine code between languages. It cannot know that a rule is wrong, or that a customer depends on it. Treat its
              output as a proposal. Check it against recorded behavior from the real system, have an engineer review it, and
              settle what source code and data may be shared with the tool before you start.
            </p>
          </Section>

          {/* First */}
          <Section id="first">
            <Header
              id="first-heading"
              copy={{
                kicker: "Priorities",
                title: "Which part should you modernize first?",
                lead: "Start with a part where the business will notice the improvement, few other parts depend on it, and a mistake can be found and undone quickly. That is often not the part people complain about most. One exception comes before everything else: anything exposed and no longer supported.",
              }}
            />
            <Example title="A distributor's fifteen-year-old operations system">
              <p>
                One application handles inventory, reporting, customer records and invoicing. Management wants it replaced. The
                team scores each module from 1 to 5 on four questions: how much it hurts, how often it needs to change, how much
                else depends on it and how hard it is to prove correct. Adding the first two and subtracting the last two gives a
                starting order.
              </p>
            </Example>
            <Table caption="Illustrative scoring of four modules to decide modernization order" minWidth="min-w-[760px]" head={["Module", "Pain", "Change", "Coupling", "Hard to prove", "Score", "Decision"]}>
              {SCORES.map((r) => (
                <tr key={r.module}>
                  <th scope="row" className={rowHead}>{r.module}</th>
                  <td className={td}>{r.pain}</td>
                  <td className={td}>{r.change}</td>
                  <td className={td}>{r.coupling}</td>
                  <td className={td}>{r.proof}</td>
                  <td className={td}>{r.pain + r.change - r.coupling - r.proof}</td>
                  <td className={td}>{r.decision}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              The numbers matter less than the argument they cause. Here they show that inventory, the loudest complaint, should
              come second, after reporting has proved the data feed, the deployment process and the monitoring. Expect to repoint the reporting feed each time another module moves. They also show that invoicing should wait. Waiting has a price, though: while one module remains, so do the old platform, its licenses and its security exposure. Give the last module a date, whether it will be rebuilt or replaced by an accounting product. Security overrides the score: an exposed, unsupported component goes first.
            </p>
            <h3 className={h3}>Use technical debt to rank the rest</h3>
            <p className={prose}>
              Martin Fowler describes{" "}
              <X href="https://martinfowler.com/bliki/TechnicalDebt.html">technical debt</X> as a loan: the interest is the extra
              effort each new change costs. Debt in code nobody touches charges little interest, so ugly but stable modules can
              wait. Compare your version history with your incident list, and the files that appear often in both come first. Keep
              the rest in a <A href="/resources/software-engineering/technical-debt-registers">technical debt register</A>, and reserve part of every release for it.
            </p>
          </Section>

          {/* Disruption */}
          <Section id="disruption">
            <Header
              id="disruption-heading"
              copy={{
                kicker: "Continuity",
                title: "How to modernize legacy systems without disrupting operations",
                lead: "Replace one capability at a time behind a routing layer, check each against the old system, and move users in groups. This can take longer than a single switch looks on paper, but a mistake then affects one module instead of the whole business, and you can still go back.",
              }}
            />
            <figure className="mt-10">
              <div className="grid gap-4 md:grid-cols-3">
                <StagePanel title="1. Today" moved={0} router={false} alt="Stage one: users connect directly to the old system, which contains reporting, inventory, customers and invoicing" />
                <StagePanel title="2. First module moved" moved={1} router alt="Stage two: a routing layer sends reporting requests to a new module and everything else to the old system" />
                <StagePanel title="3. Steady progress" moved={3} router alt="Stage three: reporting, inventory and customers run as new modules; invoicing stays on the old system" />
              </div>
              <figcaption className="mt-3 max-w-3xl text-sm text-white/55">
                Gradual replacement in the illustrative example. Users keep one entry point while modules move behind it. Invoicing stays for now, so the old platform must still be patched and supported until that module moves too.
              </figcaption>
            </figure>
            <p className={prose}>
              The alternative is to move everyone at once, often called a big-bang cutover. In April 2018 the British bank TSB
              moved its customer services to a new platform. The data arrived, but the platform immediately had technical
              failures in branch, telephone, online and mobile banking. According to{" "}
              <X href="https://www.fca.org.uk/news/press-releases/tsb-fined-48m-operational-resilience-failings">the UK regulator</X>, normal service did not return until December, and the bank had not planned the migration properly. A correct
              data copy is only one of the things that has to work on the day.
            </p>
            <p className={prose}>
              Gradual replacement is the{" "}
              <X href="https://martinfowler.com/bliki/StranglerFigApplication.html">strangler fig</X> approach, and our{" "}
              <A href="/resources/architecture/strangler-fig-legacy-replacement">short guide</A> covers choosing slices. It has
              limits.{" "}
              <X href="https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig">Microsoft&rsquo;s guidance</X>{" "}
              says it may not suit systems whose requests cannot be intercepted, systems whose source code you cannot reach and that offer no other way in, or small ones that are simple to replace outright. The routing layer also becomes something every user depends on, so it needs the same care as any critical
              system.
            </p>
            <h3 className={h3}>Prove each module before it takes over</h3>
            <List
              items={[
                <><strong className={strong}>Capture current behavior.</strong> <X href="https://understandlegacycode.com/blog/characterization-tests-or-approval-tests/">Characterization tests</X> record what the old code does today, right or wrong, so you notice when it changes.</>,
                <><strong className={strong}>Compare in parallel.</strong> Send the same requests to both versions, return the old answer and log the differences. GitHub&rsquo;s <X href="https://github.com/github/scientist">Scientist</X> library does this in Ruby, and its documentation warns that the method is only safe for code that does not change data.</>,
                <><strong className={strong}>Classify every difference.</strong> It is a bug in the new version, a bug in the old one, or a rule you had missed. The process owner decides which.</>,
                <><strong className={strong}>Release to a few users first.</strong> Google describes <X href="https://sre.google/workbook/canarying-releases/">canarying</X> as a partial, time-limited release that you evaluate before going further. Choose the measurements and stop conditions beforehand.</>,
              ]}
            />
            <h3 className={h3}>Know when rollback expires</h3>
            <p className={prose}>
              Sending users back to the old system is easy until the new one has saved data the old one does not have. From then
              on, rollback means moving that data back. For each phase, write down the last moment you can simply switch back,
              what happens after it and who makes the call. If the new module writes data, either feed its changes back to the old
              system for an agreed period or accept that you will fix forward.
            </p>
            <InlineCta
              text={
                <>
                  Planning a staged upgrade? <A href={ARCHITECTURE_PATH}>Software architecture consulting</A> can test the target
                  design and the steps in between before you commit to a build.
                </>
              }
              label="Explore architecture consulting"
              href={ARCHITECTURE_PATH}
            />
          </Section>

          {/* Data */}
          <Section id="data">
            <Header
              id="data-heading"
              copy={{
                kicker: "Data and integration",
                title: "Who owns the data while old and new systems run together?",
                lead: "Exactly one system at a time should own each record, and the other should receive copies. Serious problems begin when both systems accept changes to the same record and each believes it holds the correct version. Write down the owner for every phase before any data moves.",
              }}
            />
            <Table caption="Ways to share data between old and new systems during modernization" minWidth="min-w-[760px]" head={["Approach", "How it works", "Use it for", "Watch for"]}>
              {OWNERSHIP.map((r) => (
                <tr key={r.approach}>
                  <th scope="row" className={rowHead}>{r.approach}</th>
                  <td className={td}>{r.how}</td>
                  <td className={td}>{r.use}</td>
                  <td className={td}>{r.watch}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              If a change must be saved and also announced to another system, do not do the two separately. The{" "}
              <X href="https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html">
                transactional outbox
              </X>{" "}
              pattern saves the change and the message in one database transaction, then delivers the message afterwards. Messages
              can arrive twice, so the receiver must handle repeats safely.
            </p>
            <h3 className={h3}>Keep the old model out of the new one</h3>
            <p className={prose}>
              If the old system stores customer status as codes 1 to 9, the new one should not have to. Translate at the border
              with an{" "}
              <X href="https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer">
                anti-corruption layer
              </X>
              , a small component that converts between the two models. It adds a little delay and something else to run, and it
              can be deleted when the old system goes. The same idea protects partners: keep their existing interface working,
              publish a new version beside it and agree a date to retire the old one. That is usually the first piece of{" "}
              <A href={API_PATH}>API development and integration</A> in a modernization, and our guide to{" "}
              <A href="/blogs/enterprise-software-integration">enterprise software integration</A> compares the methods.
            </p>
            <Example title="How the inventory module moves">
              <p>
                <strong className={strong}>Copy.</strong> The old system still owns stock levels. The new module receives a continuous copy of orders and stock movements, calculates stock levels itself, and staff compare its totals with the old screens each day.
              </p>
              <p>
                <strong className={strong}>Investigate.</strong> Totals disagree for some items. The cause is a nightly job nobody
                had listed, which releases stock reserved for unpaid orders. The warehouse manager confirms the rule is
                intended, so it is documented, built into the new module and tested.
              </p>
              <p>
                <strong className={strong}>Switch one warehouse.</strong>{" "}
                The new module now owns that warehouse&rsquo;s stock,
                and each movement is sent back so that invoicing, still on the old system, sees correct quantities. The old nightly job is stopped for that warehouse, because the new module now applies the rule. Left running, it would change the old copy on its own, and invoicing would see wrong quantities. Transfers to a warehouse still on the old system touch both, so they need an agreed rule.
              </p>
              <p>
                <strong className={strong}>Finish.</strong> The other warehouses follow, and reporting is pointed at the new stock data. After an agreed period without
                unexplained differences, the team removes the old inventory screens and keeps only the feed that invoicing
                needs. That feed goes when invoicing does.
              </p>
            </Example>
            <h3 className={h3}>Checklist before any data cutover</h3>
            <List
              items={[
                "Every field is mapped, and a business owner has approved what happens to values that do not fit.",
                "A full rehearsal has run on a recent copy of production, and you know how long it takes.",
                "Record counts, financial totals and a sample of individual records match between old and new.",
                "Apart from the planned sync, every job and integration that writes to the old tables has been moved or stopped, and everything that still reads them has been checked.",
                "A backup has been restored successfully, not only taken.",
                "The rollback deadline, the decision-maker and the message to users are written down.",
              ]}
            />
            <p className={prose}>
              For the detail, see <A href="/resources/digital-transformation/data-migration-planning">data migration planning</A>{" "}
              and{" "}
              <A href="/resources/software-engineering/zero-downtime-database-migrations">
                database changes with little or no downtime
              </A>
              .
            </p>
          </Section>

          {/* Architecture */}
          <Section id="architecture">
            <Header
              id="architecture-heading"
              copy={{
                kicker: "Target design",
                title: "Which architecture decisions matter most?",
                lead: "The ones that are hard to reverse: how the system is divided, who owns each piece of data, how people sign in and how changes are released. Start with the simplest option for each, and write down what would make you change it. Framework choices matter far less.",
              }}
            />
            <Table caption="Architecture decisions in a modernization: a sensible start and when to change it" minWidth="min-w-[660px]" head={["Decision", "Sensible starting point", "Change it when"]}>
              {ARCH.map((r) => (
                <tr key={r.decision}>
                  <th scope="row" className={rowHead}>{r.decision}</th>
                  <td className={td}>{r.start}</td>
                  <td className={td}>{r.change}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              Neither microservices nor the cloud is a goal in itself. Splitting a tangled application into services keeps the
              tangle and adds a network to it.
            </p>
            <p className={prose}>
              Security belongs in the first module, not a final phase. Old systems often trust anything on the internal network,
              and exposing one through an API removes that protection. Before a legacy function becomes reachable, decide who may
              call it, check permission for each record, and log access. When a system spans departments, single sign-on and audit
              trails are part of the design, as they are in <A href={ENTERPRISE_PATH}>enterprise software development</A>{" "}
              generally.
            </p>
          </Section>

          {/* Roadmap */}
          <Section id="roadmap">
            <Header
              id="roadmap-heading"
              copy={{
                kicker: "Plan",
                title: "A 10-step legacy modernization roadmap",
                lead: "Steps 1 to 5 are done once, then refreshed. Step 6 takes one module all the way through, including switching its old part off. Steps 7 to 9 repeat for each of the others, and step 10 never ends. Each step should produce something you can use even if the program stops there.",
              }}
            />
            <ol className="mt-10 grid gap-3 md:grid-cols-2">
              {ROADMAP.map((x, i) => (
                <li key={x.step} className={`${s.cardBase} flex gap-4 p-5`}>
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-xs text-cyan-200">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-medium text-white/90">{x.step}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/60">{x.purpose}.</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/60">
                      <span className="text-white/80">Output: </span>
                      {x.output}.
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className={prose}>
              Write the plan down, including the end of the old system. The U.S. Government Accountability Office checks federal
              plans for three things: milestones, a description of the work and what will happen to the old system. In{" "}
              <X href="https://www.gao.gov/products/gao-25-107795">its 2025 review</X>{" "}
              of 11 critical legacy systems, nine had a plan, and only three of those plans covered all three.
            </p>
            <h3 className={h3}>Decide how you will measure success</h3>
            <p className={prose}>
              Record today&rsquo;s figures before you start, or you will have nothing to compare with later. Useful ones are the
              time from request to release, incidents per release, hours spent on support and manual workarounds, and the time a
              restore takes. Check them after each phase. If a phase improves none of them, find out why before funding the next.
            </p>
            <h3 className={h3}>Where modernization projects go wrong</h3>
            <List
              items={[
                <><strong className={strong}>Nobody senior owns it.</strong> Modules cross departments, so name one sponsor who can settle priorities, free up experts and decide when a phase is done.</>,
                <><strong className={strong}>They stop at the hard part.</strong> The easy modules move, funding ends and two systems remain. Fund each phase to include switching something off.</>,
                <><strong className={strong}>Users see it last.</strong> People who use the system daily know its exceptions. Involve them in discovery and testing, not only training.</>,
                <><strong className={strong}>Features and modernization compete.</strong> If a requested feature touches a module due to move, build it in the new one. Otherwise, agree a freeze with an end date.</>,
              ]}
            />
          </Section>

          {/* Cost */}
          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budget and risk",
                title: "How do you build the business case, and what decides the cost?",
                lead: "Compare the cost of keeping the system, improving it in stages and replacing it, over the same number of years. The largest unknown is usually what the old system really does, so treat any estimate made before discovery as a guess, and expect the pilot to correct it.",
              }}
            />
            <h3 className={h3}>Count what the old system costs already</h3>
            <p className={prose}>
              Doing nothing also has a cost, though it rarely appears on one invoice. Gather these for the last twelve months, in
              hours where you can:
            </p>
            <List
              items={[
                <><strong className={strong}>Running it:</strong> support contracts, licenses, hosting and specialist help.</>,
                <><strong className={strong}>Working around it:</strong> retyping between systems, spreadsheets, corrections and month-end checks.</>,
                <><strong className={strong}>Waiting for it:</strong> requests turned down or delayed because the system could not change.</>,
                <><strong className={strong}>Its failures:</strong> hours of downtime, lost orders and the staff time spent recovering.</>,
                <><strong className={strong}>Its risks:</strong> parts without security fixes, and knowledge held by one person. Describe these in words. An invented probability weakens the case.</>,
              ]}
            />
            <p className={prose}>
              For the other options, add building, data migration, retraining, a period of running both systems and maintenance
              afterward. Then ask what you would have if the money stopped halfway. Staged work leaves something usable. Half a
              rewrite usually does not.
            </p>
            <h3 className={h3}>What makes modernization cost more or take longer</h3>
            <dl className="mt-6 grid gap-4 md:grid-cols-2">
              {COST.map(([title, body]) => (
                <div key={title} className={`${s.cardBase} p-6`}>
                  <dt className="font-medium text-white/90">{title}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-white/60">{body}</dd>
                </div>
              ))}
            </dl>
            <p className={prose}>
              Approve money in the same stages as the work, each with the option to stop. Our guide to{" "}
              <A href="/cost/legacy-modernization-cost">what drives modernization cost</A> goes further into scope.
            </p>
          </Section>

          {/* After */}
          <Section id="after">
            <Header
              id="after-heading"
              copy={{
                kicker: "Afterwards",
                title: "What happens after modernization is complete?",
                lead: "Two jobs remain. Switch the old system off properly: block access, archive its records, end its licenses and close its accounts. Then look after the new one with regular updates, tests and a yearly review, so that you do not face the same project again in ten years.",
              }}
            />
            <h3 className={h3}>Switch the old system off</h3>
            <p className={prose}>
              Make it read-only first and watch for anything that still tries to write. Then block access for a full business
              cycle while keeping the ability to restore it. After that, archive the records you must keep in a format that can be
              read without the old software, revoke its accounts and keys, end its licenses and delete the temporary
              synchronization code. Until this is done, you are still paying for, and exposed to, both systems.
            </p>
            <h3 className={h3}>Keep the new one from aging the same way</h3>
            <p className={prose}>
              Apply dependency updates and security patches on a schedule. Keep the tests from the migration running on every
              change. Record why decisions were made, not only what was built, and review each system yearly against the signs at
              the top of this guide.
            </p>
            <p className={prose}>
              Decide who does this before launch. If your own team will not have the time,{" "}
              <A href={MAINTENANCE_PATH}>software maintenance and support</A> can cover monitoring, updates and fixes.
            </p>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Legacy system modernization FAQs" }} />
            <div className="mt-10 max-w-3xl divide-y divide-white/5 overflow-hidden rounded-2xl border border-white/5">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          {/* Next steps */}
          <Section id="next">
            <Header
              id="next-heading"
              copy={{
                kicker: "Next steps",
                title: "Where should you begin?",
                lead: "Pick one system. List who uses it, what connects to it and which parts are out of support. Restore a backup of it on a separate server. Get security approval first if that means copying production data. These small tasks make any proposal easier to judge.",
              }}
            />
            <p className={prose}>
              If you would like help with what comes next, our{" "}
              <A href={MODERNIZATION_PATH}>legacy software modernization services</A> page describes how we work. You can also
              contact us with a short description of the system and what it is holding back, and we will tell you if leaving it
              alone looks like the better choice.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={s.ctaPrimary}>
                Discuss your legacy system
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </Link>
              <Link href={MODERNIZATION_PATH} className={s.ctaSecondary}>
                See modernization services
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

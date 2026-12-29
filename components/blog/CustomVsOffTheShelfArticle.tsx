// Blog article: Custom Software vs. Off-the-Shelf Software
// (/blogs/custom-software-vs-off-the-shelf-software).
//
// A dedicated component rather than the generic markdown blog template: that
// renderer drops paragraphs that follow a list inside a section, renders most
// section headings as h3 and has no table wrapper or table of contents. The
// post is still registered in content/blogs.ts so the blog index, the blog
// sitemap and "More articles" lists pick it up.
//
// Supports the custom software development service page with informational
// intent only: it does not target "custom software development company/services".
// Research and audit: docs/SEO-BLOG-CUSTOM-VS-OFF-THE-SHELF-2026-12.md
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

export const ARTICLE_PATH = "/blogs/custom-software-vs-off-the-shelf-software";
const SERVICE_PATH = "/software-development/custom-software-development";
const FRAMEWORK_PATH = "/frameworks/build-vs-buy";

const TITLE = "Custom Software vs Off-the-Shelf Software: Pros and Cons";
const DESCRIPTION =
  "Custom software vs off-the-shelf software: pros, cons, costs and risks compared, what to buy or build by business function, and an 8-question checklist.";
const H1 = "Custom Software vs. Off-the-Shelf Software: Pros, Cons and When to Build or Buy";
export const PUBLISHED = "2026-12-23";
const MODIFIED = "2026-12-29";
const READ_TIME = "18 min read";

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blogs" },
  { name: "Custom Software vs Off-the-Shelf Software", path: ARTICLE_PATH },
];

const TOC: TocItem[] = [
  { id: "answer", label: "The short answer" },
  { id: "differences", label: "Key differences" },
  { id: "definitions", label: "What each one means" },
  { id: "custom-pros", label: "Custom: pros and cons" },
  { id: "ots-pros", label: "Off-the-shelf: pros and cons" },
  { id: "hybrid", label: "The middle route" },
  { id: "cost", label: "Which costs less" },
  { id: "when-custom", label: "When to build or buy" },
  { id: "examples", label: "One problem, three routes" },
  { id: "ai", label: "Does AI change the answer?" },
  { id: "security", label: "Security and ownership" },
  { id: "checklist", label: "Build-or-buy checklist" },
  { id: "before", label: "Before a custom project" },
  { id: "faq", label: "FAQs" },
  { id: "next", label: "Next steps" },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader {...props} toc={TOC} />;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const SPECTRUM: { step: string; title: string; body: string }[] = [
  { step: "1", title: "Use as-is", body: "Adopt the product and its standard process. The fastest start; your team changes how it works." },
  { step: "2", title: "Configure", body: "Fields, workflows, permissions and reports set up within what the product supports." },
  { step: "3", title: "Extend and integrate", body: "Connect the product to your other systems through its APIs, or add a small custom app for the one step it cannot handle." },
  { step: "4", title: "Build custom", body: "The software itself is designed around your process, data and users." },
];

const DIFFERENCES: { factor: string; ots: string; custom: string }[] = [
  { factor: "Cost pattern", ots: "Low at the start; recurring fees that often rise with users, usage or plan tier", custom: "High at the start; then hosting, maintenance and improvements, with no per-user licence for your own code" },
  { factor: "Time to start", ots: "Days or weeks for standard use; longer for configured enterprise rollouts", custom: "Usually months for a first release, after a discovery phase" },
  { factor: "Workflow fit", ots: "You adapt your process to the product, within the changes the vendor allows", custom: "The software follows your process, within your budget and the quality of the requirements" },
  { factor: "Scalability", ots: "The vendor runs the infrastructure; limits come from plan tiers and the product's design", custom: "Designed for your expected load; you pay for the capacity and the engineering" },
  { factor: "Integrations", ots: "Whatever the vendor's APIs, connectors and marketplace support", custom: "Built for the systems you run, though still dependent on their APIs" },
  { factor: "Security responsibilities", ots: "The vendor secures the platform; you own accounts, access, data and configuration", custom: "You and your development team also own the application's security" },
  { factor: "Maintenance", ots: "The vendor ships updates on its schedule", custom: "You plan and fund updates; nothing changes unless you decide" },
  { factor: "Ownership", ots: "You licence the product; your data is yours, but export depends on the contract and product", custom: "Code and IP can be yours if the contract assigns them" },
  { factor: "Vendor dependency", ots: "Pricing, roadmap and product lifetime are the vendor's decisions", custom: "Dependency on the team that built it, reduced by documentation and access to the code" },
];

const FUNCTIONS: { work: string; start: string; why: string }[] = [
  { work: "Accounting, payroll and tax", start: "Buy", why: "The rules are shared by many companies and change often; the vendor keeps up with them" },
  { work: "Email, documents, video calls and help desk", start: "Buy", why: "Mature products, and nothing about your version would win a customer" },
  { work: "CRM and sales pipeline", start: "Buy and configure", why: "Fields, stages and automations cover most sales processes" },
  { work: "Customer, supplier or partner portal", start: "Buy the core, build the portal if needed", why: "Outside users see only their own data, while records stay in the main system" },
  { work: "Pricing, quoting, scheduling or matching", start: "Trial products, then build if they fail", why: "This is often where companies really differ" },
  { work: "Moving data between systems", start: "Native connector, then platform, then custom", why: "Many system complaints are really about data that does not move" },
  { work: "Software you will sell to customers", start: "Build", why: "The software is the product, so you need control of it" },
];

const CUSTOM_PROS: [string, string][] = [
  ["Fits how you work", "Screens, rules and approvals follow your process, so people can stop maintaining workarounds next to the system."],
  ["One connected flow", "Data can move between your systems without re-keying, because the integrations are part of the design."],
  ["You set the roadmap", "Features are built in the order your business needs them, not when a vendor schedules them."],
  ["Adding users adds no licence fee", "Growth does not raise the price of code you own. Hosting and third-party services still cost money."],
  ["Something rivals cannot subscribe to", "Software that encodes how you price, schedule or serve customers is not on sale to your competitors."],
];

const CUSTOM_CONS: [string, string][] = [
  ["Higher upfront cost, later benefit", "You pay for discovery, design, development and testing before anyone uses it. A phased release shortens the wait."],
  ["Requirements risk", "Software built on unclear requirements is built twice. Discovery and early prototypes reduce this risk."],
  ["You own the maintenance", "Fixes, security patches and dependency upgrades continue for as long as the software is used."],
  ["Dependence on the people who built it", "Without documentation, tests and repository access, changing teams later is slow and expensive."],
];

const OTS_PROS: [string, string][] = [
  ["Available now", "You can see it working before you pay, and standard functions can be in use within days or weeks."],
  ["Proven by other customers", "Mature products reflect years of feedback, and other companies have already found many of the faults."],
  ["The vendor runs it", "With SaaS, the vendor handles hosting, updates and much of the security work. Support depends on your plan."],
  ["People already know it", "Documentation, training, integration partners and experienced staff are easier to find."],
];

const OTS_LIMITS: [string, string][] = [
  ["Workflow compromises", "When the product cannot express a rule, the work moves into spreadsheets, email and manual checks."],
  ["Costs that grow with you", "Fees rise with users, usage or plan tier, and the feature you need may sit in a higher plan."],
  ["Limits on change and integration", "You can change what the vendor allows. Rate limits, missing fields or paid connectors can block an integration."],
  ["Decisions you do not control", "Price rises, roadmap changes, acquisitions and end of life are the vendor's choice, not yours."],
  ["Features you pay for and never use", "Packaged products serve a broad market, so your staff also learn to look past the parts that do not apply."],
];

const COSTS: { item: string; ots: string; custom: string }[] = [
  { item: "Initial costs", ots: "Setup, onboarding and, for larger products, an implementation partner", custom: "Discovery, design, development, testing and deployment" },
  { item: "Subscriptions and per-user fees", ots: "Per user, per usage or per tier, growing with headcount (including occasional users); renewal terms set by contract", custom: "None for your own code; third-party services such as payments, email or maps may charge" },
  { item: "Integration", ots: "Connectors, middleware subscriptions or custom integration work", custom: "Part of the build, plus changes when connected systems change" },
  { item: "Data migration", ots: "Import and clean-up from current systems", custom: "The same, often with more mapping because the data model is new" },
  { item: "Hosting and operations", ots: "Included in the subscription", custom: "Cloud hosting, monitoring and backups that you pay for" },
  { item: "Maintenance and upgrades", ots: "Included, though your configuration and integrations still need upkeep after vendor releases", custom: "An ongoing budget for fixes, security and dependency updates and improvements" },
  { item: "Leaving", ots: "Data export, migration and overlapping subscriptions during a switch", custom: "Handover effort if you change development partner" },
];

const ROUTES: { q: string; replace: string; extend: string; build: string }[] = [
  { q: "What changes", replace: "A new order system that supports contract pricing", extend: "A small pricing tool works out the price; the current product still takes the order", build: "Orders, pricing and stock all move into new software" },
  { q: "Wait before it helps", replace: "Moving data and training staff", extend: "One narrow build and one connection", build: "The longest, even when released in stages" },
  { q: "What you look after", replace: "Settings, users and data", extend: "One small application and its connection", build: "Everything, including the parts products already do well" },
  { q: "What usually goes wrong", replace: "The new product cannot hold the oddest contracts either", extend: "The connection breaks when the product changes", build: "Budget goes on rebuilding standard functions" },
  { q: "Right choice when", replace: "It prices your real contracts correctly in a trial", extend: "Only pricing fails, and the product accepts a price from outside", build: "Several core parts fail, and you can maintain the result" },
];

const CHECKLIST: { q: string; buy: string; build: string }[] = [
  { q: "Is the process the same as at most businesses in your industry?", buy: "Yes, it is standard", build: "No, it is part of how you compete" },
  { q: "How much of the critical requirement does the best product meet with configuration alone?", buy: "All of the critical parts", build: "Critical gaps remain" },
  { q: "How much manual work would remain around the product?", buy: "Little", build: "Daily re-keying, spreadsheets or email approvals" },
  { q: "How will total cost change as users and usage grow?", buy: "Stays proportionate to the value", build: "Grows faster than the value it delivers" },
  { q: "How many systems must it connect to?", buy: "The product's connectors cover them", build: "The integration logic is the real requirement" },
  { q: "How soon must it work?", buy: "Within weeks", build: "It can be delivered in phases" },
  { q: "Who will own and maintain it after launch?", buy: "No internal owner or budget", build: "A named owner and a maintenance budget" },
  { q: "Can you leave without losing data or history?", buy: "Full export is available", build: "Lock-in risk is unacceptable for this process" },
];

const BEFORE: [string, string][] = [
  ["Outcome", "What must improve, and how you will measure it: hours saved, errors removed or orders processed."],
  ["People", "Who approves the scope, who uses the software every day and who owns it after launch."],
  ["Systems and data", "Where the data lives today, how clean it is, and what each connected system's API allows on your plan."],
  ["Rules that cannot be broken", "Access control, audit trails and data protection requirements for your industry and location."],
  ["Money for the years after launch", "The build is the first cost. Agree the yearly budget for hosting, maintenance and changes at the same time."],
  ["Growth", "The new markets, products or volumes that affect today's design, without building for all of them now."],
];

const FAQS = [
  {
    question: "Is custom software better than off-the-shelf software?",
    answer:
      "Neither is better in general. Off-the-shelf software is usually the better choice for standard processes such as accounting, payroll and email. Custom software is worth evaluating when a process sets your business apart and tested products leave critical gaps in it.",
  },
  {
    question: "Is custom software more expensive than off-the-shelf software?",
    answer:
      "Upfront, almost always. Over several years it depends on how fees grow with users or usage, how much manual work the product leaves behind and what maintenance costs. The [build vs buy framework](/frameworks/build-vs-buy) shows how to find the point where the two cost lines cross.",
  },
  {
    question: "What is an example of custom software and off-the-shelf software?",
    answer:
      "Off-the-shelf examples are QuickBooks for accounting, Microsoft 365 for documents and email, and Salesforce for CRM. Custom examples are a quoting tool that applies one company's contract prices, or a scheduling system that matches its own technicians, parts and time windows.",
  },
  {
    question: "How long does custom software development take?",
    answer:
      "It depends on scope, the number of integrations, data migration and how quickly decisions are made. A focused first release is usually planned in months rather than weeks, and larger systems are delivered in phases. A discovery phase produces an estimate and a timeline for your specific scope.",
  },
  {
    question: "Can custom software integrate with existing business tools?",
    answer:
      "Usually, provided the tools offer APIs, webhooks or reliable data exports. What a system's API allows, its rate limits and the quality of its data decide how much integration work is needed, so they should be checked before development starts.",
  },
  {
    question: "Who owns custom-developed software?",
    answer:
      "The contract decides. In the US, code written by an outside contractor generally belongs to the contractor until a signed written assignment transfers it. Check that the contract assigns the code to you and that you hold the repository, cloud accounts and documentation. At ClickMasters, code and IP are assigned to the client on payment.",
  },
  {
    question: "Is custom software suitable for small businesses?",
    answer:
      "Sometimes. Most small-business functions are better served by existing products. Custom software can make sense when one specific process drives revenue or consumes many hours a week, and it usually works best as a small, focused application that integrates with the products already in use.",
  },
  {
    question: "Can a business start with an MVP instead of a complete system?",
    answer:
      "Yes, and it often reduces risk. A minimum viable product covers the one workflow that matters most, gets it in front of real users and shows what to build next before the full budget is committed. See [MVP development](/software-development/mvp-development) for how a first release is scoped.",
  },
];

const RELATED_READING: LinkItem[] = [
  { label: "How to choose the right business software", href: "/blogs/how-to-choose-business-software" },
  { label: "Build vs buy: the cost crossover framework", href: FRAMEWORK_PATH },
  { label: "Custom software development cost guide", href: "/cost/custom-software-development-cost" },
  { label: "Salesforce vs a custom CRM", href: "/compare/salesforce-vs-custom-crm" },
  { label: "How to modernize legacy systems", href: "/blogs/how-to-modernize-legacy-systems" },
  { label: "Vendor scorecards for choosing a partner", href: "/resources/hiring-developers/vendor-scorecards" },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Software development services", href: "/software-development" },
  { label: "Custom application development", href: "/services/custom-application-development" },
  { label: "SaaS development", href: "/software-development/saas-development" },
  { label: "Legacy software modernization", href: "/services/legacy-software-modernization" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const customVsOffTheShelfMetadata: Metadata = {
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
    section: "Software Development",
    tags: ["Custom software", "Off-the-shelf software", "Build vs buy", "Software selection"],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

function JsonLd() {
  const url = canonicalUrl(ARTICLE_PATH);
  // BlogPosting + BreadcrumbList. No FAQPage: FAQ rich results are limited to
  // government and health sites, and the service pages follow the same rule.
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
        articleSection: "Software Development",
        keywords: ["custom software vs off-the-shelf software", "custom software", "off-the-shelf software", "build vs buy"],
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

/** External link with the article's link styling. */
function X({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 hover:text-white" target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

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
function ScrollHint() {
  return <p className="mt-3 text-xs text-white/50 md:hidden">Scroll the table sideways to see all columns.</p>;
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function CustomVsOffTheShelfArticle() {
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
          <p className={s.eyebrow}>Blog · Software development</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight md:text-[3.2rem]">{H1}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-white/65">
            Custom software is built for one organization; off-the-shelf software is a ready-made product sold to many. For
            most standard work, buying is the better choice. Building makes sense for the few parts of your business that
            products handle badly and that are worth owning. This guide compares both on cost, fit, risk and ownership, and
            shows the middle route that many companies miss.
          </p>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/55">
            <span>By the ClickMasters team</span>
            <span aria-hidden="true">·</span>
            <span>
              Published <time dateTime={PUBLISHED}>23 December 2026</time>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Updated <time dateTime={MODIFIED}>29 December 2026</time>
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
          <Section id="answer">
            <Header
              id="answer-heading"
              copy={{
                kicker: "The short answer",
                title: "Custom or off-the-shelf software: which should you choose?",
                lead: "Buy off-the-shelf software when the work is standard and a product passes a trial with your real cases. Build custom software when a process sets you apart, tested products fail on it, and someone will own the software for years. If a good product has one important gap, extend it instead of replacing it.",
              }}
            />
            <p className={prose}>
              Decide for each part of the work, not once for the whole company. This is a sensible starting point for common
              business functions:
            </p>
            <Table caption="Where to start for common business functions: buy, extend or build" minWidth="min-w-[640px]" head={["Business function", "Start with", "Why"]}>
              {FUNCTIONS.map((r) => (
                <tr key={r.work}>
                  <th scope="row" className={rowHead}>{r.work}</th>
                  <td className={td}>{r.start}</td>
                  <td className={td}>{r.why}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              If you already know the process you are deciding on, go straight to the{" "}
              <a href="#checklist" className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 hover:text-white">
                build-or-buy checklist
              </a>
              .
            </p>
          </Section>

          {/* Differences */}
          <Section id="differences">
            <Header
              id="differences-heading"
              copy={{
                kicker: "Comparison",
                title: "Custom software vs. off-the-shelf software: key differences",
                lead: "The main difference is who adapts to whom. With off-the-shelf software, you adapt your process and accept the vendor's limits, prices and schedule. With custom software, the software adapts to you, but you pay for the build and stay responsible for it. The table shows what that means in practice.",
              }}
            />
            <Table caption="Custom software vs off-the-shelf software compared factor by factor" minWidth="min-w-[720px]" head={["Factor", "Off-the-shelf software", "Custom software"]}>
              {DIFFERENCES.map((r) => (
                <tr key={r.factor}>
                  <th scope="row" className={rowHead}>{r.factor}</th>
                  <td className={td}>{r.ots}</td>
                  <td className={td}>{r.custom}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
          </Section>

          {/* Definitions */}
          <Section id="definitions">
            <Header
              id="definitions-heading"
              copy={{
                kicker: "Definitions",
                title: "What do custom and off-the-shelf software mean?",
                lead: "The terms describe who the software was made for, not how it is hosted or how good it is. Both kinds can run in the cloud, and both can be excellent or poor.",
              }}
            />
            <h3 id="custom" className={`${h3} scroll-mt-24`}>What is custom software?</h3>
            <p className={prose}>
              Custom software, also called bespoke software, is designed and built for one organization&rsquo;s processes,
              users and systems. Examples are an operations platform that replaces a chain of spreadsheets, a partner portal,
              or a quoting engine with company-specific pricing rules.
            </p>
            <p className={prose}>
              Custom does not mean writing everything from scratch. Most of it is assembled from open-source frameworks,
              cloud services and third-party APIs for payments, email or sign-in. What is custom is the business logic, the
              data model and the way the parts fit your operation.
            </p>
            <h3 id="off-the-shelf" className={`${h3} scroll-mt-24`}>What is off-the-shelf software?</h3>
            <p className={prose}>
              Off-the-shelf software, also called packaged, ready-made or commercial off-the-shelf (COTS) software, is built
              once and sold to many customers. Much of it is now sold as software as a service (SaaS). In{" "}
              <X href="https://csrc.nist.gov/pubs/sp/800/145/final">NIST&rsquo;s definition of cloud computing</X>, a SaaS
              customer uses the provider&rsquo;s application but does not manage the infrastructure or the
              application&rsquo;s capabilities, apart from limited user-specific settings.
            </p>
          </Section>

          {/* Custom pros and cons */}
          <Section id="custom-pros">
            <Header
              id="custom-pros-heading"
              copy={{
                kicker: "Custom software",
                title: "What are the pros and cons of custom software?",
                lead: "Custom software gives you a close fit, control over changes and no per-user licence for your own code. In exchange you pay more at the start, wait longer and take on maintenance and security. The advantages only appear if the software is well specified, well built and looked after.",
              }}
            />
            <h3 className={h3}>Advantages of custom software</h3>
            <Points items={CUSTOM_PROS} />
            <h3 id="custom-cons" className={`${h3} scroll-mt-24`}>Disadvantages of custom software</h3>
            <Points items={CUSTOM_CONS} />
            <p className={prose}>
              Upkeep is the cost that surprises people most. See what{" "}
              <A href="/software-development/software-maintenance-support">software maintenance and support</A> involves after
              launch.
            </p>
          </Section>

          {/* Off-the-shelf pros and cons */}
          <Section id="ots-pros">
            <Header
              id="ots-pros-heading"
              copy={{
                kicker: "Off-the-shelf software",
                title: "What are the pros and cons of off-the-shelf software?",
                lead: "Off-the-shelf software is quicker to start, cheaper at first and already tested by other customers. The price is less control: over features, integrations, fees and timing. Those limits rarely matter for standard work. They matter a great deal when they land on the workflow that earns your money.",
              }}
            />
            <h3 className={h3}>Advantages of off-the-shelf software</h3>
            <Points items={OTS_PROS} />
            <h3 id="ots-limits" className={`${h3} scroll-mt-24`}>Disadvantages of off-the-shelf software</h3>
            <Points items={OTS_LIMITS} />
          </Section>

          {/* Hybrid */}
          <Section id="hybrid">
            <Header
              id="hybrid-heading"
              copy={{
                kicker: "The middle route",
                title: "Can you customize off-the-shelf software instead?",
                lead: "Usually, yes. Most business products can be configured, and many can be extended through an API or a small custom application. There are four steps between buying and building. Start at the first one and move on only when it fails a real requirement.",
              }}
            />
            <figure className="mt-10">
              <ol className="grid gap-3 md:grid-cols-4">
                {SPECTRUM.map((x) => (
                  <li key={x.step} className={`${s.cardBase} relative p-5`}>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-xs text-cyan-200">
                      {x.step}
                    </span>
                    <p className="mt-4 font-medium text-white/90">{x.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{x.body}</p>
                  </li>
                ))}
              </ol>
              <div aria-hidden="true" className="mt-4 h-1 rounded-full bg-gradient-to-r from-sky-500/30 via-cyan-300/60 to-blue-500/80" />
              <figcaption className="mt-3 flex justify-between gap-4 text-xs text-white/55">
                <span>Faster start, less to own</span>
                <span className="text-right">More fit and control, more to maintain</span>
              </figcaption>
            </figure>
            <h3 className={h3}>Configuration is safer than customization</h3>
            <p className={prose}>
              <strong className={strong}>Configuration</strong> uses settings the vendor supports, such as fields, workflows,
              permissions and reports, and generally survives updates. <strong className={strong}>Customization</strong> adds
              code or scripts on top, and may need retesting each time the vendor releases a new version. If a product needs
              heavy customization to do its main job, it is the wrong product.
            </p>
            <p className={prose}>
              Step three solves many &ldquo;the software doesn&rsquo;t work for us&rdquo; complaints, because the fault is often
              in how data moves between systems. The options range from the vendor&rsquo;s own connectors to an{" "}
              <A href="/resources/digital-transformation/integration-middleware-ipaas-vs-custom">integration platform or a custom integration layer</A>
              . Two related choices are <A href="/compare/low-code-vs-custom-development">low-code tools</A>, which trade some
              control for speed, and self-hosted open-source products, which have no licence fee but leave hosting, upgrades
              and security to you.
            </p>
          </Section>

          {/* Cost */}
          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Total cost of ownership",
                title: "Is custom software cheaper than off-the-shelf in the long run?",
                lead: "Sometimes. Off-the-shelf software is almost always cheaper to start and often stays cheaper for standard work. Custom software can cost less over several years when many people need access, fees rise with growth and the product still leaves manual work. Compare the same items for both sides:",
              }}
            />
            <Table caption="Cost items to include for off-the-shelf and custom software" minWidth="min-w-[720px]" head={["Cost item", "Off-the-shelf software", "Custom software"]}>
              {COSTS.map((r) => (
                <tr key={r.item}>
                  <th scope="row" className={rowHead}>{r.item}</th>
                  <td className={td}>{r.ots}</td>
                  <td className={td}>{r.custom}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              Three mistakes tilt the result. Pricing the entry plan instead of the plan with the features and API you need
              makes buying look too cheap. Leaving out yearly maintenance makes building look too cheap. Counting only
              today&rsquo;s users hides how both sides grow.
            </p>
            <p className={prose}>
              For the numbers, use the{" "}
              <A href="/blogs/how-to-choose-business-software#tco">total cost of ownership worksheet</A> in our selection guide.
              The <A href={FRAMEWORK_PATH}>build vs buy framework</A> covers the crossover arithmetic, and the{" "}
              <A href="/cost/custom-software-development-cost">custom software development cost guide</A> explains what drives
              the cost of a build.
            </p>
          </Section>

          {/* When to build or buy */}
          <Section id="when-custom">
            <Header
              id="when-custom-heading"
              copy={{
                kicker: "Decision criteria",
                title: "When should you build custom software, and when should you buy?",
                lead: "Build when the process matters to customers or revenue, tested products fail on it, and you can fund and own the software after launch. All three should be true. Buy in every other case, including when requirements are still unclear, because using a product shows you what you really need.",
              }}
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <div className={`${s.cardBase} p-6`}>
                <h3 className="font-medium text-white/90">Build custom software when</h3>
                <List
                  items={[
                    "The process is part of why customers choose you, such as pricing, matching, scheduling or service rules.",
                    "You tested real products, and the gaps sit in critical work and cost measurable time or errors.",
                    "Fees grow with the business in a way you can model, and the model favours building.",
                    "A named person will own the software, with a yearly budget.",
                  ]}
                />
              </div>
              <div id="when-buy" className={`${s.cardBase} scroll-mt-24 p-6`}>
                <h3 className="font-medium text-white/90">Buy off-the-shelf software when</h3>
                <List
                  items={[
                    "Most companies do the work in much the same way.",
                    "A product meets the critical requirements through settings, and the remaining gaps are minor.",
                    "You need it within weeks, or nobody can maintain software after launch.",
                    "The process still changes often, so building now would fix the wrong rules in code.",
                  ]}
                />
              </div>
            </div>
            <h3 className={h3}>Signs that you have outgrown an off-the-shelf product</h3>
            <List
              items={[
                "Staff export data to finish the job somewhere else, every day.",
                "New hires learn the workarounds before they learn the product.",
                "You pay for full licences so that people can look at one screen.",
                "The feature you need has been on the vendor's roadmap for years.",
              ]}
            />
            <p className={prose}>
              One sign is a reason to review the setup, not to build. Another product may fit better, and a{" "}
              <A href="/resources/digital-transformation/legacy-system-assessment">legacy system assessment</A> helps you
              decide whether to keep, replace or modernize what you have.
            </p>
            <h3 className={h3}>Can you change your mind later?</h3>
            <p className={prose}>
              Yes, if you plan for it. Going from bought to custom is the easier direction: the product has taught you the
              requirements, and you need only a clean export of the data. Going from custom to a product means giving up some
              rules, so write down which ones still matter. In both directions the hard part is moving data and habits, not
              code.
            </p>
          </Section>

          {/* Examples */}
          <Section id="examples">
            <Header
              id="examples-heading"
              copy={{
                kicker: "Worked example",
                title: "Build vs buy example: one problem solved three ways",
                lead: "An invented wholesaler agrees different prices with each customer. Its order product knows only one price list, so staff look prices up in a spreadsheet and correct orders by hand. The company could switch products, add a small tool or replace everything.",
              }}
            />
            <Table caption="Three ways to solve the same pricing problem, compared" minWidth="min-w-[860px]" head={["", "Switch to a better product", "Keep it and add a custom tool", "Build a full replacement"]}>
              {ROUTES.map((r) => (
                <tr key={r.q}>
                  <th scope="row" className={rowHead}>{r.q}</th>
                  <td className={td}>{r.replace}</td>
                  <td className={td}>{r.extend}</td>
                  <td className={td}>{r.build}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              The cheapest next step is the same for all three: take the ten most awkward contracts and try to price them in two
              or three products. If one product handles them, switch. If none does, the small tool comes next. A full
              replacement is justified only if the trial shows that stock and orders fail too.
            </p>
            <h3 className={h3}>Three more situations</h3>
            <List
              items={[
                <><strong className={strong}>Spreadsheets run the operation.</strong> Check products first. If the steps follow rules that no product supports, see{" "}<A href="/blogs/migrating-spreadsheets-to-custom-software">migrating from spreadsheets to custom software</A>.</>,
                <><strong className={strong}>ERP, CRM and finance disagree.</strong> The need is a connection, not a new system. Our guide to{" "}<A href="/blogs/enterprise-software-integration">enterprise software integration</A> covers the methods.</>,
                <><strong className={strong}>Seat fees grow for occasional users.</strong> Review licence types first. A small portal connected to the product may replace the light seats, but check the vendor&rsquo;s terms: some require licences for people who reach the data through another application.</>,
              ]}
            />
          </Section>

          {/* AI */}
          <Section id="ai">
            <Header
              id="ai-heading"
              copy={{
                kicker: "AI-assisted development",
                title: "Does AI make building software better than buying it?",
                lead: "AI coding tools make a first version faster to produce, so small internal tools are worth considering more often. They do not remove testing, security, data migration, support or years of changes. Standard systems such as accounting are still better bought. Judge who will own the software, not how quickly a demo appears.",
              }}
            />
            <p className={prose}>
              Google&rsquo;s 2025 DORA research, based on nearly 5,000 technology professionals, found that AI adoption goes with
              higher software delivery throughput but{" "}
              <X href="https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report">still has a negative relationship with delivery stability</X>
              . Its authors point to strong automated testing and version control as the safeguards. A team without them gets
              more change and more breakage.
            </p>
            <p className={prose}>
              Interest in replacing products is real. In{" "}
              <X href="https://retool.com/blog/ai-build-vs-buy-report-2026">Retool&rsquo;s survey of 817 builders</X>, 35% said
              they had replaced at least one SaaS tool with a custom build. Read that with care: Retool sells a platform for
              building internal tools, and its customers were among those asked. In the same survey, 60% had built something
              outside IT oversight in the past year.
            </p>
            <h3 className={h3}>Before you replace a product with an AI-built tool</h3>
            <List
              items={[
                "A named person can explain what the code does and will fix it when it breaks.",
                "A developer has reviewed sign-in, permissions and how data is stored.",
                "The code is in your company's repository, with automated tests for the rules that matter.",
                "The old product's quiet duties are covered: backups, audit history, exports and access for leavers.",
              ]}
            />
            <p className={prose}>
              If you cannot tick all four, treat the result as a prototype. That is still useful: a working prototype is one of
              the clearest ways to describe what you need, whether you then build it properly or buy.
            </p>
          </Section>

          {/* Security and ownership */}
          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Security and ownership",
                title: "Is custom software more secure, and who owns it?",
                lead: "Neither option is safer by default. With SaaS, the vendor secures most of the platform and you control access and settings. With custom software, you answer for the application too. Ownership is similar: you license a product, and you own custom code only if the contract says so.",
              }}
            />
            <List
              items={[
                <>
                  <strong className={strong}>With SaaS,</strong> your data, devices, accounts and access management stay your
                  responsibility in every cloud model, as{" "}
                  <X href="https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility">Microsoft&rsquo;s shared responsibility model</X>{" "}
                  sets out. Weak passwords, missing MFA or over-broad permissions remain your risk.
                </>,
                <>
                  <strong className={strong}>With custom software,</strong> ask for secure development practices such as{" "}
                  <X href="https://csrc.nist.gov/pubs/sp/800/218/final">NIST&rsquo;s Secure Software Development Framework</X>, tests
                  against the <X href="https://asvs.owasp.org/">OWASP Application Security Verification Standard</X>, and a plan
                  for patching after launch.
                </>,
                <>
                  <strong className={strong}>Both depend on third-party code.</strong>{" "}
                  <X href="https://top10.owasp.org/2025/A03_2025-Software_Supply_Chain_Failures/">Software supply chain failures</X>{" "}
                  are a category in the OWASP Top 10:2025, so ask either supplier how they track and update components.
                </>,
                <>
                  <strong className={strong}>Neither makes you compliant.</strong>{" "}A vendor&rsquo;s certificate covers the
                  vendor&rsquo;s controls, not your settings and processes. In custom software, the controls have to be
                  specified, built, tested and operated.
                </>,
              ]}
            />
            <h3 id="ownership" className={`${h3} scroll-mt-24`}>Ownership, lock-in and leaving</h3>
            <p className={prose}>
              Lock-in exists on both sides. With a product it sits in your data, settings and habits. With custom software it
              sits in the people who know the code. Check these points before you sign either contract:
            </p>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <div className={`${s.cardBase} p-6`}>
                <h3 className="font-medium text-white/90">Before buying, check</h3>
                <List
                  items={[
                    "Whether all data, including attachments and history, can be exported in a usable format",
                    "What happens to your data at the end of the contract",
                    "How much notice is given for price or plan changes",
                    "Whether API access is included in your plan tier",
                  ]}
                />
              </div>
              <div className={`${s.cardBase} p-6`}>
                <h3 className="font-medium text-white/90">Before building, check</h3>
                <List
                  items={[
                    "That the contract assigns the code and IP to you",
                    "That you hold the repository, cloud accounts and domains",
                    "That documentation and tests are part of the delivery",
                    "That another team could take over the software",
                  ]}
                />
              </div>
            </div>
            <p className={prose}>
              In the US, code written by an outside contractor is generally not a work made for hire (see the{" "}
              <X href="https://www.copyright.gov/circs/circ30.pdf">US Copyright Office&rsquo;s circular on works made for hire</X>
              ), so the copyright stays with the contractor unless a signed written{" "}
              <X href="https://www.law.cornell.edu/uscode/text/17/204">assignment</X> transfers it. Other countries have
              their own rules. If you need to change partners later, read our guide to{" "}
              <A href="/resources/hiring-developers/switching-development-vendors">switching development vendors</A>.
            </p>
          </Section>

          {/* Checklist */}
          <Section id="checklist">
            <Header
              id="checklist-heading"
              copy={{
                kicker: "Checklist",
                title: "Build or buy checklist: 8 questions to ask",
                lead: "Answer each question for one process, with evidence from a trial or from the people who do the work. If most answers point to buying, stop there. If critical ones point to building, check the cost and the owner before you commit.",
              }}
            />
            <Table caption="Build-or-buy checklist: questions and which answers point toward buying or building" minWidth="min-w-[720px]" head={["Question", "Points toward buying", "Points toward building"]}>
              {CHECKLIST.map((r) => (
                <tr key={r.q}>
                  <th scope="row" className={rowHead}>{r.q}</th>
                  <td className={td}>{r.buy}</td>
                  <td className={td}>{r.build}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              This is not a points system. One &ldquo;build&rdquo; answer on a revenue-critical workflow can outweigh several
              &ldquo;buy&rdquo; answers elsewhere. If the result points to a product, our guide on{" "}
              <A href="/blogs/how-to-choose-business-software">how to choose the right software for your business</A> takes you
              from requirements to a shortlist, vendor questions and a final decision.
            </p>
          </Section>

          {/* Before and process */}
          <Section id="before">
            <Header
              id="before-heading"
              copy={{
                kicker: "Preparation",
                title: "What should you settle before a custom software project?",
                lead: "Settle the outcome, the owner, the data, the rules that cannot be broken and the budget for the years after launch. These decisions shape cost and risk more than the choice of technology. You do not need a full specification, but you do need agreed answers to six points.",
              }}
            />
            <Points items={BEFORE} />
            <h3 id="process" className={`${h3} scroll-mt-24`}>How the work usually runs</h3>
            <p className={prose}>
              Most well-run projects move through discovery, design and prototypes, architecture, development in short
              iterations with regular demos, testing, a staged launch with data migration, and support. Start with the smallest
              release that solves the measured problem; <A href="/software-development/mvp-development">MVP development</A>{" "}
              explains how to scope one. When the design carries real risk, an independent{" "}
              <A href="/software-development/software-architecture-consulting">software architecture review</A> can test it
              before money is committed.
            </p>
            <div className="mt-10 rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-cyan-400/[0.07] to-transparent p-6 md:p-8">
              <p className="text-lg font-medium leading-snug text-white">Need software that fits the way your business operates?</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65">
                Explore our <A href={SERVICE_PATH}>custom software development services</A> to see how a solution can be
                planned around your workflows, integrations and long-term requirements.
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
                kicker: "Next steps",
                title: "Still weighing custom against off-the-shelf?",
                lead: "Bring the process you are deciding on. Part of the conversation is whether an existing product would serve you better.",
              }}
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={SERVICE_PATH} className={s.ctaPrimary}>
                Explore custom software development
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </Link>
              <Link href="/contact" className={s.ctaSecondary}>
                Talk to us about your requirements
              </Link>
            </div>
            <p className="mt-4 text-sm text-white/55">We aim to reply within {REPLY_TIME_HOURS} hours.</p>
            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              <LinkList title="Further reading" items={RELATED_READING} />
              <LinkList title="Related services" items={RELATED_SERVICES} />
            </div>
          </Section>
        </article>
      </div>
    </main>
  );
}

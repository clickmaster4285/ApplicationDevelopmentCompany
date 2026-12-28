// Blog article: Custom Software vs. Off-the-Shelf Software
// (/blog/custom-software-vs-off-the-shelf-software).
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

export const ARTICLE_PATH = "/blog/custom-software-vs-off-the-shelf-software";
const SERVICE_PATH = "/software-development/custom-software-development";
const FRAMEWORK_PATH = "/frameworks/build-vs-buy";

const TITLE = "Custom Software vs Off-the-Shelf Software: How to Choose | ClickMasters";
const DESCRIPTION =
  "Custom software vs off-the-shelf software compared on cost, fit, integration, security and ownership, with examples and a checklist to help you choose.";
const H1 = "Custom Software vs. Off-the-Shelf Software: How to Choose the Right Solution for Your Business";
export const PUBLISHED = "2026-12-23";
const MODIFIED = "2026-12-23";
const READ_TIME = "17 min read";

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
  { name: "Custom Software vs Off-the-Shelf Software", path: ARTICLE_PATH },
];

const TOC: TocItem[] = [
  { id: "answer", label: "The short answer" },
  { id: "custom", label: "What custom software is" },
  { id: "off-the-shelf", label: "What off-the-shelf software is" },
  { id: "hybrid", label: "The third option" },
  { id: "differences", label: "Key differences" },
  { id: "custom-pros", label: "Advantages of custom software" },
  { id: "custom-cons", label: "Disadvantages of custom software" },
  { id: "ots-pros", label: "Advantages of off-the-shelf" },
  { id: "ots-limits", label: "Limitations of off-the-shelf" },
  { id: "cost", label: "Cost considerations" },
  { id: "security", label: "Security and compliance" },
  { id: "ownership", label: "Ownership and lock-in" },
  { id: "examples", label: "Five examples" },
  { id: "when-custom", label: "When to choose custom" },
  { id: "when-buy", label: "When to buy instead" },
  { id: "checklist", label: "Build-or-buy checklist" },
  { id: "before", label: "Before a custom project" },
  { id: "process", label: "How development works" },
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
  { factor: "Initial investment", ots: "Low: a subscription, licence or setup fee", custom: "Higher: you fund discovery, design, development and testing" },
  { factor: "Long-term costs", ots: "Recurring fees that often scale with users, usage or plan tier, plus add-ons and integrations", custom: "Hosting, maintenance, security updates and enhancements; no per-user licence for your own code" },
  { factor: "Time to start", ots: "Days or weeks for standard use; longer for configured enterprise rollouts", custom: "Usually months for a first release, after a discovery phase" },
  { factor: "Workflow fit", ots: "You adapt your process to the product; strong for standard processes", custom: "The software follows your process; strong for processes that differ from the norm" },
  { factor: "Customization", ots: "Limited to what the vendor exposes", custom: "Limited by budget and design, not by a vendor" },
  { factor: "Implementation", ots: "Configuration, data import and training", custom: "Requirements, build, data migration and training" },
  { factor: "Scalability", ots: "The vendor runs the infrastructure; limits come from plan tiers and the product's design", custom: "Designed for your expected load; you pay for the capacity and the engineering" },
  { factor: "Integrations", ots: "Whatever the vendor's APIs, connectors and marketplace support", custom: "Built for the systems you run, though still dependent on their APIs" },
  { factor: "Security responsibilities", ots: "The vendor secures the platform; you own accounts, access, data and configuration", custom: "You and your development team also own the application's security" },
  { factor: "Maintenance", ots: "The vendor ships updates on its schedule", custom: "You plan and fund updates; nothing changes unless you decide" },
  { factor: "Ownership", ots: "You licence the product; your data is yours, but export depends on the contract and product", custom: "Code and IP can be yours if the contract assigns them" },
  { factor: "Vendor dependency", ots: "Pricing, roadmap and product lifetime are the vendor's decisions", custom: "Dependency on the team that built it, reduced by documentation and access to the code" },
];

const CUSTOM_PROS: [string, string][] = [
  ["Fits how you work", "Screens, rules and approvals follow your process, so people stop maintaining workarounds next to the system."],
  ["One connected flow instead of several tools", "Data can move between your systems without re-keying, because the integrations are part of the design."],
  ["You set the roadmap", "Features are built in the order your business needs them, not when a vendor schedules them."],
  ["No per-user licence for your own software", "Adding users does not add licence fees for the code you own. Hosting and third-party services still cost money."],
  ["Ownership and portability", "With an IP assignment and access to the repository and cloud accounts, you can move the software to another team."],
  ["Capabilities competitors cannot buy", "If the software encodes how you price, schedule or serve customers, rivals cannot subscribe to the same thing."],
];

const CUSTOM_CONS: [string, string][] = [
  ["Higher upfront cost", "You pay for discovery, design, development, testing and deployment before the software is in use."],
  ["Time before it is useful", "A first release normally takes months. A phased or MVP approach shortens the wait for the first usable part."],
  ["Requirements risk", "Software built on unclear requirements is built twice. Discovery and early prototypes exist to reduce this risk."],
  ["You own the maintenance", "Bug fixes, security patches, dependency upgrades and compatibility work continue for as long as the software is used."],
  ["Dependence on the people who built it", "Without documentation, tests and repository access, changing teams later is slow and expensive."],
  ["Security is your responsibility", "No vendor is patching the application for you, so secure development and ongoing updates need an owner."],
];

const OTS_PROS: [string, string][] = [
  ["Available now", "Standard functionality can be in use within days or weeks."],
  ["Proven features", "Mature products reflect years of feedback from many customers in the same function."],
  ["Predictable starting cost", "Subscriptions make the first year easy to budget, especially for small teams."],
  ["Vendor-run hosting, updates and support", "Depending on the plan, the vendor operates the infrastructure and ships fixes and new features."],
  ["An ecosystem around the product", "Documentation, integrations, implementation partners and staff who already know the tool."],
  ["Lower risk for standard processes", "For accounting, payroll, email or ticketing, a proven product is usually the safer choice."],
];

const OTS_LIMITS: [string, string][] = [
  ["Workflow compromises", "When the product cannot express a rule, the work moves into spreadsheets, email and manual checks."],
  ["Costs that grow with you", "Per-user, per-usage and tier-based pricing rises as the team and volume grow, and some features sit behind higher plans."],
  ["Restricted customization", "You can change what the vendor allows. Deeper changes can be unsupported or break when the product updates."],
  ["Integration constraints", "Available APIs, rate limits, missing data fields or connectors only on higher tiers can block the integration you need."],
  ["Vendor dependency", "Price changes, roadmap decisions, acquisitions or a product's end of life are outside your control."],
  ["Paying for unused features", "Packaged products are built for a broad market, so you may pay for and train people around features you never use."],
];

const COSTS: { item: string; ots: string; custom: string }[] = [
  { item: "Initial costs", ots: "Setup, onboarding and, for larger products, an implementation partner", custom: "Discovery, design, development, testing and deployment" },
  { item: "Subscriptions and per-user fees", ots: "Per user, per usage or per tier, growing with headcount (including occasional users); renewal terms set by contract", custom: "None for your own code; third-party services such as payments, email or maps may charge" },
  { item: "Integration", ots: "Connectors, middleware subscriptions or custom integration work", custom: "Part of the build, plus changes when connected systems change" },
  { item: "Data migration", ots: "Import and clean-up from current systems", custom: "The same, often with more mapping because the data model is new" },
  { item: "Training and change", ots: "Training on the product, and changing processes to match it", custom: "Training on a system designed around the existing process" },
  { item: "Hosting and operations", ots: "Included in the subscription", custom: "Cloud hosting, monitoring and backups that you pay for" },
  { item: "Maintenance and upgrades", ots: "Included, though your configuration and integrations still need upkeep after vendor releases", custom: "An ongoing budget for fixes, security and dependency updates and improvements" },
  { item: "Leaving", ots: "Data export, migration and overlapping subscriptions during a switch", custom: "Handover effort if you change development partner" },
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
  ["Requirements and success measures", "What the software must do, for whom, and how you will know it worked: hours saved, errors removed or orders processed."],
  ["Stakeholders and users", "Who approves the scope, who uses the software every day and who will own it after launch."],
  ["Existing systems and data", "Which systems hold the data today, how clean that data is and who owns each source."],
  ["Integrations", "What each connected system's APIs allow, including limits and the plan tier needed for access."],
  ["Architecture", "How the system is divided, where data lives and how it will grow, decided deliberately and written down."],
  ["Security and compliance", "Access control, audit trails and data protection requirements that apply to your industry, data and jurisdiction."],
  ["Budget for building and running", "The build is the first cost; hosting, maintenance and improvements continue every year."],
  ["Maintenance and ownership", "Who fixes, patches and improves the software, and how knowledge is documented."],
  ["Future needs", "Growth, new markets or products that affect today's design, without building for every possibility now."],
];

const FAQS = [
  {
    question: "Is custom software better than off-the-shelf software?",
    answer:
      "Neither is better in general. Off-the-shelf software is usually the better choice for standard processes such as accounting, payroll, email and collaboration. Custom software is worth evaluating when a process sets your business apart, when products leave critical gaps or when connecting several systems is the main requirement.",
  },
  {
    question: "Is custom software more expensive than off-the-shelf software?",
    answer:
      "Upfront, almost always. Over several years it depends on how per-user or usage fees grow, how much manual work the product leaves behind and what maintaining custom software costs. Compare total cost of ownership over the period you expect to use the software; the [build vs buy framework](/frameworks/build-vs-buy) shows how to model where the two cost lines cross.",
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
      "The contract decides. In the US, software written by an outside contractor is generally not a work made for hire (see the [US Copyright Office's circular on works made for hire](https://www.copyright.gov/circs/circ30.pdf)), so the contractor owns the copyright unless a signed written assignment transfers it ([17 U.S.C. § 204](https://www.law.cornell.edu/uscode/text/17/204)). Check that the contract assigns the code and IP to you and that you hold the repository, cloud accounts and documentation. At ClickMasters, code and IP are assigned to the client on payment.",
  },
  {
    question: "Is custom software suitable for small businesses?",
    answer:
      "Sometimes. Most small-business functions are better served by existing products. Custom software can make sense when one specific process drives revenue or consumes many hours a week, and it usually works best as a small, focused application that integrates with the products already in use.",
  },
  {
    question: "When should a company replace its existing software?",
    answer:
      "Common signals are growing workarounds, a product or version that no longer receives security updates, costs rising faster than the value delivered and integrations that keep failing. Replacement does not always mean custom software; another product may fit better. A [legacy system assessment](/resources/digital-transformation/legacy-system-assessment) helps decide whether to keep, replace or modernize.",
  },
  {
    question: "Can a business start with an MVP instead of a complete system?",
    answer:
      "Yes, and it often reduces risk. A minimum viable product covers the one workflow that matters most, gets it in front of real users and shows what to build next before the full budget is committed. See [MVP development](/software-development/mvp-development) for how a first release is scoped.",
  },
];

const RELATED_READING: LinkItem[] = [
  { label: "Build vs buy: the cost crossover framework", href: FRAMEWORK_PATH },
  { label: "Custom software development cost guide", href: "/cost/custom-software-development-cost" },
  { label: "Low-code vs custom development", href: "/compare/low-code-vs-custom-development" },
  { label: "Salesforce vs a custom CRM", href: "/compare/salesforce-vs-custom-crm" },
  { label: "Integration middleware (iPaaS) vs custom integration", href: "/resources/digital-transformation/integration-middleware-ipaas-vs-custom" },
  { label: "Migrating from spreadsheets to custom software", href: "/blog/migrating-spreadsheets-to-custom-software" },
  { label: "Enterprise software integration guide", href: "/blog/enterprise-software-integration" },
  { label: "Legacy system assessment", href: "/resources/digital-transformation/legacy-system-assessment" },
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

function Example({ n, title, situation, options }: { n: number; title: string; situation: ReactNode; options: ReactNode }) {
  return (
    <article className={`${s.cardBase} p-6 md:p-7`}>
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300/80">Example {n} · illustrative</p>
      <h3 className="mt-3 text-lg font-medium tracking-tight text-white">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-white/60">{situation}</p>
      <p className="mt-3 text-sm leading-relaxed text-white/70">
        <span className="font-medium text-white/85">What usually makes sense: </span>
        {options}
      </p>
    </article>
  );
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
            Every business eventually asks whether to buy a product that already exists or build software around how it
            works. This guide compares custom software vs off-the-shelf software on cost, workflow fit, integration,
            security, ownership and risk. It also covers the middle route of configuring and extending a product, and ends
            with a checklist you can use on your own decision.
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
      <div className={`${wrap} xl:grid xl:grid-cols-[minmax(0,1fr)_15rem] xl:gap-12`}>
        <aside aria-label="Table of contents" className="hidden pt-20 xl:order-2 xl:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 [scrollbar-width:thin]">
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
                kicker: "Summary",
                title: "The short answer",
                lead: "Buy off-the-shelf software when your process is standard and an existing product covers it at a cost that still works as you grow. Choose custom software when the process is what sets you apart, when every product leaves critical gaps, or when connecting your systems matters more than any single tool. Many businesses end up with both.",
              }}
            />
            <p className={prose}>
              If you already know the process you are deciding on, the{" "}
              <a href="#checklist" className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 hover:text-white">
                build-or-buy checklist
              </a>{" "}
              is the fastest route to an answer. The sections before it explain each factor.
            </p>
          </Section>

          {/* Custom */}
          <Section id="custom">
            <Header id="custom-heading" copy={{ kicker: "Definition", title: "What is custom software?" }} />
            <p className={prose}>
              Custom software, also called bespoke software, is designed and built for one organization&rsquo;s
              processes, users and systems. It can be an internal operations platform that replaces a chain of
              spreadsheets, a customer or partner portal, a quoting engine with company-specific pricing rules, or an
              integration layer that keeps ERP, CRM, inventory and finance data in step.
            </p>
            <p className={prose}>
              Custom does not mean writing everything from scratch. Modern custom business software is assembled from
              open-source frameworks, cloud services and third-party APIs for payments, email or identity. What is custom
              is the business logic, the data model and the way the parts fit your operation. It can be built by an
              in-house team or a development partner and is usually hosted in cloud accounts you control.
            </p>
          </Section>

          {/* Off-the-shelf */}
          <Section id="off-the-shelf">
            <Header id="off-the-shelf-heading" copy={{ kicker: "Definition", title: "What is off-the-shelf software?" }} />
            <p className={prose}>
              Off-the-shelf software, also called packaged, ready-made or commercial off-the-shelf (COTS) software, is
              built once and sold to many customers. Accounting, payroll, email and collaboration suites, CRM, help desk
              and ecommerce platforms are common examples. Much of it is now sold as software as a service (SaaS). In{" "}
              <a href="https://csrc.nist.gov/pubs/sp/800/145/final" className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 hover:text-white" target="_blank" rel="noopener noreferrer">
                NIST&rsquo;s definition of cloud computing
              </a>
              , a SaaS customer uses the provider&rsquo;s application but does not manage the underlying infrastructure
              or the application&rsquo;s capabilities, apart from limited user-specific configuration settings.
            </p>
            <p className={prose}>
              The difference between <strong className="font-medium text-white/85">configuration</strong> and{" "}
              <strong className="font-medium text-white/85">customization</strong> matters. Configuration uses settings
              the vendor supports, such as fields, workflows, permissions and reports, and generally survives product
              updates. Customization adds code or scripts on top of the product, and may need retesting or rework each
              time the vendor releases a new version.
            </p>
          </Section>

          {/* Hybrid */}
          <Section id="hybrid">
            <Header
              id="hybrid-heading"
              copy={{
                kicker: "The middle route",
                title: "The middle route: configure and extend off-the-shelf software",
                lead: "The choice is rarely binary. Think of it as four steps, each giving more fit and control in exchange for more cost and more to maintain.",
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
            <p className={prose}>
              A sensible default is to start on the left and move right only where a step fails a real requirement. Step
              three solves many &ldquo;the software doesn&rsquo;t work for us&rdquo; complaints, because the problem is
              often data moving between systems rather than the product itself. The options there range from the
              vendor&rsquo;s own connectors to an{" "}
              <A href="/resources/digital-transformation/integration-middleware-ipaas-vs-custom">integration platform or a custom integration layer</A>{" "}
              built through <A href="/web-development/api-development">API development</A>. A related variant is adopting a
              self-hosted open-source product: no licence fees, but you take on hosting, upgrades and security, much as
              with custom software.
            </p>
          </Section>

          {/* Differences */}
          <Section id="differences">
            <Header
              id="differences-heading"
              copy={{
                kicker: "Comparison",
                title: "Custom software vs. off-the-shelf software: key differences",
                lead: "The factors that decide total cost and risk over several years, not just the first invoice.",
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
            <p className="mt-3 text-xs text-white/50 md:hidden">Scroll the table sideways to see both columns.</p>
          </Section>

          {/* Custom pros */}
          <Section id="custom-pros">
            <Header
              id="custom-pros-heading"
              copy={{
                kicker: "Custom software",
                title: "Advantages of custom software",
                lead: "The benefits are real, but each depends on the software being well specified, well built and maintained.",
              }}
            />
            <Points items={CUSTOM_PROS} />
          </Section>

          {/* Custom cons */}
          <Section id="custom-cons">
            <Header
              id="custom-cons-heading"
              copy={{
                kicker: "Custom software",
                title: "Disadvantages of custom software",
                lead: "These are the reasons custom projects disappoint. Most can be managed, but none disappears on its own.",
              }}
            />
            <Points items={CUSTOM_CONS} />
            <p className={prose}>
              Ongoing upkeep is a service in its own right; see{" "}
              <A href="/software-development/software-maintenance-support">software maintenance and support</A> for what
              it involves after launch.
            </p>
          </Section>

          {/* OTS pros */}
          <Section id="ots-pros">
            <Header id="ots-pros-heading" copy={{ kicker: "Off-the-shelf software", title: "Advantages of off-the-shelf software" }} />
            <Points items={OTS_PROS} />
          </Section>

          {/* OTS limits */}
          <Section id="ots-limits">
            <Header
              id="ots-limits-heading"
              copy={{
                kicker: "Off-the-shelf software",
                title: "Limitations of off-the-shelf software",
                lead: "None of these is a reason to avoid products in general. They become a problem when they land on a workflow that matters.",
              }}
            />
            <Points items={OTS_LIMITS} />
          </Section>

          {/* Cost */}
          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Total cost of ownership",
                title: "Custom software vs. off-the-shelf software: cost considerations",
                lead: "Custom software is not always cheaper, and a subscription is not always the low-cost option. Compare the total cost of ownership over the years you expect to use the software, on both sides.",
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
            <h3 className="mt-12 text-lg font-medium tracking-tight">How to compare the two fairly</h3>
            <ol className="mt-5 max-w-3xl list-decimal space-y-3 pl-5 text-base leading-relaxed text-white/65 marker:text-cyan-300/80">
              <li>Estimate users and usage for each year, including people who only need occasional access.</li>
              <li>Price the plan tier that includes every feature and API you need, not the entry tier.</li>
              <li>Add integration work and the staff time spent on workarounds that would remain.</li>
              <li>For custom software, add hosting and an annual maintenance budget, not only the build.</li>
              <li>Compare cumulative cost and risk year by year, and note when the lines cross, if they do.</li>
            </ol>
            <p className={prose}>
              Per-user pricing deserves particular attention. A fee that looks small for ten people becomes a major line
              item at a few hundred, especially when most of them use one or two screens. The{" "}
              <A href={FRAMEWORK_PATH}>build vs buy framework</A> walks through the crossover arithmetic, and the{" "}
              <A href="/cost/custom-software-development-cost">custom software development cost guide</A> explains what
              drives the cost of a build.
            </p>
          </Section>

          {/* Security */}
          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Security and compliance",
                title: "Security and access control: who is responsible for what",
                lead: "Neither option is automatically more secure. What changes is who is responsible for which controls.",
              }}
            />
            <List
              items={[
                <>
                  <strong className="font-medium text-white/85">With SaaS,</strong> the vendor secures the infrastructure
                  and most of the application stack, while configuration and settings are yours. Your data, devices,
                  accounts and access management stay with you in every cloud model, as{" "}
                  <a href="https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility" className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 hover:text-white" target="_blank" rel="noopener noreferrer">
                    Microsoft&rsquo;s shared responsibility model
                  </a>{" "}
                  sets out. Weak passwords, missing MFA or over-broad permissions remain your risk.
                </>,
                <>
                  <strong className="font-medium text-white/85">With custom software,</strong> you also own the
                  application&rsquo;s security: secure development practices such as those in{" "}
                  <a href="https://csrc.nist.gov/pubs/sp/800/218/final" className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 hover:text-white" target="_blank" rel="noopener noreferrer">
                    NIST&rsquo;s Secure Software Development Framework (SP 800-218)
                  </a>
                  , testable requirements such as the{" "}
                  <a href="https://asvs.owasp.org/" className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 hover:text-white" target="_blank" rel="noopener noreferrer">
                    OWASP Application Security Verification Standard
                  </a>
                  , and patching after launch.
                </>,
                <>
                  <strong className="font-medium text-white/85">Both depend on third-party code.</strong> Custom
                  software uses open-source libraries and products depend on their own suppliers.{" "}
                  <a href="https://top10.owasp.org/2025/A03_2025-Software_Supply_Chain_Failures" className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 hover:text-white" target="_blank" rel="noopener noreferrer">
                    Software supply chain failures
                  </a>{" "}
                  are a category in the OWASP Top 10:2025, and{" "}
                  <a href="https://csrc.nist.gov/pubs/sp/800/161/r1/upd1/final" className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 hover:text-white" target="_blank" rel="noopener noreferrer">
                    NIST SP 800-161
                  </a>{" "}
                  covers managing that risk when you acquire software.
                </>,
                <>
                  <strong className="font-medium text-white/85">When buying,</strong> ask for security documentation,
                  independent audit reports where they exist, SSO and MFA support, audit logs, data location options and
                  breach notification terms.
                </>,
              ]}
            />
            <div role="note" aria-label="A note on compliance" className="mt-8 max-w-3xl rounded-2xl border border-cyan-400/20 bg-cyan-300/[0.04] p-5 text-sm leading-relaxed text-white/70">
              <p className="font-medium text-white/90">A note on compliance</p>
              <p className="mt-2">
                Compliance depends on your industry, the data you handle, your jurisdiction and how the software is
                configured and operated. Buying a product with certifications does not make your organization compliant,
                because those reports cover the vendor&rsquo;s controls, not your configuration and processes. Building
                custom software does not make you compliant either; the controls have to be specified, built, tested and
                operated.
              </p>
            </div>
          </Section>

          {/* Ownership */}
          <Section id="ownership">
            <Header
              id="ownership-heading"
              copy={{
                kicker: "Control",
                title: "Ownership, data and vendor dependency",
                lead: "Lock-in exists on both sides. The question is which kind you can manage.",
              }}
            />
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
              Owning custom software is a contract matter, not an assumption. In the US, code written by an outside
              contractor is generally not a work made for hire (see the{" "}
              <a href="https://www.copyright.gov/circs/circ30.pdf" className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 hover:text-white" target="_blank" rel="noopener noreferrer">
                US Copyright Office&rsquo;s circular on works made for hire
              </a>
              ), so the copyright stays with the contractor unless a signed written{" "}
              <a href="https://www.law.cornell.edu/uscode/text/17/204" className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 hover:text-white" target="_blank" rel="noopener noreferrer">
                assignment
              </a>{" "}
              transfers it. If you ever need to change partners, a guide to{" "}
              <A href="/resources/hiring-developers/switching-development-vendors">switching development vendors</A> covers
              the handover.
            </p>
          </Section>

          {/* Examples */}
          <Section id="examples">
            <Header
              id="examples-heading"
              copy={{
                kicker: "Scenarios",
                title: "Five examples of the decision in practice",
                lead: "These are illustrative scenarios, not ClickMasters client projects. They show how the same questions lead to different answers.",
              }}
            />
            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              <Example
                n={1}
                title="Operations run on disconnected spreadsheets"
                situation="Orders, scheduling and invoicing live in separate spreadsheets that staff copy between every day. Errors surface at month end."
                options={
                  <>
                    First check whether a product for that operation fits. If the process is standard, buy it. If it carries
                    company-specific rules across several steps, a focused custom app can replace the spreadsheet chain; see{" "}
                    <A href="/blog/migrating-spreadsheets-to-custom-software">migrating from spreadsheets to custom software</A>.
                  </>
                }
              />
              <Example
                n={2}
                title="Per-user licensing grows with the team"
                situation="A growing company pays seat fees for a platform where most users only submit or view one type of record."
                options="Review licence types and who really needs a full seat first. If costs still outpace value, a small custom portal for occasional users, connected through the product's API, can sit alongside the product while power users keep it. Check the vendor's terms on indirect access first: some require licences for users who reach the data through another application."
              />
              <Example
                n={3}
                title="ERP, CRM, inventory and finance are out of step"
                situation="Each system works on its own, but stock levels, orders and invoices disagree and staff reconcile them by hand."
                options={
                  <>
                    The need is integration, not new systems. Options range from native connectors to an integration platform
                    to a custom integration layer; replacing every system is rarely necessary. Larger estates are covered by{" "}
                    <A href="/software-development/enterprise-software-development">enterprise software development</A>.
                  </>
                }
              />
              <Example
                n={4}
                title="Approval rules the product cannot express"
                situation="Approvals depend on amount, region and customer type, with exceptions. The product's workflow engine cannot model them, so approvals happen in email."
                options={
                  <>
                    Confirm with the vendor that configuration truly cannot do it. If it cannot, a custom{" "}
                    <A href="/solutions/workflow-automation">workflow application</A> that reads and writes to the system of
                    record keeps the product in place and moves the approvals out of email.
                  </>
                }
              />
              <Example
                n={5}
                title="A business that needs standard accounting and collaboration"
                situation="A small firm needs bookkeeping, payroll, email, shared documents and video calls."
                options="Buy. These are mature product categories, and custom software would cost more and add maintenance without any advantage."
              />
            </div>
          </Section>

          {/* When custom */}
          <Section id="when-custom">
            <Header
              id="when-custom-heading"
              copy={{
                kicker: "Decision criteria",
                title: "When should a business choose custom software?",
                lead: "Custom development is justified when several of these are true, and especially when the first one is.",
              }}
            />
            <List
              items={[
                "The process is a source of competitive advantage or revenue, such as pricing, matching, scheduling or service logic.",
                "You have tested products and the gaps sit in critical workflows, causing workarounds that cost measurable time or errors.",
                "Licence or usage costs grow with the business in a way you can model, and the model favours building.",
                "Someone will own the software after launch, with a budget for maintaining it.",
              ]}
            />
            <div className="mt-10 rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-cyan-400/[0.07] to-transparent p-6 md:p-8">
              <p className="text-lg font-medium leading-snug text-white">Need software that fits the way your business operates?</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65">
                Explore our <A href={SERVICE_PATH}>custom software development services</A> to see how a solution can be
                planned around your workflows, integrations and long-term requirements.
              </p>
            </div>
          </Section>

          {/* When buy */}
          <Section id="when-buy">
            <Header
              id="when-buy-heading"
              copy={{
                kicker: "Decision criteria",
                title: "When is off-the-shelf software the better choice?",
                lead: "For many business functions, buying is the right answer.",
              }}
            />
            <List
              items={[
                "The process is standard: accounting, payroll, email, document sharing or ticketing.",
                "A product meets the critical requirements through configuration, and the remaining gaps are minor.",
                "You need the capability working within weeks, or there is no one to maintain software after launch.",
                "Requirements are still unclear, so using a product first will show what you actually need.",
              ]}
            />
            <p className={prose}>
              Low-code platforms sit between the two options; see{" "}
              <A href="/compare/low-code-vs-custom-development">low-code vs custom development</A> for where they fit.
            </p>
          </Section>

          {/* Checklist */}
          <Section id="checklist">
            <Header
              id="checklist-heading"
              copy={{
                kicker: "Checklist",
                title: "How to decide: a practical build-or-buy checklist",
                lead: "Answer each question for the specific process you are deciding on, not for the business as a whole.",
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
            <p className={prose}>
              This is not a points system. One &ldquo;build&rdquo; answer on a revenue-critical workflow can outweigh
              several &ldquo;buy&rdquo; answers elsewhere, and the usual outcome is a mix: products for standard work and
              custom software for the parts that differ.
            </p>
          </Section>

          {/* Before */}
          <Section id="before">
            <Header
              id="before-heading"
              copy={{
                kicker: "Preparation",
                title: "What to evaluate before starting a custom software project",
                lead: "The decisions made before development starts have the largest effect on cost and outcome.",
              }}
            />
            <Points items={BEFORE} />
            <p className={prose}>
              When the design questions are significant, an independent{" "}
              <A href="/software-development/software-architecture-consulting">software architecture review</A> can test
              them before money is committed. When the software replaces an ageing system, see{" "}
              <A href="/services/legacy-software-modernization">legacy software modernization</A>.
            </p>
          </Section>

          {/* Process */}
          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "Delivery",
                title: "How custom software development works",
                lead: "Most well-run projects move through discovery and requirements, design and prototyping, architecture, development in short iterations with regular demos, testing, a staged launch with data migration, and ongoing support. Work is delivered in increments rather than one big release, so priorities can change as you learn.",
              }}
            />
            <p className={prose}>
              Starting with a focused first release through <A href="/software-development/mvp-development">MVP development</A>{" "}
              reduces risk when the requirements are uncertain.
            </p>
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

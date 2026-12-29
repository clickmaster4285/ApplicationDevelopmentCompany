// Blog article: MVP to SaaS (/blogs/mvp-to-saas).
//
// A dedicated component rather than the generic markdown blog template, for
// the same reasons as CustomVsOffTheShelfArticle: the generic renderer drops
// paragraphs after lists, demotes headings and has no tables or table of
// contents. The post is still registered in content/blogs.ts for the blog
// index, the blog sitemap and "More articles" lists.
//
// Keyword ownership: this post targets the informational query "MVP to SaaS"
// (turning a working MVP into a SaaS product). These stay with other pages and
// must not become headings here:
//   "MVP development company / process"      /software-development/mvp-development
//   "SaaS development company", "SaaS MVP development"
//                                           /software-development/saas-development
//   "multi-tenant SaaS architecture"        /resources/architecture/multi-tenant-saas-architecture
// Research and audit: docs/SEO-BLOG-MVP-TO-SAAS-2026-12.md
//
// Claims policy: no client names, results, statistics, prices or timelines.
// Examples are labelled illustrative. Technical claims link to primary sources.
// The migration SQL was run against PostgreSQL 19 before publishing.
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

export const ARTICLE_PATH = "/blogs/mvp-to-saas";
const CUSTOM_PATH = "/software-development/custom-software-development";
const MVP_PATH = "/software-development/mvp-development";
const SAAS_PATH = "/software-development/saas-development";

const TITLE = "MVP to SaaS: How to Turn an MVP Into a Subscription Product";
const DESCRIPTION =
  "Going from MVP to SaaS in six steps: organizations, isolation, roles, billing, operations and onboarding. With tested SQL for moving live customer data.";
const H1 = "MVP to SaaS: How to Turn a Working MVP Into a Subscription Product";
export const PUBLISHED = "2026-12-29";
const MODIFIED = "2026-12-29";
const READ_TIME = "21 min read";

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blogs" },
  { name: "MVP to SaaS", path: ARTICLE_PATH },
];

const TOC: TocItem[] = [
  { id: "difference", label: "MVP, custom software, SaaS" },
  { id: "starting-point", label: "Where to start" },
  { id: "first-release", label: "What to build first" },
  { id: "foundations", label: "Shortcuts and real risks" },
  { id: "ready", label: "What comes after an MVP" },
  { id: "rebuild", label: "Is your code ready?" },
  { id: "steps", label: "MVP to SaaS, step by step" },
  { id: "migration", label: "Migrating live data" },
  { id: "effort", label: "How much work it is" },
  { id: "scaling", label: "What to add as you grow" },
  { id: "roadmap", label: "Roadmap" },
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

const TERMS: { term: string; question: string; means: string; without: string }[] = [
  {
    term: "Custom software",
    question: "Who is it shaped around?",
    means: "Your workflows, users and rules, rather than a vendor's average customer",
    without: "An internal scheduling system that is never sold to anyone",
  },
  {
    term: "MVP",
    question: "How much do we build before we learn?",
    means: "The smallest release that tests the assumption the business depends on",
    without: "A first version of an internal tool, tried by one team",
  },
  {
    term: "SaaS",
    question: "How is it delivered and run?",
    means: "One product, operated by you, serving many customers who sign up, pay and get updates together",
    without: "A mature product that stopped being an MVP years ago",
  },
];

const SCOPE: { area: string; now: string; manual: string; later: string }[] = [
  {
    area: "Core workflow",
    now: "One workflow, complete from start to finish, including its error cases",
    manual: "Rare exceptions, handled by your team",
    later: "Second workflow, customization, bulk tools",
  },
  {
    area: "Accounts",
    now: "Secure sign-in, and an organization that owns the data",
    manual: "Creating organizations and inviting users for them",
    later: "Self-serve sign-up, single sign-on (SSO)",
  },
  {
    area: "Permissions",
    now: "Two roles at most, checked on the server",
    manual: "Role changes on request",
    later: "Custom roles, approval chains",
  },
  {
    area: "Billing",
    now: "A price you ask real customers to pay",
    manual: "Invoices or payment links",
    later: "Multiple plans, proration, usage metering",
  },
  {
    area: "Integrations",
    now: "Only one the workflow cannot run without",
    manual: "CSV import and export",
    later: "Public API, webhooks, a marketplace",
  },
  {
    area: "Reporting",
    now: "Events that show whether users reach the main outcome",
    manual: "Reports you run for customers",
    later: "Dashboards and a report builder",
  },
];

const SHORTCUTS: { area: string; ok: string; risk: string }[] = [
  {
    area: "Data ownership",
    ok: "Creating one organization per customer by hand",
    risk: "Records tied to a single user, with no organization, once companies are your customers",
  },
  {
    area: "Access control",
    ok: "Only two fixed roles",
    risk: "Hiding buttons in the interface without checking permission on the server",
  },
  {
    area: "Sign-in",
    ok: "One sign-in method through a proven library or provider",
    risk: "Home-made password storage, shared logins or a permanent admin back door",
  },
  {
    area: "Performance",
    ok: "Slow reports that few people run",
    risk: "Unlimited queries or uploads that let one customer stall everyone",
  },
];

const SIGNALS: { signal: string; ready: string; notYet: string }[] = [
  { signal: "Repeat use", ready: "Customers complete the core workflow on their normal schedule without a reminder", notYet: "Activity follows your demos and emails" },
  { signal: "Payment", ready: "Customers pay, and some have renewed or expanded", notYet: "Praise, or free pilots with no decision date" },
  { signal: "Similarity", ready: "New customers ask for broadly the same product", notYet: "Each customer needs its own version" },
  { signal: "The limit on growth", ready: "Manual setup, invoicing or support is what slows you down", notYet: "You still struggle to find people with the problem" },
];

const CODE_CHECKS: { check: string; good: string; first: string }[] = [
  { check: "Who owns a record?", good: "An organization, on every table with customer data", first: "A user, while your customers are companies: fix the data model before anything else" },
  { check: "How many places decide what a user may do?", good: "One, on the server", first: "Dozens: bring them together before you add roles" },
  { check: "Can you change the database safely?", good: "Changes are versioned, and a backup has been restored", first: "Changes are made by hand: every later step is riskier" },
  { check: "Can you release on an ordinary afternoon?", good: "Yes, and undo it", first: "Releases are feared: tests and deployment come before features" },
  { check: "Are any rules written for one customer?", good: "Differences are stored as settings", first: "Customer names appear in the code: turn each one into a setting or remove it" },
];

const STEPS: { title: string; body: ReactNode }[] = [
  {
    title: "Make the organization the owner of everything",
    body: (
      <>
        In many MVPs a user owns the data. In a business product the customer is a company, and people join and leave it.
        Add an organization, move ownership of every record to it, and link people through a membership. The membership,
        not the user, holds the role, because one person can be an admin in one organization and a viewer in another. On a live product, follow the{" "}
        <A href="#migration">migration steps below</A>.
      </>
    ),
  },
  {
    title: "Enforce isolation in one place",
    body: (
      <>
        Work out the organization from the signed-in session and the user&rsquo;s memberships. OWASP&rsquo;s advice is to{" "}
        <X href="https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html">
          treat a tenant ID sent by the client as a selector only
        </X>
        , never as proof of access. Then carry that context beyond the database: file paths, cache keys, search indexes,
        background jobs, exports and analytics all need it. Add automated tests that sign in as one customer and try to
        read another&rsquo;s records.
      </>
    ),
  },
  {
    title: "Turn roles into permissions",
    body: (
      <>
        Replace checks such as &ldquo;is this user an admin?&rdquo; with &ldquo;may this member approve this record in this
        organization?&rdquo; The question then has one answer in one place, and new roles become configuration instead of
        code changes. OWASP recommends{" "}
        <X href="https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html">
          denying by default and validating permission on every request
        </X>
        .
      </>
    ),
  },
  {
    title: "Attach billing to the organization, and separate plans from access",
    body: (
      <>
        The organization holds the subscription. The product should ask &ldquo;is this organization entitled to
        exports?&rdquo;, not &ldquo;is it on the Pro plan?&rdquo;, so prices and packages can change without a release. Stripe
        models this directly as{" "}
        <X href="https://docs.stripe.com/billing/entitlements">entitlements</X>. Payment events arrive by webhook, and Stripe
        warns that they{" "}
        <X href="https://docs.stripe.com/webhooks">can be delivered more than once and out of order</X>, so verify the
        signature, record which events you have processed and fetch the current subscription before changing access. The{" "}
        <A href="#billing-states">billing table below</A> covers failed payments.
      </>
    ),
  },
  {
    title: "Make it safe to run before you open the doors",
    body: (
      <>
        Put the organization ID in every log line and error report, so &ldquo;it is slow for us&rdquo; can be answered. Start
        with the{" "}
        <X href="https://sre.google/sre-book/monitoring-distributed-systems/">four golden signals</X> (latency, traffic,
        errors and saturation), alert on what customers notice, rehearse a restore, and give support staff audited access
        rather than shared passwords.
      </>
    ),
  },
  {
    title: "Remove yourself from onboarding",
    body: (
      <>
        List everything your team does by hand for a new customer, then automate the steps that happen most often: creating
        the organization, inviting colleagues, importing data, reaching the first useful result. Leave the rare ones manual.
      </>
    ),
  },
];

const BILLING_STATES: { state: string; means: string; access: string }[] = [
  { state: "trialing", means: "In a trial period", access: "Full use of the plan being tried, with the end date visible" },
  { state: "active", means: "In good standing", access: "Everything the plan includes" },
  { state: "past_due", means: "The latest payment failed or was not attempted", access: "Keep access for a stated number of days, and tell the administrators, not every user" },
  { state: "unpaid", means: "Retries are over and the invoice is still open", access: "Close normal use, as Stripe advises. Leave billing and data export open to administrators" },
  { state: "canceled", means: "The subscription has ended", access: "Export only, then deletion after the period in your contract" },
];

const EFFORT: { factor: string; small: string; large: string }[] = [
  { factor: "Who owns the records", small: "Every record already has an organization", large: "Records belong to users, who must be grouped into companies" },
  { factor: "Customer tables", small: "A few, all reached through one data layer", large: "Many, with queries spread across the code" },
  { factor: "Access rules", small: "Checked in one place", large: "Copied into each screen and endpoint" },
  { factor: "Differences between customers", small: "Settings", large: "Separate copies or branches of the code" },
  { factor: "Pricing", small: "One or two plans, billed per seat", large: "Usage-based, or a different contract for each customer" },
  { factor: "Work outside the database", small: "Few files, jobs and integrations", large: "Many, and each must learn which customer it serves" },
];

const MIGRATION_SQL: { step: string; note: string; sql?: string }[] = [
  {
    step: "Expand",
    note: "Add the column empty. NOT VALID skips checking old rows for now, so the table is not scanned while it is locked. A short lock_timeout makes the change give up rather than queue behind a long transaction and block everyone else. Then release code that fills the column on every new record.",
    sql: `SET lock_timeout = '3s';

ALTER TABLE inspections ADD COLUMN organization_id uuid;

ALTER TABLE inspections
  ADD CONSTRAINT inspections_org_fk
  FOREIGN KEY (organization_id)
  REFERENCES organizations (id) NOT VALID;`,
  },
  {
    step: "Backfill",
    note: "Fill old rows in small batches, here by numeric ID. This version assumes each user belongs to exactly one organization at this point, so finish merging colleagues first. Rows whose owner was deleted or has no membership stay empty: count them, and assign each one deliberately before the next step.",
    sql: `UPDATE inspections i
SET    organization_id = m.organization_id
FROM   memberships m
WHERE  m.user_id = i.owner_id
  AND  i.organization_id IS NULL
  AND  i.id BETWEEN 1 AND 5000;  -- next range, repeat

-- must reach zero before you continue
SELECT count(*) FROM inspections WHERE organization_id IS NULL;`,
  },
  {
    step: "Enforce",
    note: "Build the index without blocking writes, then prove no row was missed. The temporary CHECK lets SET NOT NULL skip its own full scan; recent PostgreSQL versions can add a NOT NULL constraint as NOT VALID instead. The lock_timeout is lifted for the index, because an interrupted concurrent build leaves an invalid index that you must drop or rebuild. In this step, also replace any table-wide unique rule with one that includes organization_id, so one customer's numbering cannot block another's.",
    sql: `RESET lock_timeout;
CREATE INDEX CONCURRENTLY inspections_org_idx
  ON inspections (organization_id);
SET lock_timeout = '3s';

ALTER TABLE inspections VALIDATE CONSTRAINT inspections_org_fk;

ALTER TABLE inspections
  ADD CONSTRAINT inspections_org_present
  CHECK (organization_id IS NOT NULL) NOT VALID;
ALTER TABLE inspections VALIDATE CONSTRAINT inspections_org_present;
ALTER TABLE inspections ALTER COLUMN organization_id SET NOT NULL;
ALTER TABLE inspections DROP CONSTRAINT inspections_org_present;`,
  },
  {
    step: "Switch",
    note: "Release code that reads, lists and checks permission by organization_id. Watch logs until nothing decides access from owner_id. You can keep owner_id as a record of who created the inspection, but it no longer grants anything.",
  },
  {
    step: "Isolate",
    note: "Only after the application sets the organization in every transaction, switch on row-level security as a second barrier behind the application's own checks.",
    sql: `CREATE POLICY org_isolation ON inspections
  USING (organization_id =
         current_setting('app.organization_id')::uuid);

ALTER TABLE inspections ENABLE ROW LEVEL SECURITY;
ALTER TABLE inspections FORCE ROW LEVEL SECURITY;

-- in the application, inside each transaction:
SELECT set_config('app.organization_id', $1, true);`,
  },
];

const TRIGGERS: { trigger: string; add: string }[] = [
  { trigger: "Requests time out on exports, imports or emails", add: "A job queue with retries and limits per customer" },
  { trigger: "One customer's usage slows the others", add: "Rate limits, quotas and fair scheduling per organization" },
  { trigger: "Database reads are the measured bottleneck", add: "Better indexes and queries first, then caching, then a read replica" },
  { trigger: "A buyer's security review asks for SSO or audit logs", add: "SAML or OpenID Connect sign-in, and an audit trail customers can see" },
  { trigger: "A contract requires dedicated data or a specific region", add: "A separate database or deployment for that customer, running the same version" },
  { trigger: "Customers or partners want to build on the product", add: "A versioned public API with scoped keys and documentation" },
  { trigger: "Teams block each other's releases, or one part needs very different scaling", add: "Extract that one module as a service" },
];

const ROADMAP: { stage: string; goal: string; build: string; watch: string; exit: string }[] = [
  { stage: "1. Frame", goal: "Name the riskiest assumption", build: "Interviews, a prototype, a manual version of the service", watch: "How many people describe the problem without prompting", exit: "You can say who has the problem and what they do about it today" },
  { stage: "2. MVP", goal: "Test it with real use", build: "One complete workflow, organizations, secure sign-in, basic measurement", watch: "Activation: the share of new users who finish the core workflow", exit: "The result you set before launch is met or missed" },
  { stage: "3. Pilot", goal: "Prove people return and pay", build: "Fixes to the core workflow; manual onboarding and invoicing", watch: "Repeat use, and pilots that turn into paying customers", exit: "Several similar customers pay and use it unprompted" },
  { stage: "4. Convert", goal: "Remove what limits growth", build: "Permissions, subscriptions, self-serve onboarding, monitoring", watch: "Time from sign-up to first result; churn, meaning customers who leave", exit: "A new customer can start, pay and succeed without an engineer" },
  { stage: "5. Scale", goal: "Respond to measured limits", build: "Queues, quotas, SSO, public API or dedicated tenants, as triggers appear", watch: "Retention and cost to serve per customer; errors and response times", exit: "Ongoing: each addition answers a real constraint" },
];

const FAQS = [
  {
    question: "Can an MVP be scaled into a full software product?",
    answer:
      "Usually, if it was built as production software with a small scope. If it was a throwaway prototype, plan to replace it. Our guide on going from [MVP to full product](/blogs/mvp-to-full-product) covers readiness, scaling and when to rewrite.",
  },
  {
    question: "Does an MVP need multi-tenancy from day one?",
    answer:
      "Not always. An internal tool or a single-customer pilot does not. If you plan to sell to several companies, record which one owns each row from the start; separate databases and dedicated infrastructure can wait until a customer needs them.",
  },
  {
    question: "Can we launch before subscription billing is built?",
    answer:
      "For a pilot with a handful of customers, yes: invoices or payment links prove that people will pay. If your first release is a public launch where strangers sign up on their own, include simple card billing with one or two plans from the start, which is also how we plan a SaaS build. Either way, make the organization the paying customer in your data, so automating billing later does not mean reworking accounts.",
  },
  {
    question: "Can internal custom software be turned into a SaaS product?",
    answer:
      "Sometimes. Check three things first: whether other companies share the workflow, whether your own rules are built into the code, and whether you own the rights to all of it. Then treat the commercial version as a new MVP and test it with a few outside customers before converting the whole system.",
  },
  {
    question: "How long does it take to go from MVP to SaaS?",
    answer:
      "There is no standard duration. The main question is whether your records already belong to an organization or still belong to individual users. Our table shows [what makes the job smaller or larger](#effort). [Contact us](/contact) to discuss yours.",
  },
];

const RELATED_READING: LinkItem[] = [
  { label: "How to build a multi-tenant SaaS application", href: "/blogs/how-to-build-multi-tenant-saas-application" },
  { label: "MVP to full product: readiness, scaling and rewrites", href: "/blogs/mvp-to-full-product" },
  { label: "How to implement subscription billing", href: "/resources/how-to/how-to-implement-subscription-billing" },
  { label: "The MVP trap", href: "/resources/product-management/the-mvp-trap" },
  { label: "Technical debt: why startups should care", href: "/blogs/technical-debt-why-startups-should-care" },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Custom software development", href: CUSTOM_PATH },
  { label: "MVP development", href: MVP_PATH },
  { label: "SaaS development", href: SAAS_PATH },
  { label: "Software architecture consulting", href: "/software-development/software-architecture-consulting" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const mvpToSaasMetadata: Metadata = {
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
    section: "Startups",
    tags: ["MVP to SaaS", "MVP", "SaaS", "Custom software", "Product development"],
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
        articleSection: "Startups",
        keywords: ["MVP to SaaS", "what comes after an MVP", "MVP vs SaaS", "single-tenant to multi-tenant migration", "SaaS billing states", "SaaS product roadmap"],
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

type Box = { x: number; y: number; w: number; label: string; main?: boolean };
type Wire = { d: string; label?: string; lx?: number; ly?: number };

function ModelPanel({ title, alt, boxes, wires }: { title: string; alt: string; boxes: Box[]; wires: Wire[] }) {
  return (
    <div className={`${s.cardBase} p-5`}>
      <p className="text-sm font-medium text-white/85">{title}</p>
      <svg viewBox="0 0 260 190" role="img" aria-label={alt} className="mt-3 w-full">
        {wires.map((w) => (
          <g key={w.d}>
            <path d={w.d} fill="none" stroke="rgba(103,232,249,0.5)" strokeWidth={1.2} />
            {w.label && (
              <text x={w.lx} y={w.ly} fontSize={9} fill="#a5b4c0">
                {w.label}
              </text>
            )}
          </g>
        ))}
        {boxes.map((b) => (
          <g key={b.label}>
            <rect x={b.x} y={b.y} width={b.w} height={28} rx={7} fill={b.main ? "#0b2530" : "#0a0f14"} stroke={b.main ? "rgba(103,232,249,0.85)" : "rgba(255,255,255,0.35)"} />
            <text x={b.x + b.w / 2} y={b.y + 17.5} textAnchor="middle" fontSize={10.5} fill="#e5e7eb">
              {b.label}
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

export function MvpToSaasArticle() {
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
          <p className={s.eyebrow}>Blog · Startups</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight md:text-[3.2rem]">{H1}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-white/65">
            Your MVP works. A few customers rely on it, and you create their accounts, send their invoices and fix their
            permissions by hand. Going from MVP to SaaS means replacing that manual effort with a product that new customers
            can join, pay for and trust, without discarding what you have already proved. This guide covers when to make the
            move, whether your code can support it, the six steps in order, and how to move live customers safely.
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
                <><strong className={strong}>Move on</strong> when similar customers pay and return without prompting, and manual work is what limits you.</>,
                <><strong className={strong}>Check who owns the data.</strong> If every record can be traced to a customer, you can usually convert the MVP instead of rebuilding it.</>,
                <><strong className={strong}>Convert in this order:</strong> data ownership, isolation, permissions, billing, operations, then self-serve onboarding.</>,
                <><strong className={strong}>Add scale last,</strong> one measured limit at a time.</>,
              ]}
            />
          </aside>

          {/* Difference */}
          <Section id="difference">
            <Header
              id="difference-heading"
              copy={{
                kicker: "The basics",
                title: "MVP vs SaaS vs custom software: what is the difference?",
                lead: "They are not three competing products, or three stages every project passes through. Each one answers a different question, so a single product can be all three at once, or only one.",
              }}
            />
            <Table caption="Custom software, MVP and SaaS: the question each one answers" minWidth="min-w-[680px]" head={["Term", "Question it answers", "What it means", "Example that is only this"]}>
              {TERMS.map((r) => (
                <tr key={r.term}>
                  <th scope="row" className={rowHead}>{r.term}</th>
                  <td className={td}>{r.question}</td>
                  <td className={td}>{r.means}</td>
                  <td className={td}>{r.without}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              &ldquo;Build an MVP, then scale it into SaaS&rdquo; only fits if you intend to sell the same software to many
              customers. Plenty of custom systems serve one company and never need sign-up pages or subscriptions. If that is
              you, our guide to growing an <A href="/blogs/mvp-to-full-product">MVP into a full product</A> will fit better than this one.
            </p>
          </Section>

          {/* Starting point */}
          <Section id="starting-point">
            <Header
              id="starting-point-heading"
              copy={{
                kicker: "Decision",
                title: "Where should you start: buy, build custom or launch an MVP?",
                lead: "Start from what you do not know yet. If demand is uncertain, test demand. If the need is certain and only the fit is missing, build for fit.",
              }}
            />
            <p className={prose}>
              Buy when an existing product covers most of the need and your process is not a competitive edge. Build{" "}
              <A href={CUSTOM_PATH}>custom software</A> in phases when the tool is for your own business and packaged products do
              not fit. Launch an MVP when you want to sell a product but have not proved that customers will pay. If the question is
              only whether people want the idea, interviews or a manual service may answer it without any software. Our comparison
              of <A href="/blogs/custom-software-vs-off-the-shelf-software">custom software vs off-the-shelf software</A> covers
              the first two in depth. The rest of this guide is about the third.
            </p>
          </Section>

          {/* First release */}
          <Section id="first-release">
            <Header
              id="first-release-heading"
              copy={{
                kicker: "Scope",
                title: "What should you build before launching, and what can wait?",
                lead: "Build one workflow completely instead of five partially. For everything around it, there is a third option besides now and later: do it by hand.",
              }}
            />
            <p className={prose}>
              Write the assumption down first, with a result that would prove it wrong. &ldquo;Site managers will like our
              app&rdquo; cannot fail. &ldquo;Four of our six pilot companies will complete their weekly inspections in it for
              a month without reminders&rdquo; can. Then ask of each feature: could we still learn this without it? If yes, it
              moves right in the table below.
            </p>
            <Table caption="What to build now, do by hand and postpone in a first release" minWidth="min-w-[760px]" head={["Area", "Build now", "Do by hand", "Postpone"]}>
              {SCOPE.map((r) => (
                <tr key={r.area}>
                  <th scope="row" className={rowHead}>{r.area}</th>
                  <td className={td}>{r.now}</td>
                  <td className={td}>{r.manual}</td>
                  <td className={td}>{r.later}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              This split assumes a guided pilot. If you are launching publicly to customers who sign up on their own, move
              sign-up and simple card billing into the first column. For choosing the core workflow itself, see{" "}
              <A href="/blogs/mvp-to-full-product#scope">what to build in an MVP</A>.
            </p>
            <Example title="An equipment inspection app">
              <p>
                A company that services industrial equipment wants to sell the inspection process it has refined for years.
                The wish list covers scheduling, invoicing, a parts catalog and a customer portal. The assumption that matters is
                narrower: other service companies will replace paper forms if a finished report
                reaches their client the same day. So the first release does one thing. A technician completes an inspection on
                a phone, a supervisor approves it and the client receives a PDF. The team creates accounts, loads equipment
                lists from spreadsheets and sends invoices itself.
              </p>
            </Example>
            <InlineCta
              text={
                <>
                  Planning a first release? See how our <A href={MVP_PATH}>MVP development process</A> moves from the riskiest
                  assumption to a scope you can test.
                </>
              }
              label="Explore MVP development"
              href={MVP_PATH}
            />
          </Section>

          {/* Foundations */}
          <Section id="foundations">
            <Header
              id="foundations-heading"
              copy={{
                kicker: "Foundations",
                title: "Which MVP shortcuts make SaaS expensive later?",
                lead: "A good shortcut leaves something out. A bad one builds something wrong that customers then depend on. Judge each by how hard it is to undo once real data exists.",
              }}
            />
            <Table caption="Acceptable MVP shortcuts compared with production risks" minWidth="min-w-[680px]" head={["Area", "Acceptable shortcut", "Real risk"]}>
              {SHORTCUTS.map((r) => (
                <tr key={r.area}>
                  <th scope="row" className={rowHead}>{r.area}</th>
                  <td className={td}>{r.ok}</td>
                  <td className={td}>{r.risk}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              Two rows deserve extra weight. Broken access control is{" "}
              <X href="https://top10.owasp.org/2025/">first in the OWASP Top 10 for 2025</X>, and a pilot customer&rsquo;s data
              is as real as anyone else&rsquo;s. &ldquo;We will add security later&rdquo; is only reasonable for a prototype
              that holds no real data.
            </p>
            <p className={prose}>
              The other is data ownership. If you expect to sell to companies, put an organization ID on every record from the
              start. On a live product, adding it means a <A href="#migration">data migration</A>. Backups, tests and releases matter
              for every MVP, SaaS or not, so we cover them in{" "}
              <A href="/blogs/mvp-to-full-product#safeguards">what not to sacrifice for MVP speed</A>.
            </p>
          </Section>

          {/* Ready */}
          <Section id="ready">
            <Header
              id="ready-heading"
              copy={{
                kicker: "Timing",
                title: "What comes after an MVP, and when should you move on?",
                lead: "After an MVP comes a decision: keep testing, stop, or build the product people will pay to rely on. Move on when customers return and pay without being pushed, and your own manual work has become the limit on growth. Until then, building for scale only makes it more expensive to change direction.",
              }}
            />
            <Table caption="Signals that an MVP is ready for the next stage" minWidth="min-w-[640px]" head={["Signal", "Ready to move on", "Keep validating"]}>
              {SIGNALS.map((r) => (
                <tr key={r.signal}>
                  <th scope="row" className={rowHead}>{r.signal}</th>
                  <td className={td}>{r.ready}</td>
                  <td className={td}>{r.notYet}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              Together these signals are what people usually mean by product-market fit. No customer count settles it: five similar companies who pay and use the product every week tell you
              more than five hundred free sign-ups. Be most careful with the third row: if every customer needs a different
              version, you are running a custom software business. That can be a good business, but turning it into SaaS will
              not make the differences disappear. If the signals are mixed, the{" "}
              <A href="/blogs/mvp-to-full-product#ready">readiness framework</A> in our MVP to full product guide helps you choose the next investment.
            </p>
            <h3 className={h3}>MVP vs MMP vs MLP: do the labels matter?</h3>
            <p className={prose}>
              You will see the next step called a minimum marketable product (MMP), the smallest version you can sell widely, or
              a minimum lovable product (MLP), one that customers prefer to the alternatives. Definitions vary between teams, so
              use the question behind the label. If people use the product but do not pay, work on the offer. If they pay but
              leave, fix the experience. If they pay, stay and wait on you for setup, begin the move to SaaS.
            </p>
            <h3 className={h3}>Test the price before you automate it</h3>
            <p className={prose}>
              While you invoice by hand, you can change the pricing model without touching code. Use the pilot to learn which
              unit customers accept, such as a seat, a site or a completed job. Our guide to{" "}
              <A href="/resources/product-management/pricing-packaging-saas">SaaS pricing and packaging</A> covers the options.
              If you are running pilots, build the subscription system once that unit has stopped changing.
            </p>
          </Section>

          {/* Rebuild */}
          <Section id="rebuild">
            <Header
              id="rebuild-heading"
              copy={{
                kicker: "Assessment",
                title: "Can your MVP's code support a SaaS product?",
                lead: "Usually yes, if you can trace every record to a customer and change the code safely. Check five things before you plan the conversion. They matter far more than how tidy the code looks.",
              }}
            />
            <Table caption="Five checks before converting an MVP to SaaS" minWidth="min-w-[680px]" head={["Check", "Ready for SaaS", "Needs work first"]}>
              {CODE_CHECKS.map((r) => (
                <tr key={r.check}>
                  <th scope="row" className={rowHead}>{r.check}</th>
                  <td className={td}>{r.good}</td>
                  <td className={td}>{r.first}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              Decide part by part. A home-made billing script can be replaced by a payment provider&rsquo;s subscriptions while the
              rest stays. Consider a full rebuild only when most records cannot be traced to any customer, or the platform cannot
              enforce access rules at all. We compare the options, and the usual reasons rewrites fail, in{" "}
              <A href="/blogs/mvp-to-full-product#rewrite">should you refactor, extend or rewrite your MVP</A>. If your team
              disagrees, an outside{" "}
              <A href="/software-development/software-architecture-consulting">software architecture review</A> can give you an
              independent view.
            </p>
            <h3 className={h3}>Taking an AI-built or vibe-coded MVP to production</h3>
            <p className={prose}>
              How the code was written does not decide its fate, and the same table applies. What changes is how much you can assume.
              Have an engineer check these in order before real customer data goes in:
            </p>
            <List
              items={[
                "Access rules are enforced on the server, not only hidden in the interface.",
                "No secret keys reach the browser or the repository; replace any that already have.",
                "Dependencies are real, maintained packages without known serious vulnerabilities.",
                "Payments, permissions and deletions have tests.",
                "Errors are reported somewhere a person will see them.",
              ]}
            />
            <p className={prose}>
              If nobody on the team can explain how data flows through the product, keep the screens as a specification and
              rebuild what sits behind them.
            </p>
            <aside aria-label="From our work" className="mt-10 max-w-3xl rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-7">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-300/80">From our work</p>
              <p className="mt-3 text-lg font-medium text-white/90">A telehealth startup that outgrew its first product</p>
              <p className="mt-3 text-base leading-relaxed text-white/65">
                The client had a basic video consultation product and was struggling with it: patients were onboarded by hand,
                access to patient data left no audit trail and the platform crashed at peak hours. We built a fuller platform
                around those gaps. It was not a subscription conversion, but the lesson carries over: let what is failing in use
                decide what comes next. Read the{" "}
                <A href="/case-studies/healthcare-telehealth-platform">telehealth platform case study</A>.
              </p>
            </aside>
          </Section>

          {/* Steps */}
          <Section id="steps">
            <Header
              id="steps-heading"
              copy={{
                kicker: "The conversion",
                title: "How to turn an MVP into a SaaS product, step by step",
                lead: "The order matters. Billing depends on knowing who the customer is, roles depend on membership, and both depend on who owns the data. Start with ownership.",
              }}
            />
            <figure className="mt-10">
              <div className="grid gap-4 md:grid-cols-2">
                <ModelPanel
                  title="Typical MVP: the user owns everything"
                  alt="Typical MVP data model: a user directly owns inspections and has a plan flag"
                  boxes={[
                    { x: 90, y: 20, w: 80, label: "User", main: true },
                    { x: 20, y: 125, w: 95, label: "Inspections" },
                    { x: 145, y: 125, w: 95, label: "is_paid flag" },
                  ]}
                  wires={[
                    { d: "M120 48 L67 125", label: "owns", lx: 58, ly: 88 },
                    { d: "M140 48 L192 125" },
                  ]}
                />
                <ModelPanel
                  title="SaaS: the organization owns everything"
                  alt="SaaS data model: users join an organization through a membership that holds their role; the organization owns inspections and the subscription, and the subscription grants entitlements"
                  boxes={[
                    { x: 5, y: 14, w: 60, label: "User" },
                    { x: 85, y: 14, w: 80, label: "Membership" },
                    { x: 78, y: 82, w: 94, label: "Organization", main: true },
                    { x: 5, y: 150, w: 78, label: "Inspections" },
                    { x: 92, y: 150, w: 78, label: "Subscription" },
                    { x: 180, y: 150, w: 76, label: "Entitlements" },
                  ]}
                  wires={[
                    { d: "M65 28 L85 28" },
                    { d: "M125 42 L125 82", label: "role lives here", lx: 132, ly: 65 },
                    { d: "M105 110 L50 150" },
                    { d: "M128 110 L130 150" },
                    { d: "M170 164 L180 164" },
                  ]}
                />
              </div>
              <figcaption className="mt-3 max-w-3xl text-sm text-white/55">
                The central change from MVP to SaaS. Once the organization is the owner, roles, billing and isolation each have
                an obvious place to live.
              </figcaption>
            </figure>
            <ol className="mt-12 max-w-3xl space-y-10">
              {STEPS.map((x, i) => (
                <li key={x.title} className="flex gap-4">
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-xs text-cyan-200">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-medium text-white/90">{x.title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-white/65">{x.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h3 id="billing-states" className={`${h3} scroll-mt-28`}>What should customers lose when a payment fails?</h3>
            <p className={prose}>
              Less than you might think, and never their data. Many failed payments are only an expired card. Write the rule for each
              state before you write the code. The names below are Stripe&rsquo;s{" "}
              <X href="https://docs.stripe.com/billing/subscriptions/webhooks">subscription statuses</X>, and the last column is our
              suggestion.
            </p>
            <Table caption="Subscription states and the access each one should give" minWidth="min-w-[640px]" head={["State", "What it means", "Suggested access"]}>
              {BILLING_STATES.map((r) => (
                <tr key={r.state}>
                  <th scope="row" className={rowHead}>{r.state}</th>
                  <td className={td}>{r.means}</td>
                  <td className={td}>{r.access}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <h3 className={h3}>How to move customers who already pay by invoice</h3>
            <List
              items={[
                <><strong className={strong}>Match before you migrate.</strong> Link every invoiced customer to exactly one organization, and name its billing contact.</>,
                <><strong className={strong}>Keep the agreed terms.</strong> Record each customer&rsquo;s current price and renewal date. A software change is a poor moment to surprise people with a new plan.</>,
                <><strong className={strong}>Start when the paid period ends.</strong> Otherwise somebody pays twice for the same month.</>,
                <><strong className={strong}>Move two or three friendly customers first,</strong> and check one full renewal before moving the rest.</>,
                <><strong className={strong}>Keep invoices for those who need them.</strong> Some larger customers cannot pay by card. Give them the same subscription record, paid another way.</>,
              ]}
            />
            <Example title="The inspection app, one year on">
              <p>
                Eleven service companies now pay by invoice. To launch sooner, the team skipped one item from the{" "}
                <A href="#first-release">first-release table</A>, an organization that owns the data. It gave each person an account but never linked the accounts to a company. Each
                technician&rsquo;s inspections go to one named supervisor. When that person is away, nobody else can see or
                approve them, so staff email PDFs to each other, and the founders spend Mondays on invoices and
                access requests.
              </p>
              <p>
                They add organizations and memberships first, so each company finally sees its own work in one place. Technician and supervisor become roles made up of permissions, so &ldquo;approve report&rdquo; is checked in one place. Only then do they add subscriptions, priced
                per active technician, and a sign-up flow with a spreadsheet import. The inspection screen, the part customers
                chose the product for, barely changes.
              </p>
            </Example>
          </Section>

          {/* Migration */}
          <Section id="migration">
            <Header
              id="migration-heading"
              copy={{
                kicker: "For the technical reader",
                title: "How to migrate from single-tenant to multi-tenant with live customers",
                lead: "Most MVPs assume one customer, or treat every user as separate. You can convert them to multi-tenant without a big-bang release: add the new structure beside the old one, move data across gradually, then remove the old path. This is known as expand and contract, or parallel change.",
              }}
            />
            <p className={prose}>
              Not writing the code yourself? The next paragraph is the part to discuss with your team, then{" "}
              <A href="#scaling">skip to what to add as you grow</A>.
            </p>
            <p className={prose}>
              The hardest part is not SQL. If the product serves one customer today, create one organization and assign
              everything to it. If it has many separate users, giving each existing user their own organization is easy, but three users may be
              colleagues at one customer. Merge them using your invoices and a conversation with the customer. Do not rely on
              email domains alone: contractors, agencies and free mail addresses will put people in the wrong company, and that
              is a data leak.
            </p>
            <p className={prose}>
              With memberships correct, move one table at a time. The five steps below apply{" "}
              <X href="https://martinfowler.com/bliki/ParallelChange.html">parallel change</X> to a database. The example uses PostgreSQL and one table from the inspection app. See also{" "}
              <A href="/resources/software-engineering/zero-downtime-database-migrations">database changes with little or no downtime</A>.
            </p>
            <ol className="mt-10 space-y-6">
              {MIGRATION_SQL.map((m, i) => (
                <li key={m.step} className={`${s.cardBase} min-w-0 p-5 md:p-6`}>
                  <h3 className="font-medium text-white/90">
                    {i + 1}. {m.step}
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/65">{m.note}</p>
                  {m.sql && (
                    <pre
                      tabIndex={0}
                      role="region"
                      aria-label={`SQL for the ${m.step.toLowerCase()} step`}
                      className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 font-mono text-[13px] leading-relaxed text-cyan-50/85"
                    >
                      <code>{m.sql}</code>
                    </pre>
                  )}
                </li>
              ))}
            </ol>
            <p className={prose}>
              Details that catch teams out, most of them documented under{" "}
              <X href="https://www.postgresql.org/docs/current/sql-altertable.html">ALTER TABLE</X> and{" "}
              <X href="https://www.postgresql.org/docs/current/ddl-rowsecurity.html">row security</X>:
            </p>
            <List
              items={[
                <><strong className={strong}>Row-level security can be silently inactive.</strong> Superusers and roles with BYPASSRLS always skip it, and table owners skip it unless it is forced. Connect the application as an ordinary role.</>,
                <><strong className={strong}>Some work has to cross customers.</strong> Once the policy is forced, backups, later backfills and support tools that run as the table owner are filtered or fail too. Give them a separate, tightly controlled role with BYPASSRLS that the application never uses, then take a backup and restore it to check.</>,
                <><strong className={strong}>Pooled connections remember settings.</strong> Set the organization per transaction, as shown, or one customer&rsquo;s context can reach another&rsquo;s request.</>,
                <><strong className={strong}>Unique rules change meaning.</strong> &ldquo;Equipment number is unique&rdquo; must become &ldquo;unique within an organization&rdquo;, or one customer&rsquo;s numbering blocks another&rsquo;s.</>,
                <><strong className={strong}>CREATE INDEX CONCURRENTLY cannot run inside a transaction block.</strong> Many migration tools open one by default.</>,
                <><strong className={strong}>Rehearse on a copy of production.</strong> Time each step, and count rows per organization before and after.</>,
              ]}
            />
          </Section>

          {/* Effort */}
          <Section id="effort">
            <Header
              id="effort-heading"
              copy={{
                kicker: "Planning",
                title: "How much work is it to turn an MVP into SaaS?",
                lead: "It depends mostly on your data, not on the number of screens. If every record already belongs to an organization, the work is permissions, billing and onboarding. If not, moving live data comes first and usually sets the pace.",
              }}
            />
            <Table caption="What makes an MVP to SaaS conversion smaller or larger" minWidth="min-w-[640px]" head={["Factor", "Smaller job", "Larger job"]}>
              {EFFORT.map((r) => (
                <tr key={r.factor}>
                  <th scope="row" className={rowHead}>{r.factor}</th>
                  <td className={td}>{r.small}</td>
                  <td className={td}>{r.large}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              For a useful estimate, convert one table first, from ownership to isolation, and count the hours. Then list the
              others. Be suspicious of any quote given before someone has looked at who owns the records.
            </p>
          </Section>

          {/* Scaling */}
          <Section id="scaling">
            <Header
              id="scaling-heading"
              copy={{
                kicker: "Architecture",
                title: "What does a growing SaaS product need, and when?",
                lead: "Scale for the load you can measure or have signed a contract for. Each addition below solves a specific problem and adds something to operate, so wait for the trigger.",
              }}
            />
            <Table caption="Triggers for adding SaaS infrastructure and features" minWidth="min-w-[560px]" head={["When this happens", "Add this"]}>
              {TRIGGERS.map((r) => (
                <tr key={r.trigger}>
                  <th scope="row" className={rowHead}>{r.trigger}</th>
                  <td className={td}>{r.add}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              For the first three rows, find the cause before you add anything. Our guide to{" "}
              <A href="/blogs/web-application-performance-optimization">web application performance optimization</A> shows how. The
              last row comes late for most products: clear modules inside one application, a{" "}
              <A href="/resources/architecture/modular-monoliths">modular monolith</A>, keep the option open.
            </p>
            <h3 className={h3}>Single-tenant vs multi-tenant SaaS: which do you need?</h3>
            <p className={prose}>
              Usually multi-tenant, though either can be SaaS. AWS describes a{" "}
              <X href="https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/silo-pool-and-bridge-models.html">
                silo model
              </X>{" "}
              in which each customer has dedicated resources but onboarding, identity and operations are still shared. Give each
              customer its own version and operations, and you are running a managed service instead. Sharing suits many customers
              with similar needs. Dedicated resources suit a few large or regulated ones who pay for them. Starting shared does not
              close off the second: when every record names its organization, one customer can be moved out later. For the database
              models, isolation tests and noisy neighbors, read{" "}
              <A href="/blogs/how-to-build-multi-tenant-saas-application">how to build a multi-tenant SaaS application</A>.
            </p>
            <h3 className={h3}>Compliance follows the data, not the stage</h3>
            <p className={prose}>
              Handling patient records for US healthcare providers brings{" "}
              <A href="/resources/security-compliance/hipaa-software-development-checklist">HIPAA</A> obligations, including business associate
              agreements, from the first real record, even in an MVP. Letting a payment provider collect card details keeps most{" "}
              <A href="/resources/security-compliance/pci-dss-applications-payments">PCI DSS</A> work off your servers, though some duties remain.{" "}
              <A href="/resources/security-compliance/soc-2-compliance-for-saas">SOC 2</A> is different: it is an audit report
              that larger buyers ask for, not a law, so time it to the deals that need it. Whatever the industry, be able to
              export and delete everything one organization owns. Confirm your own obligations with a qualified adviser.
            </p>
            <InlineCta
              text={
                <>
                  Ready to turn a working product into a subscription platform? Our{" "}
                  <A href={SAAS_PATH}>SaaS product development</A> page explains how we approach tenancy, billing and
                  operations.
                </>
              }
              label="Explore SaaS development"
              href={SAAS_PATH}
            />
          </Section>

          {/* Roadmap */}
          <Section id="roadmap">
            <Header
              id="roadmap-heading"
              copy={{
                kicker: "Plan",
                title: "MVP to SaaS product roadmap: five stages and when to leave each one",
                lead: "Stages end when a question is answered, not on a date. The last column is the one to agree on before work starts.",
              }}
            />
            <Table caption="Roadmap from idea to scaled SaaS product" minWidth="min-w-[900px]" head={["Stage", "Goal", "What you build", "What to measure", "Leave when"]}>
              {ROADMAP.map((r) => (
                <tr key={r.stage}>
                  <th scope="row" className={rowHead}>{r.stage}</th>
                  <td className={td}>{r.goal}</td>
                  <td className={td}>{r.build}</td>
                  <td className={td}>{r.watch}</td>
                  <td className={td}>{r.exit}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <h3 className={h3}>Why small monthly churn is not small</h3>
            <p className={prose}>
              Monthly customer churn is the number of customers who leave in a month, divided by the number you had when it began. If
              you start with 40 and two leave, that is 5%. It sounds harmless, but it repeats. At 5% every month, only about 54% of
              today&rsquo;s customers would still be with you in a year (0.95 multiplied by itself twelve times). That is why
              retention comes before self-serve sign-up in this roadmap.
            </p>
            <p className={prose}>
              The people you need change too. Up to the pilot, one person who owns product decisions and a small team that can
              design, build and talk to users is often enough. Conversion adds three jobs that need a named owner, even if one person
              holds them all: who responds when production fails, who approves access to customer data, and who answers
              customers. Settle those before self-serve sign-up opens, not after the first incident.
            </p>
            <p className={prose}>
              Stopping is a valid result at stages one to three: an MVP that shows customers will not pay has done its job. From
              stage four, plan for upkeep as well as features, because patches and support become permanent work.
            </p>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "MVP to SaaS: frequently asked questions" }} />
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
                title: "What to do this week",
                lead: "Find your stage in the roadmap and write down what would let you leave it. If you already have a live MVP, go through the five code checks with whoever maintains it. If users own the data, changing that is your first project.",
              }}
            />
            <p className={prose}>
              If you would like a second opinion, tell us what the product does, who uses it and what is getting in the way. We
              can discuss whether the next step is an MVP, a conversion to SaaS, custom software for your own team or no new
              build at all.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={s.ctaPrimary}>
                Discuss your software product
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </Link>
              <Link href={CUSTOM_PATH} className={s.ctaSecondary}>
                See custom software development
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

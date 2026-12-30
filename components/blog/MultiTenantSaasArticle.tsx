// Blog article: How to build a multi-tenant SaaS application
// (/blogs/how-to-build-multi-tenant-saas-application).
//
// A dedicated component rather than the generic markdown blog template, for
// the same reasons as CustomVsOffTheShelfArticle. The post is still registered
// in content/blogs.ts for the blog index, sitemap and "More articles" lists.
//
// Keyword ownership: this post targets "how to build a multi-tenant SaaS
// application". These stay with other pages:
//   "multi-tenant SaaS architecture"   /resources/architecture/multi-tenant-saas-architecture
//   "SaaS development company"         /software-development/saas-development
//   "MVP to SaaS", tenancy migration   /blogs/mvp-to-saas
// Research and audit: docs/SEO-BLOG-MULTI-TENANT-SAAS-2026-12.md
//
// Claims policy: no client names, results, statistics, prices or timelines.
// The shift-planning product is an illustration. The SQL was run as published
// on PostgreSQL 19 (PGlite); rerun it if you change it. The row-level security
// figures (view leak, index) were measured there with 200,000 generated shifts
// for 500 customers, 400 each, read by a role that does not own the table.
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

export const ARTICLE_PATH = "/blogs/how-to-build-multi-tenant-saas-application";
const SAAS_PATH = "/software-development/saas-development";
const BACKEND_PATH = "/web-development/backend-development";
const ARCH_PATH = "/software-development/software-architecture-consulting";

const TITLE = "How to Build a Multi-Tenant SaaS Application: 10 Steps";
const DESCRIPTION =
  "Choose a tenancy model, isolate each customer's data and prove it with tests. Includes PostgreSQL code, a table design and an isolation checklist.";
const H1 = "How to Build a Multi-Tenant SaaS Application: Architecture for Many Customers";
export const PUBLISHED = "2026-12-29";
const MODIFIED = "2026-12-29";
const READ_TIME = "26 min read";

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blogs" },
  { name: "Build a Multi-Tenant SaaS Application", path: ARTICLE_PATH },
];

const TOC: TocItem[] = [
  { id: "what", label: "What it is" },
  { id: "how", label: "How it works" },
  { id: "single", label: "Single vs multi-tenant" },
  { id: "models", label: "Database models" },
  { id: "choose", label: "Choosing a model" },
  { id: "security", label: "Preventing data leaks" },
  { id: "backend", label: "Backend design" },
  { id: "performance", label: "Scaling fairly" },
  { id: "lifecycle", label: "Onboarding and leaving" },
  { id: "customization", label: "Customization" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "roadmap", label: "10-step roadmap" },
  { id: "faq", label: "FAQs" },
  { id: "help", label: "When to get help" },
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

const TENANCY: { q: string; single: string; multi: string }[] = [
  { q: "Infrastructure", single: "A separate copy of the software for each customer", multi: "One system shared by all customers" },
  { q: "Data isolation", single: "Separate by default: each customer has its own copy and data", multi: "Enforced by your code and database rules" },
  { q: "Releases", single: "Rolled out to every copy; versions drift apart", multi: "One release reaches everyone" },
  { q: "Maintenance", single: "Grows with every customer you add", multi: "Mostly constant, with more care per change" },
  { q: "Cost structure", single: "High per customer, easy to attribute", multi: "Low per customer, harder to attribute" },
  { q: "Scaling", single: "Customers rarely slow each other down", multi: "Capacity is shared, so usage must be controlled" },
  { q: "Customization", single: "Anything is possible, which is the danger", multi: "Settings and options, not separate code" },
  { q: "A serious mistake", single: "A data mix-up usually stays with one customer; a bad release can still reach all", multi: "Can affect everyone at once" },
  { q: "Suits", single: "A few large customers with strict demands", multi: "Many customers with similar needs" },
];

const IDENTIFY: { method: string; good: string; proof: string }[] = [
  { method: "Organization in the path (/cafe-luna/shifts)", good: "The simplest start: links show where you are", proof: "No. Check membership on every request" },
  { method: "Subdomain (cafe-luna.example.com)", good: "Branding, and sending people to the right sign-in page", proof: "No. Anyone can type it" },
  { method: "Custom domain", good: "Customers who want their own address", proof: "No. Also confirm that the customer controls the domain before you connect it" },
  { method: "Active organization in the session", good: "People who switch between organizations", proof: "Yes, if the server set it after checking membership and still notices when a member is removed" },
  { method: "API key", good: "Programs and integrations", proof: "Yes, for the one organization it was issued to. Limit its permissions and store it so it cannot be read back" },
];

const BUY: { part: string; advice: string; watch: string }[] = [
  { part: "Sign-in and company single sign-on", advice: "Usually buy, or use a proven library", watch: "How organizations and roles map to yours, and what happens to the fee as customers grow" },
  { part: "Payments and invoices", advice: "Buy", watch: "Keep your own record of what each customer may use" },
  { part: "Tenant isolation in your data", advice: "Build", watch: "It depends on your tables, so no provider can do all of it for you" },
  { part: "Roles and permissions", advice: "Often build, on a library", watch: "Rules about records, such as \u201conly their own location\u201d, live in your data" },
  { part: "Logs, queues, email and file storage", advice: "Buy or use managed services", watch: "Send the tenant ID with each item, and check that one customer can be deleted" },
];

const MODELS: { q: string; pooled: string; schema: string; dedicated: string }[] = [
  { q: "How it works", pooled: "All customers share tables; each row carries a tenant ID", schema: "One database; each customer has its own set of tables", dedicated: "Each customer has its own database" },
  { q: "Main advantage", pooled: "Cheapest to run and simplest to update", schema: "Clearer separation without a server for each customer", dedicated: "Strongest separation, with its own performance and location" },
  { q: "Main limitation", pooled: "Every query must be limited to one customer", schema: "Thousands of table sets become slow to manage", dedicated: "Cost and automation grow with each customer" },
  { q: "Security", pooled: "Depends on code, so add row-level security", schema: "A request can still be pointed at the wrong schema", dedicated: "Separate credentials are possible; routing mistakes still happen" },
  { q: "Day-to-day work", pooled: "One system to watch", schema: "One server, many copies of each table", dedicated: "Automated creation, patching and monitoring are essential" },
  { q: "Changing the data structure", pooled: "Once", schema: "Once per customer; some may fail halfway", dedicated: "Once per customer, usually in waves" },
  { q: "Restoring one customer", pooled: "Hardest: restore a copy, then pick out their rows from every table", schema: "Moderate: restore a copy, then bring back their set of tables", dedicated: "Simplest: nobody else is affected, though newer changes still need care" },
  { q: "Often fits", pooled: "Many small and medium customers", schema: "Tens or hundreds of customers who want separation", dedicated: "Large or regulated customers who pay for it" },
];

const FACTORS: { factor: string; ask: string; shared: string; dedicated: string }[] = [
  { factor: "Number of customers", ask: "How many in three years, and how similar?", shared: "Hundreds or more, with similar needs", dedicated: "A few dozen large ones" },
  { factor: "Data and security demands", ask: "What would a leak do to them, and what do their security questionnaires require?", shared: "Ordinary business data; proof of controls and testing", dedicated: "Health, financial or confidential records; their own encryption keys or network" },
  { factor: "Compliance", ask: "Do contracts or laws fix where data lives?", shared: "One region is acceptable", dedicated: "A named country, or physical separation" },
  { factor: "Budget", ask: "What can each customer's price support?", shared: "Low price per customer", dedicated: "A price that covers its own infrastructure" },
  { factor: "Performance", ask: "How uneven is the workload?", shared: "Similar, predictable use", dedicated: "Very heavy jobs, or a contractual response time" },
  { factor: "Special requirements", ask: "Do they need their own restore point or release timing?", shared: "No", dedicated: "Yes, in writing" },
  { factor: "Your operations", ask: "Can you create and update databases without manual work?", shared: "Not yet", dedicated: "Yes, and it is tested" },
];

const PROFILES: { who: string; start: string; watch: string }[] = [
  { who: "Small or new product", start: "Shared tables with row-level security", watch: "Do not build infrastructure for customers you do not have" },
  { who: "Growing B2B platform", start: "Shared tables, with usage limits and monitoring by customer", watch: "The first customer who is far larger than the rest" },
  { who: "Enterprise customers", start: "Shared application, dedicated database for those who need it", watch: "Contract promises that engineering has not agreed to" },
  { who: "Highly regulated data", start: "Dedicated databases, or separate deployments by region", watch: "Ask a compliance adviser what is required; separation alone does not make you compliant" },
  { who: "Customer demands its own infrastructure", start: "A separate copy of the standard product", watch: "The copy must run the same version, or you now maintain two products" },
];

const LEAK = `-- Returns the shift, whoever it belongs to
SELECT * FROM shifts WHERE id = $1;

-- Returns it only if it belongs to the current customer
SELECT * FROM shifts WHERE id = $1 AND tenant_id = $2;`;

const RLS = `ALTER TABLE shifts ENABLE ROW LEVEL SECURITY;
CREATE POLICY own_tenant ON shifts
  USING (tenant_id = current_setting('app.tenant_id')::uuid);

-- In every request, inside one transaction:
BEGIN;
SELECT set_config('app.tenant_id', $1, true);
SELECT * FROM shifts WHERE id = $2;
COMMIT;`;

const ISOLATION_TEST = `BEGIN;
SET LOCAL ROLE app_user;  -- the role your application uses
SELECT set_config('app.tenant_id', :'tenant_a', true);

-- Expect 0 rows
SELECT count(*) FROM shifts WHERE tenant_id = :'tenant_b';

-- Expect UPDATE 0 and DELETE 0
UPDATE shifts SET starts_at = now() WHERE tenant_id = :'tenant_b';
DELETE FROM shifts WHERE tenant_id = :'tenant_b';

-- Expect an error: violates row-level security policy
INSERT INTO shifts (id, tenant_id, employee_id, starts_at)
VALUES (gen_random_uuid(), :'tenant_b', :'employee_b', now());
ROLLBACK;

-- Expect no rows, apart from exceptions you have written down
SELECT c.oid::regclass AS unprotected_table
FROM pg_class c
JOIN pg_attribute a ON a.attrelid = c.oid
WHERE c.relkind IN ('r', 'p')
  AND a.attname = 'tenant_id' AND NOT a.attisdropped
  AND NOT c.relrowsecurity;`;

const TABLES = `-- Plans, settings and audit entries are left out here
CREATE TABLE organizations (
  id     uuid PRIMARY KEY,
  name   text NOT NULL,
  status text NOT NULL
);
CREATE TABLE users (
  id    uuid PRIMARY KEY,
  email text NOT NULL UNIQUE
);

-- One person, many organizations, one role in each
CREATE TABLE memberships (
  tenant_id uuid REFERENCES organizations,
  user_id   uuid REFERENCES users,
  role      text NOT NULL,
  PRIMARY KEY (tenant_id, user_id)
);

-- Badge numbers are unique for each customer, not for everyone
CREATE TABLE employees (
  id        uuid PRIMARY KEY,
  tenant_id uuid NOT NULL REFERENCES organizations,
  badge     text NOT NULL,
  UNIQUE (tenant_id, badge),
  UNIQUE (tenant_id, id)
);

-- A shift can only link to an employee of the same customer
CREATE TABLE shifts (
  id          uuid PRIMARY KEY,
  tenant_id   uuid NOT NULL REFERENCES organizations,
  employee_id uuid NOT NULL,
  starts_at   timestamptz NOT NULL,
  FOREIGN KEY (tenant_id, employee_id)
    REFERENCES employees (tenant_id, id)
);
CREATE INDEX ON shifts (tenant_id, starts_at);`;

const CONTEXT = `user       = the person in the signed-in session
requested  = the organization in the address or menu
membership = find active membership(user, requested)

if there is no membership: refuse
if the organization is not active: refuse

context = { user, tenant, role, plan }   // all from the server
check that this role and plan allow the action
run the request with this context`;

const CHECKS: { area: string; rule: string; test: string }[] = [
  { area: "Database", rule: "Queries are limited by a shared data layer, with row-level security behind it", test: "Request customer B's record as customer A, for reading, changing and deleting" },
  { area: "API", rule: "Every record ID in a request is checked against the current customer", test: "Swap IDs in the address, the body and nested records" },
  { area: "Sessions", rule: "Removing a membership takes effect at once, on every device", test: "Remove a user while they are signed in, then repeat their last request" },
  { area: "Roles", rule: "A role applies inside one organization only", test: "Use an administrator of A as an ordinary member of B" },
  { area: "Cache", rule: "The tenant ID is part of every key for customer data", test: "Load the same page as A, then as B: B must see only its own data" },
  { area: "Search", rule: "The customer filter is added by the server, never by the browser", test: "Search in A for a word that exists only in B" },
  { area: "Files", rule: "Paths include the tenant; download links are short-lived and issued after a check", test: "Open A's file link while signed in as B, and again after it expires" },
  { area: "Background jobs", rule: "Each job carries its tenant and checks it again before running", test: "Queue a job without a tenant: it must stop, not run for everyone" },
  { area: "Exports and emails", rule: "The recipient is checked when it is sent, not only when it was scheduled", test: "Remove a recipient before a scheduled report goes out" },
  { area: "Support access", rule: "Staff open one customer at a time, for a stated reason, with a time limit", test: "Open a customer as staff: the visit must appear in that customer's audit log" },
  { area: "Company sign-in", rule: "A sign-in service is accepted only for the company that connected it", test: "Use company A's sign-in service to enter B" },
  { area: "Audit log", rule: "Administrators read their own entries; nobody edits them in the application", test: "Read B's entries as an administrator of A, then try to change one of A's" },
  { area: "Encryption", rule: "Data is encrypted in transit and at rest; separate keys where a contract asks for them", test: "Review who can use each key, and confirm that backups are covered" },
];

const NOISY: { symptom: string; cause: string; response: string }[] = [
  { symptom: "Everyone is slow on Sunday evening", cause: "One customer's payroll export reads a year of shifts", response: "Move it to a queue, and limit how many exports one customer can run at once" },
  { symptom: "Small customers wait hours for a short job", cause: "One customer has queued ten thousand jobs ahead of them", response: "Take jobs from each customer in turn, instead of strictly in order of arrival" },
  { symptom: "The API returns errors at random", cause: "A customer's faulty script calls it in a loop", response: "Limit requests per customer, and tell them which limit they reached" },
  { symptom: "New connections to the database fail", cause: "More application servers opened more connections", response: "Share connections through a pool, with a ceiling for each service" },
  { symptom: "Queries are quick for most, slow for one", cause: "Indexes do not begin with the tenant, or one customer holds most of the rows", response: "Index by tenant first; then consider moving that customer" },
  { symptom: "Costs rise faster than revenue", cause: "A few customers on a cheap plan use most of the storage", response: "Measure usage by customer, then adjust limits or plans" },
];

const LIFECYCLE: { stage: string; does: string; forgotten: string }[] = [
  { stage: "Sign-up", does: "Create the organization, its first administrator and default settings in one step", forgotten: "A half-created customer when a step fails. Make each step safe to repeat" },
  { stage: "Invitations", does: "Link a person to the organization with a role, after they accept", forgotten: "Invitations that never expire, or can be used by a different person" },
  { stage: "Daily management", does: "Let customers add and remove people and change roles themselves", forgotten: "Removing the last administrator, which locks the customer out" },
  { stage: "Plan changes", does: "Turn features and limits on or off from the subscription", forgotten: "What happens to data above the new limit after a downgrade" },
  { stage: "Suspension", does: "Stop new activity, keep the data and tell the administrators", forgotten: "Scheduled jobs, API keys and integrations that carry on" },
  { stage: "Leaving", does: "Offer an export, close access, then delete after the agreed period", forgotten: "Files, search indexes, logs and backups. State how long backups keep the data" },
];

const CUSTOM: { need: string; use: string; example: string }[] = [
  { need: "A different value", use: "A tenant setting", example: "The working week starts on Sunday" },
  { need: "A paid feature", use: "An entitlement from the plan", example: "Payroll export on the higher plan" },
  { need: "A gradual release", use: "A temporary feature flag", example: "The new calendar for ten customers first" },
  { need: "Different access", use: "Custom roles built from standard permissions", example: "A shift lead who can swap shifts but not see pay" },
  { need: "Extra information", use: "Custom fields with a type and a limit", example: "Uniform size on the employee record" },
  { need: "A different process", use: "Webhooks and an API", example: "Approved hours sent to the customer's payroll system" },
];

const MISTAKES: { mistake: string; result: string; prevention: string }[] = [
  { mistake: "One organization ID stored on the user", result: "Nobody can belong to two customers without a second account", prevention: "Keep memberships in their own table from the start" },
  { mistake: "Testing only that people can see their own data", result: "Leaks pass every test", prevention: "Write tests that try to reach another customer's data and must fail" },
  { mistake: "Monitoring only the overall average", result: "The dashboard is green while your largest customer cannot work", prevention: "Record errors, speed and usage by customer" },
  { mistake: "Assuming a backup means you can restore one customer", result: "A customer's accidental deletion becomes a week of manual work", prevention: "Rehearse restoring one customer beside the live system" },
  { mistake: "Building for a thousand customers before the tenth", result: "Time and money spent on problems you do not have", prevention: "Keep the tenant ID and tests; postpone the rest" },
  { mistake: "Promising separation before it exists", result: "A signed contract you cannot meet", prevention: "Agree on a price and a tested route to dedicated databases first" },
];

const STEPS: { step: string; body: string; output: string }[] = [
  { step: "Define the tenant boundary", body: "Decide what one customer is, and what happens with branches, groups and resellers.", output: "The hardest real customer you know fits the definition" },
  { step: "Model identity and membership", body: "Separate people, organizations and the links between them.", output: "One person can hold different roles in two organizations" },
  { step: "Choose the isolation model", body: "Use the framework above, and write down what would change your mind.", output: "A recorded decision with its trigger for review" },
  { step: "Design tenant-aware services", body: "Set the customer once, at the entrance, and pass it to everything that follows.", output: "Code without a tenant fails instead of guessing" },
  { step: "Secure data access", body: "Add the shared data layer, then row-level security.", output: "With the filter removed on purpose, a query still returns only the current customer's rows" },
  { step: "Add settings and plans", body: "Store settings, limits and entitlements as data.", output: "A plan can change without a release" },
  { step: "Build onboarding", body: "Automate sign-up, invitations and first steps.", output: "A new customer starts without anyone's help" },
  { step: "Add monitoring and limits", body: "Measure and limit usage by customer.", output: "You can say who caused yesterday's slow hour" },
  { step: "Test isolation", body: "Extend the tests from step 5 to the whole checklist, and hire an outside tester before larger customers ask.", output: "Every cross-customer attempt fails, on every release" },
  { step: "Prepare for growth", body: "Rehearse moving one customer to a dedicated database.", output: "A test customer moved, checked and moved back" },
];

const FAQS = [
  {
    question: "Is multi-tenant architecture secure?",
    answer:
      "It can be, but sharing makes the design carry more weight. Separate systems usually keep a data mistake within one customer. In a shared system, code and database rules must contain it, so they need two layers and constant testing. No model is safe by default: a dedicated database can still be opened with the wrong connection.",
  },
  {
    question: "Which database is best for a multi-tenant SaaS application?",
    answer:
      "A mature relational database suits most business products. PostgreSQL and SQL Server both offer row-level security, which helps with shared tables. The brand matters less than your team's experience, tested restores and a clear way to move one customer out.",
  },
  {
    question: "Can one user belong to multiple tenants?",
    answer:
      "Yes, if membership is stored separately from the user. The person signs in once and chooses an organization, and their role depends on the one that is active. Show its name clearly on every screen, because working in the wrong organization is a common and costly mistake.",
  },
  {
    question: "How do you handle billing in a multi-tenant application?",
    answer:
      "Attach the subscription to the organization, not to a person, and store what each customer may use separately from the plan name. If you charge by usage, record it by tenant from the first day, because it is hard to reconstruct later. Our MVP to SaaS guide lists [what each billing state should allow](/blogs/mvp-to-saas#billing-states).",
  },
  {
    question: "Can we move from a shared database to dedicated databases later?",
    answer:
      "Yes, and one customer at a time is the safest way. Copy their data, keep the copy in step, compare totals and sample records, then pause changes briefly and switch. It is far easier if every row already carries a tenant ID and IDs are unique across all customers.",
  },
  {
    question: "Can we turn existing single-customer software into multi-tenant SaaS?",
    answer:
      "Often. Add an organization to every record, separate people from memberships, and replace fixed settings with stored ones. Our MVP to SaaS guide has the [migration steps and SQL for a live product](/blogs/mvp-to-saas#migration).",
  },
];

const RELATED_READING: LinkItem[] = [
  { label: "MVP to SaaS: turning an MVP into a product", href: "/blogs/mvp-to-saas" },
  { label: "Web application performance optimization", href: "/blogs/web-application-performance-optimization" },
  { label: "API-first development for web apps", href: "/blogs/api-first-development" },
  { label: "Multi-tenant SaaS architecture: a short summary", href: "/resources/architecture/multi-tenant-saas-architecture" },
  { label: "SOC 2 for SaaS companies", href: "/resources/security-compliance/soc-2-compliance-for-saas" },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "SaaS development", href: SAAS_PATH },
  { label: "Backend development", href: BACKEND_PATH },
  { label: "Software architecture consulting", href: ARCH_PATH },
  { label: "Enterprise software development", href: "/software-development/enterprise-software-development" },
  { label: "Custom software development", href: "/software-development/custom-software-development" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const multiTenantMetadata: Metadata = {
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
    tags: ["Multi-tenancy", "SaaS architecture", "Tenant isolation", "Database design", "Application security"],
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
        articleSection: "Software Development",
        keywords: ["how to build a multi-tenant SaaS application", "tenant isolation", "multi-tenant database design", "single-tenant vs multi-tenant", "row-level security"],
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
  return <p className="mt-8 -mb-7 text-xs text-white/50 md:hidden">Scroll the table sideways to see all columns.</p>;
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

function CodeBlock({ title, code }: { title: string; code: string }) {
  return (
    <div className={`${s.cardBase} min-w-0 p-5`}>
      <p className="text-sm font-medium text-white/85">{title}</p>
      <pre
        tabIndex={0}
        role="region"
        aria-label={title}
        className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 font-mono text-[13px] leading-relaxed text-cyan-50/85"
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}

/** One row of the architecture diagram: a layer and the boxes inside it. */
function Layer({ name, boxes, accent = false }: { name: string; boxes: [string, string][]; accent?: boolean }) {
  return (
    <li className={`rounded-2xl border p-4 md:p-5 ${accent ? "border-cyan-300/50 bg-cyan-400/[0.07]" : "border-white/10 bg-white/[0.02]"}`}>
      <p className={`text-xs font-medium uppercase tracking-[0.14em] ${accent ? "text-cyan-200" : "text-white/60"}`}>{name}</p>
      <ul className="mt-3 grid gap-2 sm:auto-cols-fr sm:grid-flow-col">
        {boxes.map(([title, note]) => (
          <li key={title} className="rounded-xl border border-white/10 bg-black/40 px-4 py-3">
            <p className="text-sm font-medium text-white/90">{title}</p>
            <p className="mt-0.5 text-sm text-white/60">{note}</p>
          </li>
        ))}
      </ul>
    </li>
  );
}

function Link2({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-center gap-3 pl-6 text-sm text-white/60">
      <span aria-hidden="true" className="text-cyan-300/80">↓</span>
      {children}
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function MultiTenantSaasArticle() {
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
          <p className={s.eyebrow}>Blog · SaaS architecture</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight md:text-[3.2rem]">{H1}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-white/65">
            Imagine that your tenth customer signs up without any help. Your eleventh asks for its own database, its own rules and proof that
            nobody else can see its data. Learning how to build a multi-tenant SaaS application means preparing for both: sharing
            enough to stay affordable, and separating enough to be trusted. This guide shows how to make that choice, how to
            protect each customer&rsquo;s data and what to test before you rely on it.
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
                <><strong className={strong}>Start with shared tables</strong> unless a contract, a law or the sensitivity of the data says otherwise.</>,
                <><strong className={strong}>Work out the customer on the server,</strong> from the signed-in person&rsquo;s membership, on every request.</>,
                <><strong className={strong}>Protect data twice:</strong> in one shared data layer and again in the database.</>,
                <><strong className={strong}>Limit and measure usage by customer,</strong> so that one cannot slow down the rest.</>,
                <><strong className={strong}>Keep a way out,</strong> and test it before you promise a customer its own database.</>,
                <><strong className={strong}>Converting a live product?</strong> Read <A href="/blogs/mvp-to-saas">MVP to SaaS</A> first. It covers the order of work and moving existing data.</>,
              ]}
            />
          </aside>

          {/* What */}
          <Section id="what">
            <Header
              id="what-heading"
              copy={{
                kicker: "Definition",
                title: "What is a multi-tenant SaaS application?",
                lead: "It is one running product that serves many customer organizations, each of which sees only its own people, data and settings. Each of those organizations is a tenant.",
              }}
            />
            <Example title="A shift-planning product with three very different customers">
              <p>
                Imagine software for planning staff shifts. Two hundred independent cafés use it, with about ten employees each. A
                restaurant chain uses it for forty locations and exports payroll every Sunday night. Now a hospital group wants to
                buy, and its security team has sent a long questionnaire. All three use the same product. They do not need the same
                architecture, and that is the problem this guide works through.
              </p>
            </Example>
            <p className={prose}>
              Having many user accounts does not make a product multi-tenant. In a shopping site, each person&rsquo;s data stands
              alone. In a business product, people share data with colleagues, hold different roles and come and go, while the
              organization remains the customer. That is why the organization, not the user, must own the data.
            </p>
            <p className={prose}>
              The decision reaches beyond engineering. It sets your cost to serve each customer, how quickly you can release, which
              buyers you can accept and how bad a mistake can be.
            </p>
          </Section>

          {/* How */}
          <Section id="how">
            <Header
              id="how-heading"
              copy={{
                kicker: "The moving parts",
                title: "How does a multi-tenant application work?",
                lead: "The server establishes which customer a request is for once, at the entrance. Every part that follows receives that answer and works only within it.",
              }}
            />
            <figure className="mt-10">
              <ol aria-label="Layers of a multi-tenant application, from sign-in down to storage" className="grid gap-3">
                <Layer name="People" boxes={[["Café manager", "Member of one tenant"], ["Area manager", "Member of two tenants"], ["Your support staff", "Limited, logged access"]]} />
                <Link2>Sign-in proves who the person is</Link2>
                <Layer accent name="Tenant check" boxes={[["Organization", "Active, and are they a member?"], ["Role", "What may they do here?"], ["Plan", "What has this customer bought?"]]} />
                <Link2>A verified tenant travels with the request</Link2>
                <Layer name="Application" boxes={[["Business logic", "Shifts, approvals, pay rules"], ["Organization settings", "Members, roles, plan"], ["Jobs and monitoring", "Exports, usage, errors by tenant"]]} />
                <Link2>Every read and write is limited to that tenant</Link2>
                <Layer name="Storage" boxes={[["Database", "Shared or dedicated"], ["Files", "Path for each tenant"], ["Cache and search", "Tenant in every key"]]} />
              </ol>
              <figcaption className="mt-3 max-w-3xl text-sm text-white/55">
                One check at the entrance, then the same tenant all the way down. Leaks usually happen where a part loses track of
                it.
              </figcaption>
            </figure>
            <p className={prose}>
              Two questions are often confused. Authentication asks who someone is. Tenant authorization asks whether they belong
              to this organization and what they may do in it. A correct password answers only the first.
            </p>
            <h3 className={h3}>How does the application know which tenant a request is for?</h3>
            <p className={prose}>
              Usually from the address, the session or an API key. Most products combine two: something that selects the organization, and
              something that proves the person or program may use it.
            </p>
            <ScrollHint />
            <Table caption="Ways to identify the tenant of a request" minWidth="min-w-[680px]" head={["Method", "Good for", "Does it prove access?"]}>
              {IDENTIFY.map((r) => (
                <tr key={r.method}>
                  <th scope="row" className={rowHead}>{r.method}</th>
                  <td className={td}>{r.good}</td>
                  <td className={td}>{r.proof}</td>
                </tr>
              ))}
            </Table>
            <h3 className={h3}>The part customers never see: the control plane</h3>
            <p className={prose}>
              The control plane is the set of tools that manage tenants: creating, configuring, suspending, measuring and removing
              them. Your product is what customers use; the control plane is how you run it. Microsoft notes that with{" "}
              <X href="https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/control-planes">
                fewer than ten tenants
              </X>{" "}
              you may manage with manual steps, provided you document them and keep one central list of tenants. If customers sign up
              on their own, you need a basic version early. Protect it more strictly than the product, because it can reach everyone.
            </p>
          </Section>

          {/* Single vs multi-tenant */}
          <Section id="single">
            <Header
              id="single-heading"
              copy={{
                kicker: "The first choice",
                title: "Single-tenant vs multi-tenant: which should you build?",
                lead: "Build multi-tenant if you expect many customers with similar needs. Build single-tenant if you will have a few, each paying for its own environment. Many products end up with both.",
              }}
            />
            <ScrollHint />
            <Table caption="Single-tenant compared with multi-tenant SaaS" minWidth="min-w-[640px]" head={["Question", "Single-tenant", "Multi-tenant"]}>
              {TENANCY.map((r) => (
                <tr key={r.q}>
                  <th scope="row" className={rowHead}>{r.q}</th>
                  <td className={td}>{r.single}</td>
                  <td className={td}>{r.multi}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              Microsoft&rsquo;s architecture guidance describes isolation as{" "}
              <X href="https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/tenancy-models">
                a spectrum
              </X>
              , not a switch. Most of the practical choices lie between the two ends. Common hybrids are:
            </p>
            <List
              items={[
                <><strong className={strong}>Shared application, separate databases.</strong> One release for everyone, with stored data kept apart.</>,
                <><strong className={strong}>Shared for most, dedicated for a few.</strong> Small customers share; the largest pay for their own database.</>,
                <><strong className={strong}>Groups of customers.</strong> Several complete copies of the system, each serving many customers, often one per region.</>,
              ]}
            />
            <p className={prose}>
              Each adds something to operate, so begin with shared tables and add a hybrid only when a customer or your scale
              requires it. Whichever you choose, every customer should run the same code.
            </p>
          </Section>

          {/* Models */}
          <Section id="models">
            <Header
              id="models-heading"
              copy={{
                kicker: "Where the data lives",
                title: "Three multi-tenant database models compared",
                lead: "Customers can share tables, share a database with separate tables, or have a database each. The more you separate, the smaller a mistake becomes and the more there is to run.",
              }}
            />
            <ScrollHint />
            <Table caption="Shared tables, separate schemas and separate databases compared" minWidth="min-w-[820px]" head={["", "Shared tables", "Schema per tenant", "Database per tenant"]}>
              {MODELS.map((r) => (
                <tr key={r.q}>
                  <th scope="row" className={rowHead}>{r.q}</th>
                  <td className={td}>{r.pooled}</td>
                  <td className={td}>{r.schema}</td>
                  <td className={td}>{r.dedicated}</td>
                </tr>
              ))}
            </Table>
            <h3 className={h3}>Can you restore one customer&rsquo;s data?</h3>
            <p className={prose}>
              Suppose the restaurant chain deletes next month&rsquo;s schedule by accident and wants yesterday&rsquo;s back. With
              its own database, you can go back without touching any other customer, but the chain would lose today&rsquo;s work
              too. The usual answer is to restore yesterday&rsquo;s copy beside the live one and bring back only the deleted
              schedule. With shared tables you must do the same, and also pick one customer&rsquo;s rows out of everyone&rsquo;s. As{" "}
              <X href="https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/storage-data">
                Microsoft&rsquo;s storage guidance
              </X>{" "}
              notes, you may have to restore a separate copy and recover that customer&rsquo;s data from it.
            </p>
            <p className={prose}>
              That is manageable if you have practiced it. It also shows why everyday mistakes deserve their own answer, such as an
              undo option or a recycle bin, that needs no database restore at all.
            </p>
            <h3 className={h3}>When does schema per tenant make sense?</h3>
            <p className={prose}>
              When you have a modest number of customers and a specific reason, such as easier exports or restores for each one. It
              looks like the sensible average, but everybody still shares one server, and every table must be updated once per
              customer. PlanetScale, which sells managed databases, estimates that it{" "}
              <X href="https://dev.to/planetscale/approaches-to-tenancy-in-postgres-2m83">
                likely won&rsquo;t scale beyond a few hundred tenants
              </X>
              , because the database&rsquo;s own catalog of tables becomes very large.
            </p>
          </Section>

          {/* Choose */}
          <Section id="choose">
            <Header
              id="choose-heading"
              copy={{
                kicker: "Decision framework",
                title: "How do you choose the right tenant isolation model?",
                lead: "Choose for each group of customers, not once for the whole product. Start with shared, and move a group toward dedicated only when one of these factors requires it.",
              }}
            />
            <ScrollHint />
            <Table caption="Seven factors for choosing between shared and dedicated tenant data" minWidth="min-w-[800px]" head={["Factor", "Ask", "Points to shared", "Points to dedicated"]}>
              {FACTORS.map((r) => (
                <tr key={r.factor}>
                  <th scope="row" className={rowHead}>{r.factor}</th>
                  <td className={td}>{r.ask}</td>
                  <td className={td}>{r.shared}</td>
                  <td className={td}>{r.dedicated}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>Read the results in this order:</p>
            <List
              items={[
                <><strong className={strong}>Requirements first.</strong> A law or contract that demands separation settles the matter for that customer, whatever the other rows say.</>,
                <><strong className={strong}>Then ability.</strong> If you cannot create and update databases automatically, a dedicated option is a promise to do manual work forever.</>,
                <><strong className={strong}>Then money.</strong> The customers who need separation should be on a plan that pays for it.</>,
                <><strong className={strong}>Preferences last.</strong> &ldquo;It feels safer&rdquo; is a reason to test isolation better, not to multiply databases.</>,
              ]}
            />
            <Example title="The three customers, decided">
              <p>
                The cafés share tables. So does the chain, with limits on its Sunday export and a note to review the decision if its
                share of the load keeps growing. The hospital group&rsquo;s contract requires its own encryption key and a separate
                restore point, so it gets a dedicated database, on a plan priced for it. All three use the same application and the
                same release.
              </p>
            </Example>
            <h3 className={h3}>Starting points by type of business</h3>
            <ScrollHint />
            <Table caption="Suggested starting architecture by type of SaaS business" minWidth="min-w-[660px]" head={["Situation", "Reasonable starting point", "Watch for"]}>
              {PROFILES.map((r) => (
                <tr key={r.who}>
                  <th scope="row" className={rowHead}>{r.who}</th>
                  <td className={td}>{r.start}</td>
                  <td className={td}>{r.watch}</td>
                </tr>
              ))}
            </Table>
            <InlineCta
              text={
                <>
                  Not sure which customers need separation? <A href={ARCH_PATH}>Software architecture consulting</A> can test the
                  choice against your contracts, costs and growth plans before you build on it.
                </>
              }
              label="Explore architecture consulting"
              href={ARCH_PATH}
            />
          </Section>

          {/* Security */}
          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Tenant isolation",
                title: "How do you prevent data leaks between tenants?",
                lead: "Decide the tenant on the server, limit every query to it in one shared place, add a second barrier in the database, and keep trying to break through both.",
              }}
            />
            <h3 className={h3}>How one missing condition exposes a customer</h3>
            <p className={prose}>
              A café manager opens a shift. The address contains its number. They change the number, and the server runs the first
              query below:
            </p>
            <div className="mt-6">
              <CodeBlock title="One condition separates a correct query from a data leak" code={LEAK} />
            </div>
            <p className={prose}>
              Nothing crashes and no alarm sounds. The query is valid, the person is signed in and the reply looks normal. It simply
              belongs to someone else. OWASP lists this family of mistakes,{" "}
              <X href="https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/">
                broken object level authorization
              </X>
              , first among API risks.
            </p>
            <h3 className={h3}>Never trust a tenant ID from the browser</h3>
            <p className={prose}>
              The browser may say which organization the person wants to open. That is a request, not proof. OWASP&rsquo;s{" "}
              <X href="https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html">
                multi-tenant security guidance
              </X>{" "}
              says to treat such identifiers as selectors only, and to check that the signed-in person may act in the tenant they
              selected. In outline:
            </p>
            <div className="mt-6">
              <CodeBlock title="Working out the tenant (simplified outline, not production code)" code={CONTEXT} />
            </div>
            <h3 className={h3}>Add a second barrier in the database</h3>
            <p className={prose}>
              With row-level security, the database itself hides rows that belong to other customers, even when a query forgets the
              condition. This is the PostgreSQL version:
            </p>
            <div className="mt-6">
              <CodeBlock title="PostgreSQL row-level security for one table" code={RLS} />
            </div>
            <List
              items={[
                "If no tenant is set, the query fails instead of returning everything. That is what you want.",
                <>It is skipped for superusers, for roles with the BYPASSRLS attribute and normally for the table&rsquo;s owner, according to the <X href="https://www.postgresql.org/docs/current/ddl-rowsecurity.html">PostgreSQL documentation</X>. Connect the application as an ordinary role that is none of these.</>,
                "The same rule blocks saving a row under another customer. It does not cover uniqueness checks or links between tables, so include the tenant in both. A badge number should be unique per customer, and a shift should link only to an employee of the same customer.",
                <>The final <code className="text-cyan-100/90">true</code> keeps the setting inside one transaction. Without it, a shared connection could carry one customer&rsquo;s identity into the next request.</>,
                "It covers this database only. Files, caches, search and exports need their own rules.",
              ]}
            />
            <h3 className={h3}>What we measured: a view that ignored the policy</h3>
            <p className={prose}>
              We put this policy on a test table of 200,000 generated shifts for 500 customers in PostgreSQL 19 (the embedded PGlite
              version) and connected as an ordinary role. Reading the table returned the customer&rsquo;s 400 shifts. Reading the
              same table through a simple view, created by the table&rsquo;s owner, returned all 200,000.
            </p>
            <p className={prose}>
              That is documented behavior, not a fault: by default a view applies{" "}
              <X href="https://www.postgresql.org/docs/current/sql-createview.html">the policies of the view&rsquo;s owner</X>. Create
              views with <code className="text-cyan-100/90">security_invoker = true</code>, and the same view returns 400 rows. Include
              every reporting view in your isolation tests.
            </p>
            <h3 className={h3}>Does row-level security slow queries down?</h3>
            <p className={prose}>
              A simple rule like this one costs little when an index starts with the tenant. In the same test, listing a
              customer&rsquo;s first 20 shifts examined all 200,000 rows without an index on{" "}
              <code className="text-cyan-100/90">(tenant_id, starts_at)</code> and 20 rows with it. Rules that look things up in other
              tables can cost far more, so check your slowest queries with the policy switched on. Some teams prefer to rely on the
              shared data layer alone, but then that layer is the only barrier.
            </p>
            <h3 className={h3}>Roles, company sign-in and audit records</h3>
            <p className={prose}>
              A role decides what someone may do, and a second rule decides to which records. &ldquo;Shift leads can edit
              shifts&rdquo; is a role. &ldquo;Only at their own location&rdquo; is a rule about records. Check both on the server,
              because hiding a button does not stop a request. For a full example, see the{" "}
              <A href="/blogs/enterprise-web-portal-development">permission matrix in our business portal guide</A>.
            </p>
            <p className={prose}>
              Larger customers usually want single sign-on: their staff use the company account, and the customer controls the
              password rules. Store the sign-in settings for each organization, and accept a company&rsquo;s sign-in service only
              for that company&rsquo;s own tenant. Ask, too, how people who leave are removed. Once the company
              disables the account, single sign-on stops the next sign-in, provided no separate password still works. Sessions
              already open and API keys must be ended separately.
            </p>
            <p className={prose}>
              Keep an audit log of sign-ins, role changes, exports, deletions and support visits. Each entry should say who did
              what, for which customer and when. Customers&rsquo; administrators should be able to read their own entries, and
              nobody should be able to edit them through the application.
            </p>
            <h3 className={h3}>Tenant isolation checklist, with a test for each layer</h3>
            <p className={prose}>
              Create two test customers, A and B, with similar data, and work through each row. Attempts to cross over must be
              refused or return nothing. Automate the tests you can and run them with every change. Repeat the reviews, such as who can use each key, on a schedule.
            </p>
            <ScrollHint />
            <Table caption="Tenant isolation checklist: the rule for each layer and how to test it" minWidth="min-w-[760px]" head={["Layer", "Rule", "How to test it"]}>
              {CHECKS.map((r) => (
                <tr key={r.area}>
                  <th scope="row" className={rowHead}>{r.area}</th>
                  <td className={td}>{r.rule}</td>
                  <td className={td}>{r.test}</td>
                </tr>
              ))}
            </Table>
            <h3 className={h3}>An isolation test you can copy</h3>
            <p className={prose}>
              Run this against a test database on every release, once for each table that holds customer data. The last query finds
              tables that somebody forgot to protect:
            </p>
            <div className="mt-6">
              <CodeBlock title="Tenant isolation test for one table (PostgreSQL)" code={ISOLATION_TEST} />
            </div>
            <p className={prose}>
              When we ran it on the table design below, with a policy on shifts only, the last query returned employees and
              memberships. This tests the database barrier. Test the API as well, by signing in as A and asking for B&rsquo;s IDs.
            </p>
            <p className={prose}>
              Encryption does not replace any of this. It protects stolen disks and intercepted traffic. When your own application
              asks for the wrong customer&rsquo;s record, the database decrypts it and hands it over.
            </p>
          </Section>

          {/* Backend */}
          <Section id="backend">
            <Header
              id="backend-heading"
              copy={{
                kicker: "Inside the application",
                title: "How should you design the backend for multi-tenancy?",
                lead: "Make the safe way the only convenient way. A developer adding a feature on a Friday afternoon should not need to remember anything about tenants to get it right.",
              }}
            />
            <List
              items={[
                <><strong className={strong}>Work out the tenant once per request, then pass it along</strong> to services, logs and jobs. If it is missing, stop. A background job has no signed-in person behind it, so it must carry the tenant itself and check again when it runs.</>,
                <><strong className={strong}>Give queries one door.</strong> A shared data layer adds the tenant condition automatically. Block direct database access elsewhere, and check for it in code review.</>,
                <><strong className={strong}>Make every ID unique across all customers.</strong> It costs little on day one, and it makes moving a customer possible later. Numbers people see, such as invoice 1042, can still restart for each customer.</>,
                <><strong className={strong}>Choose the database in one place.</strong> One small component decides which database serves which customer. Today every answer is the same. When the hospital group arrives, the application code barely changes, although updates, backups and monitoring still need work. It can also send a customer to a database in a required country, but location rules may cover backups, files, logs and staff access too. Check the exact requirement before promising it.</>,
                <><strong className={strong}>Keep errors silent about others.</strong> &ldquo;Not found&rdquo; is safer than &ldquo;belongs to another organization&rdquo;, which confirms that the record exists.</>,
                <><strong className={strong}>Label logs with the tenant,</strong> but leave out personal data, and control who can read them.</>,
                <><strong className={strong}>Change tables in small, compatible steps.</strong> One release reaches every customer, so add the new column, fill it in batches, switch, and only then remove the old one. The guide to <A href="/resources/software-engineering/zero-downtime-database-migrations">changing a database without downtime</A> explains the pattern.</>,
              ]}
            />
            <h3 className={h3}>The tables that make this possible</h3>
            <p className={prose}>
              A small set of tables carries most of the design. People and organizations are separate, a membership joins them,
              and the tenant is part of the rules that keep records unique and linked:
            </p>
            <div className="mt-6">
              <CodeBlock title="A minimal multi-tenant table design (PostgreSQL)" code={TABLES} />
            </div>
            <p className={prose}>
              With this design, the database accepts badge 7 at two different customers and refuses a second badge 7 at the same
              one. It also refuses a shift that points to another customer&rsquo;s employee, even if the application asks for it.
              Row-level security then goes on top, with a policy on every table that holds customer data. The earlier example
              protects only shifts, so employees needs its own. Memberships are read before a customer is chosen, so they need a
              different rule.
            </p>
            <p className={prose}>
              Work across customers does exist: billing runs, usage reports, your own support tools. Give it a separate, clearly
              named route with its own permissions and logging. This is the core of{" "}
              <A href={BACKEND_PATH}>backend development</A> for SaaS, and it is much easier to set up before the first hundred
              queries than after them.
            </p>
            <h3 className={h3}>What should you build, and what should you buy?</h3>
            <p className={prose}>
              Buy what is the same in every SaaS product. Build what depends on your own data and rules. Isolation is always
              partly yours, whichever provider you choose.
            </p>
            <ScrollHint />
            <Table caption="Build or buy: the common parts of a multi-tenant SaaS application" minWidth="min-w-[680px]" head={["Part", "Usual choice", "Watch for"]}>
              {BUY.map((r) => (
                <tr key={r.part}>
                  <th scope="row" className={rowHead}>{r.part}</th>
                  <td className={td}>{r.advice}</td>
                  <td className={td}>{r.watch}</td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Performance */}
          <Section id="performance">
            <Header
              id="performance-heading"
              copy={{
                kicker: "Fair sharing",
                title: "How do you scale a multi-tenant application?",
                lead: "Control how much any one customer can use before you add capacity. Otherwise the busiest customer simply fills the new servers too.",
              }}
            />
            <p className={prose}>
              Engineers call this the{" "}
              <X href="https://learn.microsoft.com/en-us/azure/architecture/antipatterns/noisy-neighbor/noisy-neighbor">
                noisy neighbor
              </X>{" "}
              problem: one customer&rsquo;s activity reduces performance for the others. It cannot be removed completely while
              resources are shared, but it can be contained.
            </p>
            <ScrollHint />
            <Table caption="Noisy neighbor symptoms, likely causes and responses" minWidth="min-w-[760px]" head={["What you notice", "Possible cause", "What to do"]}>
              {NOISY.map((r) => (
                <tr key={r.symptom}>
                  <th scope="row" className={rowHead}>{r.symptom}</th>
                  <td className={td}>{r.cause}</td>
                  <td className={td}>{r.response}</td>
                </tr>
              ))}
            </Table>
            <h3 className={h3}>A sensible order for scaling</h3>
            <p className={prose}>
              First, measure by customer, because an average hides both the one who suffers and the one who causes it. Next, fix the
              slowest queries and cache what rarely changes. Our guide to{" "}
              <A href="/blogs/web-application-performance-optimization">web application performance optimization</A> covers that
              step. Then set limits and move heavy work to queues. After that, run more
              copies of the application, which is simple if they keep no customer data in memory between requests. Only then divide
              the data: move the largest customer out, or place groups of customers in separate copies of the whole system, a
              pattern Microsoft calls{" "}
              <X href="https://learn.microsoft.com/en-us/azure/architecture/patterns/deployment-stamp">deployment stamps</X>.
            </p>
            <p className={prose}>
              Plan capacity from your largest customers&rsquo; busiest hour, not from the average customer multiplied by the number
              of customers. If payroll closes on the same day everywhere, all of your peaks arrive together.
            </p>
          </Section>

          {/* Lifecycle */}
          <Section id="lifecycle">
            <Header
              id="lifecycle-heading"
              copy={{
                kicker: "From sign-up to goodbye",
                title: "How should tenant onboarding and offboarding work?",
                lead: "Automatically, and with every stage designed before launch. Joining gets the attention because it brings revenue. Leaving is where forgotten data and open access remain.",
              }}
            />
            <ScrollHint />
            <Table caption="Stages in the life of a tenant and what is often forgotten" minWidth="min-w-[720px]" head={["Stage", "What should happen", "Often forgotten"]}>
              {LIFECYCLE.map((r) => (
                <tr key={r.stage}>
                  <th scope="row" className={rowHead}>{r.stage}</th>
                  <td className={td}>{r.does}</td>
                  <td className={td}>{r.forgotten}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              Keep suspension and deletion apart. Microsoft&rsquo;s{" "}
              <X href="https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/tenant-life-cycle">
                tenant life cycle guidance
              </X>{" "}
              advises against deleting data the moment a subscription is suspended or canceled, unless a contract or the law requires
              it. A failed card payment should never erase a restaurant&rsquo;s schedule.
            </p>
            <p className={prose}>
              Decide three things about export and deletion before the first customer asks. Which format will they receive? Common
              ones, such as CSV files with a description of each column, are more useful than a database copy. Include uploaded files. Who may request it?
              Usually an administrator, with a second confirmation for deletion. What must be kept? Invoices and some employment
              records may have legal retention periods, so take advice for each country you serve.
            </p>
          </Section>

          {/* Customization */}
          <Section id="customization">
            <Header
              id="customization-heading"
              copy={{
                kicker: "Saying yes safely",
                title: "How do you customize a SaaS product for each customer?",
                lead: "With settings, options and connections that every customer could use, never with a private copy of the code. The first private copy may win a contract. After a few, much of your time goes into keeping copies alive.",
              }}
            />
            <ScrollHint />
            <Table caption="Ways to customize a multi-tenant product without separate code" minWidth="min-w-[640px]" head={["The customer needs", "Use", "Example"]}>
              {CUSTOM.map((r) => (
                <tr key={r.need}>
                  <th scope="row" className={rowHead}>{r.need}</th>
                  <td className={td}>{r.use}</td>
                  <td className={td}>{r.example}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              When a request fits none of these rows, ask whether three other customers would use
              it. If so, build it for everyone and make it optional. If not, it may be a separate piece of{" "}
              <A href="/software-development/custom-software-development">custom software</A> that connects through your API.
            </p>
            <p className={prose}>
              Settings have a price as well. Every on/off option can double the combinations you might need to test, so remove the ones nobody
              uses, and delete feature flags when the release is complete.
            </p>
          </Section>

          {/* Mistakes */}
          <Section id="mistakes">
            <Header
              id="mistakes-heading"
              copy={{
                kicker: "Lessons to borrow",
                title: "Common multi-tenant architecture mistakes",
                lead: "Few of these show up in a demo. They appear with the second customer, the first large one or the first incident. The isolation checklist above covers the technical leaks, so these are the planning mistakes.",
              }}
            />
            <ScrollHint />
            <Table caption="Common multi-tenant mistakes, their consequences and how to prevent them" minWidth="min-w-[740px]" head={["Mistake", "What happens", "Prevention"]}>
              {MISTAKES.map((r) => (
                <tr key={r.mistake}>
                  <th scope="row" className={rowHead}>{r.mistake}</th>
                  <td className={td}>{r.result}</td>
                  <td className={td}>{r.prevention}</td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Roadmap */}
          <Section id="roadmap">
            <Header
              id="roadmap-heading"
              copy={{
                kicker: "Plan",
                title: "How to build a multi-tenant SaaS application in 10 steps",
                lead: "Steps 1, 2 and 5 are hard to add later, so do them properly even in a first release. The others can start small. Write the first cross-customer tests in step 5, not step 9. Step 10 can wait until a larger customer is in sight.",
              }}
            />
            <ol className="mt-10 grid gap-3 md:grid-cols-2">
              {STEPS.map((x, i) => (
                <li key={x.step} className={`${s.cardBase} flex gap-4 p-5`}>
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-xs text-cyan-200">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-medium text-white/90">{x.step}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/60">{x.body}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/60">
                      <span className="text-white/80">Check: </span>
                      {x.output}.
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Multi-tenant SaaS FAQs" }} />
            <div className="mt-10 max-w-3xl divide-y divide-white/5 overflow-hidden rounded-2xl border border-white/5">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          {/* Help */}
          <Section id="help">
            <Header
              id="help-heading"
              copy={{
                kicker: "Next steps",
                title: "When should you get specialist help?",
                lead: "When a wrong choice would be expensive to reverse. A capable team can build most of this. Outside experience is most useful at a few particular moments.",
              }}
            />
            <List
              items={[
                "You are about to choose a tenancy model and nobody on the team has run one in production.",
                "An existing single-customer system has to serve many, without stopping for those already using it.",
                <>A large buyer has sent security or data location requirements that your design does not meet. That is often where <A href="/software-development/enterprise-software-development">enterprise software</A> experience matters.</>,
                "One customer keeps slowing down the others and adding servers has not helped.",
                "You cannot show evidence that customers are unable to reach each other's data.",
              ]}
            />
            <p className={prose}>
              Our <A href={SAAS_PATH}>SaaS development</A> work covers the tenancy decision, the product around it and the tests that
              check isolation. If you already have a team, a review of the design may be all you need. Tell us how many customers you
              expect, how different they are and what the most demanding one requires.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={SAAS_PATH} className={s.ctaPrimary}>
                Explore SaaS development
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </Link>
              <Link href="/contact" className={s.ctaSecondary}>
                Discuss your SaaS product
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

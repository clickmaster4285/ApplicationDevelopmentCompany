// Blog article: enterprise web portal development
// (/blogs/enterprise-web-portal-development).
//
// A dedicated component, like DatabaseDesignArticle. The post is still
// registered in content/blogs.ts for the blog index, sitemap and "More
// articles" lists.
//
// Keyword ownership: this post targets "enterprise web portal development"
// (informational: how to plan, secure and connect a portal). These stay with
// other pages:
//   "enterprise web development" (services)  /web-development/enterprise-web-development
//   "customer portal development"            /solutions/customer-portal
//   "employee portal", "vendor portal"       /solutions/employee-portal, /solutions/vendor-portal
//   integration methods and data ownership   /blogs/enterprise-software-integration
//   tenant isolation                         /blogs/how-to-build-multi-tenant-saas-application
// Research and audit: docs/SEO-BLOG-ENTERPRISE-WEB-PORTAL-DEVELOPMENT-2026-12.md
//
// Claims policy: no client names, results, prices or timelines. The
// refrigeration supplier and its customers are invented and labelled so. The
// invoice, permission, approval and retry results come from a small test
// portal run on Node.js and SQLite in December 2026. Its source is in the docs
// file above. Rerun it when editing the rules or the matrix.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowDown, ArrowRight, ChevronRight } from "lucide-react";
import { canonicalUrl, SITE_URL } from "@/lib/site";
import { REPLY_TIME_HOURS } from "@/lib/company";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { OnThisPage, type TocItem } from "@/components/services/OnThisPage";
import { Header as SectionHeader, Section, th, wrap } from "@/components/services/ServicePageParts";
import { A, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";
import { PhoneCollapsible } from "@/components/blog/PhoneCollapsible";

export const ARTICLE_PATH = "/blogs/enterprise-web-portal-development";

const TITLE = "Enterprise Web Portal Development: A Practical Guide";
const DESCRIPTION =
  "Plan enterprise web portal development around real workflows: portal types, a permission matrix, architecture, ERP and CRM integration, and tested security.";
const H1 = "Enterprise Web Portal Development: How to Build Secure, Connected Business Portals";
const PUBLISHED = "2026-12-30";
const MODIFIED = "2026-12-30";
const READ_TIME =  "20 min read";

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blogs" },
  { name: "Enterprise Web Portal Development", path: ARTICLE_PATH },
];

const TOC: TocItem[] = [
  { id: "what", label: "What it is" },
  { id: "types", label: "Types of portals" },
  { id: "problems", label: "Problems they solve" },
  { id: "features", label: "Essential features" },
  { id: "roles", label: "Roles and permissions" },
  { id: "workflows", label: "Workflows" },
  { id: "architecture", label: "Architecture" },
  { id: "integration", label: "Integration" },
  { id: "security", label: "Security" },
  { id: "scale", label: "Building for growth" },
  { id: "choice", label: "Custom or ready-made" },
  { id: "process", label: "Development process" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "checklist", label: "Planning checklist" },
  { id: "next", label: "Final thoughts" },
];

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

const COMPARED: string[][] = [
  ["Public website", "Anyone", "The same pages for everyone", "Read, and perhaps send a form"],
  ["Standard web application", "Users of one tool", "Whatever that tool manages", "Complete one kind of task"],
  ["Internal dashboard", "Staff", "Figures from business systems", "Mostly watch and analyze"],
  ["Enterprise portal", "Several groups, often from other companies", "Only the records their role and company allow", "Submit, approve, exchange documents and follow progress"],
];

const TYPES: ReactNode[][] = [
  [<A key="c" href="/solutions/customer-portal">Customer portal</A>, "Buyers and their accounts teams", "Report a fault, download an invoice, follow a request", "Several users per customer account, live status, documents", "A restaurant asks for credit on a faulty freezer"],
  [<A key="e" href="/solutions/employee-portal">Employee portal</A>, "Staff and managers", "Request leave or equipment, find a policy, approve", "Company sign-in, manager approvals, phone access", "A technician requests a replacement tool from the road"],
  [<A key="v" href="/solutions/vendor-portal">Vendor and supplier portal</A>, "Suppliers and your purchasing team", "Onboard, confirm orders, send invoices, see payment status", "Document checks with expiry dates, order matching", "A supplier renews its insurance certificate before it lapses"],
  ["Partner and distributor portal", "Dealers, resellers, installers", "Register deals, order at agreed prices, submit claims", "Access limited to assigned customers and territories", "A dealer raises a claim for a customer it serves"],
  ["Client service portal", "Clients of a professional firm", "Share files, approve work, sign off stages", "Private workspaces for each engagement", "A client approves a drawing and the approval is dated"],
  ["Internal enterprise portal", "Several departments", "Cross-department requests, shared records", "One entry point across systems, search, detailed roles", "Sales, service and finance see one status for the same claim"],
];

const PROBLEMS: string[][] = [
  ["Customers keep asking “where is it?”", "The status exists, but only staff can see it", "Status shown to the customer, updated by the workflow itself"],
  ["The same question is answered again and again", "The answer sits in a system customers cannot open", "Self-service invoices, documents and account details"],
  ["Approvals wait in someone’s inbox", "Nobody else can see that they are waiting", "A shared queue with an owner, a deadline and a stand-in"],
  ["Files arrive by email in several versions", "Nothing links a file to its case", "Uploads attached to the request, with versions"],
  ["Staff check four systems to answer one call", "Each department holds part of the story", "One view that reads from the systems that own the data"],
  ["Customers hear nothing until the end", "Internal steps and customer messages are separate jobs", "A message sent when the status changes, not when someone remembers"],
];

const FEATURES: string[][] = [
  ["Registration and login", "Always", "Invite known companies. Open registration needs a review step"],
  ["User and organization management", "Always", "Users belong to companies, and one person may serve several"],
  ["Role-based permissions", "Always", "Decide them before designing screens"],
  ["Administrative controls", "Always", "Invite, suspend and change roles without a developer"],
  ["Activity history", "Always", "Start on day one. You cannot recover what was not recorded"],
  ["Forms and submissions", "Always", "Save drafts, and never ask for what you already know"],
  ["Notifications", "Always", "Send few, link to the record, and leave sensitive details out"],
  ["Document management", "When files are part of the process", "Versions, expiry dates and an access check on each file"],
  ["Approval workflows", "When a decision has rules", "Limits, stand-ins, and no approving your own request"],
  ["Search and filtering", "When lists outgrow a page or two", "Results must obey the same permissions as pages"],
  ["Personalized dashboards", "When users have several things to do", "Start with “waiting for you”, not charts"],
  ["Reporting", "When someone will act on the numbers", "Begin with volume, waiting time and overdue items"],
];

const MATRIX: string[][] = [
  ["Customer user", "Requests of their own company", "Yes", "Own drafts, and answers when asked for more. May withdraw their own before a decision", "Own drafts", "No"],
  ["Customer administrator", "Requests of their own company", "Yes", "Any draft or answer in the company. May withdraw any before a decision", "Any draft in the company", "No"],
  ["Partner (dealer)", "Requests it raised for assigned customers", "For assigned customers", "Own drafts and answers. May withdraw its own before a decision", "Own drafts", "No"],
  ["Supplier", "Submitted requests about its own products, without the credit amount", "No", "Adds a technical reply only", "No", "No"],
  ["Employee (service agent)", "Submitted requests in their region", "For a customer, submitted directly", "Asks for more, and recommends a decision", "No", "No"],
  ["Manager", "Submitted requests in their region", "For a customer, submitted directly", "Reassigns the reviewer", "No", "After a recommendation, but never a request they created"],
    ["Finance", "Requests that are approved, credited or failed", "No", "Corrects and resends a failed credit", "No", "No"],
  ["Portal administrator", "None by default", "No", "Users and settings, not requests", "No", "No"],
];

const STATES: string[][] = [
  ["Draft", "Customer or partner", "Submit, or delete the draft", "Nobody", "Who started it"],
  ["Submitted", "Service agent", "Start the review, or be withdrawn", "Agent: new request. Customer: confirmation and reference number", "Time, answers and files as sent"],
  ["In review", "Service agent, then manager", "Ask for more, recommend, then approve or reject. Or be withdrawn", "Manager, once there is a recommendation", "Reviewer, recommendation, supplier’s reply"],
  ["Information needed", "Customer or partner", "Reply, which returns it to review and clears any earlier recommendation. Can be withdrawn, and is if reminders go unanswered", "Customer: exactly what is missing", "The question and the reply"],
  ["Approved", "ERP", "Create the credit note, or report why it cannot", "Customer: the decision and what happens next", "Approver, amount and time"],
  ["Credit failed", "A named person in finance", "Correct the cause and send it again", "Finance: the reason, in plain words", "Each attempt and its result"],
  ["Credited", "Nobody", "Closed", "Customer: the credit note", "The ERP’s own reference"],
  ["Rejected or withdrawn", "Nobody", "Closed. A new request can refer to it", "Customer: the reason, or a confirmation", "Who decided, and why"],
];

const SYSTEMS: string[][] = [
  ["ERP", "Orders, prices, invoices, credit notes", "Reads them, and sends approved requests"],
  ["CRM", "Companies, contacts, account owners", "Reads accounts, and adds portal activity"],
  ["HR system", "Employees, managers, leave balances", "Reads reporting lines, and sends approved leave"],
  ["Accounting software", "Payments and balances", "Shows payment status, and never calculates it"],
  ["Inventory system", "Stock by location", "Shows availability, with the time it was checked"],
  ["Document management", "Contracts, certificates, versions", "Links to the master copy, and files new uploads"],
  ["Identity provider", "Who works here, and how they sign in", "Accepts the sign-in. Removing portal access is a separate step"],
  ["External APIs", "Shipping status, tax or company checks", "Keeps the answer with its date"],
];

const CONTROLS: ReactNode[][] = [
  ["Multi-factor authentication", <>Require it for administrators, approvers and anyone who can change bank details. OWASP advises <X key="m" href="https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html">some form of it for all users</X>. Plan for lost phones, because a weak reset undoes it</>],
  ["Passwords", <>Use company sign-in where you can. Otherwise store only salted hashes made for passwords. <X key="p" href="https://pages.nist.gov/800-63-4/sp800-63b.html">NIST&rsquo;s current guidance</X>{" "}asks for at least 15 characters when a password is the only factor, a check against known leaked passwords, and no forced periodic changes</>],
  ["Sessions", <>End them <X key="s" href="https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html">on the server</X>, after inactivity and as soon as access is removed</>],
  ["Least privilege", "Give people, services and API keys only what their task needs. The portal’s own ERP account should not be able to do everything in the ERP"],
  ["Data isolation", "Limit every query, export, search and report to the companies this user belongs to"],
  ["File uploads", <>Allow a short list of file types, check the real content, set a size limit, rename the file, scan it, and store it <X key="f" href="https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html">away from the web server&rsquo;s public folder</X></>],
  ["Input and rate limits", "Check type, length and allowed values on the server, for screens and APIs alike. Slow down repeated sign-ins, resets, exports and uploads"],
  ["Encryption and credentials", "Use HTTPS everywhere, and encrypt stored data and backups. Keep keys for other systems in a secrets manager, never in the code"],
  ["Audit log", <>Record who did what, to which record, when, and the old and new value. Include refused attempts. <X key="l" href="https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html">Leave out</X>{" "}passwords, access tokens and card data</>],
];

const OPTIONS: string[][] = [
  ["Ready-made product", "The process is standard, such as support tickets or HR self-service", "Your process bends to the product. Its limits on roles become yours", "Vendor runs and patches it. You manage users and settings"],
  ["Configurable platform", "Forms and approvals fit its building blocks, or you already run its CRM or ERP", "Heavy customization is hard to upgrade and hard to move", "Shared. The vendor secures the platform, and you secure what you configure"],
  ["Fully custom", "Workflows, permissions or integrations are unusual, and matter to how you compete", "You need a budget and a team for as long as it runs", "Yours, or your development partner’s under contract"],
  ["Hybrid", "Most needs are standard and one workflow is not", "Two systems must share sign-in and data without gaps", "Split. Write down who covers what"],
];

const PROCESS: string[][] = [
  ["1. Business discovery", "Goal, starting measurements, what is out of scope", "Is a portal the right answer at all?"],
  ["2. Stakeholders and roles", "List of user groups, from inside and outside", "Who can speak for external users?"],
  ["3. Workflow mapping", "State table for each process, with exceptions", "Which steps can disappear?"],
  ["4. Requirements", "Prioritized scope, permission matrix, acceptance tests", "Which single workflow goes first?"],
  ["5. Architecture", "Component diagram, data ownership table, risk list", "Buy, build or combine?"],
  ["6. UI/UX design", "Prototype tried by real customers or suppliers", "Can a first-time user finish without help?"],
  ["7. Backend and frontend", "Working software, shown regularly on a test site", "Does it match the state table?"],
  ["8. Integrations", "Adapters tested against the other system’s test environment", "What happens when that system is down?"],
  ["9. Security testing", "Results for every role, and fixes", "Which findings block the launch?"],
  ["10. Functional and user testing", "Signed-off scenarios, run by real users", "Are the exceptions covered?"],
  ["11. Deployment", "Pilot group, rollback plan, support contact", "What must be true before inviting everyone?"],
  ["12. Monitoring and maintenance", "Alerts, patch routine, regular access reviews", "Who owns the portal next year?"],
];

const MISTAKES: string[][] = [
  ["Starting with screens", "No way to handle a rejected request", "Agree on the state table first"],
  ["Broad permissions for everyone", "One stolen account exposes too much", "Start from no access and add"],
  ["Treating login as security", "Customers can open each other’s records", "Check the record on every request"],
  ["Ignoring external onboarding", "Shared logins that outlive the contract", "Named invitations and regular reviews"],
  ["Leaving integrations until later", "Staff retype requests into the ERP", "Test the riskiest connection first"],
  ["Copying data into the portal", "Two balances, and no way to tell which is right", "One owner for each kind of data"],
  ["Overlooking documents", "File links that work for anyone who receives them", "Check access on every download"],
  ["Unnecessary complexity", "A small team running a dozen services", "One modular application first"],
  ["Skipping accessibility", "Some users cannot do their work", "Test with a keyboard and a screen reader"],
  ["Testing only as administrator", "Everything works for the one role with most access", "Run the tests as every role"],
  ["No plan after launch", "Unpatched software and forgotten accounts", "Name an owner and a maintenance budget"],
];

const CHECKLIST: string[][] = [
  ["Business goals", "Which number should change, and what is it today?"],
  ["User groups", "Who will sign in, and from which companies?"],
  ["Portal type", "Which audience goes first, and which can wait?"],
  ["Workflows", "Does every state have an owner, a next step and a way out?"],
  ["Data ownership", "Which system owns each kind of record, and how long do you keep it?"],
  ["Permissions", "Is there a matrix, approved by the business and not only by IT?"],
  ["Integrations", "Does each system have an API, a test environment and a named contact?"],
  ["Security", "Who tests access between customers, and what do your contracts or regulators require?"],
  ["Accessibility", "Which standard will you test against, and with whom?"],
  ["Reporting", "Who will act on each report?"],
  ["Deployment", "Which small group will use it first?"],
  ["Maintenance", "Who fixes, patches and reviews access after launch?"],
];

const RELATED_READING: LinkItem[] = [
  { label: "How to choose the right software for your business", href: "/blogs/how-to-choose-business-software" },
  { label: "Database design for business applications", href: "/blogs/database-design-for-business-applications" },
  { label: "API-first development", href: "/blogs/api-first-development" },
  { label: "How to modernize legacy systems", href: "/blogs/how-to-modernize-legacy-systems" },
];

const INVOICE_SQL = `-- Unsafe: returns any invoice to anyone who is signed in.
SELECT id, total FROM invoices WHERE id = :invoice_id;

-- Safe: the invoice must belong to a company where this user
-- is active and may see invoices. The user ID comes from the
-- server's session, never from the browser's request.
SELECT i.id, i.total
FROM invoices i
JOIN memberships m ON m.account_id = i.account_id
WHERE i.id = :invoice_id
  AND m.user_id = :signed_in_user_id
  AND m.status = 'active'
  AND m.can_view_invoices = 1;`;

const ATTEMPTS: string[][] = [
  ["Harbor Bistro administrator", "Its own invoice, 1041", "Shown", "Shown"],
  ["Harbor Bistro administrator", "Pine Street Café’s invoice, 1042", "Shown", "Not found"],
  ["Harbor Bistro user without invoice rights", "Harbor’s invoice, 1041", "Shown", "Not found"],
  ["Accountant serving both companies", "Invoices 1041 and 1042", "Shown", "Shown"],
  ["Former Harbor employee, still signed in", "Harbor’s invoice, 1041", "Shown", "Not found"],
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const enterprisePortalMetadata: Metadata = {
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
    tags: ["Enterprise portals", "Access control", "Workflow", "System integration"],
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
        keywords: ["enterprise web portal development", "enterprise portal development", "custom web portal development", "business portal development", "role-based access control", "ERP and CRM integration"],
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

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader {...props} toc={TOC} />;
}

const prose = "mt-5 max-w-3xl text-base leading-relaxed text-white/65";
const strong = "font-medium text-white/85";
const h3 = "mt-12 max-w-3xl text-xl font-medium tracking-tight text-white/90";

function List({ items, ordered = false }: { items: ReactNode[]; ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className="mt-5 max-w-3xl space-y-3 text-base leading-relaxed text-white/65">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          {ordered ? (
            <span aria-hidden="true" className="w-5 shrink-0 font-mono text-sm leading-[1.85] text-cyan-200">{i + 1}</span>
          ) : (
            <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/70" />
          )}
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </Tag>
  );
}

/**
 * A table whose first column is a row header. On phones, text tables become
 * stacked rows with each value labelled, unless `plain` says two columns explain themselves. The explicit roles keep the table
 * readable to assistive technology once CSS changes the display type.
 */
function Rows({ caption, head, rows, minWidth, plain = false }: { caption: string; head: string[]; rows: ReactNode[][]; minWidth: string; plain?: boolean }) {
  return (
    <div className="relative mt-10 rounded-2xl border border-white/10 md:overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
      <table role="table" className={`block w-full border-collapse md:table ${minWidth}`}>
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="sr-only bg-white/[0.03] md:not-sr-only md:table-header-group">
          <tr role="row">
            {head.map((h, i) => (
              <th key={i} role="columnheader" scope="col" className={th}>{h || <span className="sr-only">Question</span>}</th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block divide-y divide-white/[0.08] md:table-row-group">
          {rows.map((r, i) => (
            <tr key={i} role="row" className="block px-5 py-5 md:table-row md:p-0">
              <th role="rowheader" scope="row" className="block text-left text-base font-medium leading-snug text-white/90 md:table-cell md:px-5 md:py-4 md:align-top md:text-sm md:leading-relaxed md:text-white/85">{r[0]}</th>
              {r.slice(1).map((c, j) => (
                <td key={j} role="cell" className="mt-2.5 block text-sm leading-relaxed text-white/65 md:mt-0 md:table-cell md:px-5 md:py-4 md:align-top">
                  {!plain && <span aria-hidden="true" className="block text-xs text-cyan-200/80 md:hidden">{head[j + 1]}</span>}
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A reference table that starts closed on phones. It is open in the HTML and on larger screens. */
function FoldedRows(props: Parameters<typeof Rows>[0]) {
  return (
    <PhoneCollapsible className="mt-10 [&>div]:mt-4" summary={<span className="text-sm font-medium text-white/85">{props.caption}</span>}>
      <Rows {...props} />
    </PhoneCollapsible>
  );
}

function CodeBlock({ title, code }: { title: string; code: string }) {
  return (
    <PhoneCollapsible
      className={`${s.cardBase} mt-6 min-w-0 max-w-3xl p-5`}
      summary={<span className="text-sm font-medium text-white/85">{title}</span>}
    >
      <pre
        tabIndex={0}
        role="region"
        aria-label={title}
        className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 font-mono text-[13px] leading-relaxed text-cyan-50/85"
      >
        <code>{code}</code>
      </pre>
    </PhoneCollapsible>
  );
}

/* Architecture diagram. Plain HTML, so it stays readable on phones and to
   assistive technology. It must match the COMPONENTS table and the text. */

function Box({ title, text, accent = false }: { title: string; text: string; accent?: boolean }) {
  return (
    <div className={`min-w-0 flex-1 rounded-xl border px-4 py-3 ${accent ? "border-cyan-300/40 bg-cyan-400/[0.07]" : "border-white/15 bg-black/50"}`}>
      <p className="text-sm font-medium text-white/90">{title}</p>
      <p className="mt-1 text-xs leading-relaxed text-white/65">{text}</p>
    </div>
  );
}

function Down({ label }: { label: string }) {
  return (
    <p className="flex items-center justify-center gap-2 py-2.5 text-xs text-cyan-200">
      <ArrowDown aria-hidden="true" className="h-4 w-4 shrink-0" />
      {label}
    </p>
  );
}

function ArchitectureDiagram() {
  return (
    <figure className="mt-10">
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 md:p-7">
        <Box title="People" text="Customers, employees, suppliers and partners, each in a web browser" />
        <Down label="sign in, then open a page" />
        <div className="flex flex-col gap-3 md:flex-row">
          <Box title="Authentication service" text="Proves who the user is, through company sign-in or a portal account" />
          <Box title="Frontend" text="Shows screens and collects input. It can hide an action, but cannot enforce a rule" />
        </div>
        <Down label="every request goes through the API" />
        <div className="rounded-xl border border-cyan-300/25 p-3">
          <p className="px-1 pb-3 text-xs text-cyan-200">Portal backend: one application</p>
          <div className="flex flex-col gap-3 md:flex-row">
            <Box title="1. API layer" text="The one door in. Checks the session and the input" />
            <Box accent title="2. Authorization" text="May this user do this to this record?" />
            <Box title="3. Workflow rules" text="Which step comes next, and who owns it?" />
          </div>
        </div>
        <Down label="saves the change, its history and any follow-up job" />
        <div className="flex flex-col gap-3 md:flex-row">
          <Box title="Database" text="What the portal owns: requests, memberships, history" />
          <Box title="File storage" text="Private uploads, released only after an access check" />
          <Box title="Job queue" text="Slow work: emails, file scans, calls to other systems" />
        </div>
        <Down label="the background worker takes jobs from the queue" />
        <div className="flex flex-col gap-3 md:flex-row">
          <Box title="Notifications" text="Email and in-portal messages" />
          <Box title="Integration adapters" text="One for each system: ERP, CRM, HR, accounting" />
        </div>
        <p className="mt-4 rounded-xl border border-dashed border-white/15 px-4 py-3 text-xs leading-relaxed text-white/65">
          <span className="font-medium text-white/85">Logging and monitoring</span>{" "}receives events from every layer, and shows your team what failed.
        </p>
      </div>
      <figcaption className="mt-3 text-sm text-white/55">
        A sensible starting architecture for an enterprise portal. Authorization runs before any record is returned or changed. Live reads, such as stock, go from the backend straight to an adapter.
      </figcaption>
    </figure>
  );
}

export function EnterprisePortalArticle() {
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
            A business portal gives customers, employees, suppliers and partners one place to submit a request, exchange documents
            and see what happens next. Most of the difficulty lies behind the screens: who may see which record, who acts next, and
            which system holds the correct answer. This guide follows one request through all three, with access rules we tested.
          </p>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/55">
            <span>By the ClickMasters team</span>
            <span aria-hidden="true">·</span>
            <span>
              Published <time dateTime={PUBLISHED}>December 30, 2026</time>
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
                <><strong className={strong}>Begin with one workflow,</strong>{" "}written as a list of states, each with an owner. Screens come later.</>,
                <><strong className={strong}>Check every action on the server,</strong>{" "}against the user&rsquo;s role, their company and the state of the record.</>,
                <><strong className={strong}>Leave each fact in the system that owns it.</strong>{" "}The portal shows ERP invoices. It does not keep its own version.</>,
                <><strong className={strong}>Buy what is standard.</strong>{" "}Build only the part that no product handles well.</>,
              ]}
            />
          </aside>

          {/* What */}
          <Section id="what">
            <Header
              id="what-heading"
              copy={{
                kicker: "Definition",
                title: "What is enterprise web portal development?",
                lead: "Enterprise web portal development is the work of planning, building and connecting a secure website where employees, customers, suppliers or partners sign in to do business with a company.",
              }}
            />
            <p className={prose}>
              The difference from other web products is who signs in and what they may do there:
            </p>
            <Rows caption="A website, web application, dashboard and enterprise portal compared" head={["", "Who uses it", "What they see", "What they do"]} rows={COMPARED} minWidth="md:min-w-[680px]" />
            <p className={prose}>
              Technically, a portal is a web application. What sets it apart is that people with different interests work on the same records. A customer, a service agent and a finance manager may all open one credit request, and each needs a different view of it. That is why{" "}
              <A href="/web-development/enterprise-web-development">enterprise web development</A>{" "}puts so much effort into permissions, approvals and integration.
            </p>
          </Section>

          {/* Types */}
          <Section id="types">
            <Header
              id="types-heading"
              copy={{
                kicker: "Portal categories",
                title: "Types of enterprise web portals",
                lead: "The main difference between customer, employee and vendor portals is whose work they support. Most companies need one or two of these, not all six.",
              }}
            />
            <Rows caption="Six types of enterprise portals" head={["Type", "Users", "Typical workflows", "What it must do well", "Example"]} rows={TYPES} minWidth="md:min-w-[860px]" />
            <p className={prose}>
              If two groups work on the same records, consider one portal with two sets of permissions. Separate portals
              make sense when the groups share almost nothing.
            </p>
          </Section>

          {/* Problems */}
          <Section id="problems">
            <Header
              id="problems-heading"
              copy={{
                kicker: "Business case",
                title: "What problems can enterprise portals solve?",
                lead: "A feature is worth building when you can name the daily problem behind it.",
              }}
            />
            <Rows caption="Operational problems and what a portal changes" head={["What people notice", "What is behind it", "What the portal changes"]} rows={PROBLEMS} minWidth="md:min-w-[660px]" />
            <p className={prose}>
              A portal will not fix an unclear process. If nobody can say who approves a request today, software will only
              show the confusion to your customers.
            </p>
          </Section>

          {/* Features */}
          <Section id="features">
            <Header
              id="features-heading"
              copy={{
                kicker: "Scope",
                title: "Essential features of an enterprise web portal",
                lead: "Seven features belong in the first version of nearly every portal. The other five depend on your process.",
              }}
            />
            <FoldedRows caption="Twelve portal features and when you need them" head={["Feature", "When you need it", "What to get right"]} rows={FEATURES} minWidth="md:min-w-[620px]" />
          </Section>

          {/* Roles */}
          <Section id="roles">
            <Header
              id="roles-heading"
              copy={{
                kicker: "Access control",
                title: "Designing user roles and permissions",
                lead: "Authentication asks who you are. Authorization asks what you may do. A login answers only the first question.",
              }}
            />
            <p className={prose}>
              Role-based access control, or RBAC, <X href="https://csrc.nist.gov/projects/role-based-access-control">assigns permissions to roles, and roles to people</X>.
               Name roles after tasks, because org charts change more often than the work does.
            </p>
            <p className={prose}>
              To show how this works, we will use one invented company for the rest of this guide. It sells and services commercial
              refrigerators. Customers who receive faulty equipment ask for a credit. Here is who may do what with a credit request:
            </p>
            <Rows caption="Example permission matrix for a credit request" head={["Role", "Read", "Create", "Update", "Delete", "Approve"]} rows={MATRIX} minWidth="md:min-w-[900px]" />
            <h3 className={h3}>A role is only a third of the answer</h3>
            <p className={prose}>
              Most cells in that table carry a condition. Each decision combines three questions:
            </p>
            <List
              ordered
              items={[
                <><strong className={strong}>Role.</strong>{" "}Can a customer user edit credit requests at all?</>,
                <><strong className={strong}>Relationship.</strong>{" "}Does this request belong to their company, region or assigned customers?  This is organization-level access. A record-level rule goes further: only drafts you created.</>,
                <><strong className={strong}>State.</strong>{" "}Is the request still a draft? After submission, nobody edits it quietly.</>,
              ]}
            />
            <p className={prose}>
              This is why OWASP, a widely used source of application security guidance, recommends{" "}
              <X href="https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html">looking beyond roles alone</X>{" "}to
              attributes and relationships. Two rows deserve a closer look:
            </p>
            <List
              items={[
                <><strong className={strong}>The customer administrator is a delegated administrator.</strong>{" "}They invite and remove colleagues in their own company, so your staff do not have to. They cannot grant rights they do not hold.</>,
                <><strong className={strong}>The portal administrator sees no requests by default.</strong>{" "}Managing accounts does not require reading customer records. If support needs access, make it temporary and logged.</>,
              ]}
            />
            <h3 className={h3}>Hiding a button is not security</h3>
            <p className={prose}>
              Hide buttons to keep screens clear. But the browser is under the user&rsquo;s control, and anyone can send the same request without the button. Every sensitive action must be authorized on the server, each time.
            </p>
          </Section>

          {/* Workflows */}
          <Section id="workflows">
            <Header
              id="workflows-heading"
              copy={{
                kicker: "Process first",
                title: "Planning enterprise portal workflows",
                lead: "Before anyone draws a screen, follow a few recent cases from start to finish, including one that went wrong. Then write the process as states.",
              }}
            />
            <h3 className={h3}>Customer workflow: a credit request</h3>
            <p className={prose}>
              A state says where the request is now. For each one, agree who must act, what can happen next, who hears about it, and
              what is kept as evidence:
            </p>
            <Rows caption="States of a customer credit request" head={["State", "Who acts", "What can happen next", "Who is told", "What is recorded"]} rows={STATES} minWidth="md:min-w-[860px]" />
            <p className={prose}>
              The state decides which <strong className={strong}>permissions</strong>{" "}apply.
              Entering a state, or a key step inside it, sends the <strong className={strong}>notification</strong>. The same change writes the{" "}
              <strong className={strong}>audit history</strong>, in one database transaction, so there is never a decision without a
              record of who made it. 
            </p>
            <p className={prose}>
              Ask what happens when two people act at once. We built a small test portal with invented data, on Node.js and an in-memory SQLite database. It checks rules, not speed or a real ERP. We held two managers&rsquo; approvals of
              one request until both had passed the permission check. Without further protection, both were saved, and the history
              showed two approvers. When the server checked the state again at the moment of saving, it accepted one and refused the other.
            </p>
            <h3 className={h3}>Supplier workflow: from onboarding to payment</h3>
            <List
              ordered
              items={[
                "Purchasing invites the supplier. The supplier enters company details and uploads tax and insurance documents.",
                "Purchasing and finance verify them. New or changed bank details are confirmed by phone, on a number you already had, never one from the message.",
                "After approval, the supplier can see its purchase orders, and only its own.",
                "The supplier sends an invoice against an order. The portal checks the order number and amount before accepting it.",
                "The supplier follows the payment status, which comes from the accounting system.",
              ]}
            />
            <p className={prose}>
              One extra rule prevents a common problem: when a certificate expires, the supplier returns to &ldquo;documents
              needed&rdquo;, and purchasing is told before the next order goes out.
            </p>
            <h3 className={h3}>Employee workflow: an equipment request</h3>
            <p className={prose}>
              An employee submits the request, the manager approves, HR or finance processes it, and the employee can see at every step
              who has it. The usual weak point is the manager field. If reporting lines in the HR system are out of date, approvals go
              to the wrong person from the first day. Plan for a stand-in too, because managers take holidays.
            </p>
          </Section>

          {/* Architecture */}
          <Section id="architecture">
            <Header
              id="architecture-heading"
              copy={{
                kicker: "How it fits together",
                title: "Enterprise portal architecture",
                lead: "Most portals can start as one well-organized application with a background worker. The diagram shows the path of a request from top to bottom.",
              }}
            />
            <ArchitectureDiagram />
            <p className={prose}>
              The background worker matters more than it seems. If approving a request had to wait for the ERP, an ERP outage would stop your
              managers from working. With a queue, the approval is saved at once and the ERP is updated when it is available. Save the job in the same
              database transaction as the approval, or a crash between the two can lose it.
              Microsoft calls this the{" "}
              <X href="https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/web-queue-worker">web-queue-worker style</X>{" "}and suggests it for fairly simple domains with some long-running work.
            </p>
            <p className={prose}>
              You do not need microservices to begin. They help when several teams must release independently, at the price of more to operate.  The authorization and workflow layers are where{" "}
              <A href="/web-development/backend-development">backend development</A>{" "}effort pays off most.
            </p>
          </Section>

          {/* Integration */}
          <Section id="integration">
            <Header
              id="integration-heading"
              copy={{
                kicker: "Connected systems",
                title: "Integrating enterprise portals with existing systems",
                lead: "Portals connect to ERP and CRM systems through APIs, usually with a small adapter for each system. The harder question is which system is right when two of them disagree.",
              }}
            />
            <FoldedRows caption="Which system usually owns which data" head={["System", "What it usually owns", "What the portal does"]} rows={SYSTEMS} minWidth="md:min-w-[620px]" />
            <p className={prose}>
              The owner is called the source of truth. The portal should own only what starts there: requests, comments, uploads, memberships
              and history. If it also lets staff correct an invoice total, you have two totals, and someone must work out which one the
              customer was promised. Send the correction to the ERP, and show the result.
            </p>
            <p className={prose}>
              A temporary copy is fine for speed.  Show when it was updated, do not let anyone edit it, and choose how fresh each item must be. Stock might be read live, with a short time limit, while a product list can refresh overnight. If the live system is down, show the last copy with its time.
            </p>
            <h3 className={h3}>When the ERP does not answer</h3>
            <p className={prose}>
              Suppose a manager approves credit request 318. The portal asks the ERP to create a credit note. The ERP creates it, but
              the connection drops before the reply arrives. The portal cannot tell this apart from a failure, so it tries again.
            </p>
            <p className={prose}>
              We ran this case with a small stand-in for the ERP. Without protection, the retry created two credit notes. When the portal sent the same
              reference, <span className="font-mono text-[0.9em] text-cyan-50/90">credit-request-318</span>, with both attempts, the
              stand-in ERP recognized it and created one. If your ERP cannot check a reference, have the adapter search for an
              existing credit note before it creates another. Our page on{" "}
              <A href="/resources/software-engineering/idempotency-in-apis">idempotency in APIs</A>{" "}explains the technique. The rest of the plan is short:
            </p>
            <List
              items={[
                <><strong className={strong}>Retry only temporary failures.</strong>{" "}A timeout deserves another attempt, with growing pauses. &ldquo;Customer is blocked&rdquo; does not. Microsoft&rsquo;s <X href="https://learn.microsoft.com/en-us/azure/architecture/patterns/retry">retry guidance</X>{" "}makes the same distinction.</>,
                <><strong className={strong}>Make failures visible.</strong>{" "}After the last attempt, the request moves to &ldquo;credit failed&rdquo;, where a named person sees the reason.</>,
                <><strong className={strong}>Tell the customer the truth.</strong>{" "}&ldquo;Approved, credit note being prepared&rdquo; is honest. &ldquo;Credited&rdquo; is not, until the ERP confirms it.</>,
                <><strong className={strong}>Compare regularly.</strong>{" "}A nightly check for approved requests without a credit note finds what everything else missed.</>,
                <><strong className={strong}>Give each connection its own identity.</strong>{" "}Separate credentials with limited rights let you replace or block one without stopping the others.</>,
              ]}
            />
            <p className={prose}>
              Our guide to <A href="/blogs/enterprise-software-integration">enterprise software integration</A>{" "}compares the
              connection methods. If one of your systems has no usable API, plan for{" "}
              <A href="/web-development/api-development">API development</A>{" "}early, because it often decides the order of the project.
            </p>
          </Section>

          {/* Security */}
          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Protecting access",
                title: "Enterprise portal security",
                lead: "A portal invites people outside your company into your business records. A common and serious mistake is a missing permission check.",
              }}
            />
            <p className={prose}>
              Broken access control is ranked first in the{" "}
              <X href="https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/">OWASP Top 10 for 2025</X>. The advice there is to deny
              by default, enforce the rules in trusted server-side code, and check who owns each record.
            </p>
            <h3 className={h3}>One customer opens another customer&rsquo;s invoice</h3>
            <p className={prose}>
              Harbor Bistro is signed in and looking at its invoice. The web address ends in 1041. Someone changes it to 1042,
              which belongs to Pine Street Café. No hacking skill is needed. If the server checks only that the visitor is
              signed in, it sends the invoice. We built both versions and tried it:
            </p>
            <Rows caption="Results of requesting invoices with and without an ownership check" head={["Who asks", "For what", "Login check only", "Login and ownership check"]} rows={ATTEMPTS} minWidth="md:min-w-[680px]" />
            <p className={prose}>
              The accountant shows why comparing one company ID is too simple: some people really do work for two of your customers. The
              solution is to look up a membership on every request. Our guide to{" "}
              <A href="/blogs/how-to-build-multi-tenant-saas-application">multi-tenant applications</A>{" "}goes deeper if keeping many
              organizations apart is your main concern. For your developer:
            </p>
            <CodeBlock title="The two queries we compared" code={INVOICE_SQL} />
            <p className={prose}>
              The safe version answers &ldquo;not found&rdquo; instead of &ldquo;not allowed&rdquo;, so it does not confirm that
              invoice 1042 exists. Long random IDs make guessing harder, but OWASP is clear that{" "}
              <X href="https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html">the permission check is still essential</X>.
              The same check must cover file downloads, exports, search results and email links, which are easy to forget.
            </p>
            <h3 className={h3}>Test the matrix, not the administrator</h3>
            <p className={prose}>
              A permission matrix can become an automated test. We wrote down the expected answer for eight roles, thirteen example requests and twelve actions, from reading a draft to resending a failed credit. That makes 1,248 checks. The server had to allow 155 and refuse 1,093, and it did.
              Most of the value is in the refusals, which nobody tries by hand. Run the checks again with every release.
            </p>
            <h3 className={h3}>Controls to plan for</h3>
            <FoldedRows caption="Security controls for an enterprise portal" head={["Control", "What it means in a portal"]} plain rows={CONTROLS} minWidth="md:min-w-[560px]" />
            <h3 className={h3}>People leave, and you will not be told</h3>
            <p className={prose}>
              When a customer&rsquo;s employee leaves, your company rarely hears about it. Ask each customer administrator to confirm the user list a few times a year, and suspend accounts nobody uses.
              Removal must also end open sessions, cancel API keys and pass unfinished requests to someone else.
            </p>
            <p className={prose}>
              For large customers, let their own identity provider handle sign-in, usually with SAML or{" "}
              <X href="https://openid.net/specs/openid-connect-core-1_0.html">OpenID Connect</X>.  That stops new sign-ins when their company account is closed, but it does not end an open session by itself.{" "}
              <X href="https://datatracker.ietf.org/doc/html/rfc7644">SCIM</X>, a standard for managing accounts between systems, can pass on the removal.
            </p>
          </Section>

          {/* Scale */}
          <Section id="scale">
            <Header
              id="scale-heading"
              copy={{
                kicker: "Business growth",
                title: "Building a scalable enterprise portal",
                lead: "Portals usually grow by gaining user groups, workflows and connected systems, more than by raw traffic. Plan for that kind of growth.",
              }}
            />
            <List
              items={[
                <><strong className={strong}>Modules by business area.</strong>{" "}Keep requests, suppliers and documents apart inside one application, so a new workflow does not disturb the old ones.</>,
                <><strong className={strong}>Companies and memberships from day one.</strong>{" "}Changing &ldquo;one user, one customer&rdquo; later affects the database and every permission check.</>,
                <><strong className={strong}>Gentle use of other systems.</strong>{" "}Ask only for what the screen shows, a page at a time. A busy portal can slow down the ERP that everyone else depends on.</>,
                <><strong className={strong}>Careful caching.</strong>{" "}Product lists are easy to cache. Private data is not, because two people in one company may have different rights. Check access before serving a cached copy.</>,
                <><strong className={strong}>Files and background work.</strong>{" "}Keep files in private storage outside the database, and send large exports to the worker.</>,
                <><strong className={strong}>Monitoring and capacity.</strong>{" "}Watch the queue length, failed jobs and each connection. Test known peaks, such as month-end invoices, before they arrive.</>,
              ]}
            />
          </Section>

          {/* Choice */}
          <Section id="choice">
            <Header
              id="choice-heading"
              copy={{
                kicker: "Buy or build",
                title: "Custom portal development vs ready-made portal software",
                lead: "Custom is not automatically better. The more ordinary your process, the stronger the case for buying.",
              }}
            />
            <Rows caption="Four ways to get an enterprise portal" head={["Option", "Fits when", "Main limitation", "Who maintains and secures it"]} rows={OPTIONS} minWidth="md:min-w-[760px]" />
            <h3 className={h3}>When does a business need a custom web portal?</h3>
            <p className={prose}>
              Give your shortlisted products a real test: your permission matrix, your hardest workflow including its exceptions, and one
              live connection to your ERP. Consider custom work when they fail at something that matters, for example:
            </p>
            <List
              items={[
                "Access depends on relationships the product cannot express, such as a dealer who sees only assigned customers.",
                "Staff would keep a spreadsheet beside the product to handle normal cases.",
                "The connection you need does not exist, or it copies data you want kept in one place.",
                "The portal is part of what customers choose you for.",
              ]}
            />
            <p className={prose}>
              Before signing anything, ask how you would leave. Can you export the records, files and history? For custom work, who
              owns the code? If the portal will also carry public or branded content,{" "}
              <A href="/web-development/custom-web-development">custom web development</A>{" "}may cover both. If it is one part of replacing
              or connecting core systems, treat it as{" "}
              <A href="/software-development/enterprise-software-development">enterprise software development</A>, with one plan for data and
              rollout. Our comparison of{" "}
              <A href="/blogs/custom-software-vs-off-the-shelf-software">custom and off-the-shelf software</A>{" "}covers the decision in general.
            </p>
          </Section>

          {/* Process */}
          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "From idea to launch",
                title: "The enterprise portal development process",
                lead: "Each stage should end with something you can review and a decision you can make.",
              }}
            />
            <FoldedRows caption="Twelve stages of enterprise portal development" head={["Stage", "What you receive", "What you decide"]} rows={PROCESS} minWidth="md:min-w-[660px]" />
            <p className={prose}>
              These stages overlap. Integration and security testing appear at 8 and 9, but both start at stage 5, with a quick trial of the
              riskiest connection. It also helps to take one workflow through all twelve stages before starting the next. Three topics are easy to forget:
            </p>
            <List
              items={[
                <><strong className={strong}>Moving existing data.</strong>{" "}Decide which customers, users and open requests to bring over. Clean the contact list before you send invitations.</>,
                <><strong className={strong}>The old route.</strong>{" "}Requests will still arrive by email and phone. Have staff enter them in the portal, so every case has one status.</>,
                <><strong className={strong}>Measuring results.</strong>{" "}Measure status calls, days from request to decision, and the share of requests that arrive through the portal. Record all three before launch.</>,
              ]}
            />
          </Section>

          {/* Mistakes */}
          <Section id="mistakes">
            <Header id="mistakes-heading" copy={{ kicker: "What to avoid", title: "Common enterprise portal development mistakes" }} />
            <FoldedRows caption="Eleven mistakes and how to prevent them" head={["Mistake", "What happens", "How to prevent it"]} rows={MISTAKES} minWidth="md:min-w-[660px]" />
            <p className={prose}>
              On accessibility, the usual reference is{" "}
              <X href="https://www.w3.org/TR/WCAG22/">WCAG 2.2</X>. Several of its rules fit portals closely: describe form errors in text,
              do not ask for the same information twice in one process, announce status changes to screen readers, and do not make sign-in
              depend on a memory test or puzzle without another way in.
            </p>
          </Section>

          {/* Checklist */}
          <Section id="checklist">
            <Header
              id="checklist-heading"
              copy={{
                kicker: "Before you start",
                title: "How to plan an enterprise portal project",
                lead: "Answer these with the people who do the work and at least one external user. ",
              }}
            />
            <Rows caption="Enterprise portal planning checklist" head={["Area", "Question to answer"]} plain rows={CHECKLIST} minWidth="md:min-w-[520px]" />
          </Section>

          {/* Final thoughts */}
          <Section id="next">
            <Header
              id="next-heading"
              copy={{
                kicker: "Final thoughts",
                title: "Start with one request and follow it",
                lead: "A good portal is a real business process that outsiders can safely take part in. Its workflow, access rules and connections decide whether it works.",
              }}
            />
            <p className={prose}>
              Pick the request that causes the most calls or emails. On one page, write its states, who acts in each, who may see it, and which system owns the result. That tells a vendor or a developer more than a long list of features.
            </p>
            <p className={prose}>
              ClickMasters builds portals as part of its{" "}
              <A href="/web-development/web-application-development">web application development</A>{" "}work. Bring us that page and we
              will go through it with you. If a ready-made product would do the job, we will say so.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={s.ctaPrimary}>
                Discuss your portal
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </Link>
            </div>
            <p className="mt-4 text-sm text-white/55">We aim to reply within {REPLY_TIME_HOURS} hours.</p>
            <div className="mt-14 max-w-3xl">
              <LinkList title="Related articles" items={RELATED_READING} />
            </div>
          </Section>
        </article>
      </div>
    </main>
  );
}

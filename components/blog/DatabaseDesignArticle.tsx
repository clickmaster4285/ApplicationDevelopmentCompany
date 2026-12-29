// Blog article: database design for business applications
// (/blogs/database-design-for-business-applications).
//
// A dedicated component, like CheckoutArchitectureArticle. The post is still
// registered in content/blogs.ts for the blog index, sitemap and "More
// articles" lists.
//
// Keyword ownership: this post targets "database design for business
// applications" (informational). These stay with other pages:
//   "database design best practices"    /resources/best-practices/database-design-best-practices
//   "database development company"      /services/database-development
//   "zero downtime database migrations" /resources/software-engineering/zero-downtime-database-migrations
//   multi-tenant database models        /blogs/how-to-build-multi-tenant-saas-application
// Research and audit: docs/SEO-BLOG-DATABASE-DESIGN-BUSINESS-APPLICATIONS-2026-12.md
//
// Claims policy: no client names, results, prices or timelines. The furniture
// company, its customers and all amounts are invented and labelled so. All SQL
// and the results quoted from it were run on PostgreSQL 19 in December 2026,
// the payment example with two connections at once. Rerun it when editing.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { canonicalUrl, SITE_URL } from "@/lib/site";
import { REPLY_TIME_HOURS } from "@/lib/company";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { OnThisPage, type TocItem } from "@/components/services/OnThisPage";
import { Header as SectionHeader, Section, th, wrap } from "@/components/services/ServicePageParts";
import { A, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const ARTICLE_PATH = "/blogs/database-design-for-business-applications";
const CUSTOM_PATH = "/software-development/custom-software-development";
const ENTERPRISE_PATH = "/software-development/enterprise-software-development";
const ARCHITECTURE_PATH = "/software-development/software-architecture-consulting";
const BACKEND_PATH = "/web-development/backend-development";
const DATABASE_PATH = "/services/database-development";
const WEBAPP_PATH = "/web-development/web-application-development";

const TITLE = "Database Design for Business Applications: A Worked Example";
const DESCRIPTION =
  "Learn database design for business applications through one worked example: from business rules to tables, relationships, constraints and reports you can trust.";
const H1 = "Database Design for Business Applications: How to Structure Data for Accuracy, Security, and Long-Term Growth";
export const PUBLISHED = "2026-12-29";
const MODIFIED = "2026-12-29";
const READ_TIME = "17 min read";

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blogs" },
  { name: "Database Design for Business Applications", path: ARTICLE_PATH },
];

const TOC: TocItem[] = [
  { id: "what", label: "What it is" },
  { id: "why", label: "Why it matters" },
  { id: "parts", label: "Tables, fields and keys" },
  { id: "example", label: "The worked example" },
  { id: "normalization", label: "Normalization" },
  { id: "relationships", label: "Relationships" },
  { id: "choice", label: "Relational or NoSQL" },
  { id: "constraints", label: "Types and constraints" },
  { id: "integrity", label: "Data integrity" },
  { id: "reporting", label: "Reports you can trust" },
  { id: "workflows", label: "Six business workflows" },
  { id: "change", label: "Planning for change" },
  { id: "security", label: "Security and access" },
  { id: "backup", label: "Backup and maintenance" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "checklist", label: "Checklist" },
  { id: "custom", label: "When to go custom" },
  { id: "faq", label: "FAQs" },
  { id: "next", label: "Final thoughts" },
];

function X({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 hover:text-white" target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function C({ children }: { children: ReactNode }) {
  return <code className="rounded bg-white/[0.07] px-1.5 py-0.5 font-mono text-[0.85em] text-cyan-50/90">{children}</code>;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const PROBLEMS: string[][] = [
  ["The same customer appears three times", "Nothing defines what makes a customer unique", "Split order history, and reminders sent to the wrong address"],
  ["Finance and sales report different revenue", "Totals are kept in several places, or the report counts rows twice", "Meetings spent arguing about numbers"],
  ["An employee has two departments", "The department is typed by hand in several systems", "Wrong approvals and wrong access"],
  ["An invoice belongs to no order", "The link between the two is not enforced", "Money nobody can explain"],
  ["A simple question takes a week", "The date or reason was never recorded", "Decisions made without the answer"],
  ["A small change breaks other screens", "One table serves many unrelated purposes", "Every new feature costs more than it should"],
];

const RULES: ReactNode[][] = [
  ["Each employee works in one department", <>Employees carry a required <C>department_id</C></>],
  ["A customer can place many orders, and each order has one sales rep", <>Orders carry a <C>customer_id</C>{" "}and a <C>sales_rep_id</C></>],
  ["An order lists several products, at the price agreed that day", <>A separate <C>order_lines</C>{" "}table with its own quantity and unit price</>],
  ["We may bill a deposit first and the rest later", "One order can have several invoices"],
  ["Customers sometimes pay in parts, by bank transfer", "One invoice can have several payments, each with its own bank reference"],
  ["Each customer has one billing email of its own", "The billing email is unique"],
  ["Every morning we need to know who is overdue", "Invoices need a due date, and payments must point to an invoice"],
];

const KINDS: ReactNode[][] = [
  ["One to one", "An employee and their private profile", "The profile uses the employee’s ID as its own primary key", "Embed it, or keep it in a separate document if fewer people may see it"],
  ["One to many", "A customer and their orders", "Each order stores the customer’s ID", "Each order stores the customer’s ID, because orders keep growing"],
  ["Many to many", "Students and courses, or products and categories", "A junction table with one row per pair, such as an enrollment", "A list of IDs on the side with the shorter list, or a separate collection if the pair has its own details"],
];

const MODELS: ReactNode[][] = [
  ["Structure", "Tables with defined columns", "Collections of documents, which can hold lists and nested objects"],
  ["Schema flexibility", <>Changes go through a migration. <X href="https://www.postgresql.org/docs/current/datatype-json.html">JSON columns</X>{" "}hold the parts that vary</>, "Documents can differ. Old shapes stay until you convert them, so code must handle both"],
  ["Relationships", "Foreign keys, enforced by the database", <>Embedded data or references. MongoDB <X href="https://www.mongodb.com/docs/manual/data-modeling/">does not currently enforce foreign keys</X></>],
  ["Transactions", "Across rows and tables, as standard", <>One document is always atomic. <X href="https://www.mongodb.com/docs/manual/core/transactions/">Multi-document transactions</X>{" "}exist, usually at a higher cost</>],
  ["Validation", "Data types and constraints", <><X href="https://www.mongodb.com/docs/manual/core/schema-validation/">Schema validation</X>{" "}rules that you choose to add</>],
  ["Query patterns", "Good at questions nobody planned for", "Best when one document holds what one screen needs"],
  ["Reporting", "SQL, which most reporting tools use", "Aggregation pipelines. Reports across collections need more planning"],
  ["Development effort", "More design at the start", "A quicker start, with more consistency rules left to your code"],
  ["Often suits", "Orders, finance, stock, HR", "Varied product catalogs, content, device and event data"],
];

const TYPES: ReactNode[][] = [
  ["Names, notes, codes", <C key="t">text</C>, "Postal codes and phone numbers belong here too. Stored as numbers, they lose leading zeros"],
  ["Counts", <C key="i">integer</C>, "Quantities, days, seats"],
  ["Money", <C key="n">numeric(12,2)</C>, <>Exact decimals. PostgreSQL&rsquo;s documentation says <X href="https://www.postgresql.org/docs/current/datatype-money.html">not to use floating point for money</X>. Store the currency too if you use more than one</>],
  ["Calendar days", <C key="d">date</C>, "Due dates and birthdays, which have no time zone"],
  ["Moments", <C key="z">timestamptz</C>, "When a payment arrived. It identifies the same instant for staff in different time zones"],
  ["Yes or no", <C key="b">boolean</C>, "Real two-way facts only. Three flags for approved, shipped and cancelled should be one status"],
];

const REFUSED: ReactNode[][] = [
  [<>Add &ldquo;Harbor Dental Inc&rdquo; with a billing email already in use</>, "Unique rule on the billing email, ignoring capitals"],
  ["Create an invoice for order 999, which does not exist", "Foreign key to orders"],
  ["Order minus three desks", "Check that quantity is above zero"],
  ["Set a due date before the issue date", "Check that compares the two dates"],
  ["Record the same bank transfer twice", "Unique bank reference"],
  ["Delete a customer who has orders", "Foreign key from orders"],
  [<>Set the status to &ldquo;shiped&rdquo;</>, "Check against the list of allowed statuses"],
  ["Enter February 30 as an order date", "The date type itself"],
];

const WORKFLOWS: { t: string; more?: LinkItem; rows: [string, string][] }[] = [
  {
    t: "Customer relationship management",
    more: { label: "CRM development", href: "/solutions/crm-development" },
    rows: [
      ["Main entities", "Companies, contacts, opportunities, activities, account owners"],
      ["Relationships", "A company has many contacts and opportunities. Contacts and opportunities are many to many, and the link records each person’s role."],
      ["Validation", "An open opportunity needs an owner, an expected close date and a stage from an agreed list."],
      ["Common mistake", "Typing the company name on each contact, which creates three spellings of one company."],
      ["Reports", "Pipeline by stage and owner. Time spent in each stage needs a stage history, not just the current stage."],
    ],
  },
  {
    t: "Human resources",
    more: { label: "HR system development", href: "/solutions/hrms-development" },
    rows: [
      ["Main entities", "Employees, departments, positions, assignments, leave requests"],
      ["Relationships", "An employee has several assignments over time. A manager is another employee."],
      ["Validation", "Main assignments cannot overlap. Leave cannot end before it starts. Nobody approves their own request."],
      ["Common mistake", "Overwriting the department when someone moves, which quietly changes last year’s headcount."],
      ["Reports", "Headcount by department on any date, and leave balances."],
    ],
  },
  {
    t: "Inventory management",
    more: { label: "Inventory management systems", href: "/solutions/inventory-management-system" },
    rows: [
      ["Main entities", "Products, locations, stock movements, suppliers, purchase orders"],
      ["Relationships", "Each movement belongs to one product and one location. A transfer is two movements saved together."],
      ["Validation", "Every movement has a reason and a quantity other than zero. Decide whether stock may go below zero."],
      ["Common mistake", "Keeping only a current quantity that people overwrite, so nobody can explain a shortage."],
      ["Reports", "Stock by location, items to reorder, and differences found at each count."],
    ],
  },
  {
    t: "Finance and accounting",
    more: { label: "Accounting software", href: "/solutions/accounting-software" },
    rows: [
      ["Main entities", "Accounts, journal entries, entry lines, accounting periods"],
      ["Relationships", "An entry has two or more lines, and each line belongs to one account."],
      ["Validation", "Debits equal credits, and closed periods accept nothing new. The first rule spans several rows, so a simple check constraint cannot enforce it. Save the lines in one transaction and compare the totals before it commits."],
      ["Common mistake", "Editing a posted entry instead of reversing it with a new one."],
      ["Reports", "Trial balance, profit and loss by period, and unpaid invoices by age."],
    ],
  },
  {
    t: "Project management",
    rows: [
      ["Main entities", "Projects, tasks, people, time entries, task dependencies"],
      ["Relationships", "People and projects are many to many, with a role on each link. Tasks can depend on other tasks."],
      ["Validation", "A task cannot depend on itself, directly or through a loop. A time entry needs a person, a date and a positive duration."],
      ["Common mistake", "Listing assignees in one text field separated by commas, which makes workload impossible to count."],
      ["Reports", "Planned against actual hours, and overdue tasks by owner."],
    ],
  },
  {
    t: "Customer portals",
    more: { label: "Building a customer portal", href: "/solutions/customer-portal" },
    rows: [
      ["Main entities", "Customer accounts, portal users, memberships, documents, requests"],
      ["Relationships", "Users and accounts are many to many, because an outside accountant may serve several of your customers."],
      ["Validation", "Every document and request belongs to one account, and the server checks membership each time one is opened."],
      ["Common mistake", "Giving each customer a single login. It gets shared, and you can no longer tell who did what."],
      ["Reports", "Open requests by age, and who opened which document."],
    ],
  },
];

const CHANGE: ReactNode[][] = [
  ["1. Expand", "Add a customer_contacts table. Leave the old column alone", "Drop the new table"],
  ["2. Write both", "Release code that saves each email change in both places. Still allow one contact per customer", "Return to the previous release"],
  ["3. Copy", "Once every running copy of the application writes to both places, copy the existing emails across", "Clear the new table and repeat"],
  ["4. Compare", "Look for emails missing from either side. Continue when there are none", "Fix the cause, clear the new table and copy again"],
  ["5. Switch reads", "Screens, reports and integrations use the new table", "Read the old column, which still matches"],
  ["6. Contract", "Make the old column optional. Then allow several contacts and stop writing it. Remove it in a later release", "Hard to undo, because extra contacts do not fit the old column. Take a backup first"],
];

const MISTAKES: ReactNode[][] = [
  ["One huge table or document", "Empty fields, repeated facts, and changes that affect everything"],
  ["No primary key", "Two identical rows, and no safe way to correct one"],
  ["Relationships that exist only in code", "Orphaned records after an import or a bug. In MongoDB, run scheduled checks for references that point to nothing"],
  ["Wrong data types", "Dates that sort as text, and cents that drift"],
  ["Copying details that change", "Old and new addresses both in use"],
  ["Embedded lists with no limit", <>Slow documents, and a hard stop at MongoDB&rsquo;s <X href="https://www.mongodb.com/docs/manual/reference/limits/">16 MB limit</X></>],
  ["Rules only in the form", "Bad data from every other route in"],
  ["Changing the live database by hand", "Test and live systems that no longer match"],
  ["An overcomplicated first version", "Dozens of tables for features nobody has asked for"],
  ["Designing before understanding the work", "A tidy database that does not match the business"],
];

const CHECKLIST: string[][] = [
  ["Requirements", "Have the people who do the work confirmed the rules, including the exceptions?"],
  ["Entities", "Does each table describe one kind of thing, with a name everyone understands?"],
  ["Relationships", "For each link, do you know how many are allowed on both sides, and whether it is required?"],
  ["Data types", "Is money exact, are dates real dates, and are codes text?"],
  ["Constraints", "Which rules must never be broken, and does the database enforce them?"],
  ["Queries and reports", "Can the ten most important questions be answered from this design?"],
  ["Security", "Who can read and change each table, and do you need every personal detail you collect?"],
  ["Migrations", "Is each change in version control, and tested on realistic data?"],
  ["Backups", "When did you last restore one, and how long did it take?"],
  ["Testing", "Have you tried bad data, duplicate data and two people saving at once?"],
];

const FAQS = [
  {
    question: "Should primary keys be numbers or UUIDs?",
    answer:
      "Both work. Sequential numbers are small and easy to read, but they can reveal how many records you have. UUIDs can be created in several systems without clashing, which helps with offline work and merging data, but they are larger and harder to read out loud. Either way, a hard-to-guess ID does not replace a permission check.",
  },
  {
    question: "Can one application use both a relational and a NoSQL database?",
    answer:
      "Yes. A company might keep orders in PostgreSQL and device readings elsewhere. The price is a second system to secure, back up and keep in step with the first. Start with one, and add another only when you have a workload the first handles badly.",
  },
];

const RELATED_READING: LinkItem[] = [
  { label: "Database design best practices, in brief", href: "/resources/best-practices/database-design-best-practices" },
  { label: "Zero-downtime database migrations", href: "/resources/software-engineering/zero-downtime-database-migrations" },
  { label: "Designing for auditability", href: "/resources/architecture/designing-for-auditability" },
  { label: "How to modernize legacy systems", href: "/blogs/how-to-modernize-legacy-systems" },
  { label: "API-first development", href: "/blogs/api-first-development" },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Custom software development", href: CUSTOM_PATH },
  { label: "Enterprise software development", href: ENTERPRISE_PATH },
  { label: "Software architecture consulting", href: ARCHITECTURE_PATH },
  { label: "Backend development", href: BACKEND_PATH },
  { label: "Database development", href: DATABASE_PATH },
  { label: "Web application development", href: WEBAPP_PATH },
];

const SCHEMA_SQL = `CREATE TABLE invoices (
  id          integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  invoice_no  text NOT NULL UNIQUE,
  order_id    integer NOT NULL REFERENCES orders,
  billed_to   text NOT NULL,
  issued_on   date NOT NULL,
  due_on      date NOT NULL,
  total       numeric(12,2) NOT NULL CHECK (total > 0),
  CHECK (due_on >= issued_on)
);

CREATE TABLE payments (
  id           integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  invoice_id   integer NOT NULL REFERENCES invoices,
  amount       numeric(12,2) NOT NULL CHECK (amount <> 0),
  bank_ref     text UNIQUE,
  reverses_id  integer UNIQUE REFERENCES payments,
  received_at  timestamptz NOT NULL DEFAULT now(),
  -- A payment is positive. A reversal is negative and names the original.
  CHECK ((reverses_id IS NULL) = (amount > 0)),
  -- Every payment that is not a reversal needs a bank reference.
  CHECK (reverses_id IS NOT NULL OR bank_ref IS NOT NULL)
);`;

const PAYMENT_SQL = `BEGIN;

-- 1. Lock this invoice. A second session waits here.
SELECT id FROM invoices WHERE id = 1 FOR UPDATE;

-- 2. Save the payment only if it still fits.
INSERT INTO payments (invoice_id, amount, bank_ref)
SELECT i.id, 1500, 'BANK-7741'
FROM invoices i
WHERE i.id = 1
  AND i.total >= 1500 + (
    SELECT COALESCE(SUM(amount), 0)
    FROM payments
    WHERE invoice_id = i.id
  );

COMMIT;`;

const REPORT_SQL = `WITH paid AS (
  SELECT invoice_id, SUM(amount) AS amount
  FROM payments
  GROUP BY invoice_id
)
SELECT c.id, c.name,
       SUM(i.total - COALESCE(paid.amount, 0)) AS overdue
FROM invoices i
JOIN orders o    ON o.id = i.order_id
JOIN customers c ON c.id = o.customer_id
LEFT JOIN paid   ON paid.invoice_id = i.id
WHERE i.due_on < CURRENT_DATE
GROUP BY c.id, c.name
HAVING SUM(i.total - COALESCE(paid.amount, 0)) > 0
ORDER BY overdue DESC;`;

const ORDER_JSON = `{
  "_id": "order-1",
  "customerId": "customer-1",
  "orderedOn": "2026-10-20",
  "status": "delivered",
  "lines": [
    { "sku": "DESK-01", "name": "Desk", "quantity": 7, "unitPrice": "400.00" },
    { "sku": "CHAIR-01", "name": "Chair", "quantity": 8, "unitPrice": "150.00" }
  ]
}`;

const GRANT_SQL = `-- The application can add payments, but not change or delete them.
GRANT SELECT, INSERT ON payments TO app_user;

-- Locking an invoice needs some update right, so allow the due date only.
GRANT SELECT, INSERT, UPDATE (due_on) ON invoices TO app_user;

-- The reporting tool can only read.
GRANT SELECT ON customers, orders, invoices, payments
  TO report_reader;`;

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const databaseDesignMetadata: Metadata = {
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
    tags: ["Database design", "Data modeling", "Data integrity", "PostgreSQL", "Business applications"],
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
        keywords: ["database design for business applications", "business database design", "relational database design", "data modeling", "database normalization", "database constraints"],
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
 * stacked rows with each value labelled. The explicit roles keep the table
 * readable to assistive technology once CSS changes the display type.
 */
function Rows({ caption, head, rows, minWidth }: { caption: string; head: string[]; rows: ReactNode[][]; minWidth: string }) {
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
                  <span aria-hidden="true" className="block text-xs text-cyan-200/80 md:hidden">{head[j + 1]}</span>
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

function CodeBlock({ title, code }: { title: string; code: string }) {
  return (
    <div className={`${s.cardBase} mt-6 min-w-0 max-w-3xl p-5`}>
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

/* Entity-relationship diagram. Every foreign key in the example schema joins
   two neighbouring boxes, so the grid needs no crossing lines. */

type Entity = { name: string; fields: string[] };

const ENTITIES: Record<string, Entity> = {
  departments: { name: "departments", fields: ["id · primary key", "name"] },
  employees: { name: "employees", fields: ["id · primary key", "department_id", "full_name, work_email"] },
  customers: { name: "customers", fields: ["id · primary key", "name", "billing_email"] },
  orders: { name: "orders", fields: ["id · primary key", "customer_id, sales_rep_id", "ordered_on, status"] },
  invoices: { name: "invoices", fields: ["id · primary key", "order_id, invoice_no", "billed_to, total", "issued_on, due_on"] },
  products: { name: "products", fields: ["id · primary key", "sku, name", "list_price"] },
  order_lines: { name: "order_lines", fields: ["order_id + line_no · primary key", "product_id", "quantity, unit_price"] },
  payments: { name: "payments", fields: ["id · primary key", "invoice_id, bank_ref", "amount, received_at", "reverses_id"] },
};

const LINKS: [string, string, string][] = [
  ["One department", "many employees", "employees.department_id"],
  ["One employee", "many orders, as sales rep", "orders.sales_rep_id"],
  ["One customer", "many orders", "orders.customer_id"],
  ["One order", "many order lines", "order_lines.order_id"],
  ["One product", "many order lines", "order_lines.product_id"],
  ["One order", "many invoices", "invoices.order_id"],
  ["One invoice", "many payments", "payments.invoice_id"],
];

function EntityBox({ id }: { id: string }) {
  const e = ENTITIES[id];
  return (
    <div className="flex h-full flex-col rounded-xl border border-white/15 bg-black/50">
      <p className="border-b border-white/10 px-3 py-2 font-mono text-sm text-cyan-100">{e.name}</p>
      <ul className="space-y-1 px-3 py-2.5 text-xs leading-snug text-white/65">
        {e.fields.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </div>
  );
}

/** A line from the "one" side to the "many" side. */
function Across() {
  return (
    <div className="flex items-center gap-1 text-xs text-cyan-200">
      <span className="pl-1">1</span>
      <span className="h-px min-w-2 flex-1 bg-cyan-300/50" />
      <span className="pr-1">many</span>
    </div>
  );
}

function Down() {
  return (
    <div className="flex flex-col items-center gap-0.5 py-1 text-xs text-cyan-200">
      <span>1</span>
      <span className="h-4 w-px bg-cyan-300/50" />
      <span>many</span>
    </div>
  );
}

function RelationshipDiagram() {
  return (
    <figure className="mt-10">
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 md:p-7">
        <div aria-hidden="true" className="hidden grid-cols-[minmax(0,1fr)_4.5rem_minmax(0,1.1fr)_4.5rem_minmax(0,1fr)] md:grid">
          <EntityBox id="departments" />
          <Across />
          <EntityBox id="employees" />
          <span />
          <p className="self-center text-xs leading-relaxed text-white/55">
            Read each line from 1 to many: one department has many employees.
          </p>

          <span />
          <span />
          <Down />
          <span />
          <span />

          <EntityBox id="customers" />
          <Across />
          <EntityBox id="orders" />
          <Across />
          <EntityBox id="invoices" />

          <span />
          <span />
          <Down />
          <span />
          <Down />

          <EntityBox id="products" />
          <Across />
          <EntityBox id="order_lines" />
          <span />
          <EntityBox id="payments" />
        </div>
        <ul className="space-y-3 md:sr-only">
          {LINKS.map(([one, many, field]) => (
            <li key={field} className="rounded-xl border border-white/10 bg-black/40 px-4 py-3">
              <p className="text-sm text-white/90">
                {one} <span aria-hidden="true" className="text-cyan-200">→</span>
                <span className="sr-only">has</span> {many}
              </p>
              <p className="mt-1 break-words font-mono text-xs text-white/60">{field}</p>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-sm text-white/55">
        The database for our imaginary furniture company: eight tables and seven relationships.
      </figcaption>
    </figure>
  );
}

export function DatabaseDesignArticle() {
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
            Business software is only as reliable as the records underneath it. When a customer exists twice, an invoice belongs to
            no order, or two reports disagree, the cause is often a decision made before the first screen was built. This guide
            follows one business from its everyday rules to tables, relationships and a report it can trust, and then covers
            security, change and recovery.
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
                <><strong className={strong}>Start from the business rules and reports,</strong>{" "}not the screens.</>,
                <><strong className={strong}>Store each fact once</strong>{" "}and link to it. Copy a value only when it must stay as it was, like the price on an old order.</>,
                <><strong className={strong}>Put the important rules in the database,</strong>{" "}so forms, imports and integrations all obey them.</>,
                <><strong className={strong}>Choose relational by default</strong>{" "}for connected records such as orders, invoices and staff. Choose a document database when your data really is document-shaped.</>,
                <><strong className={strong}>Expect change.</strong>{" "}Version every change, and practice restoring your backups.</>,
              ]}
            />
          </aside>

          {/* What */}
          <Section id="what">
            <Header
              id="what-heading"
              copy={{
                kicker: "Definition",
                title: "What is database design?",
                lead: "Database design for business applications means deciding which facts a system keeps, how they relate, and which rules they must always obey. The result is a plan, called a schema, that the software is built on.",
              }}
            />
            <h3 className={h3}>How to design a database, step by step</h3>
            <List
              ordered
              items={[
                "Write down the business rules, the exceptions and the reports you need.",
                "List the things you must keep records about, and how they relate.",
                "Turn them into tables or documents, and give every record an ID.",
                "Add data types and constraints.",
                "Load realistic sample data and run the real reports on it.",
                "Correct the design, and only then build screens on top.",
              ]}
            />
            <p className={prose}>
              The people who do the work should check steps 1, 2 and 5. A developer handles the rest.
            </p>
          </Section>

          {/* Why */}
          <Section id="why">
            <Header
              id="why-heading"
              copy={{
                kicker: "Business impact",
                title: "Why database design matters for business applications",
                lead: "People rarely blame the database. They notice the symptoms below, and each one has a design cause.",
              }}
            />
            <Rows caption="Everyday business problems and the database design cause behind them" head={["What people notice", "Usual design cause", "What it costs"]} rows={PROBLEMS} minWidth="md:min-w-[660px]" />
            <p className={prose}>
              These are cheap to prevent on paper. Once the system holds years of records, the fix has to repair the old data as well
              as the design.
            </p>
          </Section>

          {/* Parts */}
          <Section id="parts">
            <Header
              id="parts-heading"
              copy={{
                kicker: "The basics",
                title: "Tables, records, fields and relationships",
                lead: "A table holds one kind of thing. Each row is one record, and each column is one field. A relationship connects a record in one table to a record in another.",
              }}
            />
            <List
              items={[
                <>A <strong className={strong}>primary key</strong>{" "}identifies one record and never repeats. Names make poor keys, because two customers can share one and names change.</>,
                <>A <strong className={strong}>foreign key</strong>{" "}stores the primary key of a related record. An order holds a customer&rsquo;s ID, not a copy of the customer.</>,
                <>A <strong className={strong}>business identifier</strong>, such as an invoice number, is what people read and quote. Keep it unique, but use a separate internal ID for links.</>,
              ]}
            />
          </Section>

          {/* Example */}
          <Section id="example">
            <Header
              id="example-heading"
              copy={{
                kicker: "Worked example",
                title: "From business rules to a data model",
                lead: "Imagine a company that sells office furniture to other businesses. Today it runs on spreadsheets, and it wants one application for orders, invoices and payments. We will use it for the rest of this guide.",
              }}
            />
            <p className={prose}>
              The first step is to listen. Each sentence the team says about its work becomes a design decision:
            </p>
            <Rows caption="Business rules and the design decisions they lead to" head={["What the business says", "What the design needs"]} rows={RULES} minWidth="md:min-w-[560px]" />
            <p className={prose}>
              Two of these are easy to miss. If nobody mentions deposits, you may allow only one invoice per order. If nobody
              mentions part payments, you may add a simple &ldquo;paid&rdquo; tick box. Both would have to be rebuilt later. So ask about exceptions as carefully as you ask about the normal case.
            </p>
            <RelationshipDiagram />
            <p className={prose}>
              This is a teaching model. A real system would also cover tax, invoice lines, credits, and one transfer that pays several
              invoices. A payment can also point to an earlier payment that it reverses, which the diagram shows only as a field.
            </p>
          </Section>

          {/* Normalization */}
          <Section id="normalization">
            <Header
              id="normalization-heading"
              copy={{
                kicker: "One fact, one place",
                title: "Database normalization and data duplication",
                lead: "Normalization means arranging data so that each fact is stored once. Then a correction is made once, and no old copy is left behind to disagree with it.",
              }}
            />
            <p className={prose}>
              Our company&rsquo;s old order sheet has one row per order, with the customer&rsquo;s name and email, and a cell that
              reads &ldquo;7 desks, 8 chairs&rdquo;. The three usual steps fix it like this:
            </p>
            <List
              items={[
                <><strong className={strong}>First normal form (1NF): one value per field.</strong>{" "}&ldquo;7 desks, 8 chairs&rdquo; becomes two order lines, each with a product and a quantity. Now you can count chairs sold.</>,
                <><strong className={strong}>Second normal form (2NF): every field depends on the whole key.</strong>{" "}An order line is identified by order and line number. The order date depends on the order alone, so it moves to the orders table.</>,
                <><strong className={strong}>Third normal form (3NF): no field depends on another ordinary field.</strong>{" "}The billing email describes the customer, not the order, so it moves to customers.</>,
              ]}
            />
            <p className={prose}>
              Microsoft&rsquo;s guide calls third normal form{" "}
              <X href="https://learn.microsoft.com/en-us/previous-versions/troubleshoot/microsoft-365/microsoft-365-apps/access/database-normalization-description">the highest level necessary for most applications</X>.
              It is not an instruction to split every field into its own table. A customer&rsquo;s name and phone number belong
              together, because they describe the same thing.
            </p>
            <h3 className={h3}>When a copy is correct</h3>
            <p className={prose}>
              Our order lines store a unit price even though products have a list price. These are two facts: the price agreed that day,
              and the price today. The same goes for the name an invoice was billed to, which must not change if the customer is
              renamed next year.
            </p>
            <p className={prose}>
              Sometimes a true copy also makes sense, such as a stored account balance that saves adding up thousands of rows on
              every page. This is <strong className={strong}>denormalization</strong>. Do it when you have measured a slow query, and
              write down three things: which record is the original, what updates the copy, and how you check that they still match.
            </p>
          </Section>

          {/* Relationships */}
          <Section id="relationships">
            <Header
              id="relationships-heading"
              copy={{
                kicker: "Connecting records",
                title: "Designing one-to-one, one-to-many and many-to-many relationships",
                lead: "For each pair of things, ask two questions: how many of these can one of those have, and the same in reverse. The answers decide the structure.",
              }}
            />
            <Rows
              caption="Relationship types in relational and document databases"
              head={["Type", "Example", "In relational tables", "In a document database"]}
              rows={KINDS}
              minWidth="md:min-w-[720px]"
            />
            <p className={prose}>
              A <strong className={strong}>junction table</strong>{" "}often turns out to be a real business record. An enrollment has
              a start date and a grade. Our <C>order_lines</C>{" "}table joins orders and products, and it is also where the quantity
              and price live.
            </p>
            <h3 className={h3}>Embedding or referencing</h3>
            <p className={prose}>
              A document database adds a choice. You can <strong className={strong}>embed</strong>{" "}related data inside a document or{" "}
              <strong className={strong}>reference</strong>{" "}it by ID. Here is one of our orders as a document, simplified to plain
              JSON:
            </p>
            <CodeBlock title="An order as a document: lines embedded, customer referenced" code={ORDER_JSON} />
            <p className={prose}>
              The lines are embedded because they belong to the order, are read with it, and are limited in number. The customer is
              referenced because it exists without the order and changes on its own. MongoDB&rsquo;s guidance follows{" "}
              <X href="https://www.mongodb.com/docs/manual/data-modeling/best-practices/">the same reasoning</X>, and suggests
              referencing when embedded data would grow without limit. In a real collection, store dates and money in the
              database&rsquo;s own date and decimal types, not as text.
            </p>
          </Section>

          {/* Choice */}
          <Section id="choice">
            <Header
              id="choice-heading"
              copy={{
                kicker: "Choosing a database",
                title: "Relational vs NoSQL databases for business applications",
                lead: "Relational databases such as PostgreSQL store linked tables. NoSQL covers several other kinds, including document, key-value and graph databases. Here we compare PostgreSQL with MongoDB, a document database.",
              }}
            />
            <Rows caption="Relational and document databases compared" head={["", "Relational (PostgreSQL)", "Document (MongoDB)"]} rows={MODELS} minWidth="md:min-w-[680px]" />
            <p className={prose}>
              Neither one is always better, and neither scales by itself. MongoDB can spread a collection across servers, but{" "}
              <X href="https://www.mongodb.com/docs/manual/core/sharding-choose-a-shard-key/">the key you choose to divide it by</X>{" "}
              affects how well that works. Before planning for many servers, measure your real load on one.
            </p>
            <p className={prose}>
              For our furniture company we would choose PostgreSQL. Its records are closely linked, its rules involve money, and its
              managers will keep asking new questions. If it sold thousands of items with completely different attributes, a document
              model for the catalog, or a JSON column, would deserve a look.
            </p>
          </Section>

          {/* Constraints */}
          <Section id="constraints">
            <Header
              id="constraints-heading"
              copy={{
                kicker: "Rules the database keeps",
                title: "Choosing data types and constraints",
                lead: "A data type limits what kind of value a field accepts. A constraint is a rule about that value. Together they stop bad data at the last point before it is saved.",
              }}
            />
            <Rows caption="Common data types for business data in PostgreSQL" head={["For", "Use", "Why"]} rows={TYPES} minWidth="md:min-w-[620px]" />
            <p className={prose}>Here are two tables from our example:</p>
            <CodeBlock title="Invoices and payments in PostgreSQL" code={SCHEMA_SQL} />
            <List
              items={[
                <><C>NOT NULL</C>{" "}makes a field required. Leave a field optional only when &ldquo;unknown&rdquo; is a real answer.</>,
                <><C>UNIQUE</C>{" "}stops a second record with the same value.</>,
                <><C>CHECK</C>{" "}tests a condition within one row. It lets an empty value through, so pair it with <C>NOT NULL</C>.</>,
                <><C>REFERENCES</C>{" "}creates a foreign key. The order must exist before it can be invoiced.</>,
              ]}
            />
            <p className={prose}>
              PostgreSQL&rsquo;s documentation covers{" "}
              <X href="https://www.postgresql.org/docs/current/ddl-constraints.html">each constraint in detail</X>. We built the full
              example in PostgreSQL 19 and tried to break it. It refused every one of these:
            </p>
            <Rows caption="Bad data that the example database refused" head={["What we tried", "What stopped it"]} rows={REFUSED} minWidth="md:min-w-[560px]" />
            <p className={prose}>
              A constraint is only as good as the rule behind it. Ours assumes that no two customers share a billing email. If two of them
              used the same outside accountant, it would refuse a real customer. It also cannot spot one company entered under two
              different emails, so show staff possible matches before they save.
            </p>
            <h3 className={h3}>Why checking the form is not enough</h3>
            <p className={prose}>
              A check in the browser helps people fix mistakes early. But data also arrives through imports, integrations, mobile
              apps and scripts, which never see your form, and a browser check can be bypassed. Validate in the form for convenience,
              on the server for security and clear messages, and in the database for the rules that must never be broken.
            </p>
          </Section>

          {/* Integrity */}
          <Section id="integrity">
            <Header
              id="integrity-heading"
              copy={{
                kicker: "Keeping records true",
                title: "Protecting business data integrity",
                lead: "Constraints judge one change at a time. Integrity also depends on changes that belong together, and on people who act at the same moment.",
              }}
            />
            <h3 className={h3}>Two people, one invoice</h3>
            <p className={prose}>
              Invoice INV-1001 is for 4,000. The customer has paid 2,500, so 1,500 is left. Two colleagues each record a payment of
              1,500 at the same moment. The application checks the balance both times, sees 1,500, and accepts both.
            </p>
            <p className={prose}>
              We ran this with two connections open at once. With only the balance check, both payments were saved, and an invoice for
              4,000 had 5,500 paid against it. Then we added one line that locks the invoice first. The code is for your
              developer. The point for everyone is that checking a balance and saving a payment must happen as one step.
            </p>
            <CodeBlock title="Record a payment without exceeding the invoice total" code={PAYMENT_SQL} />
            <p className={prose}>
              This time the second session waited for the first, saw the new total and saved nothing. The application should notice
              that no row was added and say that the invoice is already paid. Two conditions apply. Every part of the system that records payments must take the same lock. And the example relies on
              PostgreSQL&rsquo;s default isolation level,{" "}
              <X href="https://www.postgresql.org/docs/current/transaction-iso.html">Read Committed</X>. Under Repeatable Read, the
              second session would still miss the first payment. If customers do overpay, agree with finance where the extra money is
              recorded.
            </p>
            <p className={prose}>
              <C>BEGIN</C>{" "}and <C>COMMIT</C>{" "}mark a <strong className={strong}>transaction</strong>: everything inside happens,
              or none of it does. Use one whenever two changes only make sense together, such as an order and its lines.
            </p>
            <h3 className={h3}>Status changes and history</h3>
            <List
              items={[
                <><strong className={strong}>Allow only sensible moves.</strong>{" "}A check can limit which statuses exist, but not the order they happen in. Update an order to approved only where its status is still draft. If no row changes, someone got there first.</>,
                <><strong className={strong}>Correct by adding.</strong>{" "}Reverse a wrong payment with a new, negative record that names the original. Editing the old one hides what happened. Our table refuses a second reversal of the same payment, but the code must check that the invoice and amount match.</>,
                <><strong className={strong}>Record who, when, and what changed</strong>{" "}for money, permissions and personal data. Our short guide to <A href="/resources/architecture/designing-for-auditability">designing for auditability</A>{" "}goes further.</>,
              ]}
            />
          </Section>

          {/* Reporting */}
          <Section id="reporting">
            <Header
              id="reporting-heading"
              copy={{
                kicker: "Getting answers out",
                title: "Reports you can trust",
                lead: "The furniture company wanted to know every morning who is overdue. The design can answer that, but only if the question is asked correctly.",
              }}
            />
            <p className={prose}>
              Go back to the original data, where Harbor Dental has paid 2,500 of its 4,000 invoice. The obvious query joins invoices to
              payments, adds up both columns and subtracts. It reported that Harbor Dental owed <strong className={strong}>5,500</strong>. The correct answer is{" "}
              <strong className={strong}>1,500</strong>.
            </p>
            <Rows
              caption="How joining an invoice to two payments counts the invoice twice"
              head={["Row after the join", "Invoice total", "Payment"]}
              rows={[
                ["INV-1001 with the first payment", "4,000", "1,000"],
                ["INV-1001 with the second payment", "4,000 (the same invoice again)", "1,500"],
                ["Sum", "8,000", "2,500"],
              ]}
              minWidth="md:min-w-[520px]"
            />
            <p className={prose}>
              The invoice had two payments, so it appeared twice and its total was counted twice. The query also left out a second
              customer, Pine Street Books, because it had paid nothing and so had no payment to join. The fix is to add up payments
              per invoice first, and to keep invoices that have none:
            </p>
            <CodeBlock title="Overdue balance for each customer today" code={REPORT_SQL} />
            <p className={prose}>
              This returns 1,500 for Harbor Dental and 800 for Pine Street Books, which matches the records. It is a live report. To reproduce a past date, use that date instead of today&rsquo;s and count only the payments received by then. If you allow overpayments, list invoices separately, or
              the extra on one will hide the debt on another. Three habits help:
            </p>
            <List
              items={[
                "Write the most important reports during design, and run them on sample data you can check by hand.",
                "Agree on definitions. “Revenue” may mean ordered, invoiced or paid, and each gives a different number.",
                <>Plan indexes from real queries. PostgreSQL does not automatically index the column that holds a foreign key, though{" "}
                  <X href="https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK">it is often a good idea</X>.</>,
              ]}
            />
          </Section>

          {/* Workflows */}
          <Section id="workflows">
            <Header
              id="workflows-heading"
              copy={{
                kicker: "In practice",
                title: "Database design for six common business workflows",
                lead: "The method stays the same, but each workflow has its own trap. Use these as starting points for a conversation, not as finished designs.",
              }}
            />
            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {WORKFLOWS.map((w) => (
                <div key={w.t} className={`${s.cardBase} min-w-0 p-6`}>
                  <h3 className="text-lg font-medium text-white/90">{w.t}</h3>
                  <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                    {w.rows.map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-xs text-cyan-200/80">{k}</dt>
                        <dd className="mt-0.5 text-white/65">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  {w.more && <p className="mt-4 text-sm"><A href={w.more.href}>{w.more.label}</A></p>}
                </div>
              ))}
            </div>
            <p className={prose}>
              Four of the six mistakes destroy history or detail: a move, a stock change, an accounting entry, a shared login. Before
              you overwrite a value, ask whether anyone will want to know what it was before.
            </p>
          </Section>

          {/* Change */}
          <Section id="change">
            <Header
              id="change-heading"
              copy={{
                kicker: "Long-term growth",
                title: "Planning for future changes with safe migrations",
                lead: "You cannot predict every requirement. You can make sure that changing the database is routine. A migration is a small script that moves the database from one version to the next.",
              }}
            />
            <p className={prose}>
              Adding an optional field or a new table is usually easy. Changing a relationship is harder. Suppose our furniture
              company finds that large customers need several billing contacts, where the design allows one email. A method known as{" "}
              <X href="https://martinfowler.com/bliki/ParallelChange.html">expand and contract</X>{" "}makes that change without a
              risky all-at-once switch:
            </p>
            <Rows caption="Moving from one billing email to several contacts in six steps" head={["Step", "What happens", "If it goes wrong"]} rows={CHANGE} minWidth="md:min-w-[620px]" />
            <p className={prose}>
              Until the last step, the old column stays complete, so you can always go back to reading it. That is backward
              compatibility. If you do return to a release that writes only the old column, start again from step 2 with an empty new table. Old rules need a decision too. Here, the new table does not carry over the rule that a billing
              email belongs to one customer. Some supporting habits:
            </p>
            <List
              items={[
                "Keep migration scripts in version control with the code, and run the same scripts in the same order everywhere.",
                "Make the copy step safe to run twice. In our test, the second run added nothing.",
                "Test on a copy with realistic size and messy data, with personal details masked.",
                <>Check what each change locks. In PostgreSQL, many table changes{" "}
                  <X href="https://www.postgresql.org/docs/current/sql-altertable.html">block all other use of the table</X>{" "}while they run.</>,
                "Tell the owners of reports and integrations. They read the same tables, and they break quietly.",
              ]}
            />
            <p className={prose}>
              Our guide to <A href="/resources/software-engineering/zero-downtime-database-migrations">zero-downtime migrations</A>{" "}
              covers the release side. If the starting point is an old system, read about{" "}
              <A href="/blogs/how-to-modernize-legacy-systems">modernizing legacy systems</A>{" "}first.
            </p>
          </Section>

          {/* Security */}
          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Protecting data",
                title: "Database security and access control",
                lead: "No database makes an application secure by itself. Design decides how much damage one stolen password or one coding mistake can do.",
              }}
            />
            <List
              items={[
                <><strong className={strong}>Least privilege.</strong>{" "}Give each application its own account with only the permissions it needs, and never the administrator account. OWASP&rsquo;s <X href="https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html">database security guidance</X>{" "}also advises a separate read-only account for reporting tools.</>,
                <><strong className={strong}>Credentials.</strong>{" "}Keep database passwords out of source code, and change them when someone with access leaves.</>,
                <><strong className={strong}>Roles.</strong>{" "}Decide who may see salaries, bank details or private notes, and check it on the server. Keeping sensitive fields in their own table makes this simpler.</>,
                <><strong className={strong}>Encryption.</strong>{" "}Encrypt connections to the database, and stored data and backups where your platform supports it. Storage encryption protects a stolen disk. It does not stop someone who signs in with a valid account.</>,
                <><strong className={strong}>Collect less.</strong>{" "}The FTC&rsquo;s advice to businesses is to <X href="https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business">keep only what you need</X>, for only as long as you need it. Give each type of personal data a reason and a deletion date.</>,
                <><strong className={strong}>Audit log.</strong>{" "}Record access and changes to sensitive data where the application itself cannot edit the log.</>,
              ]}
            />
            <p className={prose}>For your developer, this is what least privilege looks like in our example:</p>
            <CodeBlock title="Permissions for two separate accounts" code={GRANT_SQL} />
            <p className={prose}>
              With these permissions, PostgreSQL refused when the application account tried to delete a payment or change an invoice total,
              and when the reporting account tried to edit anything. Neither account should own the tables, because owners have
              these rights already. If several customers share one database, see{" "}
              <A href="/blogs/how-to-build-multi-tenant-saas-application">how to keep each customer&rsquo;s data separate</A>.
            </p>
          </Section>

          {/* Backup */}
          <Section id="backup">
            <Header
              id="backup-heading"
              copy={{
                kicker: "When something breaks",
                title: "Backup, recovery and database maintenance",
                lead: "A backup that nobody has restored is only a hope. The restore is what you need, so that is what you should test.",
              }}
            />
            <p className={prose}>Start with two questions for the business, because the answers decide the setup:</p>
            <List
              items={[
                <><strong className={strong}>How much recent work can we afford to lose?</strong>{" "}A nightly backup can lose a full day. If that is too much, use continuous backup, which can <X href="https://www.postgresql.org/docs/current/continuous-archiving.html">restore the database to a chosen moment</X>.</>,
                <><strong className={strong}>How long can we be down?</strong>{" "}You only know after timing a real restore.</>,
              ]}
            />
            <h3 className={h3}>A routine that works</h3>
            <List
              items={[
                "Run backups automatically, and send an alert when one fails or is missing.",
                "Keep copies in a separate place, under a separate account, so that one mistake or attack cannot remove everything.",
                "Set how long backups are kept, and include them in your data deletion rules.",
                <>Restore to a separate system on a schedule, then compare record counts and a few known totals. CISA also recommends <X href="https://www.cisa.gov/audiences/small-and-medium-businesses/secure-your-business/back-up-business-data">scheduled recovery tests</X>.</>,
              ]}
            />
            <p className={prose}>
              A live replica is not a backup. If someone deletes the wrong records, the replica deletes them too.
            </p>
            <p className={prose}>
              Between incidents, watch disk space, slow queries and failed jobs. A few times a year, remove indexes that no query uses,
              because each one adds work to every write, and add those that slow queries are missing. Archive or delete old records
              according to your retention rules, not when the disk fills up.
            </p>
          </Section>

          {/* Mistakes */}
          <Section id="mistakes">
            <Header id="mistakes-heading" copy={{ kicker: "What to avoid", title: "Common database design mistakes" }} />
            <Rows caption="Common database design mistakes and their consequences" head={["Mistake", "What happens"]} rows={MISTAKES} minWidth="md:min-w-[520px]" />
          </Section>

          {/* Checklist */}
          <Section id="checklist">
            <Header
              id="checklist-heading"
              copy={{
                kicker: "Before you build",
                title: "A practical database design checklist",
                lead: "Go through these with a developer and someone who does the work. An unclear answer is something to settle before writing code.",
              }}
            />
            <Rows caption="Database design checklist for business applications" head={["Area", "Question to answer"]} rows={CHECKLIST} minWidth="md:min-w-[520px]" />
          </Section>

          {/* Custom */}
          <Section id="custom">
            <Header
              id="custom-heading"
              copy={{
                kicker: "Decision",
                title: "When should a business consider custom database design?",
                lead: "Not automatically. If a standard CRM, accounting or HR product fits the way you work, its vendor has already designed the database, and you should use it.",
              }}
            />
            <p className={prose}>
              Our comparison of <A href="/blogs/custom-software-vs-off-the-shelf-software">custom and off-the-shelf software</A>{" "}
              covers that choice. A database of your own becomes worth discussing when several of these are true:
            </p>
            <List
              items={[
                "Your main records do not fit the fields of standard products, and staff keep the real details in notes or spreadsheets.",
                "The same record is retyped in several systems, and nobody is sure which copy is right.",
                "Important reports need manual work every week.",
                "Your approval, pricing or access rules cannot be set up in the tools you have.",
                "You are building a product, and its data is part of what customers pay for.",
              ]}
            />
            <p className={prose}>
              The database is then one part of a larger project. For an internal tool or a system built around your own process, that is{" "}
              <A href={CUSTOM_PATH}>custom software development</A>. When several departments and existing systems must share the same
              records, it becomes <A href={ENTERPRISE_PATH}>enterprise software</A>, and deciding which system owns which record
              matters as much as the tables. Customer portals and other browser-based tools are{" "}
              <A href={WEBAPP_PATH}>web application development</A>, with the rules in this guide enforced in the{" "}
              <A href={BACKEND_PATH}>backend</A>.
            </p>
            <p className={prose}>
              Smaller steps are possible. If you only need the data layer built or repaired, look at{" "}
              <A href={DATABASE_PATH}>database development</A>. If you have a design and want a second opinion before building on it, ask
              for a <A href={ARCHITECTURE_PATH}>software architecture review</A>.
            </p>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Database design questions" }} />
            <div className="mt-10 max-w-3xl divide-y divide-white/5 overflow-hidden rounded-2xl border border-white/5">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          {/* Final thoughts */}
          <Section id="next">
            <Header
              id="next-heading"
              copy={{
                kicker: "Final thoughts",
                title: "Start with one number you do not trust",
                lead: "Good database design is mostly careful listening, written down as rules that a computer can enforce.",
              }}
            />
            <p className={prose}>
              To see how your current data is doing, pick one report that people argue about. Trace a single number back to the records
              behind it. Note every place where a value was retyped, overwritten or guessed. That list is the beginning of your
              requirements, and it is worth having whether you build something new or improve what you own.
            </p>
            <p className={prose}>
              ClickMasters designs and builds custom software and web applications, including the databases underneath them. If you
              are planning one, bring us that list. If a standard product would serve you better, we will say so.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={s.ctaPrimary}>
                Discuss your data model
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </Link>
              <Link href={CUSTOM_PATH} className={s.ctaSecondary}>
                Explore custom software development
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

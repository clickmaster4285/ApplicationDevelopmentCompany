// Blog article: API-first development (/blogs/api-first-development).
//
// A dedicated component rather than the generic markdown blog template, for
// the same reasons as CustomVsOffTheShelfArticle. The post is still registered
// in content/blogs.ts for the blog index, sitemap and "More articles" lists.
//
// Keyword ownership: this post targets "API-first development". These stay
// with other pages:
//   "API development services"        /web-development/api-development
//   "GraphQL vs REST"                 /compare/graphql-vs-rest
//   "API design best practices"       /resources/best-practices/api-design-best-practices
//   "API versioning strategies"       /resources/software-engineering/api-versioning-strategies
//   "enterprise software integration" /blogs/enterprise-software-integration
// Research and audit: docs/SEO-BLOG-API-FIRST-DEVELOPMENT-2026-12.md
//
// Claims policy: no client names, results, statistics, prices or timelines.
// The rental company is an illustration. Technical claims link to primary sources.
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

export const ARTICLE_PATH = "/blogs/api-first-development";
const API_PATH = "/web-development/api-development";
const BACKEND_PATH = "/web-development/backend-development";
const WEBAPP_PATH = "/web-development/web-application-development";

const TITLE = "API-First Development: Practical Guide With Examples";
const DESCRIPTION =
  "What API-first development is, when it is worth it, and one worked OpenAPI contract: how to write it, review it, secure it, test it and change it safely.";
const H1 = "API-First Development: How to Build Web Applications That Connect to Your Other Systems";
export const PUBLISHED = "2026-12-29";
const MODIFIED = "2026-12-29";
const READ_TIME = "23 min read";

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blogs" },
  { name: "API-First Development", path: ARTICLE_PATH },
];

const TOC: TocItem[] = [
  { id: "what", label: "What it is" },
  { id: "layers", label: "How the layers connect" },
  { id: "contract", label: "Designing the contract" },
  { id: "style", label: "REST vs GraphQL" },
  { id: "backend", label: "Backend architecture" },
  { id: "security", label: "API security" },
  { id: "versioning", label: "Changing an API safely" },
  { id: "integrations", label: "Third-party APIs" },
  { id: "performance", label: "Speed and scale" },
  { id: "testing", label: "Testing and docs" },
  { id: "process", label: "10-step process and tools" },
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

const API_VS_CODE: { q: string; api: string; code: string }[] = [
  { q: "What comes first", api: "The contract: operations, fields, permissions and errors", code: "The working code; the API description is generated from it" },
  { q: "Who shapes it", api: "Everyone who will use it, before it is built", code: "Mostly the backend developer" },
  { q: "When other teams start", api: "Once the contract is agreed, against a mock version", code: "Once the endpoints work" },
  { q: "Where mistakes appear", api: "In a review, where they cost an edit", code: "During integration, where they cost rework" },
  { q: "Main risk", api: "Designing for needs nobody has yet", code: "Exposing the database as the API by accident" },
  { q: "Fits best", api: "Several consumers, separate teams, partners or mobile apps", code: "One team, one screen, an idea still changing daily" },
];

const TRADE: { gain: string; how: string; price: string }[] = [
  { gain: "Teams work at the same time", how: "The frontend builds against a mock while the backend builds the real thing", price: "Design time before anyone sees a working screen" },
  { gain: "Mistakes surface earlier", how: "A missing field or permission shows up in the review", price: "The people who will use the API must attend, and read it" },
  { gain: "One set of rules for every app", how: "Web, mobile and partners call the same backend", price: "A change for one of them can now affect them all" },
  { gain: "New connections start from something stable", how: "A partner gets a documented interface, not a database export", price: "Published fields are promises, and removing one takes planning" },
];

const TOOLS: { stage: string; tools: ReactNode; does: string }[] = [
  { stage: "Write", tools: <X href="https://spec.openapis.org/oas/latest.html">OpenAPI</X>, does: "Keeps the contract as a text file in version control, next to the code" },
  { stage: "Check the style", tools: <X href="https://github.com/stoplightio/spectral">Spectral</X>, does: "Fails the build when names, errors or descriptions break your rules" },
  { stage: "Mock", tools: <X href="https://github.com/stoplightio/prism">Prism</X>, does: "Returns example replies, so screens can start before the backend. Ask it for the errors as well as the success" },
  { stage: "Generate", tools: <X href="https://openapi-generator.tech/">OpenAPI Generator</X>, does: "Creates client code, server outlines and documentation from the contract" },
  { stage: "Catch breaking changes", tools: <X href="https://github.com/oasdiff/oasdiff">oasdiff</X>, does: "Compares the old and new contract, and can stop a release that would break existing callers" },
  { stage: "Test consumers", tools: <X href="https://docs.pact.io/">Pact</X>, does: "Checks that the backend still provides what each consumer uses" },
];

const WALK: { layer: string; does: string; promise: string }[] = [
  { layer: "Browser", does: "The customer picks a machine and dates. The page checks the form and sends the request.", promise: "Which fields are needed, and in what format" },
  { layer: "API", does: "Confirms who is calling and that the request has the right shape.", promise: "One error format for every rejection" },
  { layer: "Business logic", does: "Checks that this person may book for this company, and that rental rules allow the dates.", promise: "A clear reason when the answer is no" },
  { layer: "Database", does: "Reserves the machine and saves the booking in one transaction, so two customers cannot both get the last one.", promise: "Nothing: the tables stay private" },
  { layer: "API", does: "Replies at once: the booking exists and is waiting for a deposit.", promise: "The status, when the hold expires and where to pay" },
  { layer: "Payment provider", does: "Takes the deposit on its own page, then sends the backend a signed notification. The backend, not the browser, records the payment.", promise: "Only a payment link; the provider's own format never reaches the portal" },
  { layer: "Background job", does: "Creates the invoice in the accounting system, and retries if that system is down.", promise: "The booking is valid even if the invoice is late" },
  { layer: "Browser", does: "Asks for the booking again and shows it as confirmed.", promise: "The same booking format as before" },
];

const OPENAPI = `openapi: 3.1.0
info:
  title: Rental API
  version: "1.0"
paths:
  /v1/bookings:
    post:
      summary: Book a machine
      parameters:
        - name: Idempotency-Key
          in: header
          required: true
          schema: { type: string }
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [equipment_type, depot_id, start_date, end_date]
              properties:
                equipment_type: { type: string }
                depot_id: { type: string }
                start_date: { type: string, format: date }
                end_date:
                  type: string
                  format: date
                  description: Last day of the rental, included.
      responses:
        "201": { description: Held until the deposit is paid }
        "409": { description: Nothing free on those dates }`;

const REQUEST = `POST /v1/bookings
Idempotency-Key: 5f0c1f5e-9a43-4b0e-8a86-3f1f2b7f6c11
Content-Type: application/json

{
  "equipment_type": "mini-excavator",
  "depot_id": "dep_12",
  "start_date": "2027-03-08",
  "end_date": "2027-03-12"
}`;

const CREATED = `HTTP/1.1 201 Created
Location: /v1/bookings/bkg_7Qm2xK
Content-Type: application/json

{
  "id": "bkg_7Qm2xK",
  "status": "awaiting_deposit",
  "equipment_type": "mini-excavator",
  "depot_id": "dep_12",
  "start_date": "2027-03-08",
  "end_date": "2027-03-12",
  "hold_expires_at": "2027-03-01T15:30:00Z",
  "payment_url": "https://rental.example.com/pay/bkg_7Qm2xK"
}`;

const CONFLICT = `HTTP/1.1 409 Conflict
Content-Type: application/problem+json

{
  "type": "https://example.com/problems/unavailable",
  "title": "Not available for these dates",
  "status": 409,
  "detail": "No mini-excavator is free at this depot.",
  "next_available_date": "2027-03-15"
}`;

const REVIEW: { who: string; asks: string; changed: string }[] = [
  { who: "Frontend developer", asks: "Can I build the whole screen, including loading, empty and error states, from this?", changed: "next_available_date was added, so the page can suggest new dates" },
  { who: "Backend developer", asks: "Can we keep this promise under load, and without calling a slow system first?", changed: "The invoice number was left out, because accounting may answer later" },
  { who: "Business owner", asks: "Do the statuses match how we really work?", changed: "awaiting_deposit was separated from confirmed" },
  { who: "Security reviewer", asks: "Who may call this, for which records, and what does the reply reveal?", changed: "The number of machines left is not shown, because competitors could track it" },
  { who: "Support team", asks: "What will a customer read us over the phone when it fails?", changed: "Every error has a stable type and a plain sentence" },
];

const STYLE: { q: string; rest: string; gql: string }[] = [
  { q: "How data is fetched", rest: "Each address returns a set shape", gql: "The caller lists the fields it wants" },
  { q: "Caching", rest: "Works with ordinary HTTP caches", gql: "Needs client-side or extra setup" },
  { q: "Performance risk", rest: "Too many calls to fill one screen", gql: "One query that asks for too much" },
  { q: "Changing it", rest: "Add fields; new version for breaking changes", gql: "Add fields; mark old ones deprecated" },
  { q: "Developer experience", rest: "Familiar, and works with almost any tool", gql: "Typed schema and flexible queries, with more to learn" },
  { q: "Running it", rest: "Limits per endpoint", gql: "Limits on query depth and cost" },
  { q: "Good fit", rest: "Partners, simple records, files, webhooks", gql: "Several apps showing the same data in different shapes" },
];

const BACKEND: { concern: string; home: string; wrong: string }[] = [
  { concern: "Checking the shape of a request", home: "At the edge of the API, using the contract", wrong: "Bad data reaches business rules and fails in confusing ways" },
  { concern: "Business rules", home: "Application services, separate from web and database code", wrong: "The portal and the depot screen follow different rules" },
  { concern: "Permission to act on a record", home: "Next to the business rule, on every request", wrong: "One endpoint forgets, and customers can read each other's data" },
  { concern: "Protection from double booking", home: "The database: transactions and constraints", wrong: "Two requests pass the check at the same moment" },
  { concern: "Slow or unreliable work", home: "Background jobs with retries", wrong: "Customers wait on, or fail because of, somebody else's system" },
  { concern: "Outside systems", home: "One adapter for each provider", wrong: "The provider's field names spread through your code and your API" },
];

const SECURITY: { check: string; test: string }[] = [
  { check: "Every request proves who is calling, and expired sessions stop working", test: "Repeat a request after signing out. It should be refused (401)." },
  { check: "Every record is checked against the caller, not only the endpoint", test: "Sign in as customer A and request customer B's booking. The answer should be the same 404 as for a booking that does not exist; a 403 would confirm that it exists." },
  { check: "Replies contain only fields on an agreed list, and callers cannot set protected ones", test: "Send \"status\": \"confirmed\" when creating a booking. It should be rejected or ignored, never saved." },
  { check: "Each user, partner and service account has the least access it needs", test: "Use the partner key on a staff endpoint. It should be refused (403)." },
  { check: "Input is validated for type, length and range", test: "Send a five-year rental and a 10 MB text field. Both should be refused with a clear reason." },
  { check: "Requests, page sizes and costly actions are limited per caller", test: "Ask for 100,000 records, then repeat a search in a loop. The page size should be capped, and the loop should receive 429." },
  { check: "Valuable actions are protected from abuse, not only from errors", test: "Try to hold every machine without paying. Holds should expire, and the number per customer should be limited." },
  { check: "All traffic uses HTTPS, and secrets live outside the code", test: "Search the repository, and the code sent to the browser, for keys. There should be none." },
  { check: "Dependencies are tracked and patched", test: "Ask how quickly a critical fix would reach production, and who would notice it was needed." },
  { check: "Sign-in failures and refused requests are logged, without secrets", test: "Trigger a burst of refusals. An alert should reach a person." },
];

const CHANGES: { change: string; safe: string; why: string }[] = [
  { change: "Add an optional field to a request or a reply", safe: "Usually safe", why: "Safe if callers ignore fields they do not know; say so in the contract" },
  { change: "Add a new status value", safe: "Often breaks", why: "An older app may crash or show a blank for a value it has never seen. State that the list can grow, and what to show for unknown values" },
  { change: "Make an optional field required", safe: "Breaks", why: "Existing callers do not send it. Keep it optional with a default, or wait for a new version" },
  { change: "Tighten a rule, such as a shorter maximum length", safe: "Breaks", why: "Requests that worked yesterday are refused today" },
  { change: "Let a field in a reply be empty that never was", safe: "Breaks", why: "Callers were entitled to assume a value" },
  { change: "Rename or remove a field", safe: "Breaks", why: "Add the new field, support both, then remove the old one when nobody uses it" },
  { change: "Change the default sort order or page size", safe: "Can break", why: "Screens and exports may rely on it without anyone knowing" },
  { change: "Keep the field but change its meaning", safe: "Breaks silently", why: "If end_date stops including the last day, every test of the format still passes and every invoice is wrong" },
];

const FAILURES: { event: string; response: string }[] = [
  { event: "The payment provider does not answer in time", response: "Treat the result as unknown, not failed. Look it up, or repeat the request with the same idempotency key if the provider supports one. Check how long it keeps keys." },
  { event: "The same notification arrives twice", response: "Store the event ID and ignore repeats." },
  { event: "Notifications arrive in the wrong order", response: "Use them as a prompt to fetch the current state, instead of trusting the sequence." },
  { event: "Payment succeeds after the hold has expired", response: "Decide this with the business first: confirm if a machine is still free, otherwise refund and tell the customer." },
  { event: "The provider limits your requests", response: "Slow down, respect its Retry-After header, and move bulk work to quiet hours." },
  { event: "The accounting system is down for a day", response: "Accept bookings, queue the invoices and alert someone when the queue grows." },
  { event: "The provider retires the version you use", response: "Keep a named owner on its announcement list and a test that runs against its sandbox." },
];

const TESTS: { kind: string; catches: string; example: string }[] = [
  { kind: "Unit", catches: "Wrong business rules", example: "A rental cannot end before it starts" },
  { kind: "Integration", catches: "Faults between code, database and queues", example: "Two simultaneous requests for the last machine give one booking and one 409" },
  { kind: "Contract", catches: "The API and its consumers drifting apart", example: "The reply still contains every field the portal reads" },
  { kind: "Security", catches: "Missing permission checks", example: "Customer A receives a refusal for customer B's booking" },
  { kind: "End to end", catches: "Broken customer journeys", example: "Book, pay in the provider's test mode, see the confirmation" },
  { kind: "Load", catches: "Limits you have not met yet", example: "The Monday morning peak, with realistic amounts of data" },
];

const STEPS: { step: string; body: ReactNode; output: string }[] = [
  { step: "Requirements discovery", body: "List the tasks people need to complete, who may do each one, and which system owns each piece of data.", output: "Tasks, roles, consumers and data owners" },
  { step: "Architecture planning", body: "Choose the simplest structure that fits. Decide what must happen immediately and what can wait.", output: "A one-page diagram and recorded decisions" },
  { step: "API contract design", body: "Write the contract for one valuable task and review it with its consumers.", output: "An agreed contract and a mock" },
  { step: "Backend development", body: "Build the rules, data and jobs behind the contract.", output: "Working endpoints in a test environment" },
  { step: "Frontend integration", body: "Build screens against the mock, then switch to the real API early and often.", output: "The task working in the browser" },
  { step: "Authentication and authorization", body: "Agree on roles at step 1 and enforce them from the first endpoint; here, review them all together.", output: "A tested permission table" },
  { step: "Integration testing", body: "Include the outside systems, using their test accounts and deliberate failures.", output: "Failure cases that behave as planned" },
  { step: "Security validation", body: "Work through the checklist above, and add a penetration test where the risk justifies it.", output: "Findings fixed or accepted by a named person" },
  { step: "Deployment", body: "Release the API change before the screens that need it, to a few users first.", output: "A release you can reverse" },
  { step: "Monitoring and maintenance", body: "Watch errors and response times by endpoint and by consumer, and review the contract as needs change.", output: "Alerts, usage by consumer, a change log" },
];

const FAQS = [
  {
    question: "What is the difference between API development and API integration?",
    answer:
      "API development creates an interface to your own data and functions, and you decide the contract. API integration connects to an interface someone else controls, so you adapt to their limits and changes. Most business applications need both: the booking API in this guide is development, and its payment connection is integration.",
  },
  {
    question: "Is API-first the same as design-first?",
    answer:
      "They overlap, and many people use them interchangeably. Design-first describes the order of work: write the API description before the code. API-first is the wider decision to treat the API as a product that every application depends on. You can design first for a single project without running the whole company that way.",
  },
  {
    question: "Do API-first applications need microservices or an API gateway?",
    answer:
      "No. One application with a clear contract can serve a website, a mobile app and partners. Services can be split later behind the same contract. A gateway helps when several APIs or partners need shared rules for routing, keys and limits. It does not know which customer owns which booking, so your backend must still check that.",
  },
  {
    question: "Can we adopt API-first in an application that already exists?",
    answer:
      "Yes, one capability at a time. Pick a feature that a second consumer needs, write the contract it should have had, and put that in front of the existing code. New screens use the contract while old ones keep working. Our guide to [modernizing legacy systems](/blogs/how-to-modernize-legacy-systems) covers larger replacements.",
  },
  {
    question: "Does API-first help with AI agents?",
    answer:
      "It gives them a safer route in than reading your database or clicking through screens. An agent is another consumer: it needs clear descriptions, its own credentials with narrow permissions, limits, and human approval for actions that are costly or hard to undo. Our [AI agent development](/ai-data-cloud-development/ai-agent-development) page shows how those permissions are set.",
  },
  {
    question: "What decides how long API development takes and what it costs?",
    answer:
      "Mostly the number of outside systems and how good their documentation and test accounts are, then the number of consumers, the permission rules and any compliance needs. Writing the contract first makes an estimate more reliable, because it shows what is being built. [Contact us](/contact) for a written quote, or see [what drives API integration cost](/cost/api-integration-cost).",
  },
];

const RELATED_READING: LinkItem[] = [
  { label: "How to build a multi-tenant SaaS application", href: "/blogs/how-to-build-multi-tenant-saas-application" },
  { label: "Enterprise software integration guide", href: "/blogs/enterprise-software-integration" },
  { label: "API design best practices", href: "/resources/best-practices/api-design-best-practices" },
  { label: "Idempotency in APIs", href: "/resources/software-engineering/idempotency-in-apis" },
  { label: "Monolith vs microservices", href: "/compare/monolith-vs-microservices" },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "API development and integration", href: API_PATH },
  { label: "Backend development", href: BACKEND_PATH },
  { label: "Web application development", href: WEBAPP_PATH },
  { label: "Frontend development", href: "/web-development/frontend-development" },
  { label: "Full-stack development", href: "/web-development/full-stack-development" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const apiFirstMetadata: Metadata = {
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
    tags: ["API-first development", "API contracts", "Backend architecture", "Web applications", "API security"],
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
        keywords: ["API-first development", "API-first vs code-first", "API contract", "API-first architecture", "third-party API integration"],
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
      <span aria-hidden="true" className="text-cyan-300/80">↕</span>
      {children}
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function ApiFirstDevelopmentArticle() {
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
            API-first development means agreeing how your systems will talk to each other before anyone builds them. The
            agreement, called a contract, comes first. The web app, the mobile app, the backend and your partners then all
            build to it. This guide covers when that is worth the effort, and follows a single equipment booking from the
            browser to the database and out to a payment provider, with an example contract, its errors and the changes
            that break things later.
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
                <><strong className={strong}>What it is.</strong> You write and review the API contract first: what can be asked for, by whom, and what comes back. Code follows.</>,
                <><strong className={strong}>When to use it.</strong> When more than one app, team or partner depends on the backend, or soon will. One team with one screen can often start simpler.</>,
                <><strong className={strong}>How to start.</strong> Take one valuable task, write its request, reply and errors, and let its users review them. Then mock it, build it and test the code against it.</>,
                <><strong className={strong}>What goes wrong later.</strong> New status values, old app versions and silent payment providers cause more trouble than the choice of framework.</>,
              ]}
            />
          </aside>

          {/* What */}
          <Section id="what">
            <Header
              id="what-heading"
              copy={{
                kicker: "Definition",
                title: "What is API-first development?",
                lead: "API-first development is an approach in which the interface between systems is designed, reviewed and agreed before the systems are built. Teams then treat that interface as a product that other people depend on. The opposite, code-first, builds the software and describes its interface afterward.",
              }}
            />
            <p className={prose}>
              An API is how one program asks another for data or for something to be done. The{" "}
              <strong className={strong}>API contract</strong> is the written agreement behind it: the available operations, the
              fields, who may use them, and what happens when something goes wrong. For HTTP APIs it is usually written in the{" "}
              <X href="https://spec.openapis.org/oas/latest.html">OpenAPI</X> format, which both people and tools can read. In
              GraphQL, the schema does the same job.
            </p>
            <p className={prose}>
              The approach is common, at least in part. In Postman&rsquo;s{" "}
              <X href="https://www.postman.com/state-of-api/2025/">2025 survey</X>{" "}
              of more than 5,700 developers, architects and executives, 82% said their organization was API-first to some
              degree, but only 25% fully. Postman sells API tools and surveyed people who work with APIs, so
              the figures lean toward companies like that.
            </p>
            <h3 className={h3}>API-first vs code-first development</h3>
            <Table caption="API-first compared with code-first development" minWidth="min-w-[660px]" head={["Question", "API-first", "Code-first"]}>
              {API_VS_CODE.map((r) => (
                <tr key={r.q}>
                  <th scope="row" className={rowHead}>{r.q}</th>
                  <td className={td}>{r.api}</td>
                  <td className={td}>{r.code}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              The order matters because code can do things a contract cannot express. The OpenAPI Initiative{" "}
              <X href="https://learn.openapis.org/best-practices.html">recommends designing first</X>{" "}
              for that reason: teams that write code first may have to change it later, or publish an incomplete description.
            </p>
            <h3 className={h3}>Benefits of API-first development, and what each one costs</h3>
            <Table caption="Benefits of API-first development, how each one arises and its price" minWidth="min-w-[660px]" head={["Benefit", "Where it comes from", "What you pay for it"]}>
              {TRADE.map((r) => (
                <tr key={r.gain}>
                  <th scope="row" className={rowHead}>{r.gain}</th>
                  <td className={td}>{r.how}</td>
                  <td className={td}>{r.price}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <h3 className={h3}>When a simpler approach is enough</h3>
            <p className={prose}>
              If one small team is building one web application, a formal contract may slow you down. Many modern web frameworks
              let pages call server code directly, so there may be no separate API to design at all. That is a reasonable start,
              as long as business rules stay out of the page code, so that an API can be added in front of them later.
            </p>
            <p className={prose}>
              Move to a contract when the first of these becomes real: a mobile app, a partner who wants access, a second team, or
              another internal system that needs the same data.
            </p>
          </Section>

          {/* Layers */}
          <Section id="layers">
            <Header
              id="layers-heading"
              copy={{
                kicker: "The whole picture",
                title: "How APIs, backend systems and web applications work together",
                lead: "The web application is what people see. The backend applies the rules and stores the data. The API is the only door between them, and mobile apps, partners and other systems use the same door. In an API-first architecture, the contract describes that door and hides everything behind it.",
              }}
            />
            <Example title="An equipment rental company">
              <p>
                Customers book machines through a web portal. Depot staff use a separate screen to hand them over. A large
                contractor wants its own purchasing system to book directly. Deposits go through a payment provider, and invoices
                live in the accounting system. We will follow one booking through every layer and use it for the rest of this guide.
              </p>
            </Example>
            <figure className="mt-10">
              <ol aria-label="Architecture of the rental application, from the applications people use down to the outside systems" className="grid gap-3">
                <Layer name="Consumers" boxes={[["Customer portal", "Web application"], ["Depot screen", "Web application"], ["Contractor's system", "Partner"]]} />
                <Link2>Requests and replies, in the agreed format</Link2>
                <Layer accent name="API contract" boxes={[["Bookings", "Create, view, cancel"], ["Equipment", "Search, availability"]]} />
                <Link2>Only valid requests from known callers pass</Link2>
                <Layer name="Backend" boxes={[["Business logic", "Rules and permissions"], ["Background jobs", "Invoices, reminders"], ["Database", "Private to the backend"]]} />
                <Link2>One adapter for each provider, with time limits and retries</Link2>
                <Layer name="Outside systems" boxes={[["Payment provider", "Deposits"], ["Accounting system", "Invoices"]]} />
              </ol>
              <figcaption className="mt-3 max-w-3xl text-sm text-white/55">
                Three consumers share one contract. The backend can be one application; the boxes show responsibilities, not
                separate servers.
              </figcaption>
            </figure>
            <h3 className={h3}>One booking, step by step</h3>
            <Table caption="How one booking moves through the browser, API, backend, database and outside systems" minWidth="min-w-[700px]" head={["Layer", "What it does", "What the contract promises"]}>
              {WALK.map((r, i) => (
                <tr key={i}>
                  <th scope="row" className={rowHead}>{i + 1}. {r.layer}</th>
                  <td className={td}>{r.does}</td>
                  <td className={td}>{r.promise}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              The contractor&rsquo;s system follows the same path except for payment. A program cannot fill in a payment page, so
              the contract needs another rule for it, such as booking on account. An early contract review brings out exactly this
              kind of question.
            </p>
            <p className={prose}>
              Notice what the browser never sees: the payment provider&rsquo;s secret key, the accounting system and the database
              tables. The company can replace any of the three without changing the contract the portal relies on. That separation is most of what{" "}
              <A href={WEBAPP_PATH}>web application development</A> for connected businesses has to get right.
            </p>
          </Section>

          {/* Contract */}
          <Section id="contract">
            <Header
              id="contract-heading"
              copy={{
                kicker: "Design",
                title: "How to design an API contract before writing code",
                lead: "Start with the people and systems that will call the API, and the task each one wants to finish. Write the request, the reply and every refusal for one task. Review it with its users, then agree on it. Endpoints follow from tasks, and database tables should not appear at all.",
              }}
            />
            <List
              items={[
                <><strong className={strong}>List the consumers and their tasks.</strong> &ldquo;Book a machine for these dates&rdquo; is a task. &ldquo;Update the reservations table&rdquo; is not.</>,
                <><strong className={strong}>Name the things involved.</strong> Bookings, equipment and depots become resources with predictable addresses. Microsoft&rsquo;s <X href="https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design">API design guidance</X> warns against mirroring the internal structure of a database.</>,
                <><strong className={strong}>Use HTTP as intended.</strong> GET reads, POST creates, PATCH changes part of a record. A status code tells software what happened; the body tells people.</>,
                <><strong className={strong}>Settle lists early.</strong> Decide how results are filtered, sorted and split into pages while there are still few of them. For example, <code className="text-cyan-100/90">GET /v1/bookings?status=confirmed&amp;sort=start_date&amp;limit=25</code> returns up to 25 bookings and, if there are more, a marker for the next page. Adding pages later breaks every caller that expected everything at once.</>,
                <><strong className={strong}>Write the refusals.</strong> Not signed in (401), not allowed (403), not found (404), not available (409), breaks a rule (422), too many requests (429). These are easy to forget, and screens depend on them.</>,
              ]}
            />
            <h3 className={h3}>What a contract looks like</h3>
            <p className={prose}>
              This is a shortened contract for one operation, in OpenAPI format. You do not need to know the notation to review it: it
              says what must be sent, in what form, and which answers are possible. A full version would describe the replies in the
              same detail.
            </p>
            <div className="mt-8">
              <CodeBlock title="Contract extract: book a machine" code={OPENAPI} />
            </div>
            <p className={prose}>
              In use, it produces exchanges like the ones below. The key at the top lets the portal repeat the request safely if
              the connection drops, because the backend stores each key with its result and returns that result instead of booking
              twice. The error uses{" "}
              <X href="https://www.rfc-editor.org/rfc/rfc9457.html">Problem Details</X>, a standard format for API errors that
              allows extra fields. Here, <code className="text-cyan-100/90">next_available_date</code>{" "}is the first start date that would work for a rental of the same length. The payment link is the rental company&rsquo;s own address. It opens the provider&rsquo;s page only when the customer follows it, so a slow provider does not delay the booking. Sign-in details are left out for clarity.
            </p>
            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              <div className="min-w-0 lg:col-span-2">
                <CodeBlock title="Request: book a machine" code={REQUEST} />
              </div>
              <CodeBlock title="Reply: the booking is held" code={CREATED} />
              <CodeBlock title="Reply: nothing free on those dates" code={CONFLICT} />
            </div>
            <p className={prose}>
              The contract also lists every status a booking can have:{" "}
              <code className="text-cyan-100/90">awaiting_deposit</code>, <code className="text-cyan-100/90">confirmed</code>,{" "}
              <code className="text-cyan-100/90">expired</code> and <code className="text-cyan-100/90">cancelled</code>. A screen needs something sensible to show for each, and for any status added later.
            </p>
            <h3 className={h3}>Review it with everyone who depends on it</h3>
            <p className={prose}>
              A first review can be one focused meeting. Each person asks a different question, and in our example each one
              changed something:
            </p>
            <Table caption="Questions to ask in an API contract review, with example changes" minWidth="min-w-[680px]" head={["Who", "Their question", "What changed in the example"]}>
              {REVIEW.map((r) => (
                <tr key={r.who}>
                  <th scope="row" className={rowHead}>{r.who}</th>
                  <td className={td}>{r.asks}</td>
                  <td className={td}>{r.changed}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              Once the contract is agreed, a <A href="#tools">mocking tool</A> can turn it into a stand-in API that returns example replies. The{" "}
              <A href="/web-development/frontend-development">frontend</A> team builds real screens against the mock while the backend
              team builds the real thing. Connect the two as soon as one endpoint works, because a mock agrees with everything.
            </p>
            <h3 className={h3}>What the contract cannot tell you</h3>
            <p className={prose}>
              A contract describes shape much better than meaning. Without its description line, ours would say only that <code className="text-cyan-100/90">end_date</code> is a date, and one team might charge for that day while another does not. Write such rules in plain sentences beside the field: whether
              dates are inclusive, which time zone applies, how fresh availability is, and what happens when a hold runs out.
            </p>
          </Section>

          {/* REST vs GraphQL */}
          <Section id="style">
            <Header
              id="style-heading"
              copy={{
                kicker: "API style",
                title: "REST vs GraphQL: which should the contract use?",
                lead: "Start with REST unless several applications need the same data in clearly different shapes. REST works with almost any partner, tool and cache. GraphQL lets each screen ask for exactly the fields it needs, but takes more work to limit and cache. API-first works with either, and one product can use both.",
              }}
            />
            <Table caption="REST compared with GraphQL for web applications" minWidth="min-w-[640px]" head={["Question", "REST", "GraphQL"]}>
              {STYLE.map((r) => (
                <tr key={r.q}>
                  <th scope="row" className={rowHead}>{r.q}</th>
                  <td className={td}>{r.rest}</td>
                  <td className={td}>{r.gql}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              The GraphQL project&rsquo;s own guidance covers its trade-offs well, including{" "}
              <X href="https://graphql.org/learn/caching/">caching</X> and{" "}
              <X href="https://graphql.org/learn/performance/">limiting expensive queries</X>. The rental company would choose
              REST: its contractor needs something any system can call, and its two screens show similar data. Our{" "}
              <A href="/compare/graphql-vs-rest">GraphQL vs REST comparison</A> covers how to choose.
            </p>
          </Section>

          {/* Backend */}
          <Section id="backend">
            <Header
              id="backend-heading"
              copy={{
                kicker: "Behind the door",
                title: "What backend architecture keeps an API stable?",
                lead: "One in which each responsibility has a single home, and the format sent to callers is separate from the way data is stored. Then the inside can change while the contract stays still.",
              }}
            />
            <Table caption="Where each backend responsibility belongs and what goes wrong otherwise" minWidth="min-w-[700px]" head={["Responsibility", "Where it belongs", "What goes wrong elsewhere"]}>
              {BACKEND.map((r) => (
                <tr key={r.concern}>
                  <th scope="row" className={rowHead}>{r.concern}</th>
                  <td className={td}>{r.home}</td>
                  <td className={td}>{r.wrong}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              All of this fits in one well-organized application. Splitting it into{" "}
              <A href="/compare/monolith-vs-microservices">microservices</A> adds network calls, more deployments and harder
              debugging, so it needs a reason, such as teams that must release separately. The callers should not be able to tell
              either way.
            </p>
            <p className={prose}>
              When two consumers want very different things, resist adding special cases for each. A separate{" "}
              <X href="https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends">
                backend for each frontend
              </X>{" "}
              can help, but it is one more thing to run, so try a well-chosen optional parameter first.
            </p>
            <InlineCta
              text={
                <>
                  Rules scattered across screens, or an API that mirrors your tables? <A href={BACKEND_PATH}>Backend development</A>{" "}
                  puts the logic, data and jobs behind a contract your applications can rely on.
                </>
              }
              label="Explore backend development"
              href={BACKEND_PATH}
            />
          </Section>

          {/* Security */}
          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Protection",
                title: "How do you secure an API behind a web application?",
                lead: "Check who is calling, then check what they may do with this particular record, on every request. Signing in answers only the first question. After that, limit what each caller can send, read and repeat, and record what was refused. The checklist below gives a test for each point.",
              }}
            />
            <p className={prose}>
              <strong className={strong}>Authentication</strong> establishes who the caller is.{" "}
              <strong className={strong}>Authorization</strong>{" "}
              decides what they may do. A common and serious mistake is
              checking the first and assuming the second. A signed-in customer replaces the booking ID in the address with another one and sees a different company&rsquo;s booking. OWASP calls this{" "}
              <X href="https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/">
                broken object level authorization
              </X>{" "}
              and puts it first in its API Security Top 10. Hard-to-guess IDs are a useful extra layer, but only checking ownership on every request fixes the problem.
            </p>
            <h3 className={h3}>Security checklist, with a test for each item</h3>
            <Table caption="API security checklist with a practical test for each item" minWidth="min-w-[640px]" head={["What should be true", "How to test it, and what should happen"]}>
              {SECURITY.map((r) => (
                <tr key={r.check}>
                  <th scope="row" className={rowHead}>{r.check}</th>
                  <td className={td}>{r.test}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              Choose sign-in by type of caller. For people using your own web application, a server-side session in a secure cookie
              is often simpler than handling tokens in the browser. It needs protection against cross-site request forgery. For
              partners and other systems, use separate, revocable credentials with narrow permissions. Signed tokens (JWTs) are
              one option among several, and are harder to cancel before they expire.
            </p>
            <p className={prose}>
              Review against OWASP&rsquo;s{" "}
              <X href="https://api-security.owasp.org/editions/2023/en/0x11-t10/">full list</X>{" "}as well.
            </p>
          </Section>

          {/* Change */}
          <Section id="versioning">
            <Header
              id="versioning-heading"
              copy={{
                kicker: "Change",
                title: "How do you change an API without breaking the apps that use it?",
                lead: "Add new things instead of altering old ones. When a change must break something, publish a new version, run both and retire the old one with notice. Watch for changes that only look like additions. You can update your own web application today, but not a partner's code or an old app on somebody's phone.",
              }}
            />
            <Table caption="Common API changes and whether they break existing consumers" minWidth="min-w-[720px]" head={["Change", "Effect", "Why, and what to do"]}>
              {CHANGES.map((r) => (
                <tr key={r.change}>
                  <th scope="row" className={rowHead}>{r.change}</th>
                  <td className={td}>{r.safe}</td>
                  <td className={td}>{r.why}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <h3 className={h3}>How to rename a field without breaking anyone</h3>
            <p className={prose}>
              Suppose the rental company wants <code className="text-cyan-100/90">depot_id</code>{" "}
              to become <code className="text-cyan-100/90">pickup_depot_id</code>, because returns to another depot are coming.
              This is the safe order:
            </p>
            <List
              items={[
                <><strong className={strong}>Add.</strong> Replies carry both names with the same value. Requests accept either one. If a caller sends both with different values, refuse the request instead of guessing.</>,
                <><strong className={strong}>Announce.</strong> Mark the old name as deprecated in the contract, with a removal date and the new name to use.</>,
                <><strong className={strong}>Watch.</strong> Record which callers still send the old name. You cannot see who still reads it in replies, so ask them.</>,
                <><strong className={strong}>Remove.</strong> Drop it in the next major version. The old version keeps both names until it is retired.</>,
              ]}
            />
            <h3 className={h3}>When you do need a new version</h3>
            <p className={prose}>
              Put the version where callers can see it, such as <code className="text-cyan-100/90">/v1/</code> in the address, and
              raise it only for changes that break. Header-based versions keep addresses clean but are easier to overlook. Our
              guide to <A href="/resources/software-engineering/api-versioning-strategies">API versioning strategies</A> covers the wider discipline. Whichever you choose, retiring the old version is the real work:
            </p>
            <List
              items={[
                "Run both versions side by side, with one set of business rules behind them.",
                <>Announce the date in documentation and in the replies themselves. The <X href="https://www.rfc-editor.org/rfc/rfc9745.html">Deprecation</X> and <X href="https://www.rfc-editor.org/rfc/rfc8594.html">Sunset</X> headers are published formats for this.</>,
                "Record which consumer calls which version. Without that you cannot know who will break.",
                "Contact the last few callers directly, then switch it off. Forgotten versions rarely get security fixes.",
              ]}
            />
          </Section>

          {/* Integrations */}
          <Section id="integrations">
            <Header
              id="integrations-heading"
              copy={{
                kicker: "Other people's systems",
                title: "How to integrate third-party APIs without depending on their uptime",
                lead: "Assume every outside system will be slow, unavailable or changed at some point, and decide beforehand what your customers should experience when it is.",
              }}
            />
            <p className={prose}>
              First decide what must happen while the customer waits. The deposit must. The invoice need not. Anything that can
              wait goes to a background job, so a problem in accounting never stops a booking.
            </p>
            <Table caption="Third-party API failures and how the application should respond" minWidth="min-w-[640px]" head={["What happens", "What the application should do"]}>
              {FAILURES.map((r) => (
                <tr key={r.event}>
                  <th scope="row" className={rowHead}>{r.event}</th>
                  <td className={td}>{r.response}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <h3 className={h3}>Retry with care</h3>
            <p className={prose}>
              A timeout does not tell you whether the other side did the work. The{" "}
              <X href="https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2">HTTP standard</X> says clients should not
              automatically repeat a request that may have a second effect, unless they know a repeat is harmless or that the
              first was never applied. An idempotency key gives you that assurance where the provider supports it, as{" "}
              <X href="https://docs.stripe.com/api/idempotent_requests">Stripe</X>{" "}
              does. Space retries out, add some randomness so
              that callers do not all return at once, and stop after a few. Amazon&rsquo;s engineers explain{" "}
              <X href="https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter">the reasoning</X>.
            </p>
            <h3 className={h3}>Before you commit to a provider&rsquo;s API</h3>
            <List
              items={[
                "Does your plan include API access, and what are its limits?",
                "Is there a test environment that behaves like the real one?",
                "Can credentials be restricted to the actions you need, and replaced without downtime?",
                "Does it send signed notifications, or must you keep asking for changes?",
                "How much notice does it give before retiring a version?",
                "Whose field wins when both systems hold the same customer? Write the mapping down.",
                "What would it take to leave?",
              ]}
            />
            <p className={prose}>
              Treat what comes back as untrusted input. OWASP lists{" "}
              <X href="https://api-security.owasp.org/editions/2023/en/0xaa-unsafe-consumption-of-apis/">
                unsafe consumption of APIs
              </X>{" "}
              as a risk of its own, because teams check their users&rsquo; data more carefully than a well-known company&rsquo;s.
              Incoming notifications need their signature verified too; see{" "}
              <A href="/resources/software-engineering/webhooks-done-right">webhooks done right</A>. If you are connecting
              several business systems rather than one application, start with our guide to{" "}
              <A href="/blogs/enterprise-software-integration">enterprise software integration</A>.
            </p>
            <InlineCta
              text={
                <>
                  Connecting a CRM, ERP, payment or inventory system? <A href={API_PATH}>API development and integration</A> covers
                  the contract, the mapping and what happens when the other side is down.
                </>
              }
              label="Discuss your API requirements"
              href="/contact"
            />
          </Section>

          {/* Performance */}
          <Section id="performance">
            <Header
              id="performance-heading"
              copy={{
                kicker: "Speed and growth",
                title: "What makes an API fast and scalable?",
                lead: "Doing less work per request. Look first at slow queries, large replies, too many calls per screen and work done while the caller waits. The framework is rarely the first thing to change. Several of these are decided in the contract, which is why it pays to settle them early.",
              }}
            />
            <List
              items={[
                <><strong className={strong}>Count the calls per screen.</strong> A page that makes thirty requests can be slow on a phone even when each one is quick. Shape endpoints around tasks.</>,
                <><strong className={strong}>Send less.</strong> Use pages for lists, leave out fields nobody reads and compress large replies.</>,
                <><strong className={strong}>Cache what can be slightly old.</strong> The equipment catalog can be cached for an hour. Availability cannot decide a booking from a cache; the database must have the last word.</>,
                <><strong className={strong}>Move slow work out of the request.</strong> Accept a large report, reply that it is in progress and let the caller check back.</>,
                <><strong className={strong}>Limit each caller.</strong> <A href="/resources/software-engineering/rate-limiting-throttling">Rate limits</A> stop one partner&rsquo;s faulty script from slowing everyone else.</>,
              ]}
            />
            <p className={prose}>
              Agree on a target per task, such as how long a search may take at the busiest hour, and test with realistic amounts
              of data. If a screen is already slow, our guide to{" "}
              <A href="/blogs/web-application-performance-optimization">web application performance optimization</A>{" "}
              shows how to find out whether the browser, the network, the code or the database is responsible.
            </p>
          </Section>

          {/* Testing */}
          <Section id="testing">
            <Header
              id="testing-heading"
              copy={{
                kicker: "Proof",
                title: "How do you test an API and keep its documentation true?",
                lead: "Check the running code against the contract in every build, test the business rules and permissions separately, and generate the reference pages from the same file. A contract nobody checks slowly becomes a description of last year's API, and people stop trusting it.",
              }}
            />
            <Table caption="Types of API test, what each one catches and an example" minWidth="min-w-[640px]" head={["Test", "Catches", "Example"]}>
              {TESTS.map((r) => (
                <tr key={r.kind}>
                  <th scope="row" className={rowHead}>{r.kind}</th>
                  <td className={td}>{r.catches}</td>
                  <td className={td}>{r.example}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <p className={prose}>
              Contract tests deserve attention because they find breaks without running every system together. The simple start
              is to validate real replies against the OpenAPI file in every build. A stricter version, consumer-driven testing,
              has each consumer record what it actually uses, and the backend must keep satisfying it. Our{" "}
              <A href="/resources/qa-testing/api-testing-postman-contract-ci">API testing guide</A> covers running contract tests on every change.
            </p>
            <p className={prose}>
              Then write by hand what a generated page cannot hold: how to make a first successful call, what each error means for
              the user, the limits, and a dated change log. Give it to a developer who has never seen the system, and watch where
              they stop.
            </p>
          </Section>

          {/* Process */}
          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "Workflow",
                title: "An API-first development process in 10 steps",
                lead: "Work out the task, agree on the contract, build both sides against it, test, release and watch. Go through all ten steps for one valuable task first, such as making a booking, then repeat for the next. Designing every endpoint up front is only a slower way to guess.",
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
                      <span className="text-white/80">Output: </span>
                      {x.output}.
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <h3 id="tools" className={`${h3} scroll-mt-28`}>API-first tools for each stage</h3>
            <p className={prose}>
              You need fewer than most lists suggest. This is one free, open-source option for each job, and commercial platforms
              combine several of them. Start with the first three, and add the breaking-change check before your first outside
              consumer arrives.
            </p>
            <Table caption="Tools for each stage of API-first development" minWidth="min-w-[620px]" head={["Stage", "Example tool", "What it does for you"]}>
              {TOOLS.map((r) => (
                <tr key={r.stage}>
                  <th scope="row" className={rowHead}>{r.stage}</th>
                  <td className={td}>{r.tools}</td>
                  <td className={td}>{r.does}</td>
                </tr>
              ))}
            </Table>
            <ScrollHint />
            <h3 className={h3}>Keeping several APIs consistent</h3>
            <p className={prose}>
              One API can live on good habits. Once there are several, write the habits down: a short style guide for names, dates, errors
              and pages, checked automatically whenever a contract changes. Keep a list of every API with its owner, its consumers
              and the versions still running. Let teams propose changes in the same place they review code, so the decision and
              its reasons stay together. Approve exceptions rarely, and record them.
            </p>
            <h3 className={h3}>Mistakes that undo the benefits</h3>
            <List
              items={[
                <><strong className={strong}>Nobody owns the contract.</strong> Name one person who approves changes, even if everyone may propose them.</>,
                <><strong className={strong}>The machinery arrives before the need.</strong> Gateways, service meshes and dozens of services do not improve an unclear contract.</>,
                <><strong className={strong}>Only the happy path is watched.</strong> A rise in refused requests is often the first sign of a broken consumer or an attack.</>,
              ]}
            />
            <p className={prose}>
              If one group owns the contract, the backend and the screens, as in{" "}
              <A href="/web-development/full-stack-development">full-stack development</A>, the review is quicker. It is still
              worth doing, because the next consumer may not be in the room.
            </p>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "API-first development FAQs" }} />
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
                title: "Plan the next connection before you need it",
                lead: "Choose one task that a second system will soon need. Write its request, its reply and its three most likely refusals on a single page, then show it to whoever would use it. Their questions will tell you whether you need a contract, a conversation or nothing yet.",
              }}
            />
            <p className={prose}>
              If you would like a second opinion, contact us with the applications involved and what should pass between them. We
              will suggest the simplest approach that fits, including when that is not a custom API.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={s.ctaPrimary}>
                Discuss your application
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </Link>
              <Link href={WEBAPP_PATH} className={s.ctaSecondary}>
                Explore web application development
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

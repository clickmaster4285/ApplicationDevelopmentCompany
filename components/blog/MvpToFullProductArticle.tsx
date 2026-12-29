// Blog article: MVP to full product (/blogs/mvp-to-full-product).
//
// A dedicated component rather than the generic markdown blog template, for
// the same reasons as CustomVsOffTheShelfArticle. The post is still registered
// in content/blogs.ts for the blog index, sitemap and "More articles" lists.
//
// Keyword ownership: this post targets "MVP to full product" (deciding what to
// invest in after a first release). These stay with other pages:
//   "MVP development company / process"   /software-development/mvp-development
//   "MVP to SaaS", billing, migration     /blogs/mvp-to-saas
//   "technical debt for startups"         /blogs/technical-debt-why-startups-should-care
//   "modular monoliths"                   /resources/architecture/modular-monoliths
// Research and audit: docs/SEO-BLOG-MVP-TO-FULL-PRODUCT-2026-12.md
//
// Claims policy: no client names, results, prices or timelines. The garage
// product is an illustration. The query figures were measured on PostgreSQL 19
// (PGlite) with the table described in the docs file; rerun before changing.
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

export const ARTICLE_PATH = "/blogs/mvp-to-full-product";
const MVP_PATH = "/software-development/mvp-development";
const SAAS_PATH = "/software-development/saas-development";
const ARCH_PATH = "/software-development/software-architecture-consulting";
const CUSTOM_PATH = "/software-development/custom-software-development";
const ENTERPRISE_PATH = "/software-development/enterprise-software-development";

const TITLE = "MVP to Full Product: How to Grow Without a Rewrite";
const DESCRIPTION =
  "How to take an MVP to a full product: what to build first, when it is ready to grow, who to hire next, and whether to extend, refactor or rewrite it.";
const H1 = "MVP to Full Product: How to Build a First Version That Can Grow";
export const PUBLISHED = "2026-12-29";
const MODIFIED = "2026-12-29";
const READ_TIME = "28 min read";

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blogs" },
  { name: "MVP to Full Product", path: ARTICLE_PATH },
];

const TOC: TocItem[] = [
  { id: "what", label: "What an MVP is" },
  { id: "scope", label: "What to build" },
  { id: "process", label: "Idea to release" },
  { id: "architecture", label: "Architecture" },
  { id: "stack", label: "Technology stack" },
  { id: "safeguards", label: "What not to cut" },
  { id: "validate", label: "Validating it" },
  { id: "ready", label: "Readiness framework" },
  { id: "scale", label: "Scaling step by step" },
  { id: "debt", label: "Technical debt" },
  { id: "rewrite", label: "Refactor or rewrite" },
  { id: "team", label: "The team you need" },
  { id: "saas", label: "Becoming SaaS" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "roadmap", label: "Roadmap" },
  { id: "help", label: "When to get help" },
  { id: "faq", label: "FAQs" },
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

const STAGES_COMPARED: { q: string; prototype: string; mvp: string; full: string }[] = [
  { q: "Question it answers", prototype: "Does this idea make sense to people?", mvp: "Will people use it for a real task, and return?", full: "Can we serve many customers well, and profitably?" },
  { q: "Who uses it", prototype: "Test participants", mvp: "Real users with real data", full: "Customers who depend on it" },
  { q: "Scope", prototype: "Screens, often with nothing behind them", mvp: "One workflow, complete from start to finish", full: "The whole job, including exceptions and administration" },
  { q: "Code", prototype: "Expected to be thrown away", mvp: "Small, but safe to use and to change", full: "Maintained by a team over years" },
  { q: "Finished when", prototype: "You know what to build", mvp: "You have an answer, even if it is no", full: "Never: it changes with its customers" },
];

const FEATURES: { type: string; test: string; example: string; action: string }[] = [
  { type: "Essential", test: "Without it, nobody can finish the core task", example: "Create an estimate, send it, approve it", action: "Build it properly" },
  { type: "Supports validation", test: "Without it, you cannot tell whether the idea works", example: "A record of each estimate sent, opened and approved", action: "Build the smallest version" },
  { type: "Can be done by hand", test: "It is needed, but rarely, or by few people", example: "Setting up a new garage; monthly invoices", action: "Do it manually and count how often" },
  { type: "Future enhancement", test: "It improves a task people already complete", example: "Reminders, templates, reports", action: "Wait for evidence" },
  { type: "Unnecessary complexity", test: "It solves a problem you do not have yet", example: "A plug-in system, five languages, separate services", action: "Leave it out, and write down why" },
];

const PROCESS: { stage: string; purpose: string; output: string }[] = [
  { stage: "Problem and market research", purpose: "Find out what people do today, what it costs them and how common it is", output: "One sentence naming the user, the problem and the current workaround" },
  { stage: "Assumption and core journey", purpose: "Choose the riskiest belief and the one task that tests it", output: "The result that would confirm it, the workflow step by step, and a list of exclusions" },
  { stage: "Interface design", purpose: "Test understanding before writing code", output: "A clickable prototype that a few real users have tried" },
  { stage: "Architecture", purpose: "Settle the few decisions that are hard to reverse", output: "A one-page record: data model, modules, hosting, and the reasons" },
  { stage: "Development and testing", purpose: "Build the workflow in thin, complete slices, and protect money, permissions and data", output: "Working software people can try early, with automated tests for the core workflow" },
  { stage: "Deployment", purpose: "Release without fear, and undo without drama", output: "A repeatable release, a rollback and a restored backup" },
  { stage: "Feedback", purpose: "Compare what happened with what you predicted", output: "A decision: continue, change direction or stop" },
];

const ARCHITECTURES: { q: string; mono: string; modular: string; micro: string }[] = [
  { q: "What it is", mono: "One application, with few internal boundaries", modular: "One application, divided into modules with clear interfaces", micro: "Several applications that communicate over a network" },
  { q: "Speed at the start", mono: "Fastest", modular: "Nearly as fast, with some discipline", micro: "Slowest: each service needs its own release and monitoring" },
  { q: "Changing your mind", mono: "Easy at first, harder as parts tangle", modular: "Easy inside a module, moderate between modules", micro: "Easy inside a service, hard between services" },
  { q: "Scaling", mono: "The whole application together", modular: "The whole application together", micro: "Each service separately" },
  { q: "Typical failure", mono: "Every change touches everything", modular: "Boundaries are ignored because nothing enforces them", micro: "Network faults and data that disagrees between services" },
  { q: "Often fits", mono: "Short experiments and very small tools", modular: "Many products with one or a few teams", micro: "Several teams, or parts with very different needs" },
];

const STACK: { factor: string; ask: string }[] = [
  { factor: "Team expertise", ask: "What can this team build, debug and run at two in the morning?" },
  { factor: "Development speed", ask: "Does it provide sign-in, forms, database changes and admin screens, or must you build them?" },
  { factor: "Maintainability", ask: "Is it documented and maintained, and could you hire someone to take it over next year?" },
  { factor: "Hosting and integrations", ask: "Can a managed service run it, and do the systems you must connect to support it?" },
  { factor: "Long-term cost", ask: "What grows with users: licenses, usage fees or staff time? What would leaving involve?" },
];

const SAFEGUARDS: { area: string; now: string; wait: string }[] = [
  { area: "Sign-in", now: "A proven library or provider, with secure password reset", wait: "Company single sign-on, unless your first buyers require it" },
  { area: "Permissions", now: "Checked on the server for every request", wait: "Custom roles that customers design themselves" },
  { area: "Input", now: "Everything from outside is validated on the server", wait: "Elaborate import tools" },
  { area: "Database", now: "Required fields, links and unique rules enforced by the database; versioned changes", wait: "Read replicas and splitting data across servers" },
  { area: "Tests", now: "The core workflow, money, permissions and deletion", wait: "High coverage of screens that may disappear" },
  { area: "Errors and logs", now: "Failures are recorded and reach a person", wait: "A full tracing platform" },
  { area: "Backups", now: "Automatic, and restored once as a rehearsal", wait: "A standby system in a second region" },
  { area: "Dependencies", now: "Versions are fixed and security alerts are read", wait: "An internal package mirror" },
  { area: "Settings", now: "Passwords and keys kept out of the code; test and live separated", wait: "A central configuration service" },
  { area: "Releases", now: "One command to release, one to go back", wait: "Gradual rollout to a share of users" },
];

const MEASURES: { measure: string; tells: string; misleads: string }[] = [
  { measure: "Activation", tells: "Whether new users reach the first useful result", misleads: "You count sign-ups, or define the result too loosely" },
  { measure: "Core task completion", tells: "Where people give up", misleads: "You finish the task for them" },
  { measure: "Retention", tells: "Whether the problem returns, and whether they choose you again", misleads: "You check weekly for a task people do once a quarter" },
  { measure: "Feature use", tells: "What matters and what can go", misleads: "You read low use as low value: exports may be rare but decisive" },
  { measure: "Support requests", tells: "What confuses people or breaks", misleads: "Silence is taken for satisfaction" },
  { measure: "Conversion to paying", tells: "Whether the value exceeds the price", misleads: "Early customers are friends, or the discount is permanent" },
  { measure: "Interviews", tells: "Why the numbers look as they do", misleads: "You ask what they would like instead of what they did last time" },
];

const READINESS: { dimension: string; signal: string; means: string; investigate: string; action: string }[] = [
  { dimension: "Product validation", signal: "Use stops when you stop reminding people", means: "The problem is rare, or the result is not worth the effort", investigate: "Interviews with people who left; the step where they stopped", action: "Validate more" },
  { dimension: "Functionality", signal: "The same workaround appears at several customers", means: "The core job is not finished inside the product", investigate: "Watch the workaround; ask what happens before and after it", action: "Add the missing piece" },
  { dimension: "Engineering quality", signal: "Similar features take longer each time; fixes break other things", means: "Parts depend on each other in ways nobody planned", investigate: "Which files change together; where defects cluster", action: "Fix the structure" },
  { dimension: "Performance", signal: "Screens get slower as data or use grows", means: "Wasted work, or a real limit of the hardware", investigate: "The slowest requests and queries, before the size of the server", action: "Fix the waste, then add capacity" },
  { dimension: "Reliability", signal: "Customers report problems before you do; releases are postponed", means: "Nobody is watching, or nobody trusts the release process", investigate: "Recent failures; the date of the last restore test", action: "Make releases and recovery routine" },
  { dimension: "Security", signal: "A permission is enforced only by a hidden button", means: "Anyone who tries can get past it", investigate: "Access rules, stored secrets, outdated packages", action: "Fix now, whatever else is planned" },
  { dimension: "Business readiness", signal: "Support or setup costs grow as fast as revenue", means: "Growth would multiply a loss", investigate: "Hours and costs per customer; why customers leave", action: "Fix the price or onboarding before growing" },
];

const LADDER: { q: string; no: string; how: string }[] = [
  { q: "Do people finish the core task, return without being chased, and pay enough to cover what they cost you, or show that they will?", no: "Validate more", how: "Change the offer, the price, the audience, the onboarding or the workflow. Do not scale anything." },
  { q: "Can they finish the core job without a workaround?", no: "Add the missing piece", how: "Build what several customers already do by hand to finish the same job. New jobs come later. If people get lost, fix the flow before adding to it." },
  { q: "Can the team change, release and recover the product safely and predictably?", no: "Fix the structure", how: "Add tests and alerts, separate tangled modules, rehearse a restore and make releases routine." },
  { q: "Does it stay fast at the busiest hour, with wasteful queries already fixed?", no: "Add capacity", how: "If the server itself is the limit, use a larger one or more copies. If it is waiting for something else, fix that first." },
];

const SCALING: { kind: string; means: string; helps: string; not: string }[] = [
  { kind: "Database optimization", means: "Better queries, indexes and smaller results", helps: "A few screens are slow as data grows", not: "Each request already does little work" },
  { kind: "Application optimization", means: "Less work per request; slow tasks moved to a queue", helps: "Exports, emails or imports hold people up", not: "The time is spent waiting for another system" },
  { kind: "Vertical scaling", means: "A larger server", helps: "Memory or processor is full and you need a quick, simple step", not: "Work is blocked by locks or one slow query" },
  { kind: "Horizontal scaling", means: "More copies of the application", helps: "Many requests at once, and no copy stores user state", not: "All copies wait for the same database" },
  { kind: "Decomposition", means: "Moving one module into its own service", helps: "One part has very different needs, or its own team", not: "The module's boundary is still unclear" },
];

const DEBT: { level: string; example: string; impact: string; response: string }[] = [
  { level: "Critical", example: "Permissions missing on the server; backups never restored", impact: "One event could expose or lose customer data", response: "Stop and fix it now" },
  { level: "High priority", example: "Price rules copied into six places that change every month", impact: "Slows each release and causes repeated defects", response: "Fix it together with the next change in that area" },
  { level: "Manageable", example: "An awkward admin screen that rarely changes", impact: "Annoying, but costs little", response: "Record it, and improve it when you are there anyway" },
  { level: "Deliberately deferred", example: "One region, one server size, manual setup of customers", impact: "None until a known limit is reached", response: "Write down the signal that would change your mind" },
];

const CHOICES: { q: string; extend: string; refactor: string; rewrite: string }[] = [
  { q: "Choose it when", extend: "New requirements fit the current modules", refactor: "It does the right thing, but is hard to change", rewrite: "A basic assumption is wrong and blocks something you must do" },
  { q: "Evidence", extend: "Similar changes take similar effort", refactor: "Delays and defects cluster in a few modules", rewrite: "You tried to change it, and can show why it costs more than replacing it" },
  { q: "What customers notice", extend: "New features", refactor: "Little at first, then faster improvements", rewrite: "Little until it is ready, then some differences; one part at a time shortens the wait" },
  { q: "Main risk", extend: "Adding to a weakness nobody has named", refactor: "Tidying code that never changes", rewrite: "Lost behavior, a feature freeze and a moving target; less if you replace one part" },
  { q: "Data", extend: "Small, versioned changes", refactor: "Mostly unchanged", rewrite: "Migrated, checked and reversible" },
  { q: "Stop if", extend: "Each addition needs an exception", refactor: "Changes are no longer getting easier", rewrite: "The first replaced part does not deliver its benefit" },
];

const REWRITE_QUESTIONS: ReactNode[] = [
  <>Which specific requirement can the current product not meet? &ldquo;The code is old&rdquo; is not an answer.</>,
  <>Have we tried the smallest change that could work, and what happened?</>,
  <>Can we replace only the part that blocks us?</>,
  <>Who will support the old version, and which features will wait?</>,
  <>How will we find the rules that exist only in the old code?</>,
  <>What result after the first part would make us stop?</>,
];

const MISTAKES: { mistake: string; result: string; prevention: string }[] = [
  { mistake: "Treating feedback as a to-do list, before demand is proven", result: "A product shaped by whoever asked last, and no clearer answer", prevention: "Record the problem behind each request, who shares it and what evidence it should change" },
  { mistake: "Overengineering or rewriting too early", result: "The market moves while you build flexibility nobody uses", prevention: "Name the measured problem that each new component solves" },
  { mistake: "Ignoring debt and refactoring too late", result: "The only people who understand the code become the bottleneck", prevention: "Improve the modules you change most, as you change them" },
  { mistake: "Leaving tests and security for later", result: "Releases become rare, and one gap can cost a customer's trust", prevention: "Treat the launch safeguards as part of the scope" },
  { mistake: "Having no order of priorities", result: "Everything is started and little is finished", prevention: "Choose one main goal for each phase" },
];

const TEAM: { signal: string; role: string; first: string }[] = [
  { signal: "Everything is a priority, and decisions wait", role: "A product owner with the authority to say no", first: "Give one founder the final word, and publish what you will not build" },
  { signal: "Releases slip and old defects return", role: "An engineer who looks after tests and releases", first: "Pause one feature and automate the checks for the core task" },
  { signal: "Customers report outages before you do", role: "Someone who runs production, or a managed hosting service", first: "Set up alerts, and name who responds this week" },
  { signal: "Only one person understands the code", role: "A second experienced engineer", first: "Have someone else make the next release, with that person watching" },
  { signal: "New customers ask the same questions every week", role: "A person for onboarding and support", first: "Fix the most common question inside the product" },
  { signal: "Customers stay, but few people hear of you", role: "Sales or marketing", first: "Let a founder sell, and record which channel brings customers who stay" },
];

const ROADMAP: { phase: string; objective: string; tasks: string; evidence: string; outcome: string }[] = [
  { phase: "Validate the core product", objective: "Learn whether the problem and the workflow are right", tasks: "Release one workflow; interview people who stop; close gaps that force a workaround", evidence: "Users you do not know complete the task without a workaround, return, and pay or commit to paying", outcome: "A reason to continue, change or stop" },
  { phase: "Stabilize the essentials", objective: "Make the core task dependable", tasks: "Fix common failures; rehearse a restore; alert on errors", evidence: "You hear about faults before customers tell you", outcome: "People can rely on it for real work" },
  { phase: "Strengthen the foundations", objective: "Make change safe and predictable", tasks: "Test the core; separate tangled modules; automate releases", evidence: "Similar changes take similar effort", outcome: "More people can work on it at once" },
  { phase: "Remove measured limits", objective: "Fix what is slow in real use", tasks: "Fix queries, queue heavy work, then add capacity", evidence: "The busiest hour is within the target you set", outcome: "Growth no longer makes it slower" },
  { phase: "Expand the product", objective: "Cover neighboring jobs for the same customers", tasks: "Test each new job as you tested the first; remove what nobody uses", evidence: "New features are used by the people who asked, and by others", outcome: "Customers replace other tools with yours" },
  { phase: "Prepare for larger customers", objective: "Meet stricter demands without separate versions", tasks: "Company sign-in, audit records, support routines, contracts", evidence: "A demanding customer starts without custom code", outcome: "Larger sales do not slow the product down" },
  { phase: "Review regularly", objective: "Keep decisions matched to reality", tasks: "Repeat the assessment; revisit old decisions; retire features", evidence: "Each large investment names the signal behind it", outcome: "The product changes on purpose, not by accident" },
];

const CHECKLIST: string[] = [
  "People outside your own network complete the core task without a workaround, return and pay.",
  "You can name the measured limit you are about to remove.",
  "The slowest requests and queries have been examined, and the obvious ones fixed.",
  "Tests cover the core workflow, permissions and payments.",
  "A release can be undone, and someone has done it.",
  "A backup has been restored and the data checked.",
  "An alert reaches a person when the core task fails.",
  "You know roughly what each customer costs to host and support.",
  "New customers can start without a developer, or you know how many you can set up by hand.",
  "Outside services have known limits, and you know what happens when you reach them.",
];

const FAQS = [
  {
    question: "What is the difference between an MVP and a full product?",
    answer:
      "An MVP exists to answer a question: will people use this for a real task? A full product exists to serve customers who already rely on it. It covers exceptions, administration, support and larger volumes that an MVP can leave out or handle by hand.",
  },
  {
    question: "How long should MVP development take?",
    answer:
      "There is no reliable standard. It depends on the workflow, the systems it must connect to and the rules that apply to its data. A better control is scope: if the plan contains more than one core workflow, cut it before you ask for an estimate.",
  },
  {
    question: "Should an MVP use microservices?",
    answer:
      "Rarely. A small team learns faster with one application, because there is less to run and boundaries are cheaper to move. Consider moving one part out when it needs its own scaling, release schedule or team, and its boundary has been stable for some time.",
  },
  {
    question: "Can a no-code MVP become a full product?",
    answer:
      "Sometimes. It can carry a simple workflow for a long time. Plan to move when the tool blocks a rule, an integration or a level of access control you need, or when its fees outgrow its value. Export your data regularly and keep a written description of the rules.",
  },
  {
    question: "Who should own the code and accounts?",
    answer:
      "Your company, from the first day. Hold the code repository, hosting, domain, app store and payment accounts in the company's name, and give developers access. Check that contracts assign the rights to the code.",
  },
  {
    question: "How long does it take to go from MVP to full product?",
    answer:
      "Be wary of a fixed number, because the end point differs for every product. What sets the pace is how quickly you get clear evidence, how much of the MVP is safe to keep, and how demanding the next customers are. Plan one phase at a time, and estimate only the phase you are in.",
  },
  {
    question: "What is the difference between an MVP, an MMP and a full product?",
    answer:
      "An MVP tests whether the idea works. A minimum marketable product (MMP) is the smallest version you can sell widely. A full product covers the whole job for customers who depend on it. Our MVP to SaaS guide explains [what comes after an MVP](/blogs/mvp-to-saas#ready).",
  },
  {
    question: "What happens after an MVP launch?",
    answer:
      "In the first weeks, fix what stops people finishing the core task, watch who comes back and talk to those who do not. Then compare the results with what you predicted, and decide whether to continue, change direction or stop. Hold back new features until you have made that decision.",
  },
  {
    question: "How do you tell early users that something will change?",
    answer:
      "Early, plainly and with a date. Say what changes, why, and what they need to do. Offer an export of their data, and keep the old way running for a while if their work depends on it.",
  },
  {
    question: "How do you turn an MVP into a SaaS product?",
    answer:
      "Make the customer's organization, not the individual user, the owner of data and billing. Then add isolation, roles, subscriptions and self-service onboarding, in that order. Our guide on going from [MVP to SaaS](/blogs/mvp-to-saas) explains each step, including moving live data.",
  },
];

const RELATED_READING: LinkItem[] = [
  { label: "MVP to SaaS: accounts, billing and migration", href: "/blogs/mvp-to-saas" },
  { label: "How to build a multi-tenant SaaS application", href: "/blogs/how-to-build-multi-tenant-saas-application" },
  { label: "Web application performance optimization", href: "/blogs/web-application-performance-optimization" },
  { label: "How to choose business software", href: "/blogs/how-to-choose-business-software" },
  { label: "Technical debt: why startups should care", href: "/blogs/technical-debt-why-startups-should-care" },
  { label: "Monolith vs microservices", href: "/compare/monolith-vs-microservices" },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "MVP development", href: MVP_PATH },
  { label: "SaaS development", href: SAAS_PATH },
  { label: "Software architecture consulting", href: ARCH_PATH },
  { label: "Custom software development", href: CUSTOM_PATH },
  { label: "Enterprise software development", href: ENTERPRISE_PATH },
];

const SLOW_QUERY = `-- The newest 20 estimates waiting for approval at one garage
SELECT id, created_at FROM estimates
WHERE garage_id = 42 AND status = 'waiting'
ORDER BY created_at DESC LIMIT 20;

-- The fix: one index that matches the question
CREATE INDEX estimates_open_idx
  ON estimates (garage_id, status, created_at DESC);`;

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const fullProductMetadata: Metadata = {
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
    tags: ["MVP", "Product development", "Software architecture", "Technical debt", "Scalability"],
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
        keywords: ["MVP to full product", "MVP vs full product", "MVP architecture", "refactor vs rewrite", "MVP technical debt", "MVP team", "MVP roadmap"],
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

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function MvpToFullProductArticle() {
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
          <p className={s.eyebrow}>Blog · Product development</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight md:text-[3.2rem]">{H1}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-white/65">
            Two teams launch a first version. One spent so long preparing for growth that it learned too late that nobody wanted
            the product. The other launched fast and found customers, but now every small change breaks something. Going from MVP to
            full product means avoiding both. An MVP should be minimal in scope, not careless in engineering. This guide shows what
            to build first, and how to let evidence decide what comes next.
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
                <><strong className={strong}>Follow this order:</strong>{" "}prove that people return, complete the core job, make it dependable, remove measured limits, then add new jobs.</>,
                <><strong className={strong}>Already launched?</strong>{" "}Start at the <a href="#ready" className="text-cyan-200 underline decoration-cyan-300/40 underline-offset-4 hover:decoration-cyan-200">readiness framework</a>.</>,
                <><strong className={strong}>Keep the scope small, not the standards.</strong>{" "}Build one complete workflow, and make it safe to use and to change.</>,
                <><strong className={strong}>Decide in advance what would prove you wrong.</strong>{" "}Then compare real use with that prediction.</>,
                <><strong className={strong}>Fix waste before you add capacity, and replace a part before the whole.</strong>{" "}A full rewrite is the last option, not the next stage.</>,
              ]}
            />
          </aside>

          {/* Definition */}
          <Section id="what">
            <Header
              id="what-heading"
              copy={{
                kicker: "Definition",
                title: "What is an MVP in software development?",
                lead: "A minimum viable product is the smallest version that lets real users complete a real task, so you can learn whether the idea is worth more investment.",
              }}
            />
            <p className={prose}>
              Eric Ries, who popularized the term, defines it by <X href="https://www.startuplessonslearned.com/2009/08/minimum-viable-product-guide.html">the learning it produces</X> for the least effort, not by how few features it has. That is why an MVP must solve a real problem. If nobody needs the result, you learn nothing from how they use it.
            </p>
            <ScrollHint />
            <Table caption="Prototype, MVP and full product compared" minWidth="min-w-[680px]" head={["","Prototype","MVP","Full product"]}>
              {STAGES_COMPARED.map((r) => (
                <tr key={r.q}>
                  <th scope="row" className={rowHead}>{r.q}</th>
                  <td className={td}>{r.prototype}</td>
                  <td className={td}>{r.mvp}</td>
                  <td className={td}>{r.full}</td>
                </tr>
              ))}
            </Table>
            <Example title="Repair estimates for independent garages">
              <p>
                Suppose you want to help small garages get repairs approved faster. Today they phone customers, who miss the call
                while the car occupies a lift. The assumption to test is simple: customers will approve an estimate from their
                phone, and garages will keep sending them. We will follow this product from its first release onward.
              </p>
            </Example>
          </Section>

          {/* Scope */}
          <Section id="scope">
            <Header
              id="scope-heading"
              copy={{
                kicker: "Scope",
                title: "What should you build in an MVP?",
                lead: "Build everything one kind of user needs to finish one important task, and nothing that serves a second task. Then add only what you need to judge the result.",
              }}
            />
            <p className={prose}>
              Work it out in this order. Who has the problem most often? What are they trying to finish? What is the shortest path from the trigger to the result? In our example the user is the person at the front desk, the trigger is a finished inspection and the result is a recorded yes or no.
            </p>
            <ScrollHint />
            <Table caption="How to decide which features belong in an MVP" minWidth="min-w-[720px]" head={["Type","How to recognize it","In the garage example","What to do"]}>
              {FEATURES.map((r) => (
                <tr key={r.type}>
                  <th scope="row" className={rowHead}>{r.type}</th>
                  <td className={td}>{r.test}</td>
                  <td className={td}>{r.example}</td>
                  <td className={td}>{r.action}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              The second row is the one teams forget. If you do not record when an estimate was opened, you cannot tell a customer who said no from one who never saw it.
            </p>
            <h3 className={h3}>Build the part that is yours, and buy the rest</h3>
            <p className={prose}>
              Needing something does not mean writing it. Payments, sign-in, email delivery and a support inbox are solved problems, and building them teaches you nothing about your idea. The garage team should build the estimate and approval, and connect a messaging service to send them. The same test applies to each new feature later. Our guide on <A href="/blogs/how-to-choose-business-software">how to choose business software</A> has a scorecard for deciding what to buy and what to build.
            </p>
            <p className={prose}>
              Some technical needs cannot wait either. They are listed under <a href="#safeguards" className="text-cyan-200 underline decoration-cyan-300/40 underline-offset-4 hover:decoration-cyan-200">what not to sacrifice</a>. For ranking the features that remain, see our guide to <A href="/resources/product-management/prioritization-frameworks">prioritization frameworks</A>.
            </p>
          </Section>

          {/* From idea to release */}
          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "From idea to release",
                title: "How do you get from an idea to a first release?",
                lead: "Move through seven short stages, and finish each with something you can check. They overlap, and what you learn will probably send you back at least once.",
              }}
            />
            <ScrollHint />
            <Table caption="Seven stages from idea to first release, with the output of each" minWidth="min-w-[660px]" head={["Stage","Purpose","What you should have at the end"]}>
              {PROCESS.map((r) => (
                <tr key={r.stage}>
                  <th scope="row" className={rowHead}>{r.stage}</th>
                  <td className={td}>{r.purpose}</td>
                  <td className={td}>{r.output}</td>
                </tr>
              ))}
            </Table>
            <InlineCta
              text={
                <>
                  Have an idea but not yet a scope? Our <A href={MVP_PATH}>MVP development</A> work starts with the assumption your
                  product has to prove, then cuts the first release down to what tests it.
                </>
              }
              label="Explore MVP development"
              href={MVP_PATH}
            />
          </Section>

          {/* Structure */}
          <Section id="architecture">
            <Header
              id="architecture-heading"
              copy={{
                kicker: "Structure",
                title: "Which MVP architecture can grow with the product?",
                lead: "For many products, one application divided into clear modules is a sensible start. It is quick to build, and it leaves the later choices open.",
              }}
            />
            <ScrollHint />
            <Table caption="Monolith, modular monolith and microservices compared" minWidth="min-w-[800px]" head={["","Monolith","Modular monolith","Microservices"]}>
              {ARCHITECTURES.map((r) => (
                <tr key={r.q}>
                  <th scope="row" className={rowHead}>{r.q}</th>
                  <td className={td}>{r.mono}</td>
                  <td className={td}>{r.modular}</td>
                  <td className={td}>{r.micro}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              Martin Fowler argues for <X href="https://martinfowler.com/bliki/MonolithFirst.html">starting with a monolith</X>, partly because even experienced teams find it hard to place the right boundaries at the beginning. This is experienced opinion, not a law: a product that processes video beside a simple website may need two parts from the first day.
            </p>
            <h3 className={h3}>Decisions that deserve an hour now</h3>
            <List
              items={[
                <><strong className={strong}>Domain boundaries.</strong>{" "}Divide the code by business subject, such as estimates, customers and messages, not only by technical type. Each module offers a few functions, and others use those instead of reaching into its tables.</>,
                <><strong className={strong}>Layers.</strong>{" "}Keep business rules apart from screens and from the database. A rule such as &ldquo;an approved estimate cannot be edited&rdquo; should live in one place.</>,
                <><strong className={strong}>Data model.</strong>{" "}Record who owns each item and what happened to it. Data usually outlives the code around it.</>,
                <><strong className={strong}>API boundaries.</strong>{" "}Agree on what each part sends and receives before others depend on it. Our <A href="/blogs/api-first-development">API-first guide</A> shows how.</>,
                <><strong className={strong}>Configuration.</strong>{" "}Keep addresses, limits and keys outside the code, so test and live systems run the same version.</>,
              ]}
            />
            <h3 className={h3}>When do microservices become worthwhile?</h3>
            <p className={prose}>
              When a real constraint appears: teams wait for each other to release, one module needs very different capacity, or a fault in one part must not stop the others. Fowler&rsquo;s guideline is not to consider them <X href="https://martinfowler.com/bliki/MicroservicePremium.html">unless the system is too complex to manage as a monolith</X>. Growth in users alone does not meet that test, because a single application can run as several copies. Our guide to <A href="/resources/architecture/modular-monoliths">modular monoliths</A> covers how to keep the boundaries firm.
            </p>
          </Section>

          {/* Technology */}
          <Section id="stack">
            <Header
              id="stack-heading"
              copy={{
                kicker: "Technology",
                title: "How do you choose the right technology stack?",
                lead: "Choose what your team can build, run and hire for. The best-known tool is a poor choice if nobody on the team can repair it.",
              }}
            />
            <ScrollHint />
            <Table caption="Questions for choosing an MVP technology stack" minWidth="min-w-[560px]" head={["Factor", "Question to answer"]}>
              {STACK.map((r) => (
                <tr key={r.factor}>
                  <th scope="row" className={rowHead}>{r.factor}</th>
                  <td className={td}>{r.ask}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              If two options score alike, take the one your team already knows. If a no-code tool can test the assumption, use it, and check first how you would get your data out.
            </p>
          </Section>

          {/* Minimum standard */}
          <Section id="safeguards">
            <Header
              id="safeguards-heading"
              copy={{
                kicker: "Minimum standard",
                title: "What should you not sacrifice for MVP speed?",
                lead: "Do not cut anything that protects people, their data or your ability to change the product. Almost everything else can start small.",
              }}
            />
            <ScrollHint />
            <Table caption="Engineering safeguards needed at launch and infrastructure that can wait" minWidth="min-w-[680px]" head={["Area","Needed at launch","Can usually wait"]}>
              {SAFEGUARDS.map((r) => (
                <tr key={r.area}>
                  <th scope="row" className={rowHead}>{r.area}</th>
                  <td className={td}>{r.now}</td>
                  <td className={td}>{r.wait}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              Two of these are often underestimated. Sign-in looks simple, but <X href="https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html">OWASP&rsquo;s authentication guidance</X> runs to many pages, which is a good argument for using a proven library. And a backup is only a hope until it has been restored: AWS lists <X href="https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_backing_up_data_periodic_recovery_testing_data.html">assuming that a backup works</X> among the common mistakes.
            </p>
            <p className={prose}>
              Rules for health, payment or children&rsquo;s data can move items from the right column to the left. Find out before you design, not before you launch.
            </p>
          </Section>

          {/* Evidence */}
          <Section id="validate">
            <Header
              id="validate-heading"
              copy={{
                kicker: "Evidence",
                title: "How do you validate an MVP after launch?",
                lead: "Write down your prediction before launch, watch what people do, then ask them why. Numbers show where to look. Conversations explain what you see.",
              }}
            />
            <ScrollHint />
            <Table caption="What to measure after an MVP launch and how each measure can mislead" minWidth="min-w-[680px]" head={["Measure","What it tells you","It misleads when"]}>
              {MEASURES.map((r) => (
                <tr key={r.measure}>
                  <th scope="row" className={rowHead}>{r.measure}</th>
                  <td className={td}>{r.tells}</td>
                  <td className={td}>{r.misleads}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              A vanity metric looks good but changes no decision. Total sign-ups is the usual example: it can only go up. A useful one can disappoint you: of the garages that sent an estimate this month, how many sent one the month after? Ask of every number, &ldquo;What would we do differently if this were half as large?&rdquo; If the answer is &ldquo;nothing&rdquo;, stop reporting it.
            </p>
            <h3 className={h3}>How to read retention: look for the line that stops falling</h3>
            <p className={prose}>
              Take everyone who started in the same month and count how many still finish the core task in each later month. Some will always leave. What matters is whether the losses stop. Here are two invented products, each with 20 new customers in March:
            </p>
            <ScrollHint />
            <Table caption="Invented example: customers from March who still finish the core task" minWidth="min-w-[520px]" head={["", "March", "April", "May", "June"]}>
              <tr>
                <th scope="row" className={rowHead}>Product A</th>
                <td className={td}>20</td>
                <td className={td}>11</td>
                <td className={td}>10</td>
                <td className={td}>10</td>
              </tr>
              <tr>
                <th scope="row" className={rowHead}>Product B</th>
                <td className={td}>20</td>
                <td className={td}>16</td>
                <td className={td}>9</td>
                <td className={td}>4</td>
              </tr>
            </Table>
            <p className={prose}>
              In April, B looks better. By June, A has a group of customers who rely on it, and B is losing nearly everyone. Growing B would only fill a leaking bucket. For A, the next question is what the ten who stayed have in common.
            </p>
            <p className={prose}>
              Be careful with fixed targets such as &ldquo;keep this percentage after 90 days&rdquo;. A tool used daily and one used at tax time cannot share a goal. Set yours from how often the problem occurs and what the business needs to earn. With few users, do not lean on experiments either: small groups differ by chance, so watching five people work may teach you more than comparing two buttons.
            </p>
            <Example title="What the garages did">
              <p>
                Garages send estimates in the first week, and customers approve many of them from their phones. Then use falls at some
                garages. The figures cannot say why. Visits can: those garages also sell tires, which the product cannot put on an
                estimate, so staff write a second one by hand. Several ask for &ldquo;a tire module&rdquo;. What they need is a free
                line on the estimate.
              </p>
            </Example>
          </Section>

          {/* Readiness framework */}
          <Section id="ready">
            <Header
              id="ready-heading"
              copy={{
                kicker: "Readiness framework",
                title: "When is your MVP ready to become a full product?",
                lead: "When people outside your own network complete the core task, return and pay enough to be worth serving. What holds the product back at that point decides what to do next.",
              }}
            />
            <p className={prose}>
              We developed the framework below for this article. It is a practical aid to a decision, not an industry standard, and it gives no score. A fast product that nobody returns to should not earn a passing grade.
            </p>
            <h3 className={h3}>Step 1: look for signals in seven areas</h3>
            <ScrollHint />
            <Table caption="MVP readiness assessment: seven areas, signals and next actions" minWidth="min-w-[900px]" head={["Area", "Warning signal", "What it may mean", "What to investigate", "Likely next action"]}>
              {READINESS.map((r) => (
                <tr key={r.dimension}>
                  <th scope="row" className={rowHead}>{r.dimension}</th>
                  <td className={td}>{r.signal}</td>
                  <td className={td}>{r.means}</td>
                  <td className={td}>{r.investigate}</td>
                  <td className={td}>{r.action}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              For each area, write one sentence of evidence: a number, a date or something you saw. &ldquo;It feels slow&rdquo; does not count. &ldquo;The estimate list took eight seconds on Monday morning&rdquo; does. An area without evidence is not healthy, only unknown.
            </p>
            <h3 className={h3}>Step 2: climb the ladder and stop at the first no</h3>
            <p className={prose}>
              Several signals usually appear together. Answer these questions in order. The first &ldquo;no&rdquo; shows where the next large investment belongs, because work on a later step is often wasted while an earlier one is missing.
            </p>
            <figure className="mt-8">
              <ol aria-label="Four questions in order, each with the investment that a no points to" className="grid gap-3">
                {LADDER.map((r, i) => (
                  <li key={r.q} className={`${s.cardBase} grid gap-3 p-5 md:grid-cols-[2.5rem_1fr_1fr] md:items-center md:gap-5`}>
                    <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-xs text-cyan-200">
                      {i + 1}
                    </span>
                    <p className="font-medium text-white/90">
                      {r.q}
                      {i < LADDER.length - 1 && <span className="mt-1 block text-sm font-normal text-white/50">Yes: go to question {i + 2} <span aria-hidden="true">↓</span></span>}
                      {i === LADDER.length - 1 && <span className="mt-1 block text-sm font-normal text-white/50">Yes: keep extending the product you have</span>}
                    </p>
                    <p className="rounded-xl border border-cyan-400/20 bg-cyan-400/[0.04] p-4 text-sm leading-relaxed text-white/65">
                      <span className="block font-medium text-cyan-100">No: {r.no}</span>
                      {r.how}
                    </p>
                  </li>
                ))}
              </ol>
              <div className="mt-3 grid gap-3 rounded-2xl border border-dashed border-white/20 p-5 md:grid-cols-[2.5rem_1fr_1fr] md:items-center md:gap-5">
                <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 font-mono text-xs text-white/70">
                  +
                </span>
                <p className="font-medium text-white/90">
                  Can the design support a requirement you have committed to?
                  <span className="mt-1 block text-sm font-normal text-white/50">Ask this at any time, whatever step you are on</span>
                </p>
                <p className="rounded-xl border border-cyan-400/20 bg-cyan-400/[0.04] p-4 text-sm leading-relaxed text-white/65">
                  <span className="block font-medium text-cyan-100">No: Replace the part that blocks it</span>
                  One part at a time, with a business case.
                </p>
              </div>
              <figcaption className="mt-3 max-w-3xl text-sm text-white/55">
                The evidence ladder. Security gaps and possible data loss do not wait their turn: fix them first, at any step.
              </figcaption>
            </figure>
            <p className={prose}>
              You can repair a slow screen while you are still interviewing users. What you should not do is start a scaling project.
            </p>
            <h3 className={h3}>Step 3: write the decision on one page</h3>
            <p className={prose}>
              A written decision is harder to bend later, and it tells the next person why. Here is the garage team&rsquo;s. They had wanted to &ldquo;rebuild for scale&rdquo; because the estimate list is slow.
            </p>
            <Example title="A completed decision record">
              <p><strong className={strong}>Evidence.</strong>{" "}Most garages return without a reminder and have agreed to pay. Those that slowed down all gave the same reason: tires.</p>
              <p><strong className={strong}>First &ldquo;no&rdquo; on the ladder.</strong>{" "}Question 2. Garages that sell tires still write a second estimate by hand.</p>
              <p><strong className={strong}>Decision.</strong>{" "}Add a free line to the estimate.</p>
              <p><strong className={strong}>Not now.</strong>{" "}A tire module, and a new architecture. The slow list is a separate, small repair.</p>
              <p><strong className={strong}>We were wrong if.</strong>{" "}Garages with tires have the free line for a month and still write estimates by hand.</p>
              <p><strong className={strong}>Review.</strong>{" "}One month after release, by the product owner.</p>
            </Example>
          </Section>

          {/* Growth without a rebuild */}
          <Section id="scale">
            <Header
              id="scale-heading"
              copy={{
                kicker: "Growth without a rebuild",
                title: "How do you scale an MVP without rebuilding everything?",
                lead: "Find the one thing that limits you today, fix it in the cheapest way that works, and measure again. The limit then moves, and so should your attention.",
              }}
            />
            <ScrollHint />
            <Table caption="Five ways to improve capacity and when each one helps" minWidth="min-w-[760px]" head={["Approach","What it means","Helps when","Does not help when"]}>
              {SCALING.map((r) => (
                <tr key={r.kind}>
                  <th scope="row" className={rowHead}>{r.kind}</th>
                  <td className={td}>{r.means}</td>
                  <td className={td}>{r.helps}</td>
                  <td className={td}>{r.not}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              Microsoft&rsquo;s guidance on automatic scaling warns that adding resources <X href="https://learn.microsoft.com/en-us/azure/architecture/best-practices/auto-scaling">doesn&rsquo;t guarantee improved performance</X>. A small test shows why.
            </p>
            <h3 className={h3}>What we measured: one index, far less work</h3>
            <p className={prose}>
              We built a test table with 200,000 generated estimates from 500 garages in PostgreSQL 19, using the embedded PGlite version. Then we asked for the list a garage opens every morning:
            </p>
            <div className="mt-6">
              <CodeBlock title="A query that reads far too much, and its fix" code={SLOW_QUERY} />
            </div>
            <Table caption="Work done by the database for the same list, before and after the index" minWidth="min-w-0" head={["", "Without the index", "With the index"]}>
              <tr>
                <th scope="row" className={rowHead}>Rows examined</th>
                <td className={td}>200,000</td>
                <td className={td}>20</td>
              </tr>
              <tr>
                <th scope="row" className={rowHead}>8 KB blocks accessed</th>
                <td className={td}>4,652</td>
                <td className={td}>23</td>
              </tr>
            </Table>
            <p className={prose}>
              Without the index, the database reads every estimate from every garage to show twenty. At this size that took only about 23 milliseconds on our machine, against 0.1 with the index. It becomes a slow screen when the table is far larger, the data is not in memory or many people ask at once. A larger server does the same wasted work faster, and the work grows with each new customer.
            </p>
            <p className={prose}>
              Every index makes writing a little slower, so check your own queries first. PostgreSQL shows these figures with <X href="https://www.postgresql.org/docs/current/using-explain.html">EXPLAIN (ANALYZE, BUFFERS)</X>. It really runs the query, so use a test copy for anything that changes data.
            </p>
            <p className={prose}>
              So measure first, work down the table, and stop as soon as the limit is gone. Our guide to <A href="/blogs/web-application-performance-optimization">web application performance optimization</A> shows how to find the bottleneck and covers caching, queues and load tests.
            </p>
            <p className={prose}>
              Automate tests and deployment before the team grows, too. DORA, a long-running research program, finds that <X href="https://dora.dev/guides/dora-metrics/">speed and stability are not tradeoffs</X>: the best teams do well at both, and weak teams do poorly at both.
            </p>
            <h3 className={h3}>Checklist before you invest in scaling</h3>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {CHECKLIST.map((item) => (
                <li key={item} className={`${s.cardBase} flex gap-3 p-4 text-sm leading-relaxed text-white/65`}>
                  <span aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 rounded border border-cyan-300/50" />
                  {item}
                </li>
              ))}
            </ul>
          </Section>

          {/* Shortcuts */}
          <Section id="debt">
            <Header
              id="debt-heading"
              copy={{
                kicker: "Shortcuts",
                title: "MVP technical debt: what should you fix, and what can wait?",
                lead: "Fix what could harm customers now, then what slows the work you are about to do. Leave the rest, on purpose and in writing.",
              }}
            />
            <p className={prose}>
              Technical debt is the extra effort that earlier shortcuts add to later changes. Fowler compares that effort to <X href="https://martinfowler.com/bliki/TechnicalDebt.html">interest on a loan</X>. Code you never touch therefore adds almost no extra effort, although it can still hide a security risk.
            </p>
            <p className={prose}>
              Some debt is a good decision. Thoughtworks, writing about fast-growing startups, calls <X href="https://martinfowler.com/articles/bottlenecks-of-scaleups/01-tech-debt.html">prudent debt healthy</X> in the first phase, and warns that shortcuts must be addressed as the company grows.
            </p>
            <ScrollHint />
            <Table caption="How to prioritize technical debt in an MVP" minWidth="min-w-[740px]" head={["Level","Example","What it can cost","What to do"]}>
              {DEBT.map((r) => (
                <tr key={r.level}>
                  <th scope="row" className={rowHead}>{r.level}</th>
                  <td className={td}>{r.example}</td>
                  <td className={td}>{r.impact}</td>
                  <td className={td}>{r.response}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              To place an item, ask two questions. What is the worst it could do to a customer? How often will we change this code in the next few months? A short <A href="/resources/software-engineering/technical-debt-registers">debt register</A> keeps the decisions visible, and our article on <A href="/blogs/technical-debt-why-startups-should-care">technical debt for startups</A> covers the business side.
            </p>
          </Section>

          {/* The big decision */}
          <Section id="rewrite">
            <Header
              id="rewrite-heading"
              copy={{
                kicker: "The big decision",
                title: "Should you refactor, extend or rewrite your MVP?",
                lead: "Extend while the design fits. Refactor when it does the right thing but resists change. Rewrite only the part that cannot meet a requirement you have committed to.",
              }}
            />
            <p className={prose}>
              Refactoring means improving the internal structure <X href="https://martinfowler.com/bliki/DefinitionOfRefactoring.html">without changing what the software does</X>. If the behavior changes as well, it is a new version, and it needs the planning of one.
            </p>
            <ScrollHint />
            <Table caption="Extend, refactor or rewrite an MVP: how to choose" minWidth="min-w-[760px]" head={["","Extend","Refactor","Rewrite"]}>
              {CHOICES.map((r) => (
                <tr key={r.q}>
                  <th scope="row" className={rowHead}>{r.q}</th>
                  <td className={td}>{r.extend}</td>
                  <td className={td}>{r.refactor}</td>
                  <td className={td}>{r.rewrite}</td>
                </tr>
              ))}
            </Table>
            <h3 className={h3}>Six questions to answer before any rewrite</h3>
            <p className={prose}>
              Write the answers down. If you cannot answer the first three, do not choose a rewrite yet.
            </p>
            <ol className="mt-5 max-w-3xl list-decimal space-y-3 pl-5 text-base leading-relaxed text-white/65 marker:text-cyan-200/80">
              {REWRITE_QUESTIONS.map((q, i) => (
                <li key={i} className="pl-2">{q}</li>
              ))}
            </ol>
            <h3 className={h3}>Why rewrites go wrong</h3>
            <List
              items={[
                <><strong className={strong}>Matching features is a moving target.</strong>{" "}The old product keeps changing while you copy it. Agree on what will not be rebuilt, starting with what nobody uses.</>,
                <><strong className={strong}>Forgotten rules return as defects.</strong>{" "}Odd code is often a fix for a real case. Record what the old system does with real examples, and run them against the new one as automated regression tests at every release.</>,
                <><strong className={strong}>Data is the hardest part.</strong>{" "}Rehearse the move with a copy, compare totals and individual records, and keep a way back.</>,
                <><strong className={strong}>Two products need two teams.</strong>{" "}Customers still need support and fixes during the work. If nobody can do that, the plan is not realistic.</>,
              ]}
            />
            <h3 className={h3}>How to replace a part while the business runs</h3>
            <p className={prose}>
              Put a boundary around the part that must go, build its replacement behind the same boundary, and send a small share of the work to it. Compare the results, then move the rest and delete the old code. Fowler calls this gradual approach the <X href="https://martinfowler.com/bliki/StranglerFigApplication.html">strangler fig</X>. For changes to data or an interface, <X href="https://martinfowler.com/bliki/ParallelChange.html">add the new form, move everyone to it, then remove the old one</X>. Customers keep working at every step, and you can stop halfway with something useful.
            </p>
            <p className={prose}>
              Sometimes a complete replacement is right. If the MVP was a quick experiment that did its job, or a no-code tool you have outgrown, discarding it can be the <X href="https://martinfowler.com/bliki/SacrificialArchitecture.html">sensible result of a first version</X>.
            </p>
            <Example title="One module, not the whole product">
              <p>
                A year later, a parts supplier wants garages to order directly from an estimate. The original design stored each
                estimate line as free text with a price, so nothing identifies which part to order. That is a wrong assumption, not untidy code. The
                team replaces how estimate lines are stored, moves old records across in stages and leaves messages, customers and
                sign-in alone.
              </p>
            </Example>
            <InlineCta
              text={
                <>
                  Is your team split between refactoring and rebuilding? <A href={ARCH_PATH}>Software architecture consulting</A> can
                  test both options against your code, data and plans before you commit to either.
                </>
              }
              label="Explore architecture consulting"
              href={ARCH_PATH}
            />
          </Section>

          {/* Team */}
          <Section id="team">
            <Header
              id="team-heading"
              copy={{
                kicker: "People",
                title: "What team do you need after an MVP?",
                lead: "Add the person who removes today's limit, not a standard set of job titles. Before anyone new joins, give three things a named owner: what gets built, what runs in production and what customers are told.",
              }}
            />
            <ScrollHint />
            <Table caption="Which role to add after an MVP, based on what limits the product" minWidth="min-w-[740px]" head={["What you notice", "Role that helps", "Try this before hiring"]}>
              {TEAM.map((r) => (
                <tr key={r.signal}>
                  <th scope="row" className={rowHead}>{r.signal}</th>
                  <td className={td}>{r.role}</td>
                  <td className={td}>{r.first}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              Add people one or two at a time, because each new person takes time from those who know the product. If you change teams altogether, overlap the old and new people for a few releases. Let the new team make the changes while the old team is still there to answer questions.
            </p>
          </Section>

          {/* Subscriptions */}
          <Section id="saas">
            <Header
              id="saas-heading"
              copy={{
                kicker: "Subscriptions",
                title: "What changes when an MVP becomes a SaaS product?",
                lead: "The product must now run a business as well as a workflow. Customers expect to join, pay, manage their team and get help without calling your developers.",
              }}
            />
            <p className={prose}>
              Four things usually change: a company, not a person, becomes the customer; subscriptions need rules for trials, plan changes and failed payments; plan limits are kept apart from the features; and new customers must succeed without your help.
            </p>
            <p className={prose}>
              Do not build all of this at once. Invoicing ten garages by hand teaches you which billing rules you need. Automate when the manual work limits how many customers you can accept.
            </p>
            <p className={prose}>
              Our <A href={SAAS_PATH}>SaaS development</A> page explains how we approach subscriptions and customer accounts. For the order of work, billing states and moving live data, read how to go from <A href="/blogs/mvp-to-saas">MVP to SaaS</A>. For keeping customers apart, read <A href="/blogs/how-to-build-multi-tenant-saas-application">how to build a multi-tenant SaaS application</A>.
            </p>
          </Section>

          {/* Lessons to borrow */}
          <Section id="mistakes">
            <Header
              id="mistakes-heading"
              copy={{
                kicker: "Lessons to borrow",
                title: "Common mistakes between MVP and full product",
                lead: "Most of these are reasonable reactions at the wrong moment. The remedy is usually to ask what evidence the decision rests on.",
              }}
            />
            <ScrollHint />
            <Table caption="Mistakes when growing an MVP, their consequences and how to prevent them" minWidth="min-w-[700px]" head={["Mistake","What happens","Prevention"]}>
              {MISTAKES.map((r) => (
                <tr key={r.mistake}>
                  <th scope="row" className={rowHead}>{r.mistake}</th>
                  <td className={td}>{r.result}</td>
                  <td className={td}>{r.prevention}</td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Plan */}
          <Section id="roadmap">
            <Header
              id="roadmap-heading"
              copy={{
                kicker: "Plan",
                title: "A practical roadmap from MVP to full product",
                lead: "Seven phases, each with one objective. Move on when you have the evidence, not when a date arrives. If later evidence contradicts an earlier phase, go back to it.",
              }}
            />
            <ol className="mt-10 grid gap-4">
              {ROADMAP.map((x, i) => (
                <li key={x.phase} className={`${s.cardBase} p-5 md:p-6`}>
                  <h3 className="font-medium text-white/90">
                    <span className="mr-1 font-mono text-sm text-cyan-200">Phase {i + 1}:</span>{" "}
                    {x.phase}
                  </h3>
                  <p className="mt-2 text-base text-white/70">{x.objective}.</p>
                  <dl className="mt-4 grid gap-4 text-sm leading-relaxed text-white/60 md:grid-cols-3">
                    <div>
                      <dt className="font-medium text-white/80">Main tasks</dt>
                      <dd className="mt-1">{x.tasks}.</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-white/80">Evidence to move on</dt>
                      <dd className="mt-1">{x.evidence}.</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-white/80">What you gain</dt>
                      <dd className="mt-1">{x.outcome}.</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ol>
            <p className={prose}>
              The roadmap is the usual order. The ladder tells you where you really are. A no at question 1 or 2 means phase 1, at question 3 phase 2 or 3, and at question 4 phase 4.
            </p>
            <p className={prose}>
              Phase 6 is optional. Many good products serve small customers and never need it. If yours will, <A href={ENTERPRISE_PATH}>enterprise software</A> buyers tend to ask about sign-in, audit records and support before they ask about features.
            </p>
          </Section>

          {/* Next steps */}
          <Section id="help">
            <Header
              id="help-heading"
              copy={{
                kicker: "Next steps",
                title: "When should you work with a professional software team?",
                lead: "When a decision is hard to reverse and nobody on your side has made it before. For the rest, a capable small team and honest evidence will take you a long way.",
              }}
            />
            <List
              items={[
                <>You have a problem worth solving but no agreed first scope. Good <A href={MVP_PATH}>MVP planning and development</A> should make the product smaller, not larger.</>,
                <>Existing tools cannot follow the way your business works, so you need <A href={CUSTOM_PATH}>custom software</A>, built in stages.</>,
                <>The product works, but each change takes longer and nobody can say why. An outside assessment of the debt is a small first step.</>,
                <>Customers are waiting, and you need to grow and repair the product at the same time.</>,
              ]}
            />
            <p className={prose}>
              Whoever you choose, ask them what they would leave out, what evidence would change their advice, and how you could continue without them. No team can promise that a product will scale or succeed. A good one makes it cheaper to find out.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={MVP_PATH} className={s.ctaPrimary}>
                Plan your MVP
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </Link>
              <Link href="/contact" className={s.ctaSecondary}>
                Discuss your existing product
              </Link>
            </div>
            <p className="mt-4 text-sm text-white/55">We aim to reply within {REPLY_TIME_HOURS} hours.</p>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "MVP to full product: frequently asked questions" }} />
            <div className="mt-10 max-w-3xl divide-y divide-white/5 overflow-hidden rounded-2xl border border-white/5">
              <FAQAccordion faqs={FAQS} />
            </div>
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

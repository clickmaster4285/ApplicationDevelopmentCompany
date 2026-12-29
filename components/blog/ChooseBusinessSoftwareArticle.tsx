// Blog article: how to choose business software (/blogs/how-to-choose-business-software).
//
// A dedicated component rather than the generic markdown blog template, for
// the same reasons as CustomVsOffTheShelfArticle. The post is still registered
// in content/blogs.ts for the blog index, sitemap and "More articles" lists.
//
// Keyword ownership: this post targets "how to choose the right software for
// your business" (the selection process, scorecard and cost worksheet). These
// stay with other pages:
//   "custom software vs off-the-shelf"    /blogs/custom-software-vs-off-the-shelf-software
//   "build vs buy software"               /frameworks/build-vs-buy
//   scoring development partners          /resources/hiring-developers/vendor-scorecards
// Research and audit: docs/SEO-BLOG-HOW-TO-CHOOSE-BUSINESS-SOFTWARE-2026-12.md
//
// Claims policy: no client names, results, prices or timelines. The repair
// company is an illustration and the cost example uses invented units. If you
// change a figure, recompute every total (formulas are in the docs file).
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

export const ARTICLE_PATH = "/blogs/how-to-choose-business-software";
const CUSTOM_PATH = "/software-development/custom-software-development";
const SAAS_PATH = "/software-development/saas-development";
const ENTERPRISE_PATH = "/software-development/enterprise-software-development";
const ARCH_PATH = "/software-development/software-architecture-consulting";

const TITLE = "How to Choose the Right Software for Your Business: 11 Steps";
const DESCRIPTION =
  "How to choose the right software for your business in 11 steps, with a vendor scorecard, demo script, cost worksheet and checklist you can copy.";
const H1 = "How to Choose the Right Software for Your Business: An 11-Step Selection Process";
export const PUBLISHED = "2026-12-29";
const MODIFIED = "2026-12-29";
const READ_TIME = "27 min read";

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blogs" },
  { name: "How to Choose Business Software", path: ARTICLE_PATH },
];

const TOC: TocItem[] = [
  { id: "process", label: "The 11 steps" },
  { id: "options", label: "Your options" },
  { id: "buy", label: "Buy, build or combine" },
  { id: "scorecard", label: "Approach scorecard" },
  { id: "shortlist", label: "Compare vendors" },
  { id: "tco", label: "Total cost" },
  { id: "integration", label: "Integration" },
  { id: "security", label: "Security and contract" },
  { id: "situations", label: "By situation" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "checklist", label: "Checklist" },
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

const KINDS: { q: string; market: string; you: string }[] = [
  { q: "The vendor runs it for you", market: "Off-the-shelf SaaS: most online accounting, CRM and helpdesk products", you: "Custom software that a supplier hosts and operates for you alone" },
  { q: "You run it, on your servers or your cloud account", market: "Installed or self-hosted off-the-shelf software, under a license", you: "Custom software operated by your own team" },
];

const QUESTIONS: { q: string; yes: string; how: string }[] = [
  { q: "Does a standard product meet every mandatory requirement and handle this work as it is?", yes: "Buy it", how: "Use it the way it was designed. More features add little once the need is met." },
  { q: "Would settings, an add-on or a connection to another system close the gap?", yes: "Configure or extend", how: "Use only methods the vendor supports, so updates do not break your changes." },
  { q: "Could you change the process instead, without losing something customers or staff value?", yes: "Buy it, and change the process", how: "Often the cheapest answer, and the one people least like to hear." },
  { q: "Is closing the gap worth more than it costs, and can you look after software for years?", yes: "Build that part", how: "Only the part that does not fit. Connect it to products that do the rest." },
];

const STEPS: { step: string; todo: string; output: string }[] = [
  { step: "Document the requirements", todo: "Name one person who will make the final decision. Watch the work being done and write down each task, who does it, how often, and what goes wrong", output: "A decision owner, and one page describing the work with no product names in it" },
  { step: "Identify what is mandatory", todo: "List the legal, security, contractual and operational rules that any option must meet", output: "A short pass/fail list, each item with an owner" },
  { step: "Separate essential from optional", todo: "Ask what would happen on Monday morning without each feature. The essential ones become your selection criteria", output: "Two lists, with the essential one clearly shorter" },
  { step: "Evaluate existing products", todo: "Compare three to five candidates against the pass/fail list first, then score them against the essentials", output: "A shortlist of two or three, each with written evidence" },
  { step: "Test configuration and extension", todo: "Run your hardest real case in a trial, not the vendor's demonstration", output: "A list of gaps, each marked as closed, partly closed or open" },
  { step: "Assess integration needs", todo: "Name each system it must exchange data with, in which direction and how quickly", output: "A sketch of the connections, and who will maintain each one" },
  { step: "Calculate total cost of ownership", todo: "Cost every option over the same period, with the same user numbers", output: "A completed cost worksheet, with its assumptions" },
  { step: "Review security and data ownership", todo: "Confirm the pass/fail answers in writing, test a full export and read the contract", output: "Written answers, and an export file you have opened" },
  { step: "Check your internal capacity", todo: "Decide who will administer, support and improve it after launch", output: "A named owner with time set aside" },
  { step: "Consider the long-term risks", todo: "Ask what happens if you double in size, the vendor is sold or the developer leaves", output: "An exit plan of a few sentences for each finalist" },
  { step: "Select the approach", todo: "Choose for each part of the work, record why, and set a date to review it", output: "A one-page decision that people can challenge later" },
];

const COMPARISON: { q: string; installed: string; saas: string; custom: string; hybrid: string }[] = [
  { q: "Process fit", installed: "Good for common work", saas: "Good for common work", custom: "Can match unusual work, if requirements are clear", hybrid: "Standard work stays standard; the exception gets its own tool" },
  { q: "Recurring expenses", installed: "Support, upgrades, servers", saas: "Subscription, often by user or usage", custom: "Hosting, fixes, security updates, changes", hybrid: "Some of both, plus the connections" },
  { q: "Implementation time", installed: "Short to moderate", saas: "Often shortest for simple use", custom: "Longest, though it can arrive in stages", hybrid: "Products first, custom part later" },
  { q: "Integration", installed: "Varies; older products may offer only files", saas: "What its API and connectors allow", custom: "Built to need, but limited by the other systems", hybrid: "Essential, so it needs an owner" },
  { q: "Security", installed: "You patch and protect it", saas: "Shared: vendor runs it, you control access and settings", custom: "You are responsible for the application too", hybrid: "Every connection is another thing to protect" },
  { q: "Maintenance", installed: "Vendor writes updates, you install them", saas: "Vendor updates it, on its own schedule", custom: "You plan and pay for it", hybrid: "Split, so write down who does what" },
  { q: "Vendor dependency", installed: "Moderate: it may keep running after support ends", saas: "High: price, features and access are the vendor's decisions", custom: "Can also be high: you rely on the people who know the code", hybrid: "Spread over more suppliers" },
];

const PROBLEM_TESTS: { say: string; measure: string; build: string }[] = [
  { say: "“We type everything twice.”", measure: "Entries per week, minutes for each, and corrections", build: "First try a connection. Build if none can carry the rule" },
  { say: "“The system can't handle our pricing.”", measure: "Quotes that need manual work, and errors that reached customers", build: "The rule wins you business and no product can express it" },
  { say: "“Everyone keeps their own spreadsheet.”", measure: "How many, what each adds, and decisions made on old figures", build: "The spreadsheets hold a process, not only a report" },
  { say: "“It's slow and ugly.”", measure: "Time lost on common tasks", build: "Rarely: try training, settings or another product first" },
];

const COST_LINES: { group: string; product: string; custom: string }[] = [
  { group: "Initial implementation", product: "Purchase or setup, configuration, loading data", custom: "Requirements, design, development, testing, deployment" },
  { group: "Recurring licenses or subscriptions", product: "Users, usage, storage, premium modules, price changes at renewal", custom: "Third-party services and licensed components it uses" },
  { group: "Integration and customization", product: "Connectors, add-ons, consultants, upkeep after changes", custom: "Connections and later features not in the first build" },
  { group: "Hosting and maintenance", product: "Included in most SaaS; yours for installed products", custom: "Servers, monitoring, backups, security updates, fixes" },
  { group: "Support and training", product: "Support plan, training, administrator time, manual workarounds", custom: "User support, training, documentation, someone on your side who sets priorities" },
  { group: "Migration and exit", product: "Export, conversion, running two systems during a change", custom: "Handover to another team, moving data, retiring the old system" },
];

const TCO_EXAMPLE: { group: string; buy: string; custom: string; how: string }[] = [
  { group: "Initial implementation", buy: "20", custom: "150", how: "Setup, against design and build" },
  { group: "Recurring subscriptions", buy: "200", custom: "0", how: "0.5 per user a year, for 40, 60, 80, 100 and 120 users" },
  { group: "Integration and customization", buy: "10", custom: "0", how: "Included in the custom build" },
  { group: "Hosting and maintenance", buy: "0", custom: "180", how: "6 hosting and 30 maintenance a year" },
  { group: "Support, training and staff time", buy: "45", custom: "65", how: "Training 5 or 15, then 8 or 10 a year for administration" },
  { group: "Migration and exit", buy: "10", custom: "5", how: "Leaving, or handing over, at the end" },
  { group: "Total over five years", buy: "285", custom: "400", how: "Buying costs 115 units less" },
];

const SCENARIOS: { change: string; buy: string; custom: string; lesson: string }[] = [
  { change: "Three years instead of five", buy: "159", custom: "308", lesson: "A short period favors buying: the build has less time to spread its cost" },
  { change: "Twice as many users each year", buy: "485", custom: "400", lesson: "The answer reverses, if custom costs really stay the same" },
  { change: "Custom maintenance guessed at 10 a year, not 30", buy: "285", custom: "300", lesson: "One optimistic guess hides most of the difference" },
];

const INTEGRATION: { method: string; what: string; watch: string }[] = [
  { method: "Built-in integration", what: "The vendor already connects the two products", watch: "Which fields it carries, in which direction, and on which plan" },
  { method: "Connector or automation service", what: "A third product passes data between them", watch: "Another subscription, and rules nobody documents" },
  { method: "API", what: "A supported way for programs to read and change data", watch: "Limits, missing functions and notice of changes" },
  { method: "Webhook", what: "One system tells another that something happened", watch: "Messages can be lost, so you need a way to catch up" },
  { method: "File export and import", what: "Someone, or a schedule, moves a file", watch: "Old data, and errors found late" },
];

const VENDOR: { group: string; items: string[] }[] = [
  { group: "Security", items: ["Is multi-factor sign-in available and on by default?", "Does signing in with our company accounts (single sign-on) cost extra?", "How quickly are weaknesses fixed, and how are customers told?", "Can we see who viewed or changed a record, and for how long?", "Which independent audit report can we read, and what does it cover?"] },
  { group: "Data", items: ["Where are the data and backups stored, and can that change?", "Can we export everything, including attachments, history and links between records?", "In which formats, and can we do it ourselves?", "How long after we leave can we still get our data, and when is it deleted?", "May the vendor use our data for anything else?"] },
  { group: "AI features", items: ["Which features send our data to an AI model, and whose model is it?", "Is our data used to train models, and can we switch that off in the contract?", "Can an administrator turn AI features off for some or all users?", "Are they included in our plan, or charged by use?"] },
  { group: "Contract", items: ["What are the notice period, the renewal date and the limit on price increases?", "What availability is promised, and what happens if it is missed?", "Which features belong to which plan?", "What happens if the vendor is sold or closes the product?"] },
  { group: "Fit and support", items: ["Can you run our hardest case, with our sample data, while we watch?", "Which gaps need an add-on, and who maintains it?", "Who answers when it stops working, and at what hours?", "Can we speak to a customer who has left?"] },
];

const CUSTOM_HANDOVER: string[] = [
  "A signed contract says who owns the code, designs and documentation.",
  "The code repository, hosting, domain and service accounts are in your company's name.",
  "You know which open-source and licensed parts it uses, and on what terms.",
  "Someone outside the original team has set it up from the documentation.",
  "Backups are automatic, and one has been restored as a test.",
];

const GATES: { gate: string; test: string }[] = [
  { gate: "Legal and regulatory", test: "Your adviser confirms it can meet the rules for this data and industry" },
  { gate: "Security", test: "It supports the access control, logging and encryption your policy requires" },
  { gate: "Contractual", test: "It lets you meet binding commitments in customer contracts and insurance policies" },
  { gate: "Operational", test: "It works where the work happens: offline, on shared devices, in the needed languages" },
  { gate: "Exit", test: "You can get your data out in a usable form" },
];

const SCORES: { q: string; zero: string; one: string; two: string }[] = [
  { q: "Gap: how far does the best product fall short?", zero: "It does the work as it is", one: "Settings, an add-on or a connection close it", two: "Your real case fails, even after that" },
  { q: "Value: what does closing the gap change?", zero: "Mostly convenience", one: "A cost you have measured", two: "Something customers choose you for, or a cost that grows as you do" },
  { q: "Readiness: can you own software?", zero: "No owner, no budget after launch", one: "An owner, but no team or partner yet", two: "An owner, a yearly budget, people to do the work and a stable process" },
];

const READING: { result: string; choose: string; note: string }[] = [
  { result: "Gap 0", choose: "Buy", note: "Value and readiness do not matter: the need is met" },
  { result: "Gap 1", choose: "Configure or extend", note: "Keep a list of every change, and who maintains it" },
  { result: "Gap 2, value 0", choose: "Buy, and change the process", note: "The difference is habit, not advantage" },
  { result: "Gap 2, value 1", choose: "Usually buy, and live with the gap", note: "Build a small tool only if readiness is 2 and the measured cost clearly exceeds what the tool would add to your total cost" },
  { result: "Gap 2, value 2, readiness 0 or 1", choose: "Not yet: get ready first", note: "Find an owner, a budget and a partner, and let the process settle; meanwhile use the best product that passed step 1" },
  { result: "Gap 2, value 2, readiness 2", choose: "Candidate to build", note: "Build only if the cost worksheet supports it; otherwise use the best product that passed step 1" },
  { result: "Build for some parts, buy or extend for others", choose: "Combine", note: "Connect the custom part to the products, and name an owner for the connections" },
];

const WORKED: { part: string; scores: string; result: string }[] = [
  { part: "Accounting, payroll and staff records", scores: "Gap 0", result: "Buy" },
  { part: "Customer records and quotes", scores: "Gap 1", result: "Configure a CRM" },
  { part: "Warehouse stock list", scores: "Gap 2, value 0", result: "Buy, and adopt the product's stock codes" },
  { part: "Matching technicians to jobs", scores: "Gap 2, value 2, readiness 2", result: "Candidate to build" },
];

const SITUATIONS: { situation: string; start: string; why: string; change: string }[] = [
  { situation: "Standard process, small team", start: "Off-the-shelf SaaS", why: "Nothing to run, little to lose", change: "A mandatory rule it cannot meet" },
  { situation: "Need it within weeks", start: "Buy, even as a stopgap", why: "A product is ready now", change: "Leaving would be harder than waiting" },
  { situation: "Good product, one important gap", start: "Extend, or a small custom tool beside it", why: "You keep everything that works", change: "The gap turns out to be most of the work" },
  { situation: "Data must stay on your own network", start: "Installed product, then custom", why: "Location is pass/fail", change: "The rule allows private or regional hosting" },
  { situation: "The process still changes every month", start: "A simple, flexible product", why: "Building now would fix the wrong rules in code", change: "It has been stable for several months" },
  { situation: "The process is why customers choose you", start: "Trial products first; custom for that part if they fail", why: "Rivals can buy the same product as you", change: "Nobody can own the software, or it costs more than it is worth" },
  { situation: "You will sell the software itself", start: "Custom, delivered as SaaS", why: "It is your product, not a tool", change: "You can test demand with existing tools first" },
  { situation: "Many products that do not agree", start: "Connections before replacement", why: "The fault may lie between systems, not in them", change: "One system is the cause of most errors" },
];

const MISTAKES: { mistake: string; result: string; prevention: string }[] = [
  { mistake: "Comparing only the initial price", result: "The cheap option becomes the expensive one", prevention: "Use one period and one cost worksheet for all options" },
  { mistake: "Ignoring existing workflows", result: "People work around the new system", prevention: "Watch the work before writing requirements" },
  { mistake: "Overcustomizing a product", result: "Every update becomes a project", prevention: "Set a limit, and use supported methods only" },
  { mistake: "Leaving integration cost out", result: "Double entry returns, or the budget is exceeded", prevention: "Cost each connection and its upkeep" },
  { mistake: "Underestimating maintenance", result: "Custom software ages until nobody dares change it", prevention: "Approve the yearly budget together with the build" },
  { mistake: "Not involving users", result: "Exceptions surface after launch", prevention: "Let the people who do the work run the trial" },
  { mistake: "Building without clear requirements", result: "Rework, delay and disagreement about what was agreed", prevention: "Pay for requirements work before development" },
  { mistake: "Letting the demonstration set the criteria", result: "You buy what presents well, not what you need", prevention: "Agree the essentials and weights before the first demo" },
];

const CHECKLIST: { area: string; check: string }[] = [
  { area: "Requirements", check: "Mandatory items are written down, and every finalist passes them." },
  { area: "User needs", check: "People who do the work have tested it and said what is missing." },
  { area: "Workflow fit", check: "Our hardest real case works from start to finish." },
  { area: "Budget", check: "Money is approved for the years after launch, not only the start." },
  { area: "Total cost", check: "All options use the same period and user numbers, including twice the growth." },
  { area: "Integration", check: "Each connection has a method, an owner and a way to notice failure." },
  { area: "Security", check: "Access, sign-in, logs and backups meet our policy." },
  { area: "Data ownership", check: "The contract covers our data, and we have opened a full export." },
  { area: "Scalability", check: "We know the limits, and what happens to cost when we reach them." },
  { area: "Maintenance", check: "A named person looks after it, and has the time." },
  { area: "Vendor risk", check: "We know what we would do if the supplier disappeared." },
  { area: "Exit strategy", check: "We have written how we would leave, and what it would cost." },
];

const TEAM: [string, string][] = [
  ["Decision owner", "One named person who settles disagreements and signs off. A group can advise, but it should not decide."],
  ["Daily users", "Two or three people who do the work, including someone who handles the exceptions. They run the trial."],
  ["Systems and security", "Whoever knows your sign-in, data and connections. They own the pass/fail list."],
  ["Money and contract", "Whoever approves the budget and reads the renewal, price and exit terms."],
];

const DEMO: { minute: string; ask: string }[] = [
  { minute: "Your hardest case", ask: "Send it two days ahead, with sample data. Ask to see it done from start to finish, without slides." },
  { minute: "An ordinary day", ask: "Let one of your daily users take the controls for their three most common tasks." },
  { minute: "A mistake", ask: "Enter something wrong, then correct it. Look at what the history shows." },
  { minute: "A connection", ask: "Watch a record move to the other system, then ask what happens when that system is down." },
  { minute: "Leaving", ask: "Ask for a full export on the spot, and open the file afterwards." },
];

/** Invented scores. Weighted totals: A 3.60, B 3.55 (weight × score, summed, ÷ 100). */
const VENDOR_SCORES: { criterion: string; weight: string; a: string; b: string; evidence: string }[] = [
  { criterion: "Handles our hardest real case", weight: "30", a: "4", b: "2", evidence: "Trial with our own example" },
  { criterion: "Easy for daily users", weight: "20", a: "3", b: "5", evidence: "Users finish three tasks without help" },
  { criterion: "Connects to our systems", weight: "20", a: "4", b: "3", evidence: "One connection tested, not promised" },
  { criterion: "Total cost over the period", weight: "15", a: "3", b: "5", evidence: "Completed cost worksheet" },
  { criterion: "Vendor and support", weight: "10", a: "4", b: "4", evidence: "Two reference calls and a support ticket" },
  { criterion: "Easy to leave", weight: "5", a: "3", b: "4", evidence: "Export opened and checked" },
  { criterion: "Weighted score out of 5", weight: "100", a: "3.60", b: "3.55", evidence: "Multiply, add up, divide by 100" },
];

const FAQS = [
  {
    question: "What are the most important software selection criteria?",
    answer:
      "Whether it handles your hardest real case, how easy it is for daily users, how well it connects to your other systems, total cost over several years, security, support and how easily you can leave. Legal and security rules come first, as pass or fail, not as points.",
  },
  {
    question: "How long does it take to choose business software?",
    answer:
      "It depends on how many people, systems and contracts are involved. A small, easily replaced tool may need only a short trial. For enterprise tools, [HubSpot's evaluation guide](https://blog.hubspot.com/sales/enterprise-software-evaluation) says most evaluations take 8 to 16 weeks from first scoping to a signed contract; it does not say how that range was measured, so treat it as a rough guide.",
  },
  {
    question: "Who should be involved in choosing software?",
    answer:
      "One decision owner, two or three people who do the work every day, someone who understands your systems and security, and whoever approves the money. In a small company, one person may hold several of these roles.",
  },
  {
    question: "Can you trust online software reviews?",
    answer:
      "Use them to find questions, not answers. Look for reviews from companies of your size and industry, read the middling ones, and look for the same complaint repeated over time. Then ask the vendor about it, and test it in your trial.",
  },
  {
    question: "Is SaaS considered off-the-shelf software?",
    answer:
      "Often, yes. An online accounting product sold to thousands of companies is both. But a portal built for one company and run for it by a supplier is delivered as a service without being off-the-shelf.",
  },
  {
    question: "When should a business build custom software?",
    answer:
      "When three things are true: products fail a real, tested case; closing that gap is worth more than it costs; and you can own software for years. If one is missing, buy, extend or wait.",
  },
  {
    question: "Can off-the-shelf software be customized?",
    answer:
      "Usually, to a degree. Most business products offer settings, custom fields, workflows, add-ons or an API. The limit is what the vendor supports. Changes outside those limits can break at the next update.",
  },
  {
    question: "How can companies avoid vendor lock-in?",
    answer:
      "You can reduce it, not remove it. Test a full export before you sign, keep a copy of important data, limit special features that exist nowhere else, and note renewal dates. For custom software, hold the code and accounts in your own name and keep the documentation current.",
  },
  {
    question: "Can a business start with SaaS and move to custom software later?",
    answer:
      "Yes, and it is often sensible. Using a product shows you which rules really matter. Keep your data clean, export it regularly and record each workaround with its cost. That list becomes the requirements if you ever build.",
  },
];

const RELATED_READING: LinkItem[] = [
  { label: "Custom vs off-the-shelf software: pros and cons", href: "/blogs/custom-software-vs-off-the-shelf-software" },
  { label: "Build vs buy framework", href: "/frameworks/build-vs-buy" },
  { label: "Enterprise software integration guide", href: "/blogs/enterprise-software-integration" },
  { label: "Low-code vs custom development", href: "/compare/low-code-vs-custom-development" },
  { label: "From spreadsheets to custom software", href: "/blogs/migrating-spreadsheets-to-custom-software" },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Custom software development", href: CUSTOM_PATH },
  { label: "SaaS development", href: SAAS_PATH },
  { label: "Enterprise software development", href: ENTERPRISE_PATH },
  { label: "Software architecture consulting", href: ARCH_PATH },
];

export const chooseSoftwareMetadata: Metadata = {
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
    tags: ["Software selection", "SaaS", "Off-the-shelf software", "Custom software", "Total cost of ownership"],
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
        keywords: ["how to choose the right software for your business", "software selection process", "software evaluation scorecard", "software total cost of ownership", "vendor evaluation checklist"],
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

export function ChooseBusinessSoftwareArticle() {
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
          <p className={s.eyebrow}>Blog · Software selection</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight md:text-[3.2rem]">{H1}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-white/65">
            To choose business software, write down the work it must do, remove any product that fails a mandatory requirement, test
            two or three with your hardest real case, then compare total cost and exit terms. This guide turns that into 11 steps
            and gives you the tools for them: a scorecard, a demo script, vendor questions and a cost worksheet. It also covers
            the cases where you should extend what you have, build a small part, or buy nothing.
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
                <><strong className={strong}>Start with the work, not the product.</strong>{" "}Write down what must happen, then what no option may fail.</>,
                <><strong className={strong}>Buy when the work is standard.</strong>{" "}Accounting, payroll, email and helpdesk rarely need custom software.</>,
                <><strong className={strong}>Extend when a good product has a small gap.</strong>{" "}Settings, an add-on or a connection may be enough.</>,
                <><strong className={strong}>Build only the part that is different, valuable and yours to look after.</strong>{" "}All three, not one of them.</>,
                <><strong className={strong}>Decide part by part.</strong>{" "}Use the <a href="#scorecard" className="text-cyan-200 underline decoration-cyan-300/40 underline-offset-4 hover:decoration-cyan-200">approach scorecard</a> to decide whether to buy or build, the <a href="#shortlist" className="text-cyan-200 underline decoration-cyan-300/40 underline-offset-4 hover:decoration-cyan-200">vendor scorecard</a> to compare products, and the <a href="#tco" className="text-cyan-200 underline decoration-cyan-300/40 underline-offset-4 hover:decoration-cyan-200">cost worksheet</a> to check the money.</>,
              ]}
            />
          </aside>

          {/* The process */}
          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "The process",
                title: "How do you choose the right software for your business?",
                lead: "Follow 11 steps: describe the work, set mandatory rules, separate essentials from wishes, shortlist products, test them, check connections, cost, security and capacity, plan the exit, then decide. Each step ends with something written down, so the decision rests on evidence and not on the best sales presentation.",
              }}
            />
            <h3 className={h3}>The software selection process, step by step</h3>
            <p className={prose}>
              A small purchase needs only a light version of these steps. A central system needs far more time for trials, contracts and data checks. The order stays the same.
            </p>
            <ol className="mt-8 grid gap-3">
              {STEPS.map((x, i) => (
                <li key={x.step} className={`${s.cardBase} grid gap-2 p-5 md:grid-cols-[2.5rem_1fr_1fr] md:gap-5`}>
                  <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-xs text-cyan-200">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-medium text-white/90">{x.step}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/60">{x.todo}.</p>
                  </div>
                  <p className="text-sm leading-relaxed text-white/60">
                    <span className="block font-medium text-white/80">You should have</span>
                    {x.output}.
                  </p>
                </li>
              ))}
            </ol>
            <h3 className={h3}>Who should be on the selection team?</h3>
            <dl className="mt-8 grid gap-3 md:grid-cols-2">
              {TEAM.map(([role, note]) => (
                <div key={role} className={`${s.cardBase} p-5`}>
                  <dt className="font-medium text-white/90">{role}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-white/60">{note}</dd>
                </div>
              ))}
            </dl>
            <p className={prose}>
              If you will ask several suppliers for proposals, our <A href="/resources/hiring-developers/software-rfp-guide">guide to software RFPs</A> shows how to turn steps 1 to 3 into a document they can answer.
            </p>
          </Section>

          {/* Your options */}
          <Section id="options">
            <Header
              id="options-heading"
              copy={{
                kicker: "Your options",
                title: "What kinds of business software can you choose from?",
                lead: "You can buy a ready-made product, have software built, or combine the two. A product may be a cloud service (SaaS) or something you run yourself. Two questions separate the options better than the labels do: who was the software built for, and who runs it?",
              }}
            />
            <List
              items={[
                <><strong className={strong}>Off-the-shelf software</strong>{" "}is ready-made for a broad market. The US standards body NIST describes it as <X href="https://csrc.nist.gov/glossary/term/commercial_off_the_shelf">commercially ready-made and available to the general public</X>.</>,
                <><strong className={strong}>SaaS (software as a service)</strong>{" "}is a way to deliver software. In <X href="https://csrc.nist.gov/glossary/term/software_as_a_service">NIST&rsquo;s definition</X>, you use the provider&rsquo;s applications on cloud infrastructure that you do not manage.</>,
                <><strong className={strong}>Custom software</strong>{" "}is designed for one organization&rsquo;s needs. That organization can run it itself, or a supplier can.</>,
                <><strong className={strong}>A hybrid approach</strong>{" "}combines standard products with custom parts, and connects them.</>,
              ]}
            />
            <p className={prose}>
              So &ldquo;SaaS or off-the-shelf?&rdquo; is not a real choice: many SaaS products are off-the-shelf. The useful question is which box below suits each part of your work.
            </p>
            <ScrollHint />
            <Table caption="Software by who it was built for and who runs it" minWidth="min-w-[620px]" head={["","Built for many customers","Built for you"]}>
              {KINDS.map((r) => (
                <tr key={r.q}>
                  <th scope="row" className={rowHead}>{r.q}</th>
                  <td className={td}>{r.market}</td>
                  <td className={td}>{r.you}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              Two related terms cause confusion. <strong className={strong}>Configuration</strong>{" "}uses the options a product already has. <strong className={strong}>Extension</strong>{" "}adds something through a method the vendor supports, such as an add-on or an API (a supported way for programs to exchange data). Low-code tools sit between buying and building, and we compare them with <A href="/compare/low-code-vs-custom-development">custom development</A> separately.
            </p>
            <h3 id="compare" className={`${h3} scroll-mt-28`}>How the options compare</h3>
            <p className={prose}>
              Here, &ldquo;SaaS&rdquo; means a standard product delivered as a service, and &ldquo;installed&rdquo; means a standard product you run yourself. These are typical patterns. A particular product can differ.
            </p>
            <ScrollHint />
            <Table caption="SaaS, installed off-the-shelf, custom and hybrid software compared on 7 points" minWidth="min-w-[900px]" head={["","Installed product","SaaS product","Custom","Hybrid"]}>
              {COMPARISON.map((r) => (
                <tr key={r.q}>
                  <th scope="row" className={rowHead}>{r.q}</th>
                  <td className={td}>{r.installed}</td>
                  <td className={td}>{r.saas}</td>
                  <td className={td}>{r.custom}</td>
                  <td className={td}>{r.hybrid}</td>
                </tr>
              ))}
            </Table>
            <p id="strengths" className={`${prose} scroll-mt-28`}>
              In short, standard products spread their cost and lessons over many customers, while custom software gives you control and the responsibility that comes with it. For the full list of pros and cons, read <A href="/blogs/custom-software-vs-off-the-shelf-software">custom software vs off-the-shelf software</A>.
            </p>
          </Section>

          {/* Buy, build or combine */}
          <Section id="buy">
            <Header
              id="buy-heading"
              copy={{
                kicker: "Choose the approach",
                title: "Should you buy, build or combine software?",
                lead: "Buy when the work is standard. Extend a good product when it has one gap that settings or a connection can close. Build only when a tested product fails at work that matters and you can own software for years. Most companies end up with a mix, decided for each part of the work.",
              }}
            />
            <h3 className={h3}>Four questions that settle it</h3>
            <p className={prose}>
              Take one part of the work, such as invoicing or scheduling. Stop at the first yes.
            </p>
            <figure className="mt-8">
              <ol aria-label="Four questions in order, each with the choice that a yes points to" className="grid gap-3">
                {QUESTIONS.map((r, i) => (
                  <li key={r.q} className={`${s.cardBase} grid gap-3 p-5 md:grid-cols-[2.5rem_1fr_1fr] md:items-center md:gap-5`}>
                    <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-xs text-cyan-200">
                      {i + 1}
                    </span>
                    <p className="font-medium text-white/90">
                      {r.q}
                      <span className="mt-1 block text-sm font-normal text-white/50">
                        {i < QUESTIONS.length - 1 ? <>No: go to question {i + 2} <span aria-hidden="true">↓</span></> : "No: use the best product that passes, and review in a year. If none passes, do not go ahead yet"}
                      </span>
                    </p>
                    <p className="rounded-xl border border-cyan-400/20 bg-cyan-400/[0.04] p-4 text-sm leading-relaxed text-white/65">
                      <span className="block font-medium text-cyan-100">Yes: {r.yes}</span>
                      {r.how}
                    </p>
                  </li>
                ))}
              </ol>
              <figcaption className="mt-3 max-w-3xl text-sm text-white/55">
                If some parts end at Build and others at Buy or Extend, you have a hybrid. A product that fails a mandatory
                requirement is never the answer. If nothing passes, narrow the need or keep a permitted manual process. Build only if
                question 4 is a yes and the custom option can pass the same requirements.
              </figcaption>
            </figure>
            <p className={prose}>
              Software designer Martin Fowler calls work that does not set you apart a utility. His advice is to <X href="https://martinfowler.com/bliki/UtilityVsStrategicDichotomy.html">buy the package and adjust your process to match it</X>, and he warns against buying a package and then spending heavily to customize it.
            </p>
            <h3 id="build" className={`${h3} scroll-mt-28`}>Is the gap an inconvenience or a real problem?</h3>
            <p className={prose}>
              Every product involves some workarounds. Measure one for two weeks before you decide what it is worth.
            </p>
            <ScrollHint />
            <Table caption="How to tell an inconvenient workaround from a measurable business problem" minWidth="min-w-[720px]" head={["What people say","What to measure","When custom may be justified"]}>
              {PROBLEM_TESTS.map((r) => (
                <tr key={r.say}>
                  <th scope="row" className={rowHead}>{r.say}</th>
                  <td className={td}>{r.measure}</td>
                  <td className={td}>{r.build}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              If the numbers are small, keep the workaround. If they are large and growing, you have the start of a business case and of a specification.
            </p>
            <p className={prose}>
              If the numbers are small, keep the workaround. If they are large and growing, you have the start of a business case and of a specification. Our <A href={CUSTOM_PATH}>custom software development</A> page explains how that becomes a staged project. If you plan to sell the software, you are planning <A href={SAAS_PATH}>a SaaS product of your own</A>, which also needs customer accounts, billing and support.
            </p>
            <h3 id="hybrid" className={`${h3} scroll-mt-28`}>What a combined setup looks like</h3>
            <figure className="mt-8">
              <ol aria-label="Example of a hybrid setup, from the people who use it to the products that hold the records" className="grid gap-3">
                <Layer name="People" boxes={[["Office staff", "Quotes, invoices, planning"], ["Technicians", "Jobs on a phone"]]} />
                <Link2>Staff sign in once, with their company account</Link2>
                <Layer accent name="Custom: only what is different" boxes={[["Scheduling", "Matches skills, parts and time windows"], ["Day plan", "Each technician's jobs, in order"]]} />
                <Link2>Connections that try again after a failure, keep a record and have an owner</Link2>
                <Layer name="Bought: everything standard" boxes={[["CRM", "Home of customer records"], ["Accounting", "Home of invoices"], ["Stock", "Home of parts"], ["HR product", "Home of staff and skills"]]} />
              </ol>
              <figcaption className="mt-3 max-w-3xl text-sm text-white/55">
                An illustrative hybrid setup for a repair company. Each kind of record has one home, and the custom part reads it from there. The scorecard and cost example below test whether building scheduling is justified at all.
              </figcaption>
            </figure>
            <p className={prose}>
              A combined setup is not a free compromise. You have several suppliers, and faults can hide between systems. Three rules help: give each kind of record one home, use only supported connections, and make sure the products still work if the custom part is down.
            </p>
            <InlineCta
              text={
                <>
                  Not sure where products should end and custom parts begin?{" "}
                  <A href={ARCH_PATH}>Software architecture consulting</A> can map the systems, the data and the connections before you
                  buy or build anything.
                </>
              }
              label="Explore architecture consulting"
              href={ARCH_PATH}
            />
          </Section>

          {/* Decision scorecard */}
          <Section id="scorecard">
            <Header
              id="scorecard-heading"
              copy={{
                kicker: "Decision scorecard",
                title: "How do you score whether to buy, extend or build?",
                lead: "Check the mandatory requirements first, then give each part of the work three scores from 0 to 2: how big the gap is, what closing it is worth, and whether you are ready to own software. The combination points to buy, extend, build or wait. Comparing products with each other comes after this.",
              }}
            />
            <p className={prose}>
              It is an editorial decision aid that we wrote for this guide, not a scientific instrument. There are no weights and no total here, because three honest answers are easier to challenge than one number.
            </p>
            <h3 className={h3}>Step 1: pass or fail</h3>
            <p className={prose}>
              Any option that fails one of these is out, however good the rest looks. An option you can fix before use, for example by choosing another hosting region, passes once the fix is confirmed in writing.
            </p>
            <ScrollHint />
            <Table caption="Mandatory requirements that every option must pass" minWidth="min-w-[520px]" head={["Requirement","It passes when"]}>
              {GATES.map((r) => (
                <tr key={r.gate}>
                  <th scope="row" className={rowHead}>{r.gate}</th>
                  <td className={td}>{r.test}</td>
                </tr>
              ))}
            </Table>
            <h3 className={h3}>Step 2: score each part of the work</h3>
            <p className={prose}>
              Split the work into parts. For each part, take the best product that passed step 1 and give three scores. Write one sentence of evidence beside each. Before you score value, ask whether you could change the process without losing something customers or staff value. If you could, value is 0.
            </p>
            <ScrollHint />
            <Table caption="Scorecard: gap, value and readiness, each scored from 0 to 2" minWidth="min-w-[760px]" head={["Question","0","1","2"]}>
              {SCORES.map((r) => (
                <tr key={r.q}>
                  <th scope="row" className={rowHead}>{r.q}</th>
                  <td className={td}>{r.zero}</td>
                  <td className={td}>{r.one}</td>
                  <td className={td}>{r.two}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              If no product passes step 1 for a part, do not use the table below: every buying answer in it assumes a product that passed. Narrow the need, or keep a permitted manual process. Consider building only if the work is essential, its value justifies the cost, you are ready to own software (a score of 2) and the custom design can pass the same checks.
            </p>
            <h3 className={h3}>Step 3: read the result</h3>
            <ScrollHint />
            <Table caption="What the scores point to" minWidth="min-w-[640px]" head={["Scores","Choose","Keep in mind"]}>
              {READING.map((r) => (
                <tr key={r.result}>
                  <th scope="row" className={rowHead}>{r.result}</th>
                  <td className={td}>{r.choose}</td>
                  <td className={td}>{r.note}</td>
                </tr>
              ))}
            </Table>
            <Example title="A repair company scores four parts of its work">
              <p>
                A heating repair company has 40 people using its systems and expects 120 in five years. It promises customers a
                two-hour window and a technician who is certified for their equipment and carries the right parts.
                Planners can keep that promise by checking skills and parts by hand, so the products pass step 1. The gap is the manual work.
              </p>
              <ul className="space-y-2">
                {WORKED.map((w) => (
                  <li key={w.part}>
                    <strong className={strong}>{w.part}:</strong> {w.scores}. {w.result}.
                  </li>
                ))}
              </ul>
              <p>
                The result is mostly bought products, with one possible custom part. Two trials failed on the same case: skills, parts and time window
                together. But &ldquo;candidate&rdquo; is not yet a decision. First comes the cost.
              </p>
            </Example>
          </Section>

          {/* Compare vendors */}
          <Section id="shortlist">
            <Header
              id="shortlist-heading"
              copy={{
                kicker: "Compare vendors",
                title: "How do you compare software vendors on a shortlist?",
                lead: "Put two or three finalists through the same test with your own data, score each essential from 1 to 5, and write the evidence beside every score. Weight the criteria before the first demonstration. Drop any product that fails a mandatory rule, however high its total is.",
              }}
            />
            <h3 className={h3}>A demo script you can send to every vendor</h3>
            <p className={prose}>
              A vendor&rsquo;s own demonstration shows the best case. Ask each one to follow the same five parts instead.
            </p>
            <ol className="mt-8 grid gap-3">
              {DEMO.map((d, i) => (
                <li key={d.minute} className={`${s.cardBase} grid gap-2 p-5 md:grid-cols-[2.5rem_12rem_1fr] md:gap-5`}>
                  <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-xs text-cyan-200">
                    {i + 1}
                  </span>
                  <p className="font-medium text-white/90">{d.minute}</p>
                  <p className="text-sm leading-relaxed text-white/60">{d.ask}</p>
                </li>
              ))}
            </ol>
            <p className={prose}>
              Then run a trial. Load about fifty records, including the awkward ones, and let the daily users work with them. Remove or disguise personal and confidential details unless the vendor has passed your security check. Price the plan you will need in three years, because the feature you want may sit in a higher one.
            </p>
            <h3 className={h3}>Vendor scorecard, with a worked example</h3>
            <p className={prose}>
              Two invented products have both passed the mandatory checks. The weights show what matters to this buyer; set your own so that they add up to 100.
            </p>
            <ScrollHint />
            <Table caption="Software vendor scorecard with invented scores for two products" minWidth="min-w-[760px]" head={["Criterion","Weight","Product A","Product B","Evidence to ask for"]}>
              {VENDOR_SCORES.map((r) => (
                <tr key={r.criterion}>
                  <th scope="row" className={rowHead}>{r.criterion}</th>
                  <td className={td}>{r.weight}</td>
                  <td className={td}>{r.a}</td>
                  <td className={td}>{r.b}</td>
                  <td className={td}>{r.evidence}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              The totals are almost equal, so they decide nothing. The rows do: B scored 2 on the hardest case, the main reason for buying. Set a floor before you start, such as &ldquo;no essential below 3&rdquo;. Here A wins, and B becomes the fallback if A&rsquo;s contract terms fail.
            </p>
            <h3 id="vendor-checklist" className={`${h3} scroll-mt-28`}>Questions to ask a software vendor</h3>
            <p className={prose}>
              Send these questions to every finalist and ask for written answers. For more on security, the US agency CISA publishes <X href="https://www.cisa.gov/resources-tools/resources/secure-demand-guide">questions to ask software manufacturers</X>.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {VENDOR.map((g) => (
                <div key={g.group} className={`${s.cardBase} p-5 md:p-6`}>
                  <h4 className="font-medium text-white/90">{g.group}</h4>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white/65">
                    {g.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 rounded border border-cyan-300/50" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>

          {/* Total cost of ownership */}
          <Section id="tco">
            <Header
              id="tco-heading"
              copy={{
                kicker: "Total cost of ownership",
                title: "How do you calculate the total cost of ownership of software?",
                lead: "Add every cost from the first day to the day you leave: setup, subscriptions, integration, hosting, support, staff time and exit. Use the same period and user numbers for each option, usually three to five years. Then change one assumption at a time to see whether the cheapest option stays cheapest.",
              }}
            />
            <p className="mt-8 max-w-3xl rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-5 text-base leading-relaxed text-white/80">
              <strong className={strong}>Total cost of ownership</strong> = initial implementation + recurring licenses or subscriptions +
              integration and customization + hosting and maintenance + support and training + migration and exit
            </p>
            <h3 className={h3}>Cost worksheet: what to put on each line</h3>
            <p className={prose}>
              Copy these six lines into a spreadsheet, with a column for each year and one block for each option. Three years suits a tool that is easy to replace. Five suits a central system.
            </p>
            <ScrollHint />
            <Table caption="Software cost of ownership template for a product and for custom software" minWidth="min-w-[720px]" head={["Cost line","Off-the-shelf or SaaS","Custom"]}>
              {COST_LINES.map((r) => (
                <tr key={r.group}>
                  <th scope="row" className={rowHead}>{r.group}</th>
                  <td className={td}>{r.product}</td>
                  <td className={td}>{r.custom}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              Three costs are often forgotten:
            </p>
            <List
              items={[
                <><strong className={strong}>Growth.</strong>{" "}Use the number of users you expect each year, not today&rsquo;s number.</>,
                <><strong className={strong}>Staff time.</strong>{" "}Hours spent on workarounds, administration and testing are a cost, even if no invoice arrives.</>,
                <><strong className={strong}>Opportunity cost.</strong>{" "}Months spent on a build are months without the benefit. List it beside the total, because it is an estimate of a different kind.</>,
              ]}
            />
            <h3 className={h3}>Worked example: the scheduling tool</h3>
            <p className={prose}>
              The repair company compares its best scheduling product with a custom tool. The figures are invented units, not prices, and only show the method. Replace every one with your own.
            </p>
            <ScrollHint />
            <Table caption="Hypothetical five-year cost of a product and a custom tool, in invented units" minWidth="min-w-[700px]" head={["Cost line","Product","Custom","Assumption"]}>
              {TCO_EXAMPLE.map((r) => (
                <tr key={r.group}>
                  <th scope="row" className={rowHead}>{r.group}</th>
                  <td className={td}>{r.buy}</td>
                  <td className={td}>{r.custom}</td>
                  <td className={td}>{r.how}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              The product total leaves out the time spent working around the scheduling gap, because that time is part of the value the custom tool must prove. In your own worksheet, count it once: as a cost of the product or as a benefit of building, never both.
            </p>
            <p className={prose}>
              On cost alone, the product wins. The custom tool must therefore earn more than 115 units of extra value over five years, about 23 a year, through less manual planning, better-filled days or fewer repeat visits. If the company cannot show where that would come from, it should buy the product and accept the gap.
            </p>
            <h3 className={h3}>Test the answer before you trust it</h3>
            <p className={prose}>
              Change one assumption at a time. A decision that reverses easily depends on that number, so check it first.
            </p>
            <ScrollHint />
            <Table caption="How the hypothetical totals change when one assumption changes" minWidth="min-w-[680px]" head={["What changes","Product","Custom","What it shows"]}>
              {SCENARIOS.map((r) => (
                <tr key={r.change}>
                  <th scope="row" className={rowHead}>{r.change}</th>
                  <td className={td}>{r.buy}</td>
                  <td className={td}>{r.custom}</td>
                  <td className={td}>{r.lesson}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              In this example the totals meet at about 1.6 times the planned number of users. That holds every other cost fixed, which is generous to the custom tool: more people usually need more support and hosting. The example also leaves out whatever the company uses while the tool is being built. Neither side always wins in the long run.
            </p>
            <p className={prose}>
              Our <A href="/frameworks/build-vs-buy">build vs buy framework</A> takes a shorter look at the same decision, and the guide to <A href="/cost/custom-software-development-cost">what drives the cost of custom software</A> explains the largest line on the custom side.
            </p>
          </Section>

          {/* Integration */}
          <Section id="integration">
            <Header
              id="integration-heading"
              copy={{
                kicker: "Integration",
                title: "How well will it work with the software you already have?",
                lead: "List each system the new software must exchange data with, then check the method, the direction and what happens when it fails. Do this before you choose. A product that fits perfectly on its own can still create daily work if it does not share data with the rest.",
              }}
            />
            <ScrollHint />
            <Table caption="Common ways to connect business software and what to check" minWidth="min-w-[680px]" head={["Method","What it is","Watch for"]}>
              {INTEGRATION.map((r) => (
                <tr key={r.method}>
                  <th scope="row" className={rowHead}>{r.method}</th>
                  <td className={td}>{r.what}</td>
                  <td className={td}>{r.watch}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              Ask what happens when a connection fails, because it will at some point. GitHub, for example, states that it <X href="https://docs.github.com/en/webhooks/using-webhooks/handling-failed-webhook-deliveries">does not automatically redeliver failed webhook messages</X>. Without a way to catch up, a missed message becomes a missing order.
            </p>
            <p className={prose}>
              Decide which system is right when two disagree, and who is told when data stops moving. Connections also need care after launch: any update on either side can change them. Add that upkeep to the cost worksheet.
            </p>
            <p className={prose}>
              The more systems, sites and user groups are involved, the more this shapes the whole project. That is where <A href={ENTERPRISE_PATH}>enterprise software planning</A> differs from choosing a single tool. Our <A href="/blogs/enterprise-software-integration">enterprise software integration guide</A> covers the methods and who should own which data.
            </p>
          </Section>

          {/* Security and data */}
          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Security and data",
                title: "What should you check about security, data and the contract?",
                lead: "Check who protects what, whether you can take all your data with you, and which terms can change after you sign. Responsibility is shared in every option, but the line moves. SaaS is not safe because someone else runs it, and custom software is not safer because it is yours.",
              }}
            />
            <p className={prose}>
              Microsoft&rsquo;s guidance says that in every type of cloud service, <X href="https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility">you own your data and identities</X> and are responsible for protecting them. With SaaS, that means deciding who gets access, using strong sign-in, checking settings and removing people who leave.
            </p>
            <p className={prose}>
              With custom software, you also answer for the application: permissions, encryption, audit logs, updates and backups. A cloud provider such as AWS secures <X href="https://aws.amazon.com/compliance/shared-responsibility-model/">the infrastructure, not the software you put on it</X>.
            </p>
            <h3 className={h3}>Vendor lock-in, and how to reduce it</h3>
            <p className={prose}>
              Every option creates some dependency. With a product, it lies in your data, your setup and your habits. With custom software, it lies in the people who know the code. The aim is a dependency you can end at a known cost.
            </p>
            <p className={prose}>
              Rules can help. In the EU, the Data Act requires SaaS providers, as a minimum, to <X href="https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained">let customers export certain data in a commonly used, machine-readable format</X>, and it removes switching charges from January 12, 2027. Check with your adviser whether and how it applies to your contract.
            </p>
            <h3 className={h3}>If you build: secure your ownership</h3>
            <p className={prose}>
              Paying for software does not always make it yours. Under US law, a transfer of copyright ownership generally <X href="https://www.law.cornell.edu/uscode/text/17/204">must be in writing and signed</X> by the owner of the rights. Rules differ by country, so have the contract reviewed. Before the final payment, check that:
            </p>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {CUSTOM_HANDOVER.map((item) => (
                <li key={item} className={`${s.cardBase} flex gap-3 p-4 text-sm leading-relaxed text-white/65`}>
                  <span aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 rounded border border-cyan-300/50" />
                  {item}
                </li>
              ))}
            </ul>
            <h3 id="growth" className={`${h3} scroll-mt-28`}>Will it still fit when you grow?</h3>
            <p className={prose}>
              Ask which limit you will meet first: the price of more users, storage, slow reports, or a missing language, currency or tax rule. A product changes when its vendor decides; custom software changes when you pay for it. Choose something that fits the next two or three years, and keep your data in a form you can move. Leaving is then a project, not a crisis.
            </p>
          </Section>

          {/* By situation */}
          <Section id="situations">
            <Header
              id="situations-heading"
              copy={{
                kicker: "By situation",
                title: "Which software approach fits your situation?",
                lead: "A small team with standard work should start with SaaS. A good product with one gap should be extended. A process that wins you customers deserves trials first and custom software only if they fail. Find the row closest to yours; the last column shows what should change your mind.",
              }}
            />
            <ScrollHint />
            <Table caption="Business situations with a suggested starting point" minWidth="min-w-[860px]" head={["Your situation","Start with","Why","What would change this"]}>
              {SITUATIONS.map((r) => (
                <tr key={r.situation}>
                  <th scope="row" className={rowHead}>{r.situation}</th>
                  <td className={td}>{r.start}</td>
                  <td className={td}>{r.why}</td>
                  <td className={td}>{r.change}</td>
                </tr>
              ))}
            </Table>
            <p className={prose}>
              If your current tool is a set of linked files, read about <A href="/blogs/migrating-spreadsheets-to-custom-software">moving from spreadsheets to custom software</A>, and try a product first. If it is an old system that everyone fears, start with <A href="/blogs/how-to-modernize-legacy-systems">options for modernizing legacy systems</A>.
            </p>
          </Section>

          {/* What goes wrong */}
          <Section id="mistakes">
            <Header
              id="mistakes-heading"
              copy={{
                kicker: "What goes wrong",
                title: "What are the most common software selection mistakes?",
                lead: "The most common are comparing only the starting price, letting a demonstration set the criteria, leaving out integration and maintenance, and not involving the people who do the work. Most come from deciding too early and then collecting reasons.",
              }}
            />
            <ScrollHint />
            <Table caption="Eight software selection mistakes, their consequences and how to prevent them" minWidth="min-w-[720px]" head={["Mistake","What happens","Prevention"]}>
              {MISTAKES.map((r) => (
                <tr key={r.mistake}>
                  <th scope="row" className={rowHead}>{r.mistake}</th>
                  <td className={td}>{r.result}</td>
                  <td className={td}>{r.prevention}</td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Before you sign */}
          <Section id="checklist">
            <Header
              id="checklist-heading"
              copy={{
                kicker: "Before you sign",
                title: "Software selection checklist: 12 checks before you sign",
                lead: "Work through it with the people who will use, pay for and support the software. An empty box is not a no, but it needs an answer first.",
              }}
            />
            <ul className="mt-8 grid gap-3 md:grid-cols-2">
              {CHECKLIST.map((c) => (
                <li key={c.area} className={`${s.cardBase} flex gap-3 p-4 text-sm leading-relaxed text-white/65`}>
                  <span aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 rounded border border-cyan-300/50" />
                  <span><strong className={strong}>{c.area}.</strong> {c.check}</span>
                </li>
              ))}
            </ul>
          </Section>

          {/* Next steps */}
          <Section id="help">
            <Header
              id="help-heading"
              copy={{
                kicker: "Next steps",
                title: "When should you work with a software development partner?",
                lead: "When the work crosses several systems, when a tested product has failed on something important, or when nobody on your side can judge a technical risk.",
              }}
            />
            <p className={prose}>
              For a standard need, you probably do not need a developer. A trial, this checklist and an afternoon with the people who do the work will take you far. We build software for a living, so weigh our view accordingly, and ask any partner the same three questions: what would you buy instead of build, what would change your advice, and how could we carry on without you?
            </p>
            <p className={prose}>
              Requirements analysis and architecture planning can help you decide whether to buy, extend, integrate or build. The result should be useful even if you then buy a product. If custom development is justified, our <A href={CUSTOM_PATH}>custom software team</A> can plan it in stages. To compare several firms, use a <A href="/resources/hiring-developers/vendor-scorecards">scorecard for development partners</A>.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={s.ctaPrimary}>
                Discuss your requirements
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </Link>
              <a href="#checklist" className={s.ctaSecondary}>
                Use the selection checklist
              </a>
            </div>
            <p className="mt-4 text-sm text-white/55">We aim to reply within {REPLY_TIME_HOURS} hours.</p>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Choosing business software: frequently asked questions" }} />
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

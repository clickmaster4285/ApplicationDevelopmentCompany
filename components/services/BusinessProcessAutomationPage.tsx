// Business Process Automation service page (/solutions/business-process-automation).
// The URL is unchanged; this component replaces the generic solutions template for it.
// See docs/SEO-BUSINESS-PROCESS-AUTOMATION-2027-01.md.
//
// Keyword ownership:
// - this page:  "business process automation services" (+ BPA company, consulting, implementation,
//               end-to-end and enterprise process automation). Angle: fix the process first, then
//               give each step the simplest tool that can do it.
// - /solutions/workflow-automation: workflow software, approvals, routing, SLAs.
// - /solutions/rpa-development: software robots. /solutions/document-processing: AI extraction.
// - /solutions/ai-agents, AI agent page: agents. Generative AI page: LLM applications.
// - /web-development/api-development: APIs and integration work.
//   This page explains how those fit together in one process and links across.
//
// Claims policy: no prices, durations, client counts, results, certifications or partnerships.
// Commitments (IP, NDAs) come from content/about.ts; case-study facts are features from
// content/case-studies.ts, never result figures. Worked examples use invented numbers and say so.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Compass,
  FileText,
  LayoutGrid,
  MousePointerClick,
  Plug,
  RefreshCw,
  Workflow,
} from "lucide-react";
import { canonicalUrl } from "@/lib/site";
import { REPLY_TIME_HOURS } from "@/lib/company";
import { PILLARS } from "@/lib/pillars";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ContactForm } from "@/app/contact/contact-form";
import { OnThisPage, type TocItem } from "./OnThisPage";
import { DataTable, Ext, Header as SectionHeader, InlineCta, Section, h2Class, wrap } from "./ServicePageParts";
import { A, Bullets, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const BUSINESS_PROCESS_AUTOMATION_PATH = "/solutions/business-process-automation";

/**
 * Current address of an AI service, read from the pillar so it follows that page when it
 * moves. Fails the build, rather than linking to the wrong page, if the label changes.
 */
function aiServicePath(label: string): string {
  const service = PILLARS["ai-data-cloud-development"].services.find((x) => x.label === label);
  if (!service) throw new Error(`No AI, Data & Cloud service labelled "${label}" in lib/pillars.ts`);
  return service.href;
}

const AGENTS_PATH = aiServicePath("AI Agent Development");
const GENERATIVE_AI_PATH = aiServicePath("Generative AI Development");
const WORKFLOW_PATH = "/solutions/workflow-automation/";
const RPA_PATH = "/solutions/rpa-development/";
const DOCUMENTS_PATH = "/solutions/document-processing/";
const API_PATH = "/web-development/api-development";
const CUSTOM_SOFTWARE_PATH = "/software-development/custom-software-development";
const SUPPORT_PATH = "/software-development/software-maintenance-support";
const QA_PATH = "/services/qa-software-testing/";
const DATA_ENGINEERING_PATH = aiServicePath("Data Engineering");
const MODERNIZATION_PATH = "/services/legacy-software-modernization/";
const MAPPING_GUIDE_PATH = "/resources/digital-transformation/process-mapping-before-automation/";

const TITLE = "Business Process Automation Services | ClickMasters";
const DESCRIPTION =
  "Business process automation services for US companies: we map and simplify the process, connect your systems and automate each step with the right tool.";
const H1 = "Business Process Automation Services for End-to-End Operations";
const CTA_LABEL = "Discuss Your Process";
const LAST_UPDATED = "2027-01-01";

const TOC: TocItem[] = [
  { id: "services", label: "Automation services" },
  { id: "meaning", label: "What BPA means" },
  { id: "assessment", label: "Process assessment" },
  { id: "redesign", label: "Redesign first" },
  { id: "end-to-end", label: "End-to-end example" },
  { id: "use-cases", label: "Use cases" },
  { id: "technology", label: "Choosing the tool" },
  { id: "integration", label: "System integration" },
  { id: "documents", label: "Documents and data" },
  { id: "exceptions", label: "Exceptions and people" },
  { id: "security", label: "Security" },
  { id: "results", label: "Measuring ROI" },
  { id: "process", label: "How we work" },
  { id: "platforms", label: "Platform or custom" },
  { id: "cost", label: "Cost and timeline" },
  { id: "choosing", label: "Choosing a company" },
  { id: "estimate", label: "Start a project" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Solutions", path: "/solutions" },
  { name: "Business Process Automation", path: BUSINESS_PROCESS_AUTOMATION_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader toc={TOC} {...props} />;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const HERO_POINTS = [
  "We look at the whole process before recommending any tool",
  "Your ERP, CRM and accounting software stay in place where they still work",
  "People keep the exceptions and the decisions that need judgment",
];

const SERVICES: { icon: typeof Plug; title: string; body: ReactNode; deliverables: string[] }[] = [
  {
    icon: Compass,
    title: "Process assessment and automation consulting",
    body: "We map how the work really happens, measure it, and rank what is worth automating. Some steps should be removed or left alone, and the report says which.",
    deliverables: ["Current process map, including exceptions", "Ranked list of opportunities with the reasoning", "List of steps not to automate"],
  },
  {
    icon: Workflow,
    title: "Workflow and business rules",
    body: (
      <>
        Approvals, handoffs and deadlines move out of email into a tracked flow, and fixed rules are applied by
        software. If approvals are the whole problem, go straight to{" "}
        <A href={WORKFLOW_PATH}>workflow automation</A>.
      </>
    ),
    deliverables: ["Working flow with owners and deadlines", "Written rules that your team can review", "Escalation path for late items"],
  },
  {
    icon: Plug,
    title: "System integration",
    body: "Orders, customers and payments pass between your applications without being typed twice. This is often the most valuable part of the project.",
    deliverables: ["Documented connections between systems", "Agreed source of truth for each record", "Reconciliation report that shows mismatches"],
  },
  {
    icon: MousePointerClick,
    title: "RPA implementation",
    body: (
      <>
        Software robots operate screens the way a person does, for applications that offer no better connection. See{" "}
        <A href={RPA_PATH}>RPA development</A> for how we build them.
      </>
    ),
    deliverables: ["Robot with its own login and limited access", "Alert when a screen changes", "Plan to replace it if an API appears"],
  },
  {
    icon: FileText,
    title: "Document processing and AI-assisted steps",
    body: "Invoices, forms and emails become structured data. AI reads and sorts what rules cannot, and a person checks anything uncertain.",
    deliverables: ["Extraction tested on your own documents", "Review screen for uncertain fields", "Accuracy report for each field"],
  },
  {
    icon: RefreshCw,
    title: "Orchestration, monitoring and maintenance",
    body: (
      <>
        One place shows where every item is and what has failed. Care after launch can be part of{" "}
        <A href={SUPPORT_PATH}>software maintenance and support</A>.
      </>
    ),
    deliverables: ["Status view across the whole process", "Alerts with a named owner", "Runbook for running it by hand"],
  },
];

const TERMS: { term: string; means: string; example: string }[] = [
  { term: "Business process management (BPM)", means: "The ongoing habit of describing, measuring and improving how work is done. It does not require software", example: "A monthly review of why orders ship late" },
  { term: "Process redesign", means: "Changing the steps, rules or owners before anything is automated", example: "Dropping a second approval that nobody has ever refused" },
  { term: "Workflow automation", means: "Moving one flow of tasks between people, with owners and deadlines", example: "A purchase request routed to the right manager" },
  { term: "API integration", means: "Two applications exchanging data directly", example: "A web order appearing in the ERP" },
  { term: "RPA", means: "A robot using an application’s screens in place of a person", example: "Downloading a statement from an old bank portal" },
  { term: "AI-assisted automation", means: "A model reading, sorting or drafting where rules are not enough", example: "Finding the PO number in an emailed PDF" },
  { term: "Business process automation (BPA)", means: "Improving a whole process from start to finish, using any of the above", example: "Supplier invoice received, checked, approved, paid and reconciled" },
];

const ASSESS: { look: string; question: string; matters: string }[] = [
  { look: "Volume and effort", question: "How often does the step happen, and how long does it take?", matters: "Sets the most that automation could save" },
  { look: "Waiting time", question: "Where do items sit, and for whom?", matters: "An item can wait three days for ten minutes of work" },
  { look: "Errors and their cost", question: "What goes wrong, and who finds out?", matters: "One wrong payment can cost more than months of typing" },
  { look: "Exceptions", question: "How many items leave the normal path, and why?", matters: "Many exceptions mean unclear rules, which software cannot fix" },
  { look: "Systems", question: "Which applications are involved, and can they be connected?", matters: "Decides between an API, a robot and a new screen" },
  { look: "Stability", question: "Will the process or the software change soon?", matters: "Automating a system you are about to replace is wasted work" },
  { look: "Risk of change", question: "What happens to customers, money or records if this step fails?", matters: "Decides how much testing and human review it needs" },
];

/** Invented example. Hours = items per month x minutes / 60. */
const RANKING: { step: string; volume: string; hours: string; exceptions: string; decision: string }[] = [
  { step: "Retyping web orders into the ERP", volume: "1,200 items, 4 minutes each", hours: "80", exceptions: "Few; both systems have APIs", decision: "First. Simple, low risk and high volume" },
  { step: "Entering and matching supplier invoices", volume: "600 items, 12 minutes each", hours: "120", exceptions: "About 1 in 4; layouts vary", decision: "Second. More hours, but needs document reading and a review step" },
  { step: "Approving customer credit", volume: "150 items, 10 minutes each", hours: "25", exceptions: "Few, but each waits about three days", decision: "Simplify, then automate. Approve small amounts by rule" },
  { step: "Negotiating special prices", volume: "40 items, 45 minutes each", hours: "30", exceptions: "Almost every case is different", decision: "Leave with people" },
  { step: "Building the monthly board report", volume: "1 item, 8 hours", hours: "8", exceptions: "Format changes often", decision: "Not now. Little to gain" },
];

const REDESIGN: { find: string; fix: string }[] = [
  { find: "A step exists because of a system you no longer use", fix: "Remove it" },
  { find: "Four people approve, and only one ever says no", fix: "Keep that one, and set an amount below which nobody needs to approve" },
  { find: "The same customer details are typed into three systems", fix: "Choose one system that owns them, and copy from there" },
  { find: "Two offices apply the same policy differently", fix: "Agree one written rule before it becomes code" },
  { find: "Work goes to another team and comes back unchanged", fix: "Let the first team finish it" },
  { find: "A spreadsheet fills the gap between two applications", fix: "Move its job into one of them, or connect them" },
];

const FLOW: { step: string; tool: string; does: string; fails: string }[] = [
  { step: "Receive", tool: "Integration", does: "The invoice arrives by email, portal or data feed. The original is stored and given a reference.", fails: "An unreadable file goes to a person, who asks the supplier for a new copy." },
  { step: "Read", tool: "Document extraction", does: "Supplier, PO number, lines and totals are taken from the document.", fails: "Uncertain fields are highlighted for someone to check against the image." },
  { step: "Match", tool: "Business rules", does: "The invoice is compared with the purchase order and the goods received, and checked for duplicates.", fails: "A difference above your limit goes to the buyer, with all three records side by side." },
  { step: "Approve", tool: "Workflow", does: "Matched invoices under the limit pass. Larger ones go to the right manager.", fails: "With no answer by the deadline, it goes to a deputy." },
  { step: "Post", tool: "API", does: "The approved invoice is created in your accounting system.", fails: "If that system is down, the step waits and tries again without posting twice." },
  { step: "Pay", tool: "A person", does: "The payment batch is prepared. Someone in finance reviews and releases it.", fails: "Changed bank details block the payment until confirmed by phone, using a number already on file." },
  { step: "Collect the statement", tool: "RPA", does: "A robot downloads the statement from a bank portal that has no API.", fails: "If the page has changed, the robot stops and tells the team, who download it by hand." },
  { step: "Reconcile", tool: "Business rules", does: "Payments are matched to invoices, and the process is closed.", fails: "Unmatched items appear on a short list for finance." },
];

const PROCESSES: { name: string; link?: string; covers: string; stuck: string; helps: string }[] = [
  { name: "Order-to-cash", covers: "Order, credit check, delivery, invoice, payment", stuck: "Orders retyped; invoices sent late", helps: "Connect store, ERP and accounting, and invoice when goods ship" },
  { name: "Procure-to-pay", link: "/solutions/accounting-software/", covers: "Request, order, receipt, invoice, payment", stuck: "Invoices that do not match an order", helps: "Match by rule, and send only the differences to a buyer" },
  { name: "Hire-to-onboard", link: "/solutions/hrms-development/", covers: "Signed offer, records, accounts, equipment, first week", stuck: "Each team waits for an email from another", helps: "One signed offer starts every team’s tasks together" },
  { name: "Customer onboarding", link: "/solutions/customer-portal/", covers: "Signed contract, documents, setup, handover", stuck: "Chasing missing documents", helps: "A portal shows what is missing and reminds the customer" },
  { name: "Vendor onboarding", link: "/solutions/vendor-portal/", covers: "Application, checks, approval, supplier record", stuck: "Details checked by several teams in turn", helps: "Run the checks side by side, and create the record once" },
  { name: "Claims processing", link: "/industries/insurance/", covers: "First report, documents, assessment, decision, payment", stuck: "Files waiting for one missing item", helps: "Check completeness at the start; an assessor decides" },
  { name: "Contract approval", link: "/solutions/contract-management/", covers: "Draft, review, signature, storage, renewal", stuck: "Versions passed around by email", helps: "Standard terms pass; changed clauses go to legal" },
  { name: "Inventory replenishment", link: "/solutions/inventory-management-system/", covers: "Stock level, purchase order, delivery, update", stuck: "Counts that lag behind sales", helps: "Draft the order at a set level; a buyer confirms large ones" },
];

const DEPARTMENTS: { team: string; suits: string; people: string }[] = [
  { team: "Finance", suits: "Invoice entry, expense approvals, accounts payable, payment matching, document routing", people: "Releasing payments, disputed invoices, write-offs" },
  { team: "Human resources", suits: "Onboarding tasks, leave requests, record updates, recruiting handoffs, HR forms", people: "Hiring decisions, sensitive conversations" },
  { team: "Procurement", suits: "Purchase requests, supplier setup, PO approvals, supplier documents", people: "Choosing suppliers, negotiating terms" },
  { team: "Sales and customer operations", suits: "Lead routing, customer setup, order entry, status messages, CRM updates", people: "Special pricing, complaints" },
  { team: "Operations", suits: "Stock updates, service requests, task assignment, routine reports", people: "Safety decisions, unusual exceptions" },
];

const INDUSTRIES: { name: string; link?: string; process: string; watch: string }[] = [
  { name: "Financial services", link: "/industries/finance/", process: "Account opening, loan documents", watch: "Who may approve what, and proof of it" },
  { name: "Healthcare administration", link: "/industries/healthcare/", process: "Referrals, intake forms, claim follow-up", watch: "Patient data should reach as few systems as possible" },
  { name: "Retail and e-commerce", link: "/industries/ecommerce/", process: "Orders, returns, stock across channels", watch: "Peak days, when volume multiplies" },
  { name: "Manufacturing", link: "/industries/manufacturing/", process: "Purchase orders, quality records, work orders", watch: "Shop-floor systems that are hard to connect" },
  { name: "Logistics", link: "/industries/logistics/", process: "Booking, proof of delivery, freight invoices", watch: "Partners who each send data differently" },
  { name: "Professional services", link: "/industries/professional-services/", process: "Client intake, time records, billing", watch: "Engagement terms that differ by client" },
  { name: "Real estate", link: "/industries/real-estate/", process: "Applications, leases, maintenance requests", watch: "Rules that vary by state and city" },
  { name: "Technology companies", process: "Customer setup, subscription changes, account access", watch: "Access removed late when someone leaves" },
];

const TOOLS: { tool: string; link?: string; does: string; choose: string; avoid: string }[] = [
  { tool: "API integration", link: API_PATH, does: "Moves data between systems directly", choose: "Both systems offer an API. Usually the most stable option", avoid: "There is no API, or access costs more than the task is worth" },
  { tool: "Workflow engine", link: WORKFLOW_PATH, does: "Tracks tasks, owners, deadlines and approvals", choose: "People hand work to each other, or a process runs for days", avoid: "No person is involved; a simple integration will do" },
  { tool: "Business rules", does: "Applies fixed logic to structured data", choose: "You can write the decision down, and it is always the same", avoid: "Experts disagree on the answer, or the input is free text" },
  { tool: "RPA", link: RPA_PATH, does: "Operates screens like a person", choose: "An older system has no usable API and its screens rarely change", avoid: "An API exists, or the screens change often" },
  { tool: "AI-assisted step", link: GENERATIVE_AI_PATH, does: "Reads, sorts, extracts or drafts", choose: "Input varies too much for rules, and mistakes can be caught", avoid: "A rule gives the right answer every time at lower cost" },
  { tool: "AI agent", link: AGENTS_PATH, does: "Chooses its own steps and uses several tools", choose: "The path differs by case, and its actions can be limited and reviewed", avoid: "The steps are known. A workflow is cheaper and easier to audit" },
  { tool: "Custom software", link: CUSTOM_SOFTWARE_PATH, does: "Gives the process a proper home with its own data and screens", choose: "Spreadsheets have become the real system", avoid: "A product you already own covers the need" },
];

const INTEGRATION_POINTS: { title: string; text: string }[] = [
  { title: "APIs", text: "One system asks another for data or tells it to do something. Good when the answer is needed now." },
  { title: "Webhooks and events", text: "A system announces that something happened, and others react. Good for starting a process the moment an order or form arrives." },
  { title: "Scheduled sync", text: "Records are copied at set times. Simple and reliable when an hour’s delay does no harm." },
  { title: "Files", text: "Many banks, suppliers and older systems still exchange files. We check format, totals and duplicates on arrival." },
];

const SYSTEMS: LinkItem[] = [
  { label: "ERP", href: "/solutions/erp-development/" },
  { label: "CRM", href: "/solutions/crm-development/" },
  { label: "HR systems", href: "/solutions/hrms-development/" },
  { label: "document management", href: "/solutions/document-management-system/" },
];

const EXCEPTIONS: { kind: string; example: string; response: string }[] = [
  { kind: "Temporary fault", example: "The accounting system does not answer for two minutes", response: "Try again with growing pauses, up to a limit, then alert someone" },
  { kind: "Missing information", example: "An order has no delivery address", response: "Pause that order, ask the sender, and let the rest continue" },
  { kind: "Invalid data", example: "The invoice total does not equal its lines", response: "Stop before anything is saved, and show why" },
  { kind: "Business exception", example: "A good customer goes slightly over the credit limit", response: "Send to a named person with the facts and the choices" },
  { kind: "Uncertain AI result", example: "The model is not sure of a PO number", response: "A person confirms the field. The correction is kept for testing" },
  { kind: "Nobody responds", example: "The approver is on vacation", response: "Pass to a deputy after the agreed time" },
  { kind: "The automation is wrong", example: "A new tax rule makes results incorrect", response: "Switch that step off and work by hand until it is fixed" },
];

const SECURITY: { risk: string; control: ReactNode }[] = [
  { risk: "One automation account can do everything", control: "A separate account for each automation, with access only to what its task needs" },
  { risk: "Passwords sit in scripts or spreadsheets", control: <>A central secrets store with access logs and rotation, as <Ext href="https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html">OWASP recommends</Ext></> },
  { risk: "The same person requests and approves", control: <>Approval rules that enforce separation of duties (control AC-5 in <Ext href="https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final">NIST SP 800-53</Ext>)</> },
  { risk: "A forged message starts a process", control: "Incoming webhooks are checked for a valid signature before anything acts on them" },
  { risk: "Nobody can say why something happened", control: "A record of each action: when, by which automation or person, and under which version of the rule" },
  { risk: "A rule is changed without review", control: "Changes are tested, approved and dated, with a way back to the previous version" },
  { risk: "Personal data spreads to new places", control: "Copy only the fields a step needs, and set how long logs and documents are kept" },
  { risk: "The process stops when the automation does", control: "A written manual procedure that the team has actually tried" },
];

const METRICS: { metric: string; tells: string; careful: string }[] = [
  { metric: "Cycle time", tells: "How long an item takes from start to finish", careful: "Report the slowest tenth as well as the average" },
  { metric: "Hands-on time", tells: "Minutes of human work per item", careful: "Include time spent checking the automation" },
  { metric: "Straight-through rate", tells: "Share of items finished without anyone stepping in", careful: "Easy to inflate by letting errors through; read it with the error rate" },
  { metric: "Exception rate", tells: "Share that left the normal path, and why", careful: "A rise often means something changed upstream" },
  { metric: "Error and rework rate", tells: "Items corrected later", careful: "Measure it before launch too, or there is nothing to compare" },
  { metric: "On-time rate", tells: "Share finished within the promised time", careful: "Agree when the clock starts" },
  { metric: "Cost per item", tells: "Labor, licenses, hosting and support, divided by volume", careful: "Add the running costs, not only the savings" },
];

const PHASES: { title: string; text: string; output: string }[] = [
  { title: "Discovery", text: "We agree which process, where it starts and ends, who owns it and what should improve.", output: "Scope, owner and goals" },
  { title: "Mapping and baseline", text: "We sit with the people who do the work, follow real items and record times, volumes and exceptions.", output: "Current process map and starting figures" },
  { title: "Redesign", text: "We remove and simplify steps, and write the rules down with you.", output: "Agreed future process" },
  { title: "Feasibility and architecture", text: "We test the uncertain connections early, then choose a tool for each step.", output: "Design, tool choices and their reasons" },
  { title: "Integration design", text: "We settle which system owns each record, what is sent, and what happens when it fails.", output: "Data map and failure rules" },
  { title: "Build and configure", text: "We build in small parts, and you see each one working.", output: "Working steps in a test environment" },
  { title: "Testing and access checks", text: "We test normal cases, exceptions, repeated messages and system failures, then confirm each account’s permissions.", output: "Test results signed off by the process owner" },
  { title: "Gradual launch", text: "We start with one team, supplier or order type, with the manual route ready.", output: "Live process, training and runbook" },
  { title: "Monitoring and improvement", text: "We compare results with the baseline, study the exceptions and decide what comes next.", output: "Before-and-after report" },
];

const PLATFORMS: { kind: string; examples: ReactNode; suits: string; check: string }[] = [
  { kind: "Simple connectors", examples: "Zapier, Make, n8n", suits: "Small flows between common cloud apps", check: "Pricing at your volume, and who notices a failure" },
  { kind: "Workflow and BPM platforms", examples: <><A href="/platforms/power-platform/">Power Automate</A>, Camunda, Appian, Pega</>, suits: "Long processes with many people, rules and versions", check: "License model, and who can change a flow" },
  { kind: "Integration platforms (iPaaS)", examples: "Workato, MuleSoft, Boomi", suits: "Many applications connected and managed in one place", check: "Whether the connectors you need cover your fields" },
  { kind: "RPA platforms", examples: "UiPath, Automation Anywhere", suits: "Screen work across several older applications", check: "Robot licenses and the effort to repair scripts" },
  { kind: "Code-based orchestration", examples: "Temporal, AWS Step Functions", suits: "High volume, strict recovery needs and a technical team", check: "You need developers to change it" },
  { kind: "A custom application", examples: "Built for your process", suits: "Unusual processes, outside users, or data with no proper home", check: "You own it, so you also fund its upkeep" },
];

const COSTS: { factor: string; less: string; more: string }[] = [
  { factor: "Scope", less: "One process with one owner", more: "Several processes across departments" },
  { factor: "Rules", less: "Written down and applied the same way", more: "Different by office, customer or person" },
  { factor: "Systems", less: "Two modern applications with good APIs", more: "Older or heavily customized software" },
  { factor: "Exceptions", less: "Few, with clear answers", more: "Many, each needing its own route" },
  { factor: "Documents", less: "One standard form", more: "Hundreds of layouts, scans or handwriting" },
  { factor: "Volume", less: "Dozens of items a day", more: "Thousands an hour, or sharp peaks" },
  { factor: "Control", less: "Internal tasks", more: "Money, personal data or audit requirements" },
];

const RUN_COSTS = [
  "Platform licenses, often charged per user, robot, run or connection",
  "Hosting and, for AI steps, a charge for each document or request",
  "Someone to watch alerts and handle failures",
  "Updates when a connected application changes",
];

const CHOOSING: { ask: string; why: string; ours: ReactNode }[] = [
  { ask: "What would you not automate?", why: "A seller of one tool finds a use for it everywhere", ours: "The assessment includes a list of steps to remove or leave with people" },
  { ask: "Which tool do you prefer?", why: "The answer should depend on the step", ours: "The simplest one that is reliable enough, starting with what you already pay for" },
  { ask: "What happens when a step fails?", why: "Demonstrations show only the normal path", ours: "Every step has a planned failure route and an owner before we build it" },
  { ask: "How will we know it worked?", why: "Without a starting figure, any result sounds good", ours: "We measure before the build and again after launch, using the same definitions" },
  { ask: "Can you build the missing software?", why: "Some processes need more than connections", ours: <>Yes. We build <A href={CUSTOM_SOFTWARE_PATH}>custom business applications</A> as well as integrations</> },
  { ask: "What do we own?", why: "You may want to change supplier", ours: <>The code and documentation we write for you. IP is assigned on payment, including work by subcontractors; platforms and open-source parts keep their own licenses. See our <A href="/about/security">security and contract commitments</A></> },
];

/** No prices or durations. */
const SCOPES: { name: string; text: string }[] = [
  { name: "Automation opportunity assessment", text: "One process mapped and measured, with a ranked list of what to change, automate or leave" },
  { name: "First automation", text: "One valuable step or section built, launched and compared with the baseline" },
  { name: "End-to-end process", text: "Redesign, integration, automation and monitoring for the whole process" },
];

const TO_SEND = [
  "The process, and where it starts and ends",
  "The applications it touches",
  "Roughly how many items a month, and how many go wrong",
  "What you would most like to change",
];

const FAQS = [
  {
    question: "What do business process automation services include?",
    answer:
      "Mapping and measuring a process, simplifying it, choosing tools, connecting systems, building and testing the automation, and looking after it once it is live. You can buy the whole path, or only the assessment.",
  },
  {
    question: "What is the difference between BPA and workflow automation?",
    answer:
      `Workflow automation moves tasks between people and keeps track of them. BPA covers the whole process, including the parts where systems exchange data and no person is involved. If one approval flow is your problem, [workflow automation](${WORKFLOW_PATH}) is enough. If work crosses several teams and systems, start with the process.`,
  },
  {
    question: "What is the difference between BPA and RPA?",
    answer:
      `RPA is one tool that BPA may use. Choose [RPA](${RPA_PATH}) alone when a single, stable screen task takes up someone's day and the process around it works well. Choose BPA when the task exists only because two systems are not connected, or because an earlier step went wrong. There, a robot would hide the cause.`,
  },
  {
    question: "Which process should we automate first?",
    answer:
      "Pick one that happens often, follows clear rules, has an owner who wants the change, and would not cause serious harm if it went wrong for a day. The most painful process is often a poor first choice, because it usually has the most exceptions.",
  },
  {
    question: "Can we automate processes without replacing our ERP or CRM?",
    answer:
      "Usually, yes. Most projects connect existing systems and add the missing steps around them. Replacement makes sense when the system cannot hold the data you need, is no longer supported, or costs more to work around than to change.",
  },
  {
    question: "Can older systems without an API be automated?",
    answer:
      `Often. The options are a file exchange, a read-only database connection, a robot, or a small new interface in front of the system. Which one is safe depends on the vendor's terms and on how often the system changes. If it holds back several processes, [modernizing it](${MODERNIZATION_PATH}) may cost less over time.`,
  },
  {
    question: "Our processes are not documented. Can we still start?",
    answer:
      `Yes, and that is common. Mapping is the first stage, and it works best when we watch real items being handled, because written procedures rarely mention the workarounds. Our [process mapping guide](${MAPPING_GUIDE_PATH}) helps if you want to begin on your own.`,
  },
  {
    question: "We already use Zapier or Power Automate. Do we need anything else?",
    answer:
      "Perhaps not. Keep flows that run reliably and have an owner. Look again when failures go unnoticed, charges climb with volume, or nobody knows what a flow does since its author left. Often a few flows need rebuilding and the rest can stay.",
  },
  {
    question: "When should AI be part of an automated process?",
    answer:
      "Try this test. If you can write the rule in a sentence, use the rule. If you can only say \"I know it when I see it\", AI may help. Then run it on a few hundred past cases where you know the right answer, before it touches live work. If the errors would not be caught by a later check, keep a person on that step.",
  },
  {
    question: "Will automation replace our staff?",
    answer:
      "That is your decision, and it should be made openly at the start. Automation removes tasks, while most jobs contain many tasks. Exceptions, customers and supplier problems still need people. Teams that are told the plan early also give better information about how the work is really done.",
  },
  {
    question: "Who maintains the automation after launch?",
    answer:
      `Your team, ours under a [support agreement](${SUPPORT_PATH}), or both. Someone must own it either way, because connected applications change their screens, fields and login rules. We hand over documentation and a runbook so that you are not tied to us.`,
  },
  {
    question: "How long does business process automation take?",
    answer:
      "Connecting two modern systems is often a smaller project. A process that crosses departments takes longer, and the time goes mainly into agreeing rules, getting access to systems and testing exceptions. We launch in parts so that the first is useful before the last is finished. Your quote includes milestones and an expected timeline.",
  },
  {
    question: "How much does business process automation cost?",
    answer:
      "It depends on the number of systems, the exceptions, the documents and the controls you need. We do not publish prices, because a figure given before the process is mapped would be a guess. [Contact us](/contact) for a free written quote, or start with the assessment alone.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Workflow automation software", href: WORKFLOW_PATH },
  { label: "RPA development", href: RPA_PATH },
  { label: "AI document processing", href: DOCUMENTS_PATH },
  { label: "AI agents for business", href: "/solutions/ai-agents/" },
  { label: "API development and integration", href: API_PATH },
  { label: "Enterprise software development", href: "/software-development/enterprise-software-development" },
  { label: "AI, data and cloud services", href: "/ai-data-cloud-development" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "How an automation audit ranks opportunities", href: "/resources/digital-transformation/automation-opportunity-audit/" },
  { label: "iPaaS or custom integration", href: "/resources/digital-transformation/integration-middleware-ipaas-vs-custom/" },
  { label: "AI agents compared with RPA", href: "/resources/ai-development/ai-agents-vs-rpa/" },
  { label: "Designing systems for auditability", href: "/resources/architecture/designing-for-auditability/" },
  { label: "Helping staff adopt new software", href: "/resources/digital-transformation/change-management-software-rollouts/" },
  { label: "Low-code or custom development", href: "/compare/low-code-vs-custom-development/" },
  { label: "What drives API integration cost", href: "/cost/api-integration-cost/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const businessProcessAutomationMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(BUSINESS_PROCESS_AUTOMATION_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(BUSINESS_PROCESS_AUTOMATION_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
  },
  // No `images` here: app/solutions/business-process-automation/opengraph-image.tsx supplies
  // the share image, and an explicit `images` value would override that file.
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

function JsonLd() {
  const url = canonicalUrl(BUSINESS_PROCESS_AUTOMATION_PATH);
  // No FAQPage (Google no longer shows FAQ rich results for it) and no rating markup
  // (no verified review source).
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      websiteJsonLd(),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: TITLE,
        headline: H1,
        description: DESCRIPTION,
        inLanguage: "en",
        dateModified: LAST_UPDATED,
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORGANIZATION_ID },
        about: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "Business Process Automation",
        alternateName: "BPA services",
        serviceType: "Business process automation",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Business process automation services",
          itemListElement: SERVICES.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.title } })),
        },
      },
      { ...breadcrumbJsonLd(CRUMBS), "@id": `${url}#breadcrumb` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const body = "max-w-3xl leading-relaxed text-white/65";
const h3Class = "mt-14 text-lg font-medium tracking-tight";

/** One process as plain HTML, so the text is readable, crawlable and responsive. */
function FlowDiagram() {
  const columns = "lg:grid-cols-[10rem_9rem_1fr_1fr]";
  return (
    <figure className="mt-12 rounded-2xl border border-white/10 bg-[#0a0b0d] p-5 md:p-7">
      <div aria-hidden="true" className={`mb-4 hidden gap-5 px-5 text-xs text-white/60 lg:grid ${columns}`}>
        <span>Step</span>
        <span>Done by</span>
        <span>What happens</span>
        <span>When it goes wrong</span>
      </div>
      <ol>
        {FLOW.map((f, i) => (
          <li key={f.step} className="relative pb-3 last:pb-0">
            <div className={`grid gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 lg:gap-5 ${columns}`}>
              <h3 className="flex items-baseline gap-3 font-medium text-white/90">
                <span aria-hidden="true" className="font-mono text-xs text-cyan-200">{i + 1}</span>
                {f.step}
              </h3>
              <p className="text-sm leading-relaxed text-cyan-200">
                <span className="text-white/60 lg:sr-only">Done by: </span>
                {f.tool}
              </p>
              <p className="text-sm leading-relaxed text-white/65">{f.does}</p>
              <p className="border-l border-cyan-300/30 pl-4 text-sm leading-relaxed text-white/75">
                <span className="text-white/60 lg:sr-only">When it goes wrong: </span>
                {f.fails}
              </p>
            </div>
            {i < FLOW.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-8 h-3 w-px bg-cyan-300/50" />}
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 text-sm text-white/60">
        Invoice-to-payment automation in eight steps. A typical design for illustration, not a client project.
      </figcaption>
    </figure>
  );
}

export function BusinessProcessAutomationPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#050505] text-white">
      <JsonLd />

      {/* Hero */}
      <section aria-labelledby="hero-heading" className="relative overflow-hidden pb-20 pt-32 md:pb-24 md:pt-36">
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

          <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className={s.eyebrow}>Assess, simplify, connect, automate</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.2rem]">
                {H1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                Orders get retyped, approvals wait in inboxes, and a spreadsheet holds it all together.
                ClickMasters finds out where the time goes, removes the steps you do not need, then connects your
                systems and automates the rest.
              </p>
              <ul className="mt-7 space-y-3 text-sm text-white/75 md:text-base">
                {HERO_POINTS.map((point) => (
                  <li key={point} className="flex gap-3">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300/80" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3 md:mt-9">
                <a href="#hero-form" className={s.ctaPrimary}>
                  {CTA_LABEL}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#end-to-end" className={s.ctaSecondary}>
                  See an Example Process
                </a>
              </div>
              <p className="mt-6 text-xs text-white/60">
                Last updated <time dateTime={LAST_UPDATED}>January 1, 2027</time>
              </p>
            </div>

            <HeroFormCard
              formId="business_process_automation_hero"
              title="Which process slows you down?"
              messageLabel="What happens today, and where does it get stuck?"
              messagePlaceholder="The steps, the applications involved, and roughly how many items a month..."
              submitLabel="Send process details"
            />
          </div>
        </div>
      </section>

      {/* Body */}
      <div className={`${wrap} xl:grid xl:grid-cols-[minmax(0,1fr)_15rem] xl:gap-12`}>
        <aside className="hidden pt-20 xl:order-2 xl:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 [scrollbar-width:thin]">
            <OnThisPage items={TOC} cta={{ label: "Discuss your process", href: "#estimate" }} />
          </div>
        </aside>
        <div className="min-w-0 xl:order-1">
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

          <Section id="services">
            <Header
              id="services-heading"
              copy={{
                kicker: "What we do",
                title: "Our business process automation services",
                lead: "Take one of these on its own, or combine them for a whole process. The assessment shows which ones you need.",
              }}
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {SERVICES.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className={`${s.cardBase} flex flex-col p-7`}>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-sky-500/20 to-cyan-400/5 text-cyan-300">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-xl font-medium tracking-tight">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/65">{item.body}</p>
                    <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">What you receive</p>
                    <Bullets items={item.deliverables} label={`${item.title} deliverables`} className="mt-3 text-sm text-white/65" />
                  </article>
                );
              })}
            </div>
          </Section>

          <Section id="meaning">
            <Header
              id="meaning-heading"
              copy={{
                kicker: "Definition",
                title: "What is business process automation?",
                lead: "Business process automation (BPA) means using software to carry out a repeatable process from start to finish, across the teams and systems it touches. People step in where a decision needs them.",
              }}
            />
            <p className={`mt-8 ${body}`}>
              The terms around it are often mixed up, and vendors add to the confusion. The simplest way to tell
              them apart is by size. Most describe one technique. BPA describes the whole job.
            </p>
            <DataTable
              caption="Business process automation and related terms, with examples"
              head={["Term", "What it means", "Example"]}
              rows={TERMS.map((r) => ({ key: r.term, cells: [r.term, r.means, r.example] }))}
            />
          </Section>

          <Section id="assessment">
            <Header
              id="assessment-heading"
              copy={{
                kicker: "Assessment",
                title: "Automation opportunity assessment: what is worth automating?",
                lead: "We look at real items, not only the official procedure, and talk to the people who do the work. Seven questions decide what comes first.",
              }}
            />
            <DataTable
              caption="What an automation opportunity assessment examines"
              head={["We look at", "Question", "Why it matters"]}
              rows={ASSESS.map((r) => ({ key: r.look, cells: [r.look, r.question, r.matters] }))}
            />
            <h3 className={h3Class}>How ranking works: an example with invented numbers</h3>
            <p className={`mt-3 ${body}`}>
              Here are five steps at an imaginary distributor. The task with the most hours is not the one to start
              with.
            </p>
            <DataTable
              caption="Example ranking of automation opportunities, with invented numbers"
              head={["Step", "Monthly volume", "Hours a month", "Exceptions", "Recommendation"]}
              rows={RANKING.map((r) => ({ key: r.step, cells: [r.step, r.volume, r.hours, r.exceptions, r.decision] }))}
            />
            <p className={`mt-8 ${body}`}>
              Credit approval is the interesting one. It takes only 25 hours of work, yet each item waits about three
              days. Counting hours alone would have missed that.
            </p>
            <InlineCta
              label="Ask About an Assessment"
              text="You receive the process map, the ranked list and the steps to leave alone. Once paid for, they are yours to use, whoever does the building."
            />
          </Section>

          <Section id="redesign">
            <Header
              id="redesign-heading"
              copy={{
                kicker: "Process redesign",
                title: "Simplify the process before you automate it",
                lead: "Software repeats whatever you give it. If a step is pointless, automation makes it pointless and permanent, and every later change costs more.",
              }}
            />
            <DataTable
              caption="Common problems found in process redesign and how to fix them"
              head={["Common problem", "Simplest fix"]}
              rows={REDESIGN.map((r) => ({ key: r.find, cells: [r.find, r.fix] }))}
            />
            <p className={`mt-8 ${body}`}>
              Some of these fixes need no software at all. Make them first, and the project that follows is smaller.
              Our guide to <A href={MAPPING_GUIDE_PATH}>mapping a process before automating it</A> explains the
              method.
            </p>
          </Section>

          <Section id="end-to-end">
            <Header
              id="end-to-end-heading"
              copy={{
                kicker: "End-to-end automation",
                title: "End-to-end process automation: one invoice, eight steps",
                lead: "No single tool handles a whole process well. This example combines several and keeps one step firmly with a person.",
              }}
            />
            <FlowDiagram />
            <p className={`mt-8 ${body}`}>
              Planning for what goes wrong takes much of the design effort. Anyone can demonstrate a clean invoice
              passing through. The value comes from knowing what happens to the other ones.
            </p>
            <h3 className={h3Class}>Other processes that cross teams and systems</h3>
            <DataTable
              caption="End-to-end business processes, where they get stuck and how automation helps"
              head={["Process", "From start to finish", "Where it gets stuck", "What usually helps"]}
              rows={PROCESSES.map((r) => ({ key: r.name, cells: [r.link ? <A key="link" href={r.link}>{r.name}</A> : r.name, r.covers, r.stuck, r.helps] }))}
            />
          </Section>

          <Section id="use-cases">
            <Header
              id="use-cases-heading"
              copy={{
                kicker: "Use cases",
                title: "Business process automation use cases by department",
                lead: "For each department, we list good candidates and the work we would normally leave with your team. These are common examples, not a list of our past projects.",
              }}
            />
            <DataTable
              caption="Business process automation use cases by department"
              head={["Department", "Good candidates", "Keep with people"]}
              rows={DEPARTMENTS.map((r) => ({ key: r.team, cells: [r.team, r.suits, r.people] }))}
            />
            <h3 className={h3Class}>What changes by industry</h3>
            <DataTable
              caption="Business process automation by industry and what to watch for"
              head={["Industry", "Typical processes", "What to watch"]}
              rows={INDUSTRIES.map((r) => ({ key: r.name, cells: [r.link ? <A key="link" href={r.link}>{r.name}</A> : r.name, r.process, r.watch] }))}
            />
            <article className={`${s.cardBase} mt-12 p-6 md:p-7`}>
              <p className="text-xs font-medium text-cyan-200">From our case studies</p>
              <h3 className="mt-2 text-xl font-medium tracking-tight">One operations platform for an online brand</h3>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/65">
                A consumer brand sold through Shopify, Amazon and retail partners using separate apps that did not
                share data. The platform that replaced them routes orders to fulfillment centers, handles returns
                online, sends stock alerts and matches bank records with sales.
              </p>
              <p className="mt-4 text-sm">
                <A href="/case-studies/ecommerce-ops-platform/">Read the operations platform case study</A>
              </p>
            </article>
          </Section>

          <Section id="technology">
            <Header
              id="technology-heading"
              copy={{
                kicker: "Right tool",
                title: "Which automation technology fits each step?",
                lead: "These seven are not interchangeable. We choose step by step, and the simplest reliable option wins.",
              }}
            />
            <DataTable
              caption="Automation technologies compared: what each does, when to choose it and when not to"
              head={["Technology", "What it does", "Choose it when", "Look elsewhere when"]}
              rows={TOOLS.map((r) => ({ key: r.tool, cells: [r.link ? <A key="link" href={r.link}>{r.tool}</A> : r.tool, r.does, r.choose, r.avoid] }))}
            />
            <p className={`mt-8 ${body}`}>
              Microsoft draws the same line between APIs and robots. It describes RPA as the answer for
              applications that{" "}
              <Ext href="https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types">lack a ready-made connector and have no API</Ext>{" "}
              to build one on.
            </p>
          </Section>

          <Section id="integration">
            <Header
              id="integration-heading"
              copy={{
                kicker: "Integration",
                title: "Business system integration",
                lead: "Much of the manual work in an office is a person carrying data from one application to another. Connecting them removes it at the source.",
              }}
            />
            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              {INTEGRATION_POINTS.map((x) => (
                <div key={x.title} className={`${s.cardBase} p-6`}>
                  <h3 className="font-medium text-white/90">{x.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{x.text}</p>
                </div>
              ))}
            </div>
            <p className={`mt-8 ${body}`}>
              We connect{" "}
              {SYSTEMS.map((x, i) => (
                <span key={x.href}>
                  {i > 0 && (i === SYSTEMS.length - 1 ? " and " : ", ")}
                  <A href={x.href}>{x.label}</A>
                </span>
              ))}{" "}
              applications, along with accounting, inventory, purchasing, online stores and customer portals. The
              first thing to settle is which system owns each fact. If a customer’s address can be edited in three
              places, syncing them only spreads the newest mistake.
            </p>
            <p className={`mt-4 ${body}`}>
              Each connection also needs its own login, a check that data arrived complete, and a plan for when the
              other side is down. Our <A href={API_PATH}>API development and integration</A> page covers that work.
              When records in different systems disagree badly, <A href={DATA_ENGINEERING_PATH}>data engineering</A>{" "}
              may need to come first.
            </p>
            <h3 className={h3Class}>Older applications</h3>
            <p className={`mt-3 ${body}`}>
              An old system rarely has to go before you can automate around it. We look for an API, then a file or
              database connection, and use a robot last. If the system is the cause of most exceptions, we will say
              so, because more automation on top would only delay the decision.
            </p>
          </Section>

          <Section id="documents">
            <Header
              id="documents-heading"
              copy={{
                kicker: "Documents and data",
                title: "Document and data automation",
                lead: "Invoices, purchase orders, forms, contracts and email attachments have to become data before a process can use them.",
              }}
            />
            <Bullets
              className="mt-10 max-w-3xl text-white/65"
              items={[
                <span key="avoid">
                  <strong className="font-medium text-white/85">Avoid the document if you can.</strong> A web form or
                  a data feed from a large supplier is more reliable than reading a PDF.
                </span>,
                <span key="rules">
                  <strong className="font-medium text-white/85">Use templates for fixed layouts.</strong> If every form
                  looks the same, simple extraction rules work well and cost little.
                </span>,
                <span key="ai">
                  <strong className="font-medium text-white/85">Use AI when layouts vary.</strong> It can read invoices
                  from hundreds of suppliers, or sort emails by what the sender wants.
                </span>,
                <span key="check">
                  <strong className="font-medium text-white/85">Check the result either way.</strong> Do the lines add
                  up? Does the PO exist? Is the supplier known? Ordinary rules catch many reading errors.
                </span>,
              ]}
            />
            <p className={`mt-8 ${body}`}>
              Extraction tools usually return a confidence score with each field. Microsoft’s documentation suggests
              using it to{" "}
              <Ext href="https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/concept/accuracy-confidence">accept a value or send it for human review</Ext>.
              We set that level on your own documents, and more strictly for a bank account number than for a
              description. See <A href={DOCUMENTS_PATH}>AI document processing</A> for the detail, and{" "}
              <A href={GENERATIVE_AI_PATH}>generative AI development</A> for summaries, search and drafting.
            </p>
          </Section>

          <Section id="exceptions">
            <Header
              id="exceptions-heading"
              copy={{
                kicker: "Exceptions and people",
                title: "Exception handling and human oversight",
                lead: "An automated process is only as good as its worst day. We plan these seven situations before building the normal path.",
              }}
            />
            <DataTable
              caption="Types of exceptions in automated processes and how each is handled"
              head={["Situation", "Example", "What should happen"]}
              rows={EXCEPTIONS.map((r) => ({ key: r.kind, cells: [r.kind, r.example, r.response] }))}
            />
            <h3 className={h3Class}>Trying again without doing it twice</h3>
            <p className={`mt-3 ${body}`}>
              Suppose your system sends a payment, and the connection drops before the reply. Did it go through?
              Sending it again blindly could pay twice. Never sending it again could mean it was not paid at all. The usual
              answer is to give each request a unique key, so that the receiver recognizes a repeat.{" "}
              <Ext href="https://docs.stripe.com/api/idempotent_requests">Stripe’s payment API</Ext> works this way.
              Incoming messages need the same care, since a webhook{" "}
              <Ext href="https://docs.stripe.com/webhooks">can arrive more than once</Ext>. Where an older system
              cannot recognize repeats, we look up the record first.
            </p>
            <h3 className={h3Class}>Where people stay in charge</h3>
            <p className={`mt-3 ${body}`}>
              When retries run out, the item should stop and wait for someone, not disappear. Workflow engines
              support this. Camunda, for example, raises an{" "}
              <Ext href="https://docs.camunda.io/docs/components/concepts/incidents/">incident that needs a person’s action</Ext>.
              That person needs enough on one screen to decide: what happened, what was tried and what the choices
              are. They must also be able to overrule the system, with the reason recorded. Decisions that move
              money, affect someone’s rights or cannot be undone should keep a human approval.
            </p>
          </Section>

          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Security and governance",
                title: "Security, access and change control",
                lead: "An automation can read and change records in several systems at once, faster than any employee. It deserves at least the same controls.",
              }}
            />
            <DataTable
              caption="Business process automation security risks and controls"
              head={["Risk", "Control"]}
              rows={SECURITY.map((r) => ({ key: r.risk, cells: [r.risk, r.control] }))}
            />
            <p className={`mt-8 ${body}`}>
              Each automation should also have a named business owner. Without one, rules go out of date and nobody
              feels able to switch it off. If your industry has legal or audit requirements, tell us at the start
              and have your compliance team confirm what applies.
            </p>
          </Section>

          <Section id="results">
            <Header
              id="results-heading"
              copy={{
                kicker: "Measurement",
                title: "How to measure business process automation ROI",
                lead: "Measure the process before you change it. Once the old way has gone, nobody can agree how slow it was.",
              }}
            />
            <DataTable
              caption="Metrics for measuring business process automation results"
              head={["Metric", "What it tells you", "Be careful"]}
              rows={METRICS.map((r) => ({ key: r.metric, cells: [r.metric, r.tells, r.careful] }))}
            />
            <h3 className={h3Class}>A worked example with invented numbers</h3>
            <p className={`mt-3 ${body}`}>
              A team handles 600 invoices a month at 12 minutes each, which is 120 hours. After automation, 450 need
              no attention. The other 150 take 8 minutes each, or 20 hours, and someone spends 6 hours a month
              watching the system. That frees 94 hours. At $35 an hour it is worth $3,290. If licenses, hosting and
              support come to $900, the net gain is $2,390 a month. Divide the project price by that figure to get
              the payback period in months.
            </p>
            <p className={`mt-4 ${body}`}>
              Two warnings. Freed hours are only worth money if they are used for something else. And some of the
              best results never appear in this sum, such as fewer late payments or faster answers to customers, so
              list them separately and do not guess a value.
            </p>
            <InlineCta
              label="Work Out Your Numbers"
              text="Send us the monthly volume, the minutes per item and the share that goes wrong. Rough figures are enough for a first look."
            />
          </Section>

          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we work",
                title: "Our business process automation implementation process",
                lead: (
                  <>
                    Nine stages, and you can stop after the redesign if that turns out to be enough. Our{" "}
                    <A href="/process">general process</A> covers milestones and approvals.
                  </>
                ),
              }}
            />
            <ol className="mt-12 space-y-4">
              {PHASES.map((p, i) => (
                <li key={p.title} className={`${s.cardBase} grid gap-3 p-6 md:grid-cols-[14rem_1fr] md:gap-8`}>
                  <div>
                    <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-1 text-lg font-medium tracking-tight">{p.title}</h3>
                  </div>
                  <div>
                    <p className="leading-relaxed text-white/65">{p.text}</p>
                    <p className="mt-3 text-sm text-white/80">
                      <span className="text-white/60">You receive: </span>
                      {p.output}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className={`mt-8 ${body}`}>
              Larger releases can also have a separate round of <A href={QA_PATH}>QA and software testing</A>, which
              makes most sense where money or customer records are involved.
            </p>
          </Section>

          <Section id="platforms">
            <Header
              id="platforms-heading"
              copy={{
                kicker: "Platform or custom",
                title: "Business process automation software: buy, connect or build?",
                lead: "Start with what you already pay for. A new platform or a custom application has to earn its place.",
              }}
            />
            <DataTable
              caption="Types of business process automation software, examples, fit and what to check"
              head={["Type", "Examples", "Suits", "Check first"]}
              rows={PLATFORMS.map((r) => ({ key: r.kind, cells: [r.kind, r.examples, r.suits, r.check] }))}
            />
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Named products are examples, not partnerships or certifications. Ask about our experience with a
              particular platform before you commit to it.
            </p>
            <p className={`mt-8 ${body}`}>
              Compare the cost over several years, not only the first. A platform starts quickly but usually
              charges by user, robot or run. Custom work costs more at the start and needs upkeep, but you own it. Many
              companies end up with a mix: a platform for everyday flows and{" "}
              <A href={CUSTOM_SOFTWARE_PATH}>custom software</A> for the process that sets them apart. Our{" "}
              <A href="/frameworks/build-vs-buy/">build or buy guide</A> helps with the sums.
            </p>
          </Section>

          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budget",
                title: "Business process automation cost and timeline",
                lead: "The normal path is rarely the expensive part. Exceptions, older systems and unclear rules are what stretch a budget.",
              }}
            />
            <DataTable
              caption="Factors that lower or raise business process automation cost and time"
              head={["Factor", "Quicker and cheaper when", "Slower and costlier when"]}
              rows={COSTS.map((r) => ({ key: r.factor, cells: [r.factor, r.less, r.more] }))}
            />
            <div className={`${s.cardBase} mt-8 p-7`}>
              <h3 className="text-lg font-medium tracking-tight">What you pay after launch</h3>
              <Bullets items={RUN_COSTS} className="mt-4 text-sm text-white/65" />
            </div>
            <p className={`mt-8 ${body}`}>
              We do not publish fixed prices or promise a payback period before seeing the process. The assessment
              can be ordered alone, so that the larger quote rests on measured facts.
            </p>
          </Section>

          <Section id="choosing">
            <Header
              id="choosing-heading"
              copy={{
                kicker: "Why ClickMasters",
                title: "How to choose a business process automation company",
                lead: "Put these six questions to every provider, including us. We have added our own answers.",
              }}
            />
            <DataTable
              caption="Questions to ask a business process automation company, and ClickMasters’ answers"
              head={["Ask", "Why it matters", "Our answer"]}
              rows={CHOOSING.map((r) => ({ key: r.ask, cells: [r.ask, r.why, r.ours] }))}
            />
          </Section>

          <Section id="estimate">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300/80">
                  <span className="font-mono tracking-normal text-white/60">{String(TOC.findIndex((t) => t.id === "estimate") + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-cyan-300/40" />
                  Next step
                </p>
                <h2 id="estimate-heading" className={h2Class}>
                  Start with one process
                </h2>
                <p className={s.lead}>Ask us to price the assessment, a first automation or the whole process.</p>
                <ul className="mt-8 space-y-3">
                  {SCOPES.map((x) => (
                    <li key={x.name} className="rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4">
                      <h3 className="text-sm font-medium text-white/90">{x.name}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/65">{x.text}</p>
                    </li>
                  ))}
                </ul>
                <h3 className="mt-10 text-lg font-medium tracking-tight">Helpful to include</h3>
                <Bullets items={TO_SEND} className="mt-4 text-sm text-white/65" />
              </div>
              <div className={`${s.cardBase} self-start p-6 md:p-8`}>
                <h3 className="text-xl font-medium tracking-tight">Tell us about the process</h3>
                <p className="mb-6 mt-2 text-sm leading-relaxed text-white/65">
                  We aim to reply within {REPLY_TIME_HOURS} hours with questions. Once the scope is clear, you
                  receive a free written quote with what is included, the milestones and an expected timeline.
                </p>
                <ContactForm
                  compact
                  formId="business_process_automation_project"
                  messageLabel="What happens today, and where does it get stuck?"
                  messagePlaceholder="The steps, the applications involved, and roughly how many items a month..."
                  submitLabel="Send process details"
                />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  Please do not send passwords, invoices or customer records through this form. We use your details
                  to respond to your inquiry; see our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Business process automation FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related services" items={RELATED_SERVICES} />
              <LinkList title="Guides for planning your project" items={RELATED_GUIDES} />
            </div>
            <Link href="/business-solutions" className={`${s.cardBase} group mt-6 flex items-center justify-between gap-4 p-6`}>
              <span>
                <span className="block text-xs uppercase tracking-[0.3em] text-white/60">Part of our practice</span>
                <span className="mt-2 block text-xl font-medium tracking-tight group-hover:text-cyan-100">
                  Business Solutions overview
                </span>
                <span className="mt-1 block text-sm text-white/60">Compare business software by the problem it solves.</span>
              </span>
              <LayoutGrid aria-hidden="true" className="h-6 w-6 shrink-0 text-cyan-300" />
            </Link>
          </Section>
        </div>
      </div>

      {/* Final CTA */}
      <section aria-labelledby="final-cta-heading" className={`${wrap} pb-28 pt-8`}>
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-[#08090b] px-8 py-16 text-center md:px-16 md:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(14,165,233,0.22),transparent_70%)]" />
          <div className="relative">
            <Workflow aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              Which process would you fix first?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Describe it as it works today, workarounds included. We will tell you what we would remove, what we
              would automate and what we would leave alone.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#estimate" className={s.ctaPrimary}>
                {CTA_LABEL}
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </a>
              <Link href="/contact" className={s.ctaSecondary}>
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

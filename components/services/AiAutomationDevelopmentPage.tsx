// AI Automation Development service page (/ai-data-cloud-development/ai-automation-development).
// Replaces the business process automation page, which 301s here (next.config.ts).
// See docs/SEO-AI-AUTOMATION-DEVELOPMENT-2027-01.md.
//
// Keyword ownership:
// - this page:  "AI automation development services" (+ AI automation company, AI workflow automation,
//               intelligent process automation). Angle: AI interprets one step, rules check it,
//               integrations act on it, people decide what matters.
// - /solutions/workflow-automation: approvals, handoffs, SLAs with no AI step.
// - /solutions/rpa-development: software robots. /web-development/api-development: APIs.
// - /solutions/document-processing: document extraction as a stand-alone solution.
// - AI agent page: systems that choose their own steps. Generative AI page: LLM applications, RAG.
// - Machine learning page: predictive models. /technologies/nlp: language models and techniques.
//
// Claims policy: no prices, durations, client counts, results, certifications or partnerships.
// Commitments (IP, NDAs, access) come from content/about.ts; case-study facts are features from
// content/case-studies.ts, never result figures. Worked examples use invented numbers and say so.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Inbox,
  LayoutGrid,
  Plug,
  Workflow,
} from "lucide-react";
import { canonicalUrl } from "@/lib/site";
import { REPLY_TIME_HOURS } from "@/lib/company";
import { PILLARS } from "@/lib/pillars";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ContactForm } from "@/app/contact/contact-form";
import { OnThisPage, type TocItem } from "./OnThisPage";
import { DataTable, Ext, Header as SectionHeader, InlineCta, LinkedList, Section, h2Class, wrap } from "./ServicePageParts";
import { A, Bullets, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const AI_AUTOMATION_DEVELOPMENT_PATH = "/ai-data-cloud-development/ai-automation-development";
const PILLAR_PATH = PILLARS["ai-data-cloud-development"].path;

/**
 * Current address of a sibling service, read from the pillar so it follows that page when it
 * moves. Fails the build, rather than linking to the wrong page, if the label changes.
 */
function siblingPath(label: string): string {
  const service = PILLARS["ai-data-cloud-development"].services.find((x) => x.label === label);
  if (!service) throw new Error(`No AI, Data & Cloud service labelled "${label}" in lib/pillars.ts`);
  return service.href;
}

const AGENTS_PATH = siblingPath("AI Agent Development");
const GENERATIVE_AI_PATH = siblingPath("Generative AI Development");
const ML_PATH = siblingPath("Machine Learning Development");
const DATA_ENGINEERING_PATH = siblingPath("Data Engineering");
const CLOUD_PATH = siblingPath("Cloud Application Development");
const AI_APPS_PATH = "/services/ai-application-development/";
const NLP_PATH = "/technologies/nlp/";
const CHATBOT_PATH = "/services/chatbot-development/";
const WORKFLOW_PATH = "/solutions/workflow-automation/";
const RPA_PATH = "/solutions/rpa-development/";
const DOCUMENTS_PATH = "/solutions/document-processing/";
const API_PATH = "/web-development/api-development";
const CUSTOM_SOFTWARE_PATH = "/software-development/custom-software-development";
const ENTERPRISE_PATH = "/software-development/enterprise-software-development";
const SUPPORT_PATH = "/software-development/software-maintenance-support";
const QA_PATH = "/services/qa-software-testing/";

const TITLE = "AI Automation Development Services | ClickMasters";
const DESCRIPTION =
  "AI automation development for US businesses: AI reads documents, emails and requests, rules check the result, people approve and your systems update.";
const H1 = "AI Automation Development Services for Business Workflows";
const CTA_LABEL = "Discuss Your Workflow";
const LAST_UPDATED = "2027-01-02";

const TOC: TocItem[] = [
  { id: "meaning", label: "What AI automation is" },
  { id: "services", label: "Our services" },
  { id: "workflow", label: "AI workflow example" },
  { id: "documents", label: "Document processing" },
  { id: "email", label: "Email and requests" },
  { id: "data", label: "Data extraction" },
  { id: "approvals", label: "Approvals and decisions" },
  { id: "integration", label: "System integration" },
  { id: "use-cases", label: "Use cases" },
  { id: "comparison", label: "AI vs other automation" },
  { id: "architecture", label: "Architecture" },
  { id: "oversight", label: "People and exceptions" },
  { id: "security", label: "Security and governance" },
  { id: "process", label: "How we work" },
  { id: "technology", label: "Technology" },
  { id: "platforms", label: "Platform or custom" },
  { id: "cost", label: "Cost and timeline" },
  { id: "why-us", label: "Why ClickMasters" },
  { id: "estimate", label: "Start a project" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "AI, Data & Cloud Development", path: PILLAR_PATH },
  { name: "AI Automation Development", path: AI_AUTOMATION_DEVELOPMENT_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader toc={TOC} {...props} />;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const HERO_POINTS = [
  "AI handles the reading and sorting that fixed rules cannot",
  "Your own rules check what can be verified before a system is updated",
  "Your team decides anything uncertain, costly or hard to undo",
];

const NEIGHBORS: { term: string; link?: string; difference: string }[] = [
  { term: "Traditional automation", difference: "Follows fixed rules on tidy data. It stops when an input does not fit the expected format." },
  { term: "Workflow automation", link: WORKFLOW_PATH, difference: "Moves tasks between people, with owners and deadlines. It tracks the work but does not read what is inside it." },
  { term: "RPA", link: RPA_PATH, difference: "Operates screens in place of a person. It is a way to reach a system, not a way to understand a request." },
  { term: "AI agents", link: AGENTS_PATH, difference: "Choose their own next step and tools. In AI automation, the steps are set in advance and AI fills in some of them." },
  { term: "Generative AI applications", link: GENERATIVE_AI_PATH, difference: "Give a person text, answers or a copilot to work with. AI automation finishes a task, often with nobody watching the screen." },
];

const SERVICES: { icon: typeof Plug; title: string; problem: string; body: ReactNode; deliverables: string[] }[] = [
  {
    icon: Workflow,
    title: "AI workflow automation",
    problem: "Work waits until somebody reads it and decides where it goes.",
    body: "We add an AI step to a defined workflow, so that items are read, sorted and sent on as they arrive.",
    deliverables: ["Workflow with named owners and deadlines", "Written rules that your team can review", "Status view for every item"],
  },
  {
    icon: FileText,
    title: "Intelligent document processing and data extraction",
    problem: "Staff retype invoices, orders and forms into your systems.",
    body: (
      <>
        Documents become checked records in the right system. If documents are the whole project, see{" "}
        <A href={DOCUMENTS_PATH}>AI document processing</A>.
      </>
    ),
    deliverables: ["Extraction tested on your own documents", "Accuracy figure for each field", "Review screen for uncertain fields"],
  },
  {
    icon: Inbox,
    title: "Email classification and request routing",
    problem: "A shared inbox depends on the one person who knows where things go.",
    body: "Each message is identified, given a priority and sent to the right team with the key details already filled in.",
    deliverables: ["Categories agreed with each team", "Tickets or cases created automatically", "Queue for messages that fit nowhere"],
  },
  {
    icon: ClipboardCheck,
    title: "AI-assisted approvals and back-office work",
    problem: "Approvers spend more time gathering facts than deciding.",
    body: "AI summarizes the request, checks it for gaps and compares it with your policy. A named person still approves.",
    deliverables: ["One-page decision summary", "List of missing items and policy conflicts", "Record of who decided and why"],
  },
  {
    icon: Plug,
    title: "AI system integration",
    problem: "An AI tool gives a good answer, and someone still copies it across.",
    body: (
      <>
        We connect the AI step to your ERP, CRM and other applications through{" "}
        <A href={API_PATH}>APIs and integrations</A>, so the result arrives where it is needed.
      </>
    ),
    deliverables: ["Documented field mapping", "Protection against duplicate records", "Alerts when a connection fails"],
  },
  {
    icon: Activity,
    title: "Human review, monitoring and maintenance",
    problem: "An automation that worked at launch gets worse, and nobody notices.",
    body: (
      <>
        We build the review queue, watch quality over time and test each change. Care after launch can be part of{" "}
        <A href={SUPPORT_PATH}>maintenance and support</A>.
      </>
    ),
    deliverables: ["Review queue for your team", "Quality, cost and delay dashboard", "Test set to rerun before every change"],
  },
];

type Worker = "AI" | "Rules" | "Integration" | "Workflow" | "Person";

const FLOW: { step: string; by: Worker; does: string; fails: string }[] = [
  { step: "Trigger", by: "Integration", does: "A customer emails a purchase order. The mailbox notifies the workflow, which stores the original and gives it a reference.", fails: "An unreadable or password-protected file goes to a person." },
  { step: "Collect", by: "Integration", does: "The customer’s account, price list and open orders are fetched from the ERP.", fails: "If the sender is unknown, sales confirms who it is before anything continues." },
  { step: "Interpret", by: "AI", does: "AI confirms that this is a new order, not a change or a question. It then reads the PO number, items, quantities and delivery date.", fails: "Uncertain fields are marked. They are not filled in with a guess." },
  { step: "Check", by: "Rules", does: "Does each item exist? Do prices match the price list? Has this PO number been used before?", fails: "Every failed check is listed in plain words beside the order." },
  { step: "Route", by: "Workflow", does: "Clean orders continue. The rest go to the account’s sales coordinator.", fails: "With no response by the deadline, the order passes to a deputy." },
  { step: "Approve", by: "Person", does: "The coordinator sees the email, the order and the failed checks together, then corrects, approves or rejects it.", fails: "A rejection needs a reason, which is saved for later testing." },
  { step: "Update", by: "Integration", does: "The sales order is created in the ERP, and the customer receives a confirmation.", fails: "If the ERP is down, the step waits and tries again without creating a second order." },
  { step: "Record", by: "Workflow", does: "The input, AI result, checks, approver and final order are kept together.", fails: "An order with an incomplete record is flagged and not closed." },
];

const DOCUMENTS: { kind: string; takes: string; check: string }[] = [
  { kind: "Invoices", takes: "Supplier, invoice number, PO number, lines, tax and total", check: "Lines add up to the total; the PO exists; not already entered" },
  { kind: "Purchase orders", takes: "Customer, items, quantities, prices, delivery date", check: "Items and prices match your catalog" },
  { kind: "Contracts", takes: "Parties, dates, renewal and notice terms, named clauses", check: "Legal reviews the clauses; the software only finds them" },
  { kind: "Forms and applications", takes: "Applicant details, answers, signatures, attachments", check: "Required fields are present, and dates are possible" },
  { kind: "Email attachments", takes: "Document type first, then the fields for that type", check: "One file may contain several documents and need splitting" },
];

const REQUEST_STEPS: { step: string; example: string; limit: string }[] = [
  { step: "Classify", example: "A delivery problem, not a billing question", limit: "“Something else” must be a valid answer, or the model will force a fit" },
  { step: "Find the intent", example: "The customer wants a replacement, not a refund", limit: "One message may contain two requests" },
  { step: "Set the priority", example: "The goods are needed for an event on Friday", limit: "Contract terms set the priority first; tone of voice alone should not" },
  { step: "Extract details", example: "Order number, product, delivery address", limit: "The order number is looked up before it is trusted" },
  { step: "Create and route", example: "A ticket in the delivery team’s queue, with a CRM note", limit: "Follow-up emails join the existing ticket" },
  { step: "Draft a reply", example: "An apology with the replacement options", limit: "A person sends it until testing shows that a category is safe" },
  { step: "Escalate", example: "An injury, a legal threat or a request for a manager", limit: "These go straight to a person, whatever the model’s confidence" },
];

const INPUTS: { input: string; difficulty: string; approach: string }[] = [
  { input: "Digital PDFs", difficulty: "The text is already there, but tables lose their structure", approach: "Read the text directly, then identify fields and rows" },
  { input: "Scans and photos", difficulty: "Skewed pages, stamps, handwriting", approach: "OCR first, with a check on image quality before extraction" },
  { input: "Email text", difficulty: "Old replies and signatures mixed with the new request", approach: "Separate the newest message, and read attachments separately" },
  { input: "Web forms", difficulty: "Most fields are structured, and one free-text box is not", approach: "Use the fields as they are. Apply AI only to the free text" },
  { input: "Spreadsheets", difficulty: "Every sender uses different column names", approach: "AI suggests the column mapping once; rules apply it after approval" },
  { input: "Product or damage photos", difficulty: "Lighting and angle change what is visible", approach: "Suggest a category, and have a person confirm it" },
];

const DECISION: { ai: string; person: string }[] = [
  { ai: "Summarizes a 12-page request on one page, with links to the source pages", person: "Reads the summary and opens the source when something matters" },
  { ai: "Lists the policy sections that seem to apply", person: "Judges whether the policy fits this case" },
  { ai: "Points out a missing quote, signature or date", person: "Asks for it, or accepts the gap with a reason" },
  { ai: "Flags a risk, such as a new supplier with changed bank details", person: "Investigates before any money moves" },
  { ai: "Recommends approval or refusal, and says why", person: "Makes the decision, and can overrule the recommendation" },
];

const INTEGRATION_TOPICS: { title: string; text: string }[] = [
  { title: "APIs", text: "The workflow reads and writes records directly. This is our first choice when the system offers one." },
  { title: "Webhooks and events", text: "Your system announces a new email, order or ticket, and the workflow starts at once. Repeated messages are recognized and ignored." },
  { title: "Authentication", text: "Each automation has its own account with limited rights. It never borrows an employee’s login." },
  { title: "Data mapping", text: "“Qty”, “Units” and “Menge” must all reach the same ERP field. We write this mapping down and test it." },
  { title: "Error handling", text: "Brief failures are tried again. Others stop that one item and alert someone, while the rest continue." },
];

const SYSTEMS: { kind: string; links?: LinkItem[]; text: string }[] = [
  { kind: "ERP and inventory", links: [{ label: "ERP", href: "/solutions/erp-development/" }, { label: "inventory", href: "/solutions/inventory-management-system/" }], text: "Create draft orders, look up items and stock, match purchase orders" },
  { kind: "CRM", links: [{ label: "CRM", href: "/solutions/crm-development/" }], text: "Find the customer, add a summary, update agreed fields" },
  { kind: "Accounting", links: [{ label: "accounting software", href: "/solutions/accounting-software/" }], text: "Prepare bills and suggested codes; people release payments" },
  { kind: "HR", links: [{ label: "HR systems", href: "/solutions/hrms-development/" }], text: "Open onboarding tasks and propose record changes" },
  { kind: "Procurement and vendor portals", links: [{ label: "vendor portals", href: "/solutions/vendor-portal/" }], text: "Check supplier documents and expiry dates" },
  { kind: "Document management", links: [{ label: "document management", href: "/solutions/document-management-system/" }], text: "File the original with the right labels and access" },
  { kind: "Ticketing and customer portals", links: [{ label: "customer portals", href: "/solutions/customer-portal/" }], text: "Open, label and route cases; show the customer progress" },
  { kind: "Your own web and mobile apps", text: "Add an AI step behind a screen that people already use" },
];

const USE_CASES: { team: string; cases: { name: string; how: string }[]; people: string }[] = [
  {
    team: "Finance",
    cases: [
      { name: "Invoice processing", how: "Read the invoice, match it with the order and receipt, and send only the differences to a buyer" },
      { name: "Expense classification", how: "Suggest a category from the receipt, and flag items outside the policy" },
      { name: "Document validation", how: "Check that tax forms and statements are complete before month-end" },
      { name: "Reconciliation support", how: "Suggest matches for payments with unclear references" },
      { name: "Payment exceptions", how: "Explain why a payment was held, and pass it to the right person" },
    ],
    people: "Releasing payments, write-offs and changes to bank details",
  },
  {
    team: "Human resources",
    cases: [
      { name: "Employee documents", how: "Read IDs, certificates and forms into the employee file" },
      { name: "Application screening support", how: "Collect stated qualifications into one layout, without scoring or rejecting anyone" },
      { name: "Onboarding", how: "Turn a signed offer into tasks for IT, payroll and the manager" },
      { name: "HR requests", how: "Sort questions on leave, benefits and payroll, and hold sensitive ones for HR" },
      { name: "Record updates", how: "Prepare an address or name change for HR to confirm" },
    ],
    people: "Hiring, discipline, pay and anything personal",
  },
  {
    team: "Procurement",
    cases: [
      { name: "Purchase requests", how: "Turn “we need 20 chairs by May” into a category, budget code and approver" },
      { name: "Vendor documents", how: "Read insurance and registration papers, and track when they expire" },
      { name: "Purchase order checks", how: "Compare the supplier’s confirmation with what you ordered" },
      { name: "Approval preparation", how: "Lay competing quotes side by side on the same terms" },
    ],
    people: "Choosing suppliers and agreeing terms",
  },
  {
    team: "Customer operations",
    cases: [
      { name: "Request classification", how: "Label each request by product, problem and urgency" },
      { name: "Ticket routing", how: "Send it to a team that has the skill and is on shift" },
      { name: "Data extraction", how: "Find order and serial numbers inside long messages" },
      { name: "Case summaries", how: "Shorten a 30-message thread for the next person" },
      { name: "CRM updates", how: "Save the outcome and the next step after each case" },
    ],
    people: "Complaints, goodwill payments and safety issues",
  },
  {
    team: "Sales",
    cases: [
      { name: "Lead enrichment", how: "Add company details from sources you are allowed to use" },
      { name: "Lead classification", how: "Separate buyers from job seekers, suppliers and spam" },
      { name: "CRM updates", how: "Propose contact and deal changes from call notes" },
      { name: "Proposal support", how: "Gather requirements and approved text for a first draft" },
    ],
    people: "Pricing, promises and the relationship",
  },
  {
    team: "Operations",
    cases: [
      { name: "Exception processing", how: "Group late or failed orders by likely cause" },
      { name: "Order documents", how: "Read delivery notes and bills of lading into the order record" },
      { name: "Inventory requests", how: "Send stock questions and transfers to the right warehouse" },
      { name: "Report preparation", how: "Draft the weekly comment beside figures taken from your database" },
    ],
    people: "Safety, and trade-offs between customers",
  },
];

const APPROACHES: { name: string; link?: string; works: string; fits: string; limits: string; better: string }[] = [
  { name: "Rule-based automation", works: "Applies logic that you wrote", fits: "Structured data and clear policies", limits: "Cannot read free text or handle a case nobody planned", better: "The decision can be written down. Cheapest to run and easiest to audit" },
  { name: "Workflow automation", link: WORKFLOW_PATH, works: "Passes tasks between people and systems", fits: "Approvals, handoffs and deadlines", limits: "Someone still has to read and understand each item", better: "Work is delayed by waiting, not by reading" },
  { name: "RPA", link: RPA_PATH, works: "Clicks and types on screens", fits: "Stable systems that offer no API", limits: "Breaks when a screen changes", better: "There is no other way into the system" },
  { name: "AI-assisted automation", works: "A model interprets an input at a set step; rules and people control what follows", fits: "Documents, messages and requests that vary", limits: "Some answers will be wrong, so each needs a check", better: "Reading and sorting is the slow part" },
  { name: "AI agent", link: AGENTS_PATH, works: "A model chooses steps and tools until the goal is met", fits: "Cases where the path cannot be known in advance", limits: "Harder to predict, test and budget for", better: "A fixed workflow would need too many branches" },
];

const LAYERS: { layer: string; by: string; job: string }[] = [
  { layer: "Input source", by: "Your systems", job: "Mailbox, portal, scanner, form, ERP or another application" },
  { layer: "Trigger and ingestion", by: "Integration", job: "Receives the item once, stores the original and puts it in a queue" },
  { layer: "Input validation", by: "Rules", job: "Checks file type, size, sender and completeness before any AI cost is incurred" },
  { layer: "AI processing", by: "AI", job: "Classifies, extracts, summarizes or drafts, and returns a fixed structure" },
  { layer: "Rules and policy", by: "Rules", job: "Checks the AI result against your records, limits and permissions" },
  { layer: "Workflow orchestration", by: "Workflow", job: "Remembers the state of each item, its owner, its deadline and its retries" },
  { layer: "Human review", by: "People", job: "Handles uncertain and consequential items with the source on screen" },
  { layer: "Integration and update", by: "Integration", job: "Writes the approved result to your systems, once" },
  { layer: "Monitoring and audit log", by: "Across all layers", job: "Records inputs, versions, decisions, cost and failures" },
];

const ARCHITECTURE_CHANGES: { process: string; changes: string }[] = [
  { process: "Thousands of similar documents overnight", changes: "Queues and batch processing. A dedicated document service often fits better than a large language model" },
  { process: "A shared customer inbox", changes: "Fast responses, and a strict limit on what an incoming message can trigger" },
  { process: "High-value approvals", changes: "Every item passes through human review. AI prepares the file and nothing more" },
  { process: "An old system with no API", changes: "RPA or a file exchange replaces the last integration, with a check that the record was saved" },
  { process: "Data that may not leave your environment", changes: "A model hosted in your own cloud account or on your servers, often with fewer model choices" },
];

/** Invented example. Minutes = reviewed x 2 + wrong x 60 (or x 600 in the last column). */
const THRESHOLDS: { level: string; auto: string; wrong: string; review: string; time: string; severe: string }[] = [
  { level: "0.80", auto: "450", wrong: "14", review: "50", time: "940 minutes", severe: "8,500 minutes" },
  { level: "0.90", auto: "400", wrong: "4", review: "100", time: "440 minutes", severe: "2,600 minutes" },
  { level: "0.97", auto: "300", wrong: "1", review: "200", time: "460 minutes", severe: "1,000 minutes" },
];

const EXCEPTIONS: { kind: string; example: string; response: string }[] = [
  { kind: "Uncertain AI output", example: "A smudged PO number", response: "A person confirms that field beside the image. The correction joins the test set" },
  { kind: "A confident wrong answer", example: "A valid-looking total that does not equal the lines", response: "A rule catches it. Confidence alone would not" },
  { kind: "Missing information", example: "No delivery address", response: "Pause that item, and ask the sender for exactly what is missing" },
  { kind: "Conflicting information", example: "The email says 50, the attachment says 500", response: "Show both to a person. The system never picks one silently" },
  { kind: "Failed integration", example: "The ERP does not respond", response: "Try again with longer pauses, up to a limit, then alert the owner" },
  { kind: "Model provider unavailable", example: "An outage or a usage limit", response: "Hold the queue, or switch to a second model that has passed the same tests" },
  { kind: "No response from the reviewer", example: "The approver is on vacation", response: "Pass it to a deputy after the agreed time" },
  { kind: "The automation itself is wrong", example: "A new form layout misleads the model", response: "Switch that step to manual, correct the affected items, then fix and retest" },
];

const SECURITY: { risk: string; control: ReactNode }[] = [
  { risk: "An email or document contains hidden instructions for the AI (prompt injection)", control: <>OWASP’s 2026 guidance says that <Ext href="https://genai.owasp.org/llm2026/llm012026-prompt-injection/">no reliable prevention exists today</Ext>, so we limit what a successful attack could do. The AI step returns data and cannot send, pay or delete</> },
  { risk: "The automation has more access than it needs", control: <>A separate account for each automation, with the fewest rights that work. OWASP names <Ext href="https://genai.owasp.org/llm2026/llm032026-excessive-agency/">excessive permissions</Ext> as one of three root causes of AI systems doing harm, and advises checking permission in code, not leaving it to the model</> },
  { risk: "Passwords and API keys leak", control: <>Keys sit in a secrets vault, are rotated and stay out of logs, in line with <Ext href="https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html">OWASP guidance</Ext>. We keep them out of prompts as well</> },
  { risk: "Sensitive data reaches the model unnecessarily", control: "Send only the pages and fields that the step needs. Mask the rest, and encrypt every connection" },
  { risk: "The provider keeps or uses your data", control: <>Settle this before the build. OpenAI, for example, says API data is <Ext href="https://developers.openai.com/api/docs/guides/your-data">not used for training by default</Ext>, while abuse-monitoring logs are kept for up to 30 days by default, and longer in some legal or safety cases. Terms differ by provider and can change</> },
  { risk: "The AI returns something unusable", control: "The output must match a fixed format, and its values must pass business checks, before any system accepts it" },
  { risk: "Someone approves their own request", control: "Approval rights come from your existing roles, and the workflow enforces them" },
  { risk: "Nobody can explain a past result", control: "The log holds the input, model and prompt version, result, checks and approver, for a retention period that you set. It also shows which values came from AI and which a person entered or changed" },
];

const GOVERNANCE = [
  "A business owner for each automation, who can switch it off",
  "A list of what the AI may do alone, what needs approval and what it may never do",
  "Testing and sign-off before a model, prompt or rule changes",
  "A regular review of errors, overrides and access rights",
];

const PHASES: { title: string; text: ReactNode; output: string }[] = [
  { title: "Business discovery", text: "We agree on one workflow, who owns it and what should improve.", output: "Scope, owner and goal" },
  { title: "Process mapping", text: "We follow real items with the people who handle them, and record volumes, times and exceptions.", output: "Process map and starting figures" },
  { title: "Automation feasibility", text: "We remove steps nobody needs, then see what rules and integrations can do alone.", output: "Simplified process" },
  { title: "AI suitability assessment", text: "For the steps that are left, we ask whether AI can do them, how errors would be caught, and what an error costs. Testing on your own samples later confirms or overturns this.", output: "Provisional AI or no-AI choice for each step" },
  { title: "Data and integration assessment", text: "We collect sample documents, test access to your systems and check what may be sent to a model.", output: "Labelled test set and access report" },
  { title: "Architecture design", text: "We choose the tools, models, limits and review points, and write down why.", output: "Design for your IT and security teams" },
  { title: "Workflow and AI development", text: "We build the normal path and its failure routes together, and you see each part working.", output: "Working steps in a test environment" },
  { title: "Integration", text: "We connect test versions of your systems first, with duplicate protection and logging.", output: "Tested connections" },
  { title: "Evaluation and testing", text: <>We compare results with the correct answers, field by field, and agree the level for human review. Larger releases can add separate <A href={QA_PATH}>QA testing</A>.</>, output: "Accuracy report and agreed thresholds" },
  { title: "Security validation", text: "We check permissions, attempt prompt injection and confirm what the logs contain.", output: "Findings and fixes" },
  { title: "Deployment", text: "The automation first runs beside your team and changes nothing. Next it proposes and people approve. Only proven categories run alone.", output: "Live workflow, training and manual fallback" },
  { title: "Monitoring and optimization", text: "We compare results with the starting figures, study the overrides and improve the weakest step.", output: "Regular report and next steps" },
];

const METRICS: { metric: string; tells: string }[] = [
  { metric: "Correct results per field or category", tells: "Whether the AI step is good enough, and where it is weak" },
  { metric: "Share finished without a person", tells: "How much work is really saved. Read it beside the error rate" },
  { metric: "Override rate", tells: "How often reviewers disagree. A sudden rise usually means that the inputs have changed" },
  { metric: "Errors found later", tells: "What the checks missed. Found by sampling items that passed automatically" },
  { metric: "Time from arrival to completion", tells: "What customers and suppliers notice" },
  { metric: "Cost per completed item", tells: "Model, platform, hosting and review time together" },
];

const STACK: { group: string; options: ReactNode; use: string }[] = [
  { group: "AI model APIs", options: <><LinkedList items={[{ label: "OpenAI", href: "/technologies/openai/" }, { label: "Anthropic Claude", href: "/technologies/anthropic-claude/" }]} />, Google Gemini, models on Azure and AWS</>, use: "Reading varied text, classifying, extracting and drafting" },
  { group: "Document processing", options: "Azure Document Intelligence, Amazon Textract, Google Document AI", use: "OCR, tables and form fields at volume, with a confidence score for most fields" },
  { group: "Workflow engines", options: "Temporal, Camunda, AWS Step Functions", use: "Long-running processes that must survive failures" },
  { group: "Automation platforms", options: <><A href="/platforms/power-platform/">Power Automate</A>, n8n, Make, Zapier</>, use: "Connecting common applications quickly" },
  { group: "AI orchestration", options: <><A href="/technologies/langchain/">LangChain and LangGraph</A>, Microsoft Agent Framework (the successor to Semantic Kernel)</>, use: "Several linked AI steps. One model call rarely needs a framework" },
  { group: "RPA tools", options: "UiPath, Automation Anywhere, Power Automate for desktop", use: "Systems that can only be reached through a screen" },
  { group: "Search and retrieval", options: <LinkedList items={[{ label: "vector databases", href: "/technologies/vector-databases/" }, { label: "RAG", href: "/technologies/rag/" }]} />, use: "Finding the policy or past case that applies" },
  { group: "Integration and backend", options: <><LinkedList items={[{ label: "Python", href: "/technologies/python/" }, { label: "Node.js", href: "/technologies/nodejs/" }, { label: "PostgreSQL", href: "/technologies/postgresql/" }]} />, REST APIs, webhooks, message queues</>, use: "Custom logic, review screens and stored state" },
  { group: "Cloud infrastructure", options: <LinkedList items={[{ label: "AWS", href: "/technologies/aws/" }, { label: "Azure", href: "/technologies/azure/" }, { label: "Google Cloud", href: "/technologies/google-cloud/" }]} />, use: "Hosting, secrets, networking and access control" },
  { group: "Monitoring", options: "OpenTelemetry, Grafana, cloud logging, evaluation test sets", use: "Tracing each item, and measuring quality, delay and cost" },
];

const PLATFORMS: { option: string; suits: string; strong: string; check: string }[] = [
  { option: "AI built into software you own", suits: "The need is common, and one product covers it", strong: "No project, and the vendor maintains it", check: "What data it sees, and whether you can adjust it" },
  { option: "Low-code and no-code tools", suits: "Low volumes, common cloud applications, simple rules", strong: "Quick to build and easy to change", check: "Price at your volume, error handling, and who may edit a live flow" },
  { option: "Document or automation platform", suits: "Large volumes of standard documents", strong: "Review screens and reports are included", check: "Accuracy on your own documents, and price per page" },
  { option: "API-based integration", suits: "The data is already structured", strong: "Stable and cheap to run, with no AI needed", check: "API limits and access fees" },
  { option: "RPA", suits: "An old system with no other way in", strong: "The old system stays as it is", check: "How often its screens change" },
  { option: "Custom AI workflow", suits: "Unusual rules, strict controls or several systems", strong: "Full control over checks, data and model choice", check: "Who will maintain it" },
  { option: "Custom software", suits: "The process has no proper system at all", strong: "Gives the data and the users a home", check: "Whether a product already does it" },
];

const COSTS: { factor: string; less: string; more: string }[] = [
  { factor: "Workflows", less: "One, with one owner", more: "Several that share data and teams" },
  { factor: "Process complexity", less: "Written rules, few exceptions", more: "Rules that differ by office or customer" },
  { factor: "AI requirements", less: "Sorting into a few clear categories", more: "Long documents, several languages, fine distinctions" },
  { factor: "Documents", less: "Clean files and few layouts", more: "Scans, handwriting, hundreds of layouts" },
  { factor: "Integration", less: "Two modern systems with good APIs", more: "Older or heavily customized systems" },
  { factor: "Security", less: "Internal, low-risk data", more: "Personal, health or financial data; private hosting" },
  { factor: "Human review", less: "Your ticketing tool can hold the queue", more: "A dedicated review screen with several approval levels" },
  { factor: "Care after launch", less: "Inputs rarely change", more: "New formats, rules and systems every month" },
];

/**
 * Invented example, continuing THRESHOLDS at 0.90. Minutes: volume x 10 today; 440 per 500 orders
 * for review and repair; 160 fixed. Value = minutes saved / 60 x $40. Payback = 10,000 / net gain.
 */
const PAYBACK: { line: string; full: string; half: string }[] = [
  { line: "Staff time today, at 10 minutes an order", full: "5,000 minutes", half: "2,500 minutes" },
  { line: "Reviewing and repairing afterwards", full: "440 minutes", half: "220 minutes" },
  { line: "Sampling and looking after the automation", full: "160 minutes", half: "160 minutes" },
  { line: "Time saved", full: "4,400 minutes (73 hours)", half: "2,120 minutes (35 hours)" },
  { line: "Value at $40 an hour", full: "$2,933", half: "$1,413" },
  { line: "Running cost", full: "$600", half: "$600" },
  { line: "Net gain", full: "$2,333", half: "$813" },
  { line: "Time to recover each $10,000 of build cost", full: "About 4 months", half: "About 12 months" },
];

const YOUR_PART = [
  "An owner for the workflow who can settle questions about the rules",
  "Past examples with the correct result, including the awkward ones",
  "Time from the people who do the work now, both to explain it and to check early results",
  "Test access to the connected systems, which often needs approval from IT or a vendor",
  "A decision on which mistakes are acceptable and which are not",
];

const RUN_COSTS:ReactNode[] = [
  "Model or document service charges, which grow with volume and page count",
  "Platform licenses and hosting",
  "Time your team spends reviewing items",
  "Monitoring, retesting and updates when a model or connected system changes",
];

const REASONS: { title: string; text: ReactNode }[] = [
  { title: "The process comes first", text: "We look at the whole workflow before we discuss models. Sometimes a better form or a removed step solves the problem." },
  { title: "AI only where it earns its place", text: "If a rule gives the right answer every time, we use the rule. It costs less and is easier to audit." },
  { title: "Your systems stay in charge", text: <>Your ERP and CRM remain the official record. We also build <A href={ENTERPRISE_PATH}>enterprise software</A>, so we can work on both sides of a connection.</> },
  { title: "Limits set in software", text: "Approval rules and permissions are enforced by code. They do not depend on an instruction to the model." },
  { title: "Measured on your own cases", text: "You see results on your documents and messages before launch, including the ones it got wrong." },
  { title: "Built to be maintained", text: <>You receive documentation, tests and a manual fallback. IP is assigned on payment, we sign NDAs, and project access is least-privilege. See our <A href="/about/security">security and contract commitments</A>.</> },
];

const SCOPES: { name: string; text: string }[] = [
  { name: "AI automation assessment", text: "One workflow mapped, with a decision on which steps suit AI, rules or people" },
  { name: "Pilot on one workflow", text: "One input type tested on your past cases, then run beside your team" },
  { name: "Production workflow", text: "Integrations, review screens, security, monitoring and staged launch" },
];

const TO_SEND = [
  "What arrives, and in what form (emails, PDFs, requests)",
  "What someone does with it today",
  "Roughly how many a month, and how many are unusual",
  "The systems involved",
];

const FAQS = [
  {
    question: "What is AI automation?",
    answer:
      "AI automation uses AI inside an automated workflow to handle inputs that vary, such as emails, documents and free-text requests. The AI reads or sorts the item. Ordinary rules, integrations and people take care of the rest.",
  },
  {
    question: "How does AI automation work?",
    answer:
      "An email, document or request starts the workflow. AI turns it into a category or a set of fields, and rules compare those with your records. Items that pass continue; the rest wait for a person. The approved result is then saved in your system, with a record of each step. See the [eight-step order example](#workflow).",
  },
  {
    question: "What do AI automation development services include?",
    answer:
      "Choosing a suitable workflow, deciding which steps need AI, building the workflow, connecting your systems, testing accuracy on your own cases, adding human review, and monitoring it after launch. You can start with the assessment alone.",
  },
  {
    question: "What is the difference between AI automation and workflow automation?",
    answer:
      `Workflow automation moves work along a set path. AI automation also understands what is in the work. If every request arrives through a form with clear fields, [workflow automation](${WORKFLOW_PATH}) is enough. If people must read each item first, AI can help.`,
  },
  {
    question: "What is the difference between AI automation and business process automation?",
    answer:
      "Business process automation is the wider term: any software that runs a process, usually by fixed rules on structured data. AI automation is the part that handles inputs someone would otherwise have to read. Most processes need mainly rules, with AI at one or two steps.",
  },
  {
    question: "What is the difference between AI automation and RPA?",
    answer:
      `RPA does the typing and clicking; AI does the reading. They solve different problems and can work together: AI extracts an order from an email, and [a robot](${RPA_PATH}) enters it into an old system that has no API.`,
  },
  {
    question: "What is the difference between AI automation and AI agents?",
    answer:
      `The difference is who chooses the steps. In AI automation, people design the path in advance. An [AI agent](${AGENTS_PATH}) decides its own path while it works. Start with the fixed path when you can draw it, because it is easier to test and cheaper to run.`,
  },
  {
    question: "Can AI automate invoice processing?",
    answer:
      "Much of it. AI can read invoices in different layouts, and rules can match them with orders and receipts. Mismatches, new suppliers and changed bank details should still go to a person, and someone in finance should release the payment.",
  },
  {
    question: "Which workflow should we automate with AI first?",
    answer:
      "Look for one with steady volume, a lot of reading, past examples with known answers, and mistakes that can be caught and reversed. Avoid starting with your most sensitive or most disputed process, even if it is the most annoying.",
  },
  {
    question: "Can AI automation connect with our ERP or CRM?",
    answer:
      `Yes, if the system allows access through an API, a file exchange, a database connection or its screens. An API is usually the safest. We often create records as drafts first, so that people can check them in the software they know. See [API development](${API_PATH}).`,
  },
  {
    question: "Can AI automation work with legacy systems?",
    answer:
      "Often. We look for an API, then a scheduled file or a database connection, and use RPA last. The AI step does not care how old the system is. What matters is whether the result can be saved reliably and checked afterwards.",
  },
  {
    question: "Can AI automation include human approvals?",
    answer:
      "Yes, at any step you choose. You can ask for approval of every item, only of items above a certain value, or only of those the AI was unsure about. The workflow stops until someone with the right role decides, and passes the item to a deputy if nobody responds in time.",
  },
  {
    question: "How is AI automation secured?",
    answer:
      "Mainly by limiting what it can reach. Each automation has its own account with few rights, and the AI step cannot send, pay or delete anything itself. Incoming messages are treated as untrusted, because they may contain hidden instructions. See [security and governance](#security) for each risk and its control.",
  },
  {
    question: "How accurate is AI automation?",
    answer:
      "That depends on your documents, and a general percentage tells you little. Accuracy differs between fields: a printed invoice number is easier than a handwritten note. We measure each field on your past cases and agree with you what may pass without review.",
  },
  {
    question: "What happens when the AI gets something wrong?",
    answer:
      "Rules catch many errors, such as totals that do not add up or orders that do not exist. Uncertain items go to a person. We also check a sample of items that passed automatically, because a confident mistake would otherwise stay hidden. The record of each item shows what to correct.",
  },
  {
    question: "Will AI automation replace our staff?",
    answer:
      "It replaces tasks, such as retyping and sorting, more readily than whole jobs. People still handle exceptions and approvals, and someone must look after the automation. What you do with the time saved is your decision. Tell the team early, because the people who do the work know the exceptions that the design depends on.",
  },
  {
    question: "Is our data used to train AI models?",
    answer:
      "It depends on the provider, product and contract. Business API terms are often different from those of free consumer tools. We check training, storage and location terms with you before any real data is sent, and a privately hosted model is an option for stricter needs.",
  },
  {
    question: "Do we need a large language model?",
    answer:
      `Not always. Rules, a document service or a small [text classification model](${NLP_PATH}) may be cheaper and easier to test. Large language models help most when the wording or layout varies widely. To predict an outcome such as late payment, you need [machine learning](${ML_PATH}).`,
  },
  {
    question: "How much does AI automation development cost?",
    answer:
      "It depends mainly on the number of systems, the variety of inputs, the exceptions and the security needs. We do not publish prices, because a figure given before seeing the workflow would be a guess. [Contact us](/contact) for a free written quote.",
  },
  {
    question: "How long does AI automation take to implement?",
    answer:
      "One input type and one modern system make a much smaller project than a process across several departments. System access, test examples and agreement on the rules often take longer than the AI step. Your quote includes milestones and an expected timeline.",
  },
];

const RELATED_AI: LinkItem[] = [
  { label: "AI agent development", href: AGENTS_PATH },
  { label: "Generative AI development", href: GENERATIVE_AI_PATH },
  { label: "Machine learning development", href: ML_PATH },
  { label: "Natural language processing", href: NLP_PATH },
  { label: "AI application development", href: AI_APPS_PATH },
  { label: "Chatbot development", href: CHATBOT_PATH },
  { label: "Data engineering", href: DATA_ENGINEERING_PATH },
  { label: "Cloud application development", href: CLOUD_PATH },
];

const RELATED_AUTOMATION: LinkItem[] = [
  { label: "Workflow automation", href: WORKFLOW_PATH },
  { label: "RPA development", href: RPA_PATH },
  { label: "AI document processing", href: DOCUMENTS_PATH },
  { label: "API development and integration", href: API_PATH },
  { label: "Mapping a process before automating", href: "/resources/digital-transformation/process-mapping-before-automation/" },
  { label: "Human-in-the-loop AI design", href: "/resources/ai-development/human-in-the-loop-ai/" },
  { label: "AI agents compared with RPA", href: "/resources/ai-development/ai-agents-vs-rpa/" },
  { label: "AI governance for enterprises", href: "/resources/ai-development/enterprise-ai-governance/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const aiAutomationDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(AI_AUTOMATION_DEVELOPMENT_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(AI_AUTOMATION_DEVELOPMENT_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
  },
  // No `images` here: opengraph-image.tsx beside the route supplies the share image, and an
  // explicit `images` value would override that file.
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

function JsonLd() {
  const url = canonicalUrl(AI_AUTOMATION_DEVELOPMENT_PATH);
  // No FAQPage (Google no longer shows FAQ rich results) and no rating markup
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
        name: "AI Automation Development",
        serviceType: "AI automation development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "AI automation development services",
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

/** Label for who or what does a step. AI and people stand out because that split is the point. */
function DoneBy({ by }: { by: string }) {
  const tone =
    by === "AI"
      ? "border-cyan-300/60 bg-cyan-300/15 text-cyan-100"
      : by === "Person" || by === "People"
        ? "border-amber-200/50 bg-amber-200/10 text-amber-100"
        : "border-white/15 text-white/70";
  return <span className={`inline-block rounded-full border px-3 py-1 text-xs ${tone}`}>{by}</span>;
}

/** One workflow as plain HTML, so the text is readable, crawlable and responsive. */
function FlowDiagram() {
  const columns = "lg:grid-cols-[8rem_7rem_1fr_1fr]";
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
              <p>
                <span className="sr-only">Done by: </span>
                <DoneBy by={f.by} />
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
        An emailed customer order, from inbox to ERP. A typical design for illustration, not a client project.
      </figcaption>
    </figure>
  );
}

/** The layers in the order an item passes through them; the last one spans all of them. */
function ArchitectureDiagram() {
  const path = LAYERS.slice(0, -1);
  const across = LAYERS[LAYERS.length - 1];
  return (
    <figure className="mt-12 rounded-2xl border border-white/10 bg-[#0a0b0d] p-5 md:p-7">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_13rem]">
        <ol>
          {path.map((x, i) => (
            <li key={x.layer} className="relative pb-3 last:pb-0">
              <div className="grid gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 sm:grid-cols-[11rem_1fr] sm:gap-5">
                <div>
                  <h3 className="font-medium text-white/90">{x.layer}</h3>
                  <p className="mt-2">
                    <span className="sr-only">Done by: </span>
                    <DoneBy by={x.by} />
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-white/65">{x.job}</p>
              </div>
              {i < path.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-8 h-3 w-px bg-cyan-300/50" />}
            </li>
          ))}
        </ol>
        <div className="rounded-xl border border-dashed border-cyan-300/40 bg-cyan-300/[0.04] px-5 py-4 lg:flex lg:flex-col lg:justify-center">
          <h3 className="font-medium text-white/90">{across.layer}</h3>
          <p className="mt-2">
            <DoneBy by={across.by} />
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/65">{across.job}</p>
        </div>
      </div>
      <figcaption className="mt-5 text-sm text-white/60">
        AI is one layer of nine. Items that pass every check skip human review when your policy allows it.
      </figcaption>
    </figure>
  );
}

export function AiAutomationDevelopmentPage() {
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
              <p className={s.eyebrow}>Read, check, approve, update</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.2rem]">
                {H1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                Some work cannot be automated with rules alone, because someone has to read it first: an emailed
                order, an invoice, a customer request. ClickMasters builds AI-powered automation that reads these
                items, checks them against your rules and updates your systems, so that your team spends its time on
                decisions and not on retyping.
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
                <a href="#workflow" className={s.ctaSecondary}>
                  See an Example Workflow
                </a>
              </div>
              <p className="mt-6 text-xs text-white/60">
                Last updated <time dateTime={LAST_UPDATED}>January 2, 2027</time>
              </p>
            </div>

            <HeroFormCard
              formId="ai_automation_development_hero"
              title="What does your team read and retype?"
              messageLabel="What arrives, and what does someone do with it?"
              messagePlaceholder="For example: supplier invoices by email, typed into our accounting system, about 400 a month..."
              submitLabel="Send workflow details"
            />
          </div>
        </div>
      </section>

      {/* Body */}
      <div className={`${wrap} xl:grid xl:grid-cols-[minmax(0,1fr)_15rem] xl:gap-12`}>
        <aside className="hidden pt-20 xl:order-2 xl:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 [scrollbar-width:thin]">
            <OnThisPage items={TOC} cta={{ label: "Discuss your workflow", href: "#estimate" }} />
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

          <Section id="meaning">
            <Header
              id="meaning-heading"
              copy={{
                kicker: "Definition",
                title: "What is AI automation?",
                lead: "AI automation is an automated workflow in which AI handles the steps that need interpretation, such as understanding an email or finding the total on an invoice. Fixed rules, integrations and people do the rest.",
              }}
            />
            <p className={`mt-8 ${body}`}>
              Take a supplier invoice. Finding the total on a layout nobody has seen before takes interpretation, so
              AI is useful. Checking that the total matches the purchase order is arithmetic, so a rule does it
              better. Releasing the money carries responsibility, so a person does it.
            </p>
            <p className={`mt-4 ${body}`}>
              You may also see this called intelligent automation or intelligent process automation. It is one part of
              business process automation, which covers every way of automating a process, with or without AI. Several
              nearby terms mean something else:
            </p>
            <dl className="mt-8 max-w-3xl divide-y divide-white/[0.06] border-y border-white/[0.06]">
              {NEIGHBORS.map((x) => (
                <div key={x.term} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                  <dt className="font-medium text-white/90">{x.link ? <A href={x.link}>{x.term}</A> : x.term}</dt>
                  <dd className="text-sm leading-relaxed text-white/65">{x.difference}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="services">
            <Header
              id="services-heading"
              copy={{
                kicker: "What we build",
                title: "Our AI automation development services",
                lead: "Each service starts from a problem that an operations team would recognize. Most projects combine two or three.",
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
                    <p className="mt-3 text-sm leading-relaxed text-white/85">{item.problem}</p>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">{item.body}</p>
                    <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">What you receive</p>
                    <Bullets items={item.deliverables} label={`${item.title} deliverables`} className="mt-3 text-sm text-white/65" />
                  </article>
                );
              })}
            </div>
          </Section>

          <Section id="workflow">
            <Header
              id="workflow-heading"
              copy={{
                kicker: "AI-powered workflow",
                title: "How AI workflow automation works: one order, eight steps",
                lead: "A customer sends an order as a PDF attached to an email. This is how it could reach your ERP without being retyped.",
              }}
            />
            <FlowDiagram />
            <p className={`mt-8 ${body}`}>
              Only one of the eight steps uses AI. The others make its answer safe to use, and they usually take more
              of the work. That is why a demonstration built in an afternoon can still be far from something you can
              rely on.
            </p>
            <p className={`mt-4 ${body}`}>
              If your workflow has no step like the third one, you may not need AI at all. Ordinary{" "}
              <A href={WORKFLOW_PATH}>workflow automation software</A> would cost less to run.
            </p>
          </Section>

          <Section id="documents">
            <Header
              id="documents-heading"
              copy={{
                kicker: "Documents",
                title: "Intelligent document processing inside your workflow",
                lead: "Documents are where many AI automation projects begin: the volume is steady, and the right answer can usually be checked.",
              }}
            />
            <DataTable
              caption="Document types, the data AI extracts and the checks that follow"
              head={["Document", "What is extracted", "What we check"]}
              rows={DOCUMENTS.map((r) => ({ key: r.kind, cells: [r.kind, r.takes, r.check] }))}
            />
            <h3 className={h3Class}>OCR and document understanding are different jobs</h3>
            <p className={`mt-3 ${body}`}>
              OCR turns an image into characters. Document understanding works out what those characters mean. Amazon’s
              documentation has a simple example: OCR finds the line “Name: Jane Doe”, while{" "}
              <Ext href="https://docs.aws.amazon.com/textract/latest/dg/how-it-works-analyzing.html">form analysis identifies “Name” as the key and “Jane Doe” as the value</Ext>.
              OCR can read a page perfectly and still not know which of four dates is the due date.
            </p>
            <p className={`mt-4 ${body}`}>
              A digital PDF may need no OCR. A form that never changes may need no AI either, because a template can
              find each field by its position. We use AI when layouts vary.
            </p>
            <h3 className={h3Class}>From document to trusted record</h3>
            <p className={`mt-3 ${body}`}>
              The document is classified first, because an invoice and a credit note need different handling. Then the
              fields are extracted and checked. Anything uncertain appears beside the original, with the field
              highlighted, so that a reviewer corrects one value and does not read the whole page again.
            </p>
          </Section>

          <Section id="email">
            <Header
              id="email-heading"
              copy={{
                kicker: "Email and requests",
                title: "Email classification and intelligent request routing",
                lead: "A customer writes: “The second box arrived crushed and we need these for Friday.” Here is what automation can do with it, and where it should stop.",
              }}
            />
            <DataTable
              caption="Steps in email and request automation, with an example and a safeguard for each"
              head={["Step", "In this example", "Safeguard"]}
              rows={REQUEST_STEPS.map((r) => ({ key: r.step, cells: [r.step, r.example, r.limit] }))}
            />
            <p className={`mt-8 ${body}`}>
              Routing is a good first project, since a wrongly routed message can simply be moved. Sending replies,
              issuing refunds and closing accounts are different. They should wait for a person unless you have decided
              otherwise, with evidence, for a narrow category.
            </p>
            <p className={`mt-4 ${body}`}>
              This page covers messages that arrive and need processing. For a live conversation, see{" "}
              <A href={CHATBOT_PATH}>chatbot development</A>. A chatbot can also hand its requests to the same workflow.
              The language techniques themselves are covered under <A href={NLP_PATH}>natural language processing</A>.
            </p>
            <InlineCta
              label="Ask About Your Inbox"
              text="Tell us what arrives in a shared mailbox and who sorts it today. We will say which categories look suitable and which should stay with people."
            />
          </Section>

          <Section id="data">
            <Header
              id="data-heading"
              copy={{
                kicker: "Data extraction",
                title: "AI data extraction: from unstructured inputs to usable records",
                lead: "Your systems need fields and values. Most of what people send is neither.",
              }}
            />
            <DataTable
              caption="Input types for AI data extraction, what makes each difficult and how we handle it"
              head={["Input", "What makes it hard", "Our approach"]}
              rows={INPUTS.map((r) => ({ key: r.input, cells: [r.input, r.difficulty, r.approach] }))}
            />
            <h3 className={h3Class}>The right format is not the same as the right answer</h3>
            <p className={`mt-3 ${body}`}>
              Current model APIs can be made to return an exact structure. OpenAI calls this{" "}
              <Ext href="https://developers.openai.com/api/docs/guides/structured-outputs">Structured Outputs</Ext>, and
              its documentation still tells developers to handle refusals and cut-off answers, and to check business
              rules themselves. A quantity of 500 is a valid number even if the customer wrote 50. So we apply three
              checks:
            </p>
            <Bullets
              className="mt-6 max-w-3xl text-white/65"
              items={[
                <span key="form"><strong className="font-medium text-white/85">Form.</strong> Is it a date, a number, a known code?</span>,
                <span key="sense"><strong className="font-medium text-white/85">Sense.</strong> Do the lines add up? Is the delivery date after the order date?</span>,
                <span key="truth"><strong className="font-medium text-white/85">Truth.</strong> Does this customer, item or order exist in your system?</span>,
              ]}
            />
            <p className={`mt-6 ${body}`}>
              A value that fails never reaches your system on its own. A reviewer sees it beside the source, marked as
              unconfirmed, and corrects or accepts it. If your master data itself is unreliable, the third check will fail too often, and{" "}
              <A href={DATA_ENGINEERING_PATH}>data engineering</A> should come first.
            </p>
          </Section>

          <Section id="approvals">
            <Header
              id="approvals-heading"
              copy={{
                kicker: "Approvals and decisions",
                title: "AI-assisted approvals: AI prepares, people decide",
                lead: "A recommendation and an authorization are different things. We keep them apart in the software as well as in the wording.",
              }}
            />
            <DataTable
              caption="What AI prepares and what a person decides in an approval workflow"
              head={["AI prepares", "A person decides"]}
              rows={DECISION.map((r) => ({ key: r.ai, cells: [r.ai, r.person] }))}
            />
            <p className={`mt-8 ${body}`}>
              The approval itself is a separate action by a named person with the right role. The AI step has no
              permission to perform it. If you want low-value requests approved automatically, a rule that you wrote
              should do it, such as “under $200, from an existing supplier, within budget”. The decision log shows
              which rule or person approved.
            </p>
            <p className={`mt-4 ${body}`}>
              One risk is easy to miss: people start to agree with the screen. In{" "}
              <Ext href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10857587/">one experiment with 292 people</Ext>, putting
              a human in the loop made decisions less accurate, and people were less likely to step in on the worst
              recommendations. So an approval button is not enough. We show the evidence beside the recommendation and
              track how often it is overruled. If nobody ever disagrees over hundreds of cases, reviewers may have
              stopped reading.
            </p>
          </Section>

          <Section id="integration">
            <Header
              id="integration-heading"
              copy={{
                kicker: "Integration",
                title: "AI integration with ERP, CRM and other business systems",
                lead: "An AI result has little value until it reaches the system where the work happens.",
              }}
            />
            <DataTable
              caption="Business systems and what AI automation typically does in each"
              head={["System", "Typical actions"]}
              rows={SYSTEMS.map((r) => ({
                key: r.kind,
                cells: [
                  r.kind,
                  <span key="text">
                    {r.text}
                    {r.links && (
                      <>
                        . More on <LinkedList items={r.links} />
                      </>
                    )}
                  </span>,
                ],
              }))}
            />
            <h3 className={h3Class}>What a reliable connection needs</h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {INTEGRATION_TOPICS.map((x) => (
                <div key={x.title} className={`${s.cardBase} p-6`}>
                  <h4 className="font-medium text-white/90">{x.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{x.text}</p>
                </div>
              ))}
            </div>
            <p className={`mt-8 ${body}`}>
              Where a system has no usable API, <A href={RPA_PATH}>RPA</A> can work through its screens. Microsoft
              describes RPA in the same way, for applications that{" "}
              <Ext href="https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types">lack a prebuilt connector and an API</Ext>.
              If you only want to add a model to a product you own, without a workflow around it, start with{" "}
              <A href={AI_APPS_PATH}>AI application development</A>.
            </p>
          </Section>

          <Section id="use-cases">
            <Header
              id="use-cases-heading"
              copy={{
                kicker: "Use cases",
                title: "AI automation use cases by department",
                lead: "These are examples of suitable work, not a list of our past projects. Each card ends with what should stay with your team.",
              }}
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {USE_CASES.map((u) => (
                <article key={u.team} className={`${s.cardBase} flex flex-col p-7`}>
                  <h3 className="text-xl font-medium tracking-tight">{u.team}</h3>
                  <dl className="mb-6 mt-4 space-y-3 text-sm leading-relaxed">
                    {u.cases.map((c) => (
                      <div key={c.name}>
                        <dt className="font-medium text-white/85">{c.name}</dt>
                        <dd className="text-white/65">{c.how}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-auto border-t border-white/10 pt-4 text-sm leading-relaxed text-white/75">
                    <span className="text-amber-100">Keep with people: </span>
                    {u.people}
                  </p>
                </article>
              ))}
            </div>
            <p className={`mt-8 ${body}`}>
              Hiring needs particular care. New York City, for example,{" "}
              <Ext href="https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page">restricts automated employment decision tools</Ext>{" "}
              unless they have had a bias audit within the past year, information about it is public and candidates
              have been notified. States are adding their own rules. Since January 2026, Illinois employers must{" "}
              <Ext href="https://www.ilga.gov/legislation/PublicActs/View/103-0804">tell employees when AI is used</Ext>{" "}
              for purposes such as hiring, promotion and discharge. Colorado’s{" "}
              <Ext href="https://leg.colorado.gov/bills/sb26-189">law on automated decisions</Ext> covers decisions made
              from January 1, 2027. It calls for notice, an explanation within 30 days of an adverse decision, and a way
              to ask for human review. Detailed rules are still developing, so ask your legal team what applies before
              AI touches applications.
            </p>
            <article className={`${s.cardBase} mt-10 p-6 md:p-7`}>
              <p className="text-xs font-medium text-cyan-200">From our case studies</p>
              <h3 className="mt-2 text-xl font-medium tracking-tight">AI support inside an operations platform</h3>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/65">
                An online consumer brand sold through Shopify, Amazon and retail partners. Its new platform combines
                fixed automation (order routing, return labels, stock alerts, matching bank records) with an AI support
                agent, and keeps the customer’s full history in view for staff.
              </p>
              <p className="mt-4 text-sm">
                <A href="/case-studies/ecommerce-ops-platform/">Read the operations platform case study</A>
              </p>
            </article>
          </Section>

          <Section id="comparison">
            <Header
              id="comparison-heading"
              copy={{
                kicker: "Choosing the approach",
                title: "AI automation vs traditional automation, RPA and AI agents",
                lead: "Newer is not better here. Each approach is the right one for some steps and a costly mistake for others.",
              }}
            />
            <DataTable
              caption="Rule-based automation, workflow automation, RPA, AI-assisted automation and AI agents compared"
              head={["Approach", "How it works", "Where it fits", "Limits", "Better option when"]}
              rows={APPROACHES.map((r) => ({
                key: r.name,
                cells: [r.link ? <A key="link" href={r.link}>{r.name}</A> : r.name, r.works, r.fits, r.limits, r.better],
              }))}
            />
            <p className={`mt-8 ${body}`}>
              Good designs mix them. In the order example, AI reads, rules check, a workflow assigns, and a robot could
              do the typing if the ERP were too old for an API. Anthropic draws a similar line between{" "}
              <Ext href="https://www.anthropic.com/engineering/building-effective-agents">workflows with predefined paths and agents that direct themselves</Ext>,
              and recommends the simplest solution that works. Microsoft’s agent documentation is just as direct:{" "}
              <Ext href="https://learn.microsoft.com/en-us/agent-framework/overview/">if you can write a function for the task, do that instead</Ext>.
            </p>
            <h3 className={h3Class}>A quick test for each step</h3>
            <Bullets
              className="mt-5 max-w-3xl text-white/65"
              items={[
                "Can you write the rule in one sentence? Use a rule.",
                "Is the information already in a form or database? Use an integration.",
                "Does someone have to read or look at something varied? Consider AI.",
                "Would a mistake go unnoticed, or be impossible to undo? Keep a person on it.",
                <span key="ml">Do you want to know what will happen next month? That is a prediction, and belongs to <A href={ML_PATH}>machine learning</A>.</span>,
              ]}
            />
          </Section>

          <Section id="architecture">
            <Header
              id="architecture-heading"
              copy={{
                kicker: "Architecture",
                title: "AI automation architecture: what surrounds the model",
                lead: "The model can be replaced. The layers around it keep the process reliable while that happens.",
              }}
            />
            <ArchitectureDiagram />
            <h3 className={h3Class}>How the design changes with the process</h3>
            <DataTable
              caption="How AI automation architecture changes for different processes"
              head={["If the process is", "The design changes to"]}
              rows={ARCHITECTURE_CHANGES.map((r) => ({ key: r.process, cells: [r.process, r.changes] }))}
            />
            <h3 className={h3Class}>Choosing a model, and controlling cost and delay</h3>
            <p className={`mt-3 ${body}`}>
              We test several candidates on the same examples and take the smallest one that passes. Four habits keep
              the bill down: filter out items that need no AI, send only the relevant pages, use a smaller model for
              simple sorting, and process work that can wait in batches. Anthropic’s batch service, for example,{" "}
              <Ext href="https://platform.claude.com/docs/en/build-with-claude/batch-processing">halves the price of requests that do not need an immediate answer</Ext>.
              It also stores requests and results for up to 29 days, so check your data rules before using it.
            </p>
          </Section>

          <Section id="oversight">
            <Header
              id="oversight-heading"
              copy={{
                kicker: "People and exceptions",
                title: "Human-in-the-loop automation and exception handling",
                lead: "Reviewing everything saves little time. Reviewing nothing is reckless. The useful question is which items a person should see.",
              }}
            />
            <h3 className={h3Class}>Setting a confidence threshold: an example with invented numbers</h3>
            <p className={`mt-3 ${body}`}>
              Document services return a confidence score with many of the fields they read. Microsoft suggests using
              it to <Ext href="https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/concept/accuracy-confidence">accept a value or flag it for human review</Ext>.
              But where should the line be? Suppose 500 orders a month, two minutes to review one, and an hour to
              repair a mistake that gets through.
            </p>
            <DataTable
              caption="Example of choosing a confidence threshold for 500 orders a month, with invented numbers"
              head={["Accept above", "Accepted automatically", "Wrong among them", "Sent to a person", "Total staff time", "If a mistake took 10 hours to repair"]}
              rows={THRESHOLDS.map((r) => ({ key: r.level, cells: [r.level, r.auto, r.wrong, r.review, r.time, r.severe] }))}
            />
            <p className={`mt-8 ${body}`}>
              The example assumes that reviewers catch every mistake they see. With one-hour mistakes, the middle setting costs the least time. With ten-hour mistakes, the strictest one
              wins clearly. So the threshold depends on what an error costs, and a bank account number deserves a
              stricter one than a product description. We set it from your own test results. A score that a language
              model gives itself needs extra caution: research has found that models{" "}
              <Ext href="https://arxiv.org/abs/2306.13063">tend to be overconfident when they state their own certainty</Ext>.
              We do not rely on such a score until it has been compared with real outcomes.
            </p>
            <h3 className={h3Class}>When something does not fit</h3>
            <DataTable
              caption="Exceptions in AI automation and how each is handled"
              head={["Situation", "Example", "What should happen"]}
              rows={EXCEPTIONS.map((r) => ({ key: r.kind, cells: [r.kind, r.example, r.response] }))}
            />
            <p className={`mt-8 ${body}`}>
              Retrying is only safe if it cannot do the same thing twice. Each update therefore carries a unique key, so
              that the receiving system recognizes a repeat, as{" "}
              <Ext href="https://docs.stripe.com/api/idempotent_requests">Stripe’s payment API</Ext> does. Where an older
              system cannot do this, we look for the record before writing it. Bad data is not retried at all, because it
              would only fail again.
            </p>
            <p className={`mt-4 ${body}`}>
              When retries run out, the item stops and waits for a person. They can correct it, overrule the AI or finish
              the work by hand, and the audit trail records what they did and why. Decisions that move money, affect
              someone’s job or rights, or cannot be undone should always have this step.
            </p>
          </Section>

          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Security and governance",
                title: "AI automation security and governance",
                lead: "This kind of automation reads messages from strangers and can write to your core systems. That combination needs careful limits.",
              }}
            />
            <DataTable
              caption="AI automation security risks and the controls for each"
              head={["Risk", "Control"]}
              rows={SECURITY.map((r) => ({ key: r.risk, cells: [r.risk, r.control] }))}
            />
            <h3 className={h3Class}>Governance that fits on one page</h3>
            <Bullets items={GOVERNANCE} className="mt-5 max-w-3xl text-white/65" />
            <p className={`mt-6 ${body}`}>
              If you want a recognized structure for this, the{" "}
              <Ext href="https://www.nist.gov/itl/ai-risk-management-framework">NIST AI Risk Management Framework</Ext> is
              voluntary and has a companion profile for generative AI. NIST published a draft second version, under a
              new name, in December 2026, so check which version your auditors expect. If your industry has legal or audit
              requirements, tell us at the start and have your compliance team confirm what applies.
            </p>
          </Section>

          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we work",
                title: "Our AI automation development process",
                lead: (
                  <>
                    Twelve steps, several of them short. You can stop after the fifth if AI turns out to be the wrong
                    answer. Our <A href="/process">general process</A> covers milestones and approvals.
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
            <h3 className={h3Class}>What we need from your team</h3>
            <Bullets items={YOUR_PART} className="mt-5 max-w-3xl text-white/65" />
            <h3 className={h3Class}>What we measure after launch</h3>
            <DataTable
              caption="Metrics for monitoring AI automation in production"
              head={["Metric", "What it tells you"]}
              rows={METRICS.map((r) => ({ key: r.metric, cells: [r.metric, r.tells] }))}
            />
            <p className={`mt-8 ${body}`}>
              Models, prompts and rules carry version numbers and are released together, so a bad change can be reversed.
              Model providers also retire old versions. Anthropic, for example, gives{" "}
              <Ext href="https://platform.claude.com/docs/en/about-claude/model-deprecations">at least 60 days’ notice for publicly released models</Ext>.
              When that happens, the same test set shows whether the replacement is good enough before it touches live
              work.
            </p>
          </Section>

          <Section id="technology">
            <Header
              id="technology-heading"
              copy={{
                kicker: "Technology",
                title: "AI automation technology stack",
                lead: "These are options we choose from, not a list that every project needs. A first workflow may use three or four.",
              }}
            />
            <DataTable
              caption="Technology options for AI automation by category"
              head={["Category", "Options", "Used for"]}
              rows={STACK.map((r) => ({ key: r.group, cells: [r.group, r.options, r.use] }))}
            />
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/60">
              Named products are examples, not partnerships or certifications. Ask about our experience with a particular
              one before you commit to it.
            </p>
          </Section>

          <Section id="platforms">
            <Header
              id="platforms-heading"
              copy={{
                kicker: "Platform or custom",
                title: "Custom AI automation or an off-the-shelf platform?",
                lead: "Start with what you already pay for. Build only when a product cannot give you the checks, control or fit that you need.",
              }}
            />
            <DataTable
              caption="Off-the-shelf and custom options for AI automation compared"
              head={["Option", "Suits", "Strength", "Check first"]}
              rows={PLATFORMS.map((r) => ({ key: r.option, cells: [r.option, r.suits, r.strong, r.check] }))}
            />
            <p className={`mt-8 ${body}`}>
              The two can share one process. n8n, for instance, can{" "}
              <Ext href="https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/">require human approval before an AI agent uses a tool</Ext>,
              which is enough for some teams. The case for custom work grows when charges rise with every item, when a
              flow has become too tangled to test, or when auditors ask questions that the platform cannot answer. If the
              process has no proper system at all, <A href={CUSTOM_SOFTWARE_PATH}>custom software</A> should come before AI.
            </p>
            <p className={`mt-4 ${body}`}>
              Compare the cost over several years. A platform is cheaper to start and charges you as you grow. Custom work
              costs more at the start and needs upkeep, but you decide how it changes. Our{" "}
              <A href="/frameworks/build-vs-buy/">build or buy guide</A> helps with the sums.
            </p>
          </Section>

          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budget",
                title: "AI automation cost and timeline: what drives them",
                lead: "The AI step is often the smaller part of the budget. Integrations, exceptions and testing usually decide the total.",
              }}
            />
            <DataTable
              caption="Factors that lower or raise AI automation cost and time"
              head={["Factor", "Quicker and cheaper when", "Slower and costlier when"]}
              rows={COSTS.map((r) => ({ key: r.factor, cells: [r.factor, r.less, r.more] }))}
            />
            <div className={`${s.cardBase} mt-8 p-7`}>
              <h3 className="text-lg font-medium tracking-tight">What you pay after launch</h3>
              <Bullets items={RUN_COSTS} className="mt-4 text-sm text-white/65" />
            </div>
            <p className={`mt-8 ${body}`}>
              We do not publish fixed prices or promise a return before seeing the workflow. You can still estimate
              whether it is worth doing.
            </p>
            <h3 className={h3Class}>Is it worth automating? An example with invented numbers</h3>
            <p className={`mt-3 ${body}`}>
              This continues the 500-order example from the <A href="#oversight">review threshold table</A>, using its
              middle setting. The last column shows the same automation with half the volume.
            </p>
            <DataTable
              caption="Monthly value of AI automation at two order volumes, with invented numbers"
              head={["Each month", "500 orders", "250 orders"]}
              rows={PAYBACK.map((r) => ({ key: r.line, cells: [r.line, r.full, r.half] }))}
            />
            <p className={`mt-8 ${body}`}>
              At half the volume, the build takes almost three times as long to pay for itself, because running costs
              and upkeep stay the same. Two cautions apply. Time a sample of real items first, since a guess at the
              minutes changes every line below it. And saved hours only become money if they replace overtime, avoid a
              hire or go into work you value. If the result is small, we will say so.
            </p>
            <InlineCta
              label="Get a Written Quote"
              text="Rough figures are enough to start: what arrives, how many a month, and which systems are involved."
            />
          </Section>

          <Section id="why-us">
            <Header
              id="why-us-heading"
              copy={{
                kicker: "Why ClickMasters",
                title: "Why choose ClickMasters as your AI automation company",
                lead: "We treat AI automation as software engineering with an uncertain component inside. That shapes how we design, test and hand over.",
              }}
            />
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {REASONS.map((r) => (
                <article key={r.title} className={`${s.cardBase} p-6`}>
                  <h3 className="text-lg font-medium tracking-tight">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{r.text}</p>
                </article>
              ))}
            </div>
            <p className={`mt-8 ${body}`}>
              Comparing providers? Ask each one how they set the review threshold, what happens when the model is
              unavailable, and which steps they would not use AI for. Vague answers are useful information.
            </p>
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
                  Start with one workflow
                </h2>
                <p className={s.lead}>Ask us to price an assessment, a pilot or the full production workflow.</p>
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
                <h3 className="text-xl font-medium tracking-tight">Tell us about the workflow</h3>
                <p className="mb-6 mt-2 text-sm leading-relaxed text-white/65">
                  We aim to reply within {REPLY_TIME_HOURS} hours with questions. Once the scope is clear, you receive a
                  free written quote with what is included, the milestones and an expected timeline.
                </p>
                <ContactForm
                  compact
                  formId="ai_automation_development_project"
                  messageLabel="What arrives, and what does someone do with it?"
                  messagePlaceholder="The documents or messages, the systems involved, and roughly how many a month..."
                  submitLabel="Send workflow details"
                />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  Please do not send passwords, real invoices or customer records through this form. We use your details to
                  respond to your inquiry; see our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "AI automation development FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related AI, data and cloud services" items={RELATED_AI} />
              <LinkList title="Automation services and guides" items={RELATED_AUTOMATION} />
            </div>
            <Link href={PILLAR_PATH} className={`${s.cardBase} group mt-6 flex items-center justify-between gap-4 p-6`}>
              <span>
                <span className="block text-xs uppercase tracking-[0.3em] text-white/60">Part of our practice</span>
                <span className="mt-2 block text-xl font-medium tracking-tight group-hover:text-cyan-100">
                  AI, Data and Cloud Development overview
                </span>
                <span className="mt-1 block text-sm text-white/60">Compare the services by the problem each one solves.</span>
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
              What does your team read all day?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Describe one kind of document, email or request. We will tell you which steps suit AI, which need only a
              rule, and which should stay with a person.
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

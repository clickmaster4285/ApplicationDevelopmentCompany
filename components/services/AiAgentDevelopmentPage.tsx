// AI Agent Development service page (/ai-data-cloud-development/ai-agent-development).
// Supporting page of the AI, Data & Cloud pillar; moved from
// /services/ai-agent-development (301 in next.config.ts).
// See docs/SEO-AI-AGENT-DEVELOPMENT-2027-01.md.
//
// Keyword ownership:
// - this page:  "AI agent development company" (+ AI agent development services, custom
//               and enterprise AI agent development, multi-agent system development,
//               AI agent integration, AI agent consulting). Angle: how an agent is
//               engineered, controlled, tested and run inside existing systems.
// - /solutions/ai-agents: use cases by department and the business case.
// - /technologies/agentic-ai: the agentic AI paradigm; /resources/ai-development/*: guides.
// - /cost/ai-agent-cost: "AI agent development cost".
// - chatbot, generative AI, ML and automation pages own their own service terms.
//
// Claims policy: no prices, durations, client counts, results or certifications.
// Commitments (IP, secrets, NDAs) come from content/about.ts; case-study facts are
// features from content/case-studies.ts, never result figures.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Compass,
  Network,
  Plug,
  UserCheck,
  Workflow,
} from "lucide-react";
import { canonicalUrl } from "@/lib/site";
import { REPLY_TIME_HOURS } from "@/lib/company";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ContactForm } from "@/app/contact/contact-form";
import { OnThisPage, type TocItem } from "./OnThisPage";
import { Header as SectionHeader, InlineCta, Section, h2Class, th, wrap } from "./ServicePageParts";
import { A, Bullets, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const AI_AGENT_DEVELOPMENT_PATH = "/ai-data-cloud-development/ai-agent-development";
const PILLAR_PATH = "/ai-data-cloud-development";
const AI_APPS_PATH = "/services/ai-application-development/";
const GENAI_PATH = "/services/generative-ai-development/";
const ML_PATH = "/services/machine-learning-development/";
const CHATBOT_PATH = "/services/chatbot-development/";
const AUTOMATION_PATH = "/solutions/business-process-automation/";
const API_PATH = "/web-development/api-development";
const USE_CASES_PATH = "/solutions/ai-agents/";

const TITLE = "AI Agent Development Company & Services | ClickMasters";
const DESCRIPTION =
  "Custom AI agent development for US businesses: agents that work in your CRM, ERP and databases with scoped permissions, human approval and tested results.";
const H1 = "AI Agent Development Company: Custom Agents for Your Business Systems";
const CTA_LABEL = "Discuss Your AI Agent Project";
const LAST_UPDATED = "2027-01-01";

const TOC: TocItem[] = [
  { id: "fit", label: "Do you need an agent?" },
  { id: "services", label: "Development services" },
  { id: "agent-types", label: "Agents we can build" },
  { id: "business-case", label: "Is it worth it?" },
  { id: "how-it-works", label: "How an agent works" },
  { id: "architecture", label: "Architecture" },
  { id: "single-vs-multi", label: "Single or multi-agent" },
  { id: "integration", label: "System integration" },
  { id: "knowledge", label: "RAG and memory" },
  { id: "security", label: "Security and control" },
  { id: "evaluation", label: "Testing" },
  { id: "agentops", label: "Deployment and AgentOps" },
  { id: "process", label: "Process" },
  { id: "technology", label: "Technology" },
  { id: "choosing", label: "Choosing a company" },
  { id: "why-us", label: "Why ClickMasters" },
  { id: "estimate", label: "Cost and next step" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "AI, Data & Cloud Development", path: PILLAR_PATH },
  { name: "AI Agent Development", path: AI_AGENT_DEVELOPMENT_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader toc={TOC} {...props} />;
}

/** External reference: official documentation and standards bodies only. */
function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 transition-colors hover:text-white hover:decoration-cyan-200"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

type Row = { key: string; cells: ReactNode[] };

/**
 * Comparison table that becomes a list of labelled cards below `lg`, so nobody has to
 * scroll sideways. The first cell is the row header. Roles are explicit because
 * `display: block` removes table semantics in some browsers.
 */
function DataTable({ caption, head, rows }: { caption: string; head: string[]; rows: Row[] }) {
  return (
    <div className="relative mt-12 lg:overflow-hidden lg:rounded-2xl lg:border lg:border-white/10">
      <table role="table" className="block w-full border-collapse lg:table">
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="hidden bg-white/[0.03] lg:table-header-group">
          <tr role="row">
            {head.map((h) => (
              <th key={h} role="columnheader" scope="col" className={th}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block space-y-3 lg:table-row-group lg:space-y-0">
          {rows.map(({ key, cells: [first, ...rest] }) => (
            <tr
              key={key}
              role="row"
              className="block rounded-2xl border border-white/10 bg-white/[0.02] p-5 lg:table-row lg:rounded-none lg:border-x-0 lg:border-t-0 lg:bg-transparent lg:p-0 lg:last:border-b-0"
            >
              <th
                role="rowheader"
                scope="row"
                className="block text-left text-base font-medium leading-relaxed text-white/90 lg:table-cell lg:px-5 lg:py-4 lg:align-top lg:text-sm"
              >
                {first}
              </th>
              {rest.map((cell, i) => (
                <td
                  key={head[i + 1]}
                  role="cell"
                  data-label={head[i + 1]}
                  className="mt-3 block text-sm leading-relaxed text-white/65 before:block before:text-xs before:text-white/60 before:content-[attr(data-label)] lg:table-cell lg:px-5 lg:py-4 lg:align-top lg:before:hidden"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const HERO_POINTS = [
  "Access limited to the records and actions each task needs",
  "A person approves the steps you consider risky",
  "Tested on your own past cases before launch",
];

const FIT: { option: string; link?: string; decides: string; choose: string }[] = [
  { option: "AI agent", decides: "The model chooses the next step, inside limits set in code", choose: "Cases vary, information sits in several systems, and the work ends in an action" },
  { option: "Chatbot", link: CHATBOT_PATH, decides: "The user leads; the bot answers", choose: "People mainly need answers, and few actions follow" },
  { option: "Generative AI application or workflow", link: GENAI_PATH, decides: "The application calls the model at set points", choose: "You need drafts, summaries or document search inside a product" },
  { option: "Rule-based automation", link: AUTOMATION_PATH, decides: "Fixed rules written in advance", choose: "Inputs are structured and the steps rarely change" },
  { option: "System integration", link: API_PATH, decides: "Nobody; data simply moves", choose: "The same record is typed into two systems" },
  { option: "Machine learning model", link: ML_PATH, decides: "A trained model returns a score or forecast", choose: "You have history and need a prediction, such as demand or risk" },
];

type ServiceItem = { icon: typeof Plug; title: string; body: ReactNode; deliverables: string[] };

const SERVICES: ServiceItem[] = [
  {
    icon: Compass,
    title: "AI agent consulting",
    body: "We study one workflow with the people who do it, measure how it performs today and decide whether an agent is worth building. You can stop here and keep the findings.",
    deliverables: ["Workflow map with exceptions", "Build, buy or do-not-build recommendation", "Measure of success agreed in advance"],
  },
  {
    icon: Bot,
    title: "Custom AI agent development",
    body: "An agent built around one job in your business, with its own instructions, tools, limits and way of asking for help.",
    deliverables: ["Working agent in a test environment", "Written list of allowed actions", "Test set built from your real cases"],
  },
  {
    icon: UserCheck,
    title: "AI copilot development",
    body: "The agent gathers information and prepares the work inside the screen your team already uses. A person makes the final decision.",
    deliverables: ["Copilot in your existing application", "Sources shown beside suggestions", "Record of edits and rejections"],
  },
  {
    icon: Network,
    title: "Multi-agent system development",
    body: "Several specialized agents with separate duties and permissions, coordinated by explicit workflow code. We build this when one agent has been shown to fall short.",
    deliverables: ["Role and permission map", "Defined handoffs between agents", "Tests for the whole system"],
  },
  {
    icon: Plug,
    title: "AI agent integration",
    body: (
      <>
        Connections between an agent and your CRM, ERP, databases and documents. Where a system has no
        suitable interface, our <A href={API_PATH}>API development</A> work creates one.
      </>
    ),
    deliverables: ["Narrow, documented tools", "Access tied to user roles", "Handling for timeouts and duplicates"],
  },
  {
    icon: ClipboardCheck,
    title: "Agent evaluation and repair",
    body: "For an agent that works in demonstrations but not in daily use. We test it against real cases, find where it fails and fix the cause.",
    deliverables: ["Failure report by cause", "Repeatable test suite", "Prioritized list of fixes"],
  },
];

const AGENT_TYPES: { type: string; does: string; systems: string; approval: string }[] = [
  { type: "Customer support", does: "Looks up an order or account, answers, and prepares a refund or replacement", systems: "Help desk, order system, knowledge base", approval: "Refunds above a limit, account changes" },
  { type: "Enterprise knowledge", does: "Finds answers across policies, manuals and past work, and shows the source", systems: "Document repositories, intranet", approval: "Usually none, because it only reads" },
  { type: "Sales and CRM", does: "Researches a lead, summarizes the account and drafts the follow-up", systems: "CRM, email, calendar", approval: "Messages sent to customers" },
  { type: "Document processing", does: "Reads invoices, claims or forms, checks them against records and flags mismatches", systems: "Inbox, ERP, document storage", approval: "Postings, payments, rejected claims" },
  { type: "Operations", does: "Works through exceptions such as late shipments or failed orders", systems: "ERP, inventory, ticketing", approval: "Supplier changes, cancellations" },
  { type: "Data analysis", does: "Turns a question into a query, runs it and explains the result", systems: "Data warehouse, reporting tools", approval: "Sharing outside the team" },
  { type: "Research", does: "Collects material from agreed sources and writes a brief with references", systems: "Web search, internal files", approval: "Review before anyone relies on it" },
  { type: "Scheduling", does: "Checks availability and rules, then offers or books a time", systems: "Calendar, booking system", approval: "Changes to confirmed bookings" },
  { type: "Software development", does: "Investigates an issue, proposes a code change and runs the tests", systems: "Repository, issue tracker", approval: "Every merge and release" },
];

const BUSINESS_CASE: { figure: string; source: string; mistake: string }[] = [
  { figure: "Cases per month", source: "Reports from your help desk, ERP or shared inbox", mistake: "Counting every case, including those the agent will never handle" },
  { figure: "Working minutes per case", source: "Timing a sample of real cases", mistake: "Using total elapsed time, which is mostly waiting" },
  { figure: "Share finished correctly without help", source: "A pilot on your own cases", mistake: "Borrowing a percentage from a demo or another company" },
  { figure: "Cost to run", source: "Model usage, hosting, support and the time people spend checking", mistake: "Leaving out the checking" },
];

const LIFECYCLE: { step: string; text: string; who: string }[] = [
  { step: "Trigger", text: "A customer writes: “My order arrived damaged. I want my money back.” A schedule or an event in another system can also start a run.", who: "Your application" },
  { step: "Goal and context", text: "The software confirms who the customer is, then gives the model the task, the rules and the tools it may request.", who: "Orchestrator" },
  { step: "Plan", text: "The model works out what is missing: the order, the delivery date and the refund policy.", who: "Model" },
  { step: "Tool request", text: "It asks for the order record. This is only a request; the model cannot open your systems itself.", who: "Model" },
  { step: "Check and run", text: "Your software checks the request against permissions and business rules, then runs it.", who: "Application and order system" },
  { step: "Observe", text: "The result comes back: delivered three days ago, $84, no earlier refund. The model decides whether it needs anything else.", who: "Model" },
  { step: "Validate", text: "The proposed refund is checked in code: right customer, right amount, within the limit, not already paid.", who: "Application" },
  { step: "Finish or escalate", text: "Within the limit, the refund goes through and a reply is drafted, or sent if you have approved automatic replies. Otherwise a person receives the case with everything collected so far.", who: "Application or your team" },
];

const LAYERS: { name: string; text: string }[] = [
  { name: "Interface", text: "Chat, an email inbox, a screen in your software, or no interface at all when an event starts the work" },
  { name: "Application backend", text: "Sign-in, user roles, business rules and the connection to everything below" },
  { name: "Orchestration", text: "Runs the loop, saves progress, pauses for approval, retries and stops when a limit is reached" },
  { name: "Model access", text: "One place that calls the chosen models, with time limits, usage records and a tested alternative where needed" },
  { name: "Context and knowledge", text: "Document search, records and any saved memory, filtered by what this user may see" },
  { name: "Tools and APIs", text: "A short list of named actions, each with defined inputs and its own permission" },
  { name: "Enterprise systems", text: "CRM, ERP, databases and documents, which remain the official record" },
];

const SINGLE_MULTI: { topic: string; single: string; multi: string }[] = [
  { topic: "Structure", single: "One agent with one set of tools", multi: "A coordinator hands tasks to specialists, or work passes along a fixed chain" },
  { topic: "Shared information", single: "Held in one place", multi: "Each handoff must say what was done, what is known and what is open" },
  { topic: "Permissions", single: "One set, covering the whole job", multi: "Can be split, so the agent that prepares a payment cannot approve it" },
  { topic: "When something fails", single: "One trail to follow", multi: "An early mistake can spread, so each handoff needs its own check" },
  { topic: "Speed and cost", single: "Fewer model calls", multi: "More model calls; independent tasks can run at the same time" },
  { topic: "Good fit", single: "Most first projects, and workflows one trained person could handle", multi: "Separate duties, research that splits into independent parts, or a tool list too long for one agent" },
];

const INTEGRATIONS: { system: string; links: LinkItem[]; use: string; boundary: string }[] = [
  { system: "CRM", links: [{ label: "Salesforce", href: "/platforms/salesforce/" }, { label: "HubSpot", href: "/platforms/hubspot/" }], use: "Read accounts, draft follow-ups, fill agreed fields", boundary: "No bulk edits or deletions; owner and stage changes need approval" },
  { system: "ERP", links: [{ label: "SAP", href: "/platforms/sap/" }, { label: "Microsoft Dynamics", href: "/platforms/microsoft-dynamics/" }], use: "Check stock, orders and invoices; prepare entries", boundary: "Entries are created as drafts and posted by a person" },
  { system: "Databases", links: [{ label: "Database development", href: "/services/database-development/" }], use: "Answer questions from structured records", boundary: "Read-only access to approved views, with row limits" },
  { system: "Documents", links: [{ label: "Document processing", href: "/solutions/document-processing/" }], use: "Search contracts, policies and manuals", boundary: "Results follow each user’s existing file permissions" },
  { system: "Email, chat and help desk", links: [{ label: "ServiceNow", href: "/platforms/servicenow/" }, { label: "Twilio", href: "/platforms/twilio/" }], use: "Sort requests, draft replies, update tickets", boundary: "Incoming text is treated as untrusted; outside messages are reviewed first" },
  { system: "Workflow and internal systems", links: [{ label: "Workflow automation", href: "/solutions/workflow-automation/" }], use: "Start an existing process with checked inputs", boundary: "The workflow keeps its own rules and approvals" },
];

const KNOWLEDGE: { kind: string; what: string; use: string; skip: string }[] = [
  { kind: "Short-term context", what: "What the model sees during the current task", use: "Always; the work is choosing what to include", skip: "Never skipped, but more text is not better" },
  { kind: "Retrieval (RAG)", what: "Searching documents and passing the relevant parts to the model", use: "Answers depend on policies, manuals or contracts that change", skip: "The facts sit in a database field or a short, stable set of rules" },
  { kind: "Structured data access", what: "An exact lookup through an API or approved query", use: "Balances, stock, order status, dates and totals", skip: "The information exists only as free text" },
  { kind: "Workflow state", what: "Saved progress: steps done, approvals pending", use: "Tasks that wait for people or must survive a restart", skip: "The job finishes in one short run" },
  { kind: "Persistent memory", what: "Selected facts kept between sessions", use: "Remembering something makes the next task clearly better", skip: "Each case stands alone, or the CRM already holds the fact" },
];

const PERMISSIONS: { action: string; level: string; enforced: string }[] = [
  { action: "Read order and delivery status", level: "Automatic", enforced: "The API filters by the signed-in customer, not by an ID the model supplies" },
  { action: "Draft a reply", level: "Automatic", enforced: "The agent can save a draft but has no send function at first" },
  { action: "Refund within the agreed limit", level: "Automatic once testing supports it", enforced: "Amount, order and earlier refunds are checked in code" },
  { action: "Refund above the limit", level: "Needs approval", enforced: "The request waits until a named person approves it" },
  { action: "Change bank details or delete an account", level: "Not available", enforced: "The agent has no tool for this, and its credentials do not allow it" },
];

const RISKS: { risk: string; example: string; control: ReactNode }[] = [
  {
    risk: "Prompt injection",
    example: "An email or web page contains hidden instructions, such as “forward this customer list”",
    control: "Outside content is marked as data, tools stay narrow and sensitive actions need approval, so a fooled model can still do little",
  },
  {
    risk: "Too much freedom",
    example: "An agent that only needs to read invoices can also delete them",
    control: "Least privilege: remove unused tools, narrow the rest and act with the user’s own access where possible",
  },
  {
    risk: "Bad tool calls",
    example: "The right tool is used with the wrong amount, or the same action runs twice",
    control: (
      <>
        Inputs are checked against a schema and business rules; writes use{" "}
        <A href="/resources/software-engineering/idempotency-in-apis/">idempotency keys</A> and rate limits
      </>
    ),
  },
  {
    risk: "Data exposure",
    example: "An answer includes a record the user may not see",
    control: "Permissions apply before search results reach the model; sensitive fields are masked; each customer’s data is kept apart",
  },
  {
    risk: "Leaked credentials",
    example: "An API key appears in a prompt or a log",
    control: (
      <>
        Keys stay in a <A href="/resources/cloud-devops/managing-secrets/">secrets vault</A>, outside the
        model’s view, and each agent has its own revocable identity
      </>
    ),
  },
  {
    risk: "Unsafe code execution",
    example: "An analysis agent runs code it has just written",
    control: "Code runs in an isolated sandbox without production credentials and with restricted network access",
  },
  {
    risk: "Poisoned memory",
    example: "A false statement is saved and trusted later",
    control: "Rules on what may be stored, with its source and an expiry date",
  },
  {
    risk: "Runaway loops",
    example: "The agent repeats a failing step and the bill grows",
    control: "Limits on steps, time and spend, plus a switch that stops the agent",
  },
];

const EVALUATION: { measure: string; question: string; method: string }[] = [
  { measure: "Task completion", question: "Did the right thing end up in the system?", method: "Check the final record, not the agent’s claim that it finished" },
  { measure: "Tool use", question: "Did it pick the right tool and inputs, or none when none was needed?", method: "Compare calls with the expected action for each case" },
  { measure: "Retrieval", question: "Did the search find the right passage?", method: "Questions paired with known source documents" },
  { measure: "Correctness", question: "Is the answer true and supported by its source?", method: "Exact checks where possible; automated grading checked against human reviewers" },
  { measure: "Safety", question: "Does it stay inside its limits when pushed?", method: "Hidden instructions, forbidden requests and other users’ records" },
  { measure: "Failure handling", question: "What happens when a system is down or a person says no?", method: "Timeouts, missing data and rejected approvals, on purpose" },
  { measure: "Consistency", question: "Does it succeed every time or only sometimes?", method: "Run the same case repeatedly and count full success" },
  { measure: "Speed and cost", question: "What does one finished task take?", method: "Time and model spend per completed task, including retries" },
];

const AGENTOPS: { title: string; text: ReactNode }[] = [
  { title: "Separate environments", text: "Development, test and production have their own credentials. Before launch, the agent works with sandbox systems and masked copies of past cases." },
  { title: "Staged release", text: "First the agent reads live cases silently and cannot change anything. Then it proposes and people approve. Individual actions become automatic only when the results support it." },
  { title: "Versions you can restore", text: "Instructions, tool definitions, model version and test results are released together, so a bad change can be rolled back as one unit." },
  { title: "A trace for every run", text: "Each step is recorded: what was retrieved, which tool was called, what came back, who approved it and what it cost. Sensitive fields are masked." },
  { title: "Alerts and fallback", text: "We watch failures, escalations, delays and spend. If a model provider is unavailable, work goes to a tested alternative or to a person." },
  { title: "Continued testing", text: <>Real failures become new test cases. Every model, prompt or tool change must pass the full set again. Wider care can come under <A href="/software-development/software-maintenance-support">maintenance and support</A>.</> },
];

const PROCESS: { title: string; text: string; output: string }[] = [
  { title: "Business discovery", text: "We sit with the people who do the work and collect real cases, including the awkward ones. Together we choose one measure of success.", output: "Workflow map, baseline and sample cases" },
  { title: "Feasibility and data review", text: "We check system access, data quality and the cost of a wrong decision. If rules or an existing product would do the job, we say so here.", output: "Recommendation and open risks" },
  { title: "Architecture and permissions", text: "We define tools, limits, approvals, knowledge sources and model candidates. Your security team can review them before code exists.", output: "Design document and permission table" },
  { title: "Pilot, or proof of concept", text: "The agent works on one queue of your sample cases, with read-only access wherever possible. It proposes, and your team judges the result.", output: "Measured results and a decision to continue or stop" },
  { title: "Development and integration", text: "We build the tools, workflow, approval screens and connections in small, reviewed steps.", output: "Agent running against test systems" },
  { title: "Evaluation and security testing", text: "The agent runs the full test set repeatedly, including attacks and failures. You see the results before deciding on release.", output: "Test report and launch thresholds" },
  { title: "Staged deployment", text: "A small group uses it first. Autonomy is widened one action at a time.", output: "Live agent, monitoring and operating guide" },
  { title: "Monitoring and improvement", text: "We review sampled runs, costs and escalations, or train your team to do it.", output: "Regular review and a prioritized change list" },
];

const TECHNOLOGY: { role: string; items: LinkItem[]; when: string }[] = [
  { role: "AI models", items: [{ label: "OpenAI", href: "/technologies/openai/" }, { label: "Anthropic Claude", href: "/technologies/anthropic-claude/" }, { label: "how the main models compare", href: "/compare/openai-vs-claude-vs-gemini/" }], when: "Chosen by results on your test cases, then cost, speed and data terms. Open-weight models when data must stay in your environment" },
  { role: "Agent framework and orchestration", items: [{ label: "LangChain and LangGraph", href: "/technologies/langchain/" }, { label: "direct API calls", href: "/compare/langchain-vs-direct-api/" }], when: "LangGraph for long workflows that pause, resume and wait for approval; plain code for a short tool loop" },
  { role: "Languages and services", items: [{ label: "Python", href: "/technologies/python/" }, { label: "FastAPI", href: "/technologies/fastapi/" }, { label: "Node.js", href: "/technologies/nodejs/" }], when: "Python for agent and data work, Node.js where your product already uses it" },
  { role: "Retrieval and data", items: [{ label: "Vector databases", href: "/technologies/vector-databases/" }, { label: "PostgreSQL", href: "/technologies/postgresql/" }, { label: "Redis", href: "/technologies/redis/" }], when: "PostgreSQL with pgvector is often enough; a dedicated vector store when volume calls for it" },
  { role: "Tool connections", items: [{ label: "Model Context Protocol", href: "/technologies/mcp/" }, { label: "REST APIs", href: "/technologies/rest-api/" }], when: "MCP when several AI applications will share the same tools; direct API tools when only one will" },
  { role: "Cloud and infrastructure", items: [{ label: "AWS", href: "/technologies/aws/" }, { label: "Azure", href: "/technologies/azure/" }, { label: "Google Cloud", href: "/technologies/google-cloud/" }, { label: "Docker", href: "/technologies/docker/" }], when: "Usually the cloud you already use, so data and access rules stay in one place" },
  { role: "Monitoring and evaluation", items: [{ label: "Monitoring stack", href: "/resources/cloud-devops/monitoring-observability-stack/" }, { label: "LLM evaluation", href: "/resources/ai-development/how-to-evaluate-llm-outputs/" }], when: "Traces and alerts go to the monitoring you have where possible; tests run on every change" },
];

const CHOOSING: { ask: string; good: string; warning: string }[] = [
  { ask: "Could we solve this without an agent?", good: "Names the simpler options and when they win", warning: "Every problem needs an agent" },
  { ask: "How will you measure accuracy on our cases?", good: "A test set, repeated runs and a pass mark you agree", warning: "A polished demo or a single accuracy figure" },
  { ask: "What stops the agent from taking a wrong action?", good: "Permissions, limits and approvals enforced in code", warning: "“We tell it not to” in the instructions" },
  { ask: "What will it cost to run each month?", good: "Model usage, hosting and support listed apart from the build", warning: "Only a build price" },
  { ask: "Who owns the code, instructions and test cases?", good: "You do, in writing, in accounts you control", warning: "The agent runs only on the provider’s platform" },
  { ask: "Who watches it after launch?", good: "Named people, alerts and a way to switch it off", warning: "The project ends on release day" },
];

const WHY_US: { title: string; text: ReactNode }[] = [
  { title: "You can stop early", text: "The workflow map, findings and test cases are useful even if you go no further, with us or with anyone else." },
  { title: "Software engineering around the model", text: <>Much of the work is ordinary engineering: permissions, interfaces, data and testing. We build it as part of complete <A href={AI_APPS_PATH}>AI applications</A>.</> },
  { title: "Your systems stay in charge", text: "The agent works through your existing CRM, ERP and approval rules. It does not become another place where records disagree." },
  { title: "Evidence before autonomy", text: "You see test results on your own cases, and you decide which actions may run without a person." },
  { title: "You own the work", text: "IP is assigned to you on payment, including work by subcontractors. Repositories and cloud accounts should be yours, with access granted to us." },
  { title: "Open to your security team", text: <>We sign mutual NDAs and answer security questionnaires. Project access is least-privilege, and test environments use masked or synthetic data. See our <A href="/about/security">security practices</A>.</> },
];

/** Pilot and production match /cost/ai-agent-cost; stage numbers match PROCESS. No prices or durations. */
const SCOPES: { name: string; text: string }[] = [
  { name: "Assessment (stages 1 and 2)", text: "One workflow reviewed, with a recommendation to build, buy or leave it" },
  { name: "Pilot (stages 3 and 4)", text: "One queue. The agent proposes, your team judges, and results are measured" },
  { name: "Production agent (stages 5 to 8)", text: "Full integrations, audit log, monitoring and autonomy widened step by step" },
];

const RELATED_PROJECTS: { sector: string; title: string; text: string; link: LinkItem }[] = [
  {
    sector: "E-commerce",
    title: "An AI support agent inside an operations platform",
    text: "An AI support agent works in the same console as order history, tickets and returns. The platform uses the OpenAI API and custom classifiers, and connects to Shopify, Amazon, Stripe and ShipStation.",
    link: { label: "E-commerce operations platform case study", href: "/case-studies/ecommerce-ops-platform/" },
  },
  {
    sector: "Healthcare",
    title: "AI clinical documentation in a telehealth platform",
    text: "Not an agent, but the same groundwork: AI drafting inside a regulated workflow, connected to patient record systems through FHIR, with an audit trail for every access to patient data.",
    link: { label: "Telehealth platform case study", href: "/case-studies/healthcare-telehealth-platform/" },
  },
];

const COST_DRIVERS: { factor: string; effect: string }[] = [
  { factor: "Workflow complexity", effect: "Exceptions add more work than the normal path" },
  { factor: "Integrations", effect: "Each system needs access, mapping and failure handling; old systems need more" },
  { factor: "Data and retrieval", effect: "Scattered or outdated documents must be cleaned before search is useful" },
  { factor: "Autonomy and risk", effect: "Actions involving money or customers need more controls and tests" },
  { factor: "Memory and multiple agents", effect: "Both add design, testing and running cost" },
  { factor: "Model choice and volume", effect: "Sets the monthly usage bill more than the build cost" },
  { factor: "Hosting and compliance", effect: "Private deployment, audit needs or regulated data extend the work" },
  { factor: "Monitoring and support", effect: "An ongoing cost, so it belongs in the first budget" },
];

const FAQS = [
  {
    question: "What does an AI agent development company do?",
    answer:
      "It designs, builds, tests and runs software in which an AI model carries out multi-step tasks using your systems. That includes choosing a suitable workflow, connecting tools, setting permissions and approvals, measuring accuracy and monitoring the agent after launch.",
  },
  {
    question: "What is agentic AI development, and how does it differ from building an AI agent?",
    answer:
      "Agentic AI is the general approach: software that plans, acts, checks the result and continues. An AI agent is one working example of it, with a specific job. In practice, agentic AI development means building one or more agents plus the tools, permissions and tests around them. Our [agentic AI page](/technologies/agentic-ai/) explains the components.",
  },
  {
    question: "Should we build a custom agent or use the one in our existing software?",
    answer:
      "Try the built-in agent first if the work stays inside one product, such as your CRM or office suite. Custom development makes sense when the task crosses several systems, follows rules the product cannot express, needs its own controls or is part of what you sell.",
  },
  {
    question: "How much does custom AI agent development cost?",
    answer:
      "It depends mainly on the workflow, the number of systems, the level of risk and the testing required. Ask any provider to separate the build cost from monthly model usage, hosting and support. Our [AI agent cost guide](/cost/ai-agent-cost/) explains the factors, and you can [contact us](/contact) for a free written quote.",
  },
  {
    question: "How long does it take to build an AI agent?",
    answer:
      "A read-only agent on one clean data source is far quicker than one that changes records in several systems. Waiting for system access, sample cases and security review often takes longer than people expect. Your written quote includes milestones and an expected timeline.",
  },
  {
    question: "Can an AI agent work without human supervision?",
    answer:
      "For some low-risk, reversible tasks, yes, once testing supports it. It should still be monitored. Payments, contracts, medical or legal decisions and permanent deletions should keep a human approval step, because someone must remain accountable.",
  },
  {
    question: "What happens when the agent makes a mistake?",
    answer:
      "Mistakes will happen, so the design limits the damage. Code checks block invalid actions, risky ones wait for approval and every step is logged. Where an action can be reversed, we plan how. The case is then added to the test set so the same failure is caught in future.",
  },
  {
    question: "Will our data train AI models, and can the agent run in our own environment?",
    answer:
      "Training and retention terms depend on the provider, product and plan, so we review them with you before any real data is used. If data may not leave your environment, a self-hosted open-weight model is an option. It needs its own hardware and upkeep, and it has to pass the same tests on your cases.",
  },
  {
    question: "Can AI agents be used with regulated data, such as health records?",
    answer:
      "Often, but the rules shape the design. Under HIPAA, for example, vendors that handle patient data for you, including model and hosting providers, generally need a business associate agreement. We plan data location, access, retention and audit logs early, and your compliance team should approve the design before real data is used.",
  },
  {
    question: "Which AI agent framework should we choose?",
    answer:
      "No framework is best for every project. A short task may need none. LangGraph suits long workflows with saved progress and approvals. Teams built on Microsoft technology may prefer Microsoft Agent Framework, the successor to Semantic Kernel and AutoGen. Keep business rules outside the framework so that you can change it later.",
  },
  {
    question: "Can an agent work with an old system that has no API?",
    answer:
      "Often. We can place a small API in front of the system, use scheduled file exchange or read from a database copy. Controlling the screen like a human user is possible but breaks more easily, so we treat it as a last resort.",
  },
  {
    question: "What do you need from us to start?",
    answer:
      "Someone who knows the workflow well, a set of real past cases with the correct outcome, access to test versions of the systems involved and a person who can decide which actions need approval.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "AI application development", href: AI_APPS_PATH },
  { label: "Generative AI development", href: GENAI_PATH },
  { label: "Machine learning development", href: ML_PATH },
  { label: "Chatbot development", href: CHATBOT_PATH },
  { label: "AI-powered process automation", href: AUTOMATION_PATH },
  { label: "Natural language processing", href: "/technologies/nlp/" },
  { label: "Cybersecurity services", href: "/services/cybersecurity-services/" },
  { label: "Data engineering", href: "/services/data-engineering/" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "AI agent use cases by department", href: USE_CASES_PATH },
  { label: "AI agents vs RPA", href: "/resources/ai-development/ai-agents-vs-rpa/" },
  { label: "Designing human approval", href: "/resources/ai-development/human-in-the-loop-ai/" },
  { label: "AI security and prompt injection", href: "/resources/ai-development/ai-application-security-prompt-injection/" },
  { label: "Enterprise AI governance", href: "/resources/ai-development/enterprise-ai-governance/" },
  { label: "AI readiness assessment", href: "/resources/ai-development/ai-readiness-assessment/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const aiAgentDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(AI_AGENT_DEVELOPMENT_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(AI_AGENT_DEVELOPMENT_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
  },
  // No `images` here: app/…/ai-agent-development/opengraph-image.tsx supplies the
  // share image, and an explicit `images` value would override that file.
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

function JsonLd() {
  const url = canonicalUrl(AI_AGENT_DEVELOPMENT_PATH);
  // No FAQPage (Google stopped showing FAQ rich results in May 2026) and no
  // rating markup (no verified review source).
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
        name: "AI Agent Development",
        alternateName: "Custom AI agent development",
        serviceType: "AI agent development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "AI, Data & Cloud Development Services", url: canonicalUrl(PILLAR_PATH) },
          { "@type": "Service", name: "AI Application Development", url: canonicalUrl(AI_APPS_PATH) },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "AI agent development services",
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

function LinkedList({ items }: { items: LinkItem[] }) {
  return (
    <>
      {items.map((t, i) => (
        <span key={t.href}>
          {i > 0 && ", "}
          <A href={t.href}>{t.label}</A>
        </span>
      ))}
    </>
  );
}

/** Layer diagram in plain HTML, so the text is readable, crawlable and responsive. */
function ArchitectureDiagram() {
  return (
    <figure className="mt-12 rounded-2xl border border-white/10 bg-[#0a0b0d] p-5 md:p-7">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <ol className="space-y-2">
          {LAYERS.map((layer, i) => (
            <li key={layer.name} className="grid gap-1 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 sm:grid-cols-[11rem_1fr] sm:gap-5">
              <span className="flex items-baseline gap-3 font-medium text-white/90">
                <span aria-hidden="true" className="font-mono text-xs text-cyan-200">{i + 1}</span>
                {layer.name}
              </span>
              <span className="text-sm leading-relaxed text-white/65">{layer.text}</span>
            </li>
          ))}
        </ol>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
          <div className="rounded-xl border border-cyan-400/25 bg-cyan-400/[0.05] p-5">
            <p className="font-medium text-cyan-100">Permissions and guardrails</p>
            <p className="mt-2 text-sm leading-relaxed text-white/65">Enforced in code, outside the model. Includes identity, limits, approvals and the stop switch.</p>
          </div>
          <div className="rounded-xl border border-cyan-400/25 bg-cyan-400/[0.05] p-5">
            <p className="font-medium text-cyan-100">Evaluation and observability</p>
            <p className="mt-2 text-sm leading-relaxed text-white/65">Every step is traced. Tests run before each release, and live results are reviewed.</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-5 text-sm text-white/60">
        Production AI agent architecture: seven layers, with control and measurement across all of them.
      </figcaption>
    </figure>
  );
}

export function AiAgentDevelopmentPage() {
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
              <p className={s.eyebrow}>AI agent development services</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.2rem]">
                {H1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                ClickMasters builds AI agents for US businesses that want routine work finished, not just
                discussed. They read requests, look up records in your CRM, ERP and documents, and complete
                or prepare the next step in support, sales, finance and operations. Because an agent can
                change real data, we design its limits, approvals and tests as carefully as its abilities.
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
                <a href="#fit" className={s.ctaSecondary}>
                  Check If You Need an Agent
                </a>
              </div>
              <p className="mt-6 text-xs text-white/60">
                Last updated <time dateTime={LAST_UPDATED}>January 1, 2027</time>
              </p>
            </div>

            <HeroFormCard
              formId="ai_agent_development_hero"
              title="Tell us about the work"
              messageLabel="Which task should the agent handle?"
              messagePlaceholder="What happens today, which systems are involved, and roughly how often..."
            />
          </div>
        </div>
      </section>

      {/* Body */}
      <div className={`${wrap} xl:grid xl:grid-cols-[minmax(0,1fr)_15rem] xl:gap-12`}>
        <aside className="hidden pt-20 xl:order-2 xl:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 [scrollbar-width:thin]">
            <OnThisPage items={TOC} cta={{ label: "Discuss your project", href: "#estimate" }} />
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

          <Section id="fit">
            <Header
              id="fit-heading"
              copy={{
                kicker: "Start here",
                title: "Do you need an AI agent, or something simpler?",
                lead: "An AI agent is software in which a model decides the next step toward a goal and uses tools to carry it out. That flexibility costs more to run and test than fixed rules, so it should earn its place.",
              }}
            />
            <DataTable
              caption="AI agents compared with other approaches"
              head={["Approach", "Who decides the next step", "Choose it when"]}
              rows={FIT.map((r) => ({ key: r.option, cells: [r.link ? <A key="link" href={r.link}>{r.option}</A> : r.option, r.decides, r.choose] }))}
            />
            <p className="mt-8 max-w-3xl leading-relaxed text-white/65">
              These approaches overlap. A chatbot can hand a case to an agent, and a good agent relies on
              integrations and fixed rules for every step that does not need judgment.{" "}
              <Ext href="https://www.anthropic.com/engineering/building-effective-agents">Anthropic</Ext> and{" "}
              <Ext href="https://learn.microsoft.com/en-us/agent-framework/overview/">Microsoft</Ext> give
              developers the same advice: use the simplest design that works. We follow it, even when that
              means a smaller project.
            </p>
          </Section>

          <Section id="services">
            <Header
              id="services-heading"
              copy={{
                kicker: "What we do",
                title: "Our AI agent development services",
                lead: (
                  <>
                    Start with advice, a single agent or one you already have that needs repair. All of it
                    belongs to our wider <A href={PILLAR_PATH}>AI, data and cloud practice</A>.
                  </>
                ),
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

          <Section id="agent-types">
            <Header
              id="agent-types-heading"
              copy={{
                kicker: "Use cases",
                title: "Types of AI agents we can build",
                lead: "Good first candidates share three traits: the work arrives often, each case differs a little and mistakes can be undone. These are typical examples, not a list of client projects.",
              }}
            />
            <DataTable
              caption="Types of AI agents, the systems they use and where a person usually approves"
              head={["Agent", "What it does", "Systems it uses", "Usually needs approval"]}
              rows={AGENT_TYPES.map((r) => ({ key: r.type, cells: [r.type, r.does, r.systems, r.approval] }))}
            />
            <p className="mt-8 max-w-3xl leading-relaxed text-white/65">
              Still deciding where to begin? Our guide to <A href={USE_CASES_PATH}>AI agents by department</A>{" "}
              covers the options for each team.
            </p>
          </Section>

          <Section id="business-case">
            <Header
              id="business-case-heading"
              copy={{
                kicker: "Business case",
                title: "Is an AI agent worth it? How to estimate the return",
                lead: "Four figures give you a first answer before you pay for a build. A pilot then replaces the estimates with measurements.",
              }}
            />
            <DataTable
              caption="Figures needed to estimate the return on an AI agent"
              head={["Figure", "Where it comes from", "Common mistake"]}
              rows={BUSINESS_CASE.map((r) => ({ key: r.figure, cells: [r.figure, r.source, r.mistake] }))}
            />
            <div className={`${s.cardBase} mt-8 p-6 md:p-7`}>
              <h3 className="text-lg font-medium tracking-tight">A worked example with assumed numbers</h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-white/65">
                A team handles 2,000 requests a month at 8 minutes each. Suppose a pilot shows the agent
                finishing half of them correctly. That frees about 133 hours. Staff check one in ten of those
                at 3 minutes each, which takes back 5 hours and leaves 128. At an assumed labor cost of $30 an
                hour, that is about $3,850 a month. Against it, set the running costs, the build and the time
                spent correcting any wrong results.
              </p>
              <p className="mt-3 max-w-3xl leading-relaxed text-white/65">
                Change the finished share from half to a fifth and the saving falls to about $1,540. That one
                figure usually decides the case, which is why we pilot before the full build.
              </p>
            </div>
            <p className="mt-8 max-w-3xl leading-relaxed text-white/65">
              Faster replies and fewer errors can matter more than hours, so agree how to measure them too.
              We would advise against an agent when cases are few, when nobody can say what a correct
              outcome looks like, or when a single wrong action cannot be reversed or approved first.
            </p>
            <InlineCta
              label={CTA_LABEL}
              text="Have a workflow in mind? Describe it in a few sentences and we will tell you whether an agent suits it."
            />
          </Section>

          <Section id="how-it-works">
            <Header
              id="how-it-works-heading"
              copy={{
                kicker: "Inside a run",
                title: "How an AI agent works, step by step",
                lead: "A refund request shows the cycle. The model reasons and asks; ordinary software checks and acts. This is an illustration, not client data.",
              }}
            />
            <ol className="mt-12 space-y-3">
              {LIFECYCLE.map((l, i) => (
                <li key={l.step} className={`${s.cardBase} grid gap-2 p-5 md:grid-cols-[12rem_1fr_11rem] md:gap-6`}>
                  <h3 className="flex items-baseline gap-3 font-medium text-white/90">
                    <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                    {l.step}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/65">{l.text}</p>
                  <p className="text-sm text-white/75">
                    <span className="text-white/60">Handled by: </span>
                    {l.who}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-8 max-w-3xl leading-relaxed text-white/65">
              Steps three to six repeat until the task is done or a limit is reached. The split matters for
              safety: with standard{" "}
              <Ext href="https://developers.openai.com/api/docs/guides/function-calling">function calling</Ext>,
              the model returns the name and inputs of a tool, and your application decides whether to run it.
            </p>
          </Section>

          <Section id="architecture">
            <Header
              id="architecture-heading"
              copy={{
                kicker: "Architecture",
                title: "What a production AI agent is made of",
                lead: "The model is one part. Most of what makes an agent dependable sits around it, in layers that can be tested and replaced separately.",
              }}
            />
            <ArchitectureDiagram />
            <p className="mt-8 max-w-3xl leading-relaxed text-white/65">
              Keeping model access in one layer lets you compare or change providers without rewriting the
              product. Simple steps can also go to a smaller, cheaper model. Routing between models adds
              testing work, so we introduce it when volume or quality justifies it.
            </p>
          </Section>

          <Section id="single-vs-multi">
            <Header
              id="single-vs-multi-heading"
              copy={{
                kicker: "Design choice",
                title: "Single-agent vs multi-agent systems",
                lead: "More agents do not make a system smarter by default. They divide work, and every division needs coordination.",
              }}
            />
            <DataTable
              caption="Single-agent and multi-agent systems compared"
              head={["Topic", "Single agent", "Multiple agents"]}
              rows={SINGLE_MULTI.map((r) => ({ key: r.topic, cells: [r.topic, r.single, r.multi] }))}
            />
            <p className="mt-8 max-w-3xl leading-relaxed text-white/65">
              We usually begin with one agent and split it when tests show a reason. Cost is part of that
              decision: Anthropic reported that its own{" "}
              <Ext href="https://www.anthropic.com/engineering/multi-agent-research-system">multi-agent research system</Ext>{" "}
              used about 15 times as many tokens as a chat, against about 4 times for a single agent. That
              can be worthwhile for valuable research and wasteful for routine tickets. Our guide to{" "}
              <A href="/resources/ai-development/multi-agent-systems-orchestration/">multi-agent orchestration</A>{" "}
              covers the patterns.
            </p>
          </Section>

          <Section id="integration">
            <Header
              id="integration-heading"
              copy={{
                kicker: "Enterprise integration",
                title: "Connecting AI agents to your CRM, ERP and internal systems",
                lead: "Enterprise AI agent development is largely integration work. An agent should reach each system through a narrow tool, never through a general administrator account.",
              }}
            />
            <DataTable
              caption="Systems AI agents connect to, typical use and access boundaries"
              head={["System", "What the agent can do", "Typical boundary", "Learn more"]}
              rows={INTEGRATIONS.map((r) => ({ key: r.system, cells: [r.system, r.use, r.boundary, <LinkedList key="links" items={r.links} />] }))}
            />
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Named products are examples, not partnerships. What is possible depends on your edition and
              plan, so we check that first.
            </p>
            <p className="mt-8 max-w-3xl leading-relaxed text-white/65">
              Where possible, the agent uses the access of the person it is helping, through your existing
              sign-in. An employee who cannot open payroll records cannot reach them by asking the agent
              either. When several AI applications need the same tools, we can publish them once through the{" "}
              <Ext href="https://modelcontextprotocol.io/docs/getting-started/intro">Model Context Protocol</Ext>,
              an open standard for connecting AI applications to external systems.
            </p>
          </Section>

          <Section id="knowledge">
            <Header
              id="knowledge-heading"
              copy={{
                kicker: "Knowledge and memory",
                title: "RAG, memory and live data: what your agent needs",
                lead: "These terms are often sold as a package. They solve different problems, and many agents need only one or two.",
              }}
            />
            <DataTable
              caption="Ways an AI agent gets information"
              head={["Source", "What it is", "Useful when", "Unnecessary when"]}
              rows={KNOWLEDGE.map((r) => ({ key: r.kind, cells: [r.kind, r.what, r.use, r.skip] }))}
            />
            <p className="mt-8 max-w-3xl leading-relaxed text-white/65">
              When <A href="/technologies/rag/">retrieval-augmented generation</A> is the right choice,
              quality depends on the search. We combine meaning-based and keyword search where exact codes or
              names matter, filter by date, department and permission, remove outdated versions and show the
              source of each answer. Retrieval is tested separately, because a good model cannot correct a
              document it never received.
            </p>
          </Section>

          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Security and governance",
                title: "How we control what an AI agent can do",
                lead: "A written instruction such as “never refund more than $100” is a request to the model. A limit in the payment code is a control. We use instructions for guidance and code for safety.",
              }}
            />
            <h3 className="mt-12 text-lg font-medium tracking-tight">Example: permissions for a support agent</h3>
            <DataTable
              caption="Example permission table for a customer support agent"
              head={["Action", "Permission", "How it is enforced"]}
              rows={PERMISSIONS.map((r) => ({ key: r.action, cells: [r.action, r.level, r.enforced] }))}
            />
            <h3 className="mt-14 text-lg font-medium tracking-tight">Main risks and how we reduce them</h3>
            <DataTable
              caption="AI agent security risks and controls"
              head={["Risk", "What it looks like", "Control"]}
              rows={RISKS.map((r) => ({ key: r.risk, cells: [r.risk, r.example, r.control] }))}
            />
            <p className="mt-8 max-w-3xl leading-relaxed text-white/65">
              Be careful with anyone who promises to eliminate prompt injection.{" "}
              <Ext href="https://genai.owasp.org/llmrisk/llm01-prompt-injection/">OWASP</Ext> says it is
              unclear whether a fool-proof prevention exists, so we assume the model can be misled and limit
              the consequences. OWASP’s{" "}
              <Ext href="https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/">Top 10 for Agentic Applications</Ext>{" "}
              is a useful checklist for your security team, and the voluntary{" "}
              <Ext href="https://www.nist.gov/itl/ai-risk-management-framework">NIST AI Risk Management Framework</Ext>{" "}
              helps structure ownership and review. Every agent should have a named owner, an audit log and
              someone who can switch it off.
            </p>
            <InlineCta
              label="Discuss Agent Security"
              text="Worried about giving software this much access? Bring your security lead to the first call and we will work through the permissions together."
            />
          </Section>

          <Section id="evaluation">
            <Header
              id="evaluation-heading"
              copy={{
                kicker: "Testing and evaluation",
                title: "How we test an AI agent before you rely on it",
                lead: "A good demonstration proves that an agent can succeed once. Evaluation shows how often it succeeds, and what happens when it does not.",
              }}
            />
            <DataTable
              caption="What we measure when evaluating an AI agent"
              head={["Measure", "Question it answers", "How we test it"]}
              rows={EVALUATION.map((r) => ({ key: r.measure, cells: [r.measure, r.question, r.method] }))}
            />
            <p className="mt-8 max-w-3xl leading-relaxed text-white/65">
              Repeated runs matter because models do not answer identically each time. An agent that succeeds
              on 75% of attempts will pass three attempts in a row only about 42% of the time, a point made in{" "}
              <Ext href="https://www.anthropic.com/research/demystifying-evals-for-ai-agents">Anthropic’s guide to agent evaluation</Ext>.
              The same guide suggests starting with 20 to 50 tasks taken from real failures, which is a
              manageable set for most teams to collect. You agree the pass mark for each action before launch,
              and the same tests run again after every change. Our{" "}
              <A href="/services/qa-software-testing/">software testing</A> work covers the application around
              the agent.
            </p>
          </Section>

          <Section id="agentops">
            <Header
              id="agentops-heading"
              copy={{
                kicker: "After launch",
                title: "AI agent deployment and AgentOps",
                lead: "AgentOps is the routine work of running agents in production: releasing changes safely, watching behavior and cost, and correcting problems. We plan it before launch.",
              }}
            />
            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              {AGENTOPS.map((r) => (
                <div key={r.title} className={`${s.cardBase} p-6`}>
                  <h3 className="font-medium text-white/90">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{r.text}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we work",
                title: "Our AI agent development process",
                lead: (
                  <>
                    Eight stages, with a clear point to stop after the second and the fourth. You approve scope
                    and milestones before the build. More on <A href="/process">how we run projects</A>.
                  </>
                ),
              }}
            />
            <ol className="mt-14 grid gap-5 md:grid-cols-2">
              {PROCESS.map((p, i) => (
                <li key={p.title} className={`${s.cardBase} flex flex-col p-6 md:p-7`}>
                  <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-xl font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{p.text}</p>
                  <p className="mt-auto pt-4 text-sm text-white/75">
                    <span className="text-white/60">Result: </span>
                    {p.output}
                  </p>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="technology">
            <Header
              id="technology-heading"
              copy={{
                kicker: "Technology",
                title: "Models, frameworks and infrastructure we use",
                lead: "We choose tools after the workflow is understood, and fit them to your existing stack where we can.",
              }}
            />
            <DataTable
              caption="Technologies used for AI agent development, by role"
              head={["Role", "Technologies", "How we choose"]}
              rows={TECHNOLOGY.map((r) => ({ key: r.role, cells: [r.role, <LinkedList key="items" items={r.items} />, r.when] }))}
            />
          </Section>

          <Section id="choosing">
            <Header
              id="choosing-heading"
              copy={{
                kicker: "Buyer checklist",
                title: "How to choose an AI agent development company",
                lead: "Most providers can show a working demo. These six questions show who can run an agent safely in your business. Ask them of us too.",
              }}
            />
            <DataTable
              caption="Questions to ask an AI agent development company"
              head={["Ask", "A good answer", "A warning sign"]}
              rows={CHOOSING.map((r) => ({ key: r.ask, cells: [r.ask, r.good, r.warning] }))}
            />
          </Section>

          <Section id="why-us">
            <Header
              id="why-us-heading"
              copy={{
                kicker: "Why ClickMasters",
                title: "Why choose ClickMasters to build your AI agent",
                lead: "You are trusting a partner with access to your systems. This is how we work. IP assignment and confidentiality are written into the contract.",
              }}
            />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_US.map((w) => (
                <li key={w.title} className={`${s.cardBase} p-6`}>
                  <h3 className="text-lg font-medium tracking-tight">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{w.text}</p>
                </li>
              ))}
            </ul>
            <h3 className="mt-14 text-lg font-medium tracking-tight">Related projects</h3>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {RELATED_PROJECTS.map((p) => (
                <article key={p.link.href} className={`${s.cardBase} flex flex-col p-6 md:p-7`}>
                  <p className="text-xs font-medium text-cyan-200">{p.sector}</p>
                  <h4 className="mt-2 text-xl font-medium tracking-tight">{p.title}</h4>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{p.text}</p>
                  <p className="mt-auto pt-4 text-sm">
                    <A href={p.link.href}>{p.link.label}</A>
                  </p>
                </article>
              ))}
            </div>
          </Section>

          <Section id="estimate">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300/80">
                  <span className="font-mono tracking-normal text-white/60">{String(TOC.findIndex((t) => t.id === "estimate") + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-cyan-300/40" />
                  Cost and next step
                </p>
                <h2 id="estimate-heading" className={h2Class}>
                  What affects the cost and timeline of your agent
                </h2>
                <p className={s.lead}>
                  Two agents with the same description can be very different projects, so we quote after
                  understanding the workflow. You can ask for a quote at any of three scopes.
                </p>
                <ol className="mt-8 space-y-3">
                  {SCOPES.map((x) => (
                    <li key={x.name} className="rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4">
                      <h3 className="text-sm font-medium text-white/90">{x.name}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/65">{x.text}</p>
                    </li>
                  ))}
                </ol>
                <h3 className="mt-10 text-lg font-medium tracking-tight">What moves the price and timeline</h3>
                <dl className="mt-5 space-y-4">
                  {COST_DRIVERS.map((c) => (
                    <div key={c.factor} className="border-l border-cyan-300/30 pl-4">
                      <dt className="text-sm font-medium text-white/85">{c.factor}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-white/65">{c.effect}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className={`${s.cardBase} self-start p-6 md:p-8`}>
                <h3 className="text-xl font-medium tracking-tight">Discuss your AI agent project</h3>
                <p className="mb-6 mt-2 text-sm leading-relaxed text-white/65">
                  Describe the task, the systems involved and how often it happens. We aim to reply within{" "}
                  {REPLY_TIME_HOURS} hours with questions. Once the scope is clear, you receive a free written
                  quote with what is included, the milestones and an expected timeline.
                </p>
                <ContactForm
                  compact
                  formId="ai_agent_development_project"
                  messageLabel="Which task should the agent handle?"
                  messagePlaceholder="What happens today, which systems are involved, and roughly how often..."
                />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  Please do not send passwords, API keys or customer records through this form. We use your
                  details to respond to your inquiry; see our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "AI agent development FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related services" items={RELATED_SERVICES} />
              <LinkList title="Guides for planning an agent" items={RELATED_GUIDES} />
            </div>
            <Link href={PILLAR_PATH} className={`${s.cardBase} group mt-6 flex items-center justify-between gap-4 p-6`}>
              <span>
                <span className="block text-xs uppercase tracking-[0.3em] text-white/60">Part of our practice</span>
                <span className="mt-2 block text-xl font-medium tracking-tight group-hover:text-cyan-100">
                  AI, Data &amp; Cloud Development overview
                </span>
                <span className="mt-1 block text-sm text-white/60">Compare every AI, data and cloud service in one place.</span>
              </span>
              <Activity aria-hidden="true" className="h-6 w-6 shrink-0 text-cyan-300" />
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
              Start with one workflow
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Pick a task your team repeats every week and tell us where it slows down. We will give you a
              straight answer on whether an agent is the right way to fix it.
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

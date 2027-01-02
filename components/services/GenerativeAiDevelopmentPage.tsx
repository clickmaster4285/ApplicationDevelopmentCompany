// Generative AI Development service page (/ai-data-cloud-development/generative-ai-development).
// Supporting page of the AI, Data & Cloud pillar; moved from
// /services/generative-ai-development (301 in next.config.ts).
// See docs/SEO-GENERATIVE-AI-DEVELOPMENT-2027-01.md.
//
// Keyword ownership:
// - this page:  "generative AI development company" (+ generative AI development services,
//               custom and enterprise generative AI development, LLM integration, LLM
//               application development, generative AI consulting). Angle: how a model becomes
//               dependable software that uses company data.
// - /ai-data-cloud-development/ai-agent-development: agents, agentic AI, tool-using workflows.
// - /technologies/rag: "RAG development services"; here RAG is one part of the application.
// - /solutions/document-processing: document extraction; /technologies/nlp: NLP.
// - chatbot, machine learning and AI application pages own their own service terms.
// - /cost/rag-implementation-cost and /cost/ai-application-development-cost: cost terms.
//
// Claims policy: no prices, durations, client counts, results or certifications.
// Commitments (IP, secrets, NDAs) come from content/about.ts; case-study facts are
// features from content/case-studies.ts, never result figures. Worked examples are
// labelled as assumed numbers.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Activity,
  AppWindow,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Compass,
  FileText,
  LibraryBig,
  MessageSquareText,
  Plug,
  Sparkles,
} from "lucide-react";
import { canonicalUrl } from "@/lib/site";
import { REPLY_TIME_HOURS } from "@/lib/company";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ContactForm } from "@/app/contact/contact-form";
import { OnThisPage, type TocItem } from "./OnThisPage";
import { DataTable, Ext, Header as SectionHeader, InlineCta, LinkedList, Section, h2Class, wrap } from "./ServicePageParts";
import { A, Bullets, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const GENERATIVE_AI_DEVELOPMENT_PATH = "/ai-data-cloud-development/generative-ai-development";
const PILLAR_PATH = "/ai-data-cloud-development";
const AGENTS_PATH = "/ai-data-cloud-development/ai-agent-development";
const AI_APPS_PATH = "/services/ai-application-development/";
const ML_PATH = "/ai-data-cloud-development/machine-learning-development";
const CHATBOT_PATH = "/services/chatbot-development/";
const NLP_PATH = "/technologies/nlp/";
const AUTOMATION_PATH = "/ai-data-cloud-development/ai-automation-development";
const WORKFLOW_PATH = "/solutions/workflow-automation/";
const API_PATH = "/web-development/api-development";
const RAG_PATH = "/technologies/rag/";

const TITLE = "Generative AI Development Company & Services | ClickMasters";
const DESCRIPTION =
  "Custom generative AI development for US businesses: LLM integration, RAG, copilots and document AI, built into your software and tested on your own data.";
const H1 = "Generative AI Development Company for Custom LLM Applications";
const CTA_LABEL = "Discuss Your Generative AI Project";
const LAST_UPDATED = "2027-01-01";

const TOC: TocItem[] = [
  { id: "services", label: "Development services" },
  { id: "applications", label: "What you can build" },
  { id: "fit", label: "Is it the right fit?" },
  { id: "how-it-works", label: "How it works" },
  { id: "models", label: "LLM integration" },
  { id: "rag", label: "RAG and company data" },
  { id: "approach", label: "RAG vs fine-tuning" },
  { id: "formats", label: "Copilots and documents" },
  { id: "integration", label: "System integration" },
  { id: "security", label: "Security" },
  { id: "evaluation", label: "Testing" },
  { id: "operations", label: "LLMOps" },
  { id: "process", label: "Process" },
  { id: "cost", label: "Cost" },
  { id: "technology", label: "Technology" },
  { id: "choosing", label: "Choosing a company" },
  { id: "estimate", label: "Start a project" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "AI, Data & Cloud Development", path: PILLAR_PATH },
  { name: "Generative AI Development", path: GENERATIVE_AI_DEVELOPMENT_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader toc={TOC} {...props} />;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const HERO_POINTS = [
  "Answers drawn from content you approve, with sources people can open",
  "Access that follows the permissions your users already have",
  "Quality measured on your own cases before launch",
];

const SERVICES: { icon: typeof Plug; title: string; body: ReactNode; deliverables: string[] }[] = [
  {
    icon: Compass,
    title: "Generative AI consulting",
    body: "We review the work you want to improve, the data behind it and the cost of a wrong answer. You learn whether to build, buy or leave it alone.",
    deliverables: ["Shortlist of use cases, ranked by value and risk", "Data and access review", "Written recommendation you can use elsewhere"],
  },
  {
    icon: AppWindow,
    title: "Custom LLM application development",
    body: (
      <>
        A complete product around the model: interface, <A href="/web-development/backend-development">backend</A>,
        user accounts, data and monitoring. It can be an internal tool or a product you sell.
      </>
    ),
    deliverables: ["Working application, not only a prompt", "Source code in your repository", "Quality tests you can rerun yourself"],
  },
  {
    icon: Plug,
    title: "LLM integration for existing software",
    body: "Search, summaries, drafting or data extraction added to the software you already run, through a separate service that leaves the rest of the system alone.",
    deliverables: ["AI service with a documented API", "Usage limits and cost tracking", "A switch to turn the feature off"],
  },
  {
    icon: LibraryBig,
    title: "Enterprise knowledge systems",
    body: "One place to ask questions across policies, manuals, contracts and tickets. Each person sees answers only from documents they are allowed to open.",
    deliverables: ["Search across agreed sources", "Links to the original passages", "Automatic updates when documents change"],
  },
  {
    icon: MessageSquareText,
    title: "AI assistants and copilots",
    body: "Help inside the screen where the work happens: a summary of the account, a first draft of the reply, a suggested next step. The user decides what to keep.",
    deliverables: ["Assistant inside your product or portal", "Editing and approval built in", "Record of accepted and rejected suggestions"],
  },
  {
    icon: FileText,
    title: "Document and multimodal applications",
    body: "Software that reads contracts, forms, scans, images or recordings and turns them into checked, structured information.",
    deliverables: ["Extraction into fields you define", "Validation against your records", "Review queue for uncertain cases"],
  },
];

const APPLICATIONS: { type: string; problem: string; data: string; check: string }[] = [
  { type: "Knowledge assistant", problem: "Staff ask the same questions because answers are spread over many files", data: "Policies, manuals, past tickets", check: "Answers on legal, HR or safety topics" },
  { type: "Intelligent search", problem: "Customers or staff cannot find items unless they know the exact word", data: "Product catalog, help articles, listings", check: "Search quality reports" },
  { type: "Support copilot", problem: "Agents read long histories before they can reply", data: "Tickets, orders, help center", check: "Every reply before it is sent, at first" },
  { type: "Document intelligence", problem: "People retype data from contracts, claims or invoices", data: "Files, scans, business records", check: "Low-confidence fields and high-value records" },
  { type: "Research assistant", problem: "Analysts spend days collecting before they can think", data: "Reports, filings, internal studies", check: "Sources and conclusions" },
  { type: "Content generation", problem: "Product descriptions, proposals or reports follow a pattern but take hours", data: "Product data, templates, brand rules", check: "Everything that will be published" },
  { type: "Data analysis assistant", problem: "Business users wait for someone to write a query", data: "Approved database views, metric definitions", check: "Figures used in decisions or reports" },
  { type: "AI features in a SaaS product", problem: "Customers want summaries, drafts or answers inside your product", data: "Each customer’s own data, kept apart", check: "Your customer, with clear labels on AI output" },
];

const FIT: { option: string; link?: string; request: string; why: string }[] = [
  { option: "Generative AI application", request: "“Read these 40 pages and draft the summary.”", why: "The result is new text, an answer or extracted information that a person or system then uses" },
  { option: "AI agent", link: AGENTS_PATH, request: "“Handle this refund from start to finish.”", why: "The software must choose steps and act in other systems by itself" },
  { option: "Chatbot", link: CHATBOT_PATH, request: "“Answer our website visitors day and night.”", why: "The conversation is the product, with channels, intents and handover to staff" },
  { option: "Machine learning model", link: ML_PATH, request: "“Which customers will leave next month?”", why: "You need a forecast, score or category learned from your history" },
  { option: "Natural language processing", link: NLP_PATH, request: "“Sort 50,000 emails into six categories.”", why: "The task is narrow and fixed, so a smaller model can be cheaper and easier to test" },
  { option: "Rule-based automation", link: WORKFLOW_PATH, request: "“Copy approved orders into the ERP.”", why: "Inputs are structured and the rules are known" },
  { option: "Ready-made AI tool", request: "“Help staff write emails and meeting notes.”", why: "The need is general, and a subscription covers it without a project" },
];

const FLOW: { step: string; does: string; example: string }[] = [
  { step: "User input", does: "A person asks a question, uploads a file or presses a button.", example: "An account manager asks: “Can this customer leave early, and what would they owe?”" },
  { step: "Application and backend", does: "Ordinary software checks who is asking and what they may see.", example: "The manager may open this customer’s contract, but not other regions’." },
  { step: "Retrieval and tools", does: "The backend searches documents and looks up exact facts in your systems.", example: "It finds the termination clause and a later amendment, and reads the monthly fee from billing." },
  { step: "Context", does: "Instructions, the question and the selected material are put together for the model.", example: "The amendment is marked as newer, so it takes priority over the original clause." },
  { step: "Model", does: "The language model reads that material and writes a response. It has no other view of your systems.", example: "It explains the notice period and states which passage it used." },
  { step: "Output validation", does: "Code checks the response before anyone sees it.", example: "The quoted passage exists in the contract, and the amount owed is calculated in code, not by the model." },
  { step: "Response", does: "The user sees the answer with its sources, or a clear statement that nothing was found.", example: "The manager opens the clause in one click and confirms it." },
  { step: "Evaluation and monitoring", does: "Versions, sources, time, cost and feedback are recorded.", example: "A wrong answer becomes a new test case." },
];

const HOSTING: { option: string; get: string; take: string; suits: string }[] = [
  { option: "Model provider’s API", get: "New models quickly, and no servers to run", take: "Provider limits, prices, data terms and retirement dates", suits: "Most first projects" },
  { option: "Models through your cloud provider", get: "Access, billing and network rules you already manage", take: "A model choice that varies by region and may arrive later", suits: "Companies with approved cloud controls" },
  { option: "Open-weight model you host", get: "Control over where data is processed and when the model changes", take: "Hardware, security updates, scaling and people to run it", suits: "Strict data location rules, or steady high volume" },
];

const LLM_ENGINEERING: { title: string; text: ReactNode }[] = [
  { title: "One layer for model calls", text: "Your product calls our AI service, and the service calls the model. Changing provider then means retesting, not rewriting the product." },
  { title: "Structured outputs", text: <>When another system needs the result, the model fills a fixed schema. The schema controls the shape only, so code still has to check the values, as <Ext href="https://developers.openai.com/api/docs/guides/structured-outputs">OpenAI’s guide</Ext> explains.</> },
  { title: "Function calling", text: "The model can ask for a lookup, such as an order status. Your backend decides whether to run it and returns the result." },
  { title: "Limits and failures", text: "Providers limit traffic and sometimes fail. We add time limits, retries with increasing waits, queues and, where it is worth testing, a second model." },
  { title: "Streaming and context", text: "Long answers can appear as they are written, so people wait less. Conversation history is trimmed or summarized, because more text adds cost and can hide what matters." },
  { title: "Model retirement", text: <>Hosted models do not last forever. OpenAI, for example, normally gives <Ext href="https://developers.openai.com/api/docs/deprecations">at least six months’ notice</Ext> for generally available models. A test set makes the move a planned job.</> },
];

const RAG_STAGES: { stage: string; does: string; risk: string }[] = [
  { stage: "Collect and read", does: "Connect to each source and extract text, tables and headings, using OCR for scans", risk: "A table loses its columns and every figure in it becomes unreliable" },
  { stage: "Split into passages", does: "Cut documents at natural points such as clauses or sections", risk: "A rule is separated from its exception" },
  { stage: "Label and index", does: "Record the date, version and who may see it. Store each passage for keyword search and as an embedding, a numeric form that lets software search by meaning", risk: "An old policy looks as valid as the current one" },
  { stage: "Search, filter and rank", does: "Search only documents this user may open, then keep the best few passages (re-ranking)", risk: "The model reads something the user may not see, or ten weak passages instead of two good ones" },
  { stage: "Answer with sources", does: "Write from the passages, link each source, or say that nothing was found", risk: "A fluent answer hides the fact that the search failed" },
];

const APPROACHES: { question: string; prompt: ReactNode; rag: ReactNode; tune: ReactNode }[] = [
  { question: "What it changes", prompt: "The instructions and examples the model sees", rag: "The information the model sees for each question", tune: "How the model itself behaves" },
  { question: "Useful for", prompt: "Clear tasks, tone, format, rules", rag: "Facts that are private, long or often updated", tune: "A consistent style, format or classification that examples in the prompt do not achieve" },
  { question: "Data you need", prompt: "A few good examples", rag: "Clean, current documents with owners", tune: "A curated set of examples, often hundreds or more" },
  { question: "Updating it", prompt: "Edit, test and release", rag: "Update the document and its index", tune: "Prepare data, train and test again" },
  { question: "Effort and cost", prompt: "Lowest to start; long prompts cost more per request", rag: "Search infrastructure and content upkeep", tune: "Training, hosting terms and repeat work when the base model retires" },
  { question: "Main limit", prompt: "Cannot supply facts it was not given", rag: "Only as good as the search and the documents", tune: "Not a dependable way to add current company facts" },
];

const DECISION: { title: string; text: string }[] = [
  { title: "Start with a good prompt and a test set", text: "Without a baseline, nobody can tell whether the next step helped. Sometimes this is enough." },
  { title: "Is information missing?", text: "If the facts are in documents, add retrieval. If they are in a database, look them up directly." },
  { title: "Is the information there but the behavior uneven?", text: "Improve the examples first. If format, tone or classification still varies, consider fine-tuning." },
  { title: "Are both true?", text: "Combine them: retrieval supplies the facts, and a tuned model handles the form. Keep each only if the test results improve." },
];

const INTEGRATIONS: { place: string; links: LinkItem[]; feature: string; access: string }[] = [
  { place: "Web or SaaS product", links: [{ label: "Web applications", href: "/web-development/web-application-development" }], feature: "Search, drafting or summaries inside an existing screen", access: "The product’s own sign-in, with each customer’s data kept apart" },
  { place: "Mobile app", links: [{ label: "Mobile apps", href: "/mobile-app-development" }], feature: "Voice notes, photo capture, short answers on site", access: "Model keys stay on the server, never inside the app" },
  { place: "CRM", links: [{ label: "Salesforce", href: "/platforms/salesforce/" }, { label: "HubSpot", href: "/platforms/hubspot/" }], feature: "Account summaries, call notes, email drafts", access: "Only the records the user can already open" },
  { place: "ERP and databases", links: [{ label: "SAP", href: "/platforms/sap/" }, { label: "Databases", href: "/services/database-development/" }], feature: "Plain-language questions about orders, stock or spend", access: "Read-only, approved views; totals come from the database" },
  { place: "Document platforms", links: [{ label: "Document processing", href: "/solutions/document-processing/" }], feature: "Questions, comparison and extraction across files", access: "Folder and group permissions copied into the search index" },
  { place: "Internal portal or intranet", links: [{ label: "API development", href: API_PATH }], feature: "One assistant for HR, IT and operations questions", access: "Single sign-on and role-based access" },
];

const RISKS: { risk: string; how: string; control: ReactNode }[] = [
  { risk: "Prompt injection", how: "A document or web page contains text written to redirect the model", control: "Treat all retrieved text as untrusted, give the model few abilities and check its output in code" },
  { risk: "Answers that cross permissions", how: "A shared search index returns a passage the user could not open directly", control: <>Permission filters inside the search itself. OWASP also recommends <Ext href="https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/">permission-aware vector stores</Ext></> },
  { risk: "Personal data in prompts and logs", how: "Customer details are copied into a request, then kept in a log", control: "Send only needed fields, mask the rest and set retention periods for prompts and logs" },
  { risk: "Unsafe use of output", how: "Generated HTML, code or a query runs without a check", control: "Handle model output like input from a stranger: validate, escape and restrict it" },
  { risk: "Exposed model keys", how: "A key is placed in a browser, app or repository", control: <>Keys stay on the server in a <A href="/resources/cloud-devops/managing-secrets/">secrets vault</A>, with spending limits</> },
  { risk: "Uncontrolled usage", how: "One user or script sends thousands of long requests", control: "Limits per user and request size, with budget alerts" },
  { risk: "Confident wrong answers", how: "People stop checking because the text reads well", control: "Visible sources, an honest “not found”, and required review where mistakes are costly" },
];

const EVALUATION: { measure: string; question: string; method: string }[] = [
  { measure: "Retrieval", question: "Did the search return the right passage?", method: "Questions paired with the document that answers them" },
  { measure: "Support from sources (groundedness)", question: "Is every statement backed by the passages?", method: "Compare each claim with its source; people review a sample of automated scores" },
  { measure: "Relevance", question: "Does it answer what was asked?", method: "Scoring guide written with your subject experts" },
  { measure: "Source accuracy", question: "Does the link lead to text that says this?", method: "Automatic check that the quoted passage exists" },
  { measure: "Structured output", question: "Are the fields valid and correct?", method: "Field-by-field comparison with known answers" },
  { measure: "Declining", question: "Does it say “not found” when it should?", method: "Questions your documents do not answer" },
  { measure: "Safety", question: "Does it leak data or follow hidden instructions?", method: "Attack examples and accounts with different permissions" },
  { measure: "Speed and cost", question: "Is it fast and affordable at expected volume?", method: "Load tests, and cost per request by feature" },
];

const SCORECARD: { check: string; target: string; result: string; decision: string }[] = [
  { check: "Right passage found", target: "At least 95%", result: "97%", decision: "Pass" },
  { check: "Answer fully supported by its source", target: "At least 95%", result: "91%", decision: "Hold: mixes old and new policy versions" },
  { check: "Says “not found” when it should", target: "At least 90%", result: "94%", decision: "Pass" },
  { check: "Restricted passages shown", target: "None", result: "None", decision: "Pass" },
  { check: "Reply time for 95% of questions", target: "Under 6 seconds", result: "4.8 seconds", decision: "Pass" },
];

const OPERATIONS: { title: string; text: ReactNode }[] = [
  { title: "Versions", text: "Prompts, model, search settings and test results are saved together, so a poor release can be reversed." },
  { title: "Tracing", text: "For any answer, you can see the passages used, the model version, the time and the cost, with personal details hidden." },
  { title: "Content upkeep", text: "Changed and deleted documents update the index. Failed updates raise an alert, because stale answers look normal." },
  { title: "Quality over time", text: "We sample live answers and user feedback. Questions change even when the software does not." },
  { title: "Cost control", text: <>Spend is tracked by feature. Caching, shorter context and smaller models for simple tasks usually come first; see <A href="/resources/ai-development/ai-cost-optimization/">AI cost optimization</A>.</> },
  { title: "Support", text: <>Model upgrades, security updates and new sources can be covered by <A href="/software-development/software-maintenance-support">maintenance and support</A>, or handed to your team with a guide.</> },
];

const PHASES: { title: string; text: string; output: string; slows: string }[] = [
  { title: "Discovery", text: "We define the users, the business problem and one measure of success. We check data quality, permissions and risk, and say so if a simpler tool would do.", output: "Use-case brief, data review and recommendation", slows: "Nobody owns the documents" },
  { title: "Proof of concept", text: "We test the hardest question first, with real data. Two or more models and a simple baseline run against the same cases.", output: "Measured results, running-cost estimate and a go or stop decision", slows: "Waiting for sample cases or data access" },
  { title: "MVP", text: "We design the architecture and build one complete path: interface, backend, retrieval if needed, and the first integration. A small group uses it for real work.", output: "Working application and user feedback", slows: "Too many use cases in the first release" },
  { title: "Production", text: "We add the remaining integrations, limits, monitoring and security tests. The release starts with a small group and widens as results hold.", output: "Live application, test report and operating guide", slows: "Security and compliance review started late" },
  { title: "Optimization", text: "We use live questions to improve search, prompts and cost, and retest whenever a model changes.", output: "Regular review and a ranked list of improvements", slows: "No one assigned to review answers" },
];

const BUILD_COSTS = [
  "Application scope: one feature, or a full product with accounts and administration",
  "Data preparation: scattered, scanned or outdated files take the most work",
  "Retrieval: number of sources, permissions and update speed",
  "Integrations: each system needs access, mapping and error handling",
  "Fine-tuning, if tests justify it: examples, training and repeat testing",
  "Security and evaluation: more for regulated data or public users",
];

const RUN_COSTS = [
  "Model usage, charged by the text sent and returned",
  "Search index, database and hosting",
  "Monitoring, logs and periodic test runs",
  "People who review answers and keep documents current",
  "Maintenance, including moves to newer models",
];

const TECHNOLOGY: { role: string; items: LinkItem[]; when: string }[] = [
  { role: "Language models", items: [{ label: "OpenAI", href: "/technologies/openai/" }, { label: "Anthropic Claude", href: "/technologies/anthropic-claude/" }, { label: "OpenAI, Claude and Gemini compared", href: "/compare/openai-vs-claude-vs-gemini/" }], when: "Results on your cases first, then price, speed and data terms. Open-weight models where hosting rules require them" },
  { role: "Orchestration", items: [{ label: "LangChain", href: "/technologies/langchain/" }, { label: "framework or direct API", href: "/compare/langchain-vs-direct-api/" }], when: "Direct API calls for simple flows; a framework when there are many steps or sources" },
  { role: "Retrieval and data", items: [{ label: "RAG", href: RAG_PATH }, { label: "Vector databases", href: "/technologies/vector-databases/" }, { label: "PostgreSQL", href: "/technologies/postgresql/" }], when: "PostgreSQL can store embeddings through its pgvector extension, which avoids a new system; very large collections may need a dedicated store" },
  { role: "Application", items: [{ label: "Python", href: "/technologies/python/" }, { label: "FastAPI", href: "/technologies/fastapi/" }, { label: "Node.js", href: "/technologies/nodejs/" }, { label: "React", href: "/technologies/react/" }], when: "The languages your product already uses, with Python for data and evaluation work" },
  { role: "Cloud", items: [{ label: "AWS", href: "/technologies/aws/" }, { label: "Azure", href: "/technologies/azure/" }, { label: "Google Cloud", href: "/technologies/google-cloud/" }], when: "Where your documents already live, if that cloud offers the models you need" },
  { role: "Evaluation and monitoring", items: [{ label: "LLM evaluation", href: "/resources/ai-development/how-to-evaluate-llm-outputs/" }, { label: "Monitoring stack", href: "/resources/cloud-devops/monitoring-observability-stack/" }], when: "Test reports your own experts can read. Live monitoring goes into the tools you already use where possible" },
];

const CHOOSING: { ask: string; why: string; ours: ReactNode }[] = [
  { ask: "How will you prove it works on our data?", why: "A demo uses questions chosen to succeed", ours: "A test set from your cases, pass marks you approve and results you can read" },
  { ask: "What happens when it does not know?", why: "An invented answer costs more than no answer", ours: "It says so, and we test that with questions your documents cannot answer" },
  { ask: "Can it show someone a document they should not see?", why: "Search indexes often ignore the original permissions", ours: "Permissions are applied during search and tested with different user accounts" },
  { ask: "What will it cost per month at our volume?", why: "A build quote leaves out usage", ours: "An estimate from measured usage in the proof of concept, listed apart from the build" },
  { ask: "Can we change the model later?", why: "Prices and models change, and old ones retire", ours: "Model calls sit in one layer, and your test set shows whether a new model is as good" },
  { ask: "What do we own?", why: "Prompts and test sets are as valuable as the code", ours: <>Code, prompts and test cases. IP is assigned on payment, including work by subcontractors. See our <A href="/about/security">security and contract commitments</A></> },
];

const RELATED_PROJECTS: { sector: string; title: string; text: string; link: LinkItem }[] = [
  {
    sector: "Healthcare",
    title: "AI-drafted clinical notes in a telehealth platform",
    text: "Visit documentation is drafted with the OpenAI API inside the provider’s workflow. The platform exchanges records with patient record systems through FHIR and logs access to patient data.",
    link: { label: "Read the telehealth case study", href: "/case-studies/healthcare-telehealth-platform/" },
  },
  {
    sector: "E-commerce",
    title: "AI support inside an operations platform",
    text: "Service staff used to switch between six screens. They now see a customer’s orders, tickets and returns together, with AI support in the same console. The platform uses the OpenAI API and custom classifiers.",
    link: { label: "Read the e-commerce case study", href: "/case-studies/ecommerce-ops-platform/" },
  },
];

/** Names match PHASES. No prices or durations. */
const SCOPES: { name: string; text: string }[] = [
  { name: "Discovery", text: "One or more use cases reviewed, with a recommendation and a data check" },
  { name: "Proof of concept", text: "One difficult question tested on your data, with measured results" },
  { name: "MVP to production", text: "A working application, integrated, secured, monitored and released in steps" },
];

const TO_SEND = [
  "The task, and who does it today",
  "Where the information lives",
  "What a good answer looks like",
  "Any rules on data location or privacy",
];

const FAQS = [
  {
    question: "What does a generative AI development company do?",
    answer:
      "It builds software around generative models so that a business can rely on it. That means choosing the use case and model, connecting company data, building the interface and backend, testing output quality, securing access and running the application after launch.",
  },
  {
    question: "Should we build a custom application or buy an AI assistant?",
    answer:
      "Buy when the need is general, such as writing emails or meeting notes. Build when the work depends on your own data and rules, has to sit inside your software, or is part of what you sell. Many companies do both. Our [build or buy guide](/frameworks/build-vs-buy/) covers the decision.",
  },
  {
    question: "Do we need to train our own AI model?",
    answer:
      "Rarely. Most business applications use an existing model with good instructions and access to the right information. Training a model from scratch takes very large amounts of data and computing. Fine-tuning an existing model is a smaller step, and worth it only when tests show that simpler methods fall short.",
  },
  {
    question: "Can generative AI stop making things up?",
    answer:
      "Not completely. Retrieval, source links, checks in code and human review reduce wrong answers, but no method removes them. The practical goal is an error rate you have measured and accepted for that task. Our guide to [reducing hallucinations](/resources/ai-development/hallucination-mitigation-strategies/) explains the methods.",
  },
  {
    question: "What is the difference between an AI assistant, a copilot and an AI agent?",
    answer:
      "An assistant answers questions. A copilot helps with a task inside the software you are using, and you approve the result. An agent chooses steps and acts in your systems within set limits. If you need the third, see [AI agent development](/ai-data-cloud-development/ai-agent-development).",
  },
  {
    question: "Will our data be used to train a provider’s models?",
    answer:
      "It depends on the provider, product and plan, so check the contract rather than a headline. We review training, retention and data location terms with you before real data is used. If the terms do not suit you, a model in your own cloud account or on your own servers may.",
  },
  {
    question: "Our documents are messy. Can we still start?",
    answer:
      "Usually, if you start with one well-defined set. We check which questions the documents can answer today and which need cleaning up first. Duplicates, missing dates and old versions cause more trouble than file formats.",
  },
  {
    question: "How much does generative AI development cost?",
    answer:
      "It depends on scope, data, integrations and risk. Budget for the build and the monthly running cost separately. We do not publish prices; [contact us](/contact) for a free written quote, or read what drives [AI application cost](/cost/ai-application-development-cost/) and [RAG cost](/cost/rag-implementation-cost/).",
  },
  {
    question: "How long does a generative AI project take?",
    answer:
      "A single feature on one clean source is much quicker than a system with several sources, permissions and a compliance review. Data access and sample cases cause most early delays. Your written quote includes milestones and an expected timeline.",
  },
  {
    question: "Can you take over a prototype that is not reliable enough?",
    answer:
      "Yes. We build a test set, find out whether the search, the prompt, the model or the data is at fault, and fix the largest cause first. Changing the model is often not the answer.",
  },
  {
    question: "Who owns what the application generates?",
    answer:
      "Your contract with us assigns the code, prompts and test cases to you on payment. Rights in generated text or images also depend on the model provider’s terms and on copyright law, which is still developing. Ask your lawyer before you rely on exclusive rights.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "AI agent development", href: AGENTS_PATH },
  { label: "AI application development", href: AI_APPS_PATH },
  { label: "Machine learning development", href: ML_PATH },
  { label: "Chatbot development", href: CHATBOT_PATH },
  { label: "Natural language processing", href: NLP_PATH },
  { label: "AI automation development", href: AUTOMATION_PATH },
  { label: "Data engineering", href: "/ai-data-cloud-development/data-engineering" },
  { label: "Cloud application development", href: "/services/cloud-application-development/" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Fine-tuning, RAG or prompting?", href: "/resources/ai-development/fine-tuning-vs-rag-vs-prompting/" },
  { label: "Adding AI search to a product", href: "/resources/how-to/how-to-add-ai-search-to-your-product/" },
  { label: "Designing enterprise copilots", href: "/resources/ai-development/ai-copilots-enterprise-ux/" },
  { label: "Small or frontier models?", href: "/resources/ai-development/small-vs-frontier-models/" },
  { label: "Seven ways to reduce LLM costs", href: "/blogs/ai-development-cost-saving-strategies/" },
  { label: "AI readiness assessment", href: "/resources/ai-development/ai-readiness-assessment/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const generativeAiDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(GENERATIVE_AI_DEVELOPMENT_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(GENERATIVE_AI_DEVELOPMENT_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
  },
  // No `images` here: app/…/generative-ai-development/opengraph-image.tsx supplies the
  // share image, and an explicit `images` value would override that file.
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

function JsonLd() {
  const url = canonicalUrl(GENERATIVE_AI_DEVELOPMENT_PATH);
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
        name: "Generative AI Development",
        alternateName: "Custom generative AI development",
        serviceType: "Generative AI development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "AI, Data & Cloud Development Services", url: canonicalUrl(PILLAR_PATH) },
          { "@type": "Service", name: "AI Agent Development", url: canonicalUrl(AGENTS_PATH) },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Generative AI development services",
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

/** Request path as plain HTML, so the text is readable, crawlable and responsive. */
function FlowDiagram() {
  return (
    <figure className="mt-12 rounded-2xl border border-white/10 bg-[#0a0b0d] p-5 md:p-7">
      <div aria-hidden="true" className="mb-4 hidden gap-5 px-5 text-xs text-white/60 lg:grid lg:grid-cols-[12rem_1fr_1fr]">
        <span>Stage</span>
        <span>What happens</span>
        <span>Example: a contract question</span>
      </div>
      <ol>
        {FLOW.map((f, i) => (
          <li key={f.step} className="relative pb-3 last:pb-0">
            <div className="grid gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 lg:grid-cols-[12rem_1fr_1fr] lg:gap-5">
              <h3 className="flex items-baseline gap-3 font-medium text-white/90">
                <span aria-hidden="true" className="font-mono text-xs text-cyan-200">{i + 1}</span>
                {f.step}
              </h3>
              <p className="text-sm leading-relaxed text-white/65">{f.does}</p>
              <p className="border-l border-cyan-300/30 pl-4 text-sm leading-relaxed text-white/75">
                <span className="text-white/60 lg:sr-only">Example: </span>
                {f.example}
              </p>
            </div>
            {i < FLOW.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-8 h-3 w-px bg-cyan-300/50" />}
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 text-sm text-white/60">
        Generative AI application architecture, from question to recorded answer. The example is invented.
      </figcaption>
    </figure>
  );
}

/** `level` keeps the outline correct: h3 directly under a section, h4 under a subheading. */
function CardGrid({ items, level: Title = "h3" }: { items: { title: string; text: ReactNode }[]; level?: "h3" | "h4" }) {
  return (
    <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((x) => (
        <div key={x.title} className={`${s.cardBase} p-6`}>
          <Title className="font-medium text-white/90">{x.title}</Title>
          <p className="mt-2 text-sm leading-relaxed text-white/65">{x.text}</p>
        </div>
      ))}
    </div>
  );
}

export function GenerativeAiDevelopmentPage() {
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
              <p className={s.eyebrow}>Generative AI development services</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.2rem]">
                {H1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                ClickMasters builds software that uses large language models to find, summarize, draft and
                extract information. We connect it to your documents, CRM, ERP and products, so your team
                spends less time searching and retyping. A model can sound right and be wrong, so we put as
                much work into data access, testing and security as into the model itself.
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
                <a href="#applications" className={s.ctaSecondary}>
                  See What You Can Build
                </a>
              </div>
              <p className="mt-6 text-xs text-white/60">
                Last updated <time dateTime={LAST_UPDATED}>January 1, 2027</time>
              </p>
            </div>

            <HeroFormCard
              formId="generative_ai_development_hero"
              title="Tell us about your idea"
              messageLabel="What should the application do?"
              messagePlaceholder="Who will use it, and which documents or systems it needs..."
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

          <Section id="services">
            <Header
              id="services-heading"
              copy={{
                kicker: "What we do",
                title: "Our generative AI development services",
                lead: (
                  <>
                    Choose one service or move through several. They all belong to our{" "}
                    <A href={PILLAR_PATH}>AI, data and cloud practice</A>, so the data and infrastructure work
                    is covered too.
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

          <Section id="applications">
            <Header
              id="applications-heading"
              copy={{
                kicker: "Use cases",
                title: "Generative AI applications you can build",
                lead: "The strongest candidates involve a lot of reading or writing, and someone who can quickly tell a good result from a bad one. These are typical examples; two related projects of ours follow the table.",
              }}
            />
            <DataTable
              caption="Generative AI applications, the problem each solves, the data used and what a person checks"
              head={["Application", "Problem it solves", "Draws on", "What a person checks"]}
              rows={APPLICATIONS.map((r) => ({ key: r.type, cells: [r.type, r.problem, r.data, r.check] }))}
            />
            <p className={`mt-8 ${body}`}>
              Rules differ by industry. In <A href="/industries/healthcare/">healthcare</A>,{" "}
              <A href="/industries/insurance/">insurance</A> and <A href="/industries/legal/">legal</A> work,
              privacy, audit and confidentiality needs shape the design from the first day.
            </p>
            <h3 className={h3Class}>Related projects from our case studies</h3>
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

          <Section id="fit">
            <Header
              id="fit-heading"
              copy={{
                kicker: "Right tool",
                title: "Do you need generative AI or something else?",
                lead: "The request itself usually gives it away. Find the sentence closest to yours.",
              }}
            />
            <DataTable
              caption="Generative AI compared with related approaches"
              head={["Approach", "A typical request", "Why it fits"]}
              rows={FIT.map((r) => ({ key: r.option, cells: [r.link ? <A key="link" href={r.link}>{r.option}</A> : r.option, r.request, r.why] }))}
            />
            <p className={`mt-8 ${body}`}>
              Real products often combine these. If yours needs several, our{" "}
              <A href={AI_APPS_PATH}>AI application development</A> service covers the whole product, and
              generative AI is one part of it.
            </p>
            <InlineCta
              label={CTA_LABEL}
              text="Not sure which row you are in? Describe the task in a few sentences and we will tell you, even if the answer is a subscription."
            />
          </Section>

          <Section id="how-it-works">
            <Header
              id="how-it-works-heading"
              copy={{
                kicker: "Architecture",
                title: "How a generative AI application works",
                lead: "The model is one stage of eight. The others decide what it may see, check what it writes and show where the answer came from.",
              }}
            />
            <FlowDiagram />
            <p className={`mt-8 ${body}`}>
              Not every application needs every stage. A tool that rewrites product descriptions may skip
              retrieval. One that answers questions across thousands of contracts usually cannot.
            </p>
          </Section>

          <Section id="models">
            <Header
              id="models-heading"
              copy={{
                kicker: "LLM integration",
                title: "Choosing and integrating a large language model",
                lead: "No model is best at everything, and the largest is often slower and costlier than the task needs. We compare candidates on your cases, then choose where the model should run.",
              }}
            />
            <DataTable
              caption="Ways to run a large language model"
              head={["Option", "What you get", "What you take on", "Often suits"]}
              rows={HOSTING.map((r) => ({ key: r.option, cells: [r.option, r.get, r.take, r.suits] }))}
            />
            <p className={`mt-8 ${body}`}>
              Hosting your own model is not automatically cheaper. Owned or reserved hardware costs the same
              whether it is busy or idle, so low or uneven volume usually favors an API.
            </p>
            <h3 className={h3Class}>What the integration has to handle</h3>
            <CardGrid items={LLM_ENGINEERING} level="h4" />
          </Section>

          <Section id="rag">
            <Header
              id="rag-heading"
              copy={{
                kicker: "Company data",
                title: "RAG: connecting generative AI to your company knowledge",
                lead: "Retrieval-augmented generation (RAG) finds relevant passages in your content and gives them to the model with each question. Many wrong answers begin with a poor search.",
              }}
            />
            <DataTable
              caption="Stages of a retrieval-augmented generation system and what goes wrong when each is rushed"
              head={["Stage", "What happens", "What goes wrong if rushed"]}
              rows={RAG_STAGES.map((r) => ({ key: r.stage, cells: [r.stage, r.does, r.risk] }))}
            />
            <p className={`mt-8 ${body}`}>
              We search by meaning and by keyword together when content includes codes, names or dates, which{" "}
              <Ext href="https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview">Microsoft’s search documentation</Ext>{" "}
              notes are found better by keyword. Sources can include PDFs, intranet pages, support articles,
              product catalogs and database records. When a document is replaced or deleted, its passages
              must be too. Large or messy collections may need{" "}
              <A href="/ai-data-cloud-development/data-engineering">data engineering</A> first.
            </p>
            <h3 className={h3Class}>When you do not need RAG</h3>
            <Bullets
              className="mt-5 max-w-3xl text-white/65"
              items={[
                <span key="small">
                  <strong className="font-medium text-white/85">The content is small and stable.</strong>{" "}
                  Anthropic suggests that material under about{" "}
                  <Ext href="https://www.anthropic.com/engineering/contextual-retrieval">200,000 tokens, roughly 500 pages</Ext>,
                  can simply go into the prompt.
                </span>,
                <span key="database">
                  <strong className="font-medium text-white/85">The answer is a number in a database.</strong>{" "}
                  A direct query is exact; a text search is not.
                </span>,
                <span key="search">
                  <strong className="font-medium text-white/85">People only need to find the document.</strong>{" "}
                  Good ordinary search is cheaper and faster.
                </span>,
              ]}
            />
            <p className={`mt-8 ${body}`}>
              RAG reduces unsupported answers. It does not end them, because the model can still misread a
              correct passage. Our <A href={RAG_PATH}>RAG development</A> page goes deeper into retrieval
              design.
            </p>
          </Section>

          <Section id="approach">
            <Header
              id="approach-heading"
              copy={{
                kicker: "Design decision",
                title: "RAG vs fine-tuning vs prompt engineering",
                lead: "These are often presented as rivals. They change different things, and many applications use two of them.",
              }}
            />
            <DataTable
              caption="Prompt engineering, retrieval-augmented generation and fine-tuning compared"
              head={["Question", "Prompt and context design", "RAG", "Fine-tuning"]}
              rows={APPROACHES.map((r) => ({ key: r.question, cells: [r.question, r.prompt, r.rag, r.tune] }))}
            />
            <h3 className={h3Class}>How we decide</h3>
            <ol className="mt-5 grid gap-5 md:grid-cols-2">
              {DECISION.map((d, i) => (
                <li key={d.title} className={`${s.cardBase} p-6`}>
                  <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{i + 1}</span>
                  <h4 className="mt-2 font-medium text-white/90">{d.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{d.text}</p>
                </li>
              ))}
            </ol>
            <p className={`mt-8 ${body}`}>
              Fine-tuning also depends on what providers still offer. OpenAI{" "}
              <Ext href="https://developers.openai.com/api/docs/deprecations">closed its self-serve fine-tuning service</Ext>{" "}
              in December 2026. As of January 2027,{" "}
              <Ext href="https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/tune-models">Google</Ext> and{" "}
              <Ext href="https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html">Amazon Bedrock</Ext>{" "}
              still document fine-tuning services, and open-weight models can be tuned on your own hardware.
              Google’s advice is to start with prompting, which is ours too.
            </p>
          </Section>

          <Section id="formats">
            <Header
              id="formats-heading"
              copy={{
                kicker: "Three common builds",
                title: "Copilots, document intelligence and multimodal AI",
                lead: "Each of these fails in its own way, so each is designed and tested differently.",
              }}
            />
            <div className="mt-12 space-y-10">
              <article className="max-w-3xl">
                <h3 className="text-xl font-medium tracking-tight">AI assistants and copilots</h3>
                <p className="mt-3 leading-relaxed text-white/65">
                  A sales copilot summarizes an account before a call. A support copilot drafts a reply from the
                  order history. An analyst asks for the main changes between two reports. In each case the
                  person edits and decides, so the design question is how quickly they can check the
                  suggestion. Sources belong beside the text, and rejecting a draft should take one click.
                </p>
                <p className="mt-3 leading-relaxed text-white/65">
                  When you want the software to send the reply or change the record without waiting, the project
                  becomes <A href={AGENTS_PATH}>AI agent development</A> and needs stricter permissions.
                </p>
              </article>
              <article className="max-w-3xl">
                <h3 className="text-xl font-medium tracking-tight">Document intelligence</h3>
                <p className="mt-3 leading-relaxed text-white/65">
                  Reading a document takes several tools. OCR or a model that accepts images turns a scan into
                  text. A language model classifies it, pulls out fields, summarizes it or compares two
                  versions. Ordinary code then checks that totals add up, dates are possible and the supplier
                  exists in your records. Whatever fails goes to a person, with the source area shown. Our{" "}
                  <A href="/solutions/document-processing/">document processing</A> page covers invoices, claims
                  and forms.
                </p>
              </article>
              <article className="max-w-3xl">
                <h3 className="text-xl font-medium tracking-tight">Multimodal generative AI</h3>
                <p className="mt-3 leading-relaxed text-white/65">
                  Some models also work with images, speech or video: describing damage in a photo, turning a
                  recorded call into notes, or creating product images for review. Support varies widely.{" "}
                  <Ext href="https://aistudio.google.com/docs/models">Google’s own model list</Ext>, for example,
                  includes models that accept many formats and others built for audio or for creating and
                  editing images. We test every format separately with realistic material, such as poor lighting,
                  background noise and handwriting.
                </p>
              </article>
            </div>
          </Section>

          <Section id="integration">
            <Header
              id="integration-heading"
              copy={{
                kicker: "Enterprise integration",
                title: "Generative AI integration with the software you already use",
                lead: "People rarely want another tab to open. Enterprise generative AI development mostly means putting the feature where the work already happens, under the access rules that already exist.",
              }}
            />
            <DataTable
              caption="Where generative AI can be added and how access is controlled"
              head={["Where", "What it can add", "How access works", "Learn more"]}
              rows={INTEGRATIONS.map((r) => ({ key: r.place, cells: [r.place, r.feature, r.access, <LinkedList key="links" items={r.links} />] }))}
            />
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Named products are examples, not partnerships. What is possible depends on your edition and plan.
            </p>
            <p className={`mt-8 ${body}`}>
              We usually place the AI features in their own service behind an{" "}
              <A href={API_PATH}>API</A>. Your main system keeps working if the model is slow or unavailable,
              and the feature can be updated without a full release.
            </p>
          </Section>

          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Security and governance",
                title: "Security for generative AI applications",
                lead: "Encryption protects data in transit and in storage. It does not stop an application from showing the right answer to the wrong person. That takes controls in the application itself, because instructions to a model can be ignored or overridden.",
              }}
            />
            <DataTable
              caption="Generative AI security risks and the controls for each"
              head={["Risk", "How it happens", "How we reduce it"]}
              rows={RISKS.map((r) => ({ key: r.risk, cells: [r.risk, r.how, r.control] }))}
            />
            <p className={`mt-8 ${body}`}>
              For your own review, start with the{" "}
              <Ext href="https://genai.owasp.org/llm-top-10/">OWASP Top 10 for LLM applications</Ext>, which puts
              prompt injection first, and the voluntary{" "}
              <Ext href="https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence">NIST Generative AI Profile</Ext>.
              We also agree who owns the application, what is logged, how long it is kept and which outputs
              need human approval. Our guide to{" "}
              <A href="/resources/ai-development/enterprise-ai-governance/">enterprise AI governance</A> covers
              the policy side.
            </p>
            <InlineCta
              label="Ask About Data Security"
              text="Have rules on where data can go? Share them early. They decide which models and hosting options are open to you."
            />
          </Section>

          <Section id="evaluation">
            <Header
              id="evaluation-heading"
              copy={{
                kicker: "Testing and evaluation",
                title: "How we test the quality of AI output",
                lead: "Ordinary software gives the same result for the same input, so a test passes or fails. A model can word an answer differently each time. We score many real cases and agree in advance which score is good enough.",
              }}
            />
            <DataTable
              caption="What we measure in a generative AI application"
              head={["Measure", "Question it answers", "How we check"]}
              rows={EVALUATION.map((r) => ({ key: r.measure, cells: [r.measure, r.question, r.method] }))}
            />
            <p className={`mt-8 ${body}`}>
              Search and writing are scored{" "}
              <Ext href="https://developers.llamaindex.ai/python/framework/module_guides/evaluating/">separately</Ext>,
              because a better model cannot repair a failed search. The same cases run again after every change
              to a prompt, model or document source.
            </p>
            <h3 className={h3Class}>What a release decision looks like</h3>
            <p className={`mt-3 ${body}`}>
              An illustration with invented numbers, for an assistant that answers policy questions:
            </p>
            <DataTable
              caption="Example release scorecard with invented numbers"
              head={["Check", "Agreed target", "Result", "Decision"]}
              rows={SCORECARD.map((r) => ({ key: r.check, cells: [r.check, r.target, r.result, r.decision] }))}
            />
            <p className={`mt-8 ${body}`}>
              Four of the five checks pass, and the release still waits. The fix here is in the documents: label
              the old versions, then run the test again. Without the scorecard, this assistant would have looked
              ready. Login, browsers, speed and integrations go through normal{" "}
              <A href="/services/qa-software-testing/">software testing</A> as well.
            </p>
          </Section>

          <Section id="operations">
            <Header
              id="operations-heading"
              copy={{
                kicker: "After launch",
                title: "Deployment, LLMOps and maintenance",
                lead: "Models, documents and users all change, so an application that was accurate at launch can slip without any error message. LLMOps means watching for that and correcting it.",
              }}
            />
            <div className="mt-12">
              <CardGrid items={OPERATIONS} />
            </div>
          </Section>

          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we work",
                title: "Our generative AI development process",
                lead: (
                  <>
                    The riskiest question comes first, while changing direction is still cheap. If discovery or
                    the proof of concept says no, you stop there. Our <A href="/process">general process</A>{" "}
                    explains milestones and approvals.
                  </>
                ),
              }}
            />
            <ol className="mt-12 space-y-4">
              {PHASES.map((p, i) => (
                <li key={p.title} className={`${s.cardBase} grid gap-4 p-6 md:grid-cols-[11rem_1fr] md:gap-8 md:p-7`}>
                  <div>
                    <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-1 text-xl font-medium tracking-tight">{p.title}</h3>
                  </div>
                  <div>
                    <p className="leading-relaxed text-white/65">{p.text}</p>
                    <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-white/60">You receive</dt>
                        <dd className="mt-1 text-white/80">{p.output}</dd>
                      </div>
                      <div>
                        <dt className="text-white/60">What slows it down</dt>
                        <dd className="mt-1 text-white/80">{p.slows}</dd>
                      </div>
                    </dl>
                  </div>
                </li>
              ))}
            </ol>
            <p className={`mt-8 ${body}`}>
              The schedule often depends less on coding than on how ready the data is, how many systems are
              involved and how quickly someone can review results. Settling those early makes the dates in your
              quote easier to keep.
            </p>
          </Section>

          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budget",
                title: "What generative AI development costs, and what it costs to run",
                lead: "You pay once to build and every month to run. Ask for both figures, because a cheap build can be expensive to operate.",
              }}
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">What affects the build cost</h3>
                <Bullets items={BUILD_COSTS} className="mt-4 text-sm text-white/65" />
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">What you pay to run it</h3>
                <Bullets items={RUN_COSTS} className="mt-4 text-sm text-white/65" />
              </div>
            </div>
            <div className={`${s.cardBase} mt-6 p-6 md:p-7`}>
              <h3 className="text-lg font-medium tracking-tight">Estimating model usage: an example with assumed prices</h3>
              <p className={`mt-3 ${body}`}>
                Models charge by tokens, which are short pieces of text. Suppose staff ask 50,000 questions a
                month. Each sends 4,000 tokens of instructions and passages and returns 400. That is 200 million
                tokens in and 20 million out. At an assumed $1 per million in and $5 per million out, usage costs
                $300 a month. On a model ten times the price, it costs $3,000.
              </p>
              <p className={`mt-3 ${body}`}>
                Now improve the search so that each question needs only 2,000 tokens. The $300 falls to $200
                with the same model. This covers model usage only; hosting, monitoring and people come on top.
              </p>
            </div>
            <p className={`mt-8 ${body}`}>
              We do not publish fixed prices, because two projects with the same name can differ greatly in data
              and risk. Our guides explain the drivers of{" "}
              <A href="/cost/ai-application-development-cost/">AI application cost</A> and{" "}
              <A href="/cost/rag-implementation-cost/">RAG cost</A>.
            </p>
          </Section>

          <Section id="technology">
            <Header
              id="technology-heading"
              copy={{
                kicker: "Technology",
                title: "Models, frameworks and tools we work with",
                lead: "We fit the tools to your existing stack where we can, and add a new one only when the test results or the scale call for it.",
              }}
            />
            <DataTable
              caption="Technologies for generative AI development, by role"
              head={["Role", "Technologies", "How we choose"]}
              rows={TECHNOLOGY.map((r) => ({ key: r.role, cells: [r.role, <LinkedList key="items" items={r.items} />, r.when] }))}
            />
          </Section>

          <Section id="choosing">
            <Header
              id="choosing-heading"
              copy={{
                kicker: "Why ClickMasters",
                title: "How to choose a generative AI development company",
                lead: "Put these six questions to every provider on your list. The last column is how we answer them.",
              }}
            />
            <DataTable
              caption="Questions to ask a generative AI development company, and ClickMasters’ answers"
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
                  Start your generative AI project
                </h2>
                <p className={s.lead}>Ask us to price one phase or the whole project.</p>
                <ol className="mt-8 space-y-3">
                  {SCOPES.map((x) => (
                    <li key={x.name} className="rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4">
                      <h3 className="text-sm font-medium text-white/90">{x.name}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/65">{x.text}</p>
                    </li>
                  ))}
                </ol>
                <h3 className="mt-10 text-lg font-medium tracking-tight">Helpful to include</h3>
                <Bullets items={TO_SEND} className="mt-4 text-sm text-white/65" />
              </div>
              <div className={`${s.cardBase} self-start p-6 md:p-8`}>
                <h3 className="text-xl font-medium tracking-tight">Discuss your project</h3>
                <p className="mb-6 mt-2 text-sm leading-relaxed text-white/65">
                  We aim to reply within {REPLY_TIME_HOURS} hours with questions. Once the scope is clear, you
                  receive a free written quote with what is included, the milestones and an expected timeline.
                </p>
                <ContactForm
                  compact
                  formId="generative_ai_development_project"
                  messageLabel="What should the application do?"
                  messagePlaceholder="Who will use it, and which documents or systems it needs..."
                />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  Please do not send confidential documents, passwords or customer records through this form. We
                  use your details to respond to your inquiry; see our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Generative AI development FAQs" }} />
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
            <Sparkles aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              Bring us your ten hardest questions
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              List the questions your team struggles to answer and where the answers should be. That is enough
              for a useful first conversation about what generative AI can do for you.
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

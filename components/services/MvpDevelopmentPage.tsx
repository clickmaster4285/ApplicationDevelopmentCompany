// MVP Development service page (/software-development/mvp-development).
// Supporting page of the Software Development pillar.
//
// Keyword ownership (see docs/SEO-MVP-DEVELOPMENT-2026-12.md):
// - this page:    "MVP development company" (+ services, minimum viable
//                 product development, MVP software development, process).
// - SaaS page:    tenancy, billing and the SaaS lifecycle (linked, not repeated).
// - product page: "software product development company" (life after the MVP).
// - cost guide:   "MVP development cost" (/cost/mvp-development-cost/).
//
// Claims policy: company figures from lib/company.ts; NDA, written quote and
// 24-hour reply from the About page commitments; IP ownership from the
// /about/security FAQ. No price, delivery-time, investor or outcome promise is
// made, because none is business-confirmed (the old page's figures also
// contradicted the cost guide). Scenarios are labelled as illustrative.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  BarChart3,
  Blocks,
  Bot,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Code2,
  Compass,
  FlaskConical,
  Globe,
  Layers,
  LayoutTemplate,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Smartphone,
  Store,
  Target,
  Users,
  Wrench,
} from "lucide-react";
import { canonicalUrl } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { CLIENTS_LABEL, FOUNDED_YEAR, PROJECTS_LABEL, REPLY_TIME_HOURS } from "@/lib/company";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ContactForm } from "@/app/contact/contact-form";
import { OnThisPage, type TocItem } from "./OnThisPage";
import { Header as SectionHeader, Section, Table, h2Class, rowHead, td, th, wrap, SoftwareDevelopmentSiblings } from "./ServicePageParts";
import { A, Bullets, IconCardGrid, LinkList, pillarStyles as s, type IconCard, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const MVP_PATH = "/software-development/mvp-development";
const SAAS_PATH = "/software-development/saas-development";
const CUSTOM_SOFTWARE_PATH = "/software-development/custom-software-development";
const ENTERPRISE_SOFTWARE_PATH = "/software-development/enterprise-software-development";

const TITLE = "MVP Development Company for Startups | ClickMasters";
const DESCRIPTION =
  "MVP development company for US founders: discovery, prototyping and a focused first release that tests your riskiest assumption with real users. Code is yours.";
const H1 = "MVP Development Company: Validate Your Product Idea Before You Scale";
const LAST_UPDATED = "2026-12-23";
const KEYWORDS = [
  "MVP development company",
  "MVP development services",
  "minimum viable product development",
  "MVP software development",
  "startup MVP development",
  "MVP development process",
];

const TOC: TocItem[] = [
  { id: "what-is", label: "What an MVP is" },
  { id: "assumptions", label: "What your MVP should prove" },
  { id: "discovery", label: "Discovery and scope" },
  { id: "design", label: "Design and prototyping" },
  { id: "types", label: "MVPs we build" },
  { id: "architecture", label: "Right-sized architecture" },
  { id: "process", label: "Development process" },
  { id: "deliverables", label: "What you receive" },
  { id: "after-launch", label: "After launch" },
  { id: "who", label: "Who it is for" },
  { id: "cost", label: "Cost and timeline" },
  { id: "scenarios", label: "Example scenarios" },
  { id: "prepare", label: "Before you hire" },
  { id: "plan", label: "Plan your MVP" },
  { id: "faq", label: "FAQs" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Software Development", path: "/software-development" },
  { name: "MVP Development", path: MVP_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader {...props} toc={TOC} />;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const COMPARISON: { factor: string; poc: string; prototype: string; mvp: string; full: string }[] = [
  {
    factor: "Question it answers",
    poc: "Can this be built at all?",
    prototype: "Do people understand it and want it?",
    mvp: "Will real users adopt it, return or pay?",
    full: "Can it grow into a business?",
  },
  {
    factor: "Who uses it",
    poc: "Your team",
    prototype: "Test participants in a session",
    mvp: "Real early customers, in their own work",
    full: "Your whole market",
  },
  {
    factor: "Working software?",
    poc: "Partly; often a throwaway technical test",
    prototype: "No; clickable screens",
    mvp: "Yes, for one core workflow",
    full: "Yes, for every workflow",
  },
  {
    factor: "Code quality",
    poc: "Disposable",
    prototype: "No production code",
    mvp: "Production quality where built; some steps may stay manual",
    full: "Production quality, broad",
  },
  {
    factor: "What you learn",
    poc: "Technical feasibility and risks",
    prototype: "Usability and interest",
    mvp: "Behaviour: activation, retention, willingness to pay",
    full: "Scale, margins and expansion",
  },
];

const NOT_YET = [
  "A landing page and sign-up test, if you have not yet confirmed anyone wants this",
  "A clickable prototype, if the open question is whether people understand the idea",
  "A concierge test, delivering the service by hand, if the workflow itself is unproven",
  "A proof of concept, if you do not know whether the technology can do the job",
];

const ASSUMPTIONS: { type: string; question: string; test: string; signal: string }[] = [
  {
    type: "Problem",
    question: "Do the target users have this problem, often enough to act?",
    test: "Interviews and observation before any design",
    signal: "Users describe the problem unprompted and show their current workaround",
  },
  {
    type: "Value",
    question: "Does our solution solve it better than the workaround?",
    test: "Prototype sessions, then the working MVP",
    signal: "Users complete the core workflow and come back to it",
  },
  {
    type: "Willingness to pay",
    question: "Will someone pay, and how much?",
    test: "Pricing conversations, pre-orders, paid pilots or live checkout",
    signal: "Money or a signed commitment, not stated intent",
  },
  {
    type: "Feasibility",
    question: "Can we build the hard part reliably?",
    test: "A time-boxed technical spike or proof of concept",
    signal: "The hard part works on realistic data",
  },
  {
    type: "Reach",
    question: "Can we reach these users at a sensible cost?",
    test: "Landing pages, outreach and early channel tests",
    signal: "Sign-ups from the channel you plan to rely on",
  },
];

const DISCOVERY: IconCard[] = [
  {
    icon: Users,
    title: "Target users and their problem",
    body: (
      <>
        Who has the problem, how they solve it today and what it costs them. We review your
        evidence and fill gaps with interviews, as in our guide to{" "}
        <A href="/resources/product-management/product-discovery-validating/">product discovery and validation</A>.
      </>
    ),
  },
  {
    icon: Target,
    title: "Value proposition and success metric",
    body: "One sentence on why a user would switch, and the metric and threshold that will tell you whether the MVP worked. These are agreed before design starts.",
  },
  {
    icon: Compass,
    title: "User journeys",
    body: "The path from first contact to the moment a user gets value. Every screen in the MVP has to sit on that path.",
  },
  {
    icon: ClipboardList,
    title: "Feature prioritization",
    body: (
      <>
        Each feature is tested against the assumption the MVP must prove. What does not serve it
        goes to a written later list, so nothing is lost. See{" "}
        <A href="/resources/product-management/prioritization-frameworks/">prioritization frameworks</A>.
      </>
    ),
  },
];

const BUILD_FAKE_DEFER: { item: string; approach: string; why: string }[] = [
  { item: "The core workflow users come for", approach: "Build properly", why: "This is what you are testing. A shaky core gives you misleading results." },
  { item: "Sign-in and accounts", approach: "Use a proven service", why: "An identity provider or framework feature is safer and faster than custom code." },
  { item: "Payments", approach: "Build only if you are testing willingness to pay", why: "A hosted checkout is enough to begin with; invoices by hand work for a few pilot customers." },
  { item: "Admin and back-office tasks", approach: "Do by hand or with off-the-shelf tools", why: "A spreadsheet or admin template covers early volume. Automate once the volume justifies it." },
  { item: "Matching, recommendations or AI steps", approach: "Consider a person behind the scenes first", why: "A human doing the step reveals whether users value the result before you pay for automation." },
  { item: "Integrations", approach: "Only the one or two early users require", why: "Each integration adds build and test time; import and export often covers the rest." },
  { item: "Settings, themes and preferences", approach: "Defer", why: "Wait until users ask for them. They rarely change whether the product is adopted." },
];

const DESIGN: IconCard[] = [
  {
    icon: Compass,
    title: "User flows",
    body: "The steps a user takes through the core workflow, including errors and empty screens, agreed before anyone draws a screen.",
  },
  {
    icon: LayoutTemplate,
    title: "Wireframes and interactive prototype",
    body: (
      <>
        Low-detail wireframes first, then a clickable prototype at the level of detail the question
        needs. See <A href="/resources/ui-ux-design/prototyping-fidelity/">choosing prototype fidelity</A>.
      </>
    ),
  },
  {
    icon: FlaskConical,
    title: "Usability testing",
    body: (
      <>
        Short sessions with target users to find where they get stuck, before the screens cost
        engineering time. See <A href="/resources/ui-ux-design/usability-testing-on-a-budget/">usability testing on a budget</A>.
      </>
    ),
  },
  {
    icon: Wrench,
    title: "Scope refined from feedback",
    body: (
      <>
        What testing shows is unclear gets fixed or cut, and the scope is updated before
        development. Visual design follows the existing brand or a light UI kit; full design systems
        belong to <A href="/services/ui-ux-design/">UI/UX design</A> engagements.
      </>
    ),
  },
];

type ProjectType = { icon: typeof Layers; title: string; body: ReactNode; href: string; linkText: string };

const PROJECT_TYPES: ProjectType[] = [
  {
    icon: Globe,
    title: "Web application MVPs",
    body: "Many MVPs start as a responsive web app. One codebase reaches desktop and mobile browsers, releases do not wait for app store review, and changes can ship the same day.",
    href: "/web-development/web-application-development",
    linkText: "See web application development",
  },
  {
    icon: Smartphone,
    title: "Mobile app MVPs",
    body: (
      <>
        When the idea depends on the phone itself, such as camera, location, notifications or
        offline use. Usually cross-platform with <A href="/mobile-app-development/react-native">React Native</A> or{" "}
        <A href="/mobile-app-development/flutter-app-development">Flutter</A> to keep one codebase.
      </>
    ),
    href: "/mobile-app-development/mobile-development",
    linkText: "See mobile app development",
  },
  {
    icon: Layers,
    title: "SaaS MVPs",
    body: "A subscription product's first release: team accounts, one plan and the core workflow, with tenancy decided early. Our SaaS page covers tenancy and billing in depth.",
    href: SAAS_PATH,
    linkText: "See SaaS development",
  },
  {
    icon: Store,
    title: "Marketplace MVPs",
    body: "Two-sided products where the hard problem is supply and trust, not software. We often start with one side served by hand, then build listings, matching and payouts.",
    href: "/solutions/marketplace-development/",
    linkText: "See marketplace development",
  },
  {
    icon: Briefcase,
    title: "B2B platforms and portals",
    body: "Customer, partner or vendor portals where the MVP proves one workflow with a few pilot accounts before wider rollout.",
    href: "/solutions/customer-portal/",
    linkText: "See customer portal development",
  },
  {
    icon: Wrench,
    title: "Internal tool MVPs",
    body: "A first version of a tool for your own team, to prove a workflow before investing in a full system.",
    href: CUSTOM_SOFTWARE_PATH,
    linkText: "See custom software development",
  },
  {
    icon: Bot,
    title: "AI-powered MVPs",
    body: (
      <>
        Products built around a language model or prediction. We build an evaluation set before the
        interface, track cost per request and keep a human fallback. See{" "}
        <A href="/resources/ai-development/how-to-evaluate-llm-outputs/">how to evaluate LLM outputs</A>.
      </>
    ),
    href: "/services/ai-application-development/",
    linkText: "See AI application development",
  },
  {
    icon: Building2,
    title: "Enterprise pilot MVPs",
    body: "A new product or internal innovation tested with one team inside a larger company, with single sign-on and the security review planned from the start.",
    href: ENTERPRISE_SOFTWARE_PATH,
    linkText: "See enterprise software development",
  },
];

const ARCHITECTURE: { area: string; now: string; later: string }[] = [
  { area: "Application structure", now: "One well-organized application (a modular monolith) with clear boundaries between features", later: "Splitting into services, only when team size or load requires it" },
  { area: "Database", now: "A relational database with a data model that is easy to change, plus migrations from day one", later: "Read replicas, caching layers and data warehouses as usage grows" },
  { area: "Authentication and authorization", now: "A proven identity service, roles enforced on the server", later: "Single sign-on, custom roles and audit logs when larger customers need them" },
  { area: "Integrations and APIs", now: "Only the integrations early users require, behind a small internal interface", later: "A public API, webhooks and more integrations" },
  { area: "Payments", now: "A hosted checkout, if the MVP is testing willingness to pay", later: "Plans, seats, usage billing and invoicing" },
  { area: "Cloud and deployment", now: "Managed hosting in your account, automated deployments, separate staging and production", later: "Infrastructure as code, autoscaling, multiple regions where justified" },
  { area: "Monitoring and analytics", now: "Error tracking, uptime checks and the product events behind your success metric", later: "Tracing, service-level objectives and dashboards per customer" },
  { area: "Security and data protection", now: "Encrypted connections and storage, secrets kept out of code, dependency checks, least-privilege access", later: "Formal reviews and compliance work that your buyers require, such as SOC 2 readiness" },
  { area: "Testing", now: "Automated tests on the core workflow and every change reviewed", later: "Broader coverage, load testing and release gates" },
];

type Stage = { title: string; what: string; receive: string[]; why: string };

const PROCESS: Stage[] = [
  {
    title: "Discovery and requirements",
    what: "We review your idea, evidence, users and constraints, and identify the riskiest assumptions.",
    receive: ["Problem and user summary", "Ranked list of assumptions"],
    why: "Building before you know what to test is the most expensive mistake an MVP can make.",
  },
  {
    title: "Product strategy and scope",
    what: "We agree the assumption the MVP must prove, the success metric and the smallest scope that can prove it.",
    receive: ["Success metric and threshold", "Prioritized feature map with a later list"],
    why: "A written scope stops the MVP from growing into a full product.",
  },
  {
    title: "User research and validation",
    what: "Interviews or tests with target users to check the problem and the proposed solution before design.",
    receive: ["Research notes and findings", "Changes to scope, if needed"],
    why: "Changing direction costs least at this stage.",
  },
  {
    title: "Wireframes and prototyping",
    what: "User flows, wireframes and a clickable prototype, tested with target users.",
    receive: ["User flows", "Tested prototype", "Screen designs for development"],
    why: "Usability problems are cheaper to fix in a prototype than in code.",
  },
  {
    title: "Architecture and technical planning",
    what: "Technology choices, data model, hosting and integrations, sized to the MVP and written down with the reasons.",
    receive: ["Architecture outline", "Decision records", "Written quote with milestones and expected timeline"],
    why: "Early decisions decide whether the MVP can grow without a rewrite.",
  },
  {
    title: "Development",
    what: "Short sprints with working software on a staging environment, code review on every change and regular demos.",
    receive: ["Working increments on staging", "Source code in your repository", "Progress against milestones"],
    why: "You see and test the product as it grows, not only at the end.",
  },
  {
    title: "Quality assurance",
    what: "Automated tests on the core workflow, manual testing across target devices and a security check before launch.",
    receive: ["Test results", "Fixed defects list", "Release checklist"],
    why: "Early users judge the product quickly; bugs in the core workflow spoil the results of the test.",
  },
  {
    title: "Deployment and launch",
    what: "Production setup in your cloud account, monitoring and a planned release to your first users.",
    receive: ["Live production environment", "Monitoring and alerts", "Launch plan"],
    why: "A controlled launch gives you clean data from day one.",
  },
  {
    title: "Analytics and user feedback",
    what: "Product events, interviews and support conversations, read against the success metric agreed at the start.",
    receive: ["Analytics dashboard", "Feedback summary", "Evidence review"],
    why: "This is where the MVP produces the evidence it was built for.",
  },
  {
    title: "Post-launch improvements",
    what: "Short improvement cycles on what the evidence shows, or a decision to change direction or stop.",
    receive: ["Updated roadmap", "Improvement releases", "Handover documentation if you take over"],
    why: "An MVP that is launched and then left alone wastes the evidence it produced.",
  },
];

const DELIVERABLES: { item: string; what: string }[] = [
  { item: "Requirements and scope document", what: "The assumption, success metric, users, journeys and the features in and out of scope" },
  { item: "Prioritized feature map", what: "Every feature with its priority, and the later list" },
  { item: "User flows and wireframes", what: "The core journeys, including error and empty states" },
  { item: "Interactive prototype and designs", what: "Tested screens ready for development" },
  { item: "Technical architecture", what: "Stack, data model, hosting and the reasons for each decision" },
  { item: "Working application", what: "The MVP running in production, with source code in your repository" },
  { item: "Test results", what: "Automated tests, manual test records and the release checklist" },
  { item: "Deployment", what: "Production and staging environments in your cloud account, with automated deployment" },
  { item: "Documentation", what: "Setup, architecture and operating notes another team can follow" },
  { item: "Handover", what: "Account access, credentials transfer and a walkthrough for your team or next partner" },
];

const AFTER_LAUNCH: IconCard[] = [
  {
    icon: BarChart3,
    title: "Measure activation and retention",
    body: (
      <>
        Do new users reach the core value, and do they come back? These events are set up before
        launch in a <A href="/resources/product-management/product-analytics-stack/">product analytics stack</A>.
      </>
    ),
  },
  {
    icon: Users,
    title: "Talk to users",
    body: "Numbers show what users do; conversations show why. We plan interviews with early users alongside the analytics.",
  },
  {
    icon: Lightbulb,
    title: "Decide: continue, change or stop",
    body: (
      <>
        Compare the results with the threshold agreed at the start. Continuing, changing direction
        and stopping can all be good outcomes. Read <A href="/resources/product-management/the-mvp-trap/">the MVP trap</A>{" "}
        for what goes wrong when nobody decides.
      </>
    ),
  },
  {
    icon: Rocket,
    title: "From MVP to product",
    body: (
      <>
        Harden what works, rewrite what was deliberately temporary and track the shortcuts in a{" "}
        <A href="/resources/software-engineering/technical-debt-registers/">technical debt register</A>. Our guide to going from{" "}
        <A href="/blogs/mvp-to-full-product">MVP to full product</A> helps you decide what to invest in next. If you
        plan to sell it by subscription, read <A href="/blogs/mvp-to-saas">how to go from MVP to SaaS</A>. Longer-term
        product work continues as <A href="/services/software-product-development/">software product development</A>.
      </>
    ),
  },
  {
    icon: Code2,
    title: "Ongoing development or handover",
    body: (
      <>
        Keep building with us, move to{" "}
        <A href="/software-development/software-maintenance-support">maintenance and support</A>, or hand over to an
        in-house team with documentation already written.
      </>
    ),
  },
  {
    icon: ShieldCheck,
    title: "Technical scaling",
    body: "Performance, security and infrastructure work driven by real usage, not guesses made before launch.",
  },
];

const AUDIENCES: IconCard[] = [
  {
    icon: Rocket,
    title: "Startup founders",
    body: (
      <>
        You have an idea and some evidence, and need a first release that tests it without spending
        the whole budget. See also <A href="/industries/startups/">software for startups</A>.
      </>
    ),
  },
  {
    icon: Lightbulb,
    title: "Non-technical founders",
    body: (
      <>
        You need someone to make technical decisions with you and explain them in plain language.
        If you will need ongoing technical leadership, read about a{" "}
        <A href="/resources/hiring-developers/fractional-cto/">fractional CTO</A>.
      </>
    ),
  },
  {
    icon: BarChart3,
    title: "Funded startups",
    body: "You have a budget and a deadline, and need scope tied to what must be learned before the next milestone.",
  },
  {
    icon: Wrench,
    title: "Bootstrapped businesses",
    body: "You are paying from revenue or savings, so the work is staged and you can stop between milestones.",
  },
  {
    icon: Building2,
    title: "Established companies testing a new product",
    body: "You want to test a new product line or service with real customers before committing a full team to it.",
  },
  {
    icon: Briefcase,
    title: "Corporate innovation teams",
    body: "You need an MVP that passes security and procurement, while keeping its scope from growing with every stakeholder.",
  },
];

const COST_DRIVERS: { factor: string; effect: string }[] = [
  { factor: "Product complexity", effect: "The number of workflows and the business rules inside them is the largest driver of cost and time." },
  { factor: "User roles", effect: "Each role, such as buyer, seller and admin, adds screens, permissions and tests." },
  { factor: "Platforms", effect: "A web app is usually the fastest start. Native mobile apps add store releases and device testing." },
  { factor: "Integrations", effect: "Each external system adds build, testing and error handling, and depends on the quality of its API." },
  { factor: "Design requirements", effect: "A light UI kit costs less than custom visual design and animation." },
  { factor: "Security and compliance", effect: "Health, finance and enterprise buyers bring extra safeguards and reviews." },
  { factor: "Data migration", effect: "Importing existing data means cleaning and mapping it, which is often underestimated." },
  { factor: "AI features", effect: "Evaluation work, model costs and human fallbacks add to the build and to running costs." },
  { factor: "Testing and deployment", effect: "Device coverage, automated tests and environment setup are part of the price, not extras." },
  { factor: "Scope changes", effect: "Changes during the build are normal. Each one is agreed in writing with its effect on the price and the timeline." },
];

const SCENARIOS: { title: string; assumption: string; mvp: string; measure: string }[] = [
  {
    title: "A workflow tool for a non-technical founder",
    assumption: "Operations managers will pay to replace a spreadsheet process.",
    mvp: "A web app for one workflow, onboarding done by hand, and paid pilots invoiced manually.",
    measure: "Pilot teams using it weekly, and pilots converting to paid.",
  },
  {
    title: "A two-sided marketplace",
    assumption: "Suppliers will list, and buyers will complete bookings, through the platform.",
    mvp: "Matching done by hand at first, then listings and booking for the side that proves hardest to win.",
    measure: "Bookings completed, and repeat use on both sides.",
  },
  {
    title: "An AI document assistant",
    assumption: "Model output is accurate enough that users trust it in their work.",
    mvp: "An evaluation set built first, a simple interface, and human review of results that validation rules or scoring flag as uncertain.",
    measure: "Accuracy on the evaluation set, how much users edit the output, and cost per document.",
  },
  {
    title: "A corporate innovation pilot",
    assumption: "One department will adopt a new tool if it fits their existing systems.",
    mvp: "Single sign-on, one integration and a pilot with one team.",
    measure: "Active use by the pilot team, and a decision to roll out further.",
  },
];

const PREPARE = [
  "Who the first users are, and the problem they have today",
  "What you already know: conversations, sign-ups, pre-orders or a prototype",
  "The assumption you are least sure of",
  "What would count as success for the first release",
  "Must-have features, and what you could live without",
  "Any deadline, such as a funding round, a pilot or an event",
  "Your budget range and who makes product decisions",
];

const VENDOR_QUESTIONS: { q: string; ours: ReactNode }[] = [
  { q: "What will our MVP prove, and how will we know?", ours: "We agree the assumption, the metric and the threshold before design starts." },
  { q: "What are you leaving out, and why?", ours: "You get a written later list with every deferred feature and the reason for deferring it." },
  {
    q: "Who owns the code and the accounts?",
    ours: (
      <>
        You do. Code and IP are assigned to you on payment under the contract, and the code lives in your
        repository. See <A href="/resources/hiring-developers/ip-protection-outsourced-teams/">IP protection with outsourced teams</A>.
      </>
    ),
  },
  { q: "How are scope changes handled?", ours: "Each change is agreed in writing, with its effect on price and timeline, before the work changes." },
  {
    q: "Can you work with our existing code or team?",
    ours: (
      <>
        Yes. We start with a code review and work in your repositories; see{" "}
        <A href="/resources/hiring-developers/onboarding-external-dev-team-codebase/">onboarding an external team</A>.
      </>
    ),
  },
];

const FAQS = [
  {
    question: "What is the difference between an MVP, a prototype and a proof of concept?",
    answer:
      "A proof of concept tests whether something can be built, and is usually thrown away. A prototype tests whether people understand and want the idea, using clickable screens rather than working software. An MVP is working, production-quality software for one core workflow, used by real customers so you can see whether they adopt it, return and pay. Many products go through all three in that order.",
  },
  {
    question: "How long does MVP development take?",
    answer:
      "It depends on the number of workflows, user roles, platforms and integrations. A web MVP with one workflow and few integrations is much quicker than a mobile marketplace with payments. We do not quote a standard number of weeks before discovery. Once the scope is agreed, you receive a written quote with milestones and an expected timeline.",
  },
  {
    question: "How much does MVP development cost?",
    answer:
      "Cost follows scope: workflows, roles, platforms, integrations, design and compliance needs, so every MVP is quoted individually. [Contact us](/contact) and you receive a free written quote that sets out what is included, the milestones and the expected timeline.",
  },
  {
    question: "Should we use no-code or custom development for our MVP?",
    answer:
      "Use no-code if your workflow fits what the platform does well and you mainly need to test demand. Custom MVP development is the better fit when the workflow is the differentiator, when per-user platform fees would hurt your margins, or when a no-code version has already proved the idea and is hitting its limits. See [low-code vs custom development](/compare/low-code-vs-custom-development/).",
  },
  {
    question: "Will you sign an NDA, and who owns the code?",
    answer:
      "Yes. We are happy to sign a non-disclosure agreement before you share detailed requirements. Code and intellectual property are assigned to you on payment under the contract, and the code lives in your repository. Our [contract guide](/resources/hiring-developers/nda-msa-sow-contract-stack/) explains how NDAs, MSAs and statements of work fit together.",
  },
  {
    question: "Does every MVP need payments?",
    answer:
      "No. Include payments when the assumption you are testing is whether people will pay; a hosted checkout or a manually invoiced pilot is often enough. If the open question is usability or demand, payments can wait until the evidence says the product is worth charging for.",
  },
  {
    question: "What if we need to change direction during the build?",
    answer:
      "That is often a sign the process is working, because prototype tests and early users are telling you something. Each change is agreed in writing with its effect on price and timeline, and is often traded against items on the later list.",
  },
  {
    question: "Will an MVP make us ready for investors?",
    answer:
      "No development partner can promise funding. What we can do is give you a clean codebase in your own repository, documentation and an architecture record, and help you prepare for [technical due diligence](/resources/application-development/technical-due-diligence/) if investors ask for one. The evidence from real users is usually what matters most.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Software product development", href: "/services/software-product-development/" },
  { label: "SaaS development", href: SAAS_PATH },
  { label: "UI/UX design", href: "/services/ui-ux-design/" },
  { label: "Web application development", href: "/web-development/web-application-development" },
  { label: "Mobile app development", href: "/mobile-app-development/mobile-development" },
  { label: "AI application development", href: "/services/ai-application-development/" },
  { label: "QA and software testing", href: "/services/qa-software-testing/" },
  { label: "Custom software development", href: CUSTOM_SOFTWARE_PATH },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "MVP development cost guide", href: "/cost/mvp-development-cost/" },
  { label: "Build vs buy framework", href: "/frameworks/build-vs-buy/" },
  { label: "Managing the product backlog", href: "/resources/product-management/managing-product-backlog/" },
  { label: "Design handoff from Figma to production", href: "/resources/ui-ux-design/design-handoff-figma-to-production/" },
  { label: "Feature flags", href: "/resources/software-engineering/feature-flags/" },
  { label: "Red flags when hiring a development company", href: "/resources/hiring-developers/red-flags-hiring-development-company/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const mvpDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: KEYWORDS,
  alternates: { canonical: canonicalUrl(MVP_PATH) },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: canonicalUrl(MVP_PATH),
    siteName: "ClickMasters",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(MVP_PATH);
  const offers = PROJECT_TYPES.map((x) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: x.title },
  }));
  // No FAQPage (FAQ rich results are limited to government and health sites),
  // no price (none is business-confirmed) and no rating markup.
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
        inLanguage: "en-US",
        dateModified: LAST_UPDATED,
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORGANIZATION_ID },
        about: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "MVP Development",
        alternateName: "Minimum viable product development",
        serviceType: "MVP development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "Software Development Services", url: canonicalUrl("/software-development") },
          { "@type": "Service", name: "Software Product Development", url: canonicalUrl("/services/software-product-development/") },
        ],
        hasOfferCatalog: { "@type": "OfferCatalog", name: "MVP development services", itemListElement: offers },
      },
      { ...breadcrumbJsonLd(CRUMBS), "@id": `${url}#breadcrumb` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2 text-sm text-white/65">
      {items.map((o) => (
        <li key={o} className="flex gap-2.5">
          <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300/80" />
          {o}
        </li>
      ))}
    </ul>
  );
}

export function MvpDevelopmentPage() {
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
              <p className={s.eyebrow}>MVP development services</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">
                {H1}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/65">
                ClickMasters is an MVP development company for US founders, startups and product
                teams. We help you decide what your minimum viable product must prove, test it as a prototype,
                then build a focused, production-quality MVP for real users, with the analytics to show
                whether it worked. Code and IP are assigned to you on payment, and nothing is built that the test
                does not need.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#plan" className={s.ctaPrimary}>
                  Plan Your MVP
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#process" className={s.ctaSecondary}>
                  See the Process
                </a>
              </div>
              <dl className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
                <div className="px-5 py-4">
                  <dt className="text-xs text-white/60">Building software since</dt>
                  <dd className="mt-1 text-2xl font-medium">{FOUNDED_YEAR}</dd>
                </div>
                <div className="px-5 py-4">
                  <dt className="text-xs text-white/60">Projects delivered</dt>
                  <dd className="mt-1 text-2xl font-medium">{PROJECTS_LABEL}</dd>
                </div>
                <div className="px-5 py-4">
                  <dt className="text-xs text-white/60">Clients served</dt>
                  <dd className="mt-1 text-2xl font-medium">{CLIENTS_LABEL}</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs text-white/55">
                Last updated <time dateTime={LAST_UPDATED}>December 23, 2026</time>
              </p>
            </div>

            <HeroFormCard formId="mvp_development_hero" title="Tell us about your MVP" />
          </div>

          <aside aria-labelledby="next-steps-heading" className={`${s.cardBase} mt-12 p-7 md:p-8`}>
            <h2 id="next-steps-heading" className="text-lg font-medium tracking-tight">
              What happens when you get in touch
            </h2>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                ["A reply from our team", `Within ${REPLY_TIME_HOURS} hours, with questions about your idea and the next step.`],
                ["A conversation about the riskiest assumption", "Who the users are, what the first release must prove and what can wait."],
                ["A written quote", "Once the scope is clear: what is included, the milestones and the expected timeline."],
              ].map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-xs text-cyan-200">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-medium text-white/90">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/55">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/10 pt-6 text-sm text-white/70">
              {["NDA before detailed requirements", "Free written quote with milestones", "Code and IP assigned to you on payment"].map((p) => (
                <li key={p} className="flex items-center gap-2.5">
                  <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-300" />
                  {p}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Body */}
      <div className={`${wrap} xl:grid xl:grid-cols-[minmax(0,1fr)_15rem] xl:gap-12`}>
        <aside className="hidden pt-20 xl:order-2 xl:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 [scrollbar-width:thin]">
            <OnThisPage items={TOC} cta={{ label: "Plan your MVP", href: "#plan" }} />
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

          {/* What it is */}
          <Section id="what-is">
            <Header
              id="what-is-heading"
              copy={{
                kicker: "Definition",
                title: "What minimum viable product development means",
                lead: (
                  <>
                    A minimum viable product is the smallest working version of a product that real
                    users can adopt, so you learn whether the idea works before paying for the full
                    build. Minimum means only what the test needs. Viable means the part you build
                    works well enough that users judge the idea, not the bugs. MVP development is one
                    part of our <A href="/software-development">software development services</A>.
                  </>
                ),
              }}
            />
            <Table caption="Proof of concept, prototype, MVP and full product compared" minWidth="min-w-[820px]" head={["", "Proof of concept", "Prototype", "MVP", "Full product"]}>
              {COMPARISON.map((r) => (
                <tr key={r.factor}>
                  <th scope="row" className={rowHead}>{r.factor}</th>
                  <td className={td}>{r.poc}</td>
                  <td className={td}>{r.prototype}</td>
                  <td className={`${td} text-white/85`}>{r.mvp}</td>
                  <td className={td}>{r.full}</td>
                </tr>
              ))}
            </Table>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Why fewer features give better evidence</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Every extra feature takes time to build and makes the results harder to read. If
                  users leave a product with ten features, you do not know which one failed them. An MVP
                  built around one workflow gives a clear answer sooner, and leaves budget for what the
                  answer tells you to do next.
                </p>
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">When an MVP is not the next step</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">A cheaper test may answer your question first:</p>
                <Bullets items={NOT_YET} className="mt-3 text-sm text-white/60" />
              </div>
            </div>
          </Section>

          {/* Assumptions */}
          <Section id="assumptions">
            <Header
              id="assumptions-heading"
              copy={{
                kicker: "Validation",
                title: "Start with the assumption your MVP has to prove",
                lead: "Every product idea rests on assumptions. An MVP should test the one that would sink the business if it were wrong, and you should agree what result counts as success before anything is built.",
              }}
            />
            <Table caption="Types of product assumptions, how each is tested and what a positive signal looks like" minWidth="min-w-[760px]" head={["Assumption", "The question", "How to test it", "A positive signal"]}>
              {ASSUMPTIONS.map((r) => (
                <tr key={r.type}>
                  <th scope="row" className={rowHead}>{r.type}</th>
                  <td className={td}>{r.question}</td>
                  <td className={td}>{r.test}</td>
                  <td className={td}>{r.signal}</td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Discovery */}
          <Section id="discovery">
            <Header
              id="discovery-heading"
              copy={{
                kicker: "Product strategy",
                title: "MVP product discovery and scope",
                lead: "Discovery turns an idea into a scope you can test: who it is for, what it must do and what can wait. It is where most budget is saved.",
              }}
            />
            <IconCardGrid items={DISCOVERY} />
            <h3 className="mt-14 text-lg font-medium tracking-tight">Build, fake or defer</h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60">
              Not every part of an MVP needs custom code. Doing some things by hand, or with existing
              tools, lets you test the idea sooner. This is our usual starting position; your
              assumptions may change it.
            </p>
            <Table caption="Which parts of an MVP to build, replace with existing tools or defer" minWidth="min-w-[720px]" head={["Part of the product", "Usual approach", "Why"]}>
              {BUILD_FAKE_DEFER.map((r) => (
                <tr key={r.item}>
                  <th scope="row" className={rowHead}>{r.item}</th>
                  <td className={`${td} text-white/85`}>{r.approach}</td>
                  <td className={td}>{r.why}</td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Design */}
          <Section id="design">
            <Header
              id="design-heading"
              copy={{
                kicker: "Design",
                title: "MVP design and prototyping",
                lead: "Testing screens with users before development is the cheapest way to change direction. Design for an MVP aims for clarity and speed, not polish for its own sake.",
              }}
            />
            <IconCardGrid items={DESIGN} />
          </Section>

          {/* Types */}
          <Section id="types">
            <Header
              id="types-heading"
              copy={{
                kicker: "What we build",
                title: "MVP development services by product type",
                lead: "The validation approach stays the same; the engineering changes with the product. Each card links to the service that covers that type in depth.",
              }}
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {PROJECT_TYPES.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className={`${s.cardBase} group flex flex-col p-7`}>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-sky-500/20 to-cyan-400/5 text-cyan-300">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-xl font-medium tracking-tight">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/60">{item.body}</p>
                    <div className="mt-auto pt-6">
                      <Link href={item.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-100">
                        {item.linkText}
                        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </Section>

          {/* Architecture */}
          <Section id="architecture">
            <Header
              id="architecture-heading"
              copy={{
                kicker: "Engineering",
                title: "Right-sized MVP software architecture",
                lead: "Good MVP software development means foundations that are safe and easy to change, not the architecture of a product with a million users. Not every MVP needs payments, multi-tenancy or enterprise features. We size each decision to the product in front of us and write down what was deferred.",
              }}
            />
            <Table caption="MVP architecture: what is needed at launch and what can wait" minWidth="min-w-[720px]" head={["Area", "What the MVP usually needs", "What can usually wait"]}>
              {ARCHITECTURE.map((r) => (
                <tr key={r.area}>
                  <th scope="row" className={rowHead}>{r.area}</th>
                  <td className={td}>{r.now}</td>
                  <td className={td}>{r.later}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              We usually start from mainstream tools that are quick to build with and easy to hire for,
              such as <A href="/technologies/nextjs/">Next.js</A>, <A href="/technologies/nodejs/">Node.js</A> or{" "}
              <A href="/technologies/python/">Python</A>, <A href="/technologies/postgresql/">PostgreSQL</A> and a major
              cloud such as <A href="/technologies/aws/">AWS</A>, and change them when the product needs
              something else. When an MVP has to build on an existing system, or traction calls for a larger
              design, a <A href="/software-development/software-architecture-consulting">software architecture review</A>{" "}
              sets out the options and their trade-offs.
            </p>
          </Section>

          {/* Process */}
          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we deliver",
                title: "Our MVP development process",
                lead: (
                  <>
                    Ten stages from idea to evidence. Some take days and some take weeks, depending on
                    what you already know. You approve the output of each stage before the next. Read
                    more about <A href="/process">how we run projects</A>.
                  </>
                ),
              }}
            />
            <ol className="mt-14 grid gap-5 md:grid-cols-2">
              {PROCESS.map((p, i) => (
                <li key={p.title} className={`${s.cardBase} flex flex-col p-6 md:p-7`}>
                  <span className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-xl font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{p.what}</p>
                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">What you receive</p>
                  <CheckList items={p.receive} />
                  <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed text-white/55">
                    <span className="text-white/75">Why it matters: </span>
                    {p.why}
                  </p>
                </li>
              ))}
            </ol>
          </Section>

          {/* Deliverables */}
          <Section id="deliverables">
            <Header
              id="deliverables-heading"
              copy={{
                kicker: "Deliverables",
                title: "What you receive from an MVP engagement",
                lead: "Everything below is yours, so you can continue with us, with another partner or with your own team.",
              }}
            />
            <Table caption="MVP development deliverables" minWidth="min-w-[560px]" head={["Deliverable", "What it contains"]}>
              {DELIVERABLES.map((r) => (
                <tr key={r.item}>
                  <th scope="row" className={rowHead}>{r.item}</th>
                  <td className={td}>{r.what}</td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* After launch */}
          <Section id="after-launch">
            <Header
              id="after-launch-heading"
              copy={{
                kicker: "After launch",
                title: "After the MVP launches",
                lead: "Launch is the start of the test, not the end of the project. What happens next depends on what users do.",
              }}
            />
            <IconCardGrid items={AFTER_LAUNCH} />
          </Section>

          {/* Who */}
          <Section id="who">
            <Header
              id="who-heading"
              copy={{
                kicker: "Who it is for",
                title: "Startup MVP development, and MVPs for established companies",
                lead: "The method is the same; the constraints differ.",
              }}
            />
            <IconCardGrid items={AUDIENCES} />
          </Section>

          {/* Cost */}
          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budgeting",
                title: "MVP development cost and timeline",
                lead: (
                  <>
                    Cost and timeline follow scope. <A href="/contact">Contact us</A> about your MVP and
                    you receive a free written quote that sets out what is included,
                    the milestones and the expected timeline.
                  </>
                ),
              }}
            />
            <Table caption="What affects MVP development cost and timeline" minWidth="min-w-[560px]" head={["Factor", "How it affects cost and time"]}>
              {COST_DRIVERS.map((r) => (
                <tr key={r.factor}>
                  <th scope="row" className={rowHead}>{r.factor}</th>
                  <td className={td}>{r.effect}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              Plan for running costs too: hosting, third-party services and any AI usage grow with your
              users. Weighing a no-code tool or an existing product first? Our{" "}
              <A href="/frameworks/build-vs-buy/">build vs buy framework</A> helps you compare them.
            </p>
            <div className={`${s.cardBase} mt-10 flex flex-col items-start justify-between gap-6 p-7 md:flex-row md:items-center`}>
              <div>
                <h3 className="text-lg font-medium tracking-tight">Get a written quote for your MVP</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/60">
                  Share the idea, the users and what you need to learn. We reply within {REPLY_TIME_HOURS} hours
                  with questions and the next step towards your quote.
                </p>
              </div>
              <a href="#plan" className={`${s.ctaPrimary} shrink-0`}>
                Get Your MVP Quote
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </a>
            </div>
          </Section>

          {/* Scenarios */}
          <Section id="scenarios">
            <Header
              id="scenarios-heading"
              copy={{
                kicker: "Illustrative examples",
                title: "Example MVP scenarios",
                lead: (
                  <>
                    These are illustrative scenarios that show how we would approach different MVPs.
                    They are not client projects. We have not yet published an MVP case study; our
                    published <A href="/case-studies">case studies</A> cover larger platform builds.
                  </>
                ),
              }}
            />
            <ul className="mt-12 grid gap-6 lg:grid-cols-2">
              {SCENARIOS.map((c) => (
                <li key={c.title} className={`${s.cardBase} flex h-full flex-col p-7`}>
                  <span className="self-start rounded-full border border-cyan-300/25 bg-cyan-300/[0.06] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-cyan-200">
                    Illustrative
                  </span>
                  <h3 className="mt-3 text-xl font-medium tracking-tight">{c.title}</h3>
                  <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                    <div>
                      <dt className="text-white/75">Assumption to test</dt>
                      <dd className="text-white/55">{c.assumption}</dd>
                    </div>
                    <div>
                      <dt className="text-white/75">Likely MVP</dt>
                      <dd className="text-white/55">{c.mvp}</dd>
                    </div>
                    <div>
                      <dt className="text-white/75">What we would measure</dt>
                      <dd className="text-white/55">{c.measure}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>
          </Section>

          {/* Prepare */}
          <Section id="prepare">
            <Header
              id="prepare-heading"
              copy={{
                kicker: "Before you hire",
                title: "Choosing an MVP development company",
                lead: "You do not need a specification. Rough answers to these questions make the first conversation far more useful.",
              }}
            />
            <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">What to prepare</h3>
                <Bullets items={PREPARE} className="mt-4 text-sm text-white/60" />
              </div>
              <div className="min-w-0 overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full min-w-[520px] border-collapse">
                  <caption className="sr-only">Questions to ask an MVP development company, and our answers</caption>
                  <thead className="bg-white/[0.03]">
                    <tr>
                      <th scope="col" className={th}>Ask every vendor</th>
                      <th scope="col" className={th}>Our answer</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {VENDOR_QUESTIONS.map((v) => (
                      <tr key={v.q}>
                        <th scope="row" className={rowHead}>{v.q}</th>
                        <td className={td}>{v.ours}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Section>

          {/* Form */}
          <Section id="plan">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300/80">
                  <span className="font-mono tracking-normal text-white/60">{String(TOC.findIndex((t) => t.id === "plan") + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-cyan-300/40" />
                  Start a project
                </p>
                <h2 id="plan-heading" className={h2Class}>
                  Plan your MVP with us
                </h2>
                <p className={s.lead}>
                  Tell us about the idea and who it is for. We reply within {REPLY_TIME_HOURS} hours
                  with questions and the next step towards a scope and a written quote.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">Helpful to include</h3>
                <Bullets
                  items={["The users and the problem", "What you already know, and what you are least sure of", "Where you are: idea, prototype or existing product", "Any deadline, budget range or existing code"]}
                  className="mt-3 text-sm text-white/60"
                />
                <p className="mt-6 text-sm text-white/50">
                  Need an NDA first? Say so in your message. Prefer to talk? <A href="/contact">Contact us</A>.
                </p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm compact formId="mvp_development_scoping" />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "MVP development FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          {/* Related */}
          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related software development services" items={RELATED_SERVICES} />
              <LinkList title="Guides for founders and product teams" items={RELATED_GUIDES} />
            </div>
            <SoftwareDevelopmentSiblings current={MVP_PATH} />
            <Link href="/software-development" className={`${s.cardBase} group mt-6 flex items-center justify-between gap-4 p-6`}>
              <span>
                <span className="block text-xs uppercase tracking-[0.3em] text-white/60">Part of our practice</span>
                <span className="mt-2 block text-xl font-medium tracking-tight group-hover:text-cyan-100">
                  Software development services overview
                </span>
                <span className="mt-1 block text-sm text-white/55">
                  Custom, enterprise, SaaS, MVP and desktop software, plus architecture, maintenance and modernization.
                </span>
              </span>
              <Blocks aria-hidden="true" className="h-6 w-6 shrink-0 text-cyan-300" />
            </Link>
          </Section>
        </div>
      </div>

      {/* Final CTA */}
      <section aria-labelledby="final-cta-heading" className={`${wrap} pb-28 pt-8`}>
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-[#08090b] px-8 py-16 text-center md:px-16 md:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(14,165,233,0.22),transparent_70%)]" />
          <div className="relative">
            <Rocket aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              Find out whether your idea works, before you build all of it
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Bring the idea, the evidence you have and the question you most need answered. We will
              help you decide the smallest release that answers it.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#plan" className={s.ctaPrimary}>
                Send Us Your MVP Idea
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

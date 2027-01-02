// AI, Data & Cloud pillar page (/ai-data-cloud-development): content only.
// Layout, metadata and structured data come from LongFormPillar. Every href is
// an existing route (checked against content/*.ts); nothing here invents a URL.
import { REPLY_TIME_HOURS } from "@/lib/company";
import {
  ArrowLeftRight,
  BarChart3,
  Bot,
  Boxes,
  Brain,
  Briefcase,
  Cloud,
  CloudCog,
  CloudUpload,
  Cpu,
  Database,
  Factory,
  GitBranch,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  Layers,
  LayoutDashboard,
  LifeBuoy,
  Lock,
  MessageSquare,
  MessagesSquare,
  Network,
  PieChart,
  Plug,
  RefreshCw,
  Server,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Target,
  Truck,
  Workflow,
} from "lucide-react";
import {
  A,
  LongFormPillar,
  longFormPillarMetadata,
  type IconCard,
  type IndustryCard,
  type LongFormPillarData,
  type PillarServiceSection,
} from "./LongFormPillar";

const SERVICES: PillarServiceSection[] = [
  {
    id: "ai-applications",
    icon: Cpu,
    title: "AI Application Development",
    href: "/services/ai-application-development/",
    body: (
      <>
        Some products are built around AI from the start: a platform that reads contracts, triages
        support tickets or recommends next actions. We design these applications end to end,
        including the interface, the data the model relies on, the evaluation that proves it works
        and the controls that keep it safe in production. The{" "}
        <A href="/cost/ai-application-development-cost/">AI application cost guide</A> explains the
        main budget drivers.
      </>
    ),
    useCases: [
      "Document review and extraction platforms",
      "Decision-support tools for analysts and operators",
      "New AI-first products for a specific industry",
    ],
    benefits: [
      "AI that is part of a complete, usable product",
      "Measured accuracy before launch, not hope",
      "Architecture that can swap models as they improve",
    ],
    linkText: "Explore AI application development",
  },
  {
    id: "ai-agents",
    icon: Bot,
    title: "AI Agent Development",
    href: "/ai-data-cloud-development/ai-agent-development",
    body: (
      <>
        An AI agent does more than answer: it plans steps, uses tools and systems on your behalf and
        reports back. We build agents that look up records, update tickets, draft documents or run
        multi-step back-office tasks, with permissions, approval steps and full logs so people stay
        in control. New to the idea? Start with{" "}
        <A href="/resources/ai-development/what-is-agentic-ai/">what agentic AI is</A>.
      </>
    ),
    useCases: [
      "Support agents that resolve routine requests end to end",
      "Research and reporting agents for internal teams",
      "Operations agents that move work between systems",
    ],
    benefits: [
      "Routine work completed, not just suggested",
      "Human approval where the stakes are high",
      "Every action logged and reviewable",
    ],
    linkText: "Learn about AI agent development",
  },
  {
    id: "generative-ai",
    icon: Sparkles,
    title: "Generative AI Development",
    href: "/ai-data-cloud-development/generative-ai-development",
    body: (
      <>
        Generative AI can draft, summarize, translate and search across your own content. We build
        these features on retrieval-augmented generation, grounding answers in your documents so
        each one can be traced to its source, and choose between prompting, retrieval and fine-tuning
        using the approach in our{" "}
        <A href="/resources/ai-development/fine-tuning-vs-rag-vs-prompting/">fine-tuning vs RAG vs prompting guide</A>.
      </>
    ),
    useCases: [
      "Knowledge assistants over internal documents",
      "Drafting proposals, reports and replies",
      "AI search and copilots inside your product",
    ],
    benefits: [
      "Answers grounded in your own data, with sources",
      "Hours saved on writing and research",
      "Guardrails against inaccurate or unsafe output",
    ],
    linkText: "See generative AI development",
  },
  {
    id: "machine-learning",
    icon: Brain,
    title: "Machine Learning Development",
    href: "/ai-data-cloud-development/machine-learning-development",
    body: (
      <>
        Machine learning finds patterns in historical data to predict what happens next: which
        customers may leave, how much stock you will need, which transactions look suspicious. We
        prepare the data, train and validate models with frameworks such as{" "}
        <A href="/technologies/pytorch/">PyTorch</A>, and deploy them with monitoring that detects
        when accuracy starts to drift.
      </>
    ),
    useCases: [
      "Demand forecasting and inventory planning",
      "Churn, risk and lead scoring",
      "Anomaly and fraud detection",
    ],
    benefits: [
      "Decisions based on evidence, not instinct",
      "Models monitored and retrained over time",
      "Predictions delivered inside existing tools",
    ],
    linkText: "Explore machine learning development",
  },
  {
    id: "nlp",
    icon: MessagesSquare,
    title: "Natural Language Processing",
    href: "/technologies/nlp/",
    body: (
      <>
        Much business information sits in free text: emails, tickets, contracts, reviews and call
        notes. Natural language processing turns it into structure, classifying requests, extracting
        names, dates and amounts, detecting sentiment and routing work automatically. Combined with{" "}
        <A href="/solutions/document-processing/">intelligent document processing</A>, it removes a
        large share of manual reading and re-keying.
      </>
    ),
    useCases: [
      "Classifying and routing emails and tickets",
      "Extracting data from contracts and forms",
      "Analysing reviews, surveys and call transcripts",
    ],
    benefits: [
      "Less manual reading and data entry",
      "Faster responses to customers",
      "Insight from text that was previously ignored",
    ],
    linkText: "Read about natural language processing",
  },
  {
    id: "ai-automation",
    icon: Workflow,
    title: "AI Automation Development",
    href: "/ai-data-cloud-development/ai-automation-development",
    body: (
      <>
        Traditional automation follows fixed rules; AI automation can also handle the messy parts,
        such as reading an invoice, sorting a request or suggesting where a case should go. We
        combine AI steps with business rules, system integrations and human approval, using{" "}
        <A href="/solutions/workflow-automation/">workflow automation</A> to track the work and,
        where legacy screens leave no alternative,{" "}
        <A href="/solutions/rpa-development/">robotic process automation</A>.
      </>
    ),
    useCases: [
      "Reading invoices, orders and claims into your systems",
      "Classifying and routing emails and requests",
      "Preparing approvals for a person to decide",
    ],
    benefits: [
      "Less reading, sorting and retyping by hand",
      "Uncertain cases sent to a person, not guessed",
      "Every automated step tracked and auditable",
    ],
    linkText: "Explore AI automation development",
  },
  {
    id: "ai-integration",
    icon: Plug,
    title: "Custom AI Integration",
    href: "/web-development/api-development",
    body: (
      <>
        You rarely need a new system to benefit from AI. We integrate models from providers such as{" "}
        <A href="/technologies/openai/">OpenAI</A> and{" "}
        <A href="/technologies/anthropic-claude/">Anthropic Claude</A> into the CRM, ERP, help desk or
        product you already run, through secure APIs that control what data is shared, log usage and
        manage cost. Our <A href="/compare/openai-vs-claude-vs-gemini/">model comparison</A> helps
        you choose a provider.
      </>
    ),
    useCases: [
      "AI summaries and drafting inside your CRM",
      "Smart search added to an existing portal",
      "Classification steps in current workflows",
    ],
    benefits: [
      "AI value without replacing existing systems",
      "Control over data sharing and spend",
      "Freedom to change model provider later",
    ],
    linkText: "Explore API and AI integration services",
  },
  {
    id: "chatbots",
    icon: MessageSquare,
    title: "Intelligent Chatbot Development",
    href: "/services/chatbot-development/",
    body: (
      <>
        Modern chatbots understand natural questions, answer from your own knowledge base and hand
        over to a person with full context when they should. We build them for websites, apps and
        messaging channels, connected to order, booking and account data. Our{" "}
        <A href="/cost/chatbot-development-cost/">chatbot cost guide</A> covers typical budgets.
      </>
    ),
    useCases: [
      "24/7 customer support and order status",
      "Internal help desks for HR and IT questions",
      "Lead qualification and appointment booking",
    ],
    benefits: [
      "Instant answers at any hour",
      "Lower support volume for routine questions",
      "Smooth hand-off to human agents",
    ],
    linkText: "Learn about chatbot development",
  },
];

const DATA_SERVICES: IconCard[] = [
  {
    icon: Database,
    title: "Data Engineering",
    body: (
      <>
        <A href="/ai-data-cloud-development/data-engineering">Data engineering</A> brings scattered data from
        applications, spreadsheets and SaaS tools into one reliable, well-modelled platform that
        every report and model can trust.
      </>
    ),
  },
  {
    icon: GitBranch,
    title: "Data Pipeline Development",
    body: (
      <>
        <A href="/ai-data-cloud-development/data-engineering#pipelines">Automated pipelines</A> extract,
        clean and load data on a schedule or in real time, with validation checks and alerts so broken
        data never quietly reaches a dashboard.
      </>
    ),
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    body: (
      <>
        Our <A href="/ai-data-cloud-development/data-analytics">data analytics</A> work answers concrete questions:
        where margin is lost, which channels bring profitable customers, and what drives delays.
      </>
    ),
  },
  {
    icon: PieChart,
    title: "Business Intelligence Solutions",
    body: (
      <>
        <A href="/solutions/bi-dashboards/">BI dashboards</A> give leaders a single, agreed version
        of key metrics, refreshed automatically and drillable down to the underlying records.
      </>
    ),
  },
  {
    icon: LayoutDashboard,
    title: "Data Visualization",
    body: (
      <>
        Clear charts and <A href="/solutions/analytics-dashboards/">analytics dashboards</A>{" "}
        designed around the decisions people make, not around every number that happens to exist.
      </>
    ),
  },
  {
    icon: Server,
    title: "Database Architecture",
    body: (
      <>
        <A href="/services/database-development/">Database design and development</A> on{" "}
        <A href="/technologies/postgresql/">PostgreSQL</A> and other engines, with schemas, indexing
        and backups that keep applications fast and data safe.
      </>
    ),
  },
  {
    icon: ArrowLeftRight,
    title: "Data Integration",
    body: (
      <>
        APIs, event streams and <A href="/services/data-migration/">data migration</A> move
        information between systems accurately, so records stay consistent everywhere they appear.
      </>
    ),
  },
  {
    icon: Boxes,
    title: "Data Management Solutions",
    body: "Ownership, quality rules, access control and retention policies that keep data accurate, compliant and ready for AI, rather than a growing liability.",
  },
];

const CLOUD_SERVICES: IconCard[] = [
  {
    icon: Cloud,
    title: "Cloud Application Development",
    body: (
      <>
        <A href="/services/cloud-application-development/">Cloud applications</A> built to scale
        automatically, recover from failures and release updates without downtime.
      </>
    ),
  },
  {
    icon: Network,
    title: "Cloud Infrastructure Architecture",
    body: (
      <>
        Networks, environments and services designed for your workload, defined as code with{" "}
        <A href="/technologies/terraform/">Terraform</A> so every environment is reproducible.
      </>
    ),
  },
  {
    icon: CloudUpload,
    title: "Cloud Migration",
    body: (
      <>
        Planned <A href="/ai-data-cloud-development/cloud-migration">cloud migration</A> from on-premise servers or
        another provider, choosing the right path for each application using the{" "}
        <A href="/resources/cloud-devops/cloud-migration-6rs/">6 Rs of migration</A>.
      </>
    ),
  },
  {
    icon: Plug,
    title: "Cloud Integration",
    body: "Connecting cloud services, SaaS platforms and on-premise systems through APIs, queues and events, so data flows reliably across a hybrid estate.",
  },
  {
    icon: GitBranch,
    title: "DevOps & CI/CD",
    body: (
      <>
        <A href="/ai-data-cloud-development/devops-services">DevOps services</A> and{" "}
        <A href="/services/ci-cd-implementation/">CI/CD pipelines</A> that test and deploy every
        change automatically, making releases frequent, small and safe.
      </>
    ),
  },
  {
    icon: RefreshCw,
    title: "Cloud Application Modernization",
    body: (
      <>
        Re-architecting monoliths into{" "}
        <A href="/services/cloud-native-development/">cloud-native services</A>, containers and
        managed databases, step by step and without disrupting users.
      </>
    ),
  },
  {
    icon: Layers,
    title: "Scalable Cloud Solutions",
    body: (
      <>
        Autoscaling, caching and the right compute model for each workload. Our{" "}
        <A href="/compare/kubernetes-vs-serverless/">Kubernetes vs serverless comparison</A>{" "}
        explains the trade-offs.
      </>
    ),
  },
  {
    icon: ShieldCheck,
    title: "Cloud Security & Infrastructure Management",
    body: (
      <>
        Identity, encryption, monitoring and patching to a{" "}
        <A href="/resources/cloud-devops/cloud-security-baseline/">cloud security baseline</A>, backed
        by our <A href="/services/cybersecurity-services/">cybersecurity services</A>.
      </>
    ),
  },
];

const INDUSTRIES: IndustryCard[] = [
  {
    icon: HeartPulse,
    name: "Healthcare",
    text: "Clinical documentation assistants, patient triage and appointment demand forecasting, built with strict controls on protected health information.",
    links: [{ label: "Healthcare AI and data", href: "/industries/healthcare/" }],
  },
  {
    icon: Landmark,
    name: "Finance and FinTech",
    text: "Fraud detection, credit risk scoring, automated reconciliation and document checks, with explainable decisions and full audit trails.",
    links: [
      { label: "Finance analytics", href: "/industries/finance/" },
      { label: "FinTech AI solutions", href: "/industries/fintech/" },
    ],
  },
  {
    icon: ShoppingCart,
    name: "E-commerce and Retail",
    text: "Product recommendations, demand forecasting, AI search and customer service chat that scale with seasonal traffic.",
    links: [
      { label: "E-commerce AI", href: "/industries/ecommerce/" },
      { label: "Retail analytics", href: "/industries/retail/" },
    ],
  },
  {
    icon: GraduationCap,
    name: "Education",
    text: "Personalized learning paths, AI tutoring assistants and analytics that show where learners struggle.",
    links: [{ label: "Education technology", href: "/industries/education/" }],
  },
  {
    icon: Factory,
    name: "Manufacturing",
    text: "Predictive maintenance, quality inspection with computer vision and production analytics connected to plant systems.",
    links: [{ label: "Manufacturing AI and data", href: "/industries/manufacturing/" }],
  },
  {
    icon: Truck,
    name: "Logistics",
    text: "Route and capacity optimization, ETA prediction and real-time tracking data platforms running in the cloud.",
    links: [
      { label: "Logistics data platforms", href: "/industries/logistics/" },
      { label: "Supply chain analytics", href: "/industries/supply-chain/" },
    ],
  },
  {
    icon: Home,
    name: "Real Estate",
    text: "Property valuation models, lead scoring, document extraction for leases and market dashboards.",
    links: [{ label: "Real estate AI solutions", href: "/industries/real-estate/" }],
  },
  {
    icon: Briefcase,
    name: "Professional Services",
    text: "Knowledge assistants over past work, proposal drafting, time and utilization analytics and secure client data rooms.",
    links: [{ label: "AI for professional services", href: "/industries/professional-services/" }],
  },
];

const TECH: IconCard[] = [
  {
    icon: Sparkles,
    title: "AI APIs and LLM integrations",
    body: (
      <>
        Large language models from <A href="/technologies/openai/">OpenAI</A> and{" "}
        <A href="/technologies/anthropic-claude/">Anthropic Claude</A>, orchestrated with{" "}
        <A href="/technologies/langchain/">LangChain</A> where it adds value or called directly
        when it does not (see <A href="/compare/langchain-vs-direct-api/">LangChain vs direct API</A>).
      </>
    ),
  },
  {
    icon: Database,
    title: "Retrieval and vector databases",
    body: (
      <>
        <A href="/technologies/rag/">Retrieval-augmented generation</A> backed by{" "}
        <A href="/technologies/vector-databases/">vector databases</A> to ground AI answers in your
        own documents and data.
      </>
    ),
  },
  {
    icon: Brain,
    title: "Machine learning frameworks",
    body: (
      <>
        <A href="/technologies/pytorch/">PyTorch</A> and{" "}
        <A href="/technologies/tensorflow/">TensorFlow</A> for custom models, plus{" "}
        <A href="/technologies/computer-vision/">computer vision</A> and{" "}
        <A href="/technologies/nlp/">NLP</A> techniques for images and text.
      </>
    ),
  },
  {
    icon: Server,
    title: "Python, Node.js, React and Next.js",
    body: (
      <>
        <A href="/technologies/python/">Python</A> for data and model work,{" "}
        <A href="/technologies/nodejs/">Node.js</A> for APIs and real-time services, and{" "}
        <A href="/technologies/react/">React</A> with <A href="/technologies/nextjs/">Next.js</A>{" "}
        for the interfaces people use.
      </>
    ),
  },
  {
    icon: Cloud,
    title: "AWS, Azure and Google Cloud",
    body: (
      <>
        We build on <A href="/technologies/aws/">AWS</A>,{" "}
        <A href="/technologies/azure/">Microsoft Azure</A> and{" "}
        <A href="/technologies/google-cloud/">Google Cloud</A>, and help you choose with our{" "}
        <A href="/compare/aws-vs-azure-vs-google-cloud/">cloud provider comparison</A>.
      </>
    ),
  },
  {
    icon: CloudCog,
    title: "Containers, infrastructure as code and CI/CD",
    body: (
      <>
        <A href="/technologies/docker/">Docker</A> and{" "}
        <A href="/technologies/kubernetes/">Kubernetes</A> for portable workloads,{" "}
        <A href="/technologies/terraform/">Terraform</A> for infrastructure, and automated pipelines
        for testing and deployment.
      </>
    ),
  },
];

const PROCESS = [
  {
    title: "Business Discovery & Requirements",
    text: "We identify the decisions, tasks or bottlenecks worth improving, agree how success will be measured and confirm where AI, data or cloud genuinely adds value.",
  },
  {
    title: "Data and Technical Assessment",
    text: "We review the data you have, its quality and access, plus your current systems and infrastructure, so the plan is built on facts rather than assumptions.",
  },
  {
    title: "AI & Cloud Architecture",
    text: "We choose models, data stores and cloud services, and design for security, cost, scalability and the ability to swap components as technology changes.",
  },
  {
    title: "Solution Design",
    text: "Workflows, interfaces and human review points are designed with the people who will use the system, including what happens when the AI is unsure.",
  },
  {
    title: "Development & Integration",
    text: "We build in short iterations, connecting to your existing systems early and evaluating AI output against real examples from the start.",
  },
  {
    title: "Testing & Security Validation",
    text: "Functional, load and security testing, plus AI-specific evaluation for accuracy, bias, prompt injection and data leakage before anything goes live.",
  },
  {
    title: "Deployment",
    text: "Infrastructure is provisioned as code and released through automated pipelines, often to a limited group first so results can be checked in real conditions.",
  },
  {
    title: "Monitoring & Continuous Improvement",
    text: "We track accuracy, cost, performance and usage, retrain or tune models as data changes, and keep cloud resources right-sized.",
  },
];

const REASONS = [
  {
    icon: Target,
    title: "Business-driven AI solutions",
    text: "We start from a measurable business problem and will tell you when a simpler, non-AI solution is the better investment.",
  },
  {
    icon: Workflow,
    title: "Practical automation strategies",
    text: "We automate the steps that are frequent, slow and well understood first, with people kept in the loop where judgement matters.",
  },
  {
    icon: Layers,
    title: "Scalable cloud architecture",
    text: "Infrastructure is designed for growth and reliability, defined as code and monitored, so it scales without surprises in performance or cost.",
  },
  {
    icon: Database,
    title: "Data-focused engineering",
    text: "AI is only as good as the data behind it, so we invest in clean pipelines, sound models of your data and clear ownership.",
  },
  {
    icon: Lock,
    title: "Secure development practices",
    text: "Least-privilege access, encryption, private model endpoints where needed and testing for AI-specific risks protect your data and customers.",
  },
  {
    icon: Plug,
    title: "Custom technology integration",
    text: "We fit AI, data and cloud services into the systems you already run instead of forcing a platform change.",
  },
  {
    icon: LifeBuoy,
    title: "Ongoing technical support",
    text: "Models drift and cloud estates change, so we stay on to monitor, tune and improve, or hand over with full documentation.",
  },
];

const RELATED_SERVICES = [
  { label: "AI agents for business", href: "/solutions/ai-agents/" },
  { label: "Cloud-native development", href: "/services/cloud-native-development/" },
  { label: "CI/CD implementation", href: "/services/ci-cd-implementation/" },
  { label: "Cybersecurity services", href: "/services/cybersecurity-services/" },
  { label: "Database development", href: "/services/database-development/" },
  { label: "Data migration services", href: "/services/data-migration/" },
];

const RELATED_SOLUTIONS = [
  { label: "AI chatbot solutions", href: "/solutions/ai-chatbot-solutions/" },
  { label: "Voice AI solutions", href: "/solutions/voice-ai/" },
  { label: "Fraud detection systems", href: "/solutions/fraud-detection/" },
  { label: "Recommendation engines", href: "/solutions/recommendation-engines/" },
  { label: "Intelligent document processing", href: "/solutions/document-processing/" },
  { label: "Explore all business solutions", href: "/business-solutions" },
];

const RELATED_PILLARS = [
  { title: "Software Development", href: "/software-development", text: "Custom, enterprise, SaaS, MVP and desktop software." },
  { title: "Web Development", href: "/web-development", text: "Websites, web apps, e-commerce, APIs and PWAs." },
  { title: "Mobile App Development", href: "/mobile-app-development", text: "iOS, Android, Flutter and React Native apps." },
  { title: "Business Solutions", href: "/business-solutions", text: "CRM, ERP, booking, healthcare and workflow systems." },
  { title: "Teams & Modernization", href: "/software-engineering-teams-modernization", text: "Dedicated teams, augmentation and modernization." },
];

const CASE_STUDIES = [
  { title: "Logistics fleet management platform case study", href: "/case-studies/logistics-fleet-management-platform/" },
  { title: "E-commerce operations platform case study", href: "/case-studies/ecommerce-ops-platform/" },
  { title: "Healthcare telehealth platform case study", href: "/case-studies/healthcare-telehealth-platform/" },
];

const FAQS = [
  {
    question: "What are AI development services?",
    answer:
      "AI development services cover the design, building and operation of software that uses artificial intelligence, such as language models, machine learning and computer vision, to understand content, make predictions or complete tasks. They usually include strategy and use-case selection, data preparation, model selection or training, integration with existing systems, evaluation and ongoing monitoring.",
  },
  {
    question: "How can AI help my business?",
    answer:
      "AI is most valuable where work is frequent, repetitive and based on information: answering common customer questions, reading and extracting data from documents, drafting content, routing requests, forecasting demand and spotting anomalies. The best starting point is a specific, measurable process. Our [AI readiness assessment guide](/resources/ai-development/ai-readiness-assessment/) helps you find it.",
  },
  {
    question: "What is generative AI development?",
    answer:
      "Generative AI development builds features that create content, such as text, summaries, answers, code or images, using large language models and related models. For business use, these features are usually grounded in your own data through retrieval-augmented generation and wrapped in guardrails. See our [generative AI development](/ai-data-cloud-development/generative-ai-development) service.",
  },
  {
    question: "What is an AI agent?",
    answer:
      "An AI agent is software that uses a language model to plan and carry out multi-step tasks, calling tools and systems such as your CRM, calendar or database to get work done rather than only producing text. Well-designed agents operate within clear permissions, ask for approval on sensitive actions and log every step. Learn more about [AI agent development](/ai-data-cloud-development/ai-agent-development).",
  },
  {
    question: "How much does custom AI development cost?",
    answer:
      "Cost depends on the use case, the state of your data, integration work, accuracy and compliance requirements, and ongoing model usage fees. Integrating an AI feature into an existing system costs much less than building a new AI product or training a custom model. Our [AI application cost guide](/cost/ai-application-development-cost/) and [AI agent cost guide](/cost/ai-agent-cost/) explain typical ranges.",
  },
  {
    question: "What is machine learning development?",
    answer:
      "Machine learning development creates models that learn from historical data to make predictions or classifications, for example forecasting sales, scoring leads or detecting fraud. It involves preparing data, training and validating models, deploying them into applications and monitoring them so they stay accurate as conditions change.",
  },
  {
    question: "What is cloud application development?",
    answer:
      "Cloud application development means building software designed to run on cloud platforms such as AWS, Azure or Google Cloud, using managed services, containers and automation so the application scales with demand, recovers from failures and can be updated frequently without downtime. See our [cloud application development](/services/cloud-application-development/) service.",
  },
  {
    question: "What is cloud migration?",
    answer:
      "Cloud migration is the process of moving applications, data and infrastructure from on-premise servers or another provider to the cloud. Each application may be rehosted, re-platformed, refactored or replaced depending on its value and condition. A planned [cloud migration](/ai-data-cloud-development/cloud-migration) reduces downtime and risk and avoids carrying old problems into the new environment.",
  },
  {
    question: "How can businesses automate workflows using AI?",
    answer:
      "Start by mapping a process and identifying steps that involve reading, deciding or moving information. Rules-based automation handles the predictable steps, AI handles judgement-based ones such as classifying a request or extracting invoice data, and people review exceptions. Our [AI automation development](/ai-data-cloud-development/ai-automation-development) work follows this pattern.",
  },
  {
    question: "Can AI be integrated into existing business software?",
    answer:
      "Yes, and it is often the fastest way to see value. Through APIs, AI features such as summarization, search, classification and drafting can be added to CRMs, ERPs, help desks and custom applications without replacing them, with controls over which data is sent to models and how results are used.",
  },
];

const DATA: LongFormPillarData = {
  path: "/ai-data-cloud-development",
  crumb: "AI, Data & Cloud",
  title: "AI Development Services | Data & Cloud Engineering | ClickMasters",
  description:
    "AI agents, generative AI, machine learning, data engineering, BI and cloud development for practical business results. Talk to the ClickMasters engineering team.",
  h1: "AI, Data & Cloud Development Services for Intelligent Businesses",
  hero: {
    kicker: "Artificial intelligence development company",
    intro:
      "ClickMasters helps businesses put artificial intelligence to practical use. We build AI applications and agents that take on real work, the data infrastructure that makes them reliable and the scalable cloud platforms they run on, all connected to the systems your teams already use.",
    points: [
      "AI tied to measurable outcomes",
      "Clean, trusted data foundations",
      "Secure, scalable cloud platforms",
      "Integrated with your existing systems",
    ],
    image: {
      src: "/images/api.webp",
      width: 1200,
      height: 896,
      alt: "Network of connected glass server modules linked by glowing data cables, representing integrated AI, data and cloud services",
      caption: "Connected services exchanging data across a cloud platform.",
    },
    form: { formId: "ai_data_cloud_pillar_hero", title: "Tell us about your AI, data or cloud project" },
    exploreLabel: "Explore Our Services",
  },
  schema: {
    serviceName: "AI, Data & Cloud Development Services",
    serviceType: "Artificial intelligence, data and cloud development",
    catalogName: "AI development services",
  },
  intro: {
    kicker: "Why it matters",
    title: "How AI, data and cloud are reshaping business",
    lead: "AI has moved from experiment to everyday tool. Businesses now use it to answer customers, read documents, forecast demand and automate back-office work. The organizations that benefit most pair AI with sound data and dependable cloud infrastructure.",
    cards: [
      {
        title: "Where AI delivers business value",
        body: [
          "Answering routine customer and employee questions",
          "Extracting data from documents and emails",
          "Drafting, summarizing and searching knowledge",
          "Forecasting demand, risk and churn",
          "Automating multi-step work between systems",
        ],
      },
      {
        title: "Why data engineering comes first",
        body: (
          <>
            AI and analytics are only as reliable as the data feeding them. When customer, order
            and operations data are scattered and inconsistent, models give poor answers and
            dashboards disagree.{" "}
            <A href="/ai-data-cloud-development/data-engineering">Data engineering</A> consolidates, cleans and
            governs that data, which is why it is usually the first investment we recommend.
          </>
        ),
      },
      {
        title: "Cloud-native architecture, security and automation",
        body: (
          <>
            Cloud-native applications are built from managed services and containers that scale on
            demand, recover automatically and ship updates many times a week. With identity
            controls, encryption and monitoring set up from day one, the cloud becomes more secure
            than most on-premise estates, and automation removes the manual operations work that
            slows teams down. Our{" "}
            <A href="/ai-data-cloud-development/devops-services">DevOps practice</A> keeps that infrastructure
            healthy.
          </>
        ),
      },
      {
        title: "How ClickMasters approaches AI and cloud engineering",
        body: (
          <>
            We begin with a business process and a measurable goal, test AI on your real examples
            before building at scale, and keep people in control of important decisions. The same
            discipline runs through our{" "}
            <A href="/software-development">software development</A>,{" "}
            <A href="/web-development">web</A> and{" "}
            <A href="/mobile-app-development">mobile</A> practices, so AI features arrive inside
            products that are well built in every other way too.
          </>
        ),
      },
    ],
  },
  services: {
    kicker: "Core AI services",
    title: "Our AI development services",
    lead: "Eight AI services, from integrating a model into an existing tool to building AI-first products and autonomous agents. Each links to a page with more detail.",
    navLabel: "AI development services on this page",
    items: SERVICES,
  },
  featureSections: [
    {
      id: "data-services",
      kicker: "Data engineering & analytics",
      title: "Data engineering and analytics services",
      lead: "Most organizations already hold the data they need to make better decisions; it is simply scattered, inconsistent or hard to reach. We turn it into a dependable asset that powers operational reporting, strategic planning and AI.",
      items: DATA_SERVICES,
    },
    {
      id: "cloud-services",
      kicker: "Cloud development",
      title: "Cloud development services",
      lead: "The cloud gives businesses capacity on demand, higher reliability and faster releases, provided it is architected and run well. These services cover building for the cloud, moving to it and operating it securely and efficiently.",
      items: CLOUD_SERVICES,
    },
  ],
  industries: {
    kicker: "Industries",
    title: "AI, data and cloud solutions by industry",
    lead: (
      <>
        Each sector has its own data, regulations and high-value use cases. We apply AI and cloud
        where they make a practical difference. See all{" "}
        <A href="/industries">industries we support</A>.
      </>
    ),
    items: INDUSTRIES,
  },
  technology: {
    kicker: "Technology",
    title: "AI, data and cloud technologies we use",
    lead: (
      <>
        We choose technologies on merit for each project and remain independent of any single AI or
        cloud vendor. See our full <A href="/technologies">technology stack</A>.
      </>
    ),
    items: TECH,
  },
  process: {
    kicker: "How we work",
    title: "Our AI, data and cloud development process",
    lead: (
      <>
        Eight stages move a project from a business question to a monitored solution in
        production. You review progress at every stage, and you can read more about our{" "}
        <A href="/process">delivery process</A>.
      </>
    ),
    steps: PROCESS,
  },
  reasons: {
    kicker: "Why ClickMasters",
    title: "Why choose ClickMasters for AI, data and cloud",
    lead: "AI and cloud projects succeed on judgement as much as on technology. Here is how we approach them.",
    items: REASONS,
  },
  related: {
    title: "Related AI, cloud and business solutions",
    services: RELATED_SERVICES,
    solutions: RELATED_SOLUTIONS,
    pillars: RELATED_PILLARS,
    caseStudies: CASE_STUDIES,
    caseStudiesAnchor: "data and platform case studies",
    guides: [
      { label: "What is agentic AI?", href: "/resources/ai-development/what-is-agentic-ai/" },
      { label: "Fine-tuning vs RAG vs prompting", href: "/resources/ai-development/fine-tuning-vs-rag-vs-prompting/" },
      { label: "AI readiness assessment", href: "/resources/ai-development/ai-readiness-assessment/" },
      { label: "The 6 Rs of cloud migration", href: "/resources/cloud-devops/cloud-migration-6rs/" },
      { label: "AI for business ebook", href: "/ebooks/ai-for-business-guide/" },
      { label: "All insights and resources", href: "/resources" },
    ],
  },
  faq: { title: "AI, data and cloud questions, answered", items: FAQS },
  finalCta: {
    title: "Build Smarter Business Solutions With AI, Data & Cloud Technology.",
    text: `Tell us about the process you want to improve, the data you have or the platform you need. We aim to reply within ${REPLY_TIME_HOURS} hours with a practical first step, including an honest view of where AI will and will not pay off.`,
  },
};

export const aiDataCloudMetadata = longFormPillarMetadata(DATA);

export function AiDataCloudPillar() {
  return <LongFormPillar d={DATA} />;
}

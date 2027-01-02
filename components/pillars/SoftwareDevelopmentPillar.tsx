// Software Development pillar page (/software-development): content only.
// Layout, metadata and structured data come from LongFormPillar. Every href is
// an existing route (checked against content/*.ts); nothing here invents a URL.
import { REPLY_TIME_HOURS } from "@/lib/company";
import {
  BarChart3,
  Boxes,
  Building2,
  Cloud,
  Code2,
  Database,
  Factory,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  Layers,
  LifeBuoy,
  Monitor,
  Plug,
  Rocket,
  RefreshCw,
  Scale,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Truck,
  Users,
  Workflow,
  Briefcase,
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
    id: "custom-software",
    icon: Code2,
    title: "Custom Software Development",
    href: "/software-development/custom-software-development",
    body: (
      <>
        When a business process is the thing that sets you apart, forcing it into a generic tool
        erodes the advantage. We design and build software around the way your teams actually
        work: your rules, your approvals, your data and the systems you already rely on. Before we
        recommend a build, we test the idea against packaged options using our{" "}
        <A href="/frameworks/build-vs-buy/">build vs buy framework</A>, so you invest in custom
        code only where it pays back.
      </>
    ),
    useCases: [
      "Operations platforms that replace spreadsheets and email chains",
      "Quoting, pricing and order tools with business-specific rules",
      "Internal portals that join data from several systems",
    ],
    benefits: [
      "Software that fits the process instead of the reverse",
      "No per-seat licence costs that grow with headcount",
      "Full ownership of the code and the roadmap",
    ],
    linkText: "Explore custom software development",
  },
  {
    id: "enterprise-software",
    icon: Building2,
    title: "Enterprise Software Development",
    href: "/software-development/enterprise-software-development",
    body: (
      <>
        Enterprise systems serve many departments at once, so they live or die on access control,
        auditability and integration. We build platforms with role-based permissions, complete
        audit trails and single sign-on, connected to the ERP, CRM, identity and reporting systems
        already in place. Delivery is phased so departments adopt the platform one at a time
        without disrupting day-to-day work.
      </>
    ),
    useCases: [
      "Cross-department workflow and case management",
      "Employee, partner and vendor portals",
      "Compliance-sensitive records and document systems",
    ],
    benefits: [
      "One source of truth across teams",
      "Security and audit controls designed in, not bolted on",
      "Integration with existing enterprise systems",
    ],
    linkText: "See our enterprise software development approach",
  },
  {
    id: "saas",
    icon: Cloud,
    title: "SaaS Development",
    href: "/software-development/saas-development",
    body: (
      <>
        Building a software product for many customers adds problems an internal tool never has:
        tenant isolation, subscription billing, self-service onboarding, usage limits and an admin
        console for your own team. We architect SaaS products so the first release is lean enough
        to launch quickly but structured to grow without a rewrite. If you are still estimating,
        our <A href="/cost/saas-development-cost/">SaaS development cost guide</A> sets out the
        main cost drivers.
      </>
    ),
    useCases: [
      "Turning an internal tool or service into a product",
      "Vertical SaaS for a specific industry",
      "B2B platforms with plans, seats and usage billing",
    ],
    benefits: [
      "Multi-tenant architecture planned from day one",
      "Billing, onboarding and admin tooling included",
      "A foundation that scales with paying customers",
    ],
    linkText: "Explore SaaS development services",
  },
  {
    id: "mvp",
    icon: Rocket,
    title: "MVP Development",
    href: "/software-development/mvp-development",
    body: (
      <>
        An MVP exists to answer the riskiest question about a new product with real users, as
        cheaply as possible. We work with you to cut the scope to the features that test that
        question, then build them properly, with clean code and sound architecture, so a
        successful MVP becomes the base of the full product instead of a throwaway prototype.
      </>
    ),
    useCases: [
      "Validating a startup idea with early customers",
      "Testing a new revenue line inside an established company",
      "Producing a working product for investor conversations",
    ],
    benefits: [
      "Faster, lower-risk route to real user feedback",
      "Scope decisions tied to clear success measures",
      "Code that can grow into the full product",
    ],
    linkText: "Plan your MVP with us",
  },
  {
    id: "desktop",
    icon: Monitor,
    title: "Desktop Application Development",
    href: "/software-development/desktop-application-development",
    body: (
      <>
        Some work still belongs on the desktop: tools that must run offline, talk to local
        hardware, process large files quickly or stay inside a secured network. We build Windows,
        macOS and Linux applications, natively or with cross-platform frameworks such as{" "}
        <A href="/technologies/electron/">Electron</A>, with installers, auto-updates and the
        same engineering standards as our web and cloud work.
      </>
    ),
    useCases: [
      "Field, lab and point-of-operation tools that work offline",
      "Software that controls scanners, printers or instruments",
      "High-performance data and media processing",
    ],
    benefits: [
      "Native performance and device access",
      "Works without a reliable connection",
      "Managed updates across every installation",
    ],
    linkText: "Read about desktop application development",
  },
  {
    id: "architecture",
    icon: Layers,
    title: "Software Architecture & Consulting",
    href: "/software-development/software-architecture-consulting",
    body: (
      <>
        The most expensive software decisions are the ones that are hard to reverse: how a system
        is divided, where data lives and how components communicate. Our architects review
        existing systems or design new ones, weighing options such as a{" "}
        <A href="/compare/monolith-vs-microservices/">modular monolith or microservices</A>, and
        record each decision and its reasoning so future teams understand the system they inherit.
      </>
    ),
    useCases: [
      "Architecture for a new platform before development starts",
      "Diagnosing scaling, reliability or cost problems",
      "Technical due diligence before an acquisition or investment",
    ],
    benefits: [
      "Fewer costly rewrites later",
      "Decisions documented, not locked in one person's head",
      "Independent, vendor-neutral recommendations",
    ],
    linkText: "Talk to our software architecture consultants",
  },
  {
    id: "maintenance",
    icon: LifeBuoy,
    title: "Software Maintenance & Support",
    href: "/software-development/software-maintenance-support",
    body: (
      <>
        Software starts ageing the day it launches. Frameworks release security patches, operating
        systems change and users ask for improvements. Our support teams monitor production
        systems, fix issues, keep dependencies current and work through a planned improvement
        backlog, whether we built the software or are taking it over from another team.
      </>
    ),
    useCases: [
      "Ongoing care for a newly launched application",
      "Taking over software from a previous vendor",
      "Security patching and dependency upgrades",
    ],
    benefits: [
      "Issues handled to agreed response times",
      "Fewer surprises from outdated dependencies",
      "Steady, planned improvement after launch",
    ],
    linkText: "Find out about software maintenance and support",
  },
  {
    id: "modernization",
    icon: RefreshCw,
    title: "Legacy Software Modernization",
    href: "/services/legacy-software-modernization/",
    body: (
      <>
        Legacy systems often hold years of business logic that nobody wants to lose, yet they are
        slow to change and hard to staff. We modernize in stages, typically wrapping the old
        system with APIs and replacing it piece by piece using the{" "}
        <A href="/resources/architecture/strangler-fig-legacy-replacement/">strangler fig approach</A>,
        so the business keeps running while risk and technical debt come down. Our{" "}
        <A href="/cost/legacy-modernization-cost/">legacy modernization cost guide</A> explains
        how scope affects budget.
      </>
    ),
    useCases: [
      "Replacing ageing desktop or on-premise business systems",
      "Moving monolithic applications to the cloud",
      "Exposing legacy data through modern APIs",
    ],
    benefits: [
      "Modernization without a risky big-bang cut-over",
      "Business logic preserved and documented",
      "Easier hiring and faster change afterwards",
    ],
    linkText: "Explore legacy software modernization",
  },
];

const OUTCOMES: IconCard[] = [
  {
    icon: Boxes,
    title: "Operational efficiency",
    body: (
      <>
        Custom software removes duplicate data entry and the hand-offs that slow teams down. A{" "}
        <A href="/solutions/erp-development/">right-sized ERP</A> or an{" "}
        <A href="/solutions/inventory-management-system/">inventory management system</A> gives
        operations one accurate picture instead of several disagreeing spreadsheets.
      </>
    ),
  },
  {
    icon: Workflow,
    title: "Workflow automation",
    body: (
      <>
        Approvals, routing and routine updates can run on rules instead of reminders.{" "}
        <A href="/solutions/workflow-automation/">Workflow automation software</A> tracks every
        step, while{" "}
        <A href="/ai-data-cloud-development/ai-automation-development">AI automation</A> handles
        items that someone would otherwise have to read first.
      </>
    ),
  },
  {
    icon: Users,
    title: "Customer management",
    body: (
      <>
        A <A href="/solutions/crm-development/">CRM built around your sales process</A> keeps
        pipeline, history and follow-ups in one place, and a{" "}
        <A href="/solutions/customer-portal/">customer portal</A> lets clients serve themselves.
      </>
    ),
  },
  {
    icon: BarChart3,
    title: "Business reporting",
    body: (
      <>
        Leaders get dependable numbers when reporting is built on clean data.{" "}
        <A href="/solutions/analytics-dashboards/">Analytics dashboards</A> turn operational data
        into views people actually use, refreshed automatically.
      </>
    ),
  },
  {
    icon: Database,
    title: "Data management",
    body: (
      <>
        <A href="/ai-data-cloud-development/data-engineering">Data engineering</A> consolidates information
        scattered across systems, and a{" "}
        <A href="/solutions/document-management-system/">document management system</A> keeps
        files versioned, searchable and properly secured.
      </>
    ),
  },
  {
    icon: Scale,
    title: "Business scalability",
    body: (
      <>
        Well-architected software absorbs more users, locations and transactions without
        proportional cost. Compare options for growth in our{" "}
        <A href="/business-solutions">business solutions guide</A>.
      </>
    ),
  },
];

const INDUSTRIES: IndustryCard[] = [
  {
    icon: HeartPulse,
    name: "Healthcare",
    text: "Clinical workflow, patient engagement and practice management software built with privacy safeguards and interoperability in mind.",
    links: [{ label: "Healthcare software development", href: "/industries/healthcare/" }],
  },
  {
    icon: Landmark,
    name: "Finance and FinTech",
    text: "Platforms for lending, payments, accounting and financial operations, where accuracy, audit trails and security come first.",
    links: [
      { label: "Finance software", href: "/industries/finance/" },
      { label: "FinTech development", href: "/industries/fintech/" },
    ],
  },
  {
    icon: ShoppingCart,
    name: "E-commerce and Retail",
    text: "Order management, inventory, fulfilment and customer systems that keep online and in-store channels in step.",
    links: [
      { label: "E-commerce software", href: "/industries/ecommerce/" },
      { label: "Retail software", href: "/industries/retail/" },
    ],
  },
  {
    icon: GraduationCap,
    name: "Education",
    text: "Learning platforms, student administration and course delivery tools for schools, universities and training providers.",
    links: [{ label: "Education software development", href: "/industries/education/" }],
  },
  {
    icon: Home,
    name: "Real Estate",
    text: "Property, leasing and transaction management systems, plus portals for owners, tenants and agents.",
    links: [{ label: "Real estate software development", href: "/industries/real-estate/" }],
  },
  {
    icon: Truck,
    name: "Logistics",
    text: "Dispatch, tracking, fleet and warehouse software that gives operations real-time visibility across the network.",
    links: [{ label: "Logistics software development", href: "/industries/logistics/" }],
  },
  {
    icon: Factory,
    name: "Manufacturing",
    text: "Production planning, quality, maintenance and shop-floor data systems connected to ERP and equipment.",
    links: [{ label: "Manufacturing software development", href: "/industries/manufacturing/" }],
  },
  {
    icon: Briefcase,
    name: "Professional Services",
    text: "Client portals, project and resource management, time tracking and billing for firms that sell expertise.",
    links: [{ label: "Professional services software", href: "/industries/professional-services/" }],
  },
];

const TECH: IconCard[] = [
  {
    icon: Code2,
    title: "Frontend: React and Next.js",
    body: (
      <>
        <A href="/technologies/react/">React</A> gives us a component model for complex, fast
        interfaces, and <A href="/technologies/nextjs/">Next.js</A> adds server rendering and
        routing for applications that need speed and search visibility, usually written in{" "}
        <A href="/technologies/typescript/">TypeScript</A>.
      </>
    ),
  },
  {
    icon: Plug,
    title: "Backend: Node.js, Python and .NET",
    body: (
      <>
        <A href="/technologies/nodejs/">Node.js</A> suits real-time and API-heavy services,{" "}
        <A href="/technologies/python/">Python</A> is our choice for data and AI-adjacent work, and{" "}
        <A href="/technologies/dotnet/">.NET</A> fits many enterprise environments.
      </>
    ),
  },
  {
    icon: Smartphone,
    title: "Mobile: Flutter and React Native",
    body: (
      <>
        When software needs a mobile companion, <A href="/mobile-app-development/flutter-app-development">Flutter</A> and{" "}
        <A href="/mobile-app-development/react-native">React Native</A> deliver iOS and Android apps from a
        shared codebase.
      </>
    ),
  },
  {
    icon: Database,
    title: "Databases",
    body: (
      <>
        <A href="/technologies/postgresql/">PostgreSQL</A> is our default relational database,
        with <A href="/technologies/mysql/">MySQL</A>,{" "}
        <A href="/technologies/mongodb/">MongoDB</A> and{" "}
        <A href="/technologies/redis/">Redis</A> where the data model or workload calls for them.
      </>
    ),
  },
  {
    icon: Cloud,
    title: "Cloud infrastructure",
    body: (
      <>
        We deploy to <A href="/technologies/aws/">AWS</A>,{" "}
        <A href="/technologies/azure/">Azure</A> and{" "}
        <A href="/technologies/google-cloud/">Google Cloud</A>, packaged with{" "}
        <A href="/technologies/docker/">Docker</A> and orchestrated with{" "}
        <A href="/technologies/kubernetes/">Kubernetes</A> when scale requires it.
      </>
    ),
  },
  {
    icon: Plug,
    title: "APIs and integrations",
    body: (
      <>
        Well-documented <A href="/technologies/rest-api/">REST</A> and{" "}
        <A href="/technologies/graphql/">GraphQL</A> APIs connect your software to payment,
        accounting, CRM and identity providers. See our{" "}
        <A href="/web-development/api-development">API development and integration</A> service.
      </>
    ),
  },
];

const PROCESS = [
  {
    title: "Discovery & Requirements",
    text: "We interview the people who will use and run the software, map current workflows and agree goals, constraints and how success will be measured.",
  },
  {
    title: "Planning & Architecture",
    text: "Features are prioritized into a realistic first release, and the architecture, data model, integrations and security approach are designed and documented.",
  },
  {
    title: "UI/UX Design",
    text: "User journeys and clickable prototypes are reviewed with real users before development, so expensive changes happen on screens, not in code.",
  },
  {
    title: "Development & Engineering",
    text: "Work is delivered in short milestones with regular demos of working software, code review on every change and continuous integration.",
  },
  {
    title: "Quality Assurance & Testing",
    text: "Automated and manual testing, performance checks and security review run throughout development, not only at the end.",
  },
  {
    title: "Deployment",
    text: "Releases go out through automated pipelines with monitoring, rollback plans and, where needed, rehearsed data migration.",
  },
  {
    title: "Maintenance & Continuous Improvement",
    text: "After launch we monitor, patch and improve the software, guided by real usage and your roadmap.",
  },
];

const REASONS = [
  {
    icon: Code2,
    title: "A genuinely custom approach",
    text: "We start from your process and goals, not from a template or a favourite framework, and we will tell you when an existing product is the better choice.",
  },
  {
    icon: Layers,
    title: "Architecture built to scale",
    text: "Systems are designed for the load, data growth and team size you expect in the coming years, with decisions recorded so they can be revisited.",
  },
  {
    icon: ShieldCheck,
    title: "Quality-focused engineering",
    text: "Code review, automated testing, security baselines and documentation are part of every milestone rather than optional extras.",
  },
  {
    icon: Users,
    title: "Transparent communication",
    text: "One accountable lead, regular demos of working software and written scope, so you always know what is done, what is next and why.",
  },
  {
    icon: Briefcase,
    title: "Business-oriented solutions",
    text: "Every feature is tied to an outcome such as time saved, revenue protected or risk reduced, which keeps budgets focused on what matters.",
  },
  {
    icon: LifeBuoy,
    title: "Long-term technical support",
    text: "We stay with the software after launch, or hand it over cleanly with documentation and training if your own team will run it.",
  },
];

const RELATED_SERVICES = [
  { label: "UI/UX design", href: "/services/ui-ux-design/" },
  { label: "QA and software testing", href: "/services/qa-software-testing/" },
  { label: "DevOps services", href: "/ai-data-cloud-development/devops-services" },
  { label: "Cloud application development", href: "/services/cloud-application-development/" },
  { label: "Dedicated development teams", href: "/services/dedicated-development-teams/" },
  { label: "IT consulting", href: "/services/it-consulting/" },
];

const RELATED_SOLUTIONS = [
  { label: "Custom ERP development", href: "/solutions/erp-development/" },
  { label: "Custom CRM development", href: "/solutions/crm-development/" },
  { label: "Employee portal development", href: "/solutions/employee-portal/" },
  { label: "Business intelligence dashboards", href: "/solutions/bi-dashboards/" },
  { label: "Inventory management systems", href: "/solutions/inventory-management-system/" },
  { label: "All business solutions", href: "/business-solutions" },
];

const RELATED_PILLARS = [
  { title: "Web Development", href: "/web-development", text: "Web applications, frontend, backend, e-commerce and APIs." },
  { title: "Mobile App Development", href: "/mobile-app-development", text: "Native and cross-platform apps, IoT and AR/VR." },
  { title: "AI, Data & Cloud", href: "/ai-data-cloud-development", text: "AI agents, machine learning, data platforms and cloud." },
  { title: "Business Solutions", href: "/business-solutions", text: "CRM, ERP, healthcare, booking and workflow systems." },
  { title: "Teams & Modernization", href: "/software-engineering-teams-modernization", text: "Dedicated teams, staff augmentation and modernization." },
];

const CASE_STUDIES = [
  { title: "Telehealth platform for a healthcare provider", href: "/case-studies/healthcare-telehealth-platform/" },
  { title: "Fleet management platform for a logistics operator", href: "/case-studies/logistics-fleet-management-platform/" },
  { title: "Operations platform for an e-commerce business", href: "/case-studies/ecommerce-ops-platform/" },
];

const FAQS = [
  {
    question: "What is custom software development?",
    answer:
      "Custom software development is the design, building and maintenance of software made for one organization's specific processes, users and systems. Unlike packaged products, it is shaped around how your business works, integrates with the tools you already use and is owned by you. See our [custom software development services](/software-development/custom-software-development) for how we deliver it.",
  },
  {
    question: "How much does custom software development cost?",
    answer:
      "Cost depends on the number of features and user roles, integration work, data migration, compliance requirements and the size of the team. A focused internal tool costs far less than a multi-department enterprise platform. Our [custom software development cost guide](/cost/custom-software-development-cost/) explains typical ranges, and a short discovery phase produces a fixed, itemized estimate for your project.",
  },
  {
    question: "How long does software development take?",
    answer:
      "A tightly scoped MVP or internal tool can often launch in a few months, while larger platforms are delivered in phases over a longer period, with the first useful release early. Discovery produces a milestone plan, so you know what will be delivered and when before development starts.",
  },
  {
    question: "What is the difference between custom and off-the-shelf software?",
    answer:
      "Off-the-shelf software is ready to use and shared by many customers, which makes it quicker to start but harder to adapt, and its licence costs often grow with your team. Custom software takes longer to build but fits your processes exactly, integrates cleanly and has no per-seat fees. Our [build vs buy framework](/frameworks/build-vs-buy/) helps you compare the two with your own numbers.",
  },
  {
    question: "Can our existing software be upgraded instead of replaced?",
    answer:
      "Often, yes. We start with an assessment of the code, architecture and data, then recommend the least disruptive route, which may be refactoring, adding APIs, moving to the cloud or replacing modules gradually. See our [legacy software modernization](/services/legacy-software-modernization/) service for how this works.",
  },
  {
    question: "Which technologies do you use?",
    answer:
      "Most projects use TypeScript with React or Next.js on the frontend, Node.js, Python or .NET on the backend, PostgreSQL or another suitable database, and AWS, Azure or Google Cloud for hosting. We choose the stack based on your requirements, existing systems and the team that will maintain the software.",
  },
  {
    question: "Is custom software suitable for small businesses?",
    answer:
      "Yes, when the right problem is chosen. Small businesses usually benefit most from focused tools that remove a costly manual process or connect systems that do not talk to each other. Starting small, for example with an [MVP](/software-development/mvp-development), keeps the investment proportionate.",
  },
  {
    question: "Do you provide ongoing software maintenance?",
    answer:
      "Yes. We offer monitoring, bug fixes, security updates, dependency upgrades and planned improvements through our [software maintenance and support](/software-development/software-maintenance-support) service, whether we built the software or are taking it over.",
  },
  {
    question: "Who owns the source code?",
    answer:
      "You do. Source code, documentation and infrastructure configuration are kept in your repositories and transferred to you, so you are free to continue with us, bring development in-house or work with another partner.",
  },
  {
    question: "Can you work alongside our in-house development team?",
    answer:
      "Yes. Our engineers can join your team, work in your repositories and follow your processes, or take ownership of a separate workstream. See [dedicated development teams](/services/dedicated-development-teams/) for the options.",
  },
];

const DATA: LongFormPillarData = {
  path: "/software-development",
  crumb: "Software Development",
  title: "Software Development Services for Businesses | ClickMasters",
  description:
    "Custom, enterprise, SaaS, MVP and desktop software development, plus architecture, modernization and support. Talk to ClickMasters about your project.",
  // Broad "software development services" intent; the commercial "custom software
  // development company / services" intent belongs to the supporting page.
  h1: "Software Development Services for Growing Businesses and Enterprises",
  hero: {
    kicker: "Software development company",
    intro:
      "ClickMasters is a software development company that designs, builds and supports custom software for growing businesses and enterprises. From focused internal tools to enterprise software development across departments, we turn complex processes into business software solutions that are secure, scalable and genuinely yours.",
    points: [
      "Built around your workflows",
      "You own the code and data",
      "Senior, accountable engineering",
      "Support long after launch",
    ],
    image: {
      src: "/images/application.webp",
      width: 1200,
      height: 896,
      alt: "Software operations dashboard showing system uptime graphs, latency, CPU and memory metrics and a system health monitor",
      caption: "Example of the monitoring and reporting we build into production software.",
    },
    form: { formId: "software_development_pillar_hero", title: "Tell us what you want to build" },
    exploreLabel: "Explore Our Services",
  },
  schema: {
    serviceName: "Software Development Services",
    serviceType: "Custom software development",
    catalogName: "Software development services",
  },
  intro: {
    kicker: "Why it matters",
    title: "What software development means for modern businesses",
    lead: "For most organizations, software is no longer a support function. It is how orders are taken, how work is assigned, how customers are served and how decisions are made. The quality of that software shapes how fast a business can move.",
    cards: [
      {
        title: "Why businesses invest in their own software",
        body: "Packaged tools are built for the average customer. As a business grows, the gap between how the tool works and how the team works widens, and people fill it with spreadsheets, copy-and-paste and workarounds. Custom software closes that gap: it encodes your rules, connects your systems and grows with you, without licence fees that climb with every new hire.",
      },
      {
        title: "How ClickMasters approaches software engineering",
        body: (
          <>
            We start with the problem, not the technology. Discovery documents real workflows
            with the people who perform them, architecture decisions are written down, and
            development happens in milestones you can see and test. Our{" "}
            <A href="/process">delivery process</A> is the same for every client, so quality
            does not depend on who happens to be on the project.
          </>
        ),
      },
      {
        title: "Business challenges better software removes",
        body: [
          "Data re-entered across several disconnected systems",
          "Approvals and hand-offs lost in email",
          "Reports assembled by hand and out of date on arrival",
          "Subscription costs that rise faster than the value delivered",
          "Legacy systems that are risky to change and hard to staff",
        ],
      },
      {
        title: "Scalable, secure and maintainable by design",
        body: "Scalable software handles more users and data without a rebuild. Secure software protects customer and business information through access control, encryption and regular patching. Maintainable software is tested, documented and structured so that new features stay affordable years after launch. We treat all three as requirements from the first sprint, which is what makes the investment last.",
      },
    ],
  },
  services: {
    kicker: "Core services",
    title: "Our software development services",
    lead: "Eight specialist services cover the full life of business software, from first idea to long-term operation. Each links to a dedicated page with more detail.",
    navLabel: "Software development services on this page",
    items: SERVICES,
  },
  featureSections: [
    {
      id: "outcomes",
      kicker: "Business solutions",
      title: "Where business software makes the biggest difference",
      lead: "The value of software shows up in day-to-day operations. These are the areas where custom systems usually make the biggest difference.",
      items: OUTCOMES,
    },
  ],
  industries: {
    kicker: "Industries",
    title: "Industries we serve",
    lead: (
      <>
        Every industry brings its own regulations, data and workflows. Our teams build with
        that context, so software fits the realities of your sector from the start. See all{" "}
        <A href="/industries">industries we work with</A>.
      </>
    ),
    items: INDUSTRIES,
  },
  technology: {
    kicker: "Technology",
    title: "Technologies we build with",
    lead: (
      <>
        We choose proven, well-supported technologies based on your requirements and the
        team that will maintain the software, not on fashion. Browse our full{" "}
        <A href="/technologies">technology stack</A>.
      </>
    ),
    items: TECH,
  },
  process: {
    kicker: "How we work",
    title: "Our software development process",
    lead: (
      <>
        Seven stages take your software from idea to long-term operation. You see working
        software regularly and approve each milestone before the next begins. Read more about{" "}
        <A href="/process">how we deliver projects</A>.
      </>
    ),
    steps: PROCESS,
  },
  reasons: {
    kicker: "Why ClickMasters",
    title: "Why choose ClickMasters for software development",
    lead: "Choosing a development partner is choosing who you will rely on for years. Here is what working with us looks like in practice.",
    items: REASONS,
  },
  related: {
    title: "Related services, solutions and practices",
    services: RELATED_SERVICES,
    solutions: RELATED_SOLUTIONS,
    pillars: RELATED_PILLARS,
    caseStudies: CASE_STUDIES,
    caseStudiesAnchor: "software development case studies",
    guides: [
      { label: "Modular monoliths: where most teams should start", href: "/resources/architecture/modular-monoliths/" },
      { label: "Custom software development cost guide", href: "/cost/custom-software-development-cost/" },
      { label: "The MVP trap", href: "/resources/product-management/the-mvp-trap/" },
      { label: "Build vs buy framework", href: "/frameworks/build-vs-buy/" },
      { label: "Technical debt: why startups should care", href: "/blogs/technical-debt-why-startups-should-care/" },
      { label: "All insights and resources", href: "/resources" },
    ],
  },
  faq: { title: "Software development questions, answered", items: FAQS },
  finalCta: {
    title: "Ready to Build Software That Moves Your Business Forward?",
    text: `Tell us what is slowing your business down or what you want to launch. We will review it and aim to reply within ${REPLY_TIME_HOURS} hours with an honest recommendation, including when an existing product would serve you better.`,
  },
};

export const softwareDevelopmentMetadata = longFormPillarMetadata(DATA);

export function SoftwareDevelopmentPillar() {
  return <LongFormPillar d={DATA} />;
}

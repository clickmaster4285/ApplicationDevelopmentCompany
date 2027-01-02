// Teams & Modernization pillar page (/software-engineering-teams-modernization):
// content only. Layout, metadata and structured data come from LongFormPillar.
// Every href is an existing route (checked against content/*.ts). Team and
// engagement descriptions only cover what the existing service pages offer; no
// commercial terms (rates, notice periods, overlap hours) are stated here.
import { REPLY_TIME_HOURS } from "@/lib/company";
import {
  Activity,
  Bot,
  Briefcase,
  ClipboardCheck,
  Cloud,
  Compass,
  Database,
  Factory,
  FlaskConical,
  Gauge,
  Globe2,
  GraduationCap,
  Handshake,
  HeartPulse,
  Home,
  Landmark,
  Layers,
  LifeBuoy,
  Lightbulb,
  MessageSquare,
  Network,
  Plug,
  RefreshCw,
  Repeat,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Target,
  Truck,
  UserPlus,
  Users,
  Wrench,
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

const TEAMS: PillarServiceSection[] = [
  {
    id: "dedicated-teams",
    icon: Users,
    title: "Dedicated Software Development Teams",
    href: "/services/dedicated-development-teams/",
    body: (
      <>
        A dedicated team is a named group of engineers who work only on your product, following your
        roadmap and priorities, while we handle hiring, employment and delivery infrastructure. Your
        product owner decides what gets built; our delivery lead runs standups, code review and
        day-to-day flow. Teams combine developers with QA, DevOps and design skills that flex as the
        roadmap changes. See the <A href="/cost/dedicated-team-cost/">dedicated team cost guide</A>{" "}
        for what affects the cost, or <A href="/contact">contact us</A> for a free written quote.
      </>
    ),
    useCases: [
      "Building and evolving a product over the long term",
      "Adding a second team alongside your in-house engineers",
      "Owning a product area or platform end to end",
    ],
    benefits: [
      "Capacity without a long recruiting cycle",
      "Context that builds up quarter after quarter",
      "Skills that flex in and out as needs change",
    ],
    linkText: "Explore dedicated development teams",
  },
  {
    id: "staff-augmentation",
    icon: UserPlus,
    title: "IT Staff Augmentation",
    href: "/services/it-staff-augmentation/",
    body: (
      <>
        Staff augmentation places our engineers directly inside your existing team, working in
        your sprints, repositories and review process under your management. It fills a capacity gap
        or a missing specialism, such as DevOps, QA automation or AI engineering, without a full
        hiring process, and if someone is not the right fit we replace them with a proper handover.
        Our <A href="/cost/staff-augmentation-rates/">staff augmentation rates guide</A> explains the
        cost factors.
      </>
    ),
    useCases: [
      "A deadline moved but the team did not grow",
      "A specialist skill blocking a generalist team",
      "Covering a departure while you hire permanently",
    ],
    benefits: [
      "Engineers productive inside your process quickly",
      "You keep full control of priorities and code",
      "Scale up or down as workload changes",
    ],
    linkText: "Learn about IT staff augmentation",
  },
  {
    id: "remote-teams",
    icon: Globe2,
    title: "Remote Development Teams",
    href: "/resources/hiring-developers/managing-remote-development-teams/",
    body: (
      <>
        All of our team models work remotely, so the practices that make remote collaboration work
        are part of how we operate: standups and demos scheduled within your working day, written
        status updates, shared tools such as Jira, GitHub and Slack, and documentation that keeps
        knowledge out of any single person&apos;s head. Our guide to{" "}
        <A href="/resources/hiring-developers/nearshore-vs-offshore/">nearshore vs offshore teams</A>{" "}
        covers the trade-offs honestly.
      </>
    ),
    useCases: [
      "Companies without local access to the skills they need",
      "Distributed product organizations",
      "Teams that want structured async communication",
    ],
    benefits: [
      "Access to engineers beyond your local market",
      "Clear rituals instead of status-call guesswork",
      "Documentation that survives team changes",
    ],
    linkText: "Read our guide to managing remote development teams",
  },
  {
    id: "custom-teams",
    icon: Layers,
    title: "Custom Engineering Teams",
    href: "/services/software-development-outsourcing/",
    body: (
      <>
        When you would rather hand over delivery entirely, we assemble a team shaped around your
        project, with the mix of product, design, engineering and QA it needs, and take
        responsibility for the outcome against agreed milestones. Scope is agreed after discovery,
        changes are priced before work proceeds and the code and IP are yours. Our{" "}
        <A href="/resources/hiring-developers/staff-augmentation-vs-dedicated-team-vs-outsourcing/">comparison of augmentation, dedicated teams and outsourcing</A>{" "}
        helps you pick the right model.
      </>
    ),
    useCases: [
      "A defined product or platform to build",
      "Organizations without an engineering department",
      "Modernization programs with a clear end state",
    ],
    benefits: [
      "One partner accountable for delivery",
      "Milestones and scope agreed in writing",
      "Team composition matched to the project",
    ],
    linkText: "See software development outsourcing",
  },
  {
    id: "full-stack-teams",
    icon: Network,
    title: "Full-Stack Development Teams",
    href: "/web-development/full-stack-development",
    body: (
      <>
        Full-stack teams own features from database to interface, which removes hand-offs between
        separate frontend and backend groups. They are typically built on TypeScript, React and
        Node.js or Python, and fit naturally with the work described on our{" "}
        <A href="/web-development">web development</A> page.
      </>
    ),
    useCases: [
      "Web platforms and SaaS products",
      "Feature teams that ship complete slices",
      "Small product teams that need breadth",
    ],
    benefits: [
      "Faster feature delivery with fewer hand-offs",
      "Shared ownership of the whole stack",
      "Consistent code and data models",
    ],
    linkText: "Explore full-stack development",
  },
  {
    id: "mobile-teams",
    icon: Smartphone,
    title: "Mobile Application Development Teams",
    href: "/mobile-app-development/mobile-development",
    body: (
      <>
        Mobile teams bring Flutter, React Native, Swift or Kotlin engineers together with mobile QA
        and backend support, so app releases, store submissions and OS upgrades stay on schedule.
        See our <A href="/mobile-app-development">mobile app development</A> practice for the full
        range of mobile work.
      </>
    ),
    useCases: [
      "Building a new iOS and Android app",
      "Adding mobile capacity to a web-focused team",
      "Taking over an existing app",
    ],
    benefits: [
      "Platform-specific expertise when needed",
      "Device testing and store releases handled",
      "Continuity across OS and SDK upgrades",
    ],
    linkText: "See mobile app development",
  },
  {
    id: "ai-teams",
    icon: Bot,
    title: "AI Engineering Teams",
    href: "/services/ai-application-development/",
    body: (
      <>
        AI engineers build retrieval-augmented generation, agents and machine learning features
        into real products. Because AI experience is easy to overstate on a CV, we vet for shipped
        production work, not experiments. Explore the wider{" "}
        <A href="/ai-data-cloud-development">AI, data and cloud</A> practice for the services these
        teams deliver.
      </>
    ),
    useCases: [
      "Adding AI features to an existing product",
      "Building agents and knowledge assistants",
      "Strengthening a team that lacks AI skills",
    ],
    benefits: [
      "Engineers with production AI experience",
      "Evaluation and safety built into delivery",
      "Knowledge transferred to your own team",
    ],
    linkText: "Explore AI application development",
  },
];

const MODERNIZATION: PillarServiceSection[] = [
  {
    id: "legacy-modernization",
    icon: RefreshCw,
    title: "Legacy Software Modernization",
    href: "/services/legacy-software-modernization/",
    body: (
      <>
        We treat a legacy system as a specification to be mined, not rubbish to be replaced. The
        usual path is to stabilize it first, wrap it with APIs for quick integration wins, then
        replace it module by module using the{" "}
        <A href="/resources/architecture/strangler-fig-legacy-replacement/">strangler fig pattern</A>,
        so the business keeps running throughout.
      </>
    ),
    useCases: [
      "Desktop or on-premise systems built many years ago",
      "Software only one or two people understand",
      "Platforms on unsupported languages or databases",
    ],
    benefits: [
      "No risky big-bang cut-over",
      "Business rules preserved and documented",
      "Lower risk and faster change afterwards",
    ],
    linkText: "Explore legacy software modernization",
  },
  {
    id: "application-modernization",
    icon: Cloud,
    title: "Application Modernization",
    href: "/services/cloud-native-development/",
    body: (
      <>
        Many applications are sound in their logic but outdated in how they run. Application
        modernization moves them onto current frameworks, containers and managed services, adds
        automated deployment and observability, and breaks out components that need to scale
        independently, without rewriting what still works.
      </>
    ),
    useCases: [
      "Monoliths that are hard to deploy or scale",
      "Apps on end-of-life frameworks",
      "Systems lacking monitoring and automation",
    ],
    benefits: [
      "Easier, more frequent releases",
      "Better reliability and visibility",
      "Investment in existing logic protected",
    ],
    linkText: "See cloud-native application development",
  },
  {
    id: "reengineering",
    icon: Wrench,
    title: "Software Reengineering",
    href: "/services/application-reengineering/",
    body: (
      <>
        When the software works but every change takes too long, reengineering restructures the
        code from within: untangling dependencies, adding the tests that make change safe, and
        paying down the debt recorded in a{" "}
        <A href="/resources/software-engineering/technical-debt-registers/">technical debt register</A>.
        Users see the same product; developers get a codebase they can move quickly in.
      </>
    ),
    useCases: [
      "Small changes regularly breaking other features",
      "Codebases with little or no automated testing",
      "Preparing a system for major new features",
    ],
    benefits: [
      "Faster, safer development",
      "Fewer regressions in production",
      "Knowledge captured in tests and documentation",
    ],
    linkText: "Learn about software reengineering",
  },
  {
    id: "cloud-migration",
    icon: Cloud,
    title: "Cloud Migration & Modernization",
    href: "/ai-data-cloud-development/cloud-migration",
    body: (
      <>
        Moving to the cloud is a chance to fix problems, not just relocate them. We assess each
        application and choose whether to rehost, re-platform or refactor it, following the{" "}
        <A href="/resources/cloud-devops/cloud-migration-6rs/">6 Rs of cloud migration</A>, then
        migrate in planned waves with rehearsed cut-overs.
      </>
    ),
    useCases: [
      "Leaving an ageing data centre or server room",
      "Consolidating hosting providers",
      "Preparing systems for scale or new regions",
    ],
    benefits: [
      "Less hardware to manage and replace",
      "Elastic capacity and better resilience",
      "Migration with minimal downtime",
    ],
    linkText: "Explore cloud migration services",
  },
  {
    id: "database-modernization",
    icon: Database,
    title: "Database Modernization",
    href: "/services/data-migration/",
    body: (
      <>
        Outdated or overloaded databases limit everything built on them. We upgrade engines,
        redesign schemas, move data to modern platforms and validate every record, using{" "}
        <A href="/resources/software-engineering/zero-downtime-database-migrations/">zero-downtime migration techniques</A>{" "}
        so applications stay available. Our{" "}
        <A href="/services/database-development/">database development</A> team then keeps
        performance healthy.
      </>
    ),
    useCases: [
      "Unsupported database versions",
      "Slow queries and reporting bottlenecks",
      "Consolidating several databases into one",
    ],
    benefits: [
      "Faster queries and reports",
      "Data validated, not just copied",
      "Supported, secure database platforms",
    ],
    linkText: "See data migration services",
  },
  {
    id: "architecture-modernization",
    icon: Compass,
    title: "Architecture Modernization",
    href: "/software-development/software-architecture-consulting",
    body: (
      <>
        Architecture shapes how fast a system can change. We help organizations move from tightly
        coupled designs to well-bounded modules or services, often choosing a{" "}
        <A href="/resources/architecture/modular-monoliths/">modular monolith</A> before
        microservices, and record each decision so the reasoning outlives the people who made it.
      </>
    ),
    useCases: [
      "Systems that cannot scale with the business",
      "Teams blocking each other in one codebase",
      "Planning a multi-year platform roadmap",
    ],
    benefits: [
      "Independent, faster-moving teams",
      "Clear boundaries that limit risk",
      "Documented, defensible decisions",
    ],
    linkText: "Talk to our software architecture consultants",
  },
  {
    id: "api-modernization",
    icon: Plug,
    title: "API Modernization",
    href: "/web-development/api-development",
    body: (
      <>
        Older systems often expose data through file drops, direct database access or brittle
        point-to-point connections. We replace these with secure, documented APIs and sensible{" "}
        <A href="/resources/software-engineering/api-versioning-strategies/">versioning strategies</A>,
        which also makes the legacy system easier to replace later.
      </>
    ),
    useCases: [
      "Exposing legacy data to new web and mobile apps",
      "Replacing fragile file-based integrations",
      "Opening a platform to partners",
    ],
    benefits: [
      "Reliable, secure integrations",
      "New products built without touching old code",
      "A clean seam for gradual replacement",
    ],
    linkText: "Explore API development and integration",
  },
  {
    id: "performance",
    icon: Gauge,
    title: "Application Performance Optimization",
    href: "/services/application-performance-optimization/",
    body: (
      <>
        Slow software costs users, sales and cloud budget. We measure where time and money actually
        go, from database queries and caching to frontend load and infrastructure sizing, fix the
        biggest bottlenecks first and set up{" "}
        <A href="/resources/cloud-devops/monitoring-observability-stack/">monitoring</A> so
        regressions are caught early.
      </>
    ),
    useCases: [
      "Pages and screens that users complain about",
      "Cloud bills growing faster than usage",
      "Systems struggling at peak load",
    ],
    benefits: [
      "Faster experience for every user",
      "Lower infrastructure costs",
      "Performance tracked over time",
    ],
    linkText: "Learn about performance optimization",
  },
];

const QUALITY: IconCard[] = [
  {
    icon: FlaskConical,
    title: "QA & Software Testing",
    body: (
      <>
        Independent <A href="/services/qa-software-testing/">QA and software testing</A> across
        functionality, devices, integrations and releases, so defects are found before customers
        find them.
      </>
    ),
  },
  {
    icon: Repeat,
    title: "Automated Testing",
    body: (
      <>
        <A href="/services/automation-testing/">Test automation</A> for unit, API and end-to-end
        tests that run on every change, turning regression testing from days into minutes.
      </>
    ),
  },
  {
    icon: ClipboardCheck,
    title: "Software Quality Assurance",
    body: "Quality built into the process: definitions of done, code review standards, release gates and metrics that show whether quality is improving or slipping.",
  },
  {
    icon: Compass,
    title: "Software Architecture Consulting",
    body: (
      <>
        Independent <A href="/software-development/software-architecture-consulting">architecture reviews</A>{" "}
        for new platforms, scaling problems and technical due diligence.
      </>
    ),
  },
  {
    icon: Lightbulb,
    title: "Technical Consulting",
    body: (
      <>
        <A href="/services/it-consulting/">IT consulting</A> for specific technology decisions,
        vendor selection, build-or-buy questions and technology roadmaps.
      </>
    ),
  },
  {
    icon: LifeBuoy,
    title: "Software Maintenance & Support",
    body: (
      <>
        <A href="/software-development/software-maintenance-support">Ongoing maintenance</A> covering
        monitoring, patching, dependency upgrades, bug fixes and a planned improvement backlog.
      </>
    ),
  },
  {
    icon: ShieldCheck,
    title: "Application Security Assessment",
    body: (
      <>
        Reviews against the{" "}
        <A href="/resources/security-compliance/owasp-top-10-business-applications/">OWASP Top 10</A>,
        dependency risk and configuration, backed by our{" "}
        <A href="/services/cybersecurity-services/">cybersecurity services</A>.
      </>
    ),
  },
  {
    icon: Target,
    title: "Digital Transformation Consulting",
    body: (
      <>
        <A href="/services/digital-transformation-consulting/">Digital transformation consulting</A>{" "}
        to prioritize which processes and systems to modernize first, starting with a{" "}
        <A href="/resources/digital-transformation/legacy-system-assessment/">legacy system assessment</A>.
      </>
    ),
  },
];

const ENGAGEMENT: IconCard[] = [
  {
    icon: Users,
    title: "Dedicated Development Team",
    body: "A long-term, named team working only on your product. You set priorities; we manage delivery and staffing. Best for evolving roadmaps.",
  },
  {
    icon: UserPlus,
    title: "Staff Augmentation",
    body: "Individual engineers who join your team and follow your management and processes. Best for filling specific capacity or skill gaps.",
  },
  {
    icon: Briefcase,
    title: "Project-Based Development",
    body: "We own delivery of a defined scope against agreed milestones, after a discovery phase that makes the scope clear enough to estimate honestly.",
  },
  {
    icon: LifeBuoy,
    title: "Ongoing Maintenance & Support",
    body: "Continuing care for live software: monitoring, fixes, security updates and planned improvements, for systems we built or inherited.",
  },
  {
    icon: MessageSquare,
    title: "Technical Consulting",
    body: (
      <>
        Focused advisory work, such as an architecture review, modernization roadmap or vendor
        decision. Not sure which model fits? Read{" "}
        <A href="/resources/hiring-developers/team-extension-models/">team extension models explained</A>.
      </>
    ),
  },
];

const INDUSTRIES: IndustryCard[] = [
  {
    icon: HeartPulse,
    name: "Healthcare",
    text: "Modernizing clinical and practice systems while protecting patient data, and adding engineers who understand healthcare compliance.",
    links: [{ label: "Healthcare software", href: "/industries/healthcare/" }],
  },
  {
    icon: Landmark,
    name: "Finance and FinTech",
    text: "Re-engineering core financial systems with audit trails intact, and extending product teams under regulatory pressure.",
    links: [
      { label: "Finance software", href: "/industries/finance/" },
      { label: "FinTech engineering", href: "/industries/fintech/" },
    ],
  },
  {
    icon: ShoppingCart,
    name: "E-commerce and Retail",
    text: "Scaling platforms for peak season, replacing ageing order and inventory systems, and adding capacity before big launches.",
    links: [
      { label: "E-commerce engineering", href: "/industries/ecommerce/" },
      { label: "Retail systems", href: "/industries/retail/" },
    ],
  },
  {
    icon: GraduationCap,
    name: "Education",
    text: "Modernizing student and learning systems, and supporting busy academic calendars with flexible engineering capacity.",
    links: [{ label: "Education software", href: "/industries/education/" }],
  },
  {
    icon: Truck,
    name: "Logistics",
    text: "Replacing legacy dispatch and warehouse systems in stages so operations keep moving throughout.",
    links: [{ label: "Logistics software", href: "/industries/logistics/" }],
  },
  {
    icon: Factory,
    name: "Manufacturing",
    text: "Modernizing plant and ERP-connected systems, and integrating shop-floor data with modern platforms.",
    links: [{ label: "Manufacturing software", href: "/industries/manufacturing/" }],
  },
  {
    icon: Home,
    name: "Real Estate",
    text: "Upgrading property and leasing platforms, and connecting old systems to new portals and apps.",
    links: [{ label: "Real estate software", href: "/industries/real-estate/" }],
  },
  {
    icon: Briefcase,
    name: "Professional Services",
    text: "Replacing spreadsheets and dated practice systems, and providing engineering capacity firms do not keep in-house.",
    links: [{ label: "Professional services software", href: "/industries/professional-services/" }],
  },
];

const PRACTICES: IconCard[] = [
  {
    icon: Activity,
    title: "Observability and reliability",
    body: (
      <>
        Logs, metrics and alerts that show how systems behave in production, delivered with our{" "}
        <A href="/ai-data-cloud-development/devops-services">DevOps services</A>.
      </>
    ),
  },
  {
    icon: Repeat,
    title: "Automated delivery pipelines",
    body: (
      <>
        <A href="/services/ci-cd-implementation/">CI/CD pipelines</A> that test and deploy every
        change, a foundation for any modernization program.
      </>
    ),
  },
  {
    icon: Database,
    title: "Modern data platforms",
    body: (
      <>
        <A href="/technologies/postgresql/">PostgreSQL</A> and managed cloud databases as targets for
        database modernization and migration.
      </>
    ),
  },
  {
    icon: Cloud,
    title: "Cloud and containers",
    body: (
      <>
        <A href="/technologies/aws/">AWS</A>, <A href="/technologies/azure/">Azure</A>,{" "}
        <A href="/technologies/docker/">Docker</A> and{" "}
        <A href="/technologies/kubernetes/">Kubernetes</A> for modernized workloads.
      </>
    ),
  },
  {
    icon: Plug,
    title: "API-first integration",
    body: (
      <>
        <A href="/technologies/rest-api/">REST</A> and <A href="/technologies/graphql/">GraphQL</A>{" "}
        APIs that wrap legacy systems and connect new ones.
      </>
    ),
  },
  {
    icon: FlaskConical,
    title: "Test automation tooling",
    body: (
      <>
        Unit, API and browser test suites chosen with our{" "}
        <A href="/resources/qa-testing/selenium-vs-playwright-vs-cypress/">Selenium vs Playwright vs Cypress</A>{" "}
        guidance.
      </>
    ),
  },
];

const PROCESS = [
  {
    title: "Existing System Assessment",
    text: "We review code, architecture, infrastructure, data, security and documentation, and interview the people who use and maintain the system.",
  },
  {
    title: "Business & Technical Discovery",
    text: "We map the processes the software supports, the pain it causes today and the business goals it must serve in future.",
  },
  {
    title: "Modernization Roadmap",
    text: "Options are compared on cost, risk and value, and the work is sequenced so that useful improvements arrive early rather than at the end.",
  },
  {
    title: "Architecture Planning",
    text: "The target architecture, data model, integration approach and migration strategy are designed and documented.",
  },
  {
    title: "Development & Refactoring",
    text: "We build new components and refactor existing ones behind tests, in small releases, so the system stays stable throughout.",
  },
  {
    title: "Integration & Migration",
    text: "New and old parts are connected through APIs, and data is migrated in rehearsed, validated steps.",
  },
  {
    title: "Testing & Quality Assurance",
    text: "Automated regression, performance and security testing confirm that behaviour is preserved and quality has improved.",
  },
  {
    title: "Deployment",
    text: "Changes go live through automated pipelines with rollback plans, often running old and new side by side before switching over.",
  },
  {
    title: "Ongoing Monitoring & Maintenance",
    text: "We monitor the modernized system, keep it patched and current, and continue improving it so it never becomes legacy again.",
  },
];

const REASONS = [
  {
    icon: Target,
    title: "Business-focused engineering",
    text: "Every recommendation is tied to business impact, including when the right answer is to keep a system and simply stabilize it.",
  },
  {
    icon: Handshake,
    title: "Flexible collaboration",
    text: "Augmentation, dedicated teams, project delivery or consulting: we fit how you prefer to work, and the model can change as your needs do.",
  },
  {
    icon: Layers,
    title: "Scalable technical solutions",
    text: "We modernize toward architectures that will cope with your next stage of growth, not just today's load.",
  },
  {
    icon: ClipboardCheck,
    title: "Quality-oriented development",
    text: "Code review, automated tests and documentation are part of every engagement, so quality improves over time instead of eroding.",
  },
  {
    icon: Compass,
    title: "Modern architecture",
    text: "We apply proven patterns such as modular design, APIs and infrastructure as code, chosen for fit rather than fashion.",
  },
  {
    icon: MessageSquare,
    title: "Transparent communication",
    text: "Direct access to the engineers doing the work, regular demos and written status, so you always know where things stand.",
  },
  {
    icon: LifeBuoy,
    title: "Long-term technical support",
    text: "We stay to maintain and improve what we deliver, or hand over cleanly with documentation and knowledge transfer.",
  },
];

const RELATED_SERVICES = [
  { label: "DevOps services", href: "/ai-data-cloud-development/devops-services" },
  { label: "Cybersecurity services", href: "/services/cybersecurity-services/" },
  { label: "Automation testing", href: "/services/automation-testing/" },
  { label: "Software development outsourcing", href: "/services/software-development-outsourcing/" },
  { label: "Custom software development", href: "/software-development/custom-software-development" },
  { label: "Database development", href: "/services/database-development/" },
];

const RELATED_SOLUTIONS = [
  { label: "AI automation development", href: "/ai-data-cloud-development/ai-automation-development" },
  { label: "Workflow automation", href: "/solutions/workflow-automation/" },
  { label: "Custom ERP development", href: "/solutions/erp-development/" },
  { label: "Document management systems", href: "/solutions/document-management-system/" },
  { label: "Employee portals", href: "/solutions/employee-portal/" },
  { label: "Browse business solutions", href: "/business-solutions" },
];

const RELATED_PILLARS = [
  { title: "Software Development", href: "/software-development", text: "Custom, enterprise, SaaS, MVP and desktop software." },
  { title: "Web Development", href: "/web-development", text: "Websites, web apps, e-commerce, APIs and PWAs." },
  { title: "Mobile App Development", href: "/mobile-app-development", text: "iOS, Android, Flutter and React Native apps." },
  { title: "AI, Data & Cloud", href: "/ai-data-cloud-development", text: "AI agents, data engineering and cloud platforms." },
  { title: "Business Solutions", href: "/business-solutions", text: "CRM, ERP, booking, healthcare and workflow systems." },
];

const CASE_STUDIES = [
  { title: "Logistics fleet management platform case study", href: "/case-studies/logistics-fleet-management-platform/" },
  { title: "E-commerce operations platform case study", href: "/case-studies/ecommerce-ops-platform/" },
  { title: "Healthcare telehealth platform case study", href: "/case-studies/healthcare-telehealth-platform/" },
];

const FAQS = [
  {
    question: "What is software modernization?",
    answer:
      "Software modernization is the process of updating existing software so it is easier to change, run and secure, without losing the business logic it contains. It can mean upgrading frameworks, moving to the cloud, restructuring code, modernizing the database, adding APIs or replacing parts of the system in stages.",
  },
  {
    question: "When should a business modernize legacy software?",
    answer:
      "Common signals are rising maintenance costs, changes that take weeks, security patches that are no longer available, difficulty hiring people who know the technology, poor integration with newer tools and knowledge concentrated in one or two people. A [legacy system assessment](/resources/digital-transformation/legacy-system-assessment/) shows whether to modernize now and where to start.",
  },
  {
    question: "What is a dedicated development team?",
    answer:
      "A dedicated development team is a group of named engineers who work exclusively on your product under your direction, while the provider handles hiring, employment and delivery support. It suits long-term products with evolving roadmaps. See our [dedicated development teams](/services/dedicated-development-teams/) service for how it works.",
  },
  {
    question: "What is IT staff augmentation?",
    answer:
      "IT staff augmentation adds external engineers to your existing team to fill capacity or skill gaps. They work inside your processes and tools under your management, so you keep full control while avoiding a lengthy hiring cycle. Learn more about [IT staff augmentation](/services/it-staff-augmentation/).",
  },
  {
    question: "How does software modernization work?",
    answer:
      "It starts with an assessment of the current system and the business goals, followed by a roadmap that sequences the work by value and risk. Modernization then proceeds in stages: stabilizing, adding tests, wrapping the system with APIs and replacing or refactoring components one at a time, with old and new running side by side until each part is safely switched over.",
  },
  {
    question: "How much does legacy software modernization cost?",
    answer:
      "Cost depends on the size and condition of the system, how much data must be migrated, the number of integrations and the chosen approach. Stabilizing and wrapping a system costs far less than replacing it. Our [legacy modernization cost guide](/cost/legacy-modernization-cost/) explains typical ranges, and an assessment produces a phased estimate.",
  },
  {
    question: "What is software reengineering?",
    answer:
      "Software reengineering restructures existing code to improve its quality, maintainability and performance without changing what the software does for users. It typically involves refactoring, adding automated tests, removing duplication and improving the architecture. See our [software reengineering](/services/application-reengineering/) service.",
  },
  {
    question: "Why is software testing important?",
    answer:
      "Testing finds defects before customers do, protects existing features when new ones are added and makes releases predictable. Automated tests are especially valuable during modernization, because they confirm that refactored or replaced components still behave as expected. Our [QA and software testing](/services/qa-software-testing/) service covers manual and automated testing.",
  },
  {
    question: "Do you provide ongoing software maintenance?",
    answer:
      "Yes. Our [software maintenance and support](/software-development/software-maintenance-support) service includes monitoring, bug fixes, security patches, dependency and framework upgrades and planned improvements, for software we built and for systems we take over.",
  },
  {
    question: "How can businesses improve application performance?",
    answer:
      "Start by measuring: identify which pages, queries or services are slow and why. Typical fixes include optimizing database queries and indexes, adding caching, reducing frontend payloads, moving slow work to background jobs and right-sizing infrastructure. Our [application performance optimization](/services/application-performance-optimization/) service follows this measure-first approach.",
  },
];

const DATA: LongFormPillarData = {
  path: "/software-engineering-teams-modernization",
  crumb: "Teams & Modernization",
  title: "Software Engineering Teams & Modernization Services | ClickMasters",
  description:
    "Dedicated development teams, IT staff augmentation, legacy software modernization, QA and consulting to extend your engineering capacity. Talk to ClickMasters.",
  h1: "Software Engineering Teams & Modernization Services for Growing Businesses",
  hero: {
    kicker: "Software engineering services",
    intro:
      "ClickMasters helps organizations do more with the software and teams they already have. We extend your engineering capacity with dedicated teams and specialist engineers, modernize legacy applications without disrupting the business, and improve the quality, performance and reliability of existing systems.",
    points: [
      "Dedicated teams and specialists",
      "Modernization without disruption",
      "Quality and performance built in",
      "Flexible, long-term partnership",
    ],
    image: {
      src: "/images/saas.webp",
      width: 1200,
      height: 896,
      alt: "Desktop monitor showing a delivery dashboard with project workflow timeline, velocity trends, resource allocation and team status panels",
      caption: "A delivery dashboard tracking team workflow, velocity and status.",
    },
    form: { formId: "teams_modernization_pillar_hero", title: "Tell us what your team needs" },
    exploreLabel: "Explore Our Services",
  },
  schema: {
    serviceName: "Software Engineering Teams & Modernization Services",
    serviceType: "Software engineering services",
    catalogName: "Engineering team and modernization services",
  },
  intro: {
    kicker: "Why it matters",
    title: "Why engineering capacity and modernization matter",
    lead: "Most businesses are not starting from scratch. They run software that has grown over years and teams stretched across too many priorities. Progress depends on modernizing what exists and adding the right engineering capacity at the right time.",
    cards: [
      {
        title: "The real cost of legacy software",
        body: [
          "Simple changes take weeks and often break something else",
          "Security patches and vendor support have ended",
          "Few people understand how the system works",
          "New tools cannot easily connect to it",
          "Infrastructure and maintenance costs keep rising",
        ],
      },
      {
        title: "Why modern architecture pays off",
        body: (
          <>
            Modern architecture separates concerns, exposes data through APIs and runs on automated,
            observable infrastructure. That makes software cheaper to change, easier to scale and
            safer to operate. You rarely need to replace everything:{" "}
            <A href="/services/legacy-software-modernization/">staged modernization</A> improves the
            parts that hold you back while the rest keeps working.
          </>
        ),
      },
      {
        title: "Flexible engineering resources",
        body: (
          <>
            Hiring permanent engineers takes months and is hard to reverse. Dedicated teams and{" "}
            <A href="/services/it-staff-augmentation/">staff augmentation</A> give you experienced
            people quickly, in the mix of skills your roadmap needs, and let you adjust as
            priorities change. For whole-product builds, our{" "}
            <A href="/software-development">software development</A> practice can take on delivery
            end to end.
          </>
        ),
      },
      {
        title: "Quality, performance and long-term improvement",
        body: (
          <>
            Reliable software comes from habits, not heroics: automated testing, code review,
            monitoring and regular maintenance. We bring those habits into every engagement, tune{" "}
            <A href="/services/application-performance-optimization/">application performance</A>{" "}
            where it matters, and stay involved so systems keep improving instead of drifting back
            into legacy.
          </>
        ),
      },
    ],
  },
  services: {
    kicker: "Engineering teams",
    title: "Dedicated engineering teams",
    lead: (
      <>
        Seven ways to add engineering capability, from a single specialist to a complete product
        team. Each works within your communication rhythms and tools, and you can compare the
        options in our{" "}
        <A href="/resources/hiring-developers/staff-augmentation-vs-dedicated-team-vs-outsourcing/">team model comparison</A>.
      </>
    ),
    navLabel: "Engineering team services on this page",
    items: TEAMS,
  },
  featureSections: [
    {
      id: "modernization",
      kicker: "Software modernization",
      title: "Software modernization services",
      lead: "Outdated software does not have to be thrown away. These services improve the parts that are holding you back, step by step, while the business keeps running on the rest.",
      services: MODERNIZATION,
    },
    {
      id: "quality",
      kicker: "Quality & consulting",
      title: "Software quality and consulting services",
      lead: "Better software is not only about writing new code. These services improve confidence in releases, the soundness of technical decisions and the health of systems already in production.",
      items: QUALITY,
    },
    {
      id: "engagement",
      kicker: "Engagement models",
      title: "Our engagement models",
      lead: "Choose the model that matches how you want to work. The models can also be combined, for example consulting first, then a dedicated team, then ongoing maintenance.",
      items: ENGAGEMENT,
    },
  ],
  industries: {
    kicker: "Industries",
    title: "Industries we support",
    lead: (
      <>
        Legacy systems and capacity pressures look different in every sector. We bring the context
        of your industry to each team and modernization program. See all{" "}
        <A href="/industries">industries we work with</A>.
      </>
    ),
    items: INDUSTRIES,
  },
  technology: {
    kicker: "Engineering practices",
    title: "Practices and technologies behind our modernization work",
    lead: (
      <>
        Modernization succeeds when delivery itself is modern. These are the practices and platforms
        we typically introduce. Browse our full <A href="/technologies">technology stack</A>.
      </>
    ),
    items: PRACTICES,
  },
  process: {
    kicker: "How we work",
    title: "Our software modernization process",
    lead: (
      <>
        Nine steps take an existing system from assessment to a modern, monitored platform, with
        value delivered at each stage rather than only at the end. Read more about our{" "}
        <A href="/process">delivery process</A>.
      </>
    ),
    steps: PROCESS,
  },
  reasons: {
    kicker: "Why ClickMasters",
    title: "Why choose ClickMasters for engineering teams and modernization",
    lead: "Whether you need more hands or a better system, here is what you can expect from us.",
    items: REASONS,
  },
  related: {
    title: "Related services, solutions and practices",
    services: RELATED_SERVICES,
    solutions: RELATED_SOLUTIONS,
    pillars: RELATED_PILLARS,
    caseStudies: CASE_STUDIES,
    caseStudiesAnchor: "engineering case studies",
    guides: [
      { label: "The strangler fig pattern for legacy replacement", href: "/resources/architecture/strangler-fig-legacy-replacement/" },
      { label: "Legacy system assessment", href: "/resources/digital-transformation/legacy-system-assessment/" },
      { label: "Staff augmentation vs dedicated team vs outsourcing", href: "/resources/hiring-developers/staff-augmentation-vs-dedicated-team-vs-outsourcing/" },
      { label: "Test automation strategy", href: "/resources/qa-testing/test-automation-strategy-testing-pyramid/" },
      { label: "The true cost of technical debt", href: "/resources/software-cost-guides/true-cost-of-technical-debt/" },
      { label: "All insights and resources", href: "/resources" },
    ],
  },
  faq: { title: "Engineering teams and modernization questions, answered", items: FAQS },
  finalCta: {
    title: "Strengthen Your Engineering Capabilities and Modernize Your Software.",
    text: `Tell us about the system you need to improve or the capacity your team is missing. We aim to reply within ${REPLY_TIME_HOURS} hours with a practical recommendation on the right model and first step.`,
  },
};

export const teamsModernizationMetadata = longFormPillarMetadata(DATA);

export function TeamsModernizationPillar() {
  return <LongFormPillar d={DATA} />;
}

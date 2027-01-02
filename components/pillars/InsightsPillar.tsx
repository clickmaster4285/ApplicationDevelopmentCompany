// Insights & Resources hub (/resources): content only.
// Layout, metadata and structured data come from LongFormPillar. Articles,
// ebooks and guide categories are read from the existing content collections,
// so titles, dates and URLs are always the real published ones; nothing here
// invents an article, a date or a URL.
import blogsData from "@/content/blogs";
import ebooksData from "@/content/ebooks";
import resourcesData from "@/content/resources";
import { REPLY_TIME_HOURS } from "@/lib/company";
import { normalizePageMarkdown } from "@/lib/markdown";
import {
  AppWindow,
  BookOpen,
  Bot,
  Brain,
  Building2,
  Cloud,
  Code2,
  Compass,
  Database,
  Factory,
  FileText,
  GitCompare,
  Lightbulb,
  ListChecks,
  Network,
  Plug,
  RefreshCw,
  Rocket,
  Smartphone,
  TestTube2,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import {
  A,
  LongFormPillar,
  longFormPillarMetadata,
  type ArticleCard,
  type IconCard,
  type LongFormPillarData,
  type PillarServiceSection,
} from "./LongFormPillar";

const PATH = "/resources";

const cleanTitle = (t: string) => t.split(" | ")[0].trim();
const byDateDesc = (a: { date: string }, b: { date: string }) => b.date.localeCompare(a.date);

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "AI Development": Brain,
  "Digital Transformation": RefreshCw,
  "Software Development": Code2,
  Startups: Rocket,
};

// Hub-side summaries where an article's own excerpt leads with a figure this
// page cannot substantiate; every other card uses the article's own excerpt.
const EXCERPT_OVERRIDES: Record<string, string> = {
  "/blogs/ai-development-cost-saving-strategies/":
    "Practical strategies for reducing the cost of building and running AI features without sacrificing quality.",
};

/** Published blog posts, newest first (the collection holds no drafts). */
const FEATURED_ARTICLES: ArticleCard[] = blogsData.pages
  .map((p) => ({
    title: cleanTitle(p.meta.title),
    href: p.url,
    category: p.blog.category,
    excerpt: EXCERPT_OVERRIDES[p.url] ?? p.blog.excerpt,
    date: p.blog.publishDate,
    dateLabel: "Published",
    meta: `${p.blog.readTime} read`,
    icon: CATEGORY_ICONS[p.blog.category] ?? FileText,
  }))
  .sort(byDateDesc);

/** Published ebooks, newest first. */
const LATEST_GUIDES: ArticleCard[] = ebooksData.pages
  .map((p) => ({
    title: cleanTitle(p.meta.title),
    href: p.url,
    category: `Ebook · ${p.ebook.category}`,
    excerpt: p.ebook.excerpt,
    date: p.ebook.publishDate,
    dateLabel: "Published",
    meta: `${p.ebook.pages} pages`,
    icon: BookOpen,
  }))
  .sort(byDateDesc);

/** Top-level guide categories (/resources/<category>/), as on the previous hub. */
const GUIDE_LIBRARY = resourcesData.pages
  .filter((p) => p.url.replace(/^\/+|\/+$/g, "").split("/").length === 2)
  .map((p) => ({
    label: normalizePageMarkdown(p.content).match(/^#\s+(.+)$/m)?.[1] ?? cleanTitle(p.meta.title),
    href: p.url,
    text: p.meta.description,
  }));

const CATEGORIES: PillarServiceSection[] = [
  {
    id: "software-development-insights",
    icon: Code2,
    title: "Software Development Insights",
    href: "/software-development",
    body: (
      <>
        Guidance for planning and building custom software that lasts. Start with{" "}
        <A href="/resources/architecture/modular-monoliths/">why most teams should start with a modular monolith</A>,
        compare <A href="/compare/monolith-vs-microservices/">monoliths and microservices</A>, and read{" "}
        <A href="/resources/product-management/the-mvp-trap/">the MVP trap</A> before scoping a first release. For
        SaaS products, see our guide to{" "}
        <A href="/resources/architecture/multi-tenant-saas-architecture/">multi-tenant SaaS architecture</A>. When
        you are ready to build, our <A href="/software-development/custom-software-development">custom software team</A> and{" "}
        <A href="/software-development/software-architecture-consulting">architecture consultants</A> can help.
      </>
    ),
    useCases: [
      "Custom and enterprise applications",
      "Software architecture decisions",
      "SaaS and MVP development",
      "Modernization and best practices",
    ],
    benefits: [
      "Founders scoping a first product",
      "Leaders planning a custom system",
      "Teams reviewing their architecture",
    ],
    linkText: "Explore software development services",
  },
  {
    id: "web-development-guides",
    icon: AppWindow,
    title: "Web Development Guides",
    href: "/web-development",
    body: (
      <>
        Practical guides for websites and web applications. Learn how{" "}
        <A href="/resources/best-practices/web-performance-core-web-vitals/">web performance and Core Web Vitals</A>{" "}
        affect revenue, work through our <A href="/resources/checklists/website-launch-checklist/">website launch checklist</A>,
        compare <A href="/compare/react-vs-angular-vs-vue/">React, Angular and Vue</A>, and follow{" "}
        <A href="/resources/best-practices/api-design-best-practices/">API design best practices</A>. Security
        starts with <A href="/resources/security-compliance/owasp-top-10-business-applications/">the OWASP Top 10 for business applications</A>.
        Related services include <A href="/web-development/web-application-development">web application development</A> and{" "}
        <A href="/web-development/ecommerce-development">e-commerce development</A>.
      </>
    ),
    useCases: [
      "Website and web application development",
      "Frontend and backend technologies",
      "Performance, e-commerce and APIs",
      "Web application security",
    ],
    benefits: [
      "Businesses planning a new website",
      "Teams building customer portals",
      "Online retailers preparing for growth",
    ],
    linkText: "Explore web development services",
  },
  {
    id: "mobile-app-resources",
    icon: Smartphone,
    title: "Mobile App Development Resources",
    href: "/mobile-app-development",
    body: (
      <>
        Resources for planning, building and running mobile apps. Compare{" "}
        <A href="/compare/flutter-vs-react-native/">Flutter and React Native</A> or{" "}
        <A href="/compare/native-vs-hybrid-vs-cross-platform/">native, hybrid and cross-platform</A> approaches,
        design for poor connectivity with <A href="/resources/software-engineering/offline-first-mobile/">offline-first mobile</A>,
        and plan quality with our guide to{" "}
        <A href="/resources/qa-testing/mobile-app-testing-devices/">mobile app testing across devices</A>. For
        budgets, see the <A href="/cost/app-development-cost/">app development cost guide</A>, then explore{" "}
        <A href="/mobile-app-development/ios-development">iOS</A> and{" "}
        <A href="/mobile-app-development/android-development">Android development</A>.
      </>
    ),
    useCases: [
      "iOS, Android, Flutter and React Native",
      "Mobile application architecture",
      "Mobile UI/UX and testing",
      "App maintenance and scalability",
    ],
    benefits: [
      "Businesses planning a first app",
      "Product teams choosing a framework",
      "Owners of apps that need to scale",
    ],
    linkText: "Explore mobile app development services",
  },
  {
    id: "ai-data-cloud-insights",
    icon: Brain,
    title: "AI, Data & Cloud Insights",
    href: "/ai-data-cloud-development",
    body: (
      <>
        Clear explanations of AI, data and cloud for business decision-makers. Read{" "}
        <A href="/resources/ai-development/what-is-agentic-ai/">what agentic AI means for a business</A>, decide
        between <A href="/resources/ai-development/fine-tuning-vs-rag-vs-prompting/">fine-tuning, RAG and prompting</A>,
        and compare <A href="/resources/ai-development/ai-agents-vs-rpa/">AI agents and RPA</A> for automation. For
        cloud, start with <A href="/resources/cloud-devops/cloud-migration-6rs/">the 6 Rs of cloud migration</A> and{" "}
        <A href="/resources/cloud-devops/cloud-cost-optimization/">cloud cost optimization</A>. Delivery is through
        our <A href="/ai-data-cloud-development/ai-agent-development">AI agent</A>,{" "}
        <A href="/ai-data-cloud-development/data-analytics">data analytics</A> and{" "}
        <A href="/ai-data-cloud-development/cloud-migration">cloud migration</A> services.
      </>
    ),
    useCases: [
      "Generative AI, AI agents and machine learning",
      "Business process automation",
      "Data analytics and engineering",
      "Cloud applications and migration",
    ],
    benefits: [
      "Teams exploring AI automation",
      "Leaders assessing AI readiness",
      "Companies moving to the cloud",
    ],
    linkText: "Explore AI, data and cloud services",
  },
  {
    id: "business-software-insights",
    icon: Building2,
    title: "Business Software & Digital Transformation",
    href: "/business-solutions",
    body: (
      <>
        Guidance on the systems that run a business. Weigh{" "}
        <A href="/compare/salesforce-vs-custom-crm/">Salesforce against a custom CRM</A>, estimate{" "}
        <A href="/cost/erp-implementation-cost-mid-market/">mid-market ERP implementation cost</A>, and use the{" "}
        <A href="/frameworks/build-vs-buy/">build vs buy framework</A> before committing. Transformation guides
        cover <A href="/resources/digital-transformation/process-mapping-before-automation/">process mapping before automation</A>{" "}
        and <A href="/resources/digital-transformation/change-management-software-rollouts/">change management for rollouts</A>.
        Solutions include <A href="/solutions/crm-development/">CRM development</A>,{" "}
        <A href="/solutions/inventory-management-system/">inventory management</A> and{" "}
        <A href="/solutions/workflow-automation/">workflow automation</A>.
      </>
    ),
    useCases: [
      "CRM and ERP systems",
      "Workflow automation and inventory",
      "Enterprise software and SaaS models",
      "Digital transformation strategy",
    ],
    benefits: [
      "Companies outgrowing spreadsheets",
      "Operations leaders automating work",
      "Teams choosing between build and buy",
    ],
    linkText: "Explore business software solutions",
  },
  {
    id: "engineering-modernization",
    icon: RefreshCw,
    title: "Software Engineering & Modernization",
    href: "/software-engineering-teams-modernization",
    body: (
      <>
        Insight into running engineering work well and modernizing older systems. Learn{" "}
        <A href="/resources/architecture/strangler-fig-legacy-replacement/">how the strangler fig pattern replaces legacy systems safely</A>,
        run a <A href="/resources/digital-transformation/legacy-system-assessment/">legacy system assessment</A>, and
        build a <A href="/resources/qa-testing/test-automation-strategy-testing-pyramid/">test automation strategy</A>. For
        teams, compare <A href="/resources/hiring-developers/staff-augmentation-vs-dedicated-team-vs-outsourcing/">staff augmentation, dedicated teams and outsourcing</A>.
        Related services: <A href="/services/legacy-software-modernization/">legacy modernization</A>,{" "}
        <A href="/services/qa-software-testing/">QA and testing</A> and{" "}
        <A href="/software-development/software-maintenance-support">maintenance and support</A>.
      </>
    ),
    useCases: [
      "Engineering teams and collaboration",
      "Legacy modernization and reengineering",
      "QA, testing and maintenance",
      "Architecture improvements",
    ],
    benefits: [
      "Owners of ageing applications",
      "Leaders scaling engineering capacity",
      "Teams improving release quality",
    ],
    linkText: "Explore teams and modernization services",
  },
  {
    id: "industry-resources",
    icon: Factory,
    title: "Industry-Specific Technology Resources",
    href: "/industries",
    body: (
      <>
        Technology insight for specific sectors. Healthcare teams can start with the{" "}
        <A href="/resources/industry-insights/hl7-fhir-integration-primer/">HL7 and FHIR integration primer</A>; fintech
        teams with <A href="/resources/industry-insights/fintech-regulations-product-teams/">fintech regulations for product teams</A>;
        education providers with <A href="/resources/industry-insights/edtech-product-design-engagement/">EdTech product design</A>;
        logistics companies with <A href="/resources/architecture/logistics-tracking-reference-architecture/">a logistics tracking reference architecture</A>;
        and manufacturers with <A href="/resources/industry-insights/smart-manufacturing-iiot-mes/">smart manufacturing</A>.
        See also <A href="/industries/retail/">retail</A> and{" "}
        <A href="/industries/real-estate/">real estate software</A>.
      </>
    ),
    useCases: [
      "Healthcare and education technology",
      "Retail and logistics software",
      "Fintech and real estate applications",
      "Manufacturing systems",
    ],
    benefits: [
      "Leaders in regulated sectors",
      "Teams integrating industry systems",
      "Businesses comparing sector solutions",
    ],
    linkText: "Explore industries we empower",
  },
];

const TOPICS: IconCard[] = [
  { icon: Code2, title: "Custom Software Development", body: <>Building software around your workflows: <A href="/software-development/custom-software-development">custom software development</A>.</> },
  { icon: AppWindow, title: "Web Applications", body: <>Portals, dashboards and SaaS products: <A href="/web-development/web-application-development">web application development</A>.</> },
  { icon: Smartphone, title: "Mobile Applications", body: <>iOS, Android and cross-platform apps: <A href="/mobile-app-development/mobile-development">mobile app development</A>.</> },
  { icon: Bot, title: "Artificial Intelligence", body: <>AI features, agents and assistants: <A href="/services/ai-application-development/">AI application development</A>.</> },
  { icon: Brain, title: "Machine Learning", body: <>Prediction, classification and forecasting: <A href="/ai-data-cloud-development/machine-learning-development">machine learning development</A>.</> },
  { icon: Cloud, title: "Cloud Computing", body: <>Scalable, secure cloud platforms: <A href="/services/cloud-application-development/">cloud application development</A>.</> },
  { icon: Database, title: "Data Engineering", body: <>Pipelines and warehouses analytics can trust: <A href="/ai-data-cloud-development/data-engineering">data engineering</A>.</> },
  { icon: Workflow, title: "Business Automation", body: <>Removing repetitive manual work: <A href="/ai-data-cloud-development/ai-automation-development">AI automation development</A>.</> },
  { icon: Plug, title: "API Integration", body: <>Connecting the systems you already run: <A href="/web-development/api-development">API development and integration</A>.</> },
  { icon: TestTube2, title: "Software Testing", body: <>Manual and automated quality assurance: <A href="/services/qa-software-testing/">QA and software testing</A>.</> },
  { icon: RefreshCw, title: "Application Modernization", body: <>Updating ageing systems in safe stages: <A href="/services/legacy-software-modernization/">legacy software modernization</A>.</> },
  { icon: Network, title: "Enterprise Architecture", body: <>Structures that scale with the business: <A href="/software-development/software-architecture-consulting">software architecture consulting</A>.</> },
];

const DECISION_MAKERS: IconCard[] = [
  {
    icon: Compass,
    title: "Business owners planning custom software",
    body: (
      <>
        Budget with the <A href="/cost/custom-software-development-cost/">custom software cost guide</A>, decide with
        the <A href="/frameworks/build-vs-buy/">build vs buy framework</A>, then read about{" "}
        <A href="/blogs/migrating-spreadsheets-to-custom-software/">moving from spreadsheets to custom software</A>.
      </>
    ),
  },
  {
    icon: Rocket,
    title: "Startups evaluating MVP development",
    body: (
      <>
        Validate first with <A href="/resources/product-management/product-discovery-validating/">product discovery</A>,
        price your first release with the <A href="/cost/mvp-development-cost/">MVP cost guide</A>, and see how{" "}
        <A href="/software-development/mvp-development">MVP development</A> works.
      </>
    ),
  },
  {
    icon: Building2,
    title: "Companies considering CRM or ERP",
    body: (
      <>
        Compare <A href="/resources/software-cost-guides/crm-development-cost-vs-salesforce/">custom CRM cost against Salesforce</A>,
        then explore <A href="/solutions/crm-development/">CRM development</A> and{" "}
        <A href="/solutions/erp-development/">ERP development</A>.
      </>
    ),
  },
  {
    icon: Smartphone,
    title: "Businesses planning mobile applications",
    body: (
      <>
        Choose an approach with <A href="/compare/flutter-vs-react-native/">Flutter vs React Native</A>, budget with
        the <A href="/cost/app-development-cost/">app cost guide</A>, and review{" "}
        <A href="/mobile-app-development/cross-platform-development">cross-platform development</A>.
      </>
    ),
  },
  {
    icon: Bot,
    title: "Teams exploring AI automation",
    body: (
      <>
        Start with an <A href="/resources/ai-development/ai-readiness-assessment/">AI readiness assessment</A> and an{" "}
        <A href="/resources/digital-transformation/automation-opportunity-audit/">automation opportunity audit</A>, then
        read our <A href="/ebooks/ai-for-business-guide/">AI for business ebook</A>.
      </>
    ),
  },
  {
    icon: RefreshCw,
    title: "Organizations modernizing legacy applications",
    body: (
      <>
        Understand <A href="/resources/software-cost-guides/true-cost-of-technical-debt/">the true cost of technical debt</A>,
        estimate with the <A href="/cost/legacy-modernization-cost/">modernization cost guide</A>, and explore{" "}
        <A href="/services/application-reengineering/">application reengineering</A>.
      </>
    ),
  },
  {
    icon: Cloud,
    title: "Companies evaluating cloud solutions",
    body: (
      <>
        Compare <A href="/compare/aws-vs-azure-vs-google-cloud/">AWS, Azure and Google Cloud</A>, price the move with{" "}
        <A href="/resources/software-cost-guides/cloud-migration-cost-estimation/">cloud migration cost estimation</A>, and
        see <A href="/ai-data-cloud-development/cloud-migration">cloud migration services</A>.
      </>
    ),
  },
];

const REASONS = [
  { icon: Lightbulb, title: "Practical technology explanations", text: "Concepts explained in plain language, with the trade-offs that matter in a real project." },
  { icon: Building2, title: "Business-focused development knowledge", text: "Every guide connects a technical choice to its effect on cost, risk, time or customers." },
  { icon: BookOpen, title: "Educational software guides", text: "Step-by-step guides, checklists and ebooks you can use to plan and run a project." },
  { icon: GitCompare, title: "Technology comparisons", text: "Side-by-side comparisons of frameworks, platforms and approaches to support a decision." },
  { icon: Factory, title: "Industry-specific insights", text: "Guidance on the systems, integrations and regulations that shape software in particular sectors." },
  { icon: ListChecks, title: "Actionable project planning", text: "Cost guides, frameworks and checklists that turn an idea into a scoped, budgeted plan." },
];

const RELATED_SERVICES = [
  { label: "Custom software development", href: "/software-development/custom-software-development" },
  { label: "Web application development", href: "/web-development/web-application-development" },
  { label: "Mobile app development", href: "/mobile-app-development/mobile-development" },
  { label: "AI application development", href: "/services/ai-application-development/" },
  { label: "Digital transformation consulting", href: "/services/digital-transformation-consulting/" },
  { label: "All services", href: "/services" },
];

const PLANNING_TOOLS = [
  { label: "Software cost guides", href: "/resources/software-cost-guides/" },
  { label: "Technology comparisons", href: "/compare" },
  { label: "Build vs buy framework", href: "/frameworks/build-vs-buy/" },
  { label: "Checklists", href: "/resources/checklists/" },
  { label: "Ebooks", href: "/ebooks" },
  { label: "Blog", href: "/blogs" },
];

const RELATED_PILLARS = [
  { title: "Software Development", href: "/software-development", text: "Custom, enterprise, SaaS, MVP and desktop software." },
  { title: "Web Development", href: "/web-development", text: "Websites, web apps, e-commerce, APIs and PWAs." },
  { title: "Mobile App Development", href: "/mobile-app-development", text: "iOS, Android, Flutter and React Native apps." },
  { title: "AI, Data & Cloud", href: "/ai-data-cloud-development", text: "AI agents, data engineering and cloud platforms." },
  { title: "Teams & Modernization", href: "/software-engineering-teams-modernization", text: "Dedicated teams, augmentation and modernization." },
  { title: "Business Solutions", href: "/business-solutions", text: "CRM, ERP, booking, inventory and workflow systems." },
];

const CASE_STUDIES = [
  { title: "Healthcare: telehealth platform case study", href: "/case-studies/healthcare-telehealth-platform/" },
  { title: "Logistics: fleet management platform case study", href: "/case-studies/logistics-fleet-management-platform/" },
  { title: "E-commerce: operations platform case study", href: "/case-studies/ecommerce-ops-platform/" },
];

const FAQS = [
  {
    question: "What topics are covered in ClickMasters Insights & Resources?",
    answer:
      "The hub covers software development, web and mobile applications, AI, data and cloud, business software such as CRM and ERP, software engineering and modernization, QA and testing, UI/UX design, security, and industry-specific technology. Content includes blog articles, ebooks, practical guides, checklists, cost guides and technology comparisons.",
  },
  {
    question: "Where can I find software development guides?",
    answer:
      "Browse the guide library on this page, which groups guides by topic, for example [architecture](/resources/architecture/), [software engineering](/resources/software-engineering/) and [best practices](/resources/best-practices/). The [blog](/blogs) and [ebooks](/ebooks) cover broader planning topics.",
  },
  {
    question: "Does ClickMasters publish web and mobile development resources?",
    answer:
      "Yes. Resources include web performance and launch guides, API design practices, framework comparisons such as [Flutter vs React Native](/compare/flutter-vs-react-native/), mobile testing guidance and app cost guides.",
  },
  {
    question: "Can I find information about AI and business automation?",
    answer:
      "Yes. The [AI development guides](/resources/ai-development/) explain agentic AI, retrieval-augmented generation, AI governance and evaluation, and the digital transformation guides cover process mapping and automation audits.",
  },
  {
    question: "Are the resources useful for startups?",
    answer:
      "Yes. Startups can use the MVP and product discovery guides, cost guides, the [build vs buy framework](/frameworks/build-vs-buy/) and our ebook on scaling startup technology to plan a first product and avoid costly technical debt.",
  },
  {
    question: "Where can I learn about CRM and ERP solutions?",
    answer:
      "Start with our [CRM cost comparison with Salesforce](/resources/software-cost-guides/crm-development-cost-vs-salesforce/) and the ERP implementation cost guide, then see how we approach [business solutions](/business-solutions) such as CRM and ERP development.",
  },
  {
    question: "How can I find technology resources for my industry?",
    answer:
      "The [industry insights guides](/resources/industry-insights/) cover sectors such as healthcare, fintech, education, manufacturing and logistics, and [Industries We Empower](/industries) explains the software we build for each sector.",
  },
  {
    question: "How can I discuss a software project with ClickMasters?",
    answer:
      "[Contact us](/contact) with a short description of your idea or challenge. We will reply with practical next steps, usually a short discovery conversation to clarify scope, options and budget.",
  },
];

const DATA: LongFormPillarData = {
  path: PATH,
  crumb: "Insights & Resources",
  crumbParent: null,
  title: "Technology Insights & Software Development Resources | ClickMasters",
  description:
    "Explore ClickMasters insights, software development guides, technology trends, AI resources, and practical business technology advice.",
  h1: "Technology Insights, Software Development Guides & Business Resources",
  hero: {
    kicker: "Insights that help businesses make smarter technology decisions",
    intro: (
      <>
        ClickMasters shares practical knowledge about software development, web applications, mobile apps, AI,
        automation, cloud technologies and digital transformation, written to help business owners, startups and
        technical leaders plan with confidence. Explore the guides alongside our{" "}
        <A href="/software-development">software development</A> and{" "}
        <A href="/business-solutions">business solutions</A> practices.
      </>
    ),
    points: [
      "Practical guides and checklists",
      "Honest technology comparisons",
      "Cost and planning resources",
      "Industry-specific insights",
    ],
    image: {
      src: "/images/sapien.webp",
      width: 1200,
      height: 896,
      alt: "Floating glass panels showing topic icons, analytics charts and connected data, representing a library of technology knowledge",
      caption: "A library of technology insights and guides.",
    },
    exploreLabel: "Explore Insights",
    ctas: {
      primary: { label: "Explore Insights", href: "#services" },
      secondary: { label: "Explore Our Services", href: "/services" },
    },
  },
  itemList: [...FEATURED_ARTICLES, ...LATEST_GUIDES].map((a) => ({ name: a.title, url: a.href })),
  intro: {
    kicker: "Why it matters",
    title: "Explore our technology resources",
    lead: "Technology choices shape cost, speed and risk for years. These resources exist to help you make those choices with clear information rather than guesswork.",
    cards: [
      {
        title: "Why technology knowledge matters for growing businesses",
        body: "As a business grows, software decisions become harder to reverse: a platform chosen today sets tomorrow's costs, integrations and hiring needs. Leaders who understand the options can ask better questions, spot weak proposals and invest where it counts.",
      },
      {
        title: "Practical guides for planning software projects",
        body: (
          <>
            Most failed projects go wrong before any code is written, through unclear scope, unrealistic budgets or the
            wrong approach. Our <A href="/resources/software-cost-guides/">cost guides</A>,{" "}
            <A href="/resources/checklists/">checklists</A> and planning resources help you define what to build and
            what it should cost.
          </>
        ),
      },
      {
        title: "Insights for evaluating solutions and emerging technologies",
        body: (
          <>
            New frameworks, AI models and cloud services appear constantly. Our{" "}
            <A href="/compare">technology comparisons</A> and explainers separate what is genuinely useful from what is
            hype, so you can judge emerging technologies on their fit for your business.
          </>
        ),
      },
      {
        title: "From business challenge to technology approach",
        body: [
          "Start from the problem, not the technology",
          "Compare realistic options and their trade-offs",
          "Understand costs, risks and timelines up front",
          "Move to a scoped plan when you are ready",
        ],
      },
    ],
  },
  services: {
    kicker: "Resource categories",
    title: "Browse insights by topic",
    lead: "Seven areas of technology knowledge, each linking to in-depth guides and to the practice that delivers the work.",
    navLabel: "Resource categories on this page",
    items: CATEGORIES,
    listLabels: ["Topics covered", "Helpful for"],
  },
  featureSections: [
    {
      id: "featured",
      kicker: "Featured insights",
      title: "Featured articles from our team",
      lead: "Selected articles from the ClickMasters blog, with practical advice on cost, technical debt and modernization.",
      articles: FEATURED_ARTICLES,
      footer: (
        <>
          Read every post on the <A href="/blogs">ClickMasters blog</A>.
        </>
      ),
    },
    {
      id: "latest",
      kicker: "Latest guides",
      title: "Latest in-depth guides and ebooks",
      lead: "Our newest long-form guides, each focused on one decision businesses face when investing in technology.",
      articles: LATEST_GUIDES,
      footer: (
        <>
          Browse all <A href="/ebooks">free ebooks and guides</A>.
        </>
      ),
    },
    {
      id: "topics",
      kicker: "Technology topics",
      title: "Technology topics we cover",
      lead: "The subjects our resources cover most, each linked to the service that puts it into practice.",
      items: TOPICS,
    },
    {
      id: "decision-makers",
      kicker: "For decision-makers",
      title: "Resources for business decision-makers",
      lead: "Where to start, depending on the decision in front of you.",
      items: DECISION_MAKERS,
    },
    {
      id: "guide-library",
      kicker: "Guide library",
      title: `Guide library: ${GUIDE_LIBRARY.length} topics`,
      lead: "Every guide collection on the site, from AI development and architecture to QA, security and UI/UX design.",
      links: GUIDE_LIBRARY,
    },
  ],
  reasons: {
    kicker: "Why read our insights",
    title: "Why read ClickMasters insights?",
    lead: "Written by people who build software, for people who have to make decisions about it.",
    items: REASONS,
  },
  related: {
    title: "Turn insight into a plan",
    services: RELATED_SERVICES,
    solutions: PLANNING_TOOLS,
    listTitles: ["Related services", "Planning tools"],
    pillars: RELATED_PILLARS,
    caseStudies: CASE_STUDIES,
    caseStudiesAnchor: "case studies",
  },
  faq: { title: "Insights & Resources FAQs", items: FAQS },
  finalCta: {
    title: "Have a Technology Challenge? Let's Find the Right Solution.",
    text: `Whether you have a product idea, a process that needs automating or a question about the right technology, tell us about it. We aim to reply within ${REPLY_TIME_HOURS} hours with practical, honest advice.`,
    secondary: { label: "Explore Our Services", href: "/services" },
  },
};

export const insightsMetadata = longFormPillarMetadata(DATA);

export function InsightsPillar() {
  return <LongFormPillar d={DATA} />;
}

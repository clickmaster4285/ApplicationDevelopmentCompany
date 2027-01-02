// Built-in header navigation: curated mega menus over the pages in content/*.ts.
//
// Server-only: call this from a Server Component (the root layout) and pass
// the result to <Nav>. Importing "@/content" from a client component ships the
// full Markdown of every page (~4.8 MB of JS) to the browser on every route.
//
// Every link below is checked against the content index (or the list of
// code-owned routes) on the server, so a page that is renamed or removed drops
// out of the menu instead of becoming a broken link.
import { allPages } from "@/content";
import { PILLARS, type PillarSlug } from "@/lib/pillars";

/** Icon keys the client maps to lucide icons (components are not serializable). */
export type NavIcon =
  | "code" | "smartphone" | "brain" | "cloud" | "database" | "users"
  | "building" | "cart" | "heart" | "wallet" | "bot" | "workflow"
  | "factory" | "truck" | "graduation" | "landmark" | "layers" | "server"
  | "cpu" | "boxes" | "scale" | "info" | "shield" | "map" | "briefcase"
  | "book" | "newspaper" | "file" | "calculator" | "compass" | "route" | "mail";

export type MegaLink = { label: string; href: string; target?: "_blank" };
/** `href` makes the column heading itself a link (e.g. to an SEO pillar page). */
export type MegaColumn = { title: string; href?: string; icon?: NavIcon; links: MegaLink[] };
export type MegaFeature = { label: string; href: string; description: string; icon: NavIcon };

export type MainNavItem = {
  label: string;
  /** Hub page for the whole menu, linked as its "Explore all" overview. */
  href: string;
  /** One line under the menu title in the panel's intro column. */
  intro?: string;
  columns: MegaColumn[];
  /** Highlighted cards in the intro column. */
  features?: MegaFeature[];
  seeAll?: { label: string; href: string };
  /** Pillar page for the whole menu: makes the panel's title a link. */
  pillar?: { label: string; href: string };
};

/** Code-owned routes that are not in content/*.ts. */
const STATIC_ROUTES = [
  "/", "/about", "/process", "/contact", "/services", "/solutions",
  "/industries", "/platforms", "/compare", "/resources", "/blogs",
  "/case-studies", "/ebooks", "/locations", "/locations/directory",
  "/software-development", "/web-development", "/mobile-app-development",
  "/ai-data-cloud-development",
  "/software-engineering-teams-modernization",
  "/business-solutions", "/technologies",
];

const norm = (href: string) => (href.length > 1 ? href.replace(/\/+$/, "") : href);

let known: Set<string> | null = null;
function knownRoutes(): Set<string> {
  if (known) return known;
  known = new Set(STATIC_ROUTES);
  for (const group of Object.values(allPages)) {
    for (const page of group?.pages ?? []) {
      if (typeof page?.url === "string") known.add(norm(page.url));
    }
  }
  return known;
}

const exists = (href: string) => knownRoutes().has(norm(href.split(/[?#]/)[0]));

function warnMissing(href: string) {
  if (process.env.NODE_ENV !== "production") {
    console.warn(`[nav] dropping link to unknown route: ${href}`);
  }
}

function keep<T extends { href: string }>(items: T[]): T[] {
  return items.filter((item) => {
    if (exists(item.href)) return true;
    warnMissing(item.href);
    return false;
  });
}

function clean(menu: MainNavItem[]): MainNavItem[] {
  return menu.map((item) => ({
    ...item,
    columns: item.columns
      .map((col) => ({
        ...col,
        href: col.href && exists(col.href) ? col.href : undefined,
        links: keep(col.links),
      }))
      .filter((col) => col.links.length > 0),
    features: item.features ? keep(item.features) : undefined,
    seeAll: item.seeAll && exists(item.seeAll.href) ? item.seeAll : undefined,
    pillar: item.pillar && exists(item.pillar.href) ? item.pillar : undefined,
  }));
}

const l = (label: string, href: string): MegaLink => ({ label, href });

/** A column whose heading links to an SEO pillar page, with its supporting services below. */
const pillarColumn = (slug: PillarSlug, icon: NavIcon): MegaColumn => {
  const pillar = PILLARS[slug];
  return {
    title: pillar.menuTitle ?? pillar.name,
    href: pillar.path,
    icon,
    links: pillar.services.map((s) => l(s.label, s.href)),
  };
};

const MENU: MainNavItem[] = [
  {
    label: "What We Build",
    href: "/services",
    intro: "Custom software, apps and AI products engineered for scale, security and long-term ownership.",
    features: [
      { label: "Custom Software Development", href: "/software-development/custom-software-development", description: "Bespoke platforms built around your workflows", icon: "code" },
      { label: "AI Application Development", href: "/services/ai-application-development/", description: "LLM apps, agents and intelligent automation", icon: "brain" },
    ],
    columns: [
      pillarColumn("software-development", "code"),
      pillarColumn("web-development", "layers"),
      pillarColumn("mobile-app-development", "smartphone"),
      pillarColumn("ai-data-cloud-development", "cloud"),
      pillarColumn("software-engineering-teams-modernization", "users"),
    ],
    seeAll: { label: "View all services", href: "/services" },
  },
  {
    label: "Business Solutions",
    href: "/business-solutions",
    pillar: { label: "Business Solutions", href: PILLARS["business-solutions"].path },
    intro: "Ready-to-tailor systems that streamline operations, delight customers and unlock new revenue.",
    features: [
      { label: "Custom ERP Development", href: "/solutions/erp-development/", description: "Unify finance, inventory and operations", icon: "layers" },
      { label: "Custom CRM Development", href: "/solutions/crm-development/", description: "Sales and customer data, your way", icon: "users" },
    ],
    columns: [
      {
        title: "Operations & ERP",
        icon: "building",
        links: [
          l("Inventory Management System", "/solutions/inventory-management-system/"),
          l("Warehouse Management System", "/solutions/warehouse-management-system/"),
          l("Fleet Management Software", "/solutions/fleet-management-software/"),
          l("Field Service Management", "/solutions/field-service-management/"),
          l("HRMS Development", "/solutions/hrms-development/"),
          l("Accounting Software", "/solutions/accounting-software/"),
          l("Document Management System", "/solutions/document-management-system/"),
        ],
      },
      {
        title: "Customer & Commerce",
        icon: "cart",
        links: [
          l("Marketplace Development", "/solutions/marketplace-development/"),
          l("Customer Portal", "/solutions/customer-portal/"),
          l("Booking System", "/solutions/booking-system/"),
          l("POS System", "/solutions/pos-system/"),
          l("On-Demand Delivery Apps", "/solutions/on-demand-delivery/"),
          l("Ride-Sharing App", "/solutions/ride-sharing-app/"),
          l("LMS Development", "/solutions/lms-development/"),
        ],
      },
      {
        title: "Healthcare & Fintech",
        icon: "heart",
        links: [
          l("EHR/EMR Software", "/solutions/ehr-emr-software/"),
          l("Telehealth Platform", "/solutions/telehealth-platform/"),
          l("Hospital Management System", "/solutions/hospital-management-system/"),
          l("Patient Portal", "/solutions/patient-portal/"),
          l("Payment Solutions", "/solutions/payment-solutions/"),
          l("Digital Wallet", "/solutions/digital-wallet/"),
          l("Loan Management", "/solutions/loan-management/"),
        ],
      },
      {
        title: "AI & Automation",
        icon: "bot",
        links: [
          l("AI Agents for Business", "/solutions/ai-agents/"),
          l("AI Chatbot Solutions", "/solutions/ai-chatbot-solutions/"),
          l("Voice AI Solutions", "/solutions/voice-ai/"),
          l("AI Automation Development", "/ai-data-cloud-development/ai-automation-development"),
          l("Workflow Automation", "/solutions/workflow-automation/"),
          l("Analytics Dashboards", "/solutions/analytics-dashboards/"),
          l("Fraud Detection Systems", "/solutions/fraud-detection/"),
        ],
      },
    ],
    seeAll: { label: "View all solutions", href: "/solutions" },
  },
  {
    label: "Industries We Empower",
    href: "/industries",
    intro: "Domain-aware engineering for regulated, high-growth and mission-critical sectors.",
    features: [
      { label: "Healthcare", href: "/industries/healthcare/", description: "HIPAA-ready clinical and patient software", icon: "heart" },
      { label: "FinTech", href: "/industries/fintech/", description: "Secure, compliant financial platforms", icon: "wallet" },
    ],
    columns: [
      {
        title: "Health & Life Sciences",
        icon: "heart",
        links: [
          l("Telemedicine", "/industries/telemedicine/"),
          l("Pharmaceutical", "/industries/pharmaceutical/"),
          l("Biotech", "/industries/biotech/"),
          l("Dental", "/industries/dental/"),
          l("Medical Billing", "/industries/medical-billing/"),
          l("Fitness", "/industries/fitness/"),
        ],
      },
      {
        title: "Finance & Professional",
        icon: "landmark",
        links: [
          l("Banking", "/industries/banking/"),
          l("Insurance", "/industries/insurance/"),
          l("Finance & Accounting", "/industries/finance/"),
          l("Legal", "/industries/legal/"),
          l("Real Estate", "/industries/real-estate/"),
          l("Professional Services", "/industries/professional-services/"),
        ],
      },
      {
        title: "Commerce & Consumer",
        icon: "cart",
        links: [
          l("Ecommerce", "/industries/ecommerce/"),
          l("Retail", "/industries/retail/"),
          l("Hospitality", "/industries/hospitality/"),
          l("Travel", "/industries/travel/"),
          l("Restaurants", "/industries/restaurants/"),
          l("Media & Entertainment", "/industries/media-entertainment/"),
        ],
      },
      {
        title: "Industrial & Public",
        icon: "factory",
        links: [
          l("Manufacturing", "/industries/manufacturing/"),
          l("Logistics", "/industries/logistics/"),
          l("Supply Chain", "/industries/supply-chain/"),
          l("Energy & Utilities", "/industries/energy-utilities/"),
          l("Education", "/industries/education/"),
          l("Government", "/industries/government/"),
          l("Startups", "/industries/startups/"),
        ],
      },
    ],
    seeAll: { label: "View all industries", href: "/industries" },
  },
  {
    label: "Our Technology Stack",
    href: "/technologies",
    intro: "Proven languages, frameworks, clouds and platforms, chosen for your goals rather than our habits.",
    features: [
      { label: "Platforms & Integrations", href: "/platforms", description: "Salesforce, SAP, Shopify, Stripe and more", icon: "boxes" },
      { label: "Technology Comparisons", href: "/compare", description: "Side-by-side guides to choose with confidence", icon: "scale" },
    ],
    columns: [
      {
        title: "Frontend & Mobile",
        icon: "smartphone",
        links: [
          l("React Development", "/technologies/react/"),
          l("Next.js Development", "/technologies/nextjs/"),
          l("Angular Development", "/technologies/angular/"),
          l("Vue.js Development", "/technologies/vuejs/"),
          l("Flutter Development", "/mobile-app-development/flutter-app-development"),
          l("React Native Development", "/mobile-app-development/react-native"),
          l("Swift Development", "/technologies/swift/"),
        ],
      },
      {
        title: "Backend & Data",
        icon: "server",
        links: [
          l("Node.js Development", "/technologies/nodejs/"),
          l("Python Development", "/technologies/python/"),
          l(".NET Development", "/technologies/dotnet/"),
          l("Java Development", "/technologies/java/"),
          l("Go (Golang) Development", "/technologies/golang/"),
          l("Laravel Development", "/technologies/laravel/"),
          l("PostgreSQL Development", "/technologies/postgresql/"),
        ],
      },
      {
        title: "Cloud & DevOps",
        icon: "cloud",
        links: [
          l("AWS Development", "/technologies/aws/"),
          l("Azure Development", "/technologies/azure/"),
          l("Google Cloud Development", "/technologies/google-cloud/"),
          l("Kubernetes Development", "/technologies/kubernetes/"),
          l("Docker Development", "/technologies/docker/"),
          l("Terraform Development", "/technologies/terraform/"),
        ],
      },
      {
        title: "AI & Emerging Tech",
        icon: "cpu",
        links: [
          l("Agentic AI Architecture","/technologies/agentic-ai/"),
          l("OpenAI Development", "/technologies/openai/"),
          l("Anthropic Claude Development", "/technologies/anthropic-claude/"),
          l("LangChain Development", "/technologies/langchain/"),
          l("RAG Development", "/technologies/rag/"),
          l("Vector Databases", "/technologies/vector-databases/"),
          l("Blockchain / Web3 Development", "/technologies/web3/"),
        ],
      },
    ],
    seeAll: { label: "View all technologies", href: "/technologies" },
  },
  {
    label: "About ClickMasters",
    href: "/about",
    intro: "A software development partner for startups and enterprises across the USA and beyond.",
    features: [
      { label: "Our Company", href: "/about", description: "Who we are and how we partner", icon: "info" },
      { label: "Case Studies", href: "/case-studies", description: "Outcomes delivered for our clients", icon: "briefcase" },
    ],
    columns: [
      {
        title: "Company",
        icon: "building",
        links: [
          l("About Us", "/about"),
          l("Our Process", "/process"),
          l("Security & Compliance", "/about/security/"),
          l("Contact Us", "/contact"),
        ],
      },
      {
        title: "Our Work",
        icon: "briefcase",
        links: [
          l("All Case Studies", "/case-studies"),
          l("Healthcare Telehealth Platform", "/case-studies/healthcare-telehealth-platform/"),
          l("Logistics Fleet Management Platform", "/case-studies/logistics-fleet-management-platform/"),
          l("Ecommerce Operations Platform", "/case-studies/ecommerce-ops-platform/"),
        ],
      },
      {
        title: "Where We Work",
        icon: "map",
        links: [
          l("All Locations", "/locations"),
          l("Locations Directory", "/locations/directory"),
          l("New York, NY", "/locations/new-york-new-york/"),
          l("Austin, Texas", "/locations/austin-texas/"),
          l("Dubai, UAE", "/locations/dubai-uae/"),
        ],
      },
    ],
    seeAll: { label: "Start a conversation", href: "/contact" },
  },
  {
    label: "Insights & Resources",
    href: "/resources",
    intro: "Guides, research and frameworks from our engineers to help you plan, budget and build.",
    features: [
      { label: "Blog", href: "/blogs", description: "Engineering and product insights", icon: "newspaper" },
      { label: "Ebooks", href: "/ebooks", description: "In-depth guides, free to download", icon: "book" },
    ],
    columns: [
      {
        title: "Guides & Playbooks",
        icon: "book",
        links: [
          l("AI Development", "/resources/ai-development/"),
          l("Software Architecture", "/resources/architecture/"),
          l("Cloud & DevOps", "/resources/cloud-devops/"),
          l("Security & Compliance", "/resources/security-compliance/"),
          l("Digital Transformation", "/resources/digital-transformation/"),
          l("Hiring Developers", "/resources/hiring-developers/"),
        ],
      },
      {
        title: "Plan & Budget",
        icon: "calculator",
        links: [
          l("Software Cost Guides", "/resources/software-cost-guides/"),
          l("Custom Software Development Cost", "/cost/custom-software-development-cost/"),
          l("App Development Cost", "/cost/app-development-cost/"),
          l("MVP Development Cost", "/cost/mvp-development-cost/"),
          l("Build vs Buy Framework", "/frameworks/build-vs-buy/"),
          l("Checklists", "/resources/checklists/"),
        ],
      },
      {
        title: "Compare & Decide",
        icon: "scale",
        links: [
          l("All Technology Comparisons", "/compare"),
          l("Flutter vs React Native", "/compare/flutter-vs-react-native/"),
          l("OpenAI vs Claude vs Gemini", "/compare/openai-vs-claude-vs-gemini/"),
          l("AWS vs Azure vs Google Cloud", "/compare/aws-vs-azure-vs-google-cloud/"),
          l("Monolith vs Microservices", "/compare/monolith-vs-microservices/"),
          l("Low-Code vs Custom Development", "/compare/low-code-vs-custom-development/"),
        ],
      },
    ],
    seeAll: { label: "View all resources", href: "/resources" },
  },
];

export function getMainNav(): MainNavItem[] {
  return clean(MENU);
}


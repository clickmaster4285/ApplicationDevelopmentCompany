// Industries We Empower pillar page (/industries): content only.
// Layout, metadata and structured data come from LongFormPillar. Every href is
// an existing route (checked against content/*.ts); nothing here invents a URL.
// Industry copy describes common challenges and the systems that address them;
// it makes no claims about past clients, certifications or regulatory status.
import industriesData from "@/content/industries";
import { REPLY_TIME_HOURS } from "@/lib/company";
import { normalizePageMarkdown } from "@/lib/markdown";
import {
  BarChart3,
  Bot,
  Briefcase,
  Building2,
  Cloud,
  Code2,
  Factory,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  Layers,
  LifeBuoy,
  Plane,
  Plug,
  RefreshCw,
  Rocket,
  ShoppingCart,
  Smartphone,
  Target,
  Truck,
  Workflow,
  AppWindow,
  MonitorSmartphone,
} from "lucide-react";
import {
  A,
  LongFormPillar,
  longFormPillarMetadata,
  type IconCard,
  type LongFormPillarData,
  type PillarServiceSection,
} from "./LongFormPillar";

const INDUSTRIES: PillarServiceSection[] = [
  {
    id: "healthcare",
    icon: HeartPulse,
    title: "Healthcare Software Solutions",
    href: "/industries/healthcare/",
    body: (
      <>
        Healthcare teams lose hours to scheduling, paperwork and systems that do not share
        information. Custom{" "}
        <A href="/solutions/hospital-management-system/">healthcare management solutions</A> bring
        clinic and hospital administration, appointments, patient records and billing into one
        workflow, while a <A href="/solutions/patient-portal/">patient portal</A> gives patients
        self-service access. We design for privacy and role-based access from the start, and scope
        integrations against what your existing clinical systems actually support. Patient-facing
        apps come from our <A href="/mobile-app-development">mobile app practice</A>.
      </>
    ),
    useCases: [
      "Appointment booking, reminders and waitlists",
      "Clinic and hospital administration workflows",
      "Patient portals for records, forms and messages",
    ],
    benefits: [
      "Less administrative time per patient",
      "Information available to the right staff only",
      "Fewer no-shows and manual follow-ups",
    ],
    linkText: "Explore healthcare software development",
  },
  {
    id: "education",
    icon: GraduationCap,
    title: "Education & E-Learning Platforms",
    href: "/industries/education/",
    body: (
      <>
        Schools, universities and training providers juggle enrolment, timetables, course content,
        assessments and communication with students and parents. We build{" "}
        <A href="/solutions/lms-development/">learning management systems</A>, student management
        platforms and online course apps, often as{" "}
        <A href="/software-development/saas-development">SaaS products</A> for training businesses that sell
        courses to many organizations. See also our{" "}
        <A href="/industries/elearning/">e-learning platform</A> work.
      </>
    ),
    useCases: [
      "Course delivery, content management and progress tracking",
      "Online assessments and examinations",
      "Student, parent and staff portals and apps",
    ],
    benefits: [
      "Learning available on any device",
      "Less administration for teaching staff",
      "Clear insight into learner progress",
    ],
    linkText: "See education software development",
  },
  {
    id: "retail",
    icon: ShoppingCart,
    title: "Retail & E-commerce Software",
    href: "/industries/retail/",
    body: (
      <>
        Retailers need stock, orders and customer data to agree across stores, websites and
        marketplaces. We build custom{" "}
        <A href="/web-development/ecommerce-development">e-commerce platforms</A>,{" "}
        <A href="/solutions/inventory-management-system/">inventory management systems</A> and{" "}
        <A href="/solutions/pos-system/">point-of-sale software</A>, plus a{" "}
        <A href="/solutions/crm-development/">customer CRM</A> for loyalty and service, with
        payment and marketplace integrations. Online-first brands can read more on our{" "}
        <A href="/industries/ecommerce/">e-commerce industry</A> page.
      </>
    ),
    useCases: [
      "Online stores connected to inventory and ERP",
      "Order management across channels",
      "Retail sales and stock dashboards",
    ],
    benefits: [
      "Accurate stock across every channel",
      "Faster fulfilment and fewer errors",
      "Customer insight to drive repeat sales",
    ],
    linkText: "Explore retail software solutions",
  },
  {
    id: "logistics",
    icon: Truck,
    title: "Logistics & Transportation Software",
    href: "/industries/logistics/",
    body: (
      <>
        Logistics runs on real-time information: where vehicles are, which deliveries are late and
        what capacity is left. We build{" "}
        <A href="/solutions/fleet-management-software/">fleet management software</A>, shipment
        tracking, dispatch dashboards and{" "}
        <A href="/solutions/on-demand-delivery/">delivery management apps</A>, with driver apps from
        our <A href="/mobile-app-development/mobile-development">mobile development team</A> and{" "}
        <A href="/solutions/workflow-automation/">workflow automation</A> for proof of delivery and
        exceptions. Passenger operators can see our{" "}
        <A href="/industries/transportation/">transportation software</A> page.
      </>
    ),
    useCases: [
      "Fleet tracking and maintenance scheduling",
      "Shipment tracking for customers",
      "Dispatch, routing and delivery booking",
    ],
    benefits: [
      "Live visibility across the operation",
      "Fewer manual calls and status updates",
      "Better use of vehicles and drivers",
    ],
    linkText: "See logistics software development",
  },
  {
    id: "finance",
    icon: Landmark,
    title: "Finance & FinTech Applications",
    href: "/industries/finance/",
    body: (
      <>
        Finance teams and financial technology companies need accurate data, clear audit trails and
        strong security. We build financial management and{" "}
        <A href="/solutions/accounting-software/">accounting applications</A>, reporting dashboards
        and approval workflows, and integrate applications with established payment providers
        rather than processing payments ourselves. Security follows guidance such as our{" "}
        <A href="/resources/security-compliance/pci-dss-applications-payments/">PCI DSS overview for payment applications</A>.
        Product companies can also see our <A href="/industries/fintech/">FinTech</A> page.
      </>
    ),
    useCases: [
      "Financial reporting and cash-flow dashboards",
      "Invoice, expense and approval workflows",
      "Customer-facing finance portals and apps",
    ],
    benefits: [
      "Numbers leaders can trust",
      "Every transaction traceable",
      "Less manual reconciliation",
    ],
    linkText: "Explore finance software development",
  },
  {
    id: "real-estate",
    icon: Home,
    title: "Real Estate & Property Software",
    href: "/industries/real-estate/",
    body: (
      <>
        Property businesses manage listings, leads, viewings, leases and maintenance, often across
        disconnected tools. We build{" "}
        <A href="/solutions/property-management-software/">property management systems</A>, listing
        platforms, a <A href="/solutions/crm-development/">CRM for agents and owners</A>, viewing
        and <A href="/solutions/booking-system/">booking systems</A> and{" "}
        <A href="/solutions/customer-portal/">tenant and owner portals</A>, available on the web and
        as mobile apps.
      </>
    ),
    useCases: [
      "Property listings with search and enquiries",
      "Lease, rent and maintenance tracking",
      "Tenant and owner self-service portals",
    ],
    benefits: [
      "Leads and enquiries never lost",
      "Fewer calls about routine requests",
      "Portfolio performance at a glance",
    ],
    linkText: "See real estate software development",
  },
  {
    id: "manufacturing",
    icon: Factory,
    title: "Manufacturing Software Systems",
    href: "/industries/manufacturing/",
    body: (
      <>
        Manufacturers need production plans, materials and orders to stay aligned as conditions
        change on the floor. We build production management tools,{" "}
        <A href="/solutions/erp-development/">ERP applications</A>,{" "}
        <A href="/solutions/inventory-management-system/">inventory</A> and{" "}
        <A href="/solutions/warehouse-management-system/">warehouse software</A> and operations
        dashboards, using <A href="/software-development/enterprise-software-development">enterprise software</A>{" "}
        practices to connect them with the business systems you already run.
      </>
    ),
    useCases: [
      "Production planning and work order tracking",
      "Materials, inventory and purchasing",
      "Operations and quality dashboards",
    ],
    benefits: [
      "Earlier warning of shortages and delays",
      "One source of truth for operations",
      "Less re-keying between systems",
    ],
    linkText: "Explore manufacturing software development",
  },
  {
    id: "professional-services",
    icon: Briefcase,
    title: "Professional Services Software",
    href: "/industries/professional-services/",
    body: (
      <>
        Consulting, legal, accounting and agency firms sell expertise and time, so client
        relationships, scheduling and utilization matter most. We build client management systems
        on a <A href="/solutions/crm-development/">custom CRM</A>,{" "}
        <A href="/solutions/appointment-scheduling/">appointment scheduling</A>, project and time
        tracking, internal portals and{" "}
        <A href="/solutions/workflow-automation/">automated intake and approval workflows</A>, often
        as <A href="/services/custom-application-development/">custom business applications</A>.
      </>
    ),
    useCases: [
      "Client intake, CRM and engagement tracking",
      "Scheduling, time tracking and billing",
      "Secure client document sharing",
    ],
    benefits: [
      "More billable time, less admin",
      "Clear view of utilization and pipeline",
      "A more professional client experience",
    ],
    linkText: "See professional services software",
  },
  {
    id: "travel-hospitality",
    icon: Plane,
    title: "Travel, Hospitality & Booking Platforms",
    href: "/industries/travel/",
    body: (
      <>
        Travel and hospitality businesses live on availability, reservations and guest
        communication. We build reservation and{" "}
        <A href="/solutions/booking-system/">online booking platforms</A>, scheduling apps,
        guest and customer portals and management dashboards, connected through{" "}
        <A href="/web-development/api-development">third-party API integrations</A> to channel managers,
        payment providers and other suppliers. Hotels and venues can also see our{" "}
        <A href="/industries/hospitality/">hospitality software</A> page.
      </>
    ),
    useCases: [
      "Online reservations with live availability",
      "Guest and customer self-service portals",
      "Integrations with suppliers and channels",
    ],
    benefits: [
      "More direct bookings",
      "No double-bookings across channels",
      "Less manual reservation admin",
    ],
    linkText: "Explore travel software development",
  },
  {
    id: "startups",
    icon: Rocket,
    title: "Startup & Technology Products",
    href: "/industries/startups/",
    body: (
      <>
        Startups need to learn quickly what customers value without building something they must
        throw away. We help founders scope and build an{" "}
        <A href="/software-development/mvp-development">MVP</A>, then grow it into a{" "}
        <A href="/software-development/saas-development">SaaS platform</A>, web or mobile product, with{" "}
        <A href="/ai-data-cloud-development">AI-powered features</A> where they add real value and
        an architecture planned to scale. Explore our broader{" "}
        <A href="/software-development">software development practice</A>.
      </>
    ),
    useCases: [
      "MVPs to validate a product idea",
      "SaaS platforms with subscriptions",
      "AI-powered product features",
    ],
    benefits: [
      "Faster route to customer feedback",
      "Code that grows with the product",
      "Experienced engineering without a full in-house team",
    ],
    linkText: "See software development for startups",
  },
];

const CAPABILITIES: IconCard[] = [
  {
    icon: Code2,
    title: "Custom Software Development",
    body: (
      <>
        Software built around your sector&apos;s workflows by our{" "}
        <A href="/software-development/custom-software-development">custom software development</A> team.
      </>
    ),
  },
  {
    icon: AppWindow,
    title: "Web Application Development",
    body: (
      <>
        Portals, dashboards and browser-based products from our{" "}
        <A href="/web-development">web development</A> practice.
      </>
    ),
  },
  {
    icon: Smartphone,
    title: "Mobile Application Development",
    body: (
      <>
        iOS, Android and cross-platform apps for customers and field teams, delivered by our{" "}
        <A href="/mobile-app-development">mobile app developers</A>.
      </>
    ),
  },
  {
    icon: Building2,
    title: "CRM and ERP Systems",
    body: (
      <>
        A <A href="/solutions/crm-development/">CRM</A> for customers and sales and an{" "}
        <A href="/solutions/erp-development/">ERP</A> for operations and finance, shaped to your
        industry.
      </>
    ),
  },
  {
    icon: Bot,
    title: "AI and Business Automation",
    body: (
      <>
        <A href="/ai-data-cloud-development/ai-automation-development">AI automation</A> and other AI features
        from our <A href="/ai-data-cloud-development">AI, data and cloud</A> practice.
      </>
    ),
  },
  {
    icon: BarChart3,
    title: "Data Analytics and Business Intelligence",
    body: (
      <>
        <A href="/ai-data-cloud-development/data-analytics">Data analytics</A> and{" "}
        <A href="/solutions/bi-dashboards/">BI dashboards</A> that turn operational data into
        decisions.
      </>
    ),
  },
  {
    icon: Cloud,
    title: "Cloud Application Development",
    body: (
      <>
        Scalable, secure <A href="/services/cloud-application-development/">cloud applications</A>{" "}
        with automated deployment and monitoring.
      </>
    ),
  },
  {
    icon: Plug,
    title: "API and System Integration",
    body: (
      <>
        <A href="/web-development/api-development">APIs and integrations</A> that connect new software
        with the systems your industry already uses.
      </>
    ),
  },
  {
    icon: RefreshCw,
    title: "Software Modernization",
    body: (
      <>
        Staged <A href="/services/legacy-software-modernization/">legacy modernization</A> through
        our <A href="/software-engineering-teams-modernization">teams and modernization</A> practice.
      </>
    ),
  },
  {
    icon: LifeBuoy,
    title: "Maintenance and Technical Support",
    body: (
      <>
        Ongoing <A href="/software-development/software-maintenance-support">maintenance and support</A> to
        keep systems secure, current and improving.
      </>
    ),
  },
];

const titleOf = (content: string, fallback: string) =>
  normalizePageMarkdown(content).match(/^#\s+(.+)$/m)?.[1] ?? fallback;

const DIRECTORY = industriesData.pages.map((page) => ({
  label: titleOf(page.content, page.meta.title),
  href: page.url,
  text: page.meta.description,
}));

const PROCESS = [
  {
    title: "Understand industry requirements",
    text: "We learn the regulations, terminology, customer expectations and systems that shape your sector before proposing any solution.",
  },
  {
    title: "Analyze workflows and business challenges",
    text: "We map how work actually happens today, including the workarounds, and identify where software can remove the most effort or risk.",
  },
  {
    title: "Define the software architecture",
    text: "Data model, integrations, security and hosting are designed for your industry's needs and for the scale you expect to reach.",
  },
  {
    title: "Design user-friendly interfaces",
    text: "Screens are prototyped and tested with the people who will use them, from field staff to customers to managers.",
  },
  {
    title: "Develop the required solution",
    text: "We build in short milestones with regular demos, using proven technologies from our technology stack that suit your requirements.",
  },
  {
    title: "Integrate existing systems",
    text: "New software is connected to the tools you already rely on, so data flows automatically instead of being re-keyed.",
  },
  {
    title: "Test application functionality",
    text: "Business rules, permissions, integrations, performance and security are tested, with your team involved in acceptance testing.",
  },
  {
    title: "Deploy and maintain the solution",
    text: "We launch carefully, often in phases, then monitor, maintain and keep improving the software as your business changes.",
  },
];

const REASONS = [
  {
    icon: Target,
    title: "Business-focused development",
    text: "We start from the outcomes that matter in your sector, such as bookings, throughput, compliance effort or customer satisfaction.",
  },
  {
    icon: Code2,
    title: "Custom-built software solutions",
    text: "Software designed around your workflows rather than generic tools your team has to work around.",
  },
  {
    icon: Layers,
    title: "Scalable application architecture",
    text: "Systems planned to handle more users, locations and data as you grow, without a rebuild.",
  },
  {
    icon: MonitorSmartphone,
    title: "User-friendly experiences",
    text: "Interfaces designed with real users, whether they are patients, students, drivers, tenants or staff.",
  },
  {
    icon: Plug,
    title: "Integration-focused development",
    text: "New applications that work with the systems your industry already depends on.",
  },
  {
    icon: Workflow,
    title: "Practical automation",
    text: "Automation applied where it removes real effort, with people kept in control of decisions that matter.",
  },
  {
    icon: LifeBuoy,
    title: "Ongoing maintenance and improvements",
    text: "We stay involved after launch to keep your software secure, current and improving.",
  },
];

const RELATED_SERVICES = [
  { label: "Custom software development", href: "/software-development/custom-software-development" },
  { label: "Web application development", href: "/web-development/web-application-development" },
  { label: "Mobile app development", href: "/mobile-app-development/mobile-development" },
  { label: "SaaS development", href: "/software-development/saas-development" },
  { label: "AI application development", href: "/services/ai-application-development/" },
  { label: "API development and integration", href: "/web-development/api-development" },
];

const RELATED_SOLUTIONS = [
  { label: "Custom CRM development", href: "/solutions/crm-development/" },
  { label: "ERP development", href: "/solutions/erp-development/" },
  { label: "Booking systems", href: "/solutions/booking-system/" },
  { label: "Inventory management", href: "/solutions/inventory-management-system/" },
  { label: "Workflow automation", href: "/solutions/workflow-automation/" },
  { label: "Business solutions overview", href: "/business-solutions" },
];

const RELATED_PILLARS = [
  { title: "Software Development", href: "/software-development", text: "Custom, enterprise, SaaS, MVP and desktop software." },
  { title: "Web Development", href: "/web-development", text: "Websites, web apps, e-commerce, APIs and PWAs." },
  { title: "Mobile App Development", href: "/mobile-app-development", text: "iOS, Android, Flutter and React Native apps." },
  { title: "AI, Data & Cloud", href: "/ai-data-cloud-development", text: "AI agents, data engineering and cloud platforms." },
  { title: "Teams & Modernization", href: "/software-engineering-teams-modernization", text: "Dedicated teams, augmentation and modernization." },
  { title: "Business Solutions", href: "/business-solutions", text: "CRM, ERP, booking, inventory and workflow systems." },
];

// Only case studies that match an industry covered above.
const CASE_STUDIES = [
  { title: "Healthcare: telehealth platform case study", href: "/case-studies/healthcare-telehealth-platform/" },
  { title: "Logistics: fleet management platform case study", href: "/case-studies/logistics-fleet-management-platform/" },
  { title: "E-commerce: operations platform case study", href: "/case-studies/ecommerce-ops-platform/" },
];

const FAQS = [
  {
    question: "What industries does ClickMasters serve?",
    answer:
      "We build software for a wide range of sectors, including healthcare, education, retail and e-commerce, logistics and transportation, finance, real estate, manufacturing, professional services, travel and hospitality, and startups. The full list of industry pages appears in the directory on this page.",
  },
  {
    question: "Can ClickMasters build software for a specific industry?",
    answer:
      "Yes. Every project starts with discovery into your sector's workflows, terminology, regulations and existing systems, and the software is designed around them. Where an industry has specific requirements, such as privacy controls or audit trails, they are treated as core requirements from the start.",
  },
  {
    question: "What types of software solutions are available for healthcare businesses?",
    answer:
      "Common healthcare solutions include clinic and [hospital management systems](/solutions/hospital-management-system/), appointment scheduling, patient portals, EHR/EMR software, telehealth platforms and workflow automation for administrative tasks. Integration with existing clinical systems is scoped against what those systems support.",
  },
  {
    question: "Can you develop custom education and e-learning platforms?",
    answer:
      "Yes. We build [learning management systems](/solutions/lms-development/), student management platforms, online course apps, assessment and examination tools and portals for students, parents and staff, as single-institution systems or multi-tenant SaaS products.",
  },
  {
    question: "Can retail businesses get custom inventory and e-commerce software?",
    answer:
      "Yes. We build [inventory management systems](/solutions/inventory-management-system/), e-commerce storefronts, order management, point-of-sale software and customer CRMs, connected so that stock and order data stay consistent across stores and online channels.",
  },
  {
    question: "Do you develop logistics and fleet management applications?",
    answer:
      "Yes. We build [fleet management software](/solutions/fleet-management-software/), shipment tracking, dispatch dashboards, delivery management and driver mobile apps, with real-time location data and automated status updates for customers.",
  },
  {
    question: "Can you build CRM and ERP systems for different industries?",
    answer:
      "Yes. [CRM](/solutions/crm-development/) and [ERP](/solutions/erp-development/) systems are adapted to each industry's customers, processes and terminology, for example a property CRM for agents or an ERP with production planning for manufacturers.",
  },
  {
    question: "Can existing business software be integrated with new applications?",
    answer:
      "In most cases, yes. We connect new applications to existing systems through APIs, webhooks or scheduled data exchange, depending on what the existing software supports. Where an older system has no integration options, we can plan a staged modernization.",
  },
  {
    question: "Do you provide mobile and web applications for industry-specific businesses?",
    answer:
      "Yes. We build web applications and iOS and Android apps for customers, staff and field teams in every sector we serve, usually sharing one backend so data stays consistent across devices.",
  },
  {
    question: "How can a business start an industry-specific software development project?",
    answer:
      "[Contact us](/contact) with a short description of your business, the process you want to improve and the systems you use today. We will review it and suggest a first step, usually a short discovery phase that produces a clear scope, plan and estimate.",
  },
];

const DATA: LongFormPillarData = {
  path: "/industries",
  crumb: "Industries",
  crumbParent: null,
  title: "Industry-Specific Software Development Solutions | ClickMasters",
  description:
    "Explore industry-focused software development solutions from ClickMasters, including healthcare, education, retail, logistics, finance, real estate, and more.",
  h1: "Industry-Specific Software Development Solutions for Modern Businesses",
  hero: {
    kicker: "Technology solutions built around your industry",
    intro: (
      <>
        Every industry has its own workflows, customers and constraints. ClickMasters builds
        software around them, helping businesses solve operational challenges, improve customer
        experiences, automate repetitive work and scale with confidence, drawing on our{" "}
        <A href="/software-development">software development</A>,{" "}
        <A href="/business-solutions">business solutions</A> and{" "}
        <A href="/ai-data-cloud-development">AI, data and cloud</A> expertise.
      </>
    ),
    points: [
      "Built around sector workflows",
      "Connected to your existing systems",
      "Automation where it helps",
      "Scales as you grow",
    ],
    image: {
      src: "/images/whyUs2.webp",
      width: 1080,
      height: 806,
      alt: "Clusters of metallic cubes linked by glowing connections, representing interconnected systems across different industries",
      caption: "Interconnected systems working together across industries.",
    },
    exploreLabel: "Explore Industries",
  },
  schema: {
    serviceName: "Industry-Specific Software Development",
    serviceType: "Custom software development",
    catalogName: "Industry software solutions",
  },
  intro: {
    kicker: "Why it matters",
    title: "Technology that understands your industry",
    lead: "A hospital, a retailer and a logistics company all need software, but they need very different software. The workflows, data, customers and regulations of each sector determine what a good system looks like.",
    cards: [
      {
        title: "Why industries need different software",
        body: "A booking engine that works for a salon fails for a hotel; inventory rules for a grocer differ from those of a manufacturer. Generic tools try to serve everyone and often fit no one well, leaving teams with workarounds. Industry-aware software starts from the specific way work is done in your sector.",
      },
      {
        title: "Custom applications for industry workflows",
        body: (
          <>
            Custom applications encode the steps, approvals, terminology and exceptions of your
            industry, so staff follow one clear process instead of several spreadsheets. Our{" "}
            <A href="/software-development/custom-software-development">custom software development</A>{" "}
            approach shapes each system around those workflows.
          </>
        ),
      },
      {
        title: "Integration, automation and scale",
        body: [
          "Integrations connect industry systems so data is entered once",
          "Automation removes repetitive scheduling, updates and approvals",
          "Scalable architecture supports new locations and users",
          "Dashboards give managers a real-time view of operations",
        ],
      },
      {
        title: "Why requirements come before code",
        body: (
          <>
            The most expensive software mistakes come from building the wrong thing. That is why
            every engagement begins with discovery into your business and sector, documented and
            agreed before development starts, as described in our{" "}
            <A href="/process">delivery process</A>.
          </>
        ),
      },
    ],
  },
  services: {
    kicker: "Industries we serve",
    title: "Software solutions for the industries we serve",
    lead: "Ten sectors where custom software makes a clear difference, with the challenges they face, the systems that help and links to each industry's dedicated page.",
    navLabel: "Industries covered on this page",
    items: INDUSTRIES,
  },
  featureSections: [
    {
      id: "capabilities",
      kicker: "Across industries",
      title: "Solutions across industries",
      lead: "Whatever your sector, the same core capabilities power the software we build. Each links to the service or practice that delivers it.",
      items: CAPABILITIES,
    },
    {
      id: "all-industries",
      kicker: "Directory",
      title: `All industries we empower (${DIRECTORY.length})`,
      lead: "Beyond the sectors above, we build software for many more industries. Each page covers that sector's challenges and the solutions that fit.",
      links: DIRECTORY,
    },
  ],
  process: {
    kicker: "Our approach",
    title: "Our technology approach to industry solutions",
    lead: (
      <>
        Eight steps take an industry problem to working software. We select proven technologies
        from our <A href="/technologies">technology stack</A> to suit each project.
      </>
    ),
    steps: PROCESS,
  },
  reasons: {
    kicker: "Why ClickMasters",
    title: "Why businesses choose ClickMasters",
    lead: "Whatever your industry, these principles guide how we design, build and support your software.",
    items: REASONS,
  },
  related: {
    title: "Related development practices and solutions",
    services: RELATED_SERVICES,
    solutions: RELATED_SOLUTIONS,
    pillars: RELATED_PILLARS,
    caseStudies: CASE_STUDIES,
    caseStudiesAnchor: "case studies by industry",
    guides: [
      { label: "HL7 and FHIR integration primer", href: "/resources/industry-insights/hl7-fhir-integration-primer/" },
      { label: "Fintech regulations for product teams", href: "/resources/industry-insights/fintech-regulations-product-teams/" },
      { label: "EdTech product design", href: "/resources/industry-insights/edtech-product-design-engagement/" },
      { label: "Smart manufacturing: IIoT and MES", href: "/resources/industry-insights/smart-manufacturing-iiot-mes/" },
      { label: "Warehouse automation: WMS vs WES vs WCS", href: "/resources/industry-insights/warehouse-automation-wms-wes-wcs/" },
      { label: "All insights and resources", href: "/resources" },
    ],
  },
  faq: { title: "Industry software questions, answered", items: FAQS },
  finalCta: {
    title: "Let's Build the Right Technology for Your Industry",
    text: `Tell us about your business, the workflows that slow you down and the systems you rely on. We aim to reply within ${REPLY_TIME_HOURS} hours with practical, honest advice on the software that would make the biggest difference.`,
  },
};

export const industriesMetadata = longFormPillarMetadata(DATA);

export function IndustriesPillar() {
  return <LongFormPillar d={DATA} />;
}

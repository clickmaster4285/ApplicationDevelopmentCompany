// Business Solutions pillar page (/business-solutions): content only.
// Layout, metadata and structured data come from LongFormPillar. Every href is
// an existing route (checked against content/*.ts); nothing here invents a URL.
// Industry copy describes typical systems for each sector, not past clients.
import { REPLY_TIME_HOURS } from "@/lib/company";
import {
  BarChart3,
  Boxes,
  Bot,
  Briefcase,
  Building2,
  CalendarClock,
  CalendarCheck,
  Cloud,
  Code2,
  Database,
  Eye,
  Factory,
  GraduationCap,
  HeartPulse,
  Home,
  Layers,
  LayoutDashboard,
  LifeBuoy,
  MonitorSmartphone,
  Plug,
  Rocket,
  Server,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Target,
  Truck,
  Users,
  Workflow,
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

const SOLUTIONS: PillarServiceSection[] = [
  {
    id: "crm",
    icon: Users,
    title: "CRM Development Solutions",
    href: "/solutions/crm-development/",
    body: (
      <>
        A CRM should mirror how your team actually sells and serves customers. We build customer
        relationship management systems around your own pipeline stages, qualification rules and
        account structure, with lead capture, activity tracking, quotes and reporting in one place,
        and integrations with email, telephony, accounting and marketing tools. Weighing an
        off-the-shelf platform? Read{" "}
        <A href="/compare/salesforce-vs-custom-crm/">Salesforce vs a custom CRM</A>.
      </>
    ),
    useCases: [
      "Sales teams outgrowing spreadsheets or a rigid CRM",
      "Complex quoting, renewals and account management",
      "Migrating from Salesforce or HubSpot",
    ],
    benefits: [
      "Pipeline stages that match your real sales process",
      "One customer record shared across teams",
      "Reports your sales leaders actually use",
    ],
    linkText: "Explore custom CRM development",
  },
  {
    id: "erp",
    icon: Building2,
    title: "ERP Software Solutions",
    href: "/solutions/erp-development/",
    body: (
      <>
        Enterprise resource planning brings finance, purchasing, inventory, operations and HR into a
        single system with shared data. We build right-sized ERP platforms module by module, so you
        get the workflows your business depends on without paying for a large suite you will only
        partly use. Related modules include{" "}
        <A href="/solutions/accounting-software/">accounting software</A> and{" "}
        <A href="/solutions/hrms-development/">HR management systems</A>.
      </>
    ),
    useCases: [
      "Growing companies running on disconnected tools",
      "Order-to-cash and procure-to-pay processes",
      "Replacing an ageing or oversized ERP",
    ],
    benefits: [
      "Centralized data across departments",
      "Workflows tailored to how you operate",
      "Modules added as the business grows",
    ],
    linkText: "See ERP software development",
  },
  {
    id: "healthcare",
    icon: HeartPulse,
    title: "Healthcare Management Solutions",
    href: "/solutions/hospital-management-system/",
    body: (
      <>
        Healthcare organizations run on scheduling, admissions, records and billing that must work
        together securely. We build administration and patient-workflow systems such as{" "}
        <A href="/solutions/clinic-management-system/">clinic management</A>,{" "}
        <A href="/solutions/ehr-emr-software/">EHR/EMR software</A> and{" "}
        <A href="/solutions/patient-portal/">patient portals</A>, designed with privacy safeguards
        and, where systems support it, standards-based integration as explained in our{" "}
        <A href="/resources/industry-insights/hl7-fhir-integration-primer/">HL7 and FHIR primer</A>.
      </>
    ),
    useCases: [
      "Appointment, admission and department workflows",
      "Patient records and specialty charting",
      "Patient self-service and virtual care",
    ],
    benefits: [
      "Less administrative time per patient",
      "Information available to the right staff only",
      "Systems connected instead of re-keyed",
    ],
    linkText: "Explore hospital management systems",
  },
  {
    id: "inventory",
    icon: Boxes,
    title: "Inventory Management Solutions",
    href: "/solutions/inventory-management-system/",
    body: (
      <>
        Accurate stock data underpins sales, purchasing and customer promises. Our inventory systems
        track stock across locations and channels, support barcode workflows, manage purchase orders
        and reorder points, and report on stock value and movement. For larger operations,{" "}
        <A href="/solutions/warehouse-management-system/">warehouse management systems</A> add
        receiving, picking and shipping workflows. See the{" "}
        <A href="/cost/inventory-system-cost/">inventory system cost guide</A>.
      </>
    ),
    useCases: [
      "Multi-location and multi-channel stock",
      "Purchasing and supplier order management",
      "Warehouse receiving, picking and dispatch",
    ],
    benefits: [
      "One accurate view of stock",
      "Fewer stock-outs and less overstock",
      "Faster, more reliable fulfilment",
    ],
    linkText: "See inventory management systems",
  },
  {
    id: "booking",
    icon: CalendarClock,
    title: "Booking & Scheduling Solutions",
    href: "/solutions/booking-system/",
    body: (
      <>
        Bookings are where demand turns into revenue, so the experience has to be quick for
        customers and accurate for staff. We build online booking and{" "}
        <A href="/solutions/appointment-scheduling/">appointment scheduling</A> systems that follow
        your real availability rules, handle deposits and cancellations, sync with calendars and
        send automatic reminders. The <A href="/cost/booking-system-cost/">booking system cost guide</A>{" "}
        covers typical budgets.
      </>
    ),
    useCases: [
      "Appointments for clinics, salons and services",
      "Staff, room and resource scheduling",
      "Class, event and rental bookings",
    ],
    benefits: [
      "Bookings around the clock without phone calls",
      "Fewer no-shows through automatic reminders",
      "No double-bookings across staff and resources",
    ],
    linkText: "Explore booking system development",
  },
  {
    id: "ecommerce",
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    href: "/web-development/ecommerce-development",
    body: (
      <>
        Online selling depends on accurate catalogues, smooth checkout and orders that flow into
        fulfilment and accounting. We build custom storefronts, B2B ordering portals and{" "}
        <A href="/solutions/marketplace-development/">multi-vendor marketplaces</A>, integrated with
        payment providers, inventory, ERP and shipping, and built to stay fast as traffic grows. Our{" "}
        <A href="/compare/shopify-vs-magento-vs-custom/">Shopify vs Magento vs custom comparison</A>{" "}
        helps you choose a platform.
      </>
    ),
    useCases: [
      "Custom and headless storefronts",
      "B2B ordering with account-specific pricing",
      "Online stores connected to in-store POS",
    ],
    benefits: [
      "Product and order data consistent everywhere",
      "Checkout and payments that fit your model",
      "Room to scale without replatforming",
    ],
    linkText: "Explore e-commerce development",
  },
  {
    id: "enterprise",
    icon: Layers,
    title: "Enterprise Software Solutions",
    href: "/software-development/enterprise-software-development",
    body: (
      <>
        Larger organizations need applications that serve many departments with strong access
        control, audit trails and integration. We build departmental systems and cross-company
        platforms such as an <A href="/solutions/employee-portal/">employee portal</A>,{" "}
        <A href="/solutions/vendor-portal/">vendor portal</A> or{" "}
        <A href="/solutions/document-management-system/">document management system</A>, on an
        architecture planned for scale and long life.
      </>
    ),
    useCases: [
      "Cross-department workflow platforms",
      "Employee, customer and supplier portals",
      "Controlled document and records systems",
    ],
    benefits: [
      "One platform instead of many small tools",
      "Role-based access and full audit history",
      "Integration with ERP, identity and finance",
    ],
    linkText: "See enterprise software development",
  },
  {
    id: "workflow",
    icon: Workflow,
    title: "Workflow Automation Solutions",
    href: "/solutions/workflow-automation/",
    body: (
      <>
        Approvals, hand-offs and routine updates often depend on email and reminders. Workflow
        automation turns them into tracked, rule-driven processes, and{" "}
        <A href="/solutions/business-process-automation/">AI-powered business process automation</A>{" "}
        handles the steps that need judgement, such as reading documents or routing requests. We
        map the process first, following our guide to{" "}
        <A href="/resources/digital-transformation/process-mapping-before-automation/">process mapping before automation</A>.
      </>
    ),
    useCases: [
      "Purchase, expense and contract approvals",
      "Employee and customer onboarding",
      "Hand-offs between departments and systems",
    ],
    benefits: [
      "Less repetitive manual work",
      "Every step tracked and auditable",
      "Faster cycle times and fewer errors",
    ],
    linkText: "Explore workflow automation",
  },
  {
    id: "saas",
    icon: Cloud,
    title: "SaaS Business Solutions",
    href: "/software-development/saas-development",
    body: (
      <>
        If your business software could serve other companies, a SaaS product turns it into
        recurring revenue. We provide scalable SaaS application development with tenant isolation,
        role-based access, subscription billing and an admin console, using the patterns in our{" "}
        <A href="/resources/architecture/multi-tenant-saas-architecture/">multi-tenant SaaS architecture guide</A>{" "}
        and{" "}
        <A href="/resources/how-to/how-to-implement-subscription-billing/">subscription billing how-to</A>.
      </>
    ),
    useCases: [
      "Turning an internal tool into a product",
      "Vertical software for a specific industry",
      "Subscription platforms with plans and seats",
    ],
    benefits: [
      "Recurring revenue from your expertise",
      "Multi-user, multi-tenant from day one",
      "Architecture that scales with customers",
    ],
    linkText: "See SaaS development",
  },
  {
    id: "custom-apps",
    icon: LayoutDashboard,
    title: "Custom Business Application Solutions",
    href: "/services/custom-application-development/",
    body: (
      <>
        Some needs do not fit any category: an internal management system, a quoting tool, a
        dashboard that joins data from several systems. We build tailored applications around your
        specific process, often replacing the spreadsheets that hold the business together, as
        described in our guide to{" "}
        <A href="/resources/how-to/how-to-migrate-from-spreadsheets-to-custom-software/">moving from spreadsheets to custom software</A>.
      </>
    ),
    useCases: [
      "Internal management and operations tools",
      "Custom dashboards and reporting",
      "Business-specific integrations",
    ],
    benefits: [
      "Software shaped exactly around your process",
      "No paying for features you do not use",
      "You own the code and the roadmap",
    ],
    linkText: "Explore custom application development",
  },
];

const NEEDS: IconCard[] = [
  {
    icon: Workflow,
    title: "Automating repetitive operations",
    body: (
      <>
        Replace manual data entry, reminders and approvals with{" "}
        <A href="/solutions/rpa-development/">RPA</A> and rule-based workflows, freeing staff for
        work that needs judgement.
      </>
    ),
  },
  {
    icon: Users,
    title: "Managing customers and sales",
    body: (
      <>
        Centralize leads, accounts and service history in a CRM, and give customers a{" "}
        <A href="/solutions/customer-portal/">self-service portal</A> for orders and support.
      </>
    ),
  },
  {
    icon: Eye,
    title: "Improving inventory visibility",
    body: "See stock levels, inbound orders and movements across every location in real time, with alerts before items run out.",
  },
  {
    icon: Plug,
    title: "Connecting disconnected systems",
    body: (
      <>
        Link accounting, CRM, e-commerce and operations tools through{" "}
        <A href="/web-development/api-development">API development and integration</A>, so data is
        entered once and shared everywhere.
      </>
    ),
  },
  {
    icon: CalendarCheck,
    title: "Managing appointments and bookings",
    body: "Let customers book online against real availability, while staff see schedules, resources and payments in one view.",
  },
  {
    icon: BarChart3,
    title: "Reporting and business intelligence",
    body: (
      <>
        Replace manual reports with <A href="/solutions/bi-dashboards/">BI dashboards</A> built on
        clean, consolidated data that leaders can trust.
      </>
    ),
  },
  {
    icon: Wrench,
    title: "Building custom internal tools",
    body: (
      <>
        Our <A href="/software-development/custom-software-development">custom software development services</A>{" "}
        turn spreadsheet-based processes into secure, multi-user applications.
      </>
    ),
  },
  {
    icon: Rocket,
    title: "Scaling digital operations",
    body: (
      <>
        Move to <A href="/services/cloud-application-development/">cloud-based applications</A>{" "}
        that handle more users, locations and transactions without proportional cost.
      </>
    ),
  },
];

const INDUSTRIES: IndustryCard[] = [
  {
    icon: HeartPulse,
    name: "Healthcare",
    text: "Typical systems include clinic and hospital administration, patient scheduling, records and billing workflows with strict access controls.",
    links: [{ label: "Healthcare software", href: "/industries/healthcare/" }],
  },
  {
    icon: ShoppingCart,
    name: "Retail and E-commerce",
    text: "Inventory, order management, point of sale, online stores and customer loyalty systems that keep channels in sync.",
    links: [
      { label: "Retail software", href: "/industries/retail/" },
      { label: "E-commerce software", href: "/industries/ecommerce/" },
    ],
  },
  {
    icon: GraduationCap,
    name: "Education",
    text: "Enrolment, scheduling, learning management and administration systems for schools and training providers.",
    links: [{ label: "Education software", href: "/industries/education/" }],
  },
  {
    icon: Truck,
    name: "Logistics and Transportation",
    text: "Dispatch, fleet, warehouse and tracking systems that give operations real-time visibility.",
    links: [
      { label: "Logistics software", href: "/industries/logistics/" },
      { label: "Transportation software", href: "/industries/transportation/" },
    ],
  },
  {
    icon: Briefcase,
    name: "Professional Services",
    text: "Client portals, project and time tracking, billing and document management for service firms.",
    links: [{ label: "Professional services software", href: "/industries/professional-services/" }],
  },
  {
    icon: Factory,
    name: "Manufacturing",
    text: "Production planning, purchasing, quality and inventory systems, often as modules of a custom ERP.",
    links: [{ label: "Manufacturing software", href: "/industries/manufacturing/" }],
  },
  {
    icon: Home,
    name: "Real Estate",
    text: (
      "Leasing, tenant and maintenance workflows, plus owner and tenant portals and property reporting."
    ),
    links: [
      { label: "Real estate software", href: "/industries/real-estate/" },
      { label: "Property management software", href: "/solutions/property-management-software/" },
    ],
  },
  {
    icon: Rocket,
    name: "Startups and Growing Businesses",
    text: "Focused tools that replace spreadsheets early and grow into fuller platforms as the business scales.",
    links: [
      { label: "Software for startups", href: "/industries/startups/" },
      { label: "Small business software", href: "/industries/small-business/" },
    ],
  },
];

const CAPABILITIES: IconCard[] = [
  {
    icon: MonitorSmartphone,
    title: "Frontend development",
    body: (
      <>
        Clear, responsive interfaces built with <A href="/technologies/react/">React</A> and{" "}
        <A href="/technologies/nextjs/">Next.js</A> through our{" "}
        <A href="/web-development/frontend-development">frontend development</A> team.
      </>
    ),
  },
  {
    icon: Server,
    title: "Backend development",
    body: (
      <>
        Business logic, permissions and integrations in <A href="/technologies/nodejs/">Node.js</A>{" "}
        or <A href="/technologies/python/">Python</A>, delivered by our{" "}
        <A href="/web-development/backend-development">backend developers</A>.
      </>
    ),
  },
  {
    icon: Database,
    title: "Database architecture",
    body: (
      <>
        Reliable data models on <A href="/technologies/postgresql/">PostgreSQL</A> and other engines,
        designed by our <A href="/services/database-development/">database development</A> team.
      </>
    ),
  },
  {
    icon: Plug,
    title: "API development and integration",
    body: (
      <>
        <A href="/technologies/rest-api/">REST</A> and <A href="/technologies/graphql/">GraphQL</A>{" "}
        APIs connecting your software to accounting, payment, CRM and identity providers.
      </>
    ),
  },
  {
    icon: Cloud,
    title: "Cloud-based applications",
    body: (
      <>
        Hosted on <A href="/technologies/aws/">AWS</A> or <A href="/technologies/azure/">Azure</A>{" "}
        with automated deployment, backups and monitoring.
      </>
    ),
  },
  {
    icon: Smartphone,
    title: "Mobile application integration",
    body: (
      <>
        Companion apps for staff and customers through our{" "}
        <A href="/mobile-app-development">mobile application development</A> practice, sharing
        the same backend.
      </>
    ),
  },
  {
    icon: Bot,
    title: "AI-powered business automation",
    body: (
      <>
        Document reading, request routing and assistants delivered by our{" "}
        <A href="/ai-data-cloud-development">AI, data and cloud</A> practice.
      </>
    ),
  },
  {
    icon: ShieldCheck,
    title: "Security and maintenance",
    body: (
      <>
        Secure development backed by <A href="/services/cybersecurity-services/">cybersecurity services</A>{" "}
        and ongoing <A href="/software-development/software-maintenance-support">maintenance and support</A>.
      </>
    ),
  },
];

const PROCESS = [
  {
    title: "Business requirements discovery",
    text: "We talk to the people who own and use the process, agree the goals and constraints, and define how the new system's success will be measured.",
  },
  {
    title: "Workflow and technical analysis",
    text: "Current workflows, data and existing systems are mapped, including the workarounds and spreadsheets that reveal what the software really needs to do.",
  },
  {
    title: "Solution architecture and planning",
    text: "We design the data model, integrations, permissions and hosting, and plan a first release that delivers value early.",
  },
  {
    title: "UI/UX design",
    text: "Screens and workflows are prototyped and tested with real users, so the system is easy to adopt from day one.",
  },
  {
    title: "Software development",
    text: "The system is built in short milestones with regular demos, so you can review working software and adjust priorities as you go.",
  },
  {
    title: "Testing and quality assurance",
    text: "Business rules, permissions, integrations and performance are tested, and users take part in acceptance testing before launch.",
  },
  {
    title: "Deployment and integration",
    text: "We migrate data, connect live systems, train users and launch with a support plan, often in phases by team or location.",
  },
  {
    title: "Ongoing maintenance and improvements",
    text: "After launch we keep the system secure and up to date and keep improving it as your processes and business evolve.",
  },
];

const REASONS = [
  {
    icon: Target,
    title: "Business-focused software development",
    text: "We begin with your operations and goals, and measure success by time saved, errors avoided and visibility gained.",
  },
  {
    icon: Code2,
    title: "Custom-built solutions",
    text: "Software designed around your workflow, rather than a generic product your team has to work around.",
  },
  {
    icon: Layers,
    title: "Scalable architecture",
    text: "Systems designed to handle more users, data and locations as you grow, without a rebuild.",
  },
  {
    icon: MonitorSmartphone,
    title: "User-friendly applications",
    text: "Interfaces designed with the people who will use them every day, which is what drives adoption.",
  },
  {
    icon: Plug,
    title: "Integration-focused development",
    text: "New software that works with the tools you already rely on, so data flows instead of being re-keyed.",
  },
  {
    icon: LifeBuoy,
    title: "Ongoing technical support",
    text: "We stay involved after launch to maintain and improve the system, or hand over fully documented code.",
  },
];

const RELATED_SERVICES = [
  { label: "Custom software development", href: "/software-development/custom-software-development" },
  { label: "Enterprise software development", href: "/software-development/enterprise-software-development" },
  { label: "SaaS development", href: "/software-development/saas-development" },
  { label: "API development and integration", href: "/web-development/api-development" },
  { label: "E-commerce development", href: "/web-development/ecommerce-development" },
  { label: "UI/UX design", href: "/services/ui-ux-design/" },
];

const RELATED_SOLUTIONS = [
  { label: "Custom CRM development", href: "/solutions/crm-development/" },
  { label: "ERP development", href: "/solutions/erp-development/" },
  { label: "Workflow automation", href: "/solutions/workflow-automation/" },
  { label: "HRMS development", href: "/solutions/hrms-development/" },
  { label: "Payroll software", href: "/solutions/payroll-software/" },
  { label: "Full solutions directory", href: "/solutions" },
];

const RELATED_PILLARS = [
  { title: "Software Development", href: "/software-development", text: "Custom, enterprise, SaaS, MVP and desktop software." },
  { title: "Web Development", href: "/web-development", text: "Websites, web apps, e-commerce, APIs and PWAs." },
  { title: "Mobile App Development", href: "/mobile-app-development", text: "iOS, Android, Flutter and React Native apps." },
  { title: "AI, Data & Cloud", href: "/ai-data-cloud-development", text: "AI agents, data engineering and cloud platforms." },
  { title: "Teams & Modernization", href: "/software-engineering-teams-modernization", text: "Dedicated teams, staff augmentation and modernization." },
];

const CASE_STUDIES = [
  { title: "E-commerce operations platform case study", href: "/case-studies/ecommerce-ops-platform/" },
  { title: "Logistics fleet management platform case study", href: "/case-studies/logistics-fleet-management-platform/" },
  { title: "Healthcare telehealth platform case study", href: "/case-studies/healthcare-telehealth-platform/" },
];

const FAQS = [
  {
    question: "What are custom business software solutions?",
    answer:
      "Custom business software solutions are applications designed and built for one organization's processes, such as a CRM, ERP, inventory, booking or workflow system, rather than generic products configured to fit. They match how your teams work, connect to the systems you already use and are owned by you.",
  },
  {
    question: "What types of business applications can ClickMasters develop?",
    answer:
      "We build CRM and ERP systems, healthcare management software, inventory and warehouse systems, booking and scheduling platforms, e-commerce solutions, enterprise portals, workflow automation, SaaS products and tailored internal tools and dashboards. Our [solutions directory](/solutions) lists every solution type in detail.",
  },
  {
    question: "What is the difference between CRM and ERP software?",
    answer:
      "CRM software manages relationships with customers: leads, sales pipelines, accounts and service history. ERP software manages the internal resources of the business: finance, purchasing, inventory, operations and HR. Many businesses use both and connect them so that sales and operations share the same customer and order data.",
  },
  {
    question: "Can you build software according to our existing business workflow?",
    answer:
      "Yes. That is the main reason to choose custom software. Discovery documents how your teams work today, including the exceptions and workarounds, and the system is designed around that workflow, with improvements where the current process creates unnecessary effort.",
  },
  {
    question: "Can custom business software integrate with existing systems?",
    answer:
      "Yes. We integrate with accounting packages, CRMs, payment providers, e-commerce platforms, identity systems and internal databases through APIs, webhooks or, where necessary, scheduled data exchange. See our [API development and integration](/web-development/api-development) service.",
  },
  {
    question: "How long does custom business software development take?",
    answer:
      "A focused tool or first module can often go live within a few months, while larger systems such as a full ERP are delivered in phases over a longer period, with each phase providing working software. Discovery produces a milestone plan with timelines before development starts.",
  },
  {
    question: "Can you modernize our existing business application?",
    answer:
      "Yes. We assess the current system and recommend whether to improve, re-engineer or replace it in stages, keeping the business running throughout. Our [legacy software modernization](/services/legacy-software-modernization/) service explains the approach.",
  },
  {
    question: "Do you provide ongoing maintenance and support?",
    answer:
      "Yes. Our [software maintenance and support](/software-development/software-maintenance-support) service covers monitoring, bug fixes, security updates, upgrades and planned improvements after launch.",
  },
  {
    question: "Can business software include AI and automation features?",
    answer:
      "Yes. Business systems can include rule-based workflow automation as well as AI features such as document data extraction, request classification, drafting, forecasting and assistants. Our [AI, data and cloud](/ai-data-cloud-development) practice covers these capabilities.",
  },
  {
    question: "How can we start a business software development project?",
    answer:
      "[Contact us](/contact) with a short description of the process or system you want to improve. We will review it, ask clarifying questions and recommend a sensible first step, which is usually a short discovery phase that produces a clear scope, plan and estimate.",
  },
];

const DATA: LongFormPillarData = {
  path: "/business-solutions",
  crumb: "Business Solutions",
  crumbParent: null,
  title: "Business Software Solutions | Custom Business Applications – ClickMasters",
  description:
    "Discover custom business software solutions from ClickMasters, including CRM, ERP, workflow automation, inventory, booking, and enterprise applications.",
  h1: "Custom Business Software Solutions to Streamline and Grow Your Business",
  hero: {
    kicker: "Business software solutions",
    intro: (
      <>
        ClickMasters builds custom business software that streamlines operations, connects the
        tools your teams depend on and gives you a clear view of the business. From CRM and ERP to
        booking, inventory and workflow automation, every system is shaped around how you work,
        backed by our <A href="/software-development">software development</A> and{" "}
        <A href="/ai-data-cloud-development">AI, data and cloud</A> expertise.
      </>
    ),
    points: [
      "Built around your workflows",
      "Integrated with existing systems",
      "Scales as your business grows",
      "Support after launch",
    ],
    image: {
      src: "/images/whyUs6.webp",
      width: 1200,
      height: 896,
      alt: "Central integration hub routing data streams to web dashboards, reporting panels and a mobile app, representing connected business systems",
      caption: "Connected business systems sharing data across web, mobile and reporting tools.",
    },
    exploreLabel: "Explore Our Solutions",
  },
  schema: {
    serviceName: "Custom Business Software Solutions",
    serviceType: "Business software development",
    catalogName: "Business software solutions",
  },
  intro: {
    kicker: "Why it matters",
    title: "What business software solutions do for your company",
    lead: "Business software solutions are the systems a company runs on: how it sells, delivers, bills, schedules, stocks and reports. When they are generic or disconnected, people fill the gaps by hand; when they fit, work flows and information is always current.",
    cards: [
      {
        title: "Why businesses need customized applications",
        body: (
          <>
            Packaged software suits common processes, but the processes that make your business
            distinctive rarely fit a template. Customized applications encode your rules, approvals
            and data structures, so your team stops working around the tool. Our{" "}
            <A href="/frameworks/build-vs-buy/">build vs buy framework</A> helps decide where custom
            is worth it.
          </>
        ),
      },
      {
        title: "How integrated systems reduce manual work",
        body: [
          "Orders flow to fulfilment and invoicing automatically",
          "Customer details are entered once and shared",
          "Stock updates as sales and deliveries happen",
          "Approvals route themselves with reminders built in",
          "Reports refresh without anyone compiling them",
        ],
      },
      {
        title: "Better visibility and decision-making",
        body: (
          <>
            When data lives in one connected system, managers can see what is happening now rather
            than what happened last month. Dashboards built on consolidated data show pipeline,
            stock, utilization and cash in real time, and{" "}
            <A href="/solutions/analytics-dashboards/">analytics dashboards</A> make trends visible
            before they become problems.
          </>
        ),
      },
      {
        title: "Why scalable solutions matter as you grow",
        body: (
          <>
            A system that works for ten users and one location can buckle at a hundred users and
            five locations. We design for growth from the start: modular features, solid data
            models and cloud hosting, built with{" "}
            <A href="/software-development/enterprise-software-development">enterprise software development</A>{" "}
            practices even for smaller first releases.
          </>
        ),
      },
    ],
  },
  services: {
    kicker: "Our solutions",
    title: "Our business software solutions",
    lead: (
      <>
        Ten solution areas cover the core systems most businesses run on. Each one links to a
        dedicated page with more detail, and the{" "}
        <A href="/solutions">full solutions directory</A> lists every specialized system we build.
      </>
    ),
    navLabel: "Business software solutions on this page",
    items: SOLUTIONS,
  },
  featureSections: [
    {
      id: "needs",
      kicker: "Solutions by need",
      title: "Business software solutions by need",
      lead: "Not sure which system you need? Start from the problem. These are the most common challenges business software solves.",
      items: NEEDS,
    },
  ],
  industries: {
    kicker: "Industries",
    title: "Industries we support",
    lead: (
      <>
        Every sector has its own workflows and regulations. These are typical systems for each, and
        you can explore more on our <A href="/industries">Industries We Empower</A> page.
      </>
    ),
    items: INDUSTRIES,
  },
  technology: {
    kicker: "Capabilities",
    title: "Technology and development capabilities",
    lead: (
      <>
        Every business solution draws on the same engineering capabilities, using proven, widely
        supported technologies from our <A href="/technologies">technology stack</A>.
      </>
    ),
    items: CAPABILITIES,
  },
  process: {
    kicker: "How we work",
    title: "Our business software development process",
    lead: (
      <>
        Eight stages take your solution from first conversation to a system your teams rely on
        every day. Read more about our <A href="/process">delivery process</A>.
      </>
    ),
    steps: PROCESS,
  },
  reasons: {
    kicker: "Why ClickMasters",
    title: "Why choose ClickMasters for business software",
    lead: "Business software has to work for the people using it every day. These are the principles we build on.",
    items: REASONS,
  },
  related: {
    title: "Related development services",
    services: RELATED_SERVICES,
    solutions: RELATED_SOLUTIONS,
    pillars: RELATED_PILLARS,
    caseStudies: CASE_STUDIES,
    caseStudiesAnchor: "business software case studies",
    guides: [
      { label: "Salesforce vs custom CRM", href: "/compare/salesforce-vs-custom-crm/" },
      { label: "ERP implementation cost for mid-market", href: "/cost/erp-implementation-cost-mid-market/" },
      { label: "Process mapping before automation", href: "/resources/digital-transformation/process-mapping-before-automation/" },
      { label: "Moving from spreadsheets to custom software", href: "/blogs/migrating-spreadsheets-to-custom-software/" },
      { label: "Build vs buy framework", href: "/frameworks/build-vs-buy/" },
      { label: "How to choose the right software for your business", href: "/blogs/how-to-choose-business-software" },
      { label: "All insights and resources", href: "/resources" },
    ],
  },
  faq: { title: "Business software questions, answered", items: FAQS },
  finalCta: {
    title: "Ready to Build a Smarter Business with Custom Software?",
    text: `Tell us which process is slowing you down or which system you have outgrown. We aim to reply within ${REPLY_TIME_HOURS} hours with practical next steps, including an honest view of whether custom software is the right answer.`,
  },
};

export const businessSolutionsMetadata = longFormPillarMetadata(DATA);

export function BusinessSolutionsPillar() {
  return <LongFormPillar d={DATA} />;
}

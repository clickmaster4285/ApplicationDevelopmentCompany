// Web Development pillar page (/web-development): content only.
// Layout, metadata and structured data come from LongFormPillar. Every href is
// an existing route (checked against content/*.ts); nothing here invents a URL.
import { CLIENTS_LABEL, FOUNDED_YEAR, PROJECTS_LABEL, REPLY_TIME_HOURS } from "@/lib/company";
import {
  AppWindow,
  Boxes,
  Briefcase,
  Building2,
  CalendarClock,
  Cloud,
  Code2,
  Database,
  Factory,
  Gauge,
  Globe,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  Layers,
  LayoutDashboard,
  LifeBuoy,
  Lock,
  MessageSquare,
  MonitorSmartphone,
  Plug,
  Server,
  ShoppingCart,
  Smartphone,
  Truck,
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

const SERVICES: PillarServiceSection[] = [
  {
    id: "custom-web",
    icon: Globe,
    title: "Custom Web Development",
    href: "/web-development/custom-web-development",
    body: (
      <>
        A company website is often the first conversation a buyer has with you, long before they
        speak to your team. We build custom websites from a clean design system rather than a
        bought theme, so pages load quickly, read well on every screen and are easy for your
        marketing team to update through a{" "}
        <A href="/services/cms-development/">content management system</A> that suits them.
        Technical SEO, structured content and analytics are part of the build, not an afterthought.
      </>
    ),
    useCases: [
      "Corporate and service-business websites",
      "Rebuilding a slow or theme-bound site",
      "Multi-language and multi-location sites",
    ],
    benefits: [
      "Fast pages that support search visibility",
      "A site your team can update without developers",
      "Design that reflects your brand, not a template",
    ],
    linkText: "Explore custom web development",
  },
  {
    id: "web-applications",
    icon: AppWindow,
    title: "Web Application Development",
    href: "/web-development/web-application-development",
    body: (
      <>
        A web application does real work in the browser: it signs people in, stores their data,
        enforces business rules and responds to what they do. We build portals, dashboards and
        browser-based products with proper authentication, role-based permissions and audit
        history. Our{" "}
        <A href="/cost/web-application-development-cost/">web application cost guide</A> explains
        what drives the budget for this kind of build.
      </>
    ),
    useCases: [
      "Customer and partner portals",
      "Operational tools that replace spreadsheets",
      "Browser-based products sold to other businesses",
    ],
    benefits: [
      "Nothing to install: works on any modern browser",
      "One release reaches every user at once",
      "Secure access with clear permissions",
    ],
    linkText: "Explore web application development",
  },
  {
    id: "frontend",
    icon: MonitorSmartphone,
    title: "Frontend Development",
    href: "/web-development/frontend-development",
    body: (
      <>
        The frontend is the part of your product people see and judge. Our frontend engineers turn
        designs into accessible, responsive interfaces built from reusable components, measure them
        against{" "}
        <A href="/resources/best-practices/web-performance-core-web-vitals/">Core Web Vitals</A>{" "}
        and keep them fast as features grow. We also take over interfaces that have become slow
        or fragile and rebuild them screen by screen.
      </>
    ),
    useCases: [
      "Rebuilding a dated or sluggish interface",
      "Creating a shared component library",
      "Complex, data-heavy screens and dashboards",
    ],
    benefits: [
      "Faster, more responsive user experience",
      "Accessible to keyboard and screen-reader users",
      "Consistent design across every screen",
    ],
    linkText: "Read about our frontend development work",
  },
  {
    id: "backend",
    icon: Server,
    title: "Backend Development",
    href: "/web-development/backend-development",
    body: (
      <>
        Behind every useful web product sits a backend that stores data safely, applies business
        logic and talks to other systems. We design databases, services and background jobs for
        reliability first: clear data models, queues for slow work, caching where it pays off and
        logs that make problems easy to trace. The choice between runtimes such as{" "}
        <A href="/compare/nodejs-vs-python/">Node.js and Python</A> is made per project, based on
        the workload.
      </>
    ),
    useCases: [
      "Servers and databases that are struggling with growth",
      "Business logic shared by web and mobile apps",
      "Scheduled jobs, imports and data processing",
    ],
    benefits: [
      "Consistent data and easier troubleshooting",
      "An architecture with room to grow",
      "Clear, documented services your team can extend",
    ],
    linkText: "Find out about backend development",
  },
  {
    id: "full-stack",
    icon: Layers,
    title: "Full-Stack Development",
    href: "/web-development/full-stack-development",
    body: (
      <>
        When one team owns the database, the server and the interface, features move from idea to
        release without hand-offs between separate vendors. Our full-stack teams work across the
        whole product, usually in TypeScript end to end, which keeps types, validation and naming
        consistent from the database to the button the user clicks.
      </>
    ),
    useCases: [
      "New products that need one accountable team",
      "Feature work that spans interface and data",
      "Small teams that cannot staff every specialism",
    ],
    benefits: [
      "Faster delivery with fewer hand-offs",
      "One team responsible for the outcome",
      "Consistent code from database to interface",
    ],
    linkText: "Learn about full-stack development",
  },
  {
    id: "ecommerce",
    icon: ShoppingCart,
    title: "E-commerce Development",
    href: "/web-development/ecommerce-development",
    body: (
      <>
        Online selling depends on speed, trust and accurate stock. We build custom and headless
        storefronts, B2B ordering portals and checkout flows, and extend platforms such as{" "}
        <A href="/platforms/shopify/">Shopify</A> when a hosted platform is the better fit. Our{" "}
        <A href="/compare/shopify-vs-magento-vs-custom/">Shopify vs Magento vs custom comparison</A>{" "}
        helps you decide before you commit.
      </>
    ),
    useCases: [
      "Headless storefronts for content-led brands",
      "B2B ordering with account-specific pricing",
      "Stores connected to ERP, inventory and fulfillment",
    ],
    benefits: [
      "Faster pages and a smoother checkout",
      "Accurate stock and order data across channels",
      "Freedom to sell the way your business works",
    ],
    linkText: "Explore e-commerce development",
  },
  {
    id: "enterprise-web",
    icon: Building2,
    title: "Enterprise Web Development",
    href: "/web-development/enterprise-web-development",
    body: (
      <>
        Large organizations need web platforms that serve thousands of users across departments and
        regions, with single sign-on, strict permissions and integration with identity, ERP and
        document systems. We plan these platforms for auditability and long life, following the{" "}
        <A href="/resources/security-compliance/owasp-top-10-business-applications/">OWASP Top 10</A>{" "}
        and the security policies your organization already has.
      </>
    ),
    useCases: [
      "Intranets and employee self-service portals",
      "Multi-department workflow platforms",
      "Replacing several ageing internal web tools with one",
    ],
    benefits: [
      "Single sign-on and centralized access control",
      "Audit trails that support compliance reviews",
      "A platform designed to last for years",
    ],
    linkText: "Explore enterprise web development",
  },
  {
    id: "api-integration",
    icon: Plug,
    title: "API Development & Integration",
    href: "/web-development/api-development",
    body: (
      <>
        Most web projects succeed or fail on their integrations with payment providers, CRMs,
        accounting packages and internal systems. We design versioned, documented APIs and build
        dependable integrations with retries, idempotency and monitoring, following our own{" "}
        <A href="/resources/best-practices/api-design-best-practices/">API design best practices</A>.
        Unsure which style to choose? See{" "}
        <A href="/compare/graphql-vs-rest/">GraphQL vs REST</A>.
      </>
    ),
    useCases: [
      "Connecting a website or app to CRM and ERP",
      "Public or partner APIs for your platform",
      "Replacing fragile manual data exports",
    ],
    benefits: [
      "Data flows automatically between systems",
      "Integrations that recover from failures",
      "Clear documentation for partners and teams",
    ],
    linkText: "Read about API development and integration",
  },
  {
    id: "pwa",
    icon: Smartphone,
    title: "Progressive Web App Development",
    href: "/services/progressive-web-app-development/",
    body: (
      <>
        A progressive web app is a website that behaves like an installed app: it can be added to
        the home screen, open quickly, keep working on a poor connection and send notifications on
        supported devices. For many businesses a PWA delivers most of what a mobile app would, from
        one codebase and without app store approval.
      </>
    ),
    useCases: [
      "Field and warehouse tools used on patchy connections",
      "Customer apps that do not justify native development",
      "Ordering and booking experiences for repeat customers",
    ],
    benefits: [
      "App-like experience from a single web codebase",
      "No app store review",
      "Can work offline and load quickly on return",
    ],
    linkText: "Explore progressive web app development",
  },
  {
    id: "modernization-maintenance",
    icon: Wrench,
    title: "Website Modernization & Maintenance",
    href: "/software-development/software-maintenance-support",
    body: (
      <>
        Websites and web apps decline quietly: dependencies go out of date, pages slow down and
        small changes become risky. We audit what you have, then upgrade frameworks, fix
        performance through{" "}
        <A href="/services/application-performance-optimization/">application performance optimization</A>{" "}
        and, where the code is beyond repair, rebuild it in stages through{" "}
        <A href="/services/legacy-software-modernization/">legacy modernization</A>. Ongoing
        maintenance then keeps it secure and current.
      </>
    ),
    useCases: [
      "Sites on outdated frameworks or unsupported plugins",
      "Web apps that have become slow or unstable",
      "Taking over a site from a previous agency",
    ],
    benefits: [
      "Security patches and upgrades planned, not improvised",
      "Slow pages and recurring errors addressed at the cause",
      "A clear plan instead of an emergency rebuild",
    ],
    linkText: "See website maintenance and support",
  },
];

const SOLUTION_TYPES: IconCard[] = [
  {
    icon: Globe,
    title: "Business websites",
    body: "Fast, search-friendly sites that explain what you do, earn trust and turn visitors into inquiries, with content your team controls.",
  },
  {
    icon: Users,
    title: "Custom web portals",
    body: (
      <>
        Secure, signed-in spaces for specific audiences, such as a{" "}
        <A href="/solutions/customer-portal/">customer portal</A> for orders and support, a{" "}
        <A href="/solutions/vendor-portal/">vendor portal</A> for suppliers, or a{" "}
        <A href="/solutions/patient-portal/">patient portal</A> in healthcare.
      </>
    ),
  },
  {
    icon: LayoutDashboard,
    title: "Customer dashboards",
    body: (
      <>
        Self-service views of usage, orders and performance.{" "}
        <A href="/solutions/analytics-dashboards/">Analytics dashboards</A> give customers and
        managers live numbers without waiting for a report.
      </>
    ),
  },
  {
    icon: Building2,
    title: "Enterprise web platforms",
    body: (
      <>
        Browser-based systems for whole organizations, from an{" "}
        <A href="/solutions/employee-portal/">employee portal</A> to{" "}
        <A href="/solutions/hrms-development/">HR management</A> and company-wide workflow tools.
      </>
    ),
  },
  {
    icon: ShoppingCart,
    title: "E-commerce platforms",
    body: (
      <>
        Single-brand stores, B2B ordering and multi-vendor{" "}
        <A href="/solutions/marketplace-development/">marketplaces</A>, connected to payments,
        inventory and fulfillment.
      </>
    ),
  },
  {
    icon: Cloud,
    title: "SaaS web applications",
    body: (
      <>
        Subscription products delivered in the browser, with tenants, plans and billing. See our{" "}
        <A href="/software-development/saas-development">SaaS development</A> service and the{" "}
        <A href="/resources/architecture/multi-tenant-saas-architecture/">multi-tenant architecture guide</A>.
      </>
    ),
  },
  {
    icon: CalendarClock,
    title: "Booking and scheduling systems",
    body: (
      <>
        Online <A href="/solutions/booking-system/">booking systems</A> and{" "}
        <A href="/solutions/appointment-scheduling/">appointment scheduling</A> with real
        availability, deposits, reminders and calendar sync.
      </>
    ),
  },
  {
    icon: Boxes,
    title: "Internal business management systems",
    body: (
      <>
        Web-based tools that run operations, such as{" "}
        <A href="/solutions/field-service-management/">field service management</A>, inventory and
        approvals. Explore more in our <A href="/business-solutions">business solutions guide</A>.
      </>
    ),
  },
  {
    icon: LifeBuoy,
    title: "Self-service web applications",
    body: (
      <>
        Guided forms, status pages and <A href="/solutions/ticketing-system/">ticketing systems</A>{" "}
        that let customers and staff solve routine requests without a phone call.
      </>
    ),
  },
  {
    icon: Database,
    title: "Data-driven web platforms",
    body: (
      <>
        Directories, catalogs and reporting tools built on large or changing datasets, supported by{" "}
        <A href="/ai-data-cloud-development/data-engineering">data engineering</A> where sources need cleaning first.
      </>
    ),
  },
];

const INDUSTRIES: IndustryCard[] = [
  {
    icon: HeartPulse,
    name: "Healthcare",
    text: "Patient portals, online scheduling and clinical web tools designed with privacy safeguards and accessible interfaces for patients of every age.",
    links: [{ label: "Healthcare web solutions", href: "/industries/healthcare/" }],
  },
  {
    icon: Landmark,
    name: "Finance and FinTech",
    text: "Secure client portals, onboarding flows and financial dashboards where trust, data accuracy and strong authentication are essential.",
    links: [
      { label: "Finance web development", href: "/industries/finance/" },
      { label: "FinTech platforms", href: "/industries/fintech/" },
    ],
  },
  {
    icon: ShoppingCart,
    name: "E-commerce and Retail",
    text: "Storefronts, product catalogs and order tracking built for speed on mobile, where slow pages cost sales.",
    links: [
      { label: "E-commerce web development", href: "/industries/ecommerce/" },
      { label: "Retail web solutions", href: "/industries/retail/" },
    ],
  },
  {
    icon: GraduationCap,
    name: "Education",
    text: "Learning portals, course catalogs and enrollment systems for students, teachers and administrators across devices.",
    links: [{ label: "Education web platforms", href: "/industries/education/" }],
  },
  {
    icon: Home,
    name: "Real Estate",
    text: "Property search, listing management and tenant or owner portals with maps, rich media and inquiry tracking.",
    links: [{ label: "Real estate web development", href: "/industries/real-estate/" }],
  },
  {
    icon: Truck,
    name: "Logistics",
    text: "Shipment tracking pages, customer booking portals and dispatcher dashboards fed by live operational data.",
    links: [{ label: "Logistics web applications", href: "/industries/logistics/" }],
  },
  {
    icon: Factory,
    name: "Manufacturing",
    text: "Dealer and distributor portals, product configurators and plant dashboards connected to ERP and production systems.",
    links: [{ label: "Manufacturing web solutions", href: "/industries/manufacturing/" }],
  },
  {
    icon: Briefcase,
    name: "Professional Services",
    text: "Lead-generating websites, secure client portals and document sharing for consulting, legal and accounting firms.",
    links: [{ label: "Professional services web development", href: "/industries/professional-services/" }],
  },
];

const TECH: IconCard[] = [
  {
    icon: Code2,
    title: "React and Next.js",
    body: (
      <>
        <A href="/technologies/react/">React</A> is our main library for interactive interfaces,
        and <A href="/technologies/nextjs/">Next.js</A> adds server rendering, routing and image
        optimization for sites that need speed and search visibility. Unsure which you need? Read{" "}
        <A href="/compare/nextjs-vs-react/">Next.js vs React</A>.
      </>
    ),
  },
  {
    icon: Layers,
    title: "Angular and Vue.js",
    body: (
      <>
        For teams already invested in them, we build and maintain applications in{" "}
        <A href="/technologies/angular/">Angular</A> and{" "}
        <A href="/technologies/vuejs/">Vue.js</A>. Our{" "}
        <A href="/compare/react-vs-angular-vs-vue/">React vs Angular vs Vue comparison</A> sets out
        the trade-offs.
      </>
    ),
  },
  {
    icon: Code2,
    title: "JavaScript and TypeScript",
    body: (
      <>
        Modern JavaScript runs on both sides of the web, and we write it as{" "}
        <A href="/technologies/typescript/">TypeScript</A> so that errors surface while coding
        rather than in front of users.
      </>
    ),
  },
  {
    icon: Server,
    title: "Node.js and Python backends",
    body: (
      <>
        <A href="/technologies/nodejs/">Node.js</A>, often with{" "}
        <A href="/technologies/nestjs/">NestJS</A>, suits APIs and real-time features, while{" "}
        <A href="/technologies/python/">Python</A> frameworks such as{" "}
        <A href="/technologies/django/">Django</A> and{" "}
        <A href="/technologies/fastapi/">FastAPI</A> fit data-heavy work.{" "}
        <A href="/technologies/laravel/">Laravel</A> and PHP remain a good fit for many existing sites.
      </>
    ),
  },
  {
    icon: Database,
    title: "Databases",
    body: (
      <>
        <A href="/technologies/postgresql/">PostgreSQL</A> and{" "}
        <A href="/technologies/mysql/">MySQL</A> for relational data,{" "}
        <A href="/technologies/mongodb/">MongoDB</A> for flexible documents and{" "}
        <A href="/technologies/redis/">Redis</A> for caching and sessions.
      </>
    ),
  },
  {
    icon: Cloud,
    title: "Cloud and hosting",
    body: (
      <>
        We host on <A href="/technologies/aws/">AWS</A>,{" "}
        <A href="/technologies/azure/">Azure</A> or{" "}
        <A href="/platforms/vercel/">Vercel</A>, with{" "}
        <A href="/platforms/cloudflare/">Cloudflare</A> in front for global caching and protection,
        and <A href="/technologies/docker/">Docker</A> for consistent environments.
      </>
    ),
  },
  {
    icon: Plug,
    title: "APIs and integrations",
    body: (
      <>
        <A href="/technologies/rest-api/">REST APIs</A> for broad compatibility,{" "}
        <A href="/technologies/graphql/">GraphQL</A> when clients need flexible queries, and
        webhooks for real-time updates between systems.
      </>
    ),
  },
  {
    icon: Globe,
    title: "Content management",
    body: (
      <>
        Headless CMS options or <A href="/platforms/wordpress/">WordPress</A> when marketing teams
        need to publish independently, chosen to fit how often your content changes.
      </>
    ),
  },
];

const PROCESS = [
  {
    title: "Requirements & Discovery",
    text: "We learn who the site or application is for, what they need to accomplish and how success will be measured, then review your existing site, analytics and systems.",
  },
  {
    title: "Technical Planning & Architecture",
    text: "We choose the rendering approach, stack, hosting and integrations, define the data model and agree performance, accessibility and security targets.",
  },
  {
    title: "UI/UX Design",
    text: "Information architecture, wireframes and responsive designs are reviewed with you, starting from the smallest screen, and become a reusable set of components.",
  },
  {
    title: "Frontend Engineering",
    text: "Designs become accessible, component-based interfaces, checked across screen sizes and measured against Core Web Vitals as each feature is built.",
  },
  {
    title: "Backend Engineering",
    text: "Databases, authentication and business logic are built alongside the frontend, with automated tests around the rules that matter most.",
  },
  {
    title: "Integration & Data Management",
    text: "CRM, ERP, payment and content systems are connected and existing data is migrated, checked and reconciled before anyone relies on it.",
  },
  {
    title: "Quality Assurance",
    text: "Cross-browser and device testing, accessibility checks and a security review run before release, with load testing where traffic or features call for it.",
  },
  {
    title: "Deployment & Launch",
    text: "Automated pipelines deploy to production with redirects mapped, analytics verified and monitoring in place, following our website launch checklist.",
  },
  {
    title: "Ongoing Maintenance",
    text: "After launch we keep dependencies patched, watch performance and errors, and keep improving the product based on how people actually use it.",
  },
];

const REASONS = [
  {
    icon: Briefcase,
    title: "Business-focused development",
    text: "Every page and feature is tied to a goal such as inquiries, sales or time saved, so the budget goes where it moves the business.",
  },
  {
    icon: MonitorSmartphone,
    title: "Responsive, mobile-first architecture",
    text: "We design for the smallest screen first and scale up, so pages stay readable and usable on phones, tablets and desktops.",
  },
  {
    icon: Layers,
    title: "Web solutions that scale",
    text: "Clean architecture, caching and cloud hosting leave room for more users, content and features.",
  },
  {
    icon: Gauge,
    title: "Performance-focused engineering",
    text: "Page speed is treated as a feature: we set performance budgets, test against them before release and monitor real visits afterwards.",
  },
  {
    icon: Lock,
    title: "Secure development practices",
    text: "Secure authentication, input validation, dependency scanning and least-privilege access are standard on every project, not paid extras.",
  },
  {
    icon: MessageSquare,
    title: "Transparent communication",
    text: "You see working pages on a staging site during the build, and scope, milestones and expected timeline are written down before it starts.",
  },
  {
    icon: LifeBuoy,
    title: "Long-term support",
    text: "We stay on after launch for maintenance and improvements, or hand over cleanly with documentation if your own team takes the site in-house.",
  },
];

const RELATED_SERVICES = [
  { label: "Custom software development", href: "/software-development/custom-software-development" },
  { label: "SaaS product development", href: "/software-development/saas-development" },
  { label: "CMS development", href: "/services/cms-development/" },
  { label: "UI/UX design", href: "/services/ui-ux-design/" },
  { label: "Cloud application development", href: "/services/cloud-application-development/" },
  { label: "QA and software testing", href: "/services/qa-software-testing/" },
];

const RELATED_SOLUTIONS = [
  { label: "Customer portals", href: "/solutions/customer-portal/" },
  { label: "Online booking systems", href: "/solutions/booking-system/" },
  { label: "Marketplace platforms", href: "/solutions/marketplace-development/" },
  { label: "Employee portals", href: "/solutions/employee-portal/" },
  { label: "BI dashboards", href: "/solutions/bi-dashboards/" },
  { label: "Explore business solutions", href: "/business-solutions" },
];

const RELATED_PILLARS = [
  { title: "Software Development", href: "/software-development", text: "Custom, enterprise, SaaS, MVP and desktop software." },
  { title: "Mobile App Development", href: "/mobile-app-development", text: "iOS, Android and cross-platform apps, IoT and AR/VR." },
  { title: "AI, Data & Cloud", href: "/ai-data-cloud-development", text: "AI features, data engineering and cloud platforms." },
  { title: "Business Solutions", href: "/business-solutions", text: "CRM, ERP, booking, inventory and workflow systems." },
  { title: "Teams & Modernization", href: "/software-engineering-teams-modernization", text: "Dedicated teams, augmentation and modernization." },
];

const CASE_STUDIES = [
  { title: "E-commerce operations platform", href: "/case-studies/ecommerce-ops-platform/" },
  { title: "Healthcare telehealth platform", href: "/case-studies/healthcare-telehealth-platform/" },
  { title: "Logistics fleet management platform", href: "/case-studies/logistics-fleet-management-platform/" },
];

const FAQS = [
  {
    question: "What do web development services include?",
    answer:
      "They cover planning, design, frontend and backend development, databases, integrations, testing, launch and maintenance, for websites as well as web applications. You can commission a complete project or one part. If you mainly need a company website, start with [custom web development](/web-development/custom-web-development).",
  },
  {
    question: "How much does web development cost?",
    answer:
      "It depends mainly on the number of page types and features, custom design work, integrations with other systems and how much content needs migrating. A web application with user accounts, payments and dashboards involves more work than a marketing website. [Contact us](/contact) for a free written quote.",
  },
  {
    question: "How long does website development take?",
    answer:
      "It depends on scope, content readiness and the number of integrations. Larger web applications and stores are usually delivered in phases. Your written quote sets out the milestones and expected timeline before development begins.",
  },
  {
    question: "What is the difference between web development and web application development?",
    answer:
      "Website development focuses on presenting information: pages, content, search visibility and inquiries. Web application development builds interactive software in the browser, with user accounts, stored data, business rules and integrations. Many projects combine both, for example a marketing site with a customer portal behind a login.",
  },
  {
    question: "Why choose a custom web application over an off-the-shelf tool?",
    answer:
      "Off-the-shelf tools are quick to start but make you adapt your process to their design, and costs usually rise with each user. A custom web application fits your workflow, connects to your existing systems and is owned by you. Our [build vs buy framework](/frameworks/build-vs-buy/) helps you decide which makes sense for your situation.",
  },
  {
    question: "Which technologies do you use for web development?",
    answer:
      "We most often use TypeScript with React and Next.js on the frontend, Node.js or Python on the backend, PostgreSQL for data and AWS, Azure or Vercel for hosting. We also work with Angular, Vue.js, Laravel and WordPress, and choose the stack that suits your requirements and the team that will maintain it.",
  },
  {
    question: "Is responsive web development important?",
    answer:
      "Yes. A large share of visitors browse on phones, and search engines evaluate the mobile version of a site first. Responsive development keeps layouts, navigation, forms and images usable on every screen size, which matters for search visibility, inquiries and accessibility.",
  },
  {
    question: "Can an existing website be modernized instead of rebuilt?",
    answer:
      "Often it can. We audit the code, performance, security and content, then recommend the least disruptive option: upgrading the framework, redesigning the frontend on top of the existing backend, or rebuilding in stages while the current site stays live. Old addresses are redirected to their closest new page to protect search visibility.",
  },
  {
    question: "Do you provide ongoing website maintenance?",
    answer:
      "Yes. Our [maintenance and support](/software-development/software-maintenance-support) service covers security updates, dependency and framework upgrades, uptime and performance monitoring, backups, bug fixes and continued improvements, for sites we built and for sites we take over from other teams.",
  },
  {
    question: "Will my new website be optimized for search engines?",
    answer:
      "Technical SEO is built in: fast loading, clean URLs, correct headings, metadata, structured data, XML sitemaps and redirects from old URLs. We make sure search engines can crawl and understand your site, while the content strategy itself stays with you or your marketing partner. No development work can guarantee rankings.",
  },
];

const DATA: LongFormPillarData = {
  path: "/web-development",
  crumb: "Web Development",
  title: "Web Development Services: Sites, Apps & APIs | ClickMasters",
  description:
    "Compare web development services from ClickMasters: custom websites, web applications, frontend, backend, e-commerce, APIs, PWAs and ongoing maintenance.",
  h1: "Web Development Services for Websites, Apps and Online Platforms",
  hero: {
    kicker: "Web development company",
    intro:
      "ClickMasters is a web development company for US businesses. We build company websites, web applications, customer portals, online stores and enterprise web systems, along with the servers and integrations behind them. Use this page to compare our services and find the one that fits your project.",
    points: [
      "Fast, search-friendly builds",
      "Responsive on every device",
      "Secure by default",
      "One team from design to launch",
    ],
    image: {
      src: "/images/web.webp",
      width: 1200,
      height: 896,
      alt: "Web platform console with project analytics, build pipeline status and performance metrics, shown beside React code and a responsive desktop and mobile layout grid",
      caption: "A web application dashboard alongside its code and responsive layouts.",
    },
    form: { formId: "web_development_pillar_hero", title: "Tell us about your web project" },
    exploreLabel: "Explore Our Services",
    ctas: {
      primary: { label: "Discuss Your Web Development Project", href: "#hero-form" },
      secondary: { label: "Explore Our Services", href: "#services" },
    },
  },
  schema: {
    serviceName: "Web Development Services",
    serviceType: "Web development",
    catalogName: "Web development services",
  },
  intro: {
    kicker: "Why it matters",
    title: "Why professional web development matters",
    lead: "Your website and web applications are open around the clock, in front of every customer, partner and candidate. When they are slow, confusing or insecure, people quietly go elsewhere; when they work well, they do the selling, serving and onboarding for you.",
    cards: [
      {
        title: "What modern businesses need from the web",
        body: [
          "Pages that load quickly on mobile networks",
          "Self-service for customers, partners and staff",
          "Integration with CRM, ERP, payment and support tools",
          "Content that marketing teams can publish themselves",
          "Accessibility and privacy that meet current expectations",
        ],
      },
      {
        title: "Custom web applications versus traditional websites",
        body: (
          <>
            A traditional website informs: it presents your services and captures inquiries. A web
            application works: it lets people sign in, place orders, book time or manage data. Many
            businesses need both, and building them on a shared foundation avoids paying twice. Our{" "}
            <A href="/web-development/web-application-development">web application team</A> and website
            specialists can share a design system and codebase where that suits the project.
          </>
        ),
      },
      {
        title: "Scalable architecture and performance",
        body: (
          <>
            Performance is designed in. We choose the right rendering approach for each page,
            cache aggressively at the edge, optimize images and keep JavaScript lean. Behind the
            interface, stateless services and managed databases leave room for traffic to grow. It is the same engineering discipline that runs through our wider{" "}
            <A href="/software-development">software development practice</A>.
          </>
        ),
      },
      {
        title: "Security, user experience and how we deliver",
        body: (
          <>
            Secure authentication, encrypted data and protection against common attacks are
            standard, as is accessible, mobile-first design shaped by{" "}
            <A href="/services/ui-ux-design/">UI/UX research</A>. We deliver in short milestones
            on a staging site you can review, so you see working pages and approve each
            stage before launch.
          </>
        ),
      },
    ],
  },
  services: {
    kicker: "Core services",
    title: "Our web development services",
    lead: "Ten services cover websites, web applications and the systems behind them, from the first design to long-term care. Each one links to the most relevant page for more detail.",
    navLabel: "Web development services on this page",
    items: SERVICES,
  },
  featureSections: [
    {
      id: "solution-types",
      kicker: "What we build",
      title: "Types of web solutions we build",
      lead: "Web technology now powers far more than marketing sites. These are the main kinds, with links to the ones we cover in detail.",
      items: SOLUTION_TYPES,
    },
  ],
  industries: {
    kicker: "Industries",
    title: "Web development for your industry",
    lead: (
      <>
        Audiences, regulations and integrations differ by sector, and so should your web
        platform. We bring that context to every build. See all{" "}
        <A href="/industries">industries we serve</A>.
      </>
    ),
    items: INDUSTRIES,
  },
  technology: {
    kicker: "Technology",
    title: "Our web development technology stack",
    lead: (
      <>
        We use modern, widely supported web technologies so your platform is fast today and easy
        to hire for tomorrow. View our complete <A href="/technologies">technology stack</A>.
      </>
    ),
    items: TECH,
  },
  process: {
    kicker: "How we work",
    title: "Our web development process",
    lead: (
      <>
        Nine stages take your project from first conversation to a site that keeps improving
        after launch. Launch itself follows our{" "}
        <A href="/resources/checklists/website-launch-checklist/">website launch checklist</A>,
        and you can read more about our wider <A href="/process">delivery process</A>.
      </>
    ),
    steps: PROCESS,
  },
  reasons: {
    kicker: "Why ClickMasters",
    title: "Why choose ClickMasters as your web development company",
    lead: `Building software since ${FOUNDED_YEAR}, with ${PROJECTS_LABEL} projects delivered for ${CLIENTS_LABEL} clients. This is how we approach a web project.`,
    items: REASONS,
  },
  related: {
    title: "Related services, solutions and practices",
    services: RELATED_SERVICES,
    solutions: RELATED_SOLUTIONS,
    pillars: RELATED_PILLARS,
    caseStudies: CASE_STUDIES,
    caseStudiesAnchor: "client case studies",
    guides: [
      { label: "Web performance and Core Web Vitals", href: "/resources/best-practices/web-performance-core-web-vitals/" },
      { label: "Website launch checklist", href: "/resources/checklists/website-launch-checklist/" },
      { label: "React vs Angular vs Vue", href: "/compare/react-vs-angular-vs-vue/" },
      { label: "API design best practices", href: "/resources/best-practices/api-design-best-practices/" },
      { label: "The OWASP Top 10 for business applications", href: "/resources/security-compliance/owasp-top-10-business-applications/" },
      { label: "All insights and resources", href: "/resources" },
    ],
  },
  faq: { title: "Web development questions, answered", items: FAQS },
  finalCta: {
    title: "Let's Build a Powerful Web Experience for Your Business.",
    text: `Share your goals, your current site or a rough idea. We aim to reply within ${REPLY_TIME_HOURS} hours with practical next steps towards a free written quote.`,
  },
};

export const webDevelopmentMetadata = longFormPillarMetadata(DATA);

export function WebDevelopmentPillar() {
  return <LongFormPillar d={DATA} />;
}

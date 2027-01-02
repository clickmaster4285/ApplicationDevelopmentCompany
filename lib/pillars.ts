// SEO pillar pages (/software-development, /web-development) and the service
// pages that support them. One source for the pillar pages, the "What We Build"
// mega menu headings and the "part of" links on each supporting service page.

export type PillarSlug =
  | "software-development"
  | "web-development"
  | "mobile-app-development"
  | "ai-data-cloud-development"
  | "software-engineering-teams-modernization"
  | "business-solutions";

export type PillarService = {
  /** Existing service page this card links to. */
  href: string;
  /** Menu and card label. */
  label: string;
  /** Original summary written for the pillar (not copied from the service page). */
  summary: string;
  /** What the visitor typically needs when this is the right service. */
  bestFor: string;
  /** Typical business use cases, listed on the card. */
  useCases?: string[];
  /** Closely related existing pages, linked from the same card. */
  more?: { label: string; href: string }[];
};

export type PillarLink = { label: string; href: string };
export type PillarFaq = { question: string; answer: string };

export type Pillar = {
  slug: PillarSlug;
  path: `/${PillarSlug}`;
  /** Page and breadcrumb name (also the menu heading unless `menuTitle` is set). */
  name: string;
  /** Mega-menu column heading, when it differs from `name`. */
  menuTitle?: string;
  /** How the name reads mid-sentence; defaults to `name` in lower case. */
  phrase?: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  services: PillarService[];
  /** "Which service do I need?" guidance, linking to the supporting pages. */
  chooser: { need: string; service: PillarLink }[];
  capabilities: { title: string; text: string }[];
  technologies: PillarLink[];
  industries: PillarLink[];
  reading: PillarLink[];
  faqs: PillarFaq[];
  sibling: PillarSlug;
  /** Breadcrumb level between Home and the pillar; defaults to Services, `null` for none. */
  breadcrumbParent?: PillarLink | null;
  /** Optional call-to-action band after the "which service" guide. */
  midCta?: { title: string; text: string; label: string };
};

const softwareDevelopment: Pillar = {
  slug: "software-development",
  path: "/software-development",
  name: "Software Development",
  metaTitle: "Software Development Services | ClickMasters",
  metaDescription:
    "Software development services from ClickMasters: custom, enterprise, SaaS, MVP and desktop software, architecture and long-term support. Find the right fit.",
  eyebrow: "Software development",
  h1: "Software Development Services for Growing Businesses and Enterprises",
  intro: [
    "Software development covers everything from a first MVP to the systems an entire organization runs on. ClickMasters plans, builds and supports business software end to end: product strategy, architecture, engineering, testing, release and ongoing improvement.",
    "This page is the overview of our software development practice. Use it to understand the options, compare which engagement fits your stage, and go straight to the service that matches what you need to build.",
  ],
  services: [
    {
      href: "/software-development/custom-software-development",
      label: "Custom Software Development",
      summary:
        "Software designed around your workflows, data and integrations instead of forcing your team into an off-the-shelf tool.",
      bestFor: "Unique processes that packaged software handles poorly",
    },
    {
      href: "/software-development/enterprise-software-development",
      label: "Enterprise Software Development",
      summary:
        "Multi-department platforms with role-based access, audit trails, compliance controls and integrations with ERP, CRM and identity systems.",
      bestFor: "Large organizations and regulated environments",
    },
    {
      href: "/software-development/saas-development",
      label: "SaaS Development",
      summary:
        "Multi-tenant products with subscription billing, onboarding, admin tooling and the architecture to grow from first customers to scale.",
      bestFor: "Founders and teams selling software as a product",
    },
    {
      href: "/software-development/mvp-development",
      label: "MVP Development",
      summary:
        "A tightly scoped first release that tests your riskiest assumptions with real users before you commit a full build budget.",
      bestFor: "New products and startups validating demand",
    },
    {
      href: "/software-development/desktop-application-development",
      label: "Desktop Application Development",
      summary:
        "Windows, macOS and Linux applications for offline work, hardware access, heavy processing or secure on-premise environments.",
      bestFor: "Workloads that need native performance or device access",
    },
    {
      href: "/software-development/software-architecture-consulting",
      label: "Software Architecture",
      summary:
        "Independent architecture reviews and designs that set system boundaries, data models, scalability and security before code is written.",
      bestFor: "Major rebuilds, scaling problems and technical due diligence",
    },
    {
      href: "/software-development/software-maintenance-support",
      label: "Software Maintenance & Support",
      summary:
        "Monitoring, bug fixes, security patches, dependency upgrades and planned improvements that keep live software healthy.",
      bestFor: "Applications already in production",
    },
  ],
  chooser: [
    { need: "I have an idea and need to prove it with real users quickly", service: { label: "MVP Development", href: "/software-development/mvp-development" } },
    { need: "I want to sell my software to many customers on subscription", service: { label: "SaaS Development", href: "/software-development/saas-development" } },
    { need: "Our processes don't fit off-the-shelf tools", service: { label: "Custom Software Development", href: "/software-development/custom-software-development" } },
    { need: "We need one platform across departments, with compliance", service: { label: "Enterprise Software Development", href: "/software-development/enterprise-software-development" } },
    { need: "The app must run offline or talk to local hardware", service: { label: "Desktop Application Development", href: "/software-development/desktop-application-development" } },
    { need: "Our system is slowing down or we're planning a rebuild", service: { label: "Software Architecture Consulting", href: "/software-development/software-architecture-consulting" } },
    { need: "Our software is live and needs a reliable team behind it", service: { label: "Software Maintenance & Support", href: "/software-development/software-maintenance-support" } },
  ],
  capabilities: [
    { title: "Discovery and scoping", text: "Requirements, user journeys and a prioritized first release, with risks and integrations identified before estimates are final." },
    { title: "Architecture and data design", text: "System boundaries, data models, security and scalability decisions recorded so future teams understand why they were made." },
    { title: "Engineering in milestones", text: "Working software delivered in short, demonstrable increments that you can test and steer throughout the project." },
    { title: "Quality and security", text: "Automated and manual testing, code review and security checks built into every milestone rather than left to the end." },
    { title: "Release and operations", text: "CI/CD pipelines, monitoring and documented handover so releases are routine and production issues are caught early." },
    { title: "Long-term ownership", text: "You own the code and documentation. We stay on for support and improvement, or hand over cleanly to your team." },
  ],
  technologies: [
    { label: ".NET", href: "/technologies/dotnet/" },
    { label: "Java", href: "/technologies/java/" },
    { label: "Python", href: "/technologies/python/" },
    { label: "Node.js", href: "/technologies/nodejs/" },
    { label: "TypeScript", href: "/technologies/typescript/" },
    { label: "Go", href: "/technologies/golang/" },
    { label: "Electron", href: "/technologies/electron/" },
    { label: "PostgreSQL", href: "/technologies/postgresql/" },
    { label: "AWS", href: "/technologies/aws/" },
    { label: "Azure", href: "/technologies/azure/" },
    { label: "Docker", href: "/technologies/docker/" },
    { label: "Kubernetes", href: "/technologies/kubernetes/" },
  ],
  industries: [
    { label: "Healthcare", href: "/industries/healthcare/" },
    { label: "FinTech", href: "/industries/fintech/" },
    { label: "Manufacturing", href: "/industries/manufacturing/" },
    { label: "Logistics", href: "/industries/logistics/" },
    { label: "Insurance", href: "/industries/insurance/" },
    { label: "Startups", href: "/industries/startups/" },
  ],
  reading: [
    { label: "Custom software development cost guide", href: "/cost/custom-software-development-cost/" },
    { label: "SaaS development cost", href: "/cost/saas-development-cost/" },
    { label: "MVP development cost", href: "/cost/mvp-development-cost/" },
    { label: "Build vs buy decision framework", href: "/frameworks/build-vs-buy/" },
    { label: "Monolith vs microservices", href: "/compare/monolith-vs-microservices/" },
    { label: "Low-code vs custom development", href: "/compare/low-code-vs-custom-development/" },
    { label: "Software architecture guides", href: "/resources/architecture/" },
  ],
  faqs: [
    {
      question: "What do software development services include?",
      answer:
        "They usually cover discovery and requirements, architecture, UI/UX design, engineering, testing, deployment and post-launch maintenance. Depending on the project they can also include integrations, data migration, security reviews and team training.",
    },
    {
      question: "How is custom software different from SaaS development?",
      answer:
        "Custom software is built for one organization's own use and workflows. SaaS development builds a product that many customers subscribe to, so it adds multi-tenancy, billing, onboarding and self-service administration.",
    },
    {
      question: "Should I start with an MVP or a full build?",
      answer:
        "If the product, market or workflow is still unproven, an MVP is usually the lower-risk path: it tests the core assumptions with real users before the full budget is committed. If requirements are well understood, for example when replacing an existing system, a phased full build is often more efficient.",
    },
    {
      question: "How much does software development cost?",
      answer:
        "Cost depends on scope, complexity, integrations, compliance requirements and team size. Our cost guides break down typical ranges, and a short discovery phase gives you a reliable, itemized estimate for your project.",
    },
    {
      question: "Who owns the code you write?",
      answer:
        "You do. Source code, documentation and infrastructure configuration are transferred to you, so you can continue with us, bring development in-house or work with another partner.",
    },
    {
      question: "Can you take over or improve existing software?",
      answer:
        "Yes. We start with an architecture and code review, stabilize the system, then plan improvements. For live systems that need ongoing care, see our software maintenance and support service.",
    },
  ],
  sibling: "web-development",
};

const webDevelopment: Pillar = {
  slug: "web-development",
  path: "/web-development",
  name: "Web Development",
  metaTitle: "Web Development Services: Apps, Frontend & APIs | ClickMasters",
  metaDescription:
    "Web development services from ClickMasters: web applications, frontend, backend, full-stack, ecommerce, custom websites and API integration. Compare options.",
  eyebrow: "Web development",
  h1: "Web Development Services: Websites, Web Applications and APIs",
  intro: [
    "Modern web development spans far more than a website. It includes the interfaces customers use, the servers and databases behind them, the APIs that connect your systems and the storefronts that sell your products.",
    "This page brings our web development practice together in one place. Compare the disciplines, see which one fits your project, and go directly to the service that covers it in depth.",
  ],
  services: [
    {
      href: "/web-development/web-application-development",
      label: "Web Application Development",
      summary:
        "Browser-based software such as portals, dashboards, internal tools and SaaS products, built for many users and real workflows.",
      bestFor: "Interactive products and business tools that run in the browser",
      more: [
        { href: "/services/progressive-web-app-development/", label: "Progressive Web Apps" },
      ],
    },
    {
      href: "/web-development/enterprise-web-development",
      label: "Enterprise Web Development",
      summary:
        "Portals, intranets and web platforms shared by several departments, with single sign-on, detailed roles and an audit history.",
      bestFor: "Organizations whose departments or partners need one shared platform",
    },
    {
      href: "/web-development/frontend-development",
      label: "Frontend Development",
      summary:
        "Fast, accessible interfaces in React, Next.js, Vue or Angular, built from your designs with a maintainable component system.",
      bestFor: "New interfaces, redesigns and performance improvements",
    },
    {
      href: "/web-development/backend-development",
      label: "Backend Development",
      summary:
        "Server logic, databases, authentication, background jobs and the infrastructure that keeps a web product secure and reliable.",
      bestFor: "Data-heavy products and systems that must scale",
    },
    {
      href: "/web-development/full-stack-development",
      label: "Full-Stack Development",
      summary:
        "One team that owns the interface, server and database together, so features ship end to end without hand-offs.",
      bestFor: "Product teams that want a single accountable team",
    },
    {
      href: "/web-development/ecommerce-development",
      label: "E-commerce Development",
      summary:
        "Custom, headless and platform-based storefronts with checkout, inventory, ERP integration and B2B ordering built for conversion.",
      bestFor: "Online retail, B2B ordering and marketplaces",
    },
    {
      href: "/web-development/custom-web-development",
      label: "Custom Web Development",
      summary:
        "Marketing and corporate websites engineered for speed, search visibility and conversion, with a CMS your team can update.",
      bestFor: "Company websites, landing pages and content platforms",
      more: [{ href: "/services/cms-development/", label: "CMS Development" }],
    },
    {
      href: "/web-development/api-development",
      label: "API Development & Integration",
      summary:
        "REST and GraphQL APIs and the integrations that connect your web product to payment, CRM, ERP and third-party services.",
      bestFor: "Connecting systems and opening your platform to partners",
    },
  ],
  chooser: [
    { need: "We need a website that ranks, loads fast and converts", service: { label: "Custom Web Development", href: "/web-development/custom-web-development" } },
    { need: "We're building a portal, dashboard or browser-based product", service: { label: "Web Application Development", href: "/web-development/web-application-development" } },
    { need: "Several departments or partner companies need one secure platform", service: { label: "Enterprise Web Development", href: "/web-development/enterprise-web-development" } },
    { need: "Our interface is slow, dated or hard to maintain", service: { label: "Frontend Development", href: "/web-development/frontend-development" } },
    { need: "Our server, database or performance can't keep up", service: { label: "Backend Development", href: "/web-development/backend-development" } },
    { need: "We want one team to own the whole product", service: { label: "Full-Stack Development", href: "/web-development/full-stack-development" } },
    { need: "We sell online, to consumers or other businesses", service: { label: "E-commerce Development", href: "/web-development/ecommerce-development" } },
    { need: "Our systems need to share data or expose an API", service: { label: "API Development & Integration", href: "/web-development/api-development" } },
  ],
  capabilities: [
    { title: "Performance by default", text: "Server rendering, code splitting, image optimization and caching that keep Core Web Vitals healthy as the product grows." },
    { title: "Search-ready foundations", text: "Semantic HTML, clean URLs, structured data and crawlable navigation built in from the first release." },
    { title: "Accessible interfaces", text: "Keyboard support, sufficient contrast and screen-reader semantics aligned with WCAG, tested before launch." },
    { title: "Secure backends", text: "Authentication, authorization, input validation, encrypted data and dependency monitoring on every project." },
    { title: "Connected systems", text: "Well-documented APIs and integrations with payment, CRM, ERP, analytics and identity providers." },
    { title: "Cloud delivery", text: "Automated testing and deployment to AWS, Azure, Google Cloud or Vercel, with monitoring from day one." },
  ],
  technologies: [
    { label: "React", href: "/technologies/react/" },
    { label: "Next.js", href: "/technologies/nextjs/" },
    { label: "Vue.js", href: "/technologies/vuejs/" },
    { label: "Angular", href: "/technologies/angular/" },
    { label: "TypeScript", href: "/technologies/typescript/" },
    { label: "Node.js", href: "/technologies/nodejs/" },
    { label: "NestJS", href: "/technologies/nestjs/" },
    { label: "Django", href: "/technologies/django/" },
    { label: "Laravel", href: "/technologies/laravel/" },
    { label: "GraphQL", href: "/technologies/graphql/" },
    { label: "REST APIs", href: "/technologies/rest-api/" },
    { label: "PostgreSQL", href: "/technologies/postgresql/" },
  ],
  industries: [
    { label: "Ecommerce", href: "/industries/ecommerce/" },
    { label: "Retail", href: "/industries/retail/" },
    { label: "Real Estate", href: "/industries/real-estate/" },
    { label: "Education", href: "/industries/education/" },
    { label: "Professional Services", href: "/industries/professional-services/" },
    { label: "Startups", href: "/industries/startups/" },
  ],
  reading: [
    { label: "Web application development cost", href: "/cost/web-application-development-cost/" },
    { label: "Ecommerce development cost", href: "/cost/ecommerce-development-cost/" },
    { label: "API integration cost", href: "/cost/api-integration-cost/" },
    { label: "Next.js vs React", href: "/compare/nextjs-vs-react/" },
    { label: "React vs Angular vs Vue", href: "/compare/react-vs-angular-vs-vue/" },
    { label: "GraphQL vs REST", href: "/compare/graphql-vs-rest/" },
    { label: "Shopify vs Magento vs custom", href: "/compare/shopify-vs-magento-vs-custom/" },
  ],
  faqs: [
    {
      question: "What is the difference between a website and a web application?",
      answer:
        "A website mainly publishes information, such as a company site, blog or landing page. A web application lets users do work: sign in, manage data, place orders or collaborate. Many projects combine both, with a marketing site in front of an application.",
    },
    {
      question: "Do I need frontend, backend or full-stack development?",
      answer:
        "Choose frontend if the interface is the main problem, backend if the issue is data, performance or integrations, and full-stack if you want one team to deliver complete features across both layers.",
    },
    {
      question: "Which technologies do you use for web development?",
      answer:
        "Most projects use TypeScript with React or Next.js on the frontend and Node.js, Python or PHP on the backend, with PostgreSQL and cloud hosting. We choose the stack based on your requirements, existing systems and the team that will maintain it.",
    },
    {
      question: "Is your web development SEO-friendly?",
      answer:
        "Yes. We build with semantic HTML, server rendering where it helps, fast page loads, clean URL structures, metadata and structured data so search engines can crawl and understand every page.",
    },
    {
      question: "Can you build on Shopify or WordPress instead of fully custom?",
      answer:
        "Yes. When a platform fits, we build on it and extend it. When the requirements outgrow it, we recommend headless or custom builds. Our Shopify vs Magento vs custom comparison explains the trade-offs.",
    },
    {
      question: "How long does a web development project take?",
      answer:
        "A focused website can launch in a few weeks, while a web application with integrations typically takes several months. Discovery produces a milestone plan, so you know what ships when.",
    },
  ],
  sibling: "software-development",
};

const mobileAppDevelopment: Pillar = {
  slug: "mobile-app-development",
  path: "/mobile-app-development",
  name: "Mobile App Development",
  menuTitle: "Mobile & Devices",
  metaTitle: "Mobile App & Device Development Services | ClickMasters",
  metaDescription:
    "Compare native iOS and Android, cross-platform, Flutter, React Native, IoT, embedded and AR/VR development, and find the right build for your product.",
  eyebrow: "Mobile & devices",
  h1: "Mobile App and Connected Device Development Services",
  intro: [
    "Mobile products rarely live on a phone alone. They talk to wearables, sensors, vehicles and machines, and increasingly to headsets. ClickMasters designs and engineers the full range: native and cross-platform apps, the firmware inside connected devices, and immersive AR/VR experiences.",
    "Use this page to compare those options side by side. It explains when native beats cross-platform, where Flutter and React Native fit, and when a project needs device or immersive engineering, then links to the service that covers each one in depth.",
  ],
  services: [
    {
      href: "/mobile-app-development/mobile-development",
      label: "Mobile App Development",
      summary:
        "End-to-end delivery of a mobile product, from discovery and design through release on both app stores and ongoing updates.",
      bestFor: "Teams that want one partner to own the whole app",
      more: [{ href: "/services/wearable-app-development/", label: "Wearable App Development" }],
    },
    {
      href: "/mobile-app-development/ios-development",
      label: "iOS App Development",
      summary:
        "Native Swift apps for iPhone and iPad that use the latest Apple frameworks, from widgets and HealthKit to Apple Pay.",
      bestFor: "Premium consumer apps and deep Apple ecosystem features",
      more: [{ href: "/technologies/swift/", label: "Swift" }],
    },
    {
      href: "/mobile-app-development/android-development",
      label: "Android App Development",
      summary:
        "Native Kotlin apps tuned for the wide range of Android phones, tablets and rugged enterprise devices.",
      bestFor: "Large Android audiences and field or warehouse hardware",
      more: [{ href: "/technologies/kotlin/", label: "Kotlin" }],
    },
    {
      href: "/mobile-app-development/cross-platform-development",
      label: "Cross-Platform App Development",
      summary:
        "One shared codebase for iOS and Android that cuts build and maintenance effort while keeping a native feel.",
      bestFor: "Launching on both platforms with one budget",
    },
    {
      href: "/mobile-app-development/flutter-app-development",
      label: "Flutter App Development",
      summary:
        "Google's UI toolkit for pixel-consistent apps across mobile, web and desktop from a single Dart codebase.",
      bestFor: "Brand-heavy interfaces and multi-platform reach",
    },
    {
      href: "/mobile-app-development/react-native",
      label: "React Native Development",
      summary:
        "JavaScript and TypeScript apps that share skills, and often code, with your React web product.",
      bestFor: "Teams already invested in React and TypeScript",
    },
    {
      href: "/mobile-app-development/iot-development",
      label: "IoT Development",
      summary:
        "Connected products that link sensors and devices to cloud platforms, dashboards and companion mobile apps.",
      bestFor: "Monitoring, tracking and remote control of physical assets",
    },
    {
      href: "/mobile-app-development/embedded-software-development",
      label: "Embedded Software Development",
      summary:
        "Firmware and low-level software for microcontrollers and custom hardware, built for reliability and low power.",
      bestFor: "Hardware products and device-level control",
    },
    {
      href: "/mobile-app-development/ar-vr-development",
      label: "AR/VR Development",
      summary:
        "Augmented and virtual reality applications for training, product visualization, remote assistance and immersive retail.",
      bestFor: "Immersive training and 3D product experiences",
    },
  ],
  chooser: [
    { need: "We want one team to take our app from idea to the app stores", service: { label: "Mobile App Development", href: "/mobile-app-development/mobile-development" } },
    { need: "Our users are mostly on iPhone and expect a premium experience", service: { label: "iOS App Development", href: "/mobile-app-development/ios-development" } },
    { need: "We need to support many Android devices or rugged hardware", service: { label: "Android App Development", href: "/mobile-app-development/android-development" } },
    { need: "We must launch on iOS and Android with one budget", service: { label: "Cross-Platform App Development", href: "/mobile-app-development/cross-platform-development" } },
    { need: "Our design must look identical on every platform", service: { label: "Flutter App Development", href: "/mobile-app-development/flutter-app-development" } },
    { need: "Our web team already works in React", service: { label: "React Native Development", href: "/mobile-app-development/react-native" } },
    { need: "We need to monitor or control devices remotely", service: { label: "IoT Development", href: "/mobile-app-development/iot-development" } },
    { need: "We're building our own hardware", service: { label: "Embedded Software Development", href: "/mobile-app-development/embedded-software-development" } },
    { need: "We want immersive training or 3D product views", service: { label: "AR/VR Development", href: "/mobile-app-development/ar-vr-development" } },
  ],
  capabilities: [
    { title: "Platform strategy first", text: "Native, cross-platform or hybrid decided against your audience, features, budget and the team that will maintain the app." },
    { title: "Product and UX design", text: "Platform-appropriate interfaces, accessibility and offline states designed and prototyped before development starts." },
    { title: "Device and hardware integration", text: "Bluetooth, NFC, GPS, camera, sensors and wearables integrated and tested on real devices, not only simulators." },
    { title: "Secure, reliable backends", text: "APIs, authentication, push notifications and sync built to keep data safe and the app responsive on weak connections." },
    { title: "Store-ready releases", text: "Automated builds, beta programs, App Store and Google Play submission and phased rollouts handled for you." },
    { title: "Lifecycle support", text: "OS updates, crash monitoring, performance tuning and new features planned with you after launch." },
  ],
  technologies: [
    { label: "Swift", href: "/technologies/swift/" },
    { label: "Kotlin", href: "/technologies/kotlin/" },
    { label: "Flutter", href: "/mobile-app-development/flutter-app-development" },
    { label: "React Native", href: "/mobile-app-development/react-native" },
    { label: "TypeScript", href: "/technologies/typescript/" },
    { label: "Firebase", href: "/technologies/firebase/" },
    { label: "Node.js", href: "/technologies/nodejs/" },
    { label: "Unity", href: "/technologies/unity/" },
    { label: "Computer Vision", href: "/technologies/computer-vision/" },
    { label: "AWS", href: "/technologies/aws/" },
  ],
  industries: [
    { label: "Healthcare", href: "/industries/healthcare/" },
    { label: "Telemedicine", href: "/industries/telemedicine/" },
    { label: "Fitness", href: "/industries/fitness/" },
    { label: "Logistics", href: "/industries/logistics/" },
    { label: "Manufacturing", href: "/industries/manufacturing/" },
    { label: "Automotive", href: "/industries/automotive/" },
  ],
  reading: [
    { label: "App development cost guide", href: "/cost/app-development-cost/" },
    { label: "Flutter vs React Native", href: "/compare/flutter-vs-react-native/" },
    { label: "Native vs hybrid vs cross-platform", href: "/compare/native-vs-hybrid-vs-cross-platform/" },
    { label: "Healthcare app cost", href: "/cost/healthcare-app-cost/" },
    { label: "Fintech app cost", href: "/cost/fintech-app-cost/" },
    { label: "MVP development cost", href: "/cost/mvp-development-cost/" },
  ],
  faqs: [
    {
      question: "Should I build a native or a cross-platform app?",
      answer:
        "Native apps suit products that rely on the newest platform features, heavy graphics or the best possible performance. Cross-platform suits most business and consumer apps that need iOS and Android at a lower build and maintenance cost. Our native vs hybrid vs cross-platform comparison covers the trade-offs in detail.",
    },
    {
      question: "Is Flutter or React Native better?",
      answer:
        "Both are production-ready. Flutter gives very consistent visuals and strong performance from one Dart codebase. React Native lets teams reuse React and TypeScript skills and integrates naturally with existing web products. The right choice depends on your team and design requirements.",
    },
    {
      question: "How much does it cost to build a mobile app?",
      answer:
        "Cost depends on platforms, features, integrations, backend work and design complexity. A focused MVP costs far less than a multi-role platform with payments and offline sync. Our app development cost guide gives typical ranges, and discovery produces a fixed, itemized estimate.",
    },
    {
      question: "Can you connect an app to our devices or hardware?",
      answer:
        "Yes. We integrate apps with Bluetooth and Wi-Fi devices, sensors, wearables and industrial equipment, and we build the firmware and IoT cloud platforms behind them when needed.",
    },
    {
      question: "Do you publish the app to the App Store and Google Play?",
      answer:
        "Yes. We handle developer accounts, store listings, review guidelines, beta testing and phased releases, and we manage updates after launch.",
    },
    {
      question: "When does AR/VR make sense for a business?",
      answer:
        "AR/VR pays off where seeing something in 3D or practising in a safe environment changes outcomes, for example equipment training, remote expert assistance, product configuration and immersive retail.",
    },
  ],
  sibling: "software-development",
};

const aiDataCloudDevelopment: Pillar = {
  slug: "ai-data-cloud-development",
  path: "/ai-data-cloud-development",
  name: "AI, Data & Cloud Development",
  menuTitle: "AI, Data & Cloud",
  phrase: "AI, data and cloud",
  metaTitle: "AI, Data & Cloud Development Services | ClickMasters",
  metaDescription:
    "AI agents, generative AI, machine learning, data engineering, analytics, cloud, DevOps and cybersecurity services. Compare options and find the right fit.",
  eyebrow: "AI, data & cloud",
  h1: "AI, Data and Cloud Development Services for Modern Businesses",
  intro: [
    "AI is only as useful as the data it can reach and the infrastructure it runs on. ClickMasters brings the three together: we build AI agents and machine learning models, the pipelines and warehouses that feed them, and the secure, automated cloud platforms that keep everything running.",
    "This page is the overview of that practice. Compare the services, see which one solves the problem in front of you, and go straight to the page that covers it in depth.",
  ],
  services: [
    {
      href: "/ai-data-cloud-development/ai-agent-development",
      label: "AI Agent Development",
      summary:
        "Agents that complete multi-step tasks across your tools, with guardrails, human approval steps and measurable accuracy.",
      bestFor: "Support, sales, operations and back-office work",
      more: [
        { href: "/solutions/ai-agents/", label: "AI Agents for Business" },
      ],
    },
    {
      href: "/ai-data-cloud-development/generative-ai-development",
      label: "Generative AI Development",
      summary:
        "LLM-powered features such as drafting, summarization, search over your documents and copilots inside existing products.",
      bestFor: "Adding AI capabilities to products and internal tools",
      more: [
        { href: "/services/ai-application-development/", label: "AI Application Development" },
        { href: "/services/chatbot-development/", label: "Chatbot Development" },
        { href: "/solutions/ai-chatbot-solutions/", label: "AI Chatbot Solutions" },
        { href: "/technologies/nlp/", label: "Natural Language Processing" },
      ],
    },
    {
      href: "/ai-data-cloud-development/machine-learning-development",
      label: "Machine Learning Development",
      summary:
        "Custom models for forecasting, classification, recommendations and anomaly detection, trained on your own data and monitored in production.",
      bestFor: "Prediction problems with historical data behind them",
    },
    {
      href: "/ai-data-cloud-development/ai-automation-development",
      label: "AI Automation Development",
      summary:
        "Workflows in which AI reads documents, emails and requests, rules check the result, people approve what matters and your systems update.",
      bestFor: "High-volume work that someone has to read before it can move on",
    },
    {
      href: "/ai-data-cloud-development/data-engineering",
      label: "Data Engineering",
      summary:
        "Reliable pipelines, warehouses and lakehouses that collect, clean and model data from every source system.",
      bestFor: "Scattered data that analytics and AI can't yet use",
      more: [
        { href: "/services/database-development/", label: "Database Development" },
        { href: "/services/data-migration/", label: "Data Migration" },
      ],
    },
    {
      href: "/ai-data-cloud-development/data-analytics",
      label: "Data Analytics",
      summary:
        "Agreed metrics and checked analysis that explain what changed in customers, margin and operations, and why.",
      bestFor: "Reports that show what happened but not why",
      more: [
        { href: "/services/business-intelligence-development/", label: "Business Intelligence Development" },
        { href: "/solutions/bi-dashboards/", label: "BI Dashboards" },
        { href: "/solutions/analytics-dashboards/", label: "Analytics Dashboards" },
      ],
    },
    {
      href: "/services/cloud-application-development/",
      label: "Cloud Application Development",
      summary:
        "Applications designed for AWS, Azure or Google Cloud that scale automatically and use managed services well.",
      bestFor: "New products built for the cloud from day one",
      more: [
        { href: "/services/cloud-native-development/", label: "Cloud-Native Development" },
      ],
    },
    {
      href: "/ai-data-cloud-development/cloud-migration",
      label: "Cloud Migration",
      summary:
        "Assessment, a strategy for each workload and staged, tested moves of applications, databases and servers to the cloud or between clouds.",
      bestFor: "Leaving data centers or consolidating cloud estates",
    },
    {
      href: "/ai-data-cloud-development/devops-services",
      label: "DevOps Services",
      summary:
        "CI/CD pipelines, infrastructure as code, observability and reliability practices that make releases routine.",
      bestFor: "Slow, risky or manual deployments",
      more: [
        { href: "/services/ci-cd-implementation/", label: "CI/CD Implementation" },
      ],
    },
    {
      href: "/services/cybersecurity-services/",
      label: "Cybersecurity Services",
      summary:
        "Security assessments, secure architecture, penetration testing and compliance support for applications and cloud.",
      bestFor: "Regulated data and security reviews from customers",
    },
  ],
  chooser: [
    { need: "We want software that completes tasks, not just answers questions", service: { label: "AI Agent Development", href: "/ai-data-cloud-development/ai-agent-development" } },
    { need: "We want AI features such as search, drafting or a copilot in our product", service: { label: "Generative AI Development", href: "/ai-data-cloud-development/generative-ai-development" } },
    { need: "We need to predict demand, risk or customer behavior", service: { label: "Machine Learning Development", href: "/ai-data-cloud-development/machine-learning-development" } },
    { need: "Our team spends hours reading, sorting and retyping documents and emails", service: { label: "AI Automation Development", href: "/ai-data-cloud-development/ai-automation-development" } },
    { need: "Our data is spread across systems and nobody trusts the numbers", service: { label: "Data Engineering", href: "/ai-data-cloud-development/data-engineering" } },
    { need: "Our reports show that a number moved, but nobody can say why", service: { label: "Data Analytics", href: "/ai-data-cloud-development/data-analytics" } },
    { need: "Leaders need dashboards instead of spreadsheet reports", service: { label: "Business Intelligence Development", href: "/services/business-intelligence-development/" } },
    { need: "We're building a new product that must scale", service: { label: "Cloud Application Development", href: "/services/cloud-application-development/" } },
    { need: "We're moving off on-premise servers", service: { label: "Cloud Migration", href: "/ai-data-cloud-development/cloud-migration" } },
    { need: "Releases are slow, manual or break production", service: { label: "DevOps Services", href: "/ai-data-cloud-development/devops-services" } },
    { need: "A customer or regulator is asking about our security", service: { label: "Cybersecurity Services", href: "/services/cybersecurity-services/" } },
  ],
  capabilities: [
    { title: "Readiness before models", text: "We assess data quality, access and governance first, so AI projects start on foundations that can support them." },
    { title: "Measured AI accuracy", text: "Evaluation sets, guardrails and human review steps are defined up front, so you know how well a model performs before it goes live." },
    { title: "Data you can trust", text: "Tested pipelines, documented data models and lineage give analytics and AI one consistent source of truth." },
    { title: "Cloud cost discipline", text: "Right-sized infrastructure, autoscaling and cost monitoring keep cloud spend predictable as usage grows." },
    { title: "Security by design", text: "Least-privilege access, encryption, secrets management and audit logging built into every pipeline and environment." },
    { title: "Operated, not just delivered", text: "Monitoring, alerting, model and pipeline health checks, and runbooks so systems stay reliable after launch." },
  ],
  technologies: [
    { label: "OpenAI", href: "/technologies/openai/" },
    { label: "Anthropic Claude", href: "/technologies/anthropic-claude/" },
    { label: "LangChain", href: "/technologies/langchain/" },
    { label: "RAG", href: "/technologies/rag/" },
    { label: "Vector Databases", href: "/technologies/vector-databases/" },
    { label: "PyTorch", href: "/technologies/pytorch/" },
    { label: "TensorFlow", href: "/technologies/tensorflow/" },
    { label: "Python", href: "/technologies/python/" },
    { label: "AWS", href: "/technologies/aws/" },
    { label: "Azure", href: "/technologies/azure/" },
    { label: "Google Cloud", href: "/technologies/google-cloud/" },
    { label: "Kubernetes", href: "/technologies/kubernetes/" },
    { label: "Terraform", href: "/technologies/terraform/" },
  ],
  industries: [
    { label: "FinTech", href: "/industries/fintech/" },
    { label: "Healthcare", href: "/industries/healthcare/" },
    { label: "Insurance", href: "/industries/insurance/" },
    { label: "Retail", href: "/industries/retail/" },
    { label: "Logistics", href: "/industries/logistics/" },
    { label: "Manufacturing", href: "/industries/manufacturing/" },
  ],
  reading: [
    { label: "AI development guides", href: "/resources/ai-development/" },
    { label: "Cloud & DevOps guides", href: "/resources/cloud-devops/" },
    { label: "AI application development cost", href: "/cost/ai-application-development-cost/" },
    { label: "AI agent cost", href: "/cost/ai-agent-cost/" },
    { label: "RAG implementation cost", href: "/cost/rag-implementation-cost/" },
    { label: "DevOps services cost", href: "/cost/devops-services-cost/" },
    { label: "OpenAI vs Claude vs Gemini", href: "/compare/openai-vs-claude-vs-gemini/" },
    { label: "AWS vs Azure vs Google Cloud", href: "/compare/aws-vs-azure-vs-google-cloud/" },
  ],
  faqs: [
    {
      question: "Where should a business start with AI?",
      answer:
        "Start with one process that is repetitive, costly and measurable, and check that the data it needs is accessible and reliable. A short readiness assessment identifies that use case and the data work required, so the first project proves value quickly.",
    },
    {
      question: "What is the difference between an AI agent and a chatbot?",
      answer:
        "A chatbot answers questions in a conversation. An AI agent can also take actions, such as updating a CRM, processing a document or triggering a workflow, within limits and approval steps you define.",
    },
    {
      question: "Do we need data engineering before AI or analytics?",
      answer:
        "Usually some. AI and dashboards are only as accurate as the data behind them. If data is spread across systems or inconsistent, pipelines and a clean data model come first; often they can be built in the same project.",
    },
    {
      question: "How do you keep our data secure when using AI models?",
      answer:
        "We choose deployment options that keep data within your control, such as private endpoints, enterprise agreements that exclude training on your data, or self-hosted models, and apply access controls, encryption and audit logging throughout.",
    },
    {
      question: "Which cloud provider should we use?",
      answer:
        "It depends on your existing systems, skills, compliance needs and pricing. AWS, Azure and Google Cloud can all run most workloads well; our comparison guide explains where each one stands out.",
    },
    {
      question: "Can you migrate us to the cloud without downtime?",
      answer:
        "Most migrations can be phased so that systems keep running: applications move in waves, data is synchronized and verified, and each cut-over has a tested rollback plan.",
    },
  ],
  sibling: "software-development",
};

const teamsModernization: Pillar = {
  slug: "software-engineering-teams-modernization",
  path: "/software-engineering-teams-modernization",
  name: "Software Engineering Teams & Modernization",
  menuTitle: "Teams & Modernization",
  phrase: "engineering teams and modernization",
  metaTitle: "Software Engineering Teams & Modernization | ClickMasters",
  metaDescription:
    "Dedicated teams, staff augmentation, legacy modernization, QA, integration, maintenance and IT consulting. Find the right way to scale or renew your software.",
  eyebrow: "Teams & modernization",
  h1: "Software Engineering Teams and Modernization Services",
  intro: [
    "Most organizations are not starting from zero. They have software that works but is ageing, a roadmap bigger than their team, and systems that need to talk to each other. ClickMasters provides the engineering capacity and the modernization expertise to move all of that forward without disrupting the business.",
    "This page brings those services together. Compare ways to add engineers, renew legacy systems, raise quality and keep software healthy, then go to the service that fits your situation.",
  ],
  services: [
    {
      href: "/services/dedicated-development-teams/",
      label: "Dedicated Development Teams",
      summary:
        "A complete, long-term team of engineers, QA and a delivery lead that works on your product as an extension of your company.",
      bestFor: "Ongoing product development without hiring a full team",
      more: [{ href: "/services/software-development-outsourcing/", label: "Software Development Outsourcing" }],
    },
    {
      href: "/services/it-staff-augmentation/",
      label: "IT Staff Augmentation",
      summary:
        "Individual senior specialists embedded in your existing team, working in your tools, rituals and time zone.",
      bestFor: "Filling specific skill gaps or adding capacity quickly",
    },
    {
      href: "/services/legacy-software-modernization/",
      label: "Legacy Software Modernization",
      summary:
        "Incremental replacement or upgrade of ageing systems, keeping the business running while risk and technical debt come down.",
      bestFor: "Business-critical systems that are hard to change",
    },
    {
      href: "/services/application-reengineering/",
      label: "Software Reengineering",
      summary:
        "Restructuring an existing application's code and architecture to make it maintainable, secure and ready for new features.",
      bestFor: "Codebases that work but slow every change down",
    },
    {
      href: "/services/application-performance-optimization/",
      label: "Application Performance Optimization",
      summary:
        "Profiling and fixing slow pages, APIs and queries, with load testing and monitoring so performance stays fixed.",
      bestFor: "Slow software and infrastructure bills that keep growing",
    },
    {
      href: "/web-development/api-development",
      label: "API Development & Integration",
      summary:
        "APIs and integrations that connect old and new systems, often the first step in a gradual modernization.",
      bestFor: "Systems that need to share data reliably",
    },
    {
      href: "/services/qa-software-testing/",
      label: "QA & Software Testing",
      summary:
        "Manual and automated testing, test strategy and release quality gates for new and existing applications.",
      bestFor: "Frequent bugs, risky releases or missing test coverage",
      more: [{ href: "/services/automation-testing/", label: "Automation Testing" }],
    },
    {
      href: "/services/it-consulting/",
      label: "IT Consulting",
      summary:
        "Independent advice on technology choices, vendors, architecture and delivery for specific decisions.",
      bestFor: "A clear technology question that needs an expert answer",
    },
    {
      href: "/services/digital-transformation-consulting/",
      label: "Digital Transformation Consulting",
      summary:
        "Assessment of processes and systems across the organization, turned into a phased, measurable roadmap for change.",
      bestFor: "Organization-wide change across several systems",
    },
    {
      href: "/software-development/software-maintenance-support",
      label: "Software Maintenance & Support",
      summary:
        "Monitoring, fixes, security patches and planned improvements that keep live software healthy over time.",
      bestFor: "Applications in production that need a reliable team",
    },
  ],
  chooser: [
    { need: "We need a whole team to build our product long term", service: { label: "Dedicated Development Teams", href: "/services/dedicated-development-teams/" } },
    { need: "Our team is missing a specific skill or needs more hands now", service: { label: "IT Staff Augmentation", href: "/services/it-staff-augmentation/" } },
    { need: "A critical system is outdated and risky to change", service: { label: "Legacy Software Modernization", href: "/services/legacy-software-modernization/" } },
    { need: "The code works, but every change takes too long", service: { label: "Software Reengineering", href: "/services/application-reengineering/" } },
    { need: "Our application is slow or costs too much to run", service: { label: "Application Performance Optimization", href: "/services/application-performance-optimization/" } },
    { need: "Our systems don't share data", service: { label: "API Development & Integration", href: "/web-development/api-development" } },
    { need: "Releases keep breaking things", service: { label: "QA & Software Testing", href: "/services/qa-software-testing/" } },
    { need: "We need expert advice on one technology decision", service: { label: "IT Consulting", href: "/services/it-consulting/" } },
    { need: "We need a plan to modernize across the whole organization", service: { label: "Digital Transformation Consulting", href: "/services/digital-transformation-consulting/" } },
    { need: "Our software is live and needs ongoing care", service: { label: "Software Maintenance & Support", href: "/software-development/software-maintenance-support" } },
  ],
  capabilities: [
    { title: "Engineers matched to the role", text: "We agree the stack, domain and way of working with you first, and you meet the engineers before you decide." },
    { title: "Fast, structured onboarding", text: "Access, documentation and a first deliverable are planned before day one, so new team members contribute quickly." },
    { title: "Assessment before change", text: "Code, architecture, data and dependencies are reviewed first, so modernization plans are based on evidence." },
    { title: "Incremental, low-risk delivery", text: "Systems are modernized in phases, often with the strangler-fig pattern, so the business keeps running throughout." },
    { title: "Quality built in", text: "Automated tests, code review and release gates are added as we go, so quality rises with every change." },
    { title: "Knowledge stays with you", text: "Documentation, shared repositories and handover plans mean you are never dependent on a single person or vendor." },
  ],
  technologies: [
    { label: ".NET", href: "/technologies/dotnet/" },
    { label: "Java", href: "/technologies/java/" },
    { label: "PHP", href: "/technologies/php/" },
    { label: "Python", href: "/technologies/python/" },
    { label: "Node.js", href: "/technologies/nodejs/" },
    { label: "React", href: "/technologies/react/" },
    { label: "REST APIs", href: "/technologies/rest-api/" },
    { label: "Docker", href: "/technologies/docker/" },
    { label: "Kubernetes", href: "/technologies/kubernetes/" },
    { label: "AWS", href: "/technologies/aws/" },
    { label: "Azure", href: "/technologies/azure/" },
  ],
  industries: [
    { label: "Banking", href: "/industries/banking/" },
    { label: "Insurance", href: "/industries/insurance/" },
    { label: "Healthcare", href: "/industries/healthcare/" },
    { label: "Government", href: "/industries/government/" },
    { label: "Manufacturing", href: "/industries/manufacturing/" },
    { label: "Professional Services", href: "/industries/professional-services/" },
  ],
  reading: [
    { label: "Legacy modernization cost", href: "/cost/legacy-modernization-cost/" },
    { label: "Dedicated team cost", href: "/cost/dedicated-team-cost/" },
    { label: "Staff augmentation rates", href: "/cost/staff-augmentation-rates/" },
    { label: "QA and testing cost", href: "/cost/qa-testing-cost/" },
    { label: "Strangler fig legacy replacement", href: "/resources/architecture/strangler-fig-legacy-replacement/" },
    { label: "Legacy system assessment", href: "/resources/digital-transformation/legacy-system-assessment/" },
    { label: "Hiring developers guides", href: "/resources/hiring-developers/" },
    { label: "Technical debt registers", href: "/resources/software-engineering/technical-debt-registers/" },
  ],
  faqs: [
    {
      question: "What is the difference between a dedicated team and staff augmentation?",
      answer:
        "Staff augmentation adds individual engineers to a team you manage. A dedicated team is a complete unit, usually with QA and a delivery lead, that owns a product or workstream for you over the long term.",
    },
    {
      question: "How quickly can engineers start?",
      answer:
        "For common skill sets, candidate profiles are typically shared within days and engineers can start within one to two weeks of selection. Specialist roles can take longer.",
    },
    {
      question: "Should we modernize or rebuild our legacy system?",
      answer:
        "Usually modernize incrementally. A full rebuild carries more risk because the old system must be matched feature for feature before anything is switched off. An assessment shows which parts to keep, refactor, replace or retire.",
    },
    {
      question: "Can you work with our existing developers?",
      answer:
        "Yes. Our engineers work in your repositories, tools and ceremonies, and we document everything so knowledge stays with your organization.",
    },
    {
      question: "How do you keep modernization from disrupting the business?",
      answer:
        "Changes are delivered in small, reversible phases, often running old and new components side by side, with automated tests, data reconciliation and rollback plans for every release.",
    },
    {
      question: "Who owns the code and documentation?",
      answer:
        "You do. All code, documentation and infrastructure configuration live in your repositories and are yours from day one.",
    },
  ],
  sibling: "software-development",
};

const businessSolutions: Pillar = {
  slug: "business-solutions",
  path: "/business-solutions",
  name: "Business Solutions",
  phrase: "business software",
  breadcrumbParent: null,
  metaTitle: "Custom Business Software Solutions | ClickMasters",
  metaDescription:
    "Custom CRM, ERP, healthcare, inventory, booking, e-commerce, enterprise, workflow automation and SaaS solutions, built around how your business works.",
  eyebrow: "Business solutions",
  h1: "Custom Business Software Solutions Built Around How You Work",
  intro: [
    "Off-the-shelf software works until your processes outgrow it. Then teams fill the gaps with spreadsheets, manual re-entry and a growing stack of subscriptions. ClickMasters builds business systems that fit your workflows, connect to the tools you already use, and belong to you.",
    "This guide groups our solutions by the business problem they solve, with typical use cases for each. Find the one that matches your situation, or browse the complete A to Z list of all our application solutions.",
  ],
  services: [
    {
      href: "/solutions/crm-development/",
      label: "CRM Development Solutions",
      summary:
        "A CRM shaped around your sales process, pipeline stages and customer data, instead of a generic tool your team works around.",
      bestFor: "Sales teams outgrowing spreadsheets or a rigid CRM",
      useCases: ["Custom pipelines and deal stages", "Migration from Salesforce or HubSpot", "Quotes, renewals and account management"],
    },
    {
      href: "/solutions/erp-development/",
      label: "ERP Software Solutions",
      summary:
        "Right-sized ERP that brings finance, inventory, purchasing and operations into one system, delivered module by module.",
      bestFor: "Growing companies running on disconnected tools",
      more: [
        { href: "/solutions/accounting-software/", label: "Accounting Software" },
        { href: "/solutions/hrms-development/", label: "HRMS Development" },
        { href: "/solutions/payroll-software/", label: "Payroll Software" },
      ],
      useCases: ["Order-to-cash and procure-to-pay", "Multi-location operations", "Replacing an ageing or oversized ERP"],
    },
    {
      href: "/solutions/hospital-management-system/",
      label: "Healthcare Management Solutions",
      summary:
        "Clinical and administrative systems for hospitals and clinics, built with HIPAA safeguards and interoperability from the start.",
      bestFor: "Hospitals, clinics and healthcare networks",
      useCases: ["Admissions, beds and departmental workflows", "Specialty charting and records", "Patient self-service and virtual care"],
      more: [
        { label: "Clinic Management", href: "/solutions/clinic-management-system/" },
        { label: "EHR/EMR Software", href: "/solutions/ehr-emr-software/" },
        { label: "Patient Portal", href: "/solutions/patient-portal/" },
        { label: "Telehealth Platform", href: "/solutions/telehealth-platform/" },
      ],
    },
    {
      href: "/solutions/inventory-management-system/",
      label: "Inventory Management Solutions",
      summary:
        "One accurate view of stock across locations and sales channels, with scanner-first workflows and automatic reordering.",
      bestFor: "Retailers, distributors and manufacturers",
      useCases: ["Multi-warehouse and multi-channel stock", "Barcode and RFID workflows", "Reorder points and demand forecasting"],
      more: [{ label: "Warehouse Management", href: "/solutions/warehouse-management-system/" }],
    },
    {
      href: "/solutions/booking-system/",
      label: "Booking & Scheduling Solutions",
      summary:
        "Booking and appointment systems that follow your real availability rules, with deposits, reminders and calendar sync.",
      bestFor: "Service businesses, venues and practices",
      useCases: ["Online booking with deposits", "Staff and resource scheduling", "Automated reminders to reduce no-shows"],
      more: [{ label: "Appointment Scheduling", href: "/solutions/appointment-scheduling/" }],
    },
    {
      href: "/web-development/ecommerce-development",
      label: "E-commerce Solutions",
      summary:
        "Storefronts, B2B ordering and marketplaces connected to your inventory, ERP and payment systems.",
      bestFor: "Brands, wholesalers and marketplace founders",
      useCases: ["Custom and headless storefronts", "B2B portals with account pricing", "Multi-vendor marketplaces"],
      more: [
        { label: "Marketplace Development", href: "/solutions/marketplace-development/" },
        { label: "POS System", href: "/solutions/pos-system/" },
      ],
    },
    {
      href: "/software-development/enterprise-software-development",
      label: "Enterprise Software Solutions",
      summary:
        "Platforms that serve several departments, with role-based access, audit trails and integrations with identity, ERP and CRM systems.",
      bestFor: "Large organizations and regulated industries",
      useCases: ["Employee, customer and vendor portals", "Document and records management", "Cross-department workflows"],
      more: [
        { label: "Employee Portal", href: "/solutions/employee-portal/" },
        { label: "Customer Portal", href: "/solutions/customer-portal/" },
        { label: "Vendor Portal", href: "/solutions/vendor-portal/" },
        { label: "Document Management", href: "/solutions/document-management-system/" },
      ],
    },
    {
      href: "/solutions/workflow-automation/",
      label: "Workflow Automation Solutions",
      summary:
        "Approvals, hand-offs and routine tasks moved out of email and spreadsheets into tracked, automated workflows.",
      bestFor: "Operations teams buried in manual steps",
      useCases: ["Approval chains with SLAs", "Document intake and routing", "System-to-system data entry"],
      more: [
        { label: "AI Automation Development", href: "/ai-data-cloud-development/ai-automation-development" },
        { label: "RPA Development", href: "/solutions/rpa-development/" },
      ],
    },
    {
      href: "/software-development/saas-development",
      label: "SaaS Business Solutions",
      summary:
        "Turn your expertise or internal tool into a subscription product, with multi-tenancy, billing and onboarding built in.",
      bestFor: "Founders and companies productizing software",
      useCases: ["Internal tool turned into a product", "Subscription billing and plans", "Customer onboarding and admin"],
    },
    {
      href: "/services/custom-application-development/",
      label: "Custom Business Application Solutions",
      summary:
        "Bespoke applications for the processes no packaged product covers, from field apps to internal operations tools.",
      bestFor: "Unique workflows that give you an edge",
      more: [
        { href: "/solutions/property-management-software/", label: "Property Management Software" },
      ],
      useCases: ["Field service and inspection apps", "Internal operations dashboards", "Partner and client-facing tools"],
    },
  ],
  chooser: [
    { need: "Our sales team lives in spreadsheets or fights our CRM", service: { label: "CRM Development Solutions", href: "/solutions/crm-development/" } },
    { need: "Finance, stock and operations sit in separate systems", service: { label: "ERP Software Solutions", href: "/solutions/erp-development/" } },
    { need: "Our clinic or hospital needs software that fits clinical work", service: { label: "Healthcare Management Solutions", href: "/solutions/hospital-management-system/" } },
    { need: "We never know exactly what stock we have", service: { label: "Inventory Management Solutions", href: "/solutions/inventory-management-system/" } },
    { need: "Customers book by phone and email, and no-shows cost us", service: { label: "Booking & Scheduling Solutions", href: "/solutions/booking-system/" } },
    { need: "We need to sell online, to consumers or other businesses", service: { label: "E-commerce Solutions", href: "/web-development/ecommerce-development" } },
    { need: "We need one platform across departments, with audit and access control", service: { label: "Enterprise Software Solutions", href: "/software-development/enterprise-software-development" } },
    { need: "Approvals and hand-offs get lost in email", service: { label: "Workflow Automation Solutions", href: "/solutions/workflow-automation/" } },
    { need: "We want to sell our software to other companies", service: { label: "SaaS Business Solutions", href: "/software-development/saas-development" } },
    { need: "Nothing on the market fits how we work", service: { label: "Custom Business Application Solutions", href: "/services/custom-application-development/" } },
  ],
  midCta: {
    title: "Not sure which solution fits?",
    text: "Describe the process that is costing you time or money. We will tell you whether to build, buy or adapt what you have, and what it would take.",
    label: "Get an honest recommendation",
  },
  capabilities: [
    { title: "Process first", text: "We map how work actually flows today, with the people who do it, before designing a single screen." },
    { title: "Build vs buy, honestly", text: "If an existing product fits, we say so. When custom wins, the business case is written down with your numbers." },
    { title: "Integrated by default", text: "Accounting, CRM, payments, identity and legacy systems are connected, so data is entered once." },
    { title: "Phased rollout", text: "Modules go live in stages with data migration rehearsed and teams trained, so operations never stop." },
    { title: "Secure and compliant", text: "Role-based access, audit trails and encryption, with HIPAA, PCI or SOC 2 controls where your industry needs them." },
    { title: "You own it", text: "Code, data and documentation are yours, with support and improvements available for as long as you need them." },
  ],
  technologies: [
    { label: ".NET", href: "/technologies/dotnet/" },
    { label: "Node.js", href: "/technologies/nodejs/" },
    { label: "Python", href: "/technologies/python/" },
    { label: "React", href: "/technologies/react/" },
    { label: "Next.js", href: "/technologies/nextjs/" },
    { label: "PostgreSQL", href: "/technologies/postgresql/" },
    { label: "Salesforce", href: "/platforms/salesforce/" },
    { label: "Microsoft Dynamics 365", href: "/platforms/microsoft-dynamics/" },
    { label: "Odoo", href: "/platforms/odoo/" },
    { label: "Shopify", href: "/platforms/shopify/" },
    { label: "Stripe", href: "/platforms/stripe/" },
    { label: "AWS", href: "/technologies/aws/" },
  ],
  industries: [
    { label: "Healthcare", href: "/industries/healthcare/" },
    { label: "Retail", href: "/industries/retail/" },
    { label: "Manufacturing", href: "/industries/manufacturing/" },
    { label: "Logistics", href: "/industries/logistics/" },
    { label: "Professional Services", href: "/industries/professional-services/" },
    { label: "Hospitality", href: "/industries/hospitality/" },
  ],
  reading: [
    { label: "CRM development cost vs Salesforce", href: "/cost/crm-development-cost-vs-salesforce/" },
    { label: "Mid-market ERP implementation cost", href: "/cost/erp-implementation-cost-mid-market/" },
    { label: "Inventory system cost", href: "/cost/inventory-system-cost/" },
    { label: "Booking system cost", href: "/cost/booking-system-cost/" },
    { label: "Build vs buy decision framework", href: "/frameworks/build-vs-buy/" },
    { label: "Salesforce vs custom CRM", href: "/compare/salesforce-vs-custom-crm/" },
    { label: "Low-code vs custom development", href: "/compare/low-code-vs-custom-development/" },
    { label: "Browse all application solutions", href: "/solutions" },
  ],
  faqs: [
    {
      question: "Should we buy off-the-shelf software or build a custom solution?",
      answer:
        "Buy when a product covers most of your process and the subscription cost stays reasonable as you grow. Build when your workflow is a competitive advantage, when integrations are complex, or when licences and workarounds cost more over time than ownership. Our build vs buy framework walks through the numbers.",
    },
    {
      question: "Can a custom system integrate with the software we already use?",
      answer:
        "Yes. Integration with accounting, CRM, payment, e-commerce and identity systems is part of nearly every project, so data flows between systems instead of being re-entered.",
    },
    {
      question: "How long does it take to build a business solution?",
      answer:
        "A focused system such as a booking or inventory tool can launch in a few months. Larger platforms like ERP are delivered in phases, with the first module live early and others following.",
    },
    {
      question: "How do you move our data from the old system?",
      answer:
        "We map, clean and migrate data in rehearsed runs, reconcile record counts and totals, and keep the old system available until the new one is verified.",
    },
    {
      question: "Is custom business software secure and compliant?",
      answer:
        "Security is built in through role-based access, encryption, audit logs and regular dependency updates. For regulated industries we implement the controls required by HIPAA, PCI DSS or SOC 2.",
    },
    {
      question: "What does a custom business solution cost?",
      answer:
        "It depends on scope, integrations and the number of user roles. Our cost guides give typical ranges for CRM, ERP, inventory and booking systems, and a discovery phase produces a fixed, itemized quote.",
    },
  ],
  sibling: "software-development",
};

export const PILLARS: Record<PillarSlug, Pillar> = {
  "software-development": softwareDevelopment,
  "web-development": webDevelopment,
  "mobile-app-development": mobileAppDevelopment,
  "ai-data-cloud-development": aiDataCloudDevelopment,
  "software-engineering-teams-modernization": teamsModernization,
  "business-solutions": businessSolutions,
};

/** The pillar's name as it reads mid-sentence ("our … services"). */
export const pillarPhrase = (pillar: Pillar) => pillar.phrase ?? pillar.name.toLowerCase();

const norm = (href: string) => `/${href.replace(/^\/+|\/+$/g, "")}`;

/** The pillar a service page supports, if any. */
export function pillarForService(url: string): Pillar | null {
  const path = norm(url);
  for (const pillar of Object.values(PILLARS)) {
    if (
      pillar.services.some(
        (s) => norm(s.href) === path || s.more?.some((m) => norm(m.href) === path),
      )
    )
      return pillar;
  }
  return null;
}

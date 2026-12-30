// Mobile App Development pillar page (/mobile-app-development): content only.
// Layout, metadata and structured data come from LongFormPillar. Every href is
// an existing route (checked against content/*.ts); nothing here invents a URL.
import { REPLY_TIME_HOURS } from "@/lib/company";
import {
  Apple,
  Bike,
  Briefcase,
  Building2,
  CalendarClock,
  Cloud,
  Code2,
  Database,
  Flame,
  Gauge,
  GraduationCap,
  HeartPulse,
  Layers,
  LifeBuoy,
  Lock,
  Palette,
  Plug,
  ShoppingBag,
  Smartphone,
  TabletSmartphone,
  Users,
  Wallet,
  Wrench,
  Zap,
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
    id: "custom-mobile",
    icon: Smartphone,
    title: "Custom Mobile App Development",
    href: "/mobile-app-development/mobile-development",
    body: (
      <>
        A custom app is designed around a specific job your customers or staff need to do on their
        phones, rather than squeezed into a generic app builder. We take the product from concept
        to the App Store and Google Play: research, design, development, backend, testing and
        release, with one accountable team throughout. Our{" "}
        <A href="/cost/app-development-cost/">app development cost guide</A> explains what shapes
        the budget.
      </>
    ),
    useCases: [
      "Customer apps for ordering, accounts and loyalty",
      "Companion apps for an existing web platform",
      "New mobile-first products and startups",
    ],
    benefits: [
      "An app shaped around your users, not a template",
      "End-to-end delivery from one accountable team",
      "Full ownership of code, data and store listings",
    ],
    linkText: "Explore custom mobile app development",
  },
  {
    id: "ios",
    icon: Apple,
    title: "iOS App Development",
    href: "/mobile-app-development/ios-development",
    body: (
      <>
        iPhone and iPad users expect apps that feel at home on their device: smooth gestures,
        familiar navigation and support for features such as Face ID, Apple Pay, widgets and
        HealthKit. We build native iOS apps in{" "}
        <A href="/technologies/swift/">Swift</A> and SwiftUI that follow Apple&apos;s Human
        Interface Guidelines, which also helps them pass App Store review the first time.
      </>
    ),
    useCases: [
      "Premium consumer apps for iPhone-heavy markets",
      "Apps that rely on Apple Pay, HealthKit or Face ID",
      "iPad tools for field teams and retail staff",
    ],
    benefits: [
      "Native performance and polish on Apple devices",
      "Early access to new iOS capabilities",
      "Fewer surprises in App Store review",
    ],
    linkText: "Learn about iOS app development",
  },
  {
    id: "android",
    icon: TabletSmartphone,
    title: "Android App Development",
    href: "/mobile-app-development/android-development",
    body: (
      <>
        Android runs on thousands of device models, from flagship phones to rugged scanners used in
        warehouses. Our Android engineers build in{" "}
        <A href="/technologies/kotlin/">Kotlin</A> with Jetpack Compose and test across a matrix of
        screen sizes and OS versions, so the app behaves consistently whatever device your users
        carry.
      </>
    ),
    useCases: [
      "Consumer apps for Android-majority audiences",
      "Apps for rugged and enterprise-managed devices",
      "Integration with Bluetooth, NFC or barcode hardware",
    ],
    benefits: [
      "Reliable behaviour across device fragmentation",
      "Deep access to Android hardware and services",
      "Support for managed enterprise deployment",
    ],
    linkText: "See our Android app development service",
  },
  {
    id: "cross-platform",
    icon: Layers,
    title: "Cross-Platform App Development",
    href: "/mobile-app-development/cross-platform-development",
    body: (
      <>
        For many products, one shared codebase for iOS and Android is the most efficient route to
        market. Cross-platform frameworks now deliver near-native performance, and features ship to
        both platforms at the same time. We help you decide honestly, using our{" "}
        <A href="/compare/native-vs-hybrid-vs-cross-platform/">native vs hybrid vs cross-platform comparison</A>,
        and drop into native code wherever a feature demands it.
      </>
    ),
    useCases: [
      "Launching on iOS and Android at the same time",
      "Products with a limited budget or team",
      "Apps that share logic with a web product",
    ],
    benefits: [
      "One codebase, two app stores",
      "Lower build and maintenance cost",
      "Feature parity between platforms",
    ],
    linkText: "Explore cross-platform app development",
  },
  {
    id: "flutter",
    icon: Zap,
    title: "Flutter App Development",
    href: "/mobile-app-development/flutter-app-development",
    body: (
      <>
        Flutter, Google&apos;s open-source UI toolkit, draws every pixel itself, which makes it
        well suited to brand-led apps with custom animation and pixel-perfect design on both
        platforms. We use it for consumer apps, dashboards and apps that may later extend to web or
        desktop from the same Dart codebase.
      </>
    ),
    useCases: [
      "Design-led consumer apps with custom motion",
      "Apps that must look identical on iOS and Android",
      "Products planning web or desktop versions later",
    ],
    benefits: [
      "Consistent, highly customizable interface",
      "Fast development with hot reload",
      "One codebase that can reach more platforms",
    ],
    linkText: "Read about Flutter app development",
  },
  {
    id: "react-native",
    icon: Code2,
    title: "React Native App Development",
    href: "/mobile-app-development/react-native",
    body: (
      <>
        React Native renders genuine native components using JavaScript or TypeScript, so teams that
        already know React can build mobile apps quickly and share logic with their web product.
        It is a strong choice when your company runs a React or Next.js website; our{" "}
        <A href="/compare/flutter-vs-react-native/">Flutter vs React Native comparison</A> covers
        when each one fits.
      </>
    ),
    useCases: [
      "Companies with an existing React web team",
      "Apps sharing business logic with a web platform",
      "Rapid iteration with over-the-air updates",
    ],
    benefits: [
      "Native UI components on both platforms",
      "Shared skills and code with your web product",
      "Large ecosystem of tested libraries",
    ],
    linkText: "Explore React Native development",
  },
  {
    id: "enterprise-mobile",
    icon: Building2,
    title: "Enterprise Mobile App Development",
    href: "/software-development/enterprise-software-development",
    body: (
      <>
        Enterprise apps put company systems into the hands of employees in the field, on the shop
        floor and on the road. We build them with single sign-on, device management support,
        offline data that syncs when a signal returns, and secure connections to ERP, CRM and
        identity platforms. Our{" "}
        <A href="/resources/software-engineering/offline-first-mobile/">offline-first mobile guide</A>{" "}
        explains the sync approach we use.
      </>
    ),
    useCases: [
      "Field service, inspection and maintenance apps",
      "Sales and delivery apps for teams on the road",
      "Employee self-service and internal communication",
    ],
    benefits: [
      "Works reliably without constant connectivity",
      "Enterprise sign-on and access control",
      "Live data from the systems you already run",
    ],
    linkText: "See enterprise application development",
  },
  {
    id: "mobile-ux",
    icon: Palette,
    title: "Mobile UI/UX Design",
    href: "/services/ui-ux-design/",
    body: (
      <>
        On a small screen every tap counts. Our designers research how people will actually use
        the app, often one-handed and on the move, then prototype and test flows before any code is
        written. The result is a design system that respects each platform&apos;s conventions and
        meets{" "}
        <A href="/resources/ui-ux-design/accessibility-wcag-business-apps/">accessibility standards</A>.
      </>
    ),
    useCases: [
      "Designing a new app from research to prototype",
      "Redesigning an app with poor reviews or retention",
      "Creating a shared design system for app and web",
    ],
    benefits: [
      "Fewer drop-offs during onboarding and checkout",
      "Problems found in prototypes, not in code",
      "Accessible design that reaches more users",
    ],
    linkText: "Learn about our UI/UX design service",
  },
  {
    id: "mobile-api",
    icon: Plug,
    title: "Mobile App API Integration",
    href: "/web-development/api-development",
    body: (
      <>
        A mobile app is only as useful as the data behind it. We design mobile-friendly APIs that
        keep payloads small, cache sensibly and handle flaky networks, and we integrate apps with
        payment gateways, maps, push notification services and your own back-office systems. See{" "}
        <A href="/compare/graphql-vs-rest/">GraphQL vs REST</A> for how we choose an API style.
      </>
    ),
    useCases: [
      "Connecting an app to CRM, ERP or booking systems",
      "Payments, maps, chat and push notifications",
      "Building a backend for a new mobile product",
    ],
    benefits: [
      "Fast screens even on slow connections",
      "Secure, well-documented data access",
      "Integrations that survive failures gracefully",
    ],
    linkText: "Explore API development and integration",
  },
  {
    id: "maintenance",
    icon: Wrench,
    title: "Mobile App Maintenance & Support",
    href: "/software-development/software-maintenance-support",
    body: (
      <>
        Apple and Google release major OS versions every year and regularly tighten store policies,
        so an app left alone soon breaks or gets removed. Our support teams handle OS and SDK
        upgrades, crash monitoring, store compliance, security patches and a planned roadmap of
        improvements, for apps we built and apps we inherit.
      </>
    ),
    useCases: [
      "Keeping an app compatible with each new iOS and Android release",
      "Reducing crashes and poor store reviews",
      "Taking over an app from a previous developer",
    ],
    benefits: [
      "Stays listed and compliant in both stores",
      "Fewer crashes and better ratings",
      "Steady improvement after launch",
    ],
    linkText: "See app maintenance and support",
  },
];

const APP_TYPES: IconCard[] = [
  {
    icon: Briefcase,
    title: "Business mobile applications",
    body: (
      <>
        Apps that let customers manage accounts, orders and support, or give staff access to the{" "}
        <A href="/business-solutions">business systems</A> they rely on.
      </>
    ),
  },
  {
    icon: ShoppingBag,
    title: "E-commerce mobile applications",
    body: (
      <>
        Shopping apps with saved carts, wallet payments and personalized offers, built on the same
        catalogue as your store through our{" "}
        <A href="/web-development/ecommerce-development">e-commerce development</A> team.
      </>
    ),
  },
  {
    icon: HeartPulse,
    title: "Healthcare applications",
    body: (
      <>
        Patient apps, remote monitoring and{" "}
        <A href="/solutions/telehealth-platform/">telehealth platforms</A> with privacy built in.
        Budgeting? See our <A href="/cost/healthcare-app-cost/">healthcare app cost guide</A>.
      </>
    ),
  },
  {
    icon: Wallet,
    title: "FinTech applications",
    body: (
      <>
        <A href="/solutions/digital-wallet/">Digital wallets</A>,{" "}
        <A href="/solutions/payment-solutions/">payment apps</A> and lending tools with strong
        authentication and audit trails, following{" "}
        <A href="/resources/security-compliance/pci-dss-applications-payments/">PCI DSS guidance</A>.
      </>
    ),
  },
  {
    icon: GraduationCap,
    title: "Education and e-learning applications",
    body: (
      <>
        Course delivery, progress tracking and offline lessons. Our{" "}
        <A href="/solutions/lms-development/">LMS development</A> work extends naturally to mobile
        learners.
      </>
    ),
  },
  {
    icon: CalendarClock,
    title: "Booking and scheduling applications",
    body: (
      <>
        Mobile <A href="/solutions/appointment-scheduling/">appointment scheduling</A> with live
        availability, reminders and in-app payment, backed by a full{" "}
        <A href="/solutions/booking-system/">booking system</A>.
      </>
    ),
  },
  {
    icon: Users,
    title: "Enterprise workforce applications",
    body: (
      <>
        Apps for technicians, drivers and inspectors, such as{" "}
        <A href="/solutions/field-service-management/">field service management</A> and{" "}
        <A href="/solutions/fleet-management-software/">fleet management</A>, that work offline.
      </>
    ),
  },
  {
    icon: Bike,
    title: "On-demand service applications",
    body: (
      <>
        Multi-sided apps for customers, providers and admins, including{" "}
        <A href="/solutions/on-demand-delivery/">on-demand delivery</A> and{" "}
        <A href="/solutions/ride-sharing-app/">ride-sharing</A>, with live tracking and dispatch.
      </>
    ),
  },
];

const INDUSTRIES: IndustryCard[] = [
  {
    icon: HeartPulse,
    name: "Healthcare",
    text: "Patient engagement, virtual visits and remote monitoring apps that protect health data and stay usable for patients of every age.",
    links: [{ label: "Healthcare app development", href: "/industries/healthcare/" }],
  },
  {
    icon: Wallet,
    name: "Finance and FinTech",
    text: "Banking, payments and investment apps where biometric sign-in, fraud controls and real-time data are expected by default.",
    links: [
      { label: "FinTech app development", href: "/industries/fintech/" },
      { label: "Banking apps", href: "/industries/banking/" },
    ],
  },
  {
    icon: ShoppingBag,
    name: "E-commerce and Retail",
    text: "Shopping, loyalty and in-store companion apps that turn occasional buyers into repeat customers.",
    links: [
      { label: "E-commerce apps", href: "/industries/ecommerce/" },
      { label: "Retail mobile solutions", href: "/industries/retail/" },
    ],
  },
  {
    icon: GraduationCap,
    name: "Education",
    text: "Learning, assessment and campus apps for students and teachers, with offline access for learning on the go.",
    links: [
      { label: "Education apps", href: "/industries/education/" },
      { label: "E-learning platforms", href: "/industries/elearning/" },
    ],
  },
  {
    icon: Bike,
    name: "Food and Delivery",
    text: "Ordering, courier and restaurant apps with live order tracking, routing and payment.",
    links: [{ label: "Food delivery app development", href: "/industries/food-delivery/" }],
  },
  {
    icon: Gauge,
    name: "Fitness and Wellness",
    text: "Workout, coaching and membership apps that connect to wearables and keep users motivated.",
    links: [{ label: "Fitness app development", href: "/industries/fitness/" }],
  },
  {
    icon: Briefcase,
    name: "Logistics",
    text: "Driver, proof-of-delivery and warehouse scanning apps that keep operations moving in real time.",
    links: [{ label: "Logistics mobile apps", href: "/industries/logistics/" }],
  },
  {
    icon: Building2,
    name: "Real Estate",
    text: "Property search, viewing booking and tenant service apps with maps, media and notifications.",
    links: [{ label: "Real estate app development", href: "/industries/real-estate/" }],
  },
];

const TECH: IconCard[] = [
  {
    icon: Zap,
    title: "Flutter and React Native",
    body: (
      <>
        Our cross-platform toolkits: <A href="/mobile-app-development/flutter-app-development">Flutter</A> for design-led
        apps with a custom look, and <A href="/mobile-app-development/react-native">React Native</A> for
        teams that want to share skills and code with a React web product.
      </>
    ),
  },
  {
    icon: Apple,
    title: "Swift and the iOS SDK",
    body: (
      <>
        Native iPhone and iPad development in <A href="/technologies/swift/">Swift</A> and SwiftUI,
        using iOS SDK frameworks such as Core Data, HealthKit, StoreKit and Core Location.
      </>
    ),
  },
  {
    icon: TabletSmartphone,
    title: "Kotlin and the Android SDK",
    body: (
      <>
        Native Android development in <A href="/technologies/kotlin/">Kotlin</A> with Jetpack
        Compose, Room and WorkManager, plus Android SDK access to camera, Bluetooth and NFC.
      </>
    ),
  },
  {
    icon: Flame,
    title: "Firebase and Supabase",
    body: (
      <>
        <A href="/technologies/firebase/">Firebase</A> for authentication, push notifications,
        analytics and crash reporting, and <A href="/technologies/supabase/">Supabase</A> when a
        Postgres-based backend suits the product better.
      </>
    ),
  },
  {
    icon: Plug,
    title: "REST APIs and GraphQL",
    body: (
      <>
        <A href="/technologies/rest-api/">REST APIs</A> for simple, cacheable data and{" "}
        <A href="/technologies/graphql/">GraphQL</A> when screens need exactly the fields they use
        and nothing more, which saves bandwidth on mobile networks.
      </>
    ),
  },
  {
    icon: Cloud,
    title: "Cloud backend infrastructure",
    body: (
      <>
        Scalable backends in <A href="/technologies/nodejs/">Node.js</A> hosted on{" "}
        <A href="/technologies/aws/">AWS</A> or <A href="/technologies/google-cloud/">Google Cloud</A>,
        with managed databases, file storage and queues for notifications and background work.
      </>
    ),
  },
];

const PROCESS = [
  {
    title: "Discovery & Requirements",
    text: "We define who the app is for, the problems it solves and the outcomes that matter, then review competitors, existing systems and any constraints on devices or data.",
  },
  {
    title: "Product Strategy",
    text: "Features are prioritized into a focused first release, success metrics are agreed and we decide whether to launch on iOS, Android or both.",
  },
  {
    title: "UI/UX Design",
    text: "User flows, wireframes and interactive prototypes are tested with real users on real phones, then finalized as a platform-aware design system.",
  },
  {
    title: "Architecture & Technology Selection",
    text: "We choose native or cross-platform, plan offline behaviour, data storage, security and the backend services the app will need.",
  },
  {
    title: "Mobile App Development",
    text: "The app is built in short sprints with a working build on your phone every couple of weeks, so you can feel the product as it takes shape.",
  },
  {
    title: "API & Backend Integration",
    text: "APIs, authentication, payments, push notifications and connections to your existing systems are built and secured alongside the app.",
  },
  {
    title: "Quality Assurance & Device Testing",
    text: "Automated tests plus manual testing across a range of real devices, OS versions, screen sizes and network conditions, following our device testing approach.",
  },
  {
    title: "App Store Deployment",
    text: "We prepare store listings, screenshots, privacy disclosures and builds, manage App Store and Google Play review, and plan a staged rollout.",
  },
  {
    title: "Maintenance & Updates",
    text: "After launch we monitor crashes and usage, keep up with OS releases and ship improvements based on reviews and analytics.",
  },
];

const REASONS = [
  {
    icon: Briefcase,
    title: "Business-focused mobile solutions",
    text: "We start from what the app must achieve for your business, such as bookings, retention or hours saved, and build only what moves those numbers.",
  },
  {
    icon: Palette,
    title: "User-centered design",
    text: "Real users test prototypes before development, so the app makes sense on first use and people keep coming back to it.",
  },
  {
    icon: Layers,
    title: "Cross-platform expertise",
    text: "We work natively and cross-platform, so our recommendation is based on your product, not on the only tool we know.",
  },
  {
    icon: Database,
    title: "Scalable architecture",
    text: "Backends, data models and release pipelines are designed for the user numbers you hope to reach, not just launch day.",
  },
  {
    icon: Lock,
    title: "Secure application development",
    text: "Encrypted storage, secure authentication, certificate pinning where appropriate and least-privilege APIs protect your users and your business.",
  },
  {
    icon: Gauge,
    title: "Performance optimization",
    text: "We profile startup time, memory, battery use and app size, because slow or heavy apps are uninstalled quickly.",
  },
  {
    icon: LifeBuoy,
    title: "Ongoing technical support",
    text: "We stay with your app through OS updates, store policy changes and new features, or hand over cleanly to your own team.",
  },
];

const RELATED_SERVICES = [
  { label: "Custom software development", href: "/software-development/custom-software-development" },
  { label: "Progressive web apps", href: "/services/progressive-web-app-development/" },
  { label: "Wearable app development", href: "/services/wearable-app-development/" },
  { label: "IoT development", href: "/mobile-app-development/iot-development" },
  { label: "AR/VR development", href: "/mobile-app-development/ar-vr-development" },
  { label: "QA and software testing", href: "/services/qa-software-testing/" },
];

const RELATED_SOLUTIONS = [
  { label: "Telehealth platforms", href: "/solutions/telehealth-platform/" },
  { label: "Digital wallets", href: "/solutions/digital-wallet/" },
  { label: "On-demand delivery apps", href: "/solutions/on-demand-delivery/" },
  { label: "Ride-sharing apps", href: "/solutions/ride-sharing-app/" },
  { label: "Booking systems", href: "/solutions/booking-system/" },
  { label: "All business solutions", href: "/business-solutions" },
];

const RELATED_PILLARS = [
  { title: "Software Development", href: "/software-development", text: "Custom, enterprise, SaaS, MVP and desktop software." },
  { title: "Web Development", href: "/web-development", text: "Websites, web apps, e-commerce, APIs and PWAs." },
  { title: "AI, Data & Cloud", href: "/ai-data-cloud-development", text: "AI features, data platforms and cloud backends." },
  { title: "Business Solutions", href: "/business-solutions", text: "CRM, ERP, booking, healthcare and workflow systems." },
  { title: "Teams & Modernization", href: "/software-engineering-teams-modernization", text: "Dedicated teams, augmentation and modernization." },
];

const CASE_STUDIES = [
  { title: "Telehealth platform development case study", href: "/case-studies/healthcare-telehealth-platform/" },
  { title: "Fleet management platform case study", href: "/case-studies/logistics-fleet-management-platform/" },
  { title: "E-commerce operations platform case study", href: "/case-studies/ecommerce-ops-platform/" },
];

const FAQS = [
  {
    question: "How much does mobile app development cost?",
    answer:
      "Cost depends on the number of screens and features, whether you build natively for each platform or cross-platform, the backend and integrations required, and how much custom design is involved. A focused single-purpose app costs far less than a multi-sided marketplace with payments and real-time tracking. Our [app development cost guide](/cost/app-development-cost/) covers typical ranges, and a short discovery phase produces an itemized estimate for your app.",
  },
  {
    question: "How long does mobile app development take?",
    answer:
      "A focused first release often takes a few months from discovery to the app stores, while complex apps with several user types and integrations are delivered in phases over a longer period. App store review adds a short wait before launch. Discovery gives you a milestone plan before development begins.",
  },
  {
    question: "What is the difference between native and cross-platform apps?",
    answer:
      "Native apps are written separately for each platform, in Swift for iOS and Kotlin for Android, and offer the deepest access to device features and the best possible performance. Cross-platform apps use one shared codebase, with Flutter or React Native, to run on both platforms, which lowers cost and keeps features in step. Our [native vs hybrid vs cross-platform comparison](/compare/native-vs-hybrid-vs-cross-platform/) explains the trade-offs.",
  },
  {
    question: "Should I build an iOS or Android app first?",
    answer:
      "It depends on your audience. Look at which devices your existing customers or website visitors use, where you plan to launch and how your users prefer to pay. If you are unsure, a cross-platform build lets you launch on both stores at once for less than two separate native apps.",
  },
  {
    question: "What is Flutter app development?",
    answer:
      "Flutter is Google's open-source toolkit for building iOS, Android, web and desktop apps from a single Dart codebase. Because Flutter draws its own interface, apps can look very consistent across platforms and support rich custom design and animation. See our [Flutter development](/mobile-app-development/flutter-app-development) page for when it is the right choice.",
  },
  {
    question: "What is React Native?",
    answer:
      "React Native is an open-source framework, created by Meta, for building iOS and Android apps with JavaScript or TypeScript and React. It renders real native components, so apps feel native, and it lets companies share skills and some code with their React websites. Learn more on our [React Native development](/mobile-app-development/react-native) page.",
  },
  {
    question: "Can one application work on both iOS and Android?",
    answer:
      "Yes. With cross-platform development, a single codebase produces apps for both the App Store and Google Play, typically sharing most of the code while still allowing platform-specific features where needed. See our [cross-platform app development](/mobile-app-development/cross-platform-development) service.",
  },
  {
    question: "How do you secure mobile applications?",
    answer:
      "We encrypt sensitive data on the device and in transit, use secure authentication with biometrics and short-lived tokens, avoid storing secrets in the app, validate everything on the server and apply least-privilege access to APIs. Builds are checked against common mobile security risks before release, and dependencies are kept patched afterwards.",
  },
  {
    question: "Do you provide app maintenance after launch?",
    answer:
      "Yes. Our [maintenance and support](/software-development/software-maintenance-support) service covers OS and SDK upgrades, crash monitoring and fixes, store policy compliance, security updates and planned feature improvements.",
  },
  {
    question: "Can an existing mobile application be upgraded?",
    answer:
      "Usually, yes. We review the code, architecture, analytics and store reviews, then recommend the most cost-effective path: fixing and modernizing the current app, redesigning the interface, or rebuilding in stages, for example moving to a cross-platform framework, without losing your existing users or store listing.",
  },
];

const DATA: LongFormPillarData = {
  path: "/mobile-app-development",
  crumb: "Mobile App Development",
  title: "Mobile App Development Services | iOS & Android | ClickMasters",
  description:
    "Custom iOS, Android, Flutter and React Native apps designed, built and supported by one team. Compare our mobile services and get a free quote.",
  h1: "Custom Mobile App Development Services for Modern Businesses",
  hero: {
    kicker: "Mobile app development services",
    intro:
      "Our mobile app development services cover iOS, Android and cross-platform apps that people enjoy using. We combine user-centered design with secure, scalable engineering, so your app launches smoothly, performs well on every device and keeps improving long after it reaches the app stores.",
    points: [
      "iOS, Android and cross-platform",
      "Designed with real users",
      "Secure by design",
      "Launch and long-term support",
    ],
    image: {
      src: "/images/mobile.webp",
      width: 1200,
      height: 896,
      alt: "Three smartphones displaying a mobile app's project overview, dashboard and analytics insights screens with floating notification cards",
      caption: "Mobile app screens showing dashboards, analytics and notifications.",
    },
    form: { formId: "mobile_app_development_pillar_hero", title: "Tell us about your app" },
    exploreLabel: "Explore Our Services",
  },
  schema: {
    serviceName: "Mobile App Development Services",
    serviceType: "Mobile application development",
    catalogName: "Mobile app development services",
  },
  intro: {
    kicker: "Why it matters",
    title: "Why mobile apps matter for modern businesses",
    lead: "Phones are where customers browse, buy, book and ask for help, and where many employees now do their work. A well-built app keeps your business one tap away; a poor one is deleted within minutes.",
    cards: [
      {
        title: "What a mobile app can do for your business",
        body: [
          "Bring customers back with notifications and saved preferences",
          "Make ordering, booking and payment faster than on the web",
          "Give field staff live data and offline access",
          "Use the camera, location, biometrics and sensors",
          "Collect product insight from real usage",
        ],
      },
      {
        title: "Native versus cross-platform development",
        body: (
          <>
            Native apps are built separately for{" "}
            <A href="/mobile-app-development/ios-development">iOS</A> and{" "}
            <A href="/mobile-app-development/android-development">Android</A> and give the deepest device
            access. Cross-platform apps share one codebase across both stores at a lower cost. Neither
            is always right: we recommend based on your features, audience, budget and the team that
            will maintain the app.
          </>
        ),
      },
      {
        title: "Mobile-first experiences that scale",
        body: (
          <>
            Mobile users are impatient and often on weak connections. We design for one-handed use,
            fast startup and graceful offline behaviour, and build backends that scale as installs
            grow. The same engineering standards apply across our{" "}
            <A href="/software-development">software development</A> and{" "}
            <A href="/web-development">web development</A> practices.
          </>
        ),
      },
      {
        title: "Security, data protection and our approach",
        body: "Apps hold personal data on devices that are easily lost, so we encrypt local storage, use biometric sign-in and keep secrets off the device. Our engineers plan, design, build and test in short cycles, with working builds on your phone throughout, so you are never waiting until launch to see the product.",
      },
    ],
  },
  services: {
    kicker: "Core services",
    title: "Our mobile app development services",
    lead: "Ten services cover every stage of a mobile product, from first design to years of updates. Each links to a page with more detail.",
    navLabel: "Mobile app development services on this page",
    items: SERVICES,
  },
  featureSections: [
    {
      id: "app-types",
      kicker: "What we build",
      title: "Types of mobile applications we build",
      lead: "From customer-facing apps to tools for frontline teams, these are the mobile applications businesses most often ask us to create.",
      items: APP_TYPES,
    },
  ],
  industries: {
    kicker: "Industries",
    title: "Mobile apps for your industry",
    lead: (
      <>
        Each sector brings its own users, regulations and integrations. We build apps with that
        context from day one. See all <A href="/industries">industries we work with</A>.
      </>
    ),
    items: INDUSTRIES,
  },
  technology: {
    kicker: "Technology",
    title: "Mobile technologies we use",
    lead: (
      <>
        We pick proven mobile technologies that suit your app, your budget and the team that will
        maintain it. Browse our full <A href="/technologies">technology stack</A>.
      </>
    ),
    items: TECH,
  },
  process: {
    kicker: "How we work",
    title: "Our mobile app development process",
    lead: (
      <>
        Nine stages take your app from idea to the app stores and beyond. Testing follows our{" "}
        <A href="/resources/qa-testing/mobile-app-testing-devices/">mobile device testing approach</A>,
        and you can read more about our wider <A href="/process">delivery process</A>.
      </>
    ),
    steps: PROCESS,
  },
  reasons: {
    kicker: "Why ClickMasters",
    title: "Why choose ClickMasters for mobile app development",
    lead: "An app is a long-term product, not a one-off project. Here is what you can expect from working with us.",
    items: REASONS,
  },
  related: {
    title: "Related services, solutions and practices",
    services: RELATED_SERVICES,
    solutions: RELATED_SOLUTIONS,
    pillars: RELATED_PILLARS,
    caseStudies: CASE_STUDIES,
    caseStudiesAnchor: "app and platform case studies",
    guides: [
      { label: "Flutter vs React Native", href: "/compare/flutter-vs-react-native/" },
      { label: "Native vs hybrid vs cross-platform", href: "/compare/native-vs-hybrid-vs-cross-platform/" },
      { label: "Offline-first mobile apps", href: "/resources/software-engineering/offline-first-mobile/" },
      { label: "Mobile app testing across devices", href: "/resources/qa-testing/mobile-app-testing-devices/" },
      { label: "App development cost guide", href: "/cost/app-development-cost/" },
      { label: "All insights and resources", href: "/resources" },
    ],
  },
  faq: { title: "Mobile app development questions, answered", items: FAQS },
  finalCta: {
    title: "Turn Your App Idea Into a Powerful Mobile Experience.",
    text: `Tell us about your idea, your users or the app you want to improve. A senior mobile engineer will reply within ${REPLY_TIME_HOURS} hours with honest advice on platforms, scope and the fastest sensible route to launch.`,
  },
};

export const mobileAppDevelopmentMetadata = longFormPillarMetadata(DATA);

export function MobileAppDevelopmentPillar() {
  return <LongFormPillar d={DATA} />;
}

// Mobile app development service page
// (/mobile-app-development/mobile-development). Main service detail page of the
// Mobile App Development pillar; moved from /services/mobile-app-development
// (301 in next.config.ts). See docs/SEO-MOBILE-APP-DEVELOPMENT-2026-12.md.
//
// Keyword ownership:
// - this page: "mobile app development company" (+ mobile application
//              development company, iOS and Android app development, business
//              mobile app development). Angle: what a buyer must decide before
//              hiring, and what happens from first call to life in the stores.
// - /mobile-app-development (pillar): "mobile app development services", the
//   overview that compares every mobile service.
// - iOS, Android, cross-platform, Flutter and React Native pages: their own
//   platform or framework terms. Keep detail about one of them there.
//
// Claims policy: company figures from lib/company.ts; commitments from
// content/about.ts only; no prices, durations, approval rates, certifications
// or result figures. Case-study facts from content/case-studies.ts.
// Store rules were checked on the official pages linked below on 2026-12-30.
// They change often: recheck STORE_RULES at least twice a year.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Apple,
  ArrowDown,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Code2,
  Layers,
  Palette,
  Plug,
  Smartphone,
  TabletSmartphone,
  Wrench,
  Zap,
} from "lucide-react";
import { canonicalUrl } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { CLIENTS_LABEL, FOUNDED_YEAR, PROJECTS_LABEL, REPLY_TIME_HOURS } from "@/lib/company";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ContactForm } from "@/app/contact/contact-form";
import { OnThisPage, type TocItem } from "./OnThisPage";
import { Header as SectionHeader, InlineCta, Section, Table, h2Class, rowHead, td, wrap } from "./ServicePageParts";
import { A, Bullets, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const MOBILE_DEVELOPMENT_PATH = "/mobile-app-development/mobile-development";
const PILLAR_PATH = "/mobile-app-development";
const IOS_PATH = "/mobile-app-development/ios-development";
const ANDROID_PATH = "/mobile-app-development/android-development";
const CROSS_PATH = "/mobile-app-development/cross-platform-development";
const FLUTTER_PATH = "/mobile-app-development/flutter-app-development";
const REACT_NATIVE_PATH = "/mobile-app-development/react-native";
const ENTERPRISE_PATH = "/software-development/enterprise-software-development";
const DESIGN_PATH = "/services/ui-ux-design/";
const API_PATH = "/web-development/api-development";
const BACKEND_PATH = "/web-development/backend-development";
const MAINTENANCE_PATH = "/software-development/software-maintenance-support";

const TITLE = "Mobile App Development Company: iOS & Android | ClickMasters";
const DESCRIPTION =
  "ClickMasters is a mobile app development company for iOS and Android. Native or cross-platform apps, with backend, testing, store launch and support.";
const H1 = "Mobile App Development Company for Businesses and Startups";
const CTA_LABEL = "Discuss Your App";
const LAST_UPDATED = "2026-12-30";

const TOC: TocItem[] = [
  { id: "services", label: "Services" },
  { id: "custom", label: "Do you need an app?" },
  { id: "approach", label: "Native or cross-platform" },
  { id: "app-types", label: "Apps we build" },
  { id: "work", label: "Our mobile projects" },
  { id: "why-us", label: "Why ClickMasters" },
  { id: "features", label: "Features" },
  { id: "design", label: "Design" },
  { id: "backend", label: "Backend and APIs" },
  { id: "security", label: "Security" },
  { id: "process", label: "Process" },
  { id: "testing", label: "Testing" },
  { id: "stores", label: "Store launch" },
  { id: "maintenance", label: "Maintenance" },
  { id: "technology", label: "Technologies" },
  { id: "estimate", label: "Start a project" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Mobile App Development", path: PILLAR_PATH },
  { name: "iOS & Android App Company", path: MOBILE_DEVELOPMENT_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader toc={TOC} {...props} />;
}

/** External reference: official documentation only. */
function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 transition-colors hover:text-white hover:decoration-cyan-200"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Table whose first column is a row header. */
function Rows({ caption, head, rows, minWidth = "min-w-[680px]" }: { caption: string; head: string[]; rows: ReactNode[][]; minWidth?: string }) {
  return (
    <>
      <Table caption={caption} minWidth={minWidth} head={head}>
        {rows.map((r, i) => (
          <tr key={i}>
            <th scope="row" className={rowHead}>{r[0]}</th>
            {r.slice(1).map((c, j) => (
              <td key={j} className={td}>{c}</td>
            ))}
          </tr>
        ))}
      </Table>
      <p className="mt-3 text-xs text-white/60 md:hidden">Scroll the table sideways to see all columns.</p>
    </>
  );
}

/** Name and explanation pairs: stacked on phones, two columns from md up. */
function Pairs({ label, rows }: { label: string; rows: ReactNode[][] }) {
  return (
    <dl aria-label={label} className="mt-10 divide-y divide-white/[0.07] rounded-2xl border border-white/10 bg-white/[0.02]">
      {rows.map(([name, text], i) => (
        <div key={i} className="grid gap-1 px-5 py-4 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-6">
          <dt className="text-sm font-medium text-white/90">{name}</dt>
          <dd className="text-sm leading-relaxed text-white/65">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

const note = "mt-8 max-w-3xl text-base leading-relaxed text-white/65";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const SERVICES: { icon: typeof Apple; title: string; href: string; text: string }[] = [
  { icon: Smartphone, title: "Custom mobile app development", href: "#custom", text: "One team for the whole product: planning, design, app, backend, release and updates. For businesses whose process does not fit a ready-made app." },
  { icon: Apple, title: "iOS app development", href: IOS_PATH, text: "Native iPhone and iPad apps. Worth it when most of your users are on Apple devices, or the app depends on Apple-only features." },
  { icon: TabletSmartphone, title: "Android app development", href: ANDROID_PATH, text: "Native apps for phones, tablets and rugged devices. Common for warehouse, delivery and other company-owned hardware." },
  { icon: Layers, title: "Cross-platform app development", href: CROSS_PATH, text: "One main codebase for both stores. Suits products that need iOS and Android together and mostly show lists, forms and content." },
  { icon: Zap, title: "Flutter app development", href: FLUTTER_PATH, text: "For apps with a strong visual identity that should look the same on every device." },
  { icon: Code2, title: "React Native development", href: REACT_NATIVE_PATH, text: "For companies that already use React on the web and want to reuse those skills on mobile." },
  { icon: Building2, title: "Enterprise mobile apps", href: ENTERPRISE_PATH, text: "Staff apps with company sign-in, connected to ERP, CRM or HR systems. Part of our enterprise software service, because the app is usually one piece of a larger system." },
  { icon: Palette, title: "Mobile UI/UX design", href: DESIGN_PATH, text: "Research, prototypes and interface design. Useful alone when an existing app works but people find it hard to use." },
  { icon: Plug, title: "Mobile app API integration", href: API_PATH, text: "Connects an app to payments, maps, booking tools or your own systems, including systems with no modern API." },
  { icon: Wrench, title: "App maintenance and support", href: MAINTENANCE_PATH, text: "Keeps an app working through system updates and store rule changes, including apps built by someone else." },
];

const NEED_APP: ReactNode[][] = [
  ["A mobile-friendly website", "People visit now and then, often from a search or a link", "No home on the phone, and limited use of device features"],
  [<A key="pwa" href="/services/progressive-web-app-development/">A progressive web app</A>, "You want an icon and some offline use, without a store", "Support for features such as notifications differs between browsers and phones"],
  ["A ready-made or template app", "Your process is standard, such as a simple shop or class booking", "You accept its limits, its fees and its roadmap"],
  ["A custom mobile app", "People use it often, work without a signal, or need Bluetooth, background location or heavy camera use", "You own a product that needs a budget after launch"],
];

const APPROACH: ReactNode[][] = [
  ["Shared code", "Two apps, one per platform. The backend is shared", "Much of the app is shared. Some platform-specific code is normal"],
  ["Device features", "Direct access, including new features as soon as they are released", "Common features work through plugins. Unusual ones need native code"],
  ["Look and feel", "Uses each platform’s own controls", "React Native uses native controls. Flutter draws its own, so both platforms can look alike"],
  ["Performance", "The safest choice for heavy graphics, live video processing or AR", "Suits most business apps. Test the most demanding screen early"],
  ["Development effort", "Most features are built and tested twice", "Most features are built once, but still tested on both platforms"],
  ["Maintenance", "Two codebases to update", "One codebase, plus the framework and its plugins to keep current"],
  ["Third-party risk", "Mostly Apple’s and Google’s own tools", "Depends on plugins staying maintained, so check them before choosing"],
  ["Team", "Swift and Kotlin specialists", "Dart developers for Flutter. React developers for React Native"],
];

const PICK: { title: string; items: ReactNode[] }[] = [
  { title: "Native is often the better choice when", items: ["Your users are almost all on one platform", <>The app depends on hardware: <A key="i" href="/mobile-app-development/iot-development">connected devices and sensors</A>, <A key="a" href="/mobile-app-development/ar-vr-development">AR</A> or complex camera work</>, "You want widgets, watch apps or new system features early"] },
  { title: "Cross-platform is often the better choice when", items: ["You need both stores in the same release", "Screens are mostly forms, lists, media and payments", "One small team will maintain the app for years"] },
];

const APP_TYPES: { name: ReactNode; text: string }[] = [
  { name: "Business apps", text: "Approvals, reports and account tasks for people who are away from a desk." },
  { name: "Customer apps", text: "Accounts, orders, loyalty points and support, tied to the same login as your website." },
  { name: <A href="/solutions/field-service-management/">Workforce apps</A>, text: "Job lists, checklists, photos and signatures that save without a signal and upload later." },
  { name: <A href="/web-development/ecommerce-development">Ecommerce apps</A>, text: "Catalog, saved cart, wallet payment and order tracking, using the stock and prices from your store." },
  { name: <A href="/solutions/booking-system/">Booking apps</A>, text: "Live availability, reminders, rescheduling and deposits, without double bookings." },
  { name: <A href="/solutions/on-demand-delivery/">On-demand service apps</A>, text: "Usually three products in one: customer app, driver or provider app, and a dispatch screen." },
  { name: <A href="/industries/healthcare/">Healthcare apps</A>, text: "Appointments, secure messages, forms and video visits, with strict limits on who sees each record." },
  { name: <A href="/industries/fintech/">Financial apps</A>, text: "Balances, transfers, identity checks and alerts, with extra confirmation for risky actions." },
  { name: <A href="/industries/education/">Education apps</A>, text: "Lessons, downloads for offline study, quizzes and progress shared with teachers." },
  { name: <A href="/industries/logistics/">Logistics apps</A>, text: "Routes, barcode scans and proof of delivery, on devices used all day in poor coverage." },
  { name: <A href="/industries/real-estate/">Real estate apps</A>, text: "Map search, saved listings, viewing requests and tenant repairs." },
  { name: <A href="/industries/fitness/">Fitness and wellness apps</A>, text: "Plans, class booking, progress and wearable data, shared only with the user’s permission." },
];

const FEATURES: ReactNode[][] = [
  ["Registration and sign-in", "Can people look around before they register?", "If you let people create an account, both stores require a way to delete it"],
  ["User profiles", "Which details does the app really use?", "Most data you collect must be declared in the store forms"],
  ["Push notifications", "Which messages would a user thank you for?", "Users can refuse them, so nothing important may depend on a notification"],
  ["Search and filtering", "Must it work offline?", "Large catalogs need search on the server"],
  ["Payments", "Is it a physical or a digital product?", "Store billing rules differ. See store launch below"],
  ["Location and maps", "Only while the app is open, or in the background?", "Background location needs a strong reason and uses battery"],
  ["Camera and media", "What happens to a photo after upload?", "Compress before upload, and handle interrupted transfers"],
  ["Messaging and live updates", "Is a delay of a few seconds acceptable?", "Live connections add server work. Regular refresh is often enough"],
  ["Offline use and sync", "Two people edit the same record offline. Who wins?", <>The simple rule is that the last change wins. For stock or money, you need a better one. See our <A key="o" href="/resources/software-engineering/offline-first-mobile/">offline-first guide</A></>],
  ["Analytics", "Which decision will each number support?", "Tracking across other companies’ apps needs permission on iPhone"],
  ["Third-party integrations", "What should the app do when that service is down?", "Each one adds a contract, an API to follow and some testing"],
  ["Admin dashboard", "Who edits content and helps users?", "Often forgotten in the scope, and always needed"],
];

const DESIGN: { title: string; text: string }[] = [
  { title: "Research", text: "Where the scope includes research, we ask likely users when and where they would open the app. A nurse in gloves and a shopper on a sofa need different screens." },
  { title: "User journeys", text: "The few tasks that matter are mapped step by step, including what happens when a payment fails or the signal drops." },
  { title: "Wireframes and prototype", text: "Plain screens first, then a clickable version you can hold. Changing it is far easier than changing code." },
  { title: "Platform conventions", text: "Back gestures, menus and date pickers follow iPhone or Android habits, so nobody has to learn your app’s own rules." },
  { title: "Touch and layout", text: "Large targets, main actions within reach of a thumb, and layouts that adapt to small phones, tablets and larger text." },
  { title: "Accessibility", text: "Labels for VoiceOver and TalkBack, enough contrast, adjustable text size and no action that depends on color alone." },
  { title: "Usability testing", text: "A few people try real tasks on a prototype or test build. What stops them is fixed before launch, when changes are still easy." },
  { title: "Design system", text: "Shared buttons, forms and states, so the tenth feature looks and behaves like the first." },
];

const BACKEND: ReactNode[][] = [
  ["Accounts and permissions", "Who is signed in, and what they may see or change"],
  ["Data and files", "The main copy of records, photos and documents"],
  ["Business rules", "Prices, limits and stock. Checked here, because an app can be modified"],
  ["Payments", "Confirms each payment with the provider. It does not rely on what the phone reports"],
  ["Notifications", "Decides who gets a message, then sends it through Apple’s and Google’s services"],
  ["Sync", "Accepts changes made offline, ignores repeats and settles conflicts"],
  ["Admin tools", "Lets your team manage users, content and orders"],
];

const SECURITY: ReactNode[][] = [
  ["Storage", "Keep as little as possible on the phone. Tokens and keys go in the iOS Keychain or are protected by the Android Keystore, never in plain files or logs"],
  ["Cryptography", "Use the platform’s tested functions, not homemade ones. No secret keys inside the app, because an app can be unpacked"],
  ["Authentication", <>Short-lived tokens, a server that checks permission on every request, and sign-in through <Ext href="https://datatracker.ietf.org/doc/html/rfc8252">the system browser</Ext>{" "}when another service handles the login</>],
  ["Network", "Encrypted connections for all traffic. For high-risk apps, the app can also accept only your own server’s certificate"],
  ["Platform", "Ask for each permission when it is needed, and check links and data coming from other apps"],
  ["Code", "Update libraries, check them for known problems, and be able to require an app update"],
  ["Resilience", "Extra protection against tampering, for apps such as banking or paid content. Most apps do not need all of it"],
  ["Privacy", "Collect less, explain why, and be able to export and delete a person’s data"],
];

const PROCESS: { title: string; text: string; get: string }[] = [
  { title: "Discovery and requirements", text: "We agree on the user, the main task, the systems involved and how you will judge success.", get: "Written scope, including what is left out" },
  { title: "Product planning", text: "Features are ordered by value and risk. We check that uncertain parts, such as a Bluetooth device, can work.", get: "First-release plan" },
  { title: "UX and UI design", text: "A prototype to try and comment on, then finished screens for the normal case and the errors.", get: "Prototype and approved designs" },
  { title: "Architecture and technology", text: "Native or cross-platform, offline rules, hosting and the oldest system version to support.", get: "Documented decisions, with reasons" },
  { title: "Mobile development", text: "The app is built in small pieces that you install and try on your own phone.", get: "Regular test builds" },
  { title: "Backend and integrations", text: "Built alongside the app, so real data arrives early and surprises do not wait until the end.", get: "Working, documented API" },
  { title: "Testing", text: "Runs through the whole build, then a full check of the release version.", get: "List of known issues, with your decision on each" },
  { title: "Store preparation", text: "Accounts, listing texts, screenshots, privacy forms and a test account for reviewers.", get: "Complete store submission" },
  { title: "Launch", text: "Try the release version with a limited group first, then publish and watch for crashes. Later updates can go out in stages.", get: "Live app and monitoring" },
  { title: "Maintenance and improvement", text: "Fixes, system updates, and new features chosen from real use.", get: "Prioritized list of next steps" },
];

const TESTING: ReactNode[][] = [
  ["Function and integration", "Does each task work, with the real API and payment test accounts?"],
  ["Devices and system versions", "Does it work on the oldest version you support, a small phone and a low-cost Android?"],
  ["Interface", "Do layouts survive large text, dark mode, rotation and long names?"],
  ["Network and offline", "What happens in an elevator, on slow data, or when the connection drops during payment?"],
  ["Interruptions", "Does a phone call or a low battery lose the user’s work?"],
  ["Accessibility", "Can someone finish the main task with VoiceOver or TalkBack?"],
  ["Security", "Can one user open another user’s data by changing a request?"],
  ["Regression and release", "Do old features still work, and does an update keep existing users’ data?"],
];

const STORE_RULES: ReactNode[][] = [
  ["Build tools", <>Built with Xcode 26 or later, <Ext href="https://developer.apple.com/news/upcoming-requirements/">since April 28, 2026</Ext>. Since September 9, 2026, apps must target iOS 13 or later. From April 2027, they need the <Ext href="https://developer.apple.com/app-store/submitting/">iOS 27 SDK and iOS 15 or later</Ext></>, <>New phone and tablet apps, and updates, must target Android 16, <Ext href="https://developer.android.com/google/play/requirements/target-sdk">since August 31, 2026</Ext></>],
  ["Testing before release", <><Ext href="https://developer.apple.com/testflight/">TestFlight</Ext>, for up to 10,000 outside testers. The first build is reviewed</>, <>Testing tracks. Personal accounts opened after November 13, 2023 need <Ext href="https://support.google.com/googleplay/android-developer/answer/14151465">at least 12 testers for 14 days in a row</Ext></>],
  ["Account deletion", <>Must be possible to <Ext href="https://developer.apple.com/support/offering-account-deletion-in-your-app/">start inside the app</Ext></>, <>Inside the app, <Ext href="https://support.google.com/googleplay/android-developer/answer/13327111">and through a web link</Ext></>],
  ["Privacy disclosure", <><Ext href="https://developer.apple.com/app-store/app-privacy-details/">Privacy details</Ext>, covering partners’ code too, plus a privacy policy</>, <><Ext href="https://support.google.com/googleplay/android-developer/answer/10787469">Data safety form</Ext>, plus a privacy policy</>],
  ["Digital goods", <>In-app purchase as a rule. Apps on the US App Store <Ext href="https://developer.apple.com/app-store/review/guidelines/">may also link to other ways to pay</Ext></>, <>Google Play billing as a rule. For US users, <Ext href="https://support.google.com/googleplay/android-developer/answer/15582165">Google has programs for other payment systems and links</Ext>, with their own rules and fees</>],
  ["Age rules in some US states", <>Apple can <Ext href="https://developer.apple.com/support/age-assurance/">share a user’s age category</Ext> with the app</>, <>Google offers an <Ext href="https://support.google.com/googleplay/android-developer/answer/16569691">age signals service</Ext> that apps can use</>],
  ["Physical goods and services", "Card or wallet payment, not in-app purchase. Live online classes for groups count as digital", "Card or wallet payment, not Play billing"],
  ["Signing", "Certificates belong to your Apple developer account", <>Google normally holds the signing key for new apps and can <Ext href="https://support.google.com/googleplay/android-developer/answer/9842756">reset a lost upload key</Ext></>],
  ["Gradual release of updates", <><Ext href="https://developer.apple.com/help/app-store-connect/update-your-app/release-a-version-update-in-phases">Over seven days</Ext>, and it can be paused. People can still download the update by hand</>, <>By percentage. It can be <Ext href="https://support.google.com/googleplay/android-developer/answer/6346149">halted</Ext>, but users who have the update keep it</>],
];

const REJECTION = [
  "Reviewers could not sign in, because no test account was supplied or the server was off",
  "The app does little more than show a website",
  "Privacy answers do not match what the app or its libraries collect",
  "A permission is requested without a clear reason",
  "Digital content is sold outside the permitted payment methods",
];

const MAINTENANCE: ReactNode[][] = [
  ["New iOS and Android versions", "Test on the preview versions, then fix what changed before your users update"],
  ["Store requirements", "Raise the target version, answer new forms and adjust to new policies before the deadline"],
  ["Libraries and plugins", "Update regularly in small steps, and replace the ones that are abandoned"],
  ["Crashes and slow screens", "Watch reports by version and device, and fix what affects most people first"],
  ["Security", "Patch, replace expiring certificates and keys, and review access"],
  ["Improvement", "Read analytics and store reviews together, then choose the next change"],
];

const TECHNOLOGIES: ReactNode[][] = [
  [<><A key="s" href="/technologies/swift/">Swift</A>{" "}and SwiftUI</>, "Native iPhone and iPad apps", "You need Apple features early. Some screens may still use the older UIKit"],
  [<><A key="k" href="/technologies/kotlin/">Kotlin</A>{" "}and Jetpack Compose</>, "Native Android apps", <>Google calls Compose its <Ext key="c" href="https://developer.android.com/compose">recommended toolkit</Ext>{" "}for native Android screens</>],
  ["Flutter", "iOS and Android from Dart code", "The design is highly branded. It adds a language that web teams may not know"],
  ["React Native", "iOS and Android from TypeScript", <>You have React skills. Its own documentation <Ext key="r" href="https://reactnative.dev/docs/environment-setup">recommends using a framework</Ext>{" "}such as Expo for new apps</>],
  [<A key="f" href="/technologies/firebase/">Firebase</A>, "Sign-in, notifications, crash reports, live data", "You want to start quickly. Check data location and how you would move away"],
  [<A key="su" href="/technologies/supabase/">Supabase</A>, "Hosted Postgres with sign-in and storage", "Your data is relational and you want a standard database underneath"],
  [<><A key="re" href="/technologies/rest-api/">REST</A>{" "}or <A key="g" href="/technologies/graphql/">GraphQL</A></>, "How the app talks to the server", "REST suits most apps. GraphQL helps when many screens need different slices of data"],
  ["A custom backend in the cloud", "Your own rules, integrations and data", "Logic is complex, or other systems share the same data"],
];

// Facts from content/case-studies.ts. No result figures.
const CASE_STUDIES = [
  {
    href: "/case-studies/logistics-fleet-management-platform/",
    sector: "Logistics",
    title: "Fleet management platform",
    relevance: "a workforce app used on the road, connected to live vehicle data.",
    facts: ["One driver app for routes, driving-hours logs, delivery confirmation and messages", "Built with React Native", "Connected to a dispatch dashboard, vehicle tracking devices and maps"],
  },
  {
    href: "/case-studies/healthcare-telehealth-platform/",
    sector: "Healthcare",
    title: "Telehealth platform",
    relevance: "a patient product with video, sensitive records and weak rural coverage.",
    facts: ["Symptom forms that can be filled in offline", "React Native for mobile, with a video service", "Integration with several health record systems"],
  },
];

const WHY_US: { title: string; text: ReactNode }[] = [
  { title: `Building software since ${FOUNDED_YEAR}`, text: `${PROJECTS_LABEL} projects delivered for ${CLIENTS_LABEL} clients, across web, mobile and business software.` },
  { title: "Advice before code", text: "We compare an app with a website and with ready-made products before we recommend a platform, and we explain the reasons." },
  { title: "App and backend together", text: "We build the screens and the server behind them, so you do not have to coordinate two suppliers." },
  { title: "Your accounts, your code", text: "Repositories, cloud and store accounts should be in your company’s name, with access given to us. IP is assigned to you on payment." },
  { title: "Security you can check", text: <>Our <A href="/about/security">security practices</A> are published, and we answer security questionnaires.</> },
  { title: "A written quote first", text: "Scope, milestones and an expected timeline before you commit. We are happy to sign an NDA first." },
];

const SCOPE_DRIVERS = [
  "Number of user types, such as customer, driver and admin",
  "Platforms, and the oldest system versions to support",
  "Offline use, live updates, payments and hardware",
  "Systems to connect, and how good their APIs are",
  "Security and legal reviews to pass",
];

const FAQS = [
  {
    question: "How much does mobile app development cost?",
    answer:
      "It depends on the user types, platforms, integrations and special features such as offline sync or payments. Plan for running costs too: hosting, store memberships and yearly updates. Our [app cost guide](/cost/app-development-cost/) explains each factor. [Contact us](/contact) for a free written quote.",
  },
  {
    question: "How long does it take to build a mobile app?",
    answer:
      "Scope decides most of it. Access to your other systems, feedback speed and store review also matter, and those are partly outside our control. A focused first release is quicker than launching every feature at once. Your quote includes milestones and an expected timeline.",
  },
  {
    question: "Should I choose native or cross-platform development?",
    answer:
      "Start with your hardest feature. If it depends on special hardware or the newest system functions, look at native first. If the app is mainly forms, lists and payments on both platforms, look at cross-platform first. Our [comparison of native, hybrid and cross-platform apps](/compare/native-vs-hybrid-vs-cross-platform/) goes further.",
  },
  {
    question: "Is Flutter or React Native better?",
    answer:
      "Neither is better for everyone. Flutter gives close control over a custom look on both platforms. React Native fits companies with React developers. The team that will maintain the app often matters more than the technical differences. See [Flutter vs React Native](/compare/flutter-vs-react-native/).",
  },
  {
    question: "Can one app work on both iOS and Android?",
    answer:
      "Yes. Flutter and React Native can produce both apps from one main codebase. You still need two store listings, testing on both platforms and usually some platform-specific code.",
  },
  {
    question: "Does every mobile app need a backend?",
    answer:
      "No. A calculator or a guide with fixed content can run on the phone alone. You need a backend when people have accounts, share data, pay, or use several devices.",
  },
  {
    question: "Can you improve or take over an existing app?",
    answer:
      "Usually, yes. We first check that we can build the app from its code, then review its libraries, crash reports and store accounts. After that we recommend repairing, rebuilding in stages or replacing it. It helps if you have the source code and access to both store accounts.",
  },
  {
    question: "Who owns the app, the code and the store accounts?",
    answer:
      "You do. IP is assigned to you on payment. We recommend opening the Apple and Google developer accounts in your company's name and inviting us, so you never have to ask a supplier for access to your own app.",
  },
  {
    question: "How will you protect our users' data?",
    answer:
      "We start by collecting less. What remains is encrypted on its way to the server, access is checked there on every request, storage and backup rules are agreed in the scope, and login tokens are kept in the phone's protected storage. Privacy laws depend on your market, so your legal adviser should confirm what applies. See our [security practices](/about/security).",
  },
  {
    question: "Will you publish the app in the App Store and Google Play?",
    answer:
      "Yes. We prepare the listings, privacy forms and reviewer notes with you, and submit from your accounts. If a reviewer rejects the app, we read the reason, fix it or explain, and submit again. The stores decide, so nobody can guarantee approval.",
  },
  {
    question: "Do you maintain apps after launch?",
    answer:
      "Yes. That covers new iOS and Android versions, store deadlines, security updates, crashes and new features. You can agree a plan with us or have your own team do it. See [software maintenance and support](/software-development/software-maintenance-support).",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Custom software development", href: "/software-development/custom-software-development" },
  { label: "MVP development", href: "/software-development/mvp-development" },
  { label: "Wearable app development", href: "/services/wearable-app-development/" },
  { label: "QA and software testing", href: "/services/qa-software-testing/" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Mobile app security for iOS and Android", href: "/blogs/mobile-app-security-best-practices" },
  { label: "AR and VR in mobile apps: a technical guide", href: "/blogs/ar-vr-in-mobile-apps" },
  { label: "Flutter vs React Native architecture", href: "/blogs/flutter-vs-react-native-architecture" },
  { label: "Testing mobile apps on real devices", href: "/resources/qa-testing/mobile-app-testing-devices/" },
  { label: "Accessibility for business apps", href: "/resources/ui-ux-design/accessibility-wcag-business-apps/" },
  { label: "API-first development", href: "/blogs/api-first-development" },
  { label: "Build or buy: a framework", href: "/frameworks/build-vs-buy/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const mobileDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(MOBILE_DEVELOPMENT_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(MOBILE_DEVELOPMENT_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(MOBILE_DEVELOPMENT_PATH);
  // No FAQPage (FAQ rich results are limited to government and health sites)
  // and no rating markup (no verified review source).
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      websiteJsonLd(),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: TITLE,
        headline: H1,
        description: DESCRIPTION,
        inLanguage: "en",
        dateModified: LAST_UPDATED,
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORGANIZATION_ID },
        about: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "Mobile App Development",
        alternateName: "Mobile application development",
        serviceType: "Mobile app development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Mobile app development services",
          itemListElement: SERVICES.map((x) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: x.title, url: x.href.startsWith("#") ? url : canonicalUrl(x.href) },
          })),
        },
      },
      { ...breadcrumbJsonLd(CRUMBS), "@id": `${url}#breadcrumb` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function Box({ title, text, accent = false }: { title: string; text: string; accent?: boolean }) {
  return (
    <div className={`min-w-0 flex-1 rounded-xl border px-4 py-3 ${accent ? "border-cyan-300/40 bg-cyan-400/[0.07]" : "border-white/15 bg-black/50"}`}>
      <p className="text-sm font-medium text-white/90">{title}</p>
      <p className="mt-1 text-xs leading-relaxed text-white/65">{text}</p>
    </div>
  );
}

function Down({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center justify-center gap-2 py-2.5 text-xs text-cyan-200">
      <ArrowDown aria-hidden="true" className="h-4 w-4 shrink-0" />
      {children}
    </p>
  );
}

/** One order, from the phone to the systems behind it. */
function BackendDiagram() {
  return (
    <figure className="mt-10">
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 md:p-7">
        <Box title="The app on the phone" text="Shows the menu, saves the draft order, works briefly without a signal" />
        <Down>encrypted request, with a short-lived token and an order reference</Down>
        <Box accent title="API and business rules" text="Checks who is asking, recalculates the price, ignores a repeated order" />
        <Down>saves the order, then calls other services</Down>
        <div className="flex flex-col gap-3 md:flex-row">
          <Box title="Database" text="The main copy of the order" />
          <Box title="Payment provider" text="Confirms the payment to the server" />
          <Box title="Your systems" text="Kitchen, stock or accounting" />
          <Box title="Notification service" text="Tells the customer it is ready" />
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-white/60">Example: one restaurant order, from the phone to the systems behind it.</figcaption>
    </figure>
  );
}

export function MobileDevelopmentPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#050505] text-white">
      <JsonLd />

      {/* Hero */}
      <section aria-labelledby="hero-heading" className="relative overflow-hidden pb-20 pt-32 md:pb-24 md:pt-36">
        <div aria-hidden="true" className="grid-pattern absolute inset-0 opacity-60" />
        <div aria-hidden="true" className="floating-orb -left-32 top-10 h-[420px] w-[420px] bg-sky-500/15" />
        <div className={`${wrap} relative`}>
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/60">
              {CRUMBS.map((crumb, i) => (
                <li key={crumb.path} className="flex items-center gap-1.5">
                  {i === CRUMBS.length - 1 ? (
                    <span aria-current="page" className="text-white/75">{crumb.name}</span>
                  ) : (
                    <>
                      <HoverPrefetchLink href={crumb.path} className="transition-colors hover:text-white">{crumb.name}</HoverPrefetchLink>
                      <ChevronRight aria-hidden="true" className="h-3 w-3 text-white/25" />
                    </>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className={s.eyebrow}>iOS, Android and cross-platform</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">{H1}</h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                ClickMasters is a mobile app development company that builds custom apps for customers, field teams and
                new digital products. We help you choose native or cross-platform development, build and test the app and its backend, handle the App Store and Google Play, and keep improving it after launch.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
                <a href="#estimate" className={s.ctaPrimary}>
                  {CTA_LABEL}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#approach" className={s.ctaSecondary}>Native or Cross-Platform?</a>
              </div>
              <dl className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
                {[
                  ["Building software since", FOUNDED_YEAR],
                  ["Projects delivered", PROJECTS_LABEL],
                  ["Clients served", CLIENTS_LABEL],
                ].map(([label, value]) => (
                  <div key={label} className="px-4 py-4 sm:px-5">
                    <dt className="text-xs text-white/60">{label}</dt>
                    <dd className="mt-1 text-2xl font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-white/60">
                Last updated <time dateTime={LAST_UPDATED}>December 30, 2026</time>
              </p>
            </div>
            <HeroFormCard formId="mobile_development_hero" title="Tell us about your app" messageLabel="What should the app do?" messagePlaceholder="Who will use it, and on which phones? Is there an existing app or system?" />
          </div>

          <aside aria-labelledby="next-steps-heading" className={`${s.cardBase} mt-12 p-7 md:p-8`}>
            <p id="next-steps-heading" className="text-lg font-medium tracking-tight">What happens after you get in touch</p>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                ["We read your message", `We aim to reply within ${REPLY_TIME_HOURS} hours, with questions about users, platforms and existing systems.`],
                ["We suggest a route", "Website, native app or cross-platform app, and what belongs in the first release."],
                ["You get a written quote", "Free, with scope, milestones and an expected timeline."],
              ].map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-xs text-cyan-200">{i + 1}</span>
                  <div>
                    <p className="font-medium text-white/90">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/60">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      {/* Body */}
      <div className={`${wrap} xl:grid xl:grid-cols-[minmax(0,1fr)_15rem] xl:gap-12`}>
        <aside className="hidden pt-20 xl:order-2 xl:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 [scrollbar-width:thin]">
            <OnThisPage items={TOC} cta={{ label: "Discuss your app", href: "#estimate" }} />
          </div>
        </aside>
        <div className="min-w-0 xl:order-1">
          <details className="mb-2 rounded-2xl border border-white/10 bg-white/[0.02] xl:hidden">
            <summary className="cursor-pointer list-none px-5 py-4 text-sm font-medium text-white/80 [&::-webkit-details-marker]:hidden">
              On this page <span aria-hidden="true" className="text-white/60">▾</span>
            </summary>
            <ol className="grid gap-1 px-5 pb-5 text-sm sm:grid-cols-2">
              {TOC.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="block py-1.5 text-white/65 transition-colors hover:text-white">{item.label}</a>
                </li>
              ))}
            </ol>
          </details>

          <Section id="services">
            <Header id="services-heading" copy={{ kicker: "What we do", title: "Mobile application development services", lead: "Hire us for the whole app or for one part of it. Each card says when that service makes sense." }} />
            <ul className="mt-12 grid gap-5 md:grid-cols-2">
              {SERVICES.map((x) => {
                const Icon = x.icon;
                const inner = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-sky-500/20 to-cyan-400/5 text-cyan-300">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-2 text-lg font-medium tracking-tight text-white/90 group-hover:text-cyan-100">
                        {x.title}
                        <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-300 transition-transform group-hover:translate-x-0.5" />
                      </span>
                      <span className="mt-2 block text-sm leading-relaxed text-white/65">{x.text}</span>
                    </span>
                  </>
                );
                const cls = `${s.cardBase} group flex h-full gap-4 p-6`;
                return (
                  <li key={x.title}>
                    {x.href.startsWith("#") ? <a href={x.href} className={cls}>{inner}</a> : <Link href={x.href} className={cls}>{inner}</Link>}
                  </li>
                );
              })}
            </ul>
          </Section>

          <Section id="custom">
            <Header id="custom-heading" copy={{ kicker: "Custom mobile app development", title: "First question: do you need an app at all?", lead: "An app makes sense when people return often, or when it depends on Bluetooth, location in the background or long periods without a signal. These are the options we compare with you." }} />
            <Rows caption="Mobile website, progressive web app, ready-made app and custom app compared" head={["Option", "Good fit when", "What you accept"]} rows={NEED_APP} />
            <h3 className="mt-12 text-xl font-medium tracking-tight">What “custom” means in practice</h3>
            <p className={note.replace("mt-8", "mt-4")}>
              A template starts with screens, and you adjust your business to them. A custom app starts with your process.
              Take an invented company that repairs elevators. A template can show a job list. It will not know that a
              technician in a basement has no signal, that a safety check needs two signatures, or that the parts used
              must reach the stock system the same day. Those three facts decide the features, the offline design and the
              integrations, long before anyone picks a color.
            </p>
            <p className={note.replace("mt-8", "mt-4")}>
              So we begin with the people and their work. Then we define what the first release must do, and check that the
              risky parts are possible. Everything else waits for a later version.
            </p>
          </Section>

          <Section id="approach">
            <Header id="approach-heading" copy={{ kicker: "Technology choice", title: "Native vs cross-platform app development", lead: "Native apps are written separately, in Swift for iOS and Kotlin for Android. Cross-platform apps share most of their code, using Flutter or React Native. Both can produce good apps." }} />
            <Rows caption="Native and cross-platform mobile development compared" head={["Topic", "Native", "Cross-platform"]} rows={APPROACH} minWidth="min-w-[720px]" />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {PICK.map((p) => (
                <div key={p.title} className={`${s.cardBase} p-7`}>
                  <h3 className="text-lg font-medium tracking-tight">{p.title}</h3>
                  <Bullets items={p.items} className="mt-4 text-sm text-white/65" />
                </div>
              ))}
            </div>
            <p className={note}>
              It is not always one or the other. A cross-platform app can include native code for one demanding feature, and
              native apps can share their business logic through{" "}
              <Ext href="https://developer.android.com/kotlin/multiplatform">Kotlin Multiplatform</Ext>, which Google supports.
              If one feature worries you, we suggest building a small test of it before you commit.
            </p>
            <p className={note.replace("mt-8", "mt-4")}>
              Go deeper:{" "}
              <A href="/compare/native-vs-hybrid-vs-cross-platform/">native, hybrid and cross-platform compared</A>, or{" "}
              <A href="/compare/flutter-vs-react-native/">Flutter compared with React Native</A>.
            </p>
          </Section>

          <Section id="app-types">
            <Header id="app-types-heading" copy={{ kicker: "Types of apps", title: "Mobile apps we can build for businesses", lead: "These are examples, not a list of finished projects. Each one shows what that kind of app has to do well. Healthcare, financial and children’s apps can carry legal duties, so involve your legal adviser early." }} />
            <ul className="mt-12 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {APP_TYPES.map((x, i) => (
                <li key={i} className="border-t border-white/10 pt-4">
                  <h3 className="font-medium text-white/90">{x.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{x.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="work">
            <Header id="work-heading" copy={{ kicker: "Project evidence", title: "Published projects with a mobile app", lead: "Both apps were built with React Native. We have not yet published a case study for a Flutter or fully native app, so ask us about relevant work when you get in touch." }} />
            <ul className="mt-12 grid gap-6 lg:grid-cols-2">
              {CASE_STUDIES.map((c) => (
                <li key={c.href}>
                  <article className={`${s.cardBase} group relative flex h-full flex-col p-7`}>
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-cyan-200">{c.sector}</p>
                    <h3 className="mt-3 text-xl font-medium tracking-tight">
                      <Link href={c.href} className="after:absolute after:inset-0 after:content-[''] hover:text-cyan-100">{c.title} case study</Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/60"><span className="text-white/75">Relevant because: </span>{c.relevance}</p>
                    <ul className="mt-5 space-y-2 text-sm text-white/75">
                      {c.facts.map((r) => (
                        <li key={r} className="flex gap-2.5">
                          <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300/80" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="why-us">
            <Header id="why-us-heading" copy={{ kicker: "Why ClickMasters", title: "Why choose ClickMasters for mobile app development", lead: "How we work, and the terms we agree with you in writing." }} />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_US.map((w) => (
                <li key={w.title} className={`${s.cardBase} p-6`}>
                  <h3 className="text-lg font-medium tracking-tight">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{w.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="features">
            <Header id="features-heading" copy={{ kicker: "Features", title: "Mobile app features, and the question behind each one", lead: "No app needs all of these. The middle column is what we ask before a feature goes into the scope." }} />
            <Rows caption="Common mobile app features with the question to answer and what to know" head={["Feature", "Decide first", "Good to know"]} rows={FEATURES} minWidth="min-w-[720px]" />
          </Section>

          <Section id="design">
            <Header id="design-heading" copy={{ kicker: "UI/UX design", title: "Mobile app UI/UX design", lead: "People use phones while walking, waiting and working. If the first task is confusing, many will not try a second time." }} />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2">
              {DESIGN.map((d) => (
                <li key={d.title} className={`${s.cardBase} p-6`}>
                  <h3 className="text-lg font-medium tracking-tight">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{d.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="backend">
            <Header id="backend-heading" copy={{ kicker: "Behind the app", title: "Mobile backend and API integration", lead: "The app is the part people see. If they have accounts, pay or share data, much of the work happens on a server." }} />
            <BackendDiagram />
            <p className={note}>
              Notice the order reference. If the signal drops, the app cannot know whether the order arrived, so it sends it
              again. The server recognizes the reference and does not charge twice. The backend usually looks after:
            </p>
            <Pairs label="What a mobile backend is responsible for" rows={BACKEND} />
            <p className={note}>
              Old versions of your app stay on people’s phones for months, so the API must keep working for them after you
              change it. Our <A href={BACKEND_PATH}>backend development</A> team plans for that from the start. We can also
              build on the server you already have.
            </p>
          </Section>

          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Security",
                title: "Mobile app security and data protection",
                lead: (
                  <>
                    A good checklist is the <Ext href="https://mas.owasp.org/MASVS/">OWASP Mobile Application Security Verification Standard</Ext>, MASVS. It
                    groups security into the eight areas below. How far to go depends on your data: a menu app and a banking app are not the same.
                  </>
                ),
              }}
            />
            <Pairs label="The eight OWASP MASVS areas and what they mean for a mobile app" rows={SECURITY} />
            <p className={note}>
              No app is perfectly secure, and following a checklist is not a certificate. If your industry requires an
              independent security test, plan time for it before launch.
            </p>
          </Section>

          <Section id="process">
            <Header id="process-heading" copy={{ kicker: "How we work", title: "Our mobile app development process", lead: <>Ten steps, each with something you can check. They overlap, and testing starts early. See also <A href="/process">how we run projects</A>.</> }} />
            <ol className="mt-12 grid gap-5 md:grid-cols-2">
              {PROCESS.map((p, i) => (
                <li key={p.title} className={`${s.cardBase} flex flex-col p-6`}>
                  <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-lg font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{p.text}</p>
                  <p className="mt-3 text-sm text-white/80"><span className="text-cyan-200/80">You get: </span>{p.get}</p>
                </li>
              ))}
            </ol>
            <InlineCta label={CTA_LABEL} text="Have an idea but no specification? A few sentences about the users and the problem are enough to begin." />
          </Section>

          <Section id="testing">
            <Header id="testing-heading" copy={{ kicker: "Quality assurance", title: "Testing on real phones, not only simulators", lead: "A simulator is quick and useful, but it runs on a powerful computer with a steady connection." }} />
            <p className={note}>
              It cannot show how the app behaves with a weak camera, a hot battery, a real Bluetooth device or a manufacturer’s
              own version of Android. Google’s advice is to{" "}
              <Ext href="https://developer.android.com/studio/run/device">always test on a real device</Ext>{" "}before release. We
              agree on the list of phones with you, based on what your users carry, and check:
            </p>
            <Pairs label="Mobile app tests and the question each one answers" rows={TESTING} />
          </Section>

          <Section id="stores">
            <Header id="stores-heading" copy={{ kicker: "Store launch", title: "App Store and Google Play launch", lead: "Both stores have rules that affect your budget, your features and how you get paid. It is better to know them before the design starts." }} />
            <Rows caption="Main App Store and Google Play requirements compared" head={["Topic", "Apple App Store", "Google Play"]} rows={STORE_RULES} minWidth="min-w-[760px]" />
            <p className="mt-3 text-xs text-white/60">“Target Android 16” is a build setting. It does not mean your users need Android 16. Checked against the linked official pages on December 30, 2026. Both companies change these rules regularly, and the US payment and age rules are still moving. Ask your legal adviser which age laws apply to your app.</p>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/65">Doing the release yourself? Our guide explains <A href="/blogs/how-to-publish-an-app">how to publish an app</A> step by step, with a checklist for both stores.</p>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">What we prepare with you</h3>
                <Bullets
                  className="mt-4 text-sm text-white/65"
                  items={[
                    "Developer accounts in your company’s name",
                    "Name, description, screenshots and icon for each store",
                    "Privacy answers based on what the app really sends",
                    "A reason for every permission",
                    "A test account and notes for reviewers",
                  ]}
                />
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Avoidable reasons for rejection</h3>
                <Bullets className="mt-4 text-sm text-white/65" items={REJECTION} />
              </div>
            </div>
            <p className={note}>
              Open the developer accounts early. Company accounts can need identity checks, and waiting for them is an
              avoidable way to delay a launch.
            </p>
          </Section>

          <Section id="maintenance">
            <Header id="maintenance-heading" copy={{ kicker: "After launch", title: "Mobile app maintenance and support", lead: "An app needs updates even when you add nothing new, because phones, store rules and libraries keep changing." }} />
            <Pairs label="Ongoing mobile app maintenance work" rows={MAINTENANCE} />
            <p className={note}>
              Store rules make this practical, not optional. Google Play, for example, stops offering apps that target old
              versions of Android to new users on newer phones. Support hours and response targets can be agreed in a maintenance plan. Your own team can also take over.
            </p>
          </Section>

          <Section id="technology">
            <Header id="technology-heading" copy={{ kicker: "Technologies", title: "Mobile technologies we use, and why", lead: "We choose tools after the requirements, and we name the drawbacks as well as the benefits." }} />
            <Rows caption="Mobile development technologies, their purpose and when they fit" head={["Technology", "Used for", "When it fits, and what to watch"]} rows={TECHNOLOGIES} />
          </Section>

          <Section id="estimate">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300/80">
                  <span className="font-mono tracking-normal text-white/60">{String(TOC.findIndex((t) => t.id === "estimate") + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-cyan-300/40" />
                  Start a project
                </p>
                <h2 id="estimate-heading" className={h2Class}>Tell us about your app</h2>
                <p className={s.lead}>
                  Describe the idea, the users and any existing app or system. We aim to reply within {REPLY_TIME_HOURS} hours with
                  questions and the next step towards a free written quote.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">What affects your quote</h3>
                <Bullets items={SCOPE_DRIVERS} className="mt-3 text-sm text-white/65" />
                <p className="mt-6 text-sm text-white/60">Prefer another way to reach us? <A href="/contact">Contact us</A>.</p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm compact formId="mobile_development_project" messageLabel="What should the app do?" messagePlaceholder="Who will use it, and on which phones? Is there an existing app or system?" />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Mobile app development FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related services" items={RELATED_SERVICES} />
              <LinkList title="Guides" items={RELATED_GUIDES} />
            </div>
            <Link href={PILLAR_PATH} className={`${s.cardBase} group mt-6 flex items-center justify-between gap-4 p-6`}>
              <span>
                <span className="block text-xs uppercase tracking-[0.3em] text-white/60">Part of our practice</span>
                <span className="mt-2 block text-xl font-medium tracking-tight group-hover:text-cyan-100">Mobile app development services overview</span>
                <span className="mt-1 block text-sm text-white/60">Compare every mobile service in one place.</span>
              </span>
              <Smartphone aria-hidden="true" className="h-6 w-6 shrink-0 text-cyan-300" />
            </Link>
          </Section>
        </div>
      </div>

      {/* Final CTA */}
      <section aria-labelledby="final-cta-heading" className={`${wrap} pb-28 pt-8`}>
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-[#08090b] px-8 py-16 text-center md:px-16 md:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(14,165,233,0.22),transparent_70%)]" />
          <div className="relative">
            <Smartphone aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">Start with the one task your app must do well</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Tell us that task, who does it and where. Add your must-have features, the systems to connect, or what is
              wrong with your current app. We will suggest a platform and a sensible first release.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#estimate" className={s.ctaPrimary}>
                {CTA_LABEL}
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </a>
              <Link href="/contact" className={s.ctaSecondary}>Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

// Cross-platform app development service page
// (/mobile-app-development/cross-platform-development). Part of the
// Mobile App Development practice; moved from
// /services/cross-platform-app-development (301 in next.config.ts).
// See docs/SEO-CROSS-PLATFORM-APP-DEVELOPMENT-2026-12.md.
//
// Keyword ownership:
// - this page: "cross-platform app development services" (+ company, agency,
//              cross-platform mobile app development). Angle: what can be
//              shared between iOS and Android, what cannot, and which framework.
// - /mobile-app-development/mobile-development: "mobile app development company".
// - /mobile-app-development/flutter-app-development, /mobile-app-development/react-native: framework hiring terms.
// - /compare/*: "flutter vs react native", "native vs cross-platform".
//
// Claims policy: company figures from lib/company.ts; commitments from
// content/about.ts, app/about/page.tsx and content/services.ts; project facts
// from content/case-studies.ts, without result figures. No prices, durations,
// savings percentages, code-sharing percentages or approval promises.
// The published cross-platform work is React Native. Kotlin Multiplatform and
// .NET MAUI are described as options we assess, not as past work.
// Framework facts were checked on the linked pages on 2026-12-30. Recheck
// UPKEEP and FRAMEWORKS at least twice a year.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowDown, ArrowRight, ChevronRight, Compass, Layers, Palette, Plug, RefreshCw, Rocket, Server, Smartphone, TestTube2, Wrench } from "lucide-react";
import { canonicalUrl } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { CLIENTS_LABEL, FOUNDED_YEAR, PROJECTS_LABEL, REPLY_TIME_HOURS } from "@/lib/company";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ContactForm } from "@/app/contact/contact-form";
import { ConceptScreens, EXAMPLE_PLAN } from "./CrossPlatformExample";
import { OnThisPage, type TocItem } from "./OnThisPage";
import { Header as SectionHeader, InlineCta, Section, h2Class, wrap } from "./ServicePageParts";
import { A, Bullets, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { PhoneCollapsible } from "@/components/blog/PhoneCollapsible";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const CROSS_PLATFORM_DEVELOPMENT_PATH = "/mobile-app-development/cross-platform-development";
const PILLAR_PATH = "/mobile-app-development";
const MOBILE_PATH = "/mobile-app-development/mobile-development";
const IOS_PATH = "/mobile-app-development/ios-development";
const ANDROID_PATH = "/mobile-app-development/android-development";
const FLUTTER_PATH = "/mobile-app-development/flutter-app-development";
const REACT_NATIVE_PATH = "/mobile-app-development/react-native";

const TITLE = "Cross-Platform App Development Services | ClickMasters";
const DESCRIPTION =
  "Cross-platform app development services for iOS and Android: framework choice, design, native integrations, testing and store release. Get a free written quote.";
const H1 = "Cross-Platform App Development Services for iOS and Android";
const CTA_LABEL = "Discuss Your App Project";
const LAST_UPDATED = "2026-12-30";

const TOC: TocItem[] = [
  { id: "overview", label: "Is it right for you?" },
  { id: "services", label: "Services" },
  { id: "shared-code", label: "What can be shared" },
  { id: "frameworks", label: "Framework choice" },
  { id: "work", label: "Our projects" },
  { id: "device-features", label: "Device features" },
  { id: "design", label: "Design" },
  { id: "backend", label: "Backend and offline" },
  { id: "testing", label: "Testing and security" },
  { id: "existing-app", label: "Moving an existing app" },
  { id: "company-size", label: "MVPs and enterprise" },
  { id: "process", label: "Process" },
  { id: "example", label: "Example project" },
  { id: "release", label: "Release and upkeep" },
  { id: "why-us", label: "Why ClickMasters" },
  { id: "estimate", label: "Request a quote" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Mobile App Development", path: PILLAR_PATH },
  { name: "Cross-Platform App Development", path: CROSS_PLATFORM_DEVELOPMENT_PATH },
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

/** Table from md up. On phones each row becomes a card with labelled values, so no column is hidden. */
function Rows({ caption, head, rows, first = "md:w-1/4", fold }: { caption: string; head: string[]; rows: ReactNode[][]; first?: string; /** Label of a bar that folds the table on phones. */ fold?: string }) {
  const cell = "block px-5 py-1.5 text-left text-sm leading-relaxed md:table-cell md:px-4 md:py-4 md:align-top";
  const table = (
    <div className={`${fold ? "mt-4 md:mt-0" : "mt-10"} overflow-hidden rounded-2xl border border-white/10`}>
      <table role="table" className="block w-full border-collapse md:table">
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="hidden bg-white/[0.03] md:table-header-group">
          <tr role="row">
            {head.map((h) => (
              <th key={h} role="columnheader" scope="col" className="px-4 py-4 text-left text-xs font-medium uppercase tracking-[0.1em] text-white/60">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block divide-y divide-white/[0.07] md:table-row-group">
          {rows.map((r, i) => (
            <tr key={i} role="row" className="block py-3 md:table-row md:py-0">
              <th role="rowheader" scope="row" className={`${cell} font-medium text-white/90 ${first}`}>{r[0]}</th>
              {r.slice(1).map((c, j) => (
                <td key={j} role="cell" className={`${cell} text-white/65`}>
                  <span className="mb-0.5 block text-xs text-cyan-200/80 md:hidden">{head[j + 1]}</span>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  if (!fold) return table;
  return (
    <PhoneCollapsible
      className="mt-10 md:[&>summary]:hidden"
      summary={<span className="py-3 text-sm font-medium text-cyan-200">{fold}</span>}
    >
      {table}
    </PhoneCollapsible>
  );
}

const note = "mt-8 max-w-3xl text-base leading-relaxed text-white/65";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const FIT: { title: string; items: ReactNode[] }[] = [
  {
    title: "Sharing code usually pays off when",
    items: [
      "You need iOS and Android, with the same main features on both",
      "The app is mostly accounts, lists, forms, content, maps and payments",
      "One team will look after the product for years",
      "You already have two apps that keep drifting apart",
    ],
  },
  {
    title: "Two native apps, or one, may be better when",
    items: [
      "Nearly all of your users are on one platform",
      <>The product depends on <A key="a" href="/mobile-app-development/ar-vr-development">AR</A>, live video processing or a complex <A key="i" href="/mobile-app-development/iot-development">connected device</A></>,
      "You want new iOS or Android features as soon as they appear",
      "You already have separate iOS and Android teams that work well",
    ],
  },
];

const SERVICES: { icon: typeof Smartphone; title: string; text: string; link?: LinkItem }[] = [
  { icon: Compass, title: "Framework assessment", text: "We check your features, team and current systems, build a small test of the riskiest part where needed, and recommend a framework in writing. Sometimes the answer is native." },
  { icon: Smartphone, title: "Custom cross-platform mobile apps", text: "New iOS and Android apps for customers, staff or partners. You get both apps, the source code and a repeatable way to build them." },
  { icon: Palette, title: "UI/UX design for two platforms", text: "One design system, with the points where iPhone and Android users expect different behavior agreed before coding.", link: { label: "UI/UX design", href: "/services/ui-ux-design/" } },
  { icon: Plug, title: "Native integrations", text: "Swift or Kotlin code for a card reader, scanner, sensor or SDK that no good plugin covers." },
  { icon: Server, title: "Backend and API integration", text: "One API for both apps, connected to your CRM, ERP, payment provider or other systems.", link: { label: "API development and integration", href: "/web-development/api-development" } },
  { icon: RefreshCw, title: "Migration to shared code", text: "Two native apps, an old Xamarin app or a web-based app moved to shared code, in steps where the app allows it." },
  { icon: TestTube2, title: "Testing on both platforms", text: "Tests for shared logic are written once. Screens, permissions and device features are tested on iOS and on Android.", link: { label: "QA and software testing", href: "/services/qa-software-testing/" } },
  { icon: Rocket, title: "Store release preparation", text: "Signing, listings, privacy forms and reviewer notes for the App Store and Google Play, from your own accounts." },
  { icon: Wrench, title: "Maintenance and framework upgrades", text: "Regular updates of the framework, its plugins and both platform versions, before they become a large project.", link: { label: "Software maintenance and support", href: "/software-development/software-maintenance-support" } },
];

const SHARED: ReactNode[][] = [
  ["Business rules", "Yes", "Prices, limits and validation behave the same on both phones. The server must still check them"],
  ["Data and API calls", "Yes", "One way to load, store and sync data. Fix a sync error once, then release both apps"],
  ["Screens", "Mostly, or not at all", "Flutter, React Native and .NET MAUI normally share screens. With Kotlin Multiplatform you can keep them native"],
  ["Navigation and system habits", "Partly", "Back gestures, date pickers, sharing and permission messages differ"],
  ["Device features", "Partly", "One shared call, with an iOS and an Android implementation behind it, from a plugin or written for you"],
  ["Widgets, watch apps, Live Activities", "Rarely", "They depend on each platform’s own tools"],
  ["Build, signing and store listing", "No", "Two builds, two store accounts, two reviews and two sets of rules"],
];

const FRAMEWORKS: ReactNode[][] = [
  ["Language", "Dart", "JavaScript or TypeScript, with React", "Kotlin, plus Swift for native iPhone screens", "C#, often with XAML"],
  [
    "How screens are made",
    <><Ext key="f" href="https://docs.flutter.dev/resources/architectural-overview">Draws its own controls</Ext>{" "}instead of using the system’s</>,
    <><Ext key="r" href="https://reactnative.dev/docs/intro-react-native-components">Creates real iOS and Android views</Ext>{" "}from React components</>,
    <>Native screens, or shared ones with <Ext key="k" href="https://kotlinlang.org/multiplatform/">Compose Multiplatform</Ext></>,
    <>Shared controls that <Ext key="m" href="https://learn.microsoft.com/en-us/dotnet/maui/what-is-maui">use the native platform</Ext></>,
  ],
  ["What you normally share", "Screens and logic", "Screens and logic", "You choose: one rule, all logic, or screens too", "Screens and logic"],
  [
    "Reaching native features",
    <>Plugins, or your own code through <Ext key="f" href="https://docs.flutter.dev/platform-integration/platform-channels">platform channels</Ext></>,
    <>Libraries, or your own <Ext key="r" href="https://reactnative.dev/docs/native-platform">native modules and components</Ext></>,
    <>Direct calls to <Ext key="k" href="https://kotlinlang.org/docs/multiplatform/multiplatform-connect-to-apis.html">platform APIs</Ext>, or shared libraries</>,
    <>Built-in APIs, or <Ext key="m" href="https://learn.microsoft.com/en-us/dotnet/maui/platform-integration/invoke-platform-code">platform code</Ext>{" "}in the same project</>,
  ],
  ["Look on each phone", "Very consistent. Scrolling follows each phone, other habits need deliberate work", "Closer to each system. Small differences are normal", "As native as you want it to be", "Based on each system’s controls"],
  ["Suits", "Branded design and new products without an existing web team", "Companies with React on the web", "An existing Kotlin app, or native screens with shared rules", "Companies with C# developers, including Windows desktop needs"],
  ["Think twice when", "Nobody on your team wants to learn Dart", "You cannot update it regularly", "Your team has no Kotlin or no iOS skills", "You have no other .NET systems"],
];

const CHOOSE: ReactNode[][] = [
  ["Your web product already uses React", <>Look at <A key="r" href={REACT_NATIVE_PATH}>React Native</A> first. Your developers know the ideas, and some logic can be reused</>],
  ["Your brand needs the same custom design on every phone", <>Look at <A key="f" href={FLUTTER_PATH}>Flutter</A> first</>],
  ["You have a good Android app in Kotlin and now need iPhone", "Look at Kotlin Multiplatform first. Working code can stay"],
  ["Your developers and systems are all Microsoft .NET", "Compare .NET MAUI with the others. Skills you already have may matter more than the size of the community"],
  ["One difficult device feature decides the project", "Test that feature on both phones before you choose anything"],
];

// Facts from content/case-studies.ts. No result figures.
const WORK = [
  {
    href: "/case-studies/logistics-fleet-management-platform/",
    title: "Driver app for a fleet platform",
    text: "Drivers use one React Native app for routes, driving-hours logs, delivery confirmation and messages. It works with a dispatch dashboard, vehicle tracking devices and maps.",
    lesson: "Why it matters to you: a work app has to deal with location, outside hardware data and long days on the road.",
  },
  {
    href: "/case-studies/healthcare-telehealth-platform/",
    title: "Telehealth platform",
    text: "The mobile side uses React Native, with a separate video service. Symptom forms can be filled in offline, and patient data is exchanged with health record systems.",
    lesson: "Why it matters to you: shared code can sit next to specialist services, such as video, and sensitive data.",
  },
];

const FEATURES: ReactNode[][] = [
  ["Camera and scanning", "Taking a photo, reading common barcodes", "Permission texts, live image processing and special scanners"],
  ["Location", "Showing a position on a map", "Background tracking. Each system has its own permissions and limits"],
  ["Push notifications", "Message content and what opens after a tap", "Apple’s and Google’s delivery services, permission timing, Android notification channels"],
  ["Sign-in and biometrics", "The sign-in flow and session rules", "Face ID, fingerprint, and storage in the iOS Keychain or Android Keystore"],
  ["Bluetooth", "The rules for talking to your device", "Pairing, background connections and permissions. Test this early, on real phones"],
  ["Payments", "Cart, totals and confirmation from the server", "Apple Pay and Google Pay setup. Digital goods usually follow each store’s own billing rules"],
  ["Background work", "What has to be saved or sent", <>When it runs. <Ext key="a" href="https://developer.apple.com/documentation/backgroundtasks">iOS</Ext>{" "}and <Ext key="g" href="https://developer.android.com/develop/background-work/background-tasks/persistent">Android</Ext>{" "}schedule it differently, and neither promises an exact time for normal tasks</>],
];

const TESTING: ReactNode[][] = [
  ["Rules, calculations and sync logic", "Written once", "Automated tests on the shared code, run for iOS and Android where the framework builds them separately"],
  ["Individual screens", "Written once, checked on both", "Automated screen tests, then a look at both platforms with large text and small displays"],
  ["Main tasks, from start to finish", "On both", "Sign in, order, pay or submit on a real iPhone and real Android phones, including a slower one"],
  ["Permissions and device features", "On both", "Allow, refuse, and change your mind later in the settings"],
  ["Poor connection and interruptions", "On both", "Flight mode, slow data, a phone call, and an app that the system has closed"],
  ["Accessibility", "On both", "VoiceOver on iPhone and TalkBack on Android read shared screens differently"],
  ["Speed", "On both", "Start time, long lists and memory in a release build, because development builds are slower"],
];

const EXISTING: ReactNode[][] = [
  ["Separate iOS and Android apps", <>Both <Ext key="f" href="https://docs.flutter.dev/add-to-app">Flutter</Ext>{" "}and <Ext key="r" href="https://reactnative.dev/docs/integration-with-existing-apps">React Native</Ext>{" "}can be added to an existing app. Replace one screen or task, release it, then continue</>, "The app contains old and new code for a while, which makes it larger and harder to build"],
  ["A good Android app, no iPhone app", <>Move rules and data code into a <Ext key="k" href="https://kotlinlang.org/docs/multiplatform/multiplatform-integrate-in-existing-app.html">shared Kotlin module</Ext>, then build the iPhone screens</>, "The Android code must be well separated first"],
  ["A Xamarin app", <><Ext key="x" href="https://dotnet.microsoft.com/en-us/platform/support/policy/xamarin">Microsoft’s support ended on May 1, 2024</Ext>. Compare an upgrade to .NET MAUI with a rebuild</>, "Old plugins may have no replacement"],
  ["A web page inside an app", "Keep the backend. Rebuild the screens people use most", "Check first why people complain. Sometimes the slow part is the server"],
  ["An outdated Flutter or React Native app", "Upgrade in steps and replace abandoned plugins. A rewrite is rarely the first answer", "The older the version, the more steps"],
];

const COMPANY: { title: string; text: string; items: string[]; link: LinkItem }[] = [
  {
    title: "MVPs and startups",
    text: "A shared codebase lets a small team learn from iPhone and Android users at the same time. Its risk is building too much.",
    items: ["One main task, finished properly on both platforms", "Ready-made services for sign-in and notifications where they fit", "Clear separation of rules and screens, so version two does not start from zero", "Simple measurement of what people really use"],
    link: { label: "MVP development", href: "/software-development/mvp-development" },
  },
  {
    title: "Enterprise and internal apps",
    text: "The app is usually the easy part. Sign-in, data access and rollout to employees need the planning.",
    items: ["Company single sign-on, with roles checked on the server", "Private distribution and device management on each platform", "Integration with ERP, CRM or older systems through one API", "A list of all libraries, so security teams can review them"],
    link: { label: "Enterprise software development", href: "/software-development/enterprise-software-development" },
  },
];

const PROCESS: { title: string; text: string; get: string }[] = [
  { title: "Discovery", text: "Users, main tasks, current systems, and what success means.", get: "Written scope with priorities" },
  { title: "Technical assessment", text: "Features compared with frameworks. The riskiest one is tried on both phones if there is doubt.", get: "Framework recommendation, with reasons" },
  { title: "UX and UI design", text: "A prototype, and a list of places where iOS and Android differ.", get: "Approved screens" },
  { title: "Architecture and development", text: "Shared rules first, then features, installed on both platforms from the first milestone.", get: "Test builds for iPhone and Android" },
  { title: "Integrations", text: "APIs, payments and device features are connected early, with real data.", get: "Working connections" },
  { title: "Quality assurance", text: "Checks during every milestone, then a full check of the release version.", get: "Open issues, for your decision" },
  { title: "Release preparation", text: "Accounts, listings, privacy forms and testing through both stores.", get: "Two complete submissions" },
  { title: "Maintenance", text: "Crash reports, updates and improvements, by us or by your team.", get: "Support plan or handover" },
];

const UPKEEP: ReactNode[][] = [
  ["React Native", <>New versions arrive often, and only the <Ext key="r" href="https://reactnative.dev/docs/releases">latest three are supported</Ext>. Version 0.86, from June 2026, is no longer supported by the React Native team</>, "Update several times a year, in small steps"],
  [".NET MAUI", <>One main version a year. Version 11 came out in November 2026 and is <Ext key="m" href="https://dotnet.microsoft.com/en-us/platform/support/policy/maui">supported until May 9, 2028</Ext></>, "Plan one upgrade every year"],
  ["Flutter", <>A new stable version is <Ext key="s" href="https://docs.flutter.dev/install/archive">planned about every three months</Ext>. The current one supports <Ext key="f" href="https://docs.flutter.dev/reference/supported-platforms">iOS 15 and Android 7, or later</Ext></>, "Plan regular updates, and check your users’ phones before each one"],
  ["Kotlin Multiplatform", <>The core and shared screens are <Ext key="k" href="https://kotlinlang.org/docs/multiplatform/supported-platforms.html">stable for iOS and Android</Ext>. Shared web screens are still in beta</>, "Update together with your Android tools"],
];

const WHY_US: { title: string; text: ReactNode }[] = [
  { title: "We also build native apps", text: <>We offer <A href={IOS_PATH}>iOS</A> and <A href={ANDROID_PATH}>Android</A> development too, so we can recommend native when shared code does not fit.</> },
  { title: "Reasons in writing", text: "You see why we recommend a framework, what speaks against it, and what would change our mind." },
  { title: "App and backend from one team", text: "One team plans the screens, the API and the data, so sync problems do not fall between two suppliers." },
  { title: "Milestones you approve", text: "Work is split into milestones. You try real builds on the way, not only at the end." },
  { title: "Your code and accounts", text: "IP is assigned to you on payment. The repository and both store accounts should be in your company’s name, with access given to us." },
  { title: `Software since ${FOUNDED_YEAR}`, text: <>{PROJECTS_LABEL} projects delivered for {CLIENTS_LABEL} clients, including web, mobile and business software. Our <A href="/about/security">security practices</A> are public, and we sign an NDA if you need one.</> },
];

const SCOPE_DRIVERS = [
  "Main tasks and types of user",
  "Device features that need separate iOS and Android work",
  "Systems to connect, and the quality of their APIs",
  "Offline use, payments and security requirements",
  "New app, or migration of an existing one",
];

const FAQS = [
  { question: "What is cross-platform app development?", answer: "It means building an iOS app and an Android app that share a large part of their code. You still publish two apps, one in each store. The shared part usually includes business rules, data handling and often the screens." },
  { question: "Is Flutter or React Native better for my project?", answer: "Neither wins every time. React Native is a natural choice if your company already uses React. Flutter suits a strongly branded design and teams that start fresh. Both can be used for most business apps. Our [Flutter vs React Native comparison](/compare/flutter-vs-react-native/) goes deeper." },
  { question: "Is a cross-platform app slower than a native app?", answer: "It can be, but in ordinary business apps most people will not notice a difference if the app is well built. Long lists, large images and slow servers are more common causes of a slow app. Heavy graphics, AR and live video processing are different, so test them early or build them natively." },
  { question: "Can a cross-platform app use the camera, Bluetooth or location?", answer: "Yes. Common uses are covered by plugins. Special hardware or background use often needs some Swift and Kotlin code, which can live inside the same app. This is extra work, so we list it separately in the scope." },
  { question: "How much does cross-platform app development cost?", answer: "It depends on features, integrations, device functions and testing. Sharing code removes some repeated work, but design, backend, testing and store release stay, so do not expect half the cost of two native apps. [Contact us](/contact) for a free written quote, or read [what affects app cost](/cost/app-development-cost/)." },
  { question: "How long does it take?", answer: "The scope decides. Separate work for device features, slow access to other systems and store review can add time. A first version with one main task is ready sooner than a full product. Your quote includes milestones and an expected timeline." },
  { question: "How do I choose a cross-platform app development company?", answer: "Ask why they recommend a framework for your app, and when they would advise against it. Ask who writes Swift or Kotlin when a plugin is not enough, how often they upgrade the framework, and what you receive if you leave. A clear answer to each is worth more than a long list of technologies." },
  { question: "Is cross-platform development suitable for enterprise apps?", answer: "Often, yes. Staff apps usually consist of forms, lists, approvals and scans, which share well. Check three points first: your sign-in system, your device management tool and any special hardware must work with the chosen framework on both platforms." },
  { question: "Can you move our native apps to shared code?", answer: "Usually, and it does not have to happen at once. We review both apps, choose one part with little risk, replace it and release. Then you decide whether to continue. Well-built native parts can stay." },
  { question: "Can a cross-platform app work offline?", answer: "Yes. The app stores data on the phone and sends changes later. The framework is not the hard part. The hard part is deciding what happens when two people change the same record. See our [guide to offline-first apps](/resources/software-engineering/offline-first-mobile/)." },
  { question: "Can updates skip the app stores?", answer: "Only some. With an update service, React Native apps can receive changes to their JavaScript code and images directly. Flutter [has no built-in function for this](https://docs.flutter.dev/resources/faq), although other companies offer one. Apple and Google both limit what may change this way, and changes to native code need a new store version. We treat this as a tool for urgent fixes, not as a way around review." },
  { question: "Who owns the source code?", answer: "You do, once the work is paid for. IP is assigned to you on payment. We recommend keeping the repository, the store accounts and the signing keys under your company's control from the start, so another team can take over if you wish." },
  { question: "Do you maintain the app after launch?", answer: "Yes, if you want us to. That includes framework upgrades, new iOS and Android versions, store requirements, fixes and new features. We can also hand over to your team, with documentation." },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Flutter app development", href: FLUTTER_PATH },
  { label: "React Native development", href: REACT_NATIVE_PATH },
  { label: "iOS app development", href: IOS_PATH },
  { label: "Android app development", href: ANDROID_PATH },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "AR and VR in mobile apps: a technical guide", href: "/blogs/ar-vr-in-mobile-apps" },
  { label: "Native or cross-platform? How to choose", href: "/blogs/native-or-cross-platform-app" },
  { label: "How to publish an app on both stores", href: "/blogs/how-to-publish-an-app" },
  { label: "Offline-first mobile apps", href: "/resources/software-engineering/offline-first-mobile/" },
  { label: "Testing mobile apps on real devices", href: "/resources/qa-testing/mobile-app-testing-devices/" },
  { label: "Third-party library risk", href: "/resources/security-compliance/third-party-dependency-risk/" },
  { label: "Progressive web apps", href: "/services/progressive-web-app-development/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const crossPlatformDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(CROSS_PLATFORM_DEVELOPMENT_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(CROSS_PLATFORM_DEVELOPMENT_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(CROSS_PLATFORM_DEVELOPMENT_PATH);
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
        name: "Cross-Platform App Development",
        alternateName: "Cross-platform mobile app development",
        serviceType: "Cross-platform app development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        isRelatedTo: { "@id": `${canonicalUrl(MOBILE_PATH)}#service` },
        areaServed: { "@type": "Country", name: "United States" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Cross-platform app development services",
          itemListElement: SERVICES.map((x) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: x.title, description: x.text },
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

/** One shared core, two platform parts, one backend. */
function SharedDiagram() {
  const box = (title: string, text: string, accent = false) => (
    <div className={`min-w-0 flex-1 rounded-xl border px-4 py-3 ${accent ? "border-cyan-300/40 bg-cyan-400/[0.07]" : "border-white/15 bg-black/50"}`}>
      <p className="text-sm font-medium text-white/90">{title}</p>
      <p className="mt-1 text-xs leading-relaxed text-white/65">{text}</p>
    </div>
  );
  const down = (label: string) => (
    <p className="flex items-center justify-center gap-2 py-2.5 text-xs text-cyan-200">
      <ArrowDown aria-hidden="true" className="h-4 w-4 shrink-0" />
      {label}
    </p>
  );
  return (
    <figure className="mt-10">
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 md:p-7">
        <div className="flex flex-col gap-3 md:flex-row">
          {box("iPhone app", "App Store build, Face ID, Apple Pay, iOS permissions")}
          {box("Android app", "Google Play build, fingerprint, Google Pay, Android permissions")}
        </div>
        {down("both use the same shared code")}
        {box("Shared code", "Order rules, data, sync and, with most frameworks, the screens", true)}
        {down("one API")}
        {box("Your backend", "Accounts, stock, payments and business systems")}
      </div>
      <figcaption className="mt-3 text-sm text-white/60">Example: an ordering app. The highlighted part is written once. The two parts at the top are not.</figcaption>
    </figure>
  );
}

export function CrossPlatformDevelopmentPage() {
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
                      <HoverPrefetchLink href={crumb.path} className="py-1.5 transition-colors hover:text-white">{crumb.name}</HoverPrefetchLink>
                      <ChevronRight aria-hidden="true" className="h-3 w-3 text-white/25" />
                    </>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className={s.eyebrow}>Shared code, native where it counts</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">{H1}</h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                Reach iPhone and Android users without building everything twice. We plan, design and build apps that share the
                code that can be shared, and use native code where your product needs it. You get help with the framework
                choice, the backend, testing on both platforms and the store release.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
                <a href="#estimate" className={s.ctaPrimary}>
                  {CTA_LABEL}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#frameworks" className={s.ctaSecondary}>Compare Frameworks</a>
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
            <HeroFormCard formId="cross_platform_development_hero" title="Tell us about your app" messageLabel="What should the app do?" messagePlaceholder="Who will use it? Do you already have an app, a website or a preferred framework?" />
          </div>
        </div>
      </section>

      {/* Body */}
      <div className={`${wrap} xl:grid xl:grid-cols-[minmax(0,1fr)_15rem] xl:gap-12`}>
        <aside className="hidden pt-20 xl:order-2 xl:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 [scrollbar-color:rgba(255,255,255,0.2)_transparent] [scrollbar-width:thin]">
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

          <Section id="overview">
            <Header id="overview-heading" copy={{ kicker: "Before you decide", title: "What cross-platform development means, and when it fits", lead: "Your customers see two normal apps, one in the App Store and one in Google Play. Behind them is one main codebase, plus small parts written for each platform." }} />
            <p className={note}>
              The benefit is less repeated work. A new feature is planned once, most of it is written once, and both groups of
              users can get it together. The trade-off is that you depend on a framework. It has to be learned, updated and
              sometimes worked around. That is good for many business apps, but not for all.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {FIT.map((p) => (
                <div key={p.title} className={`${s.cardBase} p-7`}>
                  <h3 className="text-lg font-medium tracking-tight">{p.title}</h3>
                  <Bullets items={p.items} className="mt-4 text-sm text-white/65" />
                </div>
              ))}
            </div>
            <p className={note}>
              Not sure that you need an app at all? Our <A href={MOBILE_PATH}>mobile app development</A> page compares apps,
              websites and ready-made products.
            </p>
          </Section>

          <Section id="services">
            <Header id="services-heading" copy={{ kicker: "What we deliver", title: "Our cross-platform app development services", lead: "Cross-platform mobile app development from the first idea to the store release. Take the complete project, or only the part you are missing." }} />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((x) => {
                const Icon = x.icon;
                return (
                  <li key={x.title} className={`${s.cardBase} p-6`}>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-sky-500/20 to-cyan-400/5 text-cyan-300">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-lg font-medium tracking-tight">{x.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">{x.text}</p>
                    {x.link && <p className="mt-3 text-sm"><A href={x.link.href}>{x.link.label}</A></p>}
                  </li>
                );
              })}
            </ul>
            <p className={note}>
              Do you have your own developers? We can also work beside them, through{" "}
              <A href="/services/it-staff-augmentation/">staff augmentation</A> or a{" "}
              <A href="/services/dedicated-development-teams/">dedicated development team</A>.
            </p>
          </Section>

          <Section id="shared-code">
            <Header id="shared-code-heading" copy={{ kicker: "What one codebase really means", title: "What iOS and Android can share, and what they cannot", lead: "“One codebase” does not mean zero platform work. This is the part to understand before you compare quotes." }} />
            <SharedDiagram />
            <Rows caption="Parts of a mobile app and whether iOS and Android can share them" head={["Part of the app", "Shared?", "What it means for you"]} rows={SHARED} />
            <p className={note}>
              Be careful with offers that promise a fixed percentage of shared code before anyone has seen your features. The
              number depends on them. Still deciding between shared and native? Read{" "}
              <A href="/compare/native-vs-hybrid-vs-cross-platform/">native, hybrid and cross-platform compared</A>.
            </p>
          </Section>

          <Section id="frameworks">
            <Header id="frameworks-heading" copy={{ kicker: "Technology choice", title: "Flutter, React Native, Kotlin Multiplatform or .NET MAUI?", lead: "All four can produce apps for both stores. They differ in how much is shared, how screens are made and which developers you need." }} />
            <h3 className="mt-10 text-xl font-medium tracking-tight">Where we would start looking</h3>
            <dl className="mt-6 divide-y divide-white/[0.07] rounded-2xl border border-white/10 bg-white/[0.02]">
              {CHOOSE.map(([name, text], i) => (
                <div key={i} className="grid gap-1 px-5 py-4 md:grid-cols-[17rem_minmax(0,1fr)] md:gap-6">
                  <dt className="text-sm font-medium text-white/90">{name}</dt>
                  <dd className="text-sm leading-relaxed text-white/65">{text}</dd>
                </div>
              ))}
            </dl>
            <p className={note}>
              Some suppliers offer a web app inside a native shell, for example with Ionic and Capacitor. That can suit a simple app
              made from an existing website. See <A href="/compare/native-vs-hybrid-vs-cross-platform/">native, hybrid and cross-platform compared</A>.
            </p>
            <h3 className="mt-14 text-xl font-medium tracking-tight">The four frameworks side by side</h3>
            <Rows fold="Full comparison table" first="md:w-[15%]" caption="Flutter, React Native, Kotlin Multiplatform and .NET MAUI compared" head={["Topic", "Flutter", "React Native", "Kotlin Multiplatform", ".NET MAUI"]} rows={FRAMEWORKS} />
            <p className={note}>
              No framework wins every project. The people who will maintain the app in three years often matter more than a
              technical detail. Our published cross-platform projects use React Native. We also offer Flutter
              development, and we assess Kotlin Multiplatform and .NET MAUI when your existing code or team points to them.
            </p>
            <InlineCta label={CTA_LABEL} text="Tell us your three most important features and what your team works with today. We will tell you which framework we would test first, and why." />
          </Section>

          <Section id="work">
            <Header id="work-heading" copy={{ kicker: "Our projects", title: "Cross-platform work you can read about", lead: "Two published projects with React Native on the mobile side." }} />
            <ul className="mt-12 grid gap-6 md:grid-cols-2">
              {WORK.map((w) => (
                <li key={w.href} className={`${s.cardBase} p-7`}>
                  <h3 className="text-lg font-medium tracking-tight"><A href={w.href}>{w.title}</A></h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{w.text}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">{w.lesson}</p>
                </li>
              ))}
            </ul>
            <p className={note}>We have not published a Flutter, Kotlin Multiplatform or .NET MAUI case study yet. Ask us about work that is close to yours.</p>
          </Section>

          <Section id="device-features">
            <Header id="device-features-heading" copy={{ kicker: "Native integrations", title: "Device features: what is shared and what needs native code", lead: "A plugin often does the job. Before we rely on one, we check who maintains it, whether it supports current iOS and Android versions, and what happens if it is abandoned." }} />
            <Rows fold="Seven common device features" caption="Device features in cross-platform apps: shared part and platform-specific part" head={["Feature", "Can usually be shared", "Needs work on each platform"]} rows={FEATURES} />
          </Section>

          <Section id="design">
            <Header id="design-heading" copy={{ kicker: "UI/UX design", title: "Cross-platform design that feels right on both phones", lead: "People do not compare your iPhone app with your Android app. They compare it with the other apps on their own phone." }} />
            <p className={note}>
              So we keep your brand, texts and main steps the same, and let each system keep its habits, such as how people go back,
              pick a date or share something. We write these differences down during design, because they are easy to forget when
              one set of screens is used for both. Tablets and foldable phones are planned at the same time: a list and its details can
              sit side by side, instead of one stretched phone screen.
            </p>
          </Section>

          <Section id="backend">
            <Header id="backend-heading" copy={{ kicker: "Backend, APIs and offline", title: "Backend, APIs and offline use for cross-platform apps", lead: "Sharing starts on the server. When prices, permissions and payment checks live there, both apps follow the same rules, and so does your website." }} />
            <Bullets
              items={[
                "Old versions stay on people’s phones, so the API must support them for a while",
                "Secret keys stay on the server, because the code of any app can be inspected",
                "If a request fails halfway, the app repeats it safely, without a second order or payment",
                "For offline work, the app saves changes first and sends them later, with an agreed rule for conflicts",
              ]}
              className="mt-8 max-w-3xl text-base text-white/65"
            />
            <p className={note}>
              Do you already have a system the app should use? We connect to it through an API, or build the missing part. See{" "}
              <A href="/web-development/backend-development">backend development</A>.
            </p>
          </Section>

          <Section id="testing">
            <Header id="testing-heading" copy={{ kicker: "Quality and security", title: "Shared code still needs testing on both platforms", lead: "The same line of code can meet a different keyboard, permission rule or battery limit. That is why we do not cut testing in half." }} />
            <Rows fold="What we test, and where" caption="Which tests are written once and which are done on both iOS and Android" head={["What we test", "Once or on both?", "How"]} rows={TESTING} />
            <h3 className="mt-12 text-xl font-medium tracking-tight">Security in a shared codebase</h3>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/65">
              A mistake in shared code affects both apps, and a fix reaches both too. Every plugin is code from someone else, so we
              keep the list short and up to date. Login tokens go into the protected storage of each system. For React Native,
              the <Ext href="https://reactnative.dev/docs/security">official security guide</Ext> warns against keeping them in normal app
              storage. Access rights are checked on the server.
            </p>
          </Section>

          <Section id="existing-app">
            <Header id="existing-app-heading" copy={{ kicker: "Migration", title: "Moving an existing app to shared code", lead: "You rarely need to stop and start again. The right route depends on what you have now." }} />
            <Rows fold="Five starting points and their routes" caption="Routes from an existing app to a cross-platform app" head={["What you have", "A sensible route", "Watch out for"]} rows={EXISTING} />
            <p className={note}>
              Migration is worth it when two versions cost you time in every release. If both apps are stable and change little,
              leaving them alone may be the better decision.
            </p>
          </Section>

          <Section id="company-size">
            <Header id="company-size-heading" copy={{ kicker: "Different needs", title: "Cross-platform apps for MVPs and for enterprises", lead: "The technology can be the same. The plan should not be." }} />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {COMPANY.map((c) => (
                <div key={c.title} className={`${s.cardBase} p-7`}>
                  <h3 className="text-lg font-medium tracking-tight">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{c.text}</p>
                  <Bullets items={c.items} className="mt-4 text-sm text-white/65" />
                  <p className="mt-4 text-sm"><A href={c.link.href}>{c.link.label}</A></p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="process">
            <Header id="process-heading" copy={{ kicker: "How we work", title: "Our cross-platform app development process", lead: "The most important step comes second: we choose the framework after we know the features, not before." }} />
            <ol className="mt-12 grid gap-x-10 gap-y-7 md:grid-cols-2">
              {PROCESS.map((p, i) => (
                <li key={p.title} className="flex gap-4 border-t border-white/10 pt-4">
                  <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-medium text-white/90">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/65">{p.text}</p>
                    <p className="mt-1 text-sm text-white/80"><span className="text-cyan-200/80">You get: </span>{p.get}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="example">
            <Header id="example-heading" copy={{ kicker: "Made-up example", title: "Example project: how we would plan a delivery app", lead: "Sarah owns a local flower shop. She wants customers to follow their orders, and drivers to work without paper lists." }} />
            <p className="mt-6 max-w-3xl rounded-xl border border-amber-200/25 bg-amber-200/[0.06] px-5 py-4 text-sm leading-relaxed text-amber-100">
              This is an example, not a client project. Sarah and her shop are made up, and the screens are concept designs. For
              real work, see <A href="#work">our projects</A>.
            </p>
            <ConceptScreens />
            <Rows fold="The plan for Sarah’s app" caption="Example plan for a made-up delivery app" head={["Decision", "What we would suggest"]} rows={EXAMPLE_PLAN} />
            <p className={note}>
              Your plan would look different. <A href="#estimate">Tell us about your app</A> and we will write one for it.
            </p>
          </Section>

          <Section id="release">
            <Header id="release-heading" copy={{ kicker: "Release and maintenance", title: "Two stores to satisfy, one framework to keep current", lead: "Apple and Google review the apps separately. One can be live while the other still waits, and neither approval can be guaranteed." }} />
            <p className={note}>
              So we plan the launch for two dates, not one. Each app needs its own listing, privacy answers and test account.
              Our <A href={`${IOS_PATH}#app-store`}>App Store</A> and <A href={`${ANDROID_PATH}#google-play`}>Google Play</A> checklists
              show what each store asks for, and our guide on{" "}
              <A href="/blogs/how-to-publish-an-app">how to publish an app</A> puts the whole release in order.
            </p>
            <h3 className="mt-12 text-xl font-medium tracking-tight">How often each framework needs attention</h3>
            <Rows caption="Framework support periods and what to plan" head={["Framework", "What its makers say", "What to plan"]} rows={UPKEEP} />
            <p className="mt-4 text-xs text-white/60">Checked on the official pages on December 30, 2026. These dates change.</p>
            <p className={note}>
              An app that nobody updates usually becomes harder to change. Small, regular upgrades are easier to plan and test than one
              large jump.
            </p>
          </Section>

          <Section id="why-us">
            <Header id="why-us-heading" copy={{ kicker: "Why ClickMasters", title: "Why choose ClickMasters as your cross-platform app development company", lead: "What you can hold us to." }} />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_US.map((w) => (
                <li key={w.title} className={`${s.cardBase} p-6`}>
                  <h3 className="text-lg font-medium tracking-tight">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{w.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="estimate">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300/80">
                  <span className="font-mono tracking-normal text-white/60">{String(TOC.findIndex((t) => t.id === "estimate") + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-cyan-300/40" />
                  Request a quote
                </p>
                <h2 id="estimate-heading" className={h2Class}>Request a cross-platform app development quote</h2>
                <p className={s.lead}>
                  Describe the app in a few sentences. We aim to reply within {REPLY_TIME_HOURS} hours with questions, then suggest a route and
                  prepare a free written quote with scope, milestones and an expected timeline.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">What affects your quote</h3>
                <Bullets items={SCOPE_DRIVERS} className="mt-3 text-sm text-white/65" />
                <p className="mt-6 text-sm text-white/60">Prefer another way to reach us? <A href="/contact">Contact us</A>.</p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm compact formId="cross_platform_development_project" messageLabel="What should the app do?" messagePlaceholder="Who will use it? Do you already have an app, a website or a preferred framework?" />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Cross-platform app development FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related mobile services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related services" items={RELATED_SERVICES} />
              <LinkList title="Guides and alternatives" items={RELATED_GUIDES} />
            </div>
            <Link href={PILLAR_PATH} className={`${s.cardBase} group mt-6 flex items-center justify-between gap-4 p-6`}>
              <span>
                <span className="block text-xs uppercase tracking-[0.3em] text-white/60">Part of our practice</span>
                <span className="mt-2 block text-xl font-medium tracking-tight group-hover:text-cyan-100">Mobile app development services overview</span>
                <span className="mt-1 block text-sm text-white/60">Compare every mobile service in one place.</span>
              </span>
              <Layers aria-hidden="true" className="h-6 w-6 shrink-0 text-cyan-300" />
            </Link>
          </Section>
        </div>
      </div>

      {/* Final CTA */}
      <section aria-labelledby="final-cta-heading" className={`${wrap} pb-28 pt-8`}>
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-[#08090b] px-8 py-16 text-center md:px-16 md:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(14,165,233,0.22),transparent_70%)]" />
          <div className="relative">
            <Layers aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">Find out what your two apps can share</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Send us your feature list, or a link to your current apps. We will point out what can be shared, what needs native
              work, and which framework we would test first.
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

// Android app development service page (/mobile-app-development/android-development).
// Part of the Mobile App Development practice; moved from
// /services/android-app-development (301 in next.config.ts).
// See docs/SEO-ANDROID-APP-DEVELOPMENT-2026-12.md.
//
// Keyword ownership:
// - this page: "Android app development company" (+ Android app development
//              services, custom Android app development, native Android app
//              development, Android application development).
// - /mobile-app-development/mobile-development: "mobile app development
//   company". /technologies/kotlin: "Kotlin development services".
// - /mobile-app-development/cross-platform-development, Flutter, React Native: shared
//   code terms.
//
// Claims policy: company figures from lib/company.ts; commitments from
// content/about.ts, app/about/page.tsx and content/services.ts only; no prices,
// durations, approval promises, Google partnership or device-coverage numbers.
// There is no published native Android case study: the page says so.
// Google rules were checked on the linked pages on 2026-12-30. Recheck PLAY,
// DISTRIBUTION and the target version at least twice a year.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowDown, ArrowRight, ChevronRight, CloudOff, Code2, Palette, Plug, RefreshCw, ScanBarcode, Smartphone, TestTube2, Wrench } from "lucide-react";
import { canonicalUrl } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { CLIENTS_LABEL, FOUNDED_YEAR, PROJECTS_LABEL, REPLY_TIME_HOURS } from "@/lib/company";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ContactForm } from "@/app/contact/contact-form";
import { OnThisPage, type TocItem } from "./OnThisPage";
import { Header as SectionHeader, InlineCta, Section, h2Class, wrap } from "./ServicePageParts";
import { A, Bullets, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const ANDROID_DEVELOPMENT_PATH = "/mobile-app-development/android-development";
const PILLAR_PATH = "/mobile-app-development";
const MOBILE_PATH = "/mobile-app-development/mobile-development";

const TITLE = "Android App Development Company for Business | ClickMasters";
const DESCRIPTION =
  "Android app development company for custom business apps: Kotlin development, integrations, device testing, Google Play launch and support. Get a free quote.";
const H1 = "Android App Development Company for Custom Business Apps";
const CTA_LABEL = "Discuss Your Android App";
const LAST_UPDATED = "2026-12-30";

const TOC: TocItem[] = [
  { id: "overview", label: "Do you need one?" },
  { id: "services", label: "Services" },
  { id: "app-types", label: "Apps we can build" },
  { id: "why-us", label: "Why ClickMasters" },
  { id: "approach", label: "Native or shared code" },
  { id: "compatibility", label: "Device compatibility" },
  { id: "technology", label: "Kotlin and Compose" },
  { id: "design", label: "Design" },
  { id: "architecture", label: "Architecture" },
  { id: "integration", label: "Integrations" },
  { id: "offline", label: "Offline work" },
  { id: "security", label: "Security and privacy" },
  { id: "testing", label: "Testing" },
  { id: "google-play", label: "Google Play" },
  { id: "process", label: "Process" },
  { id: "estimate", label: "Start a project" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Mobile App Development", path: PILLAR_PATH },
  { name: "Android App Development", path: ANDROID_DEVELOPMENT_PATH },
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
function Rows({ caption, head, rows }: { caption: string; head: string[]; rows: ReactNode[][] }) {
  const cell = "block px-5 py-1.5 text-left text-sm leading-relaxed md:table-cell md:py-4 md:align-top";
  return (
    <div className="mt-12 overflow-hidden rounded-2xl border border-white/10">
      <table role="table" className="block w-full border-collapse md:table">
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="hidden bg-white/[0.03] md:table-header-group">
          <tr role="row">
            {head.map((h) => (
              <th key={h} role="columnheader" scope="col" className="px-5 py-4 text-left text-xs font-medium uppercase tracking-[0.12em] text-white/60">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block divide-y divide-white/[0.07] md:table-row-group">
          {rows.map((r, i) => (
            <tr key={i} role="row" className="block py-3 md:table-row md:py-0">
              <th role="rowheader" scope="row" className={`${cell} font-medium text-white/90 md:w-1/4`}>{r[0]}</th>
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

const FIT: { title: string; items: string[] }[] = [
  {
    title: "A custom Android app makes sense when",
    items: [
      "Most of your customers or staff use Android phones or tablets",
      "Your way of working is too specific for a ready-made app",
      "People need barcode scanning, NFC, Bluetooth or company-owned devices",
      "Work must continue where the signal is weak",
      "The app has to share data with your current systems, and you want to own the code",
    ],
  },
  {
    title: "Another option may serve you better when",
    items: [
      "An existing product already does most of the job",
      "People need the service rarely, so a good website is enough",
      "You need iPhone and Android together, and one small team will maintain both",
      "There is no budget or person for updates after the launch",
    ],
  },
];

const SERVICES: { icon: typeof Smartphone; title: string; text: string; link?: LinkItem }[] = [
  { icon: Smartphone, title: "Custom Android app development", text: "A new native app for your customers, staff or partners, planned around the task they do most." },
  { icon: Code2, title: "Kotlin and Jetpack Compose development", text: "New apps and new screens in the language and toolkit that Google recommends for Android." },
  { icon: ScanBarcode, title: "Apps for company devices", text: "Tools for rugged phones, shared tablets and kiosks, including scanning and restricted single-app use. We plan the app to work with your device management (MDM) system and Android Enterprise." },
  { icon: Palette, title: "Android UI/UX design", text: "Prototypes and screens that follow Android habits and adapt to small phones, tablets and foldables.", link: { label: "UI/UX design", href: "/services/ui-ux-design/" } },
  { icon: Plug, title: "Backend and API integration", text: "Accounts, payments, maps, messages and your own business systems, connected through a secure server.", link: { label: "API development", href: "/web-development/api-development" } },
  { icon: CloudOff, title: "Offline work and sync", text: "Data stored on the device, sent later, with clear rules for changes that conflict." },
  { icon: RefreshCw, title: "Android app modernization", text: "Older Java apps and outdated screens moved to current technology step by step.", link: { label: "Application re-engineering", href: "/services/application-reengineering/" } },
  { icon: TestTube2, title: "Android app testing", text: "Automated and hands-on checks on an agreed list of Android versions and devices.", link: { label: "QA and software testing", href: "/services/qa-software-testing/" } },
  { icon: Wrench, title: "Google Play launch and maintenance", text: "Store preparation, yearly Google requirements, fixes and new features.", link: { label: "Maintenance and support", href: "/software-development/software-maintenance-support" } },
];

const APP_TYPES: ReactNode[][] = [
  [<>Business and <A key="p" href="/solutions/employee-portal/">employee apps</A></>, "Approve, report and look things up away from a desk", "Company sign-in, widgets, a separate work profile on personal phones"],
  [<A key="f" href="/solutions/field-service-management/">Field service</A>, "Finish a visit without paper or a second trip to the office", "Offline job lists, camera, signatures, location"],
  [<A key="l" href="/industries/logistics/">Logistics and delivery</A>, "Know where each parcel is and prove that it arrived", "Barcode scanning, location during a delivery, rugged devices"],
  [<A key="e" href="/web-development/ecommerce-development">Ecommerce</A>, "Make it quick for regular customers to order again", "Google Pay, order notifications, links that open the right product"],
  [<A key="o" href="/solutions/on-demand-delivery/">On-demand services</A>, "Match a request with a driver or provider", "Live map, notifications, separate customer and provider apps"],
  [<A key="b" href="/solutions/booking-system/">Booking</A>, "Let people reserve and change a time by themselves", "Calendar entries, reminders, deposits"],
  [<A key="d" href="/industries/education/">Education</A>, "Study on low-cost phones and shared tablets", "Downloads for offline use, large text, small app size"],
  ["Customer and productivity apps", "Keep a daily or weekly task in one place", "Widgets, sharing between apps, sync across devices"],
  [<A key="i" href="/mobile-app-development/iot-development">Apps for connected devices</A>, "Set up, control or read a machine or sensor", "Bluetooth, NFC, local Wi-Fi with permission"],
];

const WHY_US: { title: string; text: ReactNode }[] = [
  { title: `Software development since ${FOUNDED_YEAR}`, text: `${PROJECTS_LABEL} projects delivered for ${CLIENTS_LABEL} clients, including web, mobile and internal business software.` },
  { title: "Published mobile work", text: <>A <A href="/case-studies/logistics-fleet-management-platform/">driver app for a fleet platform</A> with routes, delivery confirmation and driving-hours logs. We also built a <A href="/case-studies/healthcare-telehealth-platform/">telehealth app</A>. Both use React Native. We have not yet published a case study for a fully native Android app, so ask us about work that is close to yours.</> },
  { title: "Milestones you approve", text: "The scope is split into milestones. You see working software on the way, not only at the end." },
  { title: "Your code and accounts", text: "IP is assigned to you on payment. The repository, the cloud and the Google Play account should belong to your company, with access given to us." },
  { title: "A handover you can use", text: "Documentation your next team can follow. After launch you can take over the work or keep us for maintenance." },
  { title: "Clear terms before you start", text: <>A free written quote with the scope and expected timeline, and an NDA if you need one. Our <A href="/about/security">security practices</A> are public.</> },
];

const APPROACH: ReactNode[][] = [
  ["What it is", "Built only for Android, with Google’s own tools", <>One main codebase for Android and iPhone, with <A key="fl" href="/mobile-app-development/flutter-app-development">Flutter</A> or <A key="rn" href="/mobile-app-development/react-native">React Native</A></>, "Web pages inside an app"],
  ["Android features", "Direct access, including new ones", "Common ones through plugins, special ones with some native code", "Limited to what the web view and plugins offer"],
  ["Shared work", "Usually only the backend is shared with an iPhone app. Kotlin Multiplatform can also share some business logic", "Much of the app is shared, but not all of it", "Most of the screens can be shared with a website"],
  ["Look", "Follows Android habits by default", "Can follow each platform or look the same on both", "Often feels like a website"],
  ["Upkeep", "One Android codebase", "One codebase, plus the framework and its plugins", "The website, plus a thin app around it"],
  ["Often fits", "Android-only users, hardware, company devices, heavy background work", "Both platforms at once, mostly forms, lists and payments", "Simple content with few device features"],
];

const COMPATIBILITY: ReactNode[][] = [
  ["Android version", "Older phones may never receive the newest version", "Choose the oldest version from your users’ data, then review it every year"],
  ["Manufacturer", "Each brand changes parts of Android, such as battery saving and settings", "Test on the brands your users have, above all if the app works in the background"],
  ["Screen size and density", "From small phones to desktop windows", "Layouts that react to the available space, not to a device name"],
  ["Tablets and foldables", <>By default, apps that target Android 16 <Ext key="o" href="https://developer.android.com/about/versions/16/behavior-changes-16#adaptive-layouts">can no longer lock the screen direction</Ext>{" "}on displays 600dp or wider. Games are exempt, and a temporary exception ends when an app targets Android 17</>, "Plan both directions, split screen and folding while the app is open"],
  ["Memory and speed", "Low-cost phones have less memory and slower storage", "Set limits for app size and start time, and measure on a slow phone"],
  ["Hardware", "Not every device has NFC, a good camera or Google services", "Offer another way, or tell Google Play which hardware is required"],
];

const DEVICE_STEPS = [
  "Start with facts: website or app statistics, or a list of company devices.",
  "Pick the most common phones, one low-cost phone and the oldest supported version.",
  "Add a tablet and a foldable if your users have them.",
  "Use emulators and hosted real devices for the wider range.",
  "Update the list every year, because phones and users change.",
];

const TECHNOLOGY: ReactNode[][] = [
  [<A key="k" href="/technologies/kotlin/">Kotlin</A>, <>Android has been <Ext key="kf" href="https://developer.android.com/kotlin/first">Kotlin-first</Ext>{" "}since 2019. Null safety catches many missing-value errors before release. Coroutines make it simpler to load data without freezing the screen</>, "New apps and new features"],
  ["Java", "Still supported. Kotlin and Java can call each other in the same app, so working Java code can stay. Compose screens need Kotlin", "Existing apps that work well"],
  ["Jetpack Compose", <>Google’s <Ext key="c" href="https://developer.android.com/compose">recommended toolkit</Ext>{" "}for screens. Developers describe what a screen shows in each state, and reuse the same parts</>, "New screens, and layouts for many sizes"],
  ["Android Views", <>The older way to build screens. It still works, and Google recommends <Ext key="m" href="https://developer.android.com/develop/ui/compose/migrate/strategy">moving to Compose step by step</Ext></>, "Existing screens that do their job"],
  ["Jetpack libraries", "Google’s tested parts for common work: ViewModel keeps screen data, Navigation connects screens, Room stores data, WorkManager runs reliable background tasks", "Almost every app. We use only the ones it needs"],
  ["Android Studio", "The main tool for writing, debugging, measuring and packaging the app", "Every project"],
];

const DESIGN: { title: string; text: ReactNode }[] = [
  { title: "Android habits, not iPhone habits", text: "Android has a system-wide back gesture or button. Sharing, notifications and settings also work differently. A copied iPhone design confuses people." },
  { title: "Material Design as a base", text: <>Google’s <Ext href="https://m3.material.io/">Material Design</Ext> gives tested buttons, menus and spacing. We adapt colors, type and shapes to your brand.</> },
  { title: "Easy to touch", text: <>Google’s quality guidelines ask for touch targets of <Ext href="https://developer.android.com/docs/quality-guidelines/core-app-quality">at least 48dp</Ext>. People with gloves may need more.</> },
  { title: "Readable for everyone", text: "Labels for TalkBack, good contrast and layouts that still work when the text size is increased." },
  { title: "Loading, empty and error screens", text: "On a slow phone, waiting is normal. The app shows progress, explains problems and keeps what the person typed." },
  { title: "Room to grow", text: "On a tablet, a list and its details can sit side by side. The same parts are used, only arranged differently." },
];

const INTEGRATIONS: ReactNode[][] = [
  ["Your website or backend", "The same account, prices and history in both", "Old app versions stay in use, so the API must keep supporting them"],
  [<><A key="c" href="/solutions/crm-development/">CRM</A>{" "}and <A key="e" href="/solutions/erp-development/">ERP</A></>, "Customers, stock and orders available on the move", "Send only the fields a role needs, not the complete record"],
  ["Payment provider", "Google Pay or cards for physical goods and services", <>The server confirms the payment. Digital content usually uses <Ext key="g" href="https://support.google.com/googleplay/android-developer/answer/9858738">Google Play’s billing system</Ext>. For US users, Google also has <Ext key="u" href="https://support.google.com/googleplay/android-developer/answer/15582165">programs for other payment systems</Ext>, with their own rules and fees</>],
  ["Sign-in", "Company login, passwords or passkeys", "Access must end on the server when someone leaves"],
  ["Cloud and other services", "Maps, files, messages and push notifications", "Decide what the app does when one of them is down"],
];

const BACKGROUND: ReactNode[][] = [
  ["Send saved work when the connection returns", <><Ext key="w" href="https://developer.android.com/develop/background-work/background-tasks/persistent">WorkManager</Ext>. The task survives a restart, but Android chooses the moment</>],
  ["Track a delivery the person has started", "A foreground service, with a visible notification while it runs"],
  ["Show a new order at once", "A high-priority push message from the server. It is usually fast, but not guaranteed, and newer Android versions ask the user to allow notifications"],
  ["Refresh a price while the screen is open", "Normal app code. No background tool is needed"],
];

const SECURITY: ReactNode[][] = [
  ["Separation from other apps", <>Each app runs in its own <Ext key="s" href="https://source.android.com/docs/security/app-sandbox">sandbox</Ext>. This protects its private files from other apps, but it does not correct mistakes in your own app</>],
  ["Permissions", <>Ask only for what a feature needs, at the moment it is used. After two refusals, Android <Ext key="p" href="https://developer.android.com/training/permissions/requesting">stops showing the question</Ext></>],
  ["Sign-in and sessions", "Short-lived tokens, a new check for risky actions and sign-out from the server"],
  ["Keys and stored data", <>Keep little on the device. Keys can be protected by the <Ext key="k" href="https://developer.android.com/privacy-and-security/keystore">Android Keystore</Ext>, which makes them hard to copy from the phone</>],
  ["Network", <>Encrypted connections only. Android 9 and later block unencrypted traffic by default for current apps, and a <Ext key="n" href="https://developer.android.com/privacy-and-security/security-config">security configuration</Ext>{" "}can apply the same rule on Android 7 and 8</>],
  ["Input and links", "Check data that comes from other apps, links, QR codes and the server"],
  ["Logs and reports", "No passwords, tokens or personal data in logs or crash reports"],
];

const TESTING: ReactNode[][] = [
  ["Unit tests", "Rules such as prices, limits and dates are correct"],
  ["Integration and API tests", "The app, its database and the server work together, also when the server is slow or returns an error"],
  ["UI and instrumented tests", "The main tasks work on an emulator or a real device, and can be repeated for every version"],
  ["Compatibility", "The agreed Android versions, brands and screen sizes, including rotation and split screen"],
  ["Accessibility", <>A <Ext key="a" href="https://developer.android.com/guide/topics/ui/accessibility/testing">mix of manual and automated checks</Ext>, including TalkBack and large text</>],
  ["Performance", <>Start time, memory and battery are <Ext key="p" href="https://developer.android.com/studio/profile">measured with Android Studio</Ext>{" "}on a slower phone</>],
  ["Regression and updates", "Old features still work, and people keep their data when they update"],
];

const DISTRIBUTION: ReactNode[][] = [
  ["Google Play, public", "Customers and the general public", "Google reviews the app. Most of this section applies"],
  [<Ext key="m" href="https://support.google.com/googleplay/work/answer/9146439">Managed Google Play, private</Ext>, "Your own organization, on managed devices", "Automatically approved for your organization. Some public rules, such as the Data safety form and the yearly target version, do not apply. It cannot become a public app later"],
  ["Direct installation or another store", "Special devices, or places without Google Play", <>You handle updates yourself. Google is also introducing <Ext key="v" href="https://developer.android.com/developer-verification">developer verification</Ext>: it started with participating stores in four countries on September 30, 2026, and will expand worldwide in 2027. Your company may need to verify its identity and register the app, so check this first</>],
];

const PLAY: ReactNode[][] = [
  ["Developer account", "In your company’s name. We work as invited users, so you keep control"],
  ["App bundle and signing", <>New apps use the <Ext key="b" href="https://developer.android.com/guide/app-bundle">Android App Bundle</Ext>. With Play App Signing, Google protects the signing key and <Ext key="k" href="https://support.google.com/googleplay/android-developer/answer/9842756">can reset a lost upload key</Ext></>],
  ["Store listing", "Name, descriptions, icon, feature graphic and screenshots, including tablet images if you support tablets"],
  ["App content", <>Privacy policy, content rating, target audience, ads and <Ext key="c" href="https://support.google.com/googleplay/android-developer/answer/9859455">login details for the reviewer</Ext></>],
  ["Data safety form", <><Ext key="d" href="https://support.google.com/googleplay/android-developer/answer/10787469">Required</Ext>, and it must also cover data collected by outside libraries</>],
  ["Account deletion", <>If people can create an account, they need a way to delete it <Ext key="a" href="https://support.google.com/googleplay/android-developer/answer/13327111">in the app and on the web</Ext></>],
  ["Age rules in US states", <>Some states have laws about the age of app users. Google provides <Ext key="g" href="https://support.google.com/googleplay/android-developer/answer/16569691">age signals</Ext>, but the duty stays with the app owner. Ask your legal adviser</>],
  ["Testing tracks", <>Internal, closed and open testing. Personal accounts created after November 13, 2023 need <Ext key="t" href="https://support.google.com/googleplay/android-developer/answer/14151465">a closed test first</Ext>. The rule names personal accounts only</>],
  ["Release", <>Reviews can take <Ext key="r" href="https://support.google.com/googleplay/android-developer/answer/9859751">up to seven days, or longer in exceptional cases</Ext>. Later updates can go to a <Ext key="s" href="https://support.google.com/googleplay/android-developer/answer/6346149">percentage of users</Ext>{" "}first</>],
  ["After release", <>Watch crashes, freezing and reviews by app version and device. Poor results can <Ext key="v" href="https://developer.android.com/google/play/vitals">make the app less visible</Ext>{" "}on Google Play. From February 15, 2027, high memory use can count too</>],
];

const PROCESS: { title: string; text: string; get: string }[] = [
  { title: "Requirements discovery", text: "Agree on the problem, the users and the limits.", get: "Written goals" },
  { title: "Business and user research", text: "See how the work is done today, and on which devices.", get: "User and device summary" },
  { title: "Feature planning", text: "Choose what the first version needs, and what can wait.", get: "Scope with milestones" },
  { title: "Technical architecture", text: "Decide the oldest Android version, offline rules and integrations.", get: "Architecture notes" },
  { title: "UI/UX design", text: "Try the main tasks as a prototype before coding.", get: "Prototype and screens" },
  { title: "Android development", text: "Build feature by feature, with versions you can install.", get: "Regular test builds" },
  { title: "Backend and API integration", text: "Connect real systems early, to find problems early.", get: "Working, documented API" },
  { title: "Testing", text: "Check each feature, then the complete app.", get: "Test results and open issues" },
  { title: "Device compatibility checks", text: "Run the agreed device list, from old to new.", get: "Device report" },
  { title: "Google Play preparation", text: "Listing, forms, signing and testing tracks.", get: "Submission ready for review" },
  { title: "Release", text: "Publish, watch the first days and react quickly.", get: "Live app" },
  { title: "Post-launch maintenance", text: "Fixes, new Android versions, Google deadlines and improvements.", get: "Maintenance plan or handover" },
];

const SCOPE_DRIVERS = [
  "Phones only, or also tablets, foldables and company devices",
  "The oldest Android version you need to support",
  "Offline work, scanning, Bluetooth, payments or live location",
  "The systems to connect and the quality of their APIs",
  "New app, or improvement of an existing one",
];

const FAQS = [
  { question: "How much does Android app development cost?", answer: "The main factors are the features, the systems to connect, offline work, the range of devices and the backend. [Contact us](/contact) for a free written quote, or read [what affects app cost](/cost/app-development-cost/)." },
  { question: "How long does it take to build an Android app?", answer: "It depends on the scope and on how quickly questions are answered. Hardware, old systems and offline sync add time. A first version with one main task can be ready much sooner than a complete product. Your quote includes milestones and an expected timeline." },
  { question: "How do I choose an Android app development company?", answer: "Ask which low-cost and older phones they test on, who will own the Google Play account and the signing key, and how they handle Google's yearly requirements. Then ask to see an app they built, and which parts of it are native Android." },
  { question: "Can an Android app still be developed in Java?", answer: "Yes. Java is still supported, and many good apps contain it. For a new app we suggest Kotlin, because Google designs its newer Android tools for Kotlin first. An existing Java app can add Kotlin little by little." },
  { question: "Is Jetpack Compose required for a new app?", answer: "No. It is Google's recommendation for new screens, not a rule for publishing. Older screens built with Views can stay, and both can be used in the same app." },
  { question: "Can one Android app support phones, tablets and foldables?", answer: "Yes, with one app and one Google Play listing. The layouts must adapt to the space, and someone has to test them on each type of device. That is extra work, so include it in the scope from the start." },
  { question: "Which Android version should our app support?", answer: "Use your own numbers where you have them. Supporting older versions reaches more people, but adds testing and limits some features. This is different from the target version, which Google Play raises regularly and which does not exclude older phones." },
  { question: "Can an Android app work without internet?", answer: "Yes, if it is planned from the start. The app stores what people need, saves their changes and sends them later. Some actions, such as taking a card payment, usually still need a connection." },
  { question: "Can you update an Android app that another company built?", answer: "Usually, if you have the source code and access to the Google Play account. We first check that the app can still be built, which Android version it targets and which libraries are out of date. Then we suggest what to repair, replace or leave." },
  { question: "Will Google Play approve our app?", answer: "Google decides, so nobody can promise it. A complete submission lowers the risk: accurate data forms, a working test login and only the permissions the app needs. If the app is rejected, we read the reason, correct it and submit again." },
  { question: "Do you also build iPhone apps?", answer: "Yes. See our [iOS app development services](/mobile-app-development/ios-development). If you need both platforms, compare the options on our [mobile app development page](/mobile-app-development/mobile-development#approach) first." },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "iOS app development", href: "/mobile-app-development/ios-development" },
  { label: "Cross-platform app development", href: "/mobile-app-development/cross-platform-development" },
  { label: "Wearable app development", href: "/services/wearable-app-development/" },
  { label: "Backend development", href: "/web-development/backend-development" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Mobile app security for iOS and Android", href: "/blogs/mobile-app-security-best-practices" },
  { label: "Native or cross-platform? How to choose", href: "/blogs/native-or-cross-platform-app" },
  { label: "How to publish an app on both stores", href: "/blogs/how-to-publish-an-app" },
  { label: "Offline-first mobile apps", href: "/resources/software-engineering/offline-first-mobile/" },
  { label: "Choosing devices for app testing", href: "/resources/qa-testing/mobile-app-testing-devices/" },
  { label: "Flutter or React Native", href: "/compare/flutter-vs-react-native/" },
  { label: "Modernizing older systems", href: "/blogs/how-to-modernize-legacy-systems" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const androidDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(ANDROID_DEVELOPMENT_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(ANDROID_DEVELOPMENT_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(ANDROID_DEVELOPMENT_PATH);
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
        name: "Android App Development",
        alternateName: "Android application development",
        serviceType: "Android app development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        isRelatedTo: { "@id": `${canonicalUrl(MOBILE_PATH)}#service` },
        areaServed: { "@type": "Country", name: "United States" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Android app development services",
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

/** One delivery scan, from the screen to the server and back. */
function LayersDiagram() {
  const box = "rounded-xl border px-4 py-3";
  const down = (label: string) => (
    <p className="flex items-center justify-center gap-2 py-2.5 text-xs text-cyan-200">
      <ArrowDown aria-hidden="true" className="h-4 w-4 shrink-0" />
      {label}
    </p>
  );
  const part = (title: string, text: string, accent = false) => (
    <div className={`${box} min-w-0 flex-1 ${accent ? "border-cyan-300/40 bg-cyan-400/[0.07]" : "border-white/15 bg-black/50"}`}>
      <p className="text-sm font-medium text-white/90">{title}</p>
      <p className="mt-1 text-xs leading-relaxed text-white/65">{text}</p>
    </div>
  );
  return (
    <figure className="mt-10">
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 md:p-7">
        {part("Screen (UI layer)", "The driver scans a parcel. The screen shows “saved” and has no other duties")}
        {down("passes the scan on")}
        {part("ViewModel", "Keeps what the screen shows, also when the phone is rotated")}
        {down("asks for the scan to be stored")}
        {part("Repository (data layer)", "The only place that decides where data comes from and where it goes", true)}
        {down("writes to the phone first, then sends")}
        <div className="flex flex-col gap-3 md:flex-row">
          {part("Database on the phone", "Keeps the scan safe without a signal")}
          {part("Your server", "Receives the scan later and ignores a repeat")}
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-white/60">Example: one parcel scan in a delivery app, from the screen to the server.</figcaption>
    </figure>
  );
}

export function AndroidDevelopmentPage() {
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
              <p className={s.eyebrow}>Native apps for phones, tablets and work devices</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">{H1}</h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                We design, build and maintain custom Android apps for customers, field teams, warehouses and company devices. A
                good app replaces paper, repeated typing and outdated software. It connects to the systems you already use, and
                it is tested on the kinds of phones your people really have.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
                <a href="#estimate" className={s.ctaPrimary}>
                  {CTA_LABEL}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#overview" className={s.ctaSecondary}>Do You Need an Android App?</a>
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
            <HeroFormCard formId="android_development_hero" title="Tell us about your Android app" messageLabel="What should the app do?" messagePlaceholder="Who will use it, and on which devices? Is there an existing app or system?" />
          </div>

          <aside aria-labelledby="next-steps-heading" className={`${s.cardBase} mt-12 p-7 md:p-8`}>
            <p id="next-steps-heading" className="text-lg font-medium tracking-tight">What happens after you get in touch</p>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                ["We read your message", `We aim to reply within ${REPLY_TIME_HOURS} hours, with questions about your users, their devices and existing systems.`],
                ["We suggest a route", "Native Android or another option, which devices to support, and what belongs in version one."],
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
            <Header id="overview-heading" copy={{ kicker: "Before you invest", title: "What is Android app development, and do you need it?", lead: "It means building an app that people install on Android phones, tablets and work devices. A native app uses Android’s own tools, so it can work closely with the device." }} />
            <p className={note}>
              In a business, the app is usually the visible part of a larger system. A warehouse worker scans a box, the app
              checks it, and a server updates the stock. The value comes from the whole chain: a screen that is quick to use,
              hardware that works, and data that arrives in the right place.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {FIT.map((p) => (
                <div key={p.title} className={`${s.cardBase} p-7`}>
                  <h3 className="text-lg font-medium tracking-tight">{p.title}</h3>
                  <Bullets items={p.items} className="mt-4 text-sm text-white/65" />
                </div>
              ))}
            </div>
          </Section>

          <Section id="services">
            <Header id="services-heading" copy={{ kicker: "What we do", title: "Our Android app development services", lead: "You can hire us as Android developers for the complete project, or for one part: design, integration, testing, or an app that needs attention." }} />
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
          </Section>

          <Section id="app-types">
            <Header id="app-types-heading" copy={{ kicker: "Types of apps", title: "Android applications we can develop", lead: "Examples of what Android application development is good for. They are not a list of finished projects." }} />
            <Rows caption="Types of Android applications, what users need and useful Android features" head={["Type of app", "What users need", "Useful Android features"]} rows={APP_TYPES} />
          </Section>

          <Section id="why-us">
            <Header id="why-us-heading" copy={{ kicker: "Why ClickMasters", title: "Why choose ClickMasters as your Android app development company", lead: "What you can expect from us, in writing, and what our mobile experience covers." }} />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_US.map((w) => (
                <li key={w.title} className={`${s.cardBase} p-6`}>
                  <h3 className="text-lg font-medium tracking-tight">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{w.text}</p>
                </li>
              ))}
            </ul>
            <InlineCta label={CTA_LABEL} text="Do you have an idea, a problem or an old app? Write a few lines, and we will reply with questions and a first opinion." />
          </Section>

          <Section id="approach">
            <Header id="approach-heading" copy={{ kicker: "Technology choice", title: "Native Android, cross-platform or hybrid?", lead: "Native development is not the best choice for every project. Start with your users and your hardest feature." }} />
            <Rows caption="Native Android, cross-platform and hybrid development compared" head={["Topic", "Native Android", "Cross-platform", "Hybrid (web-based)"]} rows={APPROACH} />
            <p className={note}>
              Building for iPhone too? Compare <A href="/mobile-app-development/cross-platform-development">cross-platform development</A>{" "}
              with two native apps before you decide. Our <A href="/mobile-app-development/mobile-development">mobile app development</A>{" "}
              page covers the wider choice.
            </p>
          </Section>

          <Section id="compatibility">
            <Header id="compatibility-heading" copy={{ kicker: "Device compatibility", title: "Making one app work across Android devices", lead: "Many companies make Android devices, at every price. An app that is perfect on the developer’s new phone can be slow or broken on your customer’s phone." }} />
            <Rows caption="Differences between Android devices and how to plan for them" head={["What differs", "Why it matters", "How we plan for it"]} rows={COMPATIBILITY} />
            <div className={`${s.cardBase} mt-10 p-7`}>
              <h3 className="text-lg font-medium tracking-tight">How to choose the test devices</h3>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-white/65 marker:text-cyan-300">
                {DEVICE_STEPS.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
              <p className="mt-4 text-sm leading-relaxed text-white/65">
                Nobody can test every Android device. A short list based on your real users finds more problems than a long list of popular models.
              </p>
            </div>
          </Section>

          <Section id="technology">
            <Header id="technology-heading" copy={{ kicker: "Technology", title: "Kotlin, Java, Compose or Views: what it means for you", lead: "These choices decide how easy the app is to change in three years, and how many developers can work on it." }} />
            <Rows caption="Android technologies, what they do and when they fit" head={["Technology", "What it is", "Where it fits"]} rows={TECHNOLOGY} />
          </Section>

          <Section id="design">
            <Header id="design-heading" copy={{ kicker: "UI/UX design", title: "Android app design for real use", lead: "Your app may be used in bright sunlight, with one hand, on a phone that is five years old." }} />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {DESIGN.map((d) => (
                <li key={d.title} className={`${s.cardBase} p-6`}>
                  <h3 className="text-lg font-medium tracking-tight">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{d.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="architecture">
            <Header id="architecture-heading" copy={{ kicker: "Architecture", title: "An app structure that is easy to change", lead: <>Google recommends <Ext href="https://developer.android.com/topic/architecture">at least two layers</Ext>: one for the screens and one for the data. Each part has one job.</> }} />
            <LayersDiagram />
            <p className={note}>
              Why does this matter to you? If you replace your stock system, most of the change stays in the data layer or on the server, so most screens can stay as they are.
              Business rules can be tested without opening the app. And a new developer can find the right place to make a
              change. Small apps need only a little of this structure, so we do not add layers without a reason.
            </p>
          </Section>

          <Section id="integration">
            <Header id="integration-heading" copy={{ kicker: "Backend and APIs", title: "Connecting your Android app to business systems", lead: "The app should not connect directly to your business database. An API in between checks who is asking and what they may see." }} />
            <Rows caption="Systems an Android app can connect to and what to plan" head={["System", "What people gain", "What to plan"]} rows={INTEGRATIONS} />
            <p className={note}>
              Mobile connections fail in the middle of a request. So the app repeats safely, the server recognizes a repeated
              request, and the person sees a clear message instead of an endless loading sign.
            </p>
          </Section>

          <Section id="offline">
            <Header id="offline-heading" copy={{ kicker: "Offline and background work", title: "Android apps that keep working without a signal", lead: "Useful for drivers, technicians, sales visits and warehouses. Not necessary for every app." }} />
            <p className={note}>
              Take a technician in a basement. The app already holds today’s jobs, saves photos and notes on the phone, and
              sends them later. The difficult part is conflict: the office moved the job while the technician was
              closing it. The simplest rule is that the last change wins. For bookings, stock or money, you may want the app to ask a
              person instead. We agree on these rules with you, because they are business decisions.
            </p>
            <h3 className="mt-12 text-xl font-medium tracking-tight">What can run in the background</h3>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/65">
              Android limits background work to save battery. Each kind of task needs the right method.
            </p>
            <Pairs label="Background tasks and the suitable Android method" rows={BACKGROUND} />
          </Section>

          <Section id="security">
            <Header id="security-heading" copy={{ kicker: "Security and privacy", title: "Android app security and user privacy", lead: "Android protects apps from each other. It does not make an app secure by itself. These points are the developer’s job." }} />
            <Pairs label="Android app security and privacy measures" rows={SECURITY} />
            <p className={note}>
              The most important checks happen on the server, because an app can be copied and changed. If you work with health,
              payment or children’s data, ask your legal adviser which rules apply before the design is final.
            </p>
          </Section>

          <Section id="testing">
            <Header id="testing-heading" copy={{ kicker: "Quality assurance", title: "How we test Android applications", lead: <>Emulators cover many screen sizes and versions quickly. Still, Google’s advice is to <Ext href="https://developer.android.com/studio/run/device">always test on a real device</Ext> before release.</> }} />
            <p className={note}>
              An emulator cannot show how a brand’s battery saving stops your sync, how a cheap camera reads a barcode, or how
              the app feels on a slow phone. One successful test on one phone proves only that the app works on that phone.
            </p>
            <Pairs label="Android app tests and what each one checks" rows={TESTING} />
          </Section>

          <Section id="google-play">
            <Header id="google-play-heading" copy={{ kicker: "Release", title: "Publishing on Google Play, or privately", lead: "First decide who should be able to install the app. The rules are not the same for each route." }} />
            <Rows caption="Ways to distribute an Android app" head={["Route", "Best for", "Good to know"]} rows={DISTRIBUTION} />
            <h3 className="mt-14 text-xl font-medium tracking-tight">What a Google Play release needs</h3>
            <Pairs label="What a Google Play release needs" rows={PLAY} />
            <div className={`${s.cardBase} mt-10 p-7`}>
              <h3 className="text-lg font-medium tracking-tight">Google raises its requirements regularly</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/65">
                Since August 31, 2026, new public phone and tablet apps, and updates to existing ones, must{" "}
                <Ext href="https://developer.android.com/google/play/requirements/target-sdk">target Android 16</Ext>. “Target” is
                a build setting: older phones can still run the app. Existing apps must target at least
                Android 15, or new users on newer Android versions can no longer find them. So plan some maintenance every year, even if you add nothing new.
              </p>
              <p className="mt-4 text-xs text-white/60">Checked on Google’s pages on December 30, 2026. These rules change.</p>
            </div>
          </Section>

          <Section id="process">
            <Header id="process-heading" copy={{ kicker: "How we work", title: "Our Android app development process", lead: "Twelve stages, each with a result you can see. In small projects, some of them are combined." }} />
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

          <Section id="estimate">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300/80">
                  <span className="font-mono tracking-normal text-white/60">{String(TOC.findIndex((t) => t.id === "estimate") + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-cyan-300/40" />
                  Start a project
                </p>
                <h2 id="estimate-heading" className={h2Class}>Tell us about your Android app</h2>
                <p className={s.lead}>
                  A few sentences are enough: the task, the users and any app or system you already have. We aim to reply within {REPLY_TIME_HOURS} hours with
                  questions and the next step towards a free written quote.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">What affects your quote</h3>
                <Bullets items={SCOPE_DRIVERS} className="mt-3 text-sm text-white/65" />
                <p className="mt-6 text-sm text-white/60">Prefer another way to reach us? <A href="/contact">Contact us</A>.</p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm compact formId="android_development_project" messageLabel="What should the app do?" messagePlaceholder="Who will use it, and on which devices? Is there an existing app or system?" />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Android app development FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related mobile services and guides" }} />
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
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">Plan your Android app with us</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Tell us who will use the app, on which devices, and what slows them down today. Add the systems it must connect to, or
              the problems with your current app. We will suggest a first step.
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

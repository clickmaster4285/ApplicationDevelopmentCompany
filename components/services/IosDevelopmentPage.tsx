// iOS app development service page (/mobile-app-development/ios-development).
// Part of the Mobile App Development practice; moved from
// /services/ios-app-development (301 in next.config.ts).
// See docs/SEO-IOS-APP-DEVELOPMENT-2026-12.md.
//
// Keyword ownership:
// - this page: "iOS app development services" (+ custom iOS app development,
//              iPhone app development services, iPad app development, native
//              iOS app development, SwiftUI vs UIKit).
// - /mobile-app-development/mobile-development: "mobile app development
//   company", native vs cross-platform, comparing both stores.
// - /technologies/swift: "Swift development".
//
// Claims policy: company figures from lib/company.ts; commitments from
// content/about.ts and app/about/page.tsx only; no prices, durations, approval
// rates, Apple partnership or certification claims. There is no published
// native iOS case study: the page says so.
// Apple rules were checked on the linked Apple pages on 2026-12-30. Recheck
// SUBMISSION and the April 2027 requirement at least twice a year.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, BellRing, Building2, ChevronRight, Database, Palette, Plug, RefreshCw, Smartphone, Tablet, Wrench } from "lucide-react";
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

export const IOS_DEVELOPMENT_PATH = "/mobile-app-development/ios-development";
const PILLAR_PATH = "/mobile-app-development";
const MOBILE_PATH = "/mobile-app-development/mobile-development";

const TITLE = "iOS App Development Services for Business | ClickMasters";
const DESCRIPTION =
  "Custom iOS app development services for iPhone and iPad: design, Swift development, integrations, testing, App Store release and updates. Get a free quote.";
const H1 = "Custom iOS App Development Services for Business";
const CTA_LABEL = "Discuss Your iOS App";
const LAST_UPDATED = "2026-12-30";

const TOC: TocItem[] = [
  { id: "overview", label: "Is a native app right?" },
  { id: "services", label: "Services" },
  { id: "app-types", label: "Apps we can build" },
  { id: "why-us", label: "Why ClickMasters" },
  { id: "technology", label: "SwiftUI and UIKit" },
  { id: "devices", label: "iPhone and iPad" },
  { id: "design", label: "Design" },
  { id: "integration", label: "Integrations" },
  { id: "security", label: "Security and privacy" },
  { id: "process", label: "Process" },
  { id: "testing", label: "Testing" },
  { id: "distribution", label: "Public or private app" },
  { id: "app-store", label: "App Store submission" },
  { id: "existing-app", label: "Existing iOS apps" },
  { id: "estimate", label: "Start a project" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Mobile App Development", path: PILLAR_PATH },
  { name: "iOS App Development", path: IOS_DEVELOPMENT_PATH },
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
    title: "A custom iOS app makes sense when",
    items: [
      "Your customers or staff mainly use iPhone or iPad",
      "Your way of working does not fit a ready-made product",
      "The app needs Face ID, Apple Pay, Bluetooth, the camera, widgets or offline work",
      "It has to share data with systems you already run",
      "You want to own the code and decide what changes next",
    ],
  },
  {
    title: "Look at another option first when",
    items: [
      "A standard product already covers most of your needs",
      "People will use it once or twice, so a good website is enough",
      "You need Android in the same release and have one small team",
      "Nobody will be responsible for updates after launch",
    ],
  },
];

const SERVICES: { icon: typeof Smartphone; title: string; text: string; link?: LinkItem }[] = [
  { icon: Smartphone, title: "iPhone app development services", text: "A new app planned around one main task, such as placing an order, checking a job or approving a request." },
  { icon: Tablet, title: "iPad app development", text: "Apps that use the larger screen: a list beside its details, forms next to photos, or a catalog on a sales visit." },
  { icon: Building2, title: "Business and enterprise iOS apps", text: "Tools for employees or partners, with company sign-in, user roles and private distribution." },
  { icon: Palette, title: "iOS UI/UX design", text: "Screens, prototypes and a set of reusable components, designed for Apple’s conventions and your brand.", link: { label: "UI/UX design", href: "/services/ui-ux-design/" } },
  { icon: Plug, title: "Backend and API integration", text: "The server behind the app, or a secure connection to the one you have, including payment, map and login services.", link: { label: "Backend development", href: "/web-development/backend-development" } },
  { icon: BellRing, title: "Notifications, widgets and Live Activities", text: "Timely information outside the app, such as an order status on the Lock Screen." },
  { icon: Database, title: "Offline data and sync", text: "Work saved on the device and sent when the connection returns, with clear rules for conflicting changes." },
  { icon: RefreshCw, title: "Modernizing older iOS apps", text: "Moving Objective-C or outdated screens to current technology in steps, while the app stays in use." },
  { icon: Wrench, title: "iOS app maintenance", text: "Updates for new iOS versions, devices and Apple deadlines, plus fixes and improvements.", link: { label: "Maintenance and support", href: "/software-development/software-maintenance-support" } },
];

const APP_TYPES: { name: ReactNode; purpose: string; functions: string }[] = [
  { name: "Business and productivity", purpose: "Give people the tasks they need away from a desk", functions: "Approvals, reports, document scanning, reminders" },
  { name: <A key="f" href="/solutions/field-service-management/">Field and enterprise</A>, purpose: "Replace paper and calls for staff on site", functions: "Job lists, photos, signatures, offline forms, barcode scanning" },
  { name: "Customer apps", purpose: "Give regular customers a quicker way to deal with you", functions: "Account, order history, support chat, loyalty card in Wallet" },
  { name: <A key="e" href="/web-development/ecommerce-development">Ecommerce</A>, purpose: "Make repeat buying easier", functions: "Saved cart, Apple Pay, order tracking, stock from your store" },
  { name: <A key="b" href="/solutions/booking-system/">Booking and reservations</A>, purpose: "Fill free times without phone calls", functions: "Live availability, deposits, calendar entries, reminders" },
  { name: <A key="d" href="/solutions/on-demand-delivery/">On-demand services</A>, purpose: "Connect a request with the nearest provider", functions: "Location, live status, payment, ratings, provider app" },
  { name: <A key="ed" href="/industries/education/">Education</A>, purpose: "Let people learn in short sessions", functions: "Lessons for offline use, quizzes, progress, Apple Pencil notes" },
  { name: <A key="h" href="/industries/healthcare/">Healthcare</A>, purpose: "Support patients or care teams between visits", functions: "Appointments, secure messages, Health data shared with permission. Legal review comes first" },
];

const WHY_US: { title: string; text: ReactNode }[] = [
  { title: `Software development since ${FOUNDED_YEAR}`, text: `${PROJECTS_LABEL} projects for ${CLIENTS_LABEL} clients across web, mobile and business systems.` },
  { title: "The app and the systems behind it", text: "Many iOS projects depend on a server and other software. We build both sides, so you deal with one team." },
  { title: "You own the result", text: "IP is assigned to you on payment. The code, the cloud and the Apple developer account should be in your name, with access given to us." },
  { title: "Clear terms before you start", text: "A free written quote with what is included, the milestones and the expected timeline. An NDA if you need one." },
  { title: "Open about security", text: <>Read our <A href="/about/security">security practices</A>, or send us your own security questionnaire.</> },
  { title: "Published mobile work", text: <>See the <A href="/case-studies/logistics-fleet-management-platform/">driver app for a fleet platform</A> and the <A href="/case-studies/healthcare-telehealth-platform/">telehealth app</A>, both built with React Native. We have not yet published a case study for a fully native iOS app, so ask us about experience that matches your project.</> },
];

const UI_CHOICE: ReactNode[][] = [
  ["What it is", <>Apple’s newer way to build screens, and its <Ext key="a" href="https://developer.apple.com/documentation/technologyoverviews/apps">recommended technology</Ext>{" "}for apps on all Apple platforms</>, <>The established framework for iPhone and iPad. <Ext key="b" href="https://developer.apple.com/documentation/uikit">It works together with SwiftUI</Ext></>],
  ["Often a good choice for", "New apps, forms, lists, widgets and screens that must adapt to many sizes", "Large existing apps, and screens that need very detailed control"],
  ["What to check", "A feature you want may need a newer iOS version than your users have", "More code for the same screen, and more manual work for different sizes"],
  ["Effect on your business", "Less code to maintain for common screens", "Years of working code can stay, instead of being rebuilt"],
];

const TOOLS: ReactNode[][] = [
  [<A key="s" href="/technologies/swift/">Swift</A>, <>Apple’s main programming language. Swift files can <Ext key="x" href="https://developer.apple.com/swift/">work in the same project as Objective-C</Ext>, so an older app can move across one part at a time</>],
  ["Xcode", "Apple’s tool for building, testing and uploading the app. The version matters, because Apple sets a minimum for the App Store"],
  ["Apple frameworks", "Ready-made parts for maps, payments, health data, Bluetooth, widgets and Siri. Using them usually means fewer outside libraries to maintain"],
  ["Data on the device", <>For new apps, <Ext key="d" href="https://developer.apple.com/documentation/swiftdata">SwiftData</Ext>{" "}is one option. It needs iOS 17 or later. Core Data and SQLite cover older versions</>],
  ["Testing tools", <><Ext key="t" href="https://developer.apple.com/documentation/xcode/testing">Swift Testing and XCTest</Ext>{" "}check the logic, the screens and the speed automatically</>],
];

const DEVICE_FEATURES: ReactNode[][] = [
  ["Face ID and Touch ID", "Quick, safe return to the app", <>The app <Ext key="l" href="https://developer.apple.com/documentation/localauthentication">never sees the face or fingerprint</Ext>, only a yes or no</>],
  ["Apple Pay", "Faster checkout for physical goods and services", <>Digital content usually needs <Ext key="i" href="https://developer.apple.com/app-store/review/guidelines/">Apple’s in-app purchase</Ext>. The rules differ by country. Apps on the US App Store may also link to other ways to pay</>],
  ["Widgets and Live Activities", "A delivery or job status without opening the app", "Live Activities need iOS 16.1 or later, and suit short events"],
  ["Siri, Spotlight and Shortcuts", "People reach a task by voice or search", "Each action must be described to the system, so choose a few useful ones"],
  ["Camera, location and Bluetooth", "Scans, visits, meters and other equipment", "The person can refuse, so every screen needs a plan for “no”"],
  ["On-device AI and AR", <>Recognize text or objects, or show a product in a real room. See <A key="ai" href="/services/ai-application-development">AI</A> and <A key="ar" href="/mobile-app-development/ar-vr-development">AR and VR development</A></>, "Support depends on the device, so the app needs a simpler path for older ones"],
  ["Work in the background", "Uploads finish after the app is closed", "iOS decides when background work runs. Do not promise exact times"],
];

const DESIGN: { title: string; text: ReactNode }[] = [
  { title: "Navigation people know", text: "Tab bars, back gestures and share sheets work as they do in Apple’s own apps. We change a pattern only when there is a good reason." },
  { title: "Comfortable touch", text: <>Apple’s <Ext href="https://developer.apple.com/design/human-interface-guidelines/accessibility">default control size</Ext> is 44 by 44 points. Main actions sit where a thumb can reach them.</> },
  { title: "Text people can read", text: <>Apple’s default text size is <Ext href="https://developer.apple.com/design/human-interface-guidelines/typography">17 points</Ext>. Layouts must also work when someone chooses a larger size in Settings.</> },
  { title: "Accessibility from the first screen", text: "Labels for VoiceOver, strong contrast and no meaning carried by color alone. Adding this later costs more work." },
  { title: "Feedback after every tap", text: "The person sees that a request is saved, still sending or failed. A silent screen makes people tap twice." },
  { title: "Empty and error screens", text: "A new account has no orders yet. A connection can fail. Both screens should say what happened and what to do next." },
];

const INTEGRATIONS: ReactNode[][] = [
  ["Your website or backend", "Same account, prices and orders in both places", "Can the current API serve an app, or was it made only for web pages?"],
  [<A key="c" href="/solutions/crm-development/">CRM</A>, "Customer notes and visits updated from the phone", "Who may see which customers, and what may stay on the device?"],
  [<A key="e" href="/solutions/erp-development/">ERP</A>, "Stock, invoices and work orders", "Is it fast enough for a phone, or does it need a layer in between?"],
  ["Payment service", "Apple Pay and cards", "Which system confirms the payment and handles refunds?"],
  ["Login provider", <>Company single sign-on, or Sign in with Apple. If you offer Google or Facebook login, Apple <Ext key="g" href="https://developer.apple.com/app-store/review/guidelines/">usually requires</Ext>{" "}a privacy-focused option too</>, "What happens on the device when an employee leaves?"],
  ["Notifications", <>Your server sends them through <Ext key="n" href="https://developer.apple.com/documentation/usernotifications/registering-your-app-with-apns">Apple’s push service</Ext></>, "Which events deserve one, and who writes the text?"],
];

const SECURITY: ReactNode[][] = [
  ["Sign-in and sessions", "Short sessions for sensitive apps, Face ID to return, and a server that can end access at once"],
  ["Passwords, tokens and keys", <>Stored in the <Ext key="k" href="https://developer.apple.com/documentation/security/storing-keys-in-the-keychain">Keychain</Ext>, which Apple calls the best place for small secrets. Never in settings files or logs</>],
  ["Files on the device", <>iOS encrypts files when a passcode is set. By default they <Ext key="p" href="https://developer.apple.com/documentation/uikit/encrypting-your-app-s-files">stay readable after the first unlock</Ext>{" "}until the phone restarts, so sensitive files need a stricter setting</>],
  ["Network traffic", <>Apple’s <Ext key="n" href="https://developer.apple.com/documentation/security/preventing-insecure-network-connections">App Transport Security</Ext>{" "}blocks weak connections by default. We look for exceptions that older apps have added</>],
  ["Permissions", <>iOS <Ext key="r" href="https://developer.apple.com/documentation/uikit/requesting-access-to-protected-resources">usually shows its question only the first time</Ext>. After a refusal, the person must change it in Settings. So the app should ask when the feature is needed, with a clear reason</>],
  ["Outside libraries", <>You are <Ext key="s" href="https://developer.apple.com/support/third-party-SDK-requirements/">responsible for the code they add</Ext>, including the data they collect. We keep the list short and documented</>],
  ["Tracking", <>Following people across other companies’ apps or websites needs <Ext key="t" href="https://developer.apple.com/support/user-privacy-and-data-use/">their permission</Ext>. Many business apps do not need it at all</>],
];

const PROCESS: { title: string; text: string }[] = [
  { title: "Requirements discovery", text: "Agree on the problem, the people involved and what a good result looks like." },
  { title: "Business and user research", text: "Learn how the task is done today, on which devices and in what conditions." },
  { title: "Scope definition", text: "Separate what the first version needs from what can wait, and write both down." },
  { title: "Technical planning", text: "Check the risky parts early: old systems, special hardware, Apple’s rules for your type of app." },
  { title: "UI/UX design", text: "Turn the main tasks into a prototype you can hold, then into finished screens." },
  { title: "Architecture planning", text: "Decide the lowest iOS version, SwiftUI or UIKit, offline rules and how data is kept apart from the screens." },
  { title: "iOS development", text: "Build one complete feature at a time, so there is always something real to try." },
  { title: "Backend and API integration", text: "Connect to real systems early, because this is where many surprises appear." },
  { title: "Testing", text: "Check every feature as it is finished, and the whole app before release." },
  { title: "Device compatibility checks", text: "Try the smallest and largest screens, iPad if supported, and the oldest iOS version agreed." },
  { title: "App Store preparation", text: "Prepare the listing, privacy answers, signing and notes for the reviewer." },
  { title: "Deployment and maintenance", text: "Release, watch for crashes and keep the app ready for the next iOS version." },
];

const TESTING: ReactNode[][] = [
  ["Function", "Every task works, including the unusual paths such as a canceled payment"],
  ["Screens", "Large text, dark mode, rotation, long names and other languages do not break the layout"],
  ["Devices and iOS versions", "The agreed list of iPhones and iPads, from the oldest supported version to the newest"],
  ["API and errors", "Slow answers, wrong answers and no answer are handled without losing work"],
  ["Speed and battery", <>Launch time, memory and network use are <Ext key="p" href="https://developer.apple.com/documentation/xcode/improving-your-app-s-performance">measured, then improved</Ext>, not guessed</>],
  ["Accessibility", <>Apple’s <Ext key="a" href="https://developer.apple.com/documentation/accessibility/performing-accessibility-audits-for-your-app">Accessibility Inspector</Ext>{" "}finds common problems. A person using VoiceOver finds the rest</>],
  ["Security", "Stored data, permissions and access rules are checked against the scope"],
  ["Regression", "Automated tests repeat the important checks, so a new feature does not break an old one"],
];

const DISTRIBUTION: ReactNode[][] = [
  ["Public App Store", "Customers and the general public", "Anyone can find it", "Yes"],
  [<Ext key="u" href="https://developer.apple.com/support/unlisted-app-distribution/">Unlisted App Store app</Ext>, "Partners, franchises or part-time staff using their own phones", "Only people with the link. Anyone who has the link can open it, so the app needs its own login", "Yes, and Apple must approve a separate request"],
  [<Ext key="c" href="https://developer.apple.com/custom-apps/">Custom app through Apple Business</Ext>, "Your organization, or named client organizations", "Only the organizations you choose. They hand it to staff through device management or redemption codes", "Yes. Supply sample data and a login"],
  [<Ext key="e" href="https://developer.apple.com/programs/enterprise/">Apple Developer Enterprise Program</Ext>, "Internal apps for special cases the other routes cannot cover", "Employees only. You need at least 100 employees, and Apple decides who may join", "No App Store review, but Apple checks your organization"],
  [<Ext key="t" href="https://developer.apple.com/testflight/">TestFlight</Ext>, "Testers, before a release", "Invited people or a link. For testing, not for permanent use", "For outside testers"],
];

const SUBMISSION: ReactNode[][] = [
  ["Developer account", "Opened in your organization’s name. Someone in your company should hold the main role, because that person accepts Apple’s agreements. Companies need a D-U-N-S Number, a free business identifier, so apply early"],
  ["Signing", "Certificates and profiles prove who made the app. They belong to your account, and we document how they are managed"],
  ["Listing", "Name, description, keywords, category, icon and screenshots for each device type you support"],
  ["Age rating", "A questionnaire about the content and functions of the app"],
  ["Age rules in US states", <>Some states have laws about the age of app users. <Ext key="g" href="https://developer.apple.com/support/age-assurance/">Apple provides tools</Ext>{" "}for this. Ask your legal adviser whether they apply to your app</>],
  ["Privacy", <>A privacy policy and <Ext key="p" href="https://developer.apple.com/app-store/app-privacy-details/">privacy details</Ext>, including what outside libraries collect</>],
  ["Account deletion", <>If people can create an account in the app, they must be able to <Ext key="d" href="https://developer.apple.com/support/offering-account-deletion-in-your-app/">delete it there</Ext></>],
  ["Accessibility information", <>You can show which <Ext key="x" href="https://developer.apple.com/help/app-store-connect/manage-app-accessibility/overview-of-accessibility-nutrition-labels">accessibility features</Ext>{" "}the app supports. We only declare what has been tested</>],
  ["Notes for the reviewer", "A working login, sample data and an explanation of anything that is not obvious"],
];

const TAKEOVER = [
  "The full source code, with its history if possible",
  "Access to your Apple developer account",
  "A list of the servers and services the app uses",
  "Crash reports and recent App Store reviews",
  "Old documents, even if they are out of date",
];

const SCOPE_DRIVERS = [
  "iPhone only, or iPhone and iPad",
  "The oldest iOS version you need to support",
  "Offline use, payments, hardware or live updates",
  "The systems to connect and the quality of their APIs",
  "New app, or improvement of an existing one",
];

const FAQS = [
  { question: "What is included in iOS app development services?", answer: "Usually planning, design, programming, a backend or integrations, testing, App Store submission and maintenance. You can also ask for one part, such as a review of an existing app. Your quote lists what is included and what is not." },
  { question: "How much does it cost to build an iOS app?", answer: "It depends on the number of features, the systems to connect, offline work, iPad support and security needs. A backend can be as much work as the app itself. [Contact us](/contact) for a free written quote, or read about [what affects app cost](/cost/app-development-cost/)." },
  { question: "How long does it take to build an iOS app?", answer: "There is no honest standard answer. Connections to older systems, offline work, iPad layouts and slow decisions all add time. A first version with one main task is ready sooner than a full product. Your written quote includes the milestones and an expected timeline." },
  { question: "How do I choose an iOS app development company?", answer: "Ask who will own the code and the Apple account, which real devices they test on, and how they handle a rejected app. Ask to use an app they built. Then ask what happens after launch, because Apple changes its requirements every year." },
  { question: "Is SwiftUI or UIKit better for my app?", answer: "For most new business apps, SwiftUI is a sensible start. UIKit is a good reason to stay when you have a large working app or need very detailed control of a screen. One app can use both, so it is not a final decision." },
  { question: "Can one app support both iPhone and iPad?", answer: "Yes. It can be a single app with one App Store listing. The iPad version needs its own layout decisions and testing, so it adds work. If few of your users have an iPad, it can wait for a later version." },
  { question: "Which iOS version should my app support?", answer: "Look at the devices your users really have. An older minimum version reaches more people, but it rules out some newer features and adds testing. Apple sets a lower limit too, and it will be iOS 15 from April 2027." },
  { question: "Can the app use our existing backend?", answer: "Often, yes. We check whether it has an API, how it handles login and how it behaves on a slow connection. If it was made only for web pages, we may suggest a small extra layer instead of replacing it." },
  { question: "Can we have an iOS app that is not public?", answer: "Yes. Apple offers unlisted apps, custom apps for chosen organizations and, in special cases, an enterprise program. Which one fits depends on who the users are and who owns the phones." },
  { question: "How long does Apple's review take?", answer: "Apple says that it [typically reviews 90% of submissions in less than 48 hours](https://developer.apple.com/distribute/app-review/). A rejection or a question from the reviewer adds time, so do not announce a launch date before approval." },
  { question: "Do you also build the Android version?", answer: "Yes. If you need both, compare two native apps with one shared codebase before you start. Our [mobile app development page](/mobile-app-development/mobile-development#approach) explains the difference." },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Android app development", href: "/mobile-app-development/android-development" },
  { label: "Cross-platform app development", href: "/mobile-app-development/cross-platform-development" },
  { label: "Wearable app development", href: "/services/wearable-app-development/" },
  { label: "QA and software testing", href: "/services/qa-software-testing/" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Mobile app security for iOS and Android", href: "/blogs/mobile-app-security-best-practices" },
  { label: "Native or cross-platform? How to choose", href: "/blogs/native-or-cross-platform-app" },
  { label: "How to publish an app on both stores", href: "/blogs/how-to-publish-an-app" },
  { label: "Offline-first mobile apps", href: "/resources/software-engineering/offline-first-mobile/" },
  { label: "Choosing devices for app testing", href: "/resources/qa-testing/mobile-app-testing-devices/" },
  { label: "Native, hybrid or cross-platform", href: "/compare/native-vs-hybrid-vs-cross-platform/" },
  { label: "Accessibility for business apps", href: "/resources/ui-ux-design/accessibility-wcag-business-apps/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const iosDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(IOS_DEVELOPMENT_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(IOS_DEVELOPMENT_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(IOS_DEVELOPMENT_PATH);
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
        name: "iOS App Development",
        alternateName: "iPhone and iPad app development",
        serviceType: "iOS app development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        isRelatedTo: { "@id": `${canonicalUrl(MOBILE_PATH)}#service` },
        areaServed: { "@type": "Country", name: "United States" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "iOS app development services",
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

/** The same job list on two devices: one column on iPhone, two on iPad. */
function DeviceLayouts() {
  const job = (name: string, active = false) => (
    <span key={name} className={`block rounded-md border px-2.5 py-1.5 text-xs ${active ? "border-cyan-300/50 bg-cyan-400/10 text-cyan-100" : "border-white/10 text-white/65"}`}>{name}</span>
  );
  const jobs = [job("Job 1: boiler check", true), job("Job 2: leak"), job("Job 3: new meter")];
  return (
    <figure className="mt-10">
      <div role="img" aria-label="The same job list on two devices. On iPhone, the list fills the screen and a tap opens the job. On iPad, the list stays on the left and the job details show on the right." className="flex flex-col items-center gap-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:flex-row md:items-end md:justify-center md:p-8">
        <div className="w-40 rounded-[1.6rem] border border-white/20 bg-black p-3 pb-10">
          <span className="mb-3 block text-xs font-medium text-white/85">Today’s jobs</span>
          <span className="block space-y-2">{jobs}</span>
        </div>
        <div className="grid w-full max-w-md grid-cols-[2fr_3fr] gap-3 rounded-[1.2rem] border border-white/20 bg-black p-3">
          <span className="block space-y-2">
            <span className="block text-xs font-medium text-white/85">Today’s jobs</span>
            {jobs}
          </span>
          <span className="block rounded-md border border-white/10 bg-white/[0.03] p-3 text-xs leading-relaxed text-white/65">
            <span className="block font-medium text-white/85">Boiler check</span>
            <span className="mt-1 block">Address, history, photos</span>
            <span className="mt-3 inline-block rounded-full border border-cyan-300/40 px-3 py-1 text-cyan-100">Add signature</span>
          </span>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-white/60">Example: a job list for technicians. On iPhone, a tap opens the job. On iPad, the list and the job stay side by side.</figcaption>
    </figure>
  );
}

export function IosDevelopmentPage() {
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
              <p className={s.eyebrow}>Native iPhone and iPad apps</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">{H1}</h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                We design, build and maintain native iPhone and iPad apps: customer apps, booking and ecommerce apps, and tools
                for your staff. A custom app helps when a website or a ready-made app cannot do the job, for example because people
                work offline, use the camera, or need data from company systems.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
                <a href="#estimate" className={s.ctaPrimary}>
                  {CTA_LABEL}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#overview" className={s.ctaSecondary}>Is a Native App Right?</a>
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
            <HeroFormCard formId="ios_development_hero" title="Tell us about your iOS app" messageLabel="What should the app do?" messagePlaceholder="Who will use it, on iPhone, iPad or both? Is there an existing app or system?" />
          </div>

          <aside aria-labelledby="next-steps-heading" className={`${s.cardBase} mt-12 p-7 md:p-8`}>
            <p id="next-steps-heading" className="text-lg font-medium tracking-tight">What happens after you get in touch</p>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                ["We read your message", `We aim to reply within ${REPLY_TIME_HOURS} hours, with questions about your users, their devices and existing systems.`],
                ["We suggest a route", "Native iOS or another option, how people will get the app, and what belongs in version one."],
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
            <OnThisPage items={TOC} cta={{ label: "Discuss your iOS app", href: "#estimate" }} />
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
            <Header id="overview-heading" copy={{ kicker: "Before you invest", title: "Is a custom native iOS app right for you?", lead: "A native iOS app is built with Apple’s own tools for iPhone and iPad. People install it, and it can use the device in ways a website cannot." }} />
            <p className={note}>
              For a business, a native app can mean three things. Customers get a quicker way to order, book or ask for help. Staff can
              see and update company information where the work happens. And the app can use the phone itself: connect to
              Bluetooth equipment, show a live status on the Lock Screen, or save a full day of work in a building with no signal. An
              app that only shows your website is not enough, because Apple can reject it.
            </p>
            <p className={note.replace("mt-8", "mt-4")}>
              A custom app is not always the right choice. These points help you decide.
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
              For the wider choice between native apps, shared code and a website, see our{" "}
              <A href={MOBILE_PATH}>mobile app development</A> page.
            </p>
          </Section>

          <Section id="services">
            <Header id="services-heading" copy={{ kicker: "What we do", title: "Our iOS app development services", lead: "You can hire us as iOS developers for a complete app, from the idea to the App Store. You can also ask for one part: the design, a connection to your systems, a review of existing code, or updates to an app you already have." }} />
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
            <Header id="app-types-heading" copy={{ kicker: "Types of apps", title: "iOS applications we can develop", lead: "These are examples of what is possible, not a list of finished projects." }} />
            <Rows caption="Types of iOS applications, their business purpose and typical functions" head={["Type of app", "Business purpose", "Typical functions"]} rows={APP_TYPES.map((x) => [x.name, x.purpose, x.functions])} />
          </Section>

          <Section id="why-us">
            <Header id="why-us-heading" copy={{ kicker: "Why ClickMasters", title: "What you get when you work with us", lead: "Our terms, and the mobile work we can show today." }} />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_US.map((w) => (
                <li key={w.title} className={`${s.cardBase} p-6`}>
                  <h3 className="text-lg font-medium tracking-tight">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{w.text}</p>
                </li>
              ))}
            </ul>
            <InlineCta label={CTA_LABEL} text="Have a question about your own idea? Send us a few lines and we will tell you what we think." />
          </Section>

          <Section id="technology">
            <Header id="technology-heading" copy={{ kicker: "Technology", title: "SwiftUI or UIKit? What the choice means for your app", lead: "Both are made by Apple, and both produce native apps. The right one depends on your users’ devices and on the code you already have." }} />
            <Rows caption="SwiftUI and UIKit compared for a business app" head={["Question", "SwiftUI", "UIKit"]} rows={UI_CHOICE} />
            <h3 className="mt-14 text-xl font-medium tracking-tight">The other tools in an iOS project</h3>
            <Pairs label="Tools used in an iOS project" rows={TOOLS} />
          </Section>

          <Section id="devices">
            <Header id="devices-heading" copy={{ kicker: "Native approach", title: "Native iPhone and iPad app development", lead: "People hold an iPhone in one hand for a minute. They may work on an iPad for an hour. The same task needs a different screen." }} />
            <DeviceLayouts />
            <p className={note}>
              We design layouts that adjust to the space they get, not to a list of today’s devices. This now
              matters on iPhone too: on{" "}
              <Ext href="https://developer.apple.com/iphone-duo/">iPhone Duo</Ext>, the space an app gets can change while it is in use. Device features are the other reason to build natively. Each one should help with a real task.
            </p>
            <Rows caption="iPhone and iPad features, their business use and what to know" head={["Feature", "Business use", "Good to know"]} rows={DEVICE_FEATURES} />
          </Section>

          <Section id="design">
            <Header
              id="design-heading"
              copy={{
                kicker: "UI/UX design",
                title: "iOS app design that feels familiar",
                lead: (
                  <>
                    Apple’s <Ext href="https://developer.apple.com/design/human-interface-guidelines">Human Interface Guidelines</Ext> describe how
                    apps on its devices should behave. We start there and add your brand.
                  </>
                ),
              }}
            />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {DESIGN.map((d) => (
                <li key={d.title} className={`${s.cardBase} p-6`}>
                  <h3 className="text-lg font-medium tracking-tight">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{d.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="integration">
            <Header id="integration-heading" copy={{ kicker: "Integrations", title: "Connecting an iOS app to your business systems", lead: "An app that shows old stock or the wrong price quickly loses trust. That is why we plan the connections before the screens are final." }} />
            <Rows caption="Systems an iOS app can connect to, with the question to answer first" head={["System", "What the app gains", "Question to answer first"]} rows={INTEGRATIONS} />
            <p className={note}>
              If there is no suitable API, we can build one. See <A href="/web-development/api-development">API development</A>{" "}
              and <A href="/web-development/backend-development">backend development</A>.
            </p>
          </Section>

          <Section id="security">
            <Header id="security-heading" copy={{ kicker: "Security and privacy", title: "iOS app security and user privacy", lead: "iOS gives an app good protection to build on. It does not make every app secure. The choices below are still up to the people who build it." }} />
            <Pairs label="iOS app security and privacy measures" rows={SECURITY} />
            <p className={note}>
              Access rules also belong on the server, because an app on someone’s phone can be changed. If you handle health,
              financial or children’s data, ask your legal adviser which laws apply before the design is final.
            </p>
          </Section>

          <Section id="process">
            <Header id="process-heading" copy={{ kicker: "How we work", title: "Our iOS app development process", lead: "Twelve stages, each with a clear purpose. Small projects combine some of them. Testing runs alongside development." }} />
            <ol className="mt-12 grid gap-x-10 gap-y-7 md:grid-cols-2">
              {PROCESS.map((p, i) => (
                <li key={p.title} className="flex gap-4 border-t border-white/10 pt-4">
                  <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-medium text-white/90">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/65">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <InlineCta label="Plan Your First Version" text="Not sure what belongs in the first version? Tell us the main task and who does it. We can start from there." />
          </Section>

          <Section id="testing">
            <Header id="testing-heading" copy={{ kicker: "Quality assurance", title: "iOS app testing on simulators and real devices", lead: "Simulators are fast and good for checking layouts. But a simulator runs on a Mac, so it cannot show how the app behaves on a real iPhone." }} />
            <p className={note}>
              A simulator does not have an iPhone’s battery, memory limits or mobile signal, and it cannot stand in for the real camera or a Bluetooth
              device. So we plan both, and agree on the device list with you before testing starts.
            </p>
            <Pairs label="iOS app testing areas" rows={TESTING} />
          </Section>

          <Section id="distribution">
            <Header id="distribution-heading" copy={{ kicker: "Distribution", title: "Public or private: how people will get your app", lead: "Not every iOS app belongs in the public App Store. Decide this early, because it affects accounts, login and review." }} />
            <Rows caption="Ways to distribute an iOS app" head={["Route", "Best for", "Who can get it", "Does Apple review the app?"]} rows={DISTRIBUTION} />
            <p className={note}>
              For many company apps, a custom app or an unlisted app is enough. Apple itself says that the standard developer program is{" "}
              <Ext href="https://developer.apple.com/programs/enterprise/">the right option for most organizations</Ext> with internal apps.
            </p>
          </Section>

          <Section id="app-store">
            <Header id="app-store-heading" copy={{ kicker: "Release", title: "App Store submission and launch", lead: "Apple reviews new apps and updates. We prepare the submission with you and answer the reviewer’s questions, but the decision is Apple’s." }} />
            <Pairs label="What an App Store submission needs" rows={SUBMISSION} />
            <div className={`${s.cardBase} mt-10 p-7`}>
              <h3 className="text-lg font-medium tracking-tight">Dates to plan for</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/65 marker:text-cyan-300">
                <li>Now: apps must be <Ext href="https://developer.apple.com/support/upcoming-requirements/">built with Xcode 26 or later, and must not support versions below iOS 13</Ext>.</li>
                <li>From April 2027: apps must be <Ext href="https://developer.apple.com/app-store/submitting/">built with the iOS 27 SDK, and the minimum becomes iOS 15</Ext>. This also applies to updates of existing apps.</li>
                <li>Common problem: Apple says that over 40% of <Ext href="https://developer.apple.com/distribute/app-review/">unresolved review issues</Ext> are about incomplete apps, such as crashes and placeholder content.</li>
              </ul>
              <p className="mt-4 text-xs text-white/60">Checked on Apple’s pages on December 30, 2026.</p>
            </div>
            <p className={note}>
              After release we watch crash reports and reviews, fix what affects the most people first, and plan the next version. Updates can
              be released in stages.
            </p>
          </Section>

          <Section id="existing-app">
            <Header id="existing-app-heading" copy={{ kicker: "Maintenance and takeover", title: "Improving or taking over an existing iOS app", lead: "You do not always need a new app. We first find out whether yours can still be built, updated and released." }} />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">What helps us start</h3>
                <Bullets items={TAKEOVER} className="mt-4 text-sm text-white/65" />
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Repair, improve or rebuild?</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/65">
                  If the app works, keep it and improve it in steps. New screens can use SwiftUI while older ones stay in UIKit or
                  Objective-C. A full rebuild makes sense when the code cannot be built any more, key libraries are abandoned, or the
                  business has changed so much that the app no longer fits.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/65">
                  Read more about <A href="/software-development/software-maintenance-support">maintenance and support</A> and{" "}
                  <A href="/blogs/how-to-modernize-legacy-systems">modernizing older systems</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="estimate">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300/80">
                  <span className="font-mono tracking-normal text-white/60">{String(TOC.findIndex((t) => t.id === "estimate") + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-cyan-300/40" />
                  Start a project
                </p>
                <h2 id="estimate-heading" className={h2Class}>Tell us about your iOS app</h2>
                <p className={s.lead}>
                  A few sentences are enough: the task, the users and any app or system you already have. We aim to reply within {REPLY_TIME_HOURS} hours with
                  questions and the next step towards a free written quote.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">What affects your quote</h3>
                <Bullets items={SCOPE_DRIVERS} className="mt-3 text-sm text-white/65" />
                <p className="mt-6 text-sm text-white/60">Prefer another way to reach us? <A href="/contact">Contact us</A>.</p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm compact formId="ios_development_project" messageLabel="What should the app do?" messagePlaceholder="Who will use it, on iPhone, iPad or both? Is there an existing app or system?" />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "iOS app development FAQs" }} />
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
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">Plan your iOS app with us</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Tell us who will use the app, what they need to get done and which systems it should connect to. If you already have
              an app, tell us what is not working. We will suggest a sensible first step.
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

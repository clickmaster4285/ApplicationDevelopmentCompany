// React Native app development service page
// (/mobile-app-development/react-native), a child of the Mobile App Development
// pillar. Moved from /technologies/react-native (301 in next.config.ts).
// See docs/SEO-REACT-NATIVE-APP-DEVELOPMENT-2026-12.md.
//
// Keyword ownership:
// - this page: "react native app development services / company", "hire react
//              native developers", takeover and upgrade of React Native apps.
// - CrossPlatformDevelopmentPage: the choice between frameworks.
// - /compare/flutter-vs-react-native: "flutter vs react native".
//
// Claims policy: company figures from lib/company.ts; project facts from
// content/case-studies.ts, without result figures. No prices, durations or
// reuse percentages. Framework facts were checked on the linked official pages
// on 2026-12-30. Recheck VERSIONS about every two months.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowDown, ArrowRight, ChevronRight, Code2, Layers, LifeBuoy, Plug, RefreshCw, Server, Smartphone, Users } from "lucide-react";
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
import { PhoneCollapsible } from "@/components/blog/PhoneCollapsible";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const REACT_NATIVE_DEVELOPMENT_PATH = "/mobile-app-development/react-native";
const PILLAR_PATH = "/mobile-app-development";
const CROSS_PATH = "/mobile-app-development/cross-platform-development";
const IOS_PATH = "/mobile-app-development/ios-development";
const ANDROID_PATH = "/mobile-app-development/android-development";
const FLUTTER_PATH = "/mobile-app-development/flutter-app-development";

const TITLE = "React Native App Development Company | ClickMasters";
const DESCRIPTION =
  "React Native app development services for iOS and Android: new apps, mobile versions of React products, app takeovers and upgrades. Get a free written quote.";
const H1 = "React Native App Development Company for iOS and Android";
const CTA_LABEL = "Discuss Your React Native App";
const LAST_UPDATED = "2026-12-30";

const TOC: TocItem[] = [
  { id: "overview", label: "Is it right for you?" },
  { id: "services", label: "Services" },
  { id: "web-reuse", label: "Reusing web code" },
  { id: "work", label: "Our projects" },
  { id: "native-code", label: "Expo and native code" },
  { id: "existing-app", label: "Takeover and upgrades" },
  { id: "updates", label: "Updates after launch" },
  { id: "quality", label: "Speed and testing" },
  { id: "process", label: "Process" },
  { id: "why-us", label: "Why ClickMasters" },
  { id: "estimate", label: "Request a quote" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Mobile App Development", path: PILLAR_PATH },
  { name: "React Native App Development", path: REACT_NATIVE_DEVELOPMENT_PATH },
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

const FIT: { title: string; items: string[] }[] = [
  {
    title: "React Native is a strong choice when",
    items: [
      "Your website or web product already uses React",
      "Your developers know JavaScript or TypeScript",
      "You need iOS and Android with mostly the same features",
      "You already have a React Native app that needs care",
    ],
  },
  {
    title: "Look at another route when",
    items: [
      "Nobody will update the app after launch. React Native needs regular upgrades",
      "The product is mainly 3D graphics, live video processing or special hardware",
      "Your design must look the same on every phone. Flutter is often easier for that",
      "You need only one platform and want its newest features first",
    ],
  },
];

const SERVICES: { icon: typeof Smartphone; title: string; text: string; link?: LinkItem }[] = [
  { icon: Smartphone, title: "New React Native apps", text: "One TypeScript project that produces your iPhone app and your Android app, with design, backend connection and store release." },
  { icon: Code2, title: "Mobile apps for React products", text: "We check your web code first, move the useful parts into shared packages, and build proper mobile screens on top.", link: { label: "Frontend development", href: "/web-development/frontend-development" } },
  { icon: LifeBuoy, title: "Taking over an existing app", text: "We get the app building again, list its risks, and tell you what to fix first. You decide after you have seen the list." },
  { icon: RefreshCw, title: "Upgrades and New Architecture", text: "Old versions brought up to date in steps, with libraries replaced where nobody maintains them anymore." },
  { icon: Plug, title: "Native modules", text: "Swift or Kotlin code for a scanner, a payment terminal or an SDK that has no good React Native library." },
  { icon: Users, title: "React Native developers for your team", text: "Developers who work inside your team and process, for a gap or a longer project.", link: { label: "Staff augmentation", href: "/services/it-staff-augmentation/" } },
  { icon: Server, title: "Backend and API work", text: "Sign-in, data, notifications and payments, or a connection to the systems you already have.", link: { label: "Backend development", href: "/web-development/backend-development" } },
];

const REUSE: ReactNode[][] = [
  ["Types and validation rules", "Usually yes", "The form rules on the phone match the website. The server still checks them"],
  ["Business rules", "Usually yes", "Price, status and permission logic, if it is not mixed into web components"],
  ["Loading and saving data", "Often", "The same API calls. The app also needs a plan for a weak or missing connection"],
  ["Design values", "The values, not the CSS", "Colors, spacing and text sizes can be shared. Style sheets cannot be copied as they are"],
  ["Sign-in", "Partly", "The accounts stay. Browser cookies are usually replaced by tokens in the phone’s protected storage"],
  ["Screens and components", "No, rebuilt", <>The app uses <Ext key="c" href="https://reactnative.dev/docs/intro-react-native-components">native views</Ext>{" "}instead of HTML. Ideas and names carry over, the markup does not</>],
  ["Browser-only libraries", "No, replaced", "Some charts, editors and maps need a mobile version"],
];

const VERSIONS: ReactNode[][] = [
  ["0.87 to 0.89", "Supported today. 0.87 is next to lose support, when 0.90 arrives (planned for February 8, 2027)", "On 0.87, plan the upgrade now. Otherwise keep up with small updates"],
  ["0.82 to 0.86", <>No longer supported. Runs <Ext key="a" href="https://reactnative.dev/blog/2025/10/08/react-native-0.82">only on the New Architecture</Ext></>, "Plan the next upgrade soon. The move to the New Architecture is already done"],
  ["0.76 to 0.81", "No longer supported. The New Architecture is the default, but the old one can still be switched on", "Move to 0.81, or Expo SDK 54, switch on the New Architecture and test. Then upgrade further"],
  ["0.75 or older", "No longer supported. Uses the old architecture, unless someone changed it", "Upgrade in several steps. Libraries and your own native code need most of the work"],
];

const TAKEOVER: { title: string; text: string }[] = [
  { title: "Access", text: "Repository, both store accounts, signing keys and any update service. A missing key is better found now than on release day." },
  { title: "A clean build", text: "We build a release version for both platforms on a fresh setup. This shows quickly what the app really depends on." },
  { title: "Library check", text: "For each library: who maintains it, does it work with the New Architecture, and what could replace it?" },
  { title: "Safety net", text: "Crash reporting and tests for the main tasks, so we can tell whether an upgrade broke something." },
  { title: "Your options", text: "A written list: what to fix now, what can wait, and whether any part should be rebuilt." },
];

const UPDATES: { title: string; items: string[] }[] = [
  { title: "Can change without a new store version", items: ["Texts, layout and styles", "Images", "Fixes in the JavaScript code"] },
  { title: "Needs a new store version", items: ["Swift, Kotlin or a new native library", "New permissions, such as camera or location", "An upgrade of React Native or the Expo SDK"] },
];

// Facts and word-for-word quotes from content/case-studies.ts; the owner confirmed
// on 2026-12-30 that they are real and approved. No claim about shared code.
const WORK = [
  {
    href: "/case-studies/logistics-fleet-management-platform/",
    title: "Fleet platform: React dashboard, React Native driver app",
    text: "Office staff follow the vehicles in a React dashboard. Drivers get routes, log hours and confirm deliveries in a React Native app.",
    quote: "We went from whiteboards and spreadsheets to real-time visibility across our entire fleet.",
    by: "Mike Johnson, VP of Operations",
    lesson: "Close to your project if office staff and people on the road need the same live data.",
  },
  {
    href: "/case-studies/healthcare-telehealth-platform/",
    title: "Telehealth platform: Next.js web, React Native mobile",
    text: "Patients book appointments and can fill in symptom forms without a connection. Care teams use secure messaging, and records are exchanged with health systems.",
    quote: "The compliance automation alone saved us months of headaches.",
    by: "Dr. Sarah Chen, Chief Medical Officer",
    lesson: "Close to your project if you handle sensitive data or depend on several outside systems.",
  },
];

const QUALITY: { title: string; text: ReactNode }[] = [
  { title: "Speed is measured in a release build", text: <>Development builds are <Ext href="https://reactnative.dev/docs/performance">much slower</Ext>, so they say little about the real app. We check start time, long lists and animations on real phones, including a slower Android phone.</> },
  { title: "Long lists get special care", text: "They are a common reason why an app feels slow. We load rows as they are needed, keep images at the right size and avoid heavy work during animations." },
  { title: "Tests cover both layers", text: <>Tests of screens in JavaScript <Ext href="https://reactnative.dev/docs/testing-overview">do not run the native part</Ext>. So sign-in, payment and other main tasks are also tested in the finished iOS and Android apps.</> },
  { title: "Accessibility is checked on both phones", text: "Buttons and fields get labels for screen readers. Then we test the main tasks with VoiceOver on iPhone, TalkBack on Android and large text." },
  { title: "Secrets stay out of the app", text: <>Anyone can inspect an app’s code. Private keys <Ext href="https://reactnative.dev/docs/security">belong on the server</Ext>, and sign-in tokens go into each phone’s protected storage.</> },
];

const PROCESS: { title: string; text: string; get: string }[] = [
  { title: "Discovery", text: "Users, main tasks, and a look at your web code or current app if there is one.", get: "Scope and a reuse list" },
  { title: "Risk test", text: "The hardest feature or library is tried on an iPhone and an Android phone first.", get: "A clear yes, no or alternative" },
  { title: "Design", text: "Mobile screens for small displays, thumbs and both systems’ habits.", get: "Approved screens" },
  { title: "Development", text: "TypeScript, in milestones. You install each test version on your own phone.", get: "Test builds for both platforms" },
  { title: "Testing and release", text: "Full check of the release build, store listings, privacy forms and review questions.", get: "Two complete submissions" },
  { title: "Upkeep", text: "Crash reports, library checks and planned React Native upgrades.", get: "Support plan or handover" },
];

const WHY_US: { title: string; text: ReactNode }[] = [
  { title: "React on the web and on the phone", text: "Both published projects on this page combine a React website or dashboard with a React Native app." },
  { title: "Not tied to one framework", text: <>We also offer <A href={FLUTTER_PATH}>Flutter</A>, <A href={IOS_PATH}>native iOS</A> and <A href={ANDROID_PATH}>native Android</A> development. If React Native is wrong for you, we can say so.</> },
  { title: "Milestones you approve", text: "Work is split into milestones, and you try real builds on the way." },
  { title: "Your code and accounts", text: "IP is assigned to you on payment. The repository and store accounts should be in your company’s name from the start." },
  { title: "An early, plain answer", text: `We aim to reply within ${REPLY_TIME_HOURS} hours. The written quote is free, and we sign an NDA if you need one.` },
  { title: `Software since ${FOUNDED_YEAR}`, text: <>{PROJECTS_LABEL} projects delivered for {CLIENTS_LABEL} clients across web, mobile and business software. Read about our <A href="/about/security">security practices</A>.</> },
];

const SCOPE_DRIVERS = [
  "Main tasks and types of user",
  "New app, extension of a React product, or an existing app to take over",
  "React Native version and number of libraries, for existing apps",
  "Device features that need Swift or Kotlin",
  "Offline use, payments and systems to connect",
];

const FAQS = [
  { question: "What is React Native?", answer: "React Native is an open-source framework for building iOS and Android apps with React and JavaScript or TypeScript. It creates the phone's own interface elements, not a web page inside an app. It was released by Meta in 2015 and is used for new apps and inside existing ones." },
  { question: "Is React Native or Flutter better?", answer: "It depends mostly on your team and design. React Native fits companies that already use React. Flutter suits a custom look that must be very consistent on every phone. Our [Flutter vs React Native comparison](/compare/flutter-vs-react-native/) covers the details." },
  { question: "How much of our React website can we reuse?", answer: "Rules, types and data code can often be shared. Screens have to be rebuilt. The amount depends on how cleanly your web code separates logic from pages, so we look at it before we give an estimate. Be careful with anyone who promises a percentage first." },
  { question: "Do you use Expo?", answer: "The React Native team [recommends a framework such as Expo](https://reactnative.dev/docs/environment-setup) for new apps, so it is our normal starting point. It does not stop us from adding Swift or Kotlin code. An existing app without Expo can stay as it is." },
  { question: "Can you take over an app from another developer?", answer: "Yes. We need the code, the store accounts and the signing keys. We start with a clean build and a library check, then give you a written list of risks and options. If something is missing, we tell you what it means before you commit to more work." },
  { question: "Do we need to rebuild our old React Native app?", answer: "Often not. Many apps can be upgraded in steps. A rebuild makes more sense when most libraries are abandoned, nobody understands the code, or the product itself has changed. We compare both routes in writing." },
  { question: "How much does React Native app development cost?", answer: "The scope decides: features, connected systems, native code, testing and the state of any existing app. [Contact us](/contact) for a free written quote, or read [what affects app cost](/cost/app-development-cost/)." },
  { question: "How long does it take?", answer: "A small first version takes less time than a product with payments, offline use and several integrations. Slow access to other systems and store review can add time. Your quote includes milestones and an expected timeline." },
  { question: "Can a React Native app work offline?", answer: "Yes. The app stores data on the phone and sends changes when the connection returns. We agree early what happens when two people change the same record. See our [guide to offline-first apps](/resources/software-engineering/offline-first-mobile)." },
  { question: "Can we hire React Native developers for our own team?", answer: "Yes. Developers can join your team through [staff augmentation](/services/it-staff-augmentation/), or you can get a [dedicated team](/services/dedicated-development-teams/). Tell us your React Native version and how your team works." },
  { question: "Who owns the code?", answer: "You do, once the work is paid for. IP is assigned to you on payment. We recommend that the repository, store accounts and signing keys belong to your company from the first day." },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Cross-platform app development", href: CROSS_PATH },
  { label: "Flutter app development", href: FLUTTER_PATH },
  { label: "iOS app development", href: IOS_PATH },
  { label: "Android app development", href: ANDROID_PATH },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Flutter vs React Native architecture", href: "/blogs/flutter-vs-react-native-architecture" },
  { label: "How to publish an app on both stores", href: "/blogs/how-to-publish-an-app" },
  { label: "React development for the web", href: "/technologies/react/" },
  { label: "TypeScript development", href: "/technologies/typescript/" },
  { label: "Offline-first mobile apps", href: "/resources/software-engineering/offline-first-mobile/" },
  { label: "Testing mobile apps on real devices", href: "/resources/qa-testing/mobile-app-testing-devices/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const reactNativeDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(REACT_NATIVE_DEVELOPMENT_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(REACT_NATIVE_DEVELOPMENT_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(REACT_NATIVE_DEVELOPMENT_PATH);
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
        name: "React Native App Development",
        serviceType: "React Native app development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        isRelatedTo: { "@id": `${canonicalUrl(CROSS_PATH)}#service` },
        areaServed: { "@type": "Country", name: "United States" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "React Native app development services",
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

/** One shared package used by the website and by the two apps. */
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
          {box("React website", "Web pages, HTML, CSS, browser navigation")}
          {box("React Native app", "Mobile screens, gestures, device features, for iOS and Android")}
        </div>
        {down("both can import the same package")}
        {box("Shared TypeScript package", "Types, validation, business rules, API calls", true)}
        {down("one API")}
        {box("Your backend", "Accounts, data, payments, final checks")}
      </div>
      <figcaption className="mt-3 text-sm text-white/60">A common setup for a company with a React website. The highlighted part is code written once for web and mobile.</figcaption>
    </figure>
  );
}

export function ReactNativeDevelopmentPage() {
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
              <p className={s.eyebrow}>From React on the web to apps in both stores</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">{H1}</h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                We design and build React Native apps for iPhone and Android, bring React web products to the phone, and take over
                apps that have fallen behind. You get one team for the app, its native code, the backend connection and the
                store release.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
                <a href="#estimate" className={s.ctaPrimary}>
                  {CTA_LABEL}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#existing-app" className={s.ctaSecondary}>Upgrade an Existing App</a>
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
            <HeroFormCard formId="react_native_development_hero" title="Tell us about your app" messageLabel="What should the app do?" messagePlaceholder="Who will use it? Do you already have a React website or a React Native app?" />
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
            <Header id="overview-heading" copy={{ kicker: "Before you decide", title: "When React Native is the right choice", lead: "React Native lets a team that knows React build real iOS and Android apps. Its biggest advantage is not the technology alone. It is what your company already has." }} />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {FIT.map((p) => (
                <div key={p.title} className={`${s.cardBase} p-7`}>
                  <h3 className="text-lg font-medium tracking-tight">{p.title}</h3>
                  <Bullets items={p.items} className="mt-4 text-sm text-white/65" />
                </div>
              ))}
            </div>
            <p className={note}>
              No React in your company yet? Then compare all the options on our{" "}
              <A href={CROSS_PATH}>cross-platform app development</A> page before you choose. Not sure you need an app at all? Start with{" "}
              <A href="/mobile-app-development/mobile-development">mobile app development</A>.
            </p>
          </Section>

          <Section id="services">
            <Header id="services-heading" copy={{ kicker: "What we deliver", title: "Our React Native app development services", lead: "Start a new app, extend a web product, or hand us an app that already exists." }} />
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

          <Section id="web-reuse">
            <Header id="web-reuse-heading" copy={{ kicker: "From web to mobile", title: "What your React website can give your app", lead: "Your web code is a head start, not a finished app. The logic can often travel. The pages cannot." }} />
            <SharedDiagram />
            <Rows fold="What can be reused, part by part" caption="Parts of a React website and whether a React Native app can reuse them" head={["Part of your web product", "Reusable?", "What to expect"]} rows={REUSE} />
            <p className={note}>
              We read your web code before we estimate the app. If logic and pages are tightly mixed, separating them is the first
              task, and your website usually becomes easier to maintain as well.
            </p>
            <InlineCta label={CTA_LABEL} text="Do you have a React product? Tell us what it does and which part your users need on the phone. We will tell you what is worth reusing." />
          </Section>

          <Section id="work">
            <Header id="work-heading" copy={{ kicker: "Our projects", title: "React Native projects you can read about", lead: "Two published projects, each with React on the web and React Native on the phone." }} />
            <ul className="mt-12 grid gap-6 md:grid-cols-2">
              {WORK.map((w) => (
                <li key={w.href} className={`${s.cardBase} p-7`}>
                  <h3 className="text-lg font-medium tracking-tight"><A href={w.href}>{w.title}</A></h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{w.text}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">{w.lesson}</p>
                  <figure className="mt-5 border-l-2 border-cyan-300/40 pl-4">
                    <blockquote className="text-sm leading-relaxed text-white/90">“{w.quote}”</blockquote>
                    <figcaption className="mt-2 text-xs text-white/60">{w.by}, about the whole platform</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="native-code">
            <Header id="native-code-heading" copy={{ kicker: "Expo and native code", title: "Expo, libraries or our own native module?", lead: "Most features need no special work. The rest decide how difficult your project will be, so we sort them early." }} />
            <ol className="mt-10 max-w-3xl divide-y divide-white/[0.07] rounded-2xl border border-white/10 bg-white/[0.02]">
              <li className="px-5 py-4 text-sm leading-relaxed text-white/65"><strong className="font-medium text-white/90">First: Expo.</strong> Camera, notifications, files and location are covered by its maintained packages.</li>
              <li className="px-5 py-4 text-sm leading-relaxed text-white/65"><strong className="font-medium text-white/90">Then: a community library.</strong> Only if it is maintained and works with the New Architecture. Every library is also a <A href="/resources/security-compliance/third-party-dependency-risk/">dependency risk</A>.</li>
              <li className="px-5 py-4 text-sm leading-relaxed text-white/65"><strong className="font-medium text-white/90">Last: our own module.</strong> Native iOS and Android code behind <Ext href="https://reactnative.dev/docs/turbo-native-modules-introduction">one shared interface</Ext>, for hardware or an SDK that nothing else covers.</li>
            </ol>
            <p className={note}>
              Expo projects <Ext href="https://docs.expo.dev/workflow/overview/">can include native code</Ext>, so choosing Expo does
              not close that door. React Native can also be{" "}
              <Ext href="https://reactnative.dev/docs/integration-with-existing-apps">added to an existing native app</Ext>, one screen at a time.
            </p>
          </Section>

          <Section id="existing-app">
            <Header id="existing-app-heading" copy={{ kicker: "Takeover and upgrades", title: "Taking over or upgrading a React Native app", lead: "Did your developer leave, or is everyone afraid to update the app? We start by finding out what state it is in. Then you decide." }} />
            <ol className="mt-12 grid gap-x-10 gap-y-7 md:grid-cols-2">
              {TAKEOVER.map((p, i) => (
                <li key={p.title} className="flex gap-4 border-t border-white/10 pt-4">
                  <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-medium text-white/90">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/65">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h3 className="mt-14 text-xl font-medium tracking-tight">What does your version mean?</h3>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/65">
              The New Architecture is the rebuilt core of React Native. It replaced the old link between JavaScript and the phone,
              called the bridge. Your version number shows how far your app is from it.
            </p>
            <Rows caption="React Native version ranges, their status and the next step" head={["Your version", "Status", "Sensible next step"]} rows={VERSIONS} />
            <p className={note}>
              <strong className="font-medium text-white/90">Using Expo?</strong> Then upgrade the Expo SDK, not React Native alone. <Ext href="https://docs.expo.dev/versions/latest/">Each SDK is made for one React Native version</Ext>. The
              latest, SDK 58, uses 0.88.
            </p>
            <p className="mt-4 text-xs text-white/60">
              Checked on December 30, 2026, on the <Ext href="https://reactnative.dev/docs/releases">official release page</Ext>. The three
              newest versions are supported. In 2026, a new one came out about every two months.
            </p>
          </Section>

          <Section id="updates">
            <Header id="updates-heading" copy={{ kicker: "Updates after launch", title: "What you can update without the app stores", lead: "React Native apps can receive small updates directly. This is useful for an urgent fix, but it has limits that are often left out of a sales talk." }} />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {UPDATES.map((p) => (
                <div key={p.title} className={`${s.cardBase} p-7`}>
                  <h3 className="text-lg font-medium tracking-tight">{p.title}</h3>
                  <Bullets items={p.items} className="mt-4 text-sm text-white/65" />
                </div>
              ))}
            </div>
            <p className={note}>
              The app needs an update service for this, such as <Ext href="https://docs.expo.dev/eas-update/introduction/">Expo Update</Ext>.
              Apple and Google also limit what may change this way, so new main features still go through review. If your app was
              built around CodePush, plan a replacement. Microsoft{" "}
              <Ext href="https://github.com/microsoft/code-push-server">retired the hosted service on March 31, 2025</Ext>, and the app
              plugin <Ext href="https://github.com/microsoft/react-native-code-push">does not support the New Architecture</Ext>.
            </p>
          </Section>

          <Section id="quality">
            <Header id="quality-heading" copy={{ kicker: "Speed, testing and security", title: "How we keep a React Native app fast and safe", lead: "Most slow React Native apps have ordinary causes, and most of them can be measured." }} />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {QUALITY.map((q) => (
                <div key={q.title} className={`${s.cardBase} p-7`}>
                  <h3 className="text-lg font-medium tracking-tight">{q.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{q.text}</p>
                </div>
              ))}
            </div>
            <p className={note}>
              Need an independent check of an app you already have? See <A href="/services/qa-software-testing/">QA and software testing</A>.
            </p>
          </Section>

          <Section id="process">
            <Header id="process-heading" copy={{ kicker: "How we work", title: "Our React Native development process", lead: "We test the riskiest part before we design the rest." }} />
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
            <p className={note}>
              Neither store guarantees approval. Building a first version to test an idea? See{" "}
              <A href="/software-development/mvp-development">MVP development</A>. For the time after launch, we offer{" "}
              <A href="/software-development/software-maintenance-support">maintenance and support</A>.
            </p>
          </Section>

          <Section id="why-us">
            <Header id="why-us-heading" copy={{ kicker: "Why ClickMasters", title: "Why choose ClickMasters as your React Native development company", lead: "What you can hold us to." }} />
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
                <h2 id="estimate-heading" className={h2Class}>Request a React Native app development quote</h2>
                <p className={s.lead}>
                  Describe the app in a few sentences. We aim to reply within {REPLY_TIME_HOURS} hours with questions, then suggest a route and
                  prepare a free written quote with scope, milestones and an expected timeline.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">What affects your quote</h3>
                <Bullets items={SCOPE_DRIVERS} className="mt-3 text-sm text-white/65" />
                <p className="mt-6 text-sm text-white/60">Prefer another way to reach us? <A href="/contact">Contact us</A>.</p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm compact formId="react_native_development_project" messageLabel="What should the app do?" messagePlaceholder="Who will use it? Do you already have a React website or a React Native app?" />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "React Native app development FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related mobile services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related services" items={RELATED_SERVICES} />
              <LinkList title="Technologies and guides" items={RELATED_GUIDES} />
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
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">Talk to us about your React Native app</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Send us your idea, your React website or the app you want to rescue. We will tell you what we would check first and
              what we need to prepare a quote.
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

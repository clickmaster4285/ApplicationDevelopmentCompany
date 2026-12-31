// Flutter app development service page
// (/mobile-app-development/flutter-app-development), a child of the Mobile App
// Development pillar. Moved from /technologies/flutter (301 in next.config.ts).
// See docs/SEO-MOBILE-CLUSTER-AUDIT-2026-12.md.
//
// Keyword ownership:
// - this page: "Flutter app development company / services", takeover and
//              upgrade of Flutter apps, moving two native apps to Flutter.
// - CrossPlatformDevelopmentPage: the choice between four frameworks.
// - /compare/flutter-vs-react-native: "flutter vs react native".
//
// Claims policy: company figures from lib/company.ts. There is NO published
// Flutter project: the page says so. No prices, durations, savings percentages
// or "native-like" promises. Framework facts were checked on the linked
// official pages on 2026-12-30. Recheck every three months, with each stable
// Flutter release (PLATFORMS, Impeller, release schedule).
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowDown, ArrowRight, ChevronRight, Combine, Layers, LifeBuoy, Plug, RefreshCw, Server, Smartphone, Users } from "lucide-react";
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

export const FLUTTER_DEVELOPMENT_PATH = "/mobile-app-development/flutter-app-development";
const PILLAR_PATH = "/mobile-app-development";
const CROSS_PATH = "/mobile-app-development/cross-platform-development";

const TITLE = "Flutter App Development Company | ClickMasters";
const DESCRIPTION =
  "Flutter app development company for iPhone and Android apps: design, development, native features, app takeovers and upgrades. Get a free written quote.";
const H1 = "Flutter App Development Company for iPhone and Android";
const CTA_LABEL = "Discuss Your Flutter App";
const LAST_UPDATED = "2026-12-30";

const TOC: TocItem[] = [
  { id: "overview", label: "Is it right for you?" },
  { id: "services", label: "Services" },
  { id: "design", label: "One design, two phones" },
  { id: "platforms", label: "Web and desktop" },
  { id: "native-features", label: "Device features" },
  { id: "existing-apps", label: "Existing apps" },
  { id: "quality", label: "Quality and upgrades" },
  { id: "process", label: "Process" },
  { id: "why-us", label: "Why ClickMasters" },
  { id: "estimate", label: "Request a quote" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Mobile App Development", path: PILLAR_PATH },
  { name: "Flutter App Development", path: FLUTTER_DEVELOPMENT_PATH },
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
    title: "Flutter is a strong choice when",
    items: [
      "Your design is your own, and should look almost the same on iPhone and Android",
      "You need both phones with mostly the same features",
      "You start new, with no React or native code to protect",
      "The app has many custom screens, charts or animations",
    ],
  },
  {
    title: "Look at another route when",
    items: [
      "Your web team works in React. React Native lets them use more of what they know",
      "The app should look and behave exactly like Apple’s or Google’s own apps",
      "You want the newest iOS or Android features first, without extra native code to connect them",
      "You mainly need a public website that people find on Google",
    ],
  },
];

const SERVICES: { icon: typeof Smartphone; title: string; text: string; link?: LinkItem }[] = [
  { icon: Smartphone, title: "New Flutter apps", text: "One Dart project for your iPhone app and your Android app, from the first screens to both stores." },
  { icon: Combine, title: "Two native apps into one", text: "Your separate iOS and Android apps move to one shared project, step by step or as a planned rebuild." },
  { icon: LifeBuoy, title: "Taking over a Flutter app", text: "We get the app building, list its risks and tell you what to fix first. You decide after you have read the list." },
  { icon: RefreshCw, title: "Flutter upgrades", text: "Old Flutter and Dart versions brought up to date, with abandoned packages replaced." },
  { icon: Plug, title: "Native features and SDKs", text: "Swift or Kotlin code for a scanner, payment terminal or vendor SDK that has no good Flutter package." },
  { icon: Server, title: "Backend and API work", text: "The server side of your app: accounts, data and payments, or a link to software you already run.", link: { label: "Backend development", href: "/web-development/backend-development" } },
  { icon: Users, title: "Flutter developers for your team", text: "Flutter developers who join your meetings and your code reviews, for a few months or longer.", link: { label: "Staff augmentation", href: "/services/it-staff-augmentation" } },
];

const DESIGN: ReactNode[][] = [
  ["Colors, spacing, own components", "Yes. This is where Flutter saves design work", "Check them on a small Android phone and a large iPhone"],
  ["Text size and screen readers", "The code is shared, the behavior is not", <>Test with <Ext key="a" href="https://docs.flutter.dev/ui/accessibility">TalkBack and VoiceOver</Ext>, and with large text</>],
  ["Scrolling and back navigation", <>Flutter <Ext key="p" href="https://docs.flutter.dev/ui/adaptive-responsive/platform-adaptations">adapts some of it by itself</Ext></>, "Decide which other habits of each phone to follow"],
  ["Buttons, switches, date pickers", "Flutter has its own Material and iOS-style versions", "They are drawn copies. After a new iOS design, they may look older until Flutter or your team updates them"],
  ["Permissions, widgets, notifications", "No. Each system has its own rules", "Plan separate work and tests for both phones"],
];

const PLATFORMS: ReactNode[][] = [
  ["iPhone and Android", <>The main use. The current version supports <Ext key="s" href="https://docs.flutter.dev/reference/supported-platforms">iOS 15 and Android 7, or later</Ext></>, "Apps for customers and staff"],
  ["Web", <>Works for app-like tools behind a sign-in. Flutter’s own guide says the output <Ext key="w" href="https://docs.flutter.dev/platform-integration/web/faq">does not fit what search engines need</Ext></>, "Internal tools. Build public pages in HTML"],
  ["Windows, macOS, Linux", "Supported, but fewer packages cover all three. Check each one you need", "A desktop version of a tool your staff already know"],
];

const NATIVE_STEPS: { title: string; text: ReactNode }[] = [
  { title: "Look for a maintained package", text: "Camera, maps, files and notifications have common packages. We check who maintains each one and when it was last updated." },
  { title: "Test it on both phones", text: "A package may work well on Android and only partly on iPhone. That is better found in week one than before release." },
  { title: "Write our own bridge", text: <>If nothing fits, Swift and Kotlin code is connected to the app. Flutter’s <Ext href="https://docs.flutter.dev/platform-integration/platform-channels">Pigeon tool</Ext> creates the connecting code, so both sides agree on the data.</> },
];

const MOVE: { title: string; text: ReactNode }[] = [
  { title: "Add Flutter to the app you have", text: <>New screens are made in Flutter and <Ext href="https://docs.flutter.dev/add-to-app">placed inside your existing iOS and Android apps</Ext>. You can release one screen at a time and stop at any point. The app gets larger, and mixed screens need extra tests. For a while, your team looks after three kinds of code.</> },
  { title: "Rebuild and switch once", text: "The new app replaces both old ones. You end up with one main codebase, but you need a full feature list, a safe way to move saved data and sign-ins, and a period with little change to the old apps." },
];

const TAKEOVER = [
  "Repository, both store accounts and signing keys",
  "Which Flutter version it uses, and whether it still builds on a fresh computer",
  "Packages that nobody maintains, or that block an upgrade",
  "How the app keeps track of its data. Mixed approaches are a common source of bugs",
  "Tests and crash reports, or the lack of them",
];

const QUALITY: { title: string; text: ReactNode }[] = [
  { title: "One agreed way to manage data", text: "Flutter leaves you free to choose how screens share data, a topic called state management. We choose one way at the start, write it down and keep to it, so a new developer can follow the code." },
  { title: "Three kinds of tests", text: <>Flutter has <Ext href="https://docs.flutter.dev/testing/overview">unit, widget and integration tests</Ext>. They check the rules, single screens and complete tasks. Main tasks are also tried by hand on real iPhones and Android phones.</> },
  { title: "Speed on older phones", text: <>Flutter’s drawing engine, Impeller, is used <Ext href="https://docs.flutter.dev/perf/impeller">on iPhone, and by default from Android 10</Ext>. Older Android phones, and some without modern graphics support, use a different path, so we test one if your users have them.</> },
  { title: "Sign-in and data protection", text: "Sign-in tokens go into the iPhone Keychain, or into storage protected by the Android Keystore. Secret keys stay on the server, and the server checks every permission." },
  { title: "Updates in small steps", text: <>At the end of December 2026, the newest stable version was Flutter 3.50.4. A new one is <Ext href="https://docs.flutter.dev/install/archive">planned about every three months</Ext>. Small, regular upgrades are easier than one large jump.</> },
  { title: "Work without a signal", text: <>Data is saved on the phone and sent later. We agree with you what happens when two people change the same record. See our <A href="/resources/software-engineering/offline-first-mobile">guide to offline-first apps</A>.</> },
];

const PROCESS: { title: string; text: string; get: string }[] = [
  { title: "Discovery", text: "Users, main tasks, your current apps, and whether Flutter is the right tool at all.", get: "Scope, and a written reason for or against Flutter" },
  { title: "Risk test", text: "The hardest feature or package is tried on an iPhone and an Android phone.", get: "A clear yes, no or alternative" },
  { title: "Design", text: "Your own look, with the points where iPhone and Android should differ.", get: "Approved screens" },
  { title: "Development", text: "Working versions in milestones. You install them on your own phone.", get: "Test builds for both phones" },
  { title: "Testing and release", text: "Release version, accessibility, store listings and privacy forms.", get: "Two complete store submissions" },
  { title: "Upkeep", text: "Crash reports, package checks and planned Flutter upgrades.", get: "A support plan or a handover" },
];

const WHY_US: { title: string; text: ReactNode }[] = [
  { title: "Honest about proof", text: <>We have not published a Flutter case study yet. Our published mobile projects, a <A href="/case-studies/logistics-fleet-management-platform">driver app</A> and a <A href="/case-studies/healthcare-telehealth-platform">telehealth app</A>, use React Native. Ask us about Flutter experience close to your project.</> },
  { title: "Not tied to Flutter", text: <>We also offer <A href="/mobile-app-development/react-native">React Native</A>, <A href="/mobile-app-development/ios-development">native iOS</A> and <A href="/mobile-app-development/android-development">native Android</A> development. If one of them suits you better, we say so.</> },
  { title: "App and backend together", text: "The same company can build the API, the admin website and the app, so data is planned once." },
  { title: "Your code and accounts", text: "IP is assigned to you on payment. The repository, store accounts and signing keys should be in your company’s name from the start." },
  { title: "Real builds on your phone", text: "You try each milestone yourself. A screenshot does not show how an app feels." },
  { title: `Software since ${FOUNDED_YEAR}`, text: <>{PROJECTS_LABEL} software projects of all kinds for {CLIENTS_LABEL} clients. We sign an NDA if you need one. Read about our <A href="/about/security">security practices</A>.</> },
];

const SCOPE_DRIVERS = [
  "Main tasks and types of user",
  "New app, two native apps to merge, or a Flutter app to take over",
  "How much of the design is custom",
  "Device features that need Swift or Kotlin",
  "Offline use, payments and systems to connect",
];

const FAQS = [
  { question: "What does a Flutter app development company do?", answer: "It designs, builds, tests and publishes apps made with Flutter, and keeps them up to date. Flutter is an open-source toolkit from Google. Developers write in a language called Dart, and one project produces the iPhone app and the Android app." },
  { question: "Is Flutter better than React Native?", answer: "Neither is better for everyone. Flutter suits a custom look that should be very similar on every phone. React Native suits companies that already use React. See our [Flutter vs React Native comparison](/compare/flutter-vs-react-native)." },
  { question: "Does a Flutter app feel like a native app?", answer: "It can feel fast and natural, but not automatically. Flutter draws its own buttons and lists instead of using the phone's. Scrolling, text size, back gestures and screen readers need care on both phones. If your app must match Apple's own apps in every detail, native development is safer." },
  { question: "Do we need two teams for iOS and Android?", answer: "Usually not. One Flutter team can build both apps. It still needs someone who can write some Swift and Kotlin, and time to test on both phones." },
  { question: "Can our Flutter app also run as a website?", answer: "Yes, for tools that people use after signing in. For public pages that should appear in search results, use a normal website. The two can share the same backend." },
  { question: "Can we send updates without the app stores?", answer: "Not with Flutter alone. It has [no built-in code push](https://docs.flutter.dev/resources/faq). Texts, prices and settings can come from your server at any time. Other companies offer services for code updates, and store rules still apply to them." },
  { question: "Should we merge our separate iOS and Android apps?", answer: "It is worth checking if both apps do the same things and features drift apart. You then maintain one main project, but still test on both phones. If one app has very few users, it may be cheaper to retire it." },
  { question: "How much does Flutter app development cost?", answer: "The scope decides: features, custom design, connected systems, native code and testing. [Contact us](/contact) for a free written quote, or read [what affects app cost](/cost/app-development-cost)." },
  { question: "How long does it take?", answer: "A small first version takes less time than an app with payments, offline use and several connected systems. Your quote includes milestones and an expected timeline." },
  { question: "Will Flutter still be supported in a few years?", answer: "Nobody can promise that for any framework. Flutter is open source and managed by Google, with [four stable releases planned for 2027](https://docs.flutter.dev/install/archive). To lower the risk, we keep business rules on the server and limit the number of outside packages." },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Mobile app development company", href: "/mobile-app-development/mobile-development" },
  { label: "Cross-platform app development", href: CROSS_PATH },
  { label: "React Native app development", href: "/mobile-app-development/react-native" },
  { label: "iOS app development", href: "/mobile-app-development/ios-development" },
  { label: "Android app development", href: "/mobile-app-development/android-development" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Flutter vs React Native architecture", href: "/blogs/flutter-vs-react-native-architecture" },
  { label: "How to publish an app on both stores", href: "/blogs/how-to-publish-an-app" },
  { label: "Flutter vs React Native", href: "/compare/flutter-vs-react-native" },
  { label: "Native, hybrid or cross-platform", href: "/compare/native-vs-hybrid-vs-cross-platform" },
  { label: "Testing mobile apps on real devices", href: "/resources/qa-testing/mobile-app-testing-devices" },
  { label: "Firebase development", href: "/technologies/firebase" },
  { label: "Supabase development", href: "/technologies/supabase" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const flutterDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(FLUTTER_DEVELOPMENT_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(FLUTTER_DEVELOPMENT_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(FLUTTER_DEVELOPMENT_PATH);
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
        name: "Flutter App Development",
        serviceType: "Flutter app development",
        description: "Design, development, testing, store release and maintenance of iOS and Android apps built with Flutter, including takeover and migration of existing apps.",
        url,
        provider: { "@id": ORGANIZATION_ID },
        isRelatedTo: { "@id": `${canonicalUrl(CROSS_PATH)}#service` },
        areaServed: { "@type": "Country", name: "United States" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Flutter app development services",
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

/** One Dart project, drawn by Flutter on both phones, with a small native part for each. */
function FlutterDiagram() {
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
        {box("Your app, written once in Dart", "Screens, rules, data, texts", true)}
        {down("Flutter draws the screens. Maps and web pages can use native parts")}
        <div className="flex flex-col gap-3 md:flex-row">
          {box("iPhone app", "Plus a small part in Swift for Apple’s features and rules")}
          {box("Android app", "Plus a small part in Kotlin for Google’s features and rules")}
        </div>
        {down("both use one API")}
        {box("Your backend", "Accounts, data, payments, final checks")}
      </div>
      <figcaption className="mt-3 text-sm text-white/60">The highlighted part is written once. The size of the native parts depends on your features.</figcaption>
    </figure>
  );
}

export function FlutterDevelopmentPage() {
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
              <p className={s.eyebrow}>One codebase, your own design</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">{H1}</h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                We design and build Flutter apps for iPhone and Android from one codebase. We also bring separate native apps
                together, and take over Flutter apps that have fallen behind. If Flutter does not suit your product, we tell you
                before you pay for a build.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
                <a href="#estimate" className={s.ctaPrimary}>
                  {CTA_LABEL}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#existing-apps" className={s.ctaSecondary}>I Already Have an App</a>
              </div>
              <dl className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
                {[
                  ["Building software since", FOUNDED_YEAR],
                  ["Software projects, all types", PROJECTS_LABEL],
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
            <HeroFormCard formId="flutter_development_hero" title="Tell us about your app" messageLabel="What should the app do?" messagePlaceholder="Who will use it? Do you already have an iPhone, Android or Flutter app?" />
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
            <Header id="overview-heading" copy={{ kicker: "Before you decide", title: "When Flutter is the right choice", lead: "Flutter is Google’s open-source toolkit for building iPhone and Android apps from one codebase. Its main strength is control over the design. Your team and your product decide whether that is what you need." }} />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {FIT.map((p) => (
                <div key={p.title} className={`${s.cardBase} p-7`}>
                  <h3 className="text-lg font-medium tracking-tight">{p.title}</h3>
                  <Bullets items={p.items} className="mt-4 text-sm text-white/65" />
                </div>
              ))}
            </div>
            <p className={note}>
              Still comparing frameworks? Our <A href={CROSS_PATH}>cross-platform app development</A> page puts Flutter next to the other options.
            </p>
          </Section>

          <Section id="services">
            <Header id="services-heading" copy={{ kicker: "What we offer", title: "Our Flutter app development services", lead: "Start a new app, bring two apps together, or hand us a Flutter app that needs care." }} />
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

          <Section id="design">
            <Header id="design-heading" copy={{ kicker: "How it works", title: "One design on iPhone and Android: what that means", lead: "Many frameworks use the phone’s own buttons and lists. Flutter draws its own. That is why a design can look the same on both phones, and why some details need extra attention." }} />
            <FlutterDiagram />
            <Rows fold="What is shared, part by part" caption="Parts of a Flutter app and how much iPhone and Android share" head={["Part of the app", "Shared?", "What we plan for"]} rows={DESIGN} />
            <InlineCta label={CTA_LABEL} text="Do you have designs already? Send us two or three screens. We will tell you which parts are easy in Flutter and which need extra work." />
          </Section>

          <Section id="platforms">
            <Header id="platforms-heading" copy={{ kicker: "Beyond phones", title: "Phone, web and desktop from one project?", lead: "Flutter can do all of this. That does not mean your product should." }} />
            <Rows fold="Where Flutter runs" caption="Platforms that Flutter supports and what they suit" head={["Platform", "What to know", "Good for"]} rows={PLATFORMS} first="md:w-1/5" />
          </Section>

          <Section id="native-features">
            <Header id="native-features-heading" copy={{ kicker: "Device features", title: "Camera, Bluetooth and SDKs in a Flutter app", lead: "Flutter can use the device’s features through packages or through native code. Which one you need has a large effect on the work." }} />
            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {NATIVE_STEPS.map((p, i) => (
                <li key={p.title} className={`${s.cardBase} p-6`}>
                  <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-medium text-white/90">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{p.text}</p>
                </li>
              ))}
            </ol>
            <p className={note}>
              Is the device the main part of your product? Read about <A href="/mobile-app-development/iot-development">IoT development</A> too.
            </p>
          </Section>

          <Section id="existing-apps">
            <Header id="existing-apps-heading" copy={{ kicker: "Existing apps", title: "Moving to Flutter, or taking over a Flutter app", lead: "Not every project starts from zero. These are the two situations we plan for." }} />
            <h3 className="mt-12 text-xl font-medium tracking-tight">You have separate iOS and Android apps</h3>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {MOVE.map((q) => (
                <div key={q.title} className={`${s.cardBase} p-7`}>
                  <h4 className="text-lg font-medium tracking-tight">{q.title}</h4>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{q.text}</p>
                </div>
              ))}
            </div>
            <h3 className="mt-14 text-xl font-medium tracking-tight">You have a Flutter app that nobody looks after</h3>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/65">Before we promise anything, we check these points:</p>
            <Bullets items={TAKEOVER} className="mt-4 max-w-3xl text-base text-white/65" />
            <p className={note}>
              You then get a written list: what to fix now, what can wait, and whether any part should be rebuilt.
            </p>
          </Section>

          <Section id="quality">
            <Header id="quality-heading" copy={{ kicker: "Quality", title: "How we keep a Flutter app fast and easy to maintain", lead: "Smooth demos are easy. The difference shows after a year of new features." }} />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {QUALITY.map((q) => (
                <div key={q.title} className={`${s.cardBase} p-7`}>
                  <h3 className="text-lg font-medium tracking-tight">{q.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{q.text}</p>
                </div>
              ))}
            </div>
            <p className={note}>
              Our <A href="/software-development/software-maintenance-support">maintenance and support</A> service can include Flutter upgrades and crash reports after launch.
            </p>
          </Section>

          <Section id="process">
            <Header id="process-heading" copy={{ kicker: "How we work", title: "Our Flutter app development process", lead: "The riskiest package or feature comes first, not last." }} />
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
              Apple and Google decide whether an app is approved. To test an idea with a small first version, see{" "}
              <A href="/software-development/mvp-development">MVP development</A>.
            </p>
          </Section>

          <Section id="why-us">
            <Header id="why-us-heading" copy={{ kicker: "Why ClickMasters", title: "Why choose ClickMasters as your Flutter app development company", lead: "What you can expect, and what we have not shown yet." }} />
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
                <h2 id="estimate-heading" className={h2Class}>Request a Flutter app development quote</h2>
                <p className={s.lead}>
                  Describe the app in a few sentences. We aim to reply within {REPLY_TIME_HOURS} hours with questions, then suggest a route and
                  prepare a free written quote with scope, milestones and an expected timeline.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">What affects your quote</h3>
                <Bullets items={SCOPE_DRIVERS} className="mt-3 text-sm text-white/65" />
                <p className="mt-6 text-sm text-white/60">Prefer another way to reach us? <A href="/contact">Contact us</A>.</p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm compact formId="flutter_development_project" messageLabel="What should the app do?" messagePlaceholder="Who will use it? Do you already have an iPhone, Android or Flutter app?" />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Flutter app development FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related mobile services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related services" items={RELATED_SERVICES} />
              <LinkList title="Comparisons and technologies" items={RELATED_GUIDES} />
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
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">Talk to us about your Flutter app</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Send us your idea, your designs or the app you have today. We will tell you whether Flutter fits, what we would
              check first and what we need for a quote.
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

// Blog article: how to publish an app (/blogs/how-to-publish-an-app).
//
// A dedicated component, like EnterprisePortalArticle. The post is still
// registered in content/blogs.ts for the blog index, sitemap and "More
// articles" lists.
//
// Keyword ownership: this post targets "how to publish an app" and the store
// questions around it (review times, rejection, closed testing, screenshots).
// The mobile service pages keep every "app development company/services" term.
// Research, sources and audit: docs/SEO-BLOG-HOW-TO-PUBLISH-AN-APP-2026-12.md
//
// Claims policy: every store rule was read on Apple's or Google's own pages on
// December 30, 2026, and is linked beside the claim. Store rules change often:
// check the links again before changing MODIFIED. No price figures, including
// the stores' own fees (site rule). "Four weeks" is our arithmetic from
// Google's stated periods, and is labelled so.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { canonicalUrl, SITE_URL } from "@/lib/site";
import { REPLY_TIME_HOURS } from "@/lib/company";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { OnThisPage, type TocItem } from "@/components/services/OnThisPage";
import { Header as SectionHeader, Section, th, wrap } from "@/components/services/ServicePageParts";
import { A, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";
import { PhoneCollapsible } from "@/components/blog/PhoneCollapsible";
import { AppReleaseChecklist } from "@/components/blog/AppReleaseChecklist";

export const ARTICLE_PATH = "/blogs/how-to-publish-an-app";

const TITLE = "How to Publish an App: App Store and Google Play Guide";
const DESCRIPTION =
  "How to publish an app on the App Store and Google Play: accounts, the 12-tester rule, screenshots, review times, rejection fixes and a free release checklist.";
const H1 = "How to Publish an App on the App Store and Google Play";
const PUBLISHED = "2026-12-30";
const MODIFIED = "2026-12-30";
const READ_TIME = "19 min read";

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blogs" },
  { name: "How to Publish an App", path: ARTICLE_PATH },
];

const TOC: TocItem[] = [
  { id: "compare", label: "The two stores compared" },
  { id: "time", label: "How long it takes" },
  { id: "accounts", label: "Developer accounts" },
  { id: "testers", label: "The 12-tester rule" },
  { id: "prepare", label: "What to prepare" },
  { id: "app-store", label: "App Store steps" },
  { id: "google-play", label: "Google Play steps" },
  { id: "build-tools", label: "Flutter, React Native, AI" },
  { id: "rejection", label: "Why apps get rejected" },
  { id: "after-rejection", label: "After a rejection" },
  { id: "launch", label: "Release day" },
  { id: "deadlines", label: "2027 deadlines" },
  { id: "checklist", label: "Release checklist" },
  { id: "questions", label: "Common questions" },
];

function X({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 hover:text-white" target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

/* Official sources, each read on December 30, 2026. */
const APPLE = {
  enroll: "https://developer.apple.com/programs/enroll/",
  duns: "https://developer.apple.com/help/account/membership/D-U-N-S/",
  waiver: "https://developer.apple.com/help/account/membership/fee-waivers/",
  review: "https://developer.apple.com/distribute/app-review/",
  guidelines: "https://developer.apple.com/app-store/review/guidelines/",
  screenshots: "https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications",
  privacy: "https://developer.apple.com/app-store/app-privacy-details/",
  deletion: "https://developer.apple.com/support/offering-account-deletion-in-your-app/",
  upcoming: "https://developer.apple.com/support/upcoming-requirements/",
  submitting: "https://developer.apple.com/app-store/submitting/",
  iap: "https://developer.apple.com/help/app-store-connect/configure-in-app-purchase-settings/overview-for-configuring-in-app-purchases",
  phased: "https://developer.apple.com/help/app-store-connect/update-your-app/release-a-version-update-in-phases",
  testflight: "https://developer.apple.com/testflight/",
  unlisted: "https://developer.apple.com/support/unlisted-app-distribution/",
  transparency: "https://www.apple.com/legal/app-store/transparency/2025/",
  age: "https://developer.apple.com/support/age-assurance/",
};
const play = (id: string) => `https://support.google.com/googleplay/android-developer/answer/${id}`;
const GOOGLE = {
  account: play("6112435"),
  types: play("13634885"),
  details: play("13628312"),
  device: play("14316361"),
  testing: play("14151465"),
  review: play("9859751"),
  prepare: play("9859455"),
  assets: play("9866151"),
  listing: play("9859152"),
  staged: play("6346149"),
  prelaunch: play("9842757"),
  safety: play("10787469"),
  deletion: play("13327111"),
  target: play("11926878"),
  enforcement: play("9899234"),
  managed: play("9859654"),
  rating: play("9898843"),
  signing: play("9842756"),
  privateApps: "https://support.google.com/googleplay/work/answer/6145139",
  verification: "https://developer.android.com/developer-verification",
  safety2025: "https://blog.google/security/keeping-google-play-android-app-ecosystem-safe-2025/",
};

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const COMPARED: ReactNode[][] = [
  ["Account", "Apple Developer Program, paid as a yearly membership", "Google Play Console, one registration fee"],
  ["Name shown to the public", "Your legal name, or the company’s legal name", "Your legal name and contact details. Companies also show an address, phone number and D-U-N-S number"],
  ["What you upload", "An app archive (.ipa) built with Xcode", "An Android App Bundle (.aab)"],
  ["Where you manage it", "App Store Connect", "Play Console"],
  ["Testing before launch", "TestFlight. Optional", "Internal, closed and open tests. A closed test is required for newer personal accounts"],
  ["Stated review time", "90% of submissions in less than 48 hours", "Up to seven days, or longer in exceptional cases"],
  ["Gradual release", "For updates, over 7 days", "For updates, at a percentage you choose"],
];

const WAITS: ReactNode[][] = [
  ["D-U-N-S number, if the company has none", "Apple says up to 5 business days, then up to 2 more before it sees the number. Google says up to 30 days", <><X href={APPLE.duns}>Apple</X>, <X href={GOOGLE.details}>Google</X></>],
  ["Google Play registration", "Up to 48 hours to process. Identity checks can add to this", <X key="b" href={GOOGLE.privateApps}>Google</X>],
  ["Closed test, newer personal Google accounts", "At least 14 days in a row", <X key="c" href={GOOGLE.testing}>Google</X>],
  ["Google’s answer on production access, same accounts", "Usually seven days or less", <X key="d" href={GOOGLE.testing}>Google</X>],
  ["App Store review", "At least 50% in less than 24 hours, 90% in less than 48", <X key="e" href={APPLE.review}>Apple</X>],
  ["Google Play review", "For certain accounts, up to seven days or longer in exceptional cases", <X key="f" href={GOOGLE.review}>Google</X>],
];

const ASSETS: ReactNode[][] = [
  ["App name", "Up to 30 characters", "Up to 30 characters"],
  ["Short text", "Subtitle, plus 170 characters of promotional text", "Short description, up to 80 characters"],
  ["Search words", "A private keyword field, 100 characters in total", "No keyword field. Google reads the page itself, so write it plainly"],
  ["Full description", "Written for people deciding whether to install", "Up to 4,000 characters"],
  ["Phone screenshots", "1 to 10. Portrait size 1206 × 2622 or 1179 × 2556 pixels", "2 to 8. Each side 320 to 3,840 pixels"],
  ["Tablet screenshots", "13-inch iPad, 2064 × 2752 or 2048 × 2732 pixels, if the app runs on iPad", "Optional sets for tablets and other devices"],
  ["Other images", "Icon is included in the app build", "Icon 512 × 512, feature graphic 1024 × 500"],
  ["Video", "Optional, up to three previews of 30 seconds", "Optional"],
];

const TOOLS: ReactNode[][] = [
  ["Swift or Kotlin", "Xcode for iPhone, Android Studio for Android", "Two projects, so two builds and two version numbers to track"],
  ["Flutter", <><X href="https://docs.flutter.dev/deployment/ios">iOS</X> and <X href="https://docs.flutter.dev/deployment/android">Android</X> release guides from Flutter</>, "The project starts with an example app ID. Change it before the first upload"],
  ["React Native", <><X href="https://docs.expo.dev/deploy/submit-to-app-stores/">Expo Submit</X>, or the native tools</>, "Every native library you add needs an answer on the privacy forms"],
  ["A website placed in an app", "A native project that loads your site", "Apple asks for more than “a repackaged website”. Add something the browser cannot do well"],
];

const REJECTIONS: ReactNode[][] = [
  ["The app is unfinished", "Apple 2.1", "Remove placeholders and dead links. Test the release build on a real phone, on a poor connection"],
  ["The reviewer cannot sign in", "Apple 2.1, Google app access", "Give a demo account that needs no one-time code sent to your phone, and keep the server on"],
  ["It looks like many other apps", "Apple 4.3", "Show what is different in the first screenshot and in the review notes"],
  ["It is only a website", "Apple 4.2", "Add real app features, such as offline use, camera, alerts or saved work"],
  ["Digital goods are sold outside the store’s billing", "Apple 3.1.1", "Use in-app purchase, or check which exceptions apply in your country. Physical goods use a normal payment method"],
  ["No way to delete an account", "Apple 5.1.1(v), Google user data policy", "Add deletion inside the app. Google also wants a web page"],
  ["Only a social login is offered", "Apple 4.8", "Add a second option that limits data, can hide the email address and does not track people for ads without consent"],
  ["Privacy answers do not match the app", "Apple 5.1, Google Data safety", "List what every third-party library collects, not only your own code"],
  ["Screenshots do not show the app", "Apple 2.3.3", "Show the app in use. A title image or login page is not enough"],
  ["Users can post, but nobody can report", "Apple 1.2", "Add a filter, reporting, blocking and a contact address"],
];

const DEADLINES: ReactNode[][] = [
  ["Now", "Google Play", <>New apps and updates must <X href={GOOGLE.target}>target Android 16</X> (API level 36). The extension ended on November 1, 2026</>],
  ["Now", "App Store", <>Uploads must be <X href={APPLE.upcoming}>built with Xcode 26 or later</X></>],
  ["April 2027", "App Store", <>Uploads must use the <X href={APPLE.submitting}>iOS 27 SDK and support iOS 15 or later</X></>],
  ["April 2027", "App Store", <>Apps built with the iOS 27.1 SDK or later also need <X href={APPLE.screenshots}>iPhone Duo screenshots</X></>],
  ["During 2027", "All Android", <>Google extends <X href={GOOGLE.verification}>developer verification</X> worldwide, including apps shared outside Google Play. It began on September 30, 2026 for participating stores in Brazil, Indonesia, Singapore and Thailand</>],
];

const NOTES_TEMPLATE = `What the app does:
  Lets customers of a cleaning company book and change visits.

Demo account:
  Email: reviewer@example.com
  Password: (enter it here)
  No one-time code is needed for this account.

How to reach the main feature:
  1. Sign in and tap "Book a visit".
  2. Choose any date. The demo account has sample addresses.

Permissions:
  Location is used only to suggest the nearest branch.

Payments:
  Visits are a physical service, so card payment is used.

Account deletion:
  Profile > Settings > Delete account.

Contact during review:
  Name, phone number and email of someone who can reply.`;

const REPLY_TEMPLATE = `Thank you for the review.

Guideline 2.1: you could not open the booking screen.

Cause: the demo account had expired.
Fix: we created a new demo account that does not expire.
How to check: sign in, then tap "Book a visit".

We attached a screen recording from an iPhone running
the submitted build. Please tell us if anything else
is needed.`;

const QUESTIONS: { q: string; a: ReactNode }[] = [
  {
    q: "Can I publish an app for free?",
    a: (
      <>
        Not usually on the main stores. Apple charges a yearly membership and Google charges one registration fee. Apple offers a{" "}
        <X href={APPLE.waiver}>fee waiver</X>{" "}to nonprofits, accredited schools and government bodies that meet its conditions. A web app that people open in a browser needs no store account at all.
      </>
    ),
  },
  {
    q: "Can I publish an iOS app without a Mac?",
    a: (
      <>
        You can avoid owning one, but not the Mac itself, because Xcode runs only on macOS. Cloud build services run it for you. Expo, for example, can{" "}
        <X href="https://docs.expo.dev/deploy/submit-to-app-stores/">submit an iPhone app from Windows or Linux</X>. You still need a real iPhone for testing.
      </>
    ),
  },
  {
    q: "Can I publish an Android app without the Play Store?",
    a: (
      <>
        Yes. Android apps can come from other stores or from your website. During 2027 Google extends{" "}
        <X href={GOOGLE.verification}>developer verification</X>{" "}worldwide. People will still be able to install apps from unverified developers, but only after extra warning steps, so verifying is the practical choice.
      </>
    ),
  },
  {
    q: "Can I publish an app only for my own staff or clients?",
    a: (
      <>
        Yes. Apple offers <X href={APPLE.unlisted}>unlisted apps</X>, which people can open only with a link, and private distribution through Apple Business. Google offers{" "}
        <X href={GOOGLE.privateApps}>private apps</X>{" "}for a named organization.
      </>
    ),
  },
  {
    q: "Do I need a company to publish an app?",
    a: (
      <>
        No. Individuals can publish on both stores. Some subjects are different: Google requires an organization account for financial, health, VPN and government apps, and Apple has a similar rule for regulated fields. A personal account also shows your own legal name to the public.
      </>
    ),
  },
  {
    q: "Does an app update go through review again?",
    a: (
      <>
        Yes, on both stores. If Google rejects an update, the version already in the store{" "}
        <X href={GOOGLE.enforcement}>stays available</X>.
      </>
    ),
  },
  {
    q: "Should I launch on both stores at the same time?",
    a: (
      <>
        Only if your users need both. One store first means one set of forms and faster learning. If most of your customers use iPhones, start there. If you need a closed test on Google Play, you can run it while the iPhone version is in use.
      </>
    ),
  },
];

const RELATED_READING: LinkItem[] = [
  { label: "Native vs hybrid vs cross-platform apps", href: "/compare/native-vs-hybrid-vs-cross-platform" },
  { label: "Flutter vs React Native", href: "/compare/flutter-vs-react-native" },
  { label: "From MVP to full product", href: "/blogs/mvp-to-full-product" },
  { label: "Which devices to test a mobile app on", href: "/resources/qa-testing/mobile-app-testing-devices" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const publishAppMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(ARTICLE_PATH) },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  authors: [{ name: "ClickMasters", url: `${SITE_URL}/` }],
  openGraph: {
    type: "article",
    url: canonicalUrl(ARTICLE_PATH),
    siteName: "ClickMasters",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    publishedTime: PUBLISHED,
    modifiedTime: MODIFIED,
    authors: ["ClickMasters"],
    section: "Mobile Apps",
    tags: ["App Store", "Google Play", "App review", "Mobile apps"],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

function JsonLd() {
  const url = canonicalUrl(ARTICLE_PATH);
  // BlogPosting + BreadcrumbList. No FAQPage or HowTo: Google shows no HowTo
  // results, and FAQ results are limited to government and health sites.
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      websiteJsonLd(),
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: H1,
        description: DESCRIPTION,
        url,
        mainEntityOfPage: url,
        image: { "@type": "ImageObject", url: `${url}/opengraph-image`, width: 1200, height: 630 },
        datePublished: PUBLISHED,
        dateModified: MODIFIED,
        inLanguage: "en-US",
        author: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "ClickMasters", url: `${SITE_URL}/` },
        publisher: { "@id": ORGANIZATION_ID },
        isPartOf: { "@id": WEBSITE_ID },
        articleSection: "Mobile Apps",
        keywords: ["how to publish an app", "publish an app on the App Store", "publish an app on Google Play", "app store review time", "app store rejection reasons", "Google Play 12 testers 14 days"],
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      { ...breadcrumbJsonLd(CRUMBS), "@id": `${url}#breadcrumb` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

/* ------------------------------------------------------------------ */
/* Page pieces                                                         */
/* ------------------------------------------------------------------ */

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader {...props} toc={TOC} />;
}

const prose = "mt-5 max-w-3xl text-base leading-relaxed text-white/65";
const strong = "font-medium text-white/85";
const h3 = "mt-12 max-w-3xl text-xl font-medium tracking-tight text-white/90";

function List({ items, ordered = false }: { items: ReactNode[]; ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className="mt-5 max-w-3xl space-y-3 text-base leading-relaxed text-white/65">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          {ordered ? (
            <span aria-hidden="true" className="w-5 shrink-0 font-mono text-sm leading-[1.85] text-cyan-200">{i + 1}</span>
          ) : (
            <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/70" />
          )}
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </Tag>
  );
}

/**
 * A table whose first column is a row header. On phones, text tables become
 * stacked rows with each value labelled, unless `plain` says two columns explain themselves. The explicit roles keep the table
 * readable to assistive technology once CSS changes the display type.
 */
function Rows({ caption, head, rows, minWidth, plain = false }: { caption: string; head: string[]; rows: ReactNode[][]; minWidth: string; plain?: boolean }) {
  return (
    <div className="relative mt-10 rounded-2xl border border-white/10 md:overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
      <table role="table" className={`block w-full border-collapse md:table ${minWidth}`}>
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="sr-only bg-white/[0.03] md:not-sr-only md:table-header-group">
          <tr role="row">
            {head.map((h, i) => (
              <th key={i} role="columnheader" scope="col" className={th}>{h || <span className="sr-only">Question</span>}</th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block divide-y divide-white/[0.08] md:table-row-group">
          {rows.map((r, i) => (
            <tr key={i} role="row" className="block px-5 py-5 md:table-row md:p-0">
              <th role="rowheader" scope="row" className="block text-left text-base font-medium leading-snug text-white/90 md:table-cell md:px-5 md:py-4 md:align-top md:text-sm md:leading-relaxed md:text-white/85">{r[0]}</th>
              {r.slice(1).map((c, j) => (
                <td key={j} role="cell" className="mt-2.5 block text-sm leading-relaxed text-white/65 md:mt-0 md:table-cell md:px-5 md:py-4 md:align-top">
                  {!plain && <span aria-hidden="true" className="block text-xs text-cyan-200/80 md:hidden">{head[j + 1]}</span>}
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

function CodeBlock({ title, code }: { title: string; code: string }) {
  return (
    <PhoneCollapsible
      className={`${s.cardBase} mt-6 min-w-0 max-w-3xl p-5`}
      summary={<span className="text-sm font-medium text-white/85">{title}</span>}
    >
      <pre
        tabIndex={0}
        role="region"
        aria-label={title}
        className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 font-mono text-[13px] leading-relaxed text-cyan-50/85"
      >
        <code>{code}</code>
      </pre>
    </PhoneCollapsible>
  );
}

export function PublishAppArticle() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#050505] text-white">
      <JsonLd />

      {/* Hero */}
      <header className="relative overflow-hidden pb-16 pt-32 md:pt-36">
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
          <p className={s.eyebrow}>Blog · Mobile apps</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight md:text-[3.2rem]">{H1}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-white/65">
            Uploading an app takes minutes. The waiting happens around it: company checks, test periods, forms and review. This guide puts those tasks in the right order for both stores, with the main rules linked to Apple or Google.
          </p>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/55">
            <span>By the ClickMasters team</span>
            <span aria-hidden="true">·</span>
            <span>Store rules checked <time dateTime={MODIFIED}>December 30, 2026</time></span>
            <span aria-hidden="true">·</span>
            <span>{READ_TIME}</span>
          </p>
        </div>
      </header>

      {/* Body */}
      <div className={`${wrap} xl:grid xl:grid-cols-[minmax(0,1fr)_17rem] xl:gap-12`}>
        <aside aria-label="Table of contents" className="hidden pt-20 xl:order-2 xl:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <OnThisPage items={TOC} />
          </div>
        </aside>
        <article className="min-w-0 xl:order-1">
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

          {/* Short answer */}
          <aside aria-labelledby="short-answer" className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-6 md:p-7">
            <h2 id="short-answer" className="text-lg font-medium text-white/90">How to publish an app, in six steps</h2>
            <List
              ordered
              items={[
                <><strong className={strong}>Open developer accounts</strong>{" "}with Apple, Google or both, in the name of whoever owns the app.</>,
                <><strong className={strong}>Test the release version</strong>{" "}with real people on real phones.</>,
                <><strong className={strong}>Prepare the store page:</strong>{" "}name, description, screenshots and privacy policy.</>,
                <><strong className={strong}>Fill in the forms</strong>{" "}about privacy, age rating and payments.</>,
                <><strong className={strong}>Upload the app and send it for review,</strong>{" "}with a demo login for the reviewer.</>,
                <><strong className={strong}>Fix anything the reviewer raises,</strong>{" "}then release it on the day you choose.</>,
              ]}
            />
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/65">
              In a hurry? Go to the <a href="#checklist" className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 hover:text-white">release checklist</a>. It shows only the tasks your app needs.
            </p>
          </aside>

          <Section id="compare">
            <Header id="compare-heading" copy={{ kicker: "Overview", title: "App Store vs Google Play: what is different", lead: "Both stores ask for an account, a finished app, honest answers and a review. The details are different." }} />
            <Rows caption="Publishing on the App Store and Google Play compared" head={["", "App Store", "Google Play"]} rows={COMPARED} minWidth="md:min-w-[660px]" />
          </Section>

          <Section id="time">
            <Header id="time-heading" copy={{ kicker: "Timing", title: "How long does it take to publish an app?", lead: "With accounts ready, an iPhone app is usually reviewed within two days. Allow up to a week for Google Play. A first app takes longer, because of the steps before review." }} />
            <Rows caption="Waiting times stated by Apple and Google" head={["What you wait for", "Stated time", "Source"]} rows={WAITS} minWidth="md:min-w-[600px]" />
            <p className={prose}>
              If you have a newer personal Google account, add up the waits. Fourteen days of testing, up to seven for Google&rsquo;s answer and up to seven for review come to <strong className={strong}>about four weeks once the closed test is live</strong>. That is our sum from Google&rsquo;s stated times, and it assumes nothing goes wrong. Finding testers comes on top. If you have promised a launch date, this is the first thing to check.
            </p>
            <p className={prose}>
              Apple&rsquo;s figure describes one review. An app that is rejected goes back for another, so leave room for at least one more round. If something urgent happens, such as a serious bug in a live app, you can ask Apple for an{" "}
              <X href={APPLE.review}>expedited review</X>.
            </p>
          </Section>

          <Section id="accounts">
            <Header id="accounts-heading" copy={{ kicker: "Do this first", title: "Choose the right developer account", lead: "The account decides whose name customers see, which tests you must run, and who controls the app later." }} />
            <h3 className={h3}>Company or personal account?</h3>
            <p className={prose}>If the app belongs to a business, open both accounts in the company&rsquo;s name. (A sole proprietor is different: Apple asks a <X href={APPLE.duns}>one-person business to enroll as an individual</X>.) A registered company will need:</p>
            <List
              items={[
                <><strong className={strong}>The exact legal name.</strong>{" "}Apple does not accept <X href={APPLE.enroll}>trade names or branches</X>.</>,
                <><strong className={strong}>A D-U-N-S number.</strong>{" "}This is a nine-digit business ID from Dun &amp; Bradstreet. Your company may already have one. It is <X href={GOOGLE.types}>free to request</X>, and Google warns about services that charge for it.</>,
                <><strong className={strong}>A working website and a work email</strong>{" "}on the company&rsquo;s own domain. Apple will not accept a social media page or a nearly empty site.</>,
                <><strong className={strong}>Someone with authority to sign</strong>{" "}legal agreements for the company.</>,
              ]}
            />
            <p className={prose}>
              A personal account is quicker to open and suits a hobby project. Your own legal name becomes public, and Google may require the closed test described below. New personal accounts must also <X href={GOOGLE.device}>confirm access to a real Android phone</X> through the Play Console app. Google requires an{" "}
              <X href={GOOGLE.types}>organization account</X>{" "}for finance, health, VPN and government apps. Apple wants apps in regulated fields, such as banking and healthcare, to come from the company that provides the service.
            </p>
            <h3 className={h3}>Keep control of what you own</h3>
            <p className={prose}>
              If an agency or freelancer builds the app, open the accounts yourself and invite them as team members. Do not let the only account belong to someone else. Record three things in a safe place: the main login, the app ID and the Android upload key. The app ID cannot be changed later, and on Google Play a{" "}
              <X href={GOOGLE.listing}>package name can never be reused</X>. Google can reset a lost upload key if you use{" "}
              <X href={GOOGLE.signing}>Play App Signing</X>.
            </p>
            <h3 className={h3}>What it costs to publish an app</h3>
            <p className={prose}>
              Apple charges a <X href={APPLE.enroll}>yearly membership</X>. Google charges a <X href={GOOGLE.account}>one-time registration fee</X>. Both show the current amount before you pay. The larger cost is usually the work around the release: testing, store pages, a backend that can handle real users, and updates. Our guide to{" "}
              <A href="/cost/app-development-cost">what affects app development cost</A>{" "}explains those parts.
            </p>
          </Section>

          <Section id="testers">
            <Header id="testers-heading" copy={{ kicker: "Google Play", title: "The 12 testers for 14 days rule", lead: "Personal Google Play accounts created after November 13, 2023 must run a closed test before the app can go public. Organization accounts are not covered by this rule." }} />
            <p className={prose}>
              At least <X href={GOOGLE.testing}>12 testers must be opted in</X>, without a break, for the 14 days before you apply. Many people repeat the older figure of 20 testers. Google&rsquo;s page now says 12.
            </p>
            <p className={prose}>To pass the first time:</p>
            <List
              items={[
                <><strong className={strong}>Invite more than 12.</strong>{" "}If one person leaves, you may fall below the limit. A few spare testers protect the 14 days.</>,
                <><strong className={strong}>Ask people who would really use the app.</strong>{" "}Google asks how you found testers, how they used the app and what you changed.</>,
                <><strong className={strong}>Write feedback down as it arrives.</strong>{" "}You must summarize it when you apply.</>,
                <><strong className={strong}>Release improvements during the test.</strong>{" "}They show that the feedback was used.</>,
              ]}
            />
            <p className={prose}>
              Be careful with services that sell testers. Accounts that install an app and never open it give you nothing useful to report. If the app belongs to a registered company, an organization account is the better answer.
            </p>
            <h3 className={h3}>How testing works on iPhone</h3>
            <p className={prose}>
              Apple has no minimum number of testers. <X href={APPLE.testflight}>TestFlight</X> lets you invite up to 100 people from your team and up to 10,000 others. The first build for outside testers is reviewed by Apple, which is a useful early check. For help choosing phones, see{" "}
              <A href="/resources/qa-testing/mobile-app-testing-devices">which devices to test a mobile app on</A>.
            </p>
          </Section>

          <Section id="prepare">
            <Header id="prepare-heading" copy={{ kicker: "Store page", title: "Screenshots, text and forms to prepare", lead: "Most of this can be finished while testing is still running." }} />
            <Rows caption="App Store and Google Play listing sizes and limits" head={["Item", "App Store", "Google Play"]} rows={ASSETS} minWidth="md:min-w-[660px]" />
            <p className={prose}>
              Sources: <X href={APPLE.screenshots}>Apple&rsquo;s screenshot specifications</X>, <X href="https://developer.apple.com/app-store/product-page/">Apple&rsquo;s product page guide</X>, and Google&rsquo;s pages on <X href={GOOGLE.assets}>images</X> and <X href={GOOGLE.listing}>text</X>.
            </p>
            <p className={prose}>
              <strong className={strong}>Check older advice about iPhone sizes.</strong>{" "}Many guides say you must upload 6.9-inch screenshots. Apple now asks for at least one at the medium display size, used by phones such as the iPhone 17 Pro. Larger ones are still accepted, and Apple scales your images for other sizes.
            </p>
            <h3 className={h3}>Make the first screenshot do the work</h3>
            <p className={prose}>
              Apple may show your first one to three screenshots <X href="https://developer.apple.com/app-store/product-page/">in search results</X>{" "}when you have no preview video, before anyone opens your page. Put the main benefit there, with the real screen behind it. &ldquo;Book a cleaner in two taps&rdquo; tells people more than a logo.
            </p>
            <h3 className={h3}>The forms people underestimate</h3>
            <List
              items={[
                <><strong className={strong}>Privacy policy.</strong>{" "}Both stores require one, linked on the store page and inside the app. For Google it must be <X href={GOOGLE.prepare}>a normal web page, not a PDF</X>.</>,
                <><strong className={strong}>Data questions.</strong>{" "}Apple calls them <X href={APPLE.privacy}>App Privacy</X> and Google calls them <X href={GOOGLE.safety}>Data safety</X>. Both include data collected by analytics, advertising and other third-party code. Google wants the form even if you collect nothing.</>,
                <><strong className={strong}>Account deletion.</strong>{" "}If people can create an account, they must be able to <X href={APPLE.deletion}>delete it inside the app</X>. Google also needs <X href={GOOGLE.deletion}>a web link</X> for the same request.</>,
                <><strong className={strong}>Age rating.</strong>{" "}An app without a rating <X href={GOOGLE.rating}>can be removed from Google Play</X>. Answer honestly, because reviewers compare your answers with the app.</>,
                <><strong className={strong}>European Union seller details.</strong>{" "}A business that offers its app there normally counts as a trader. Its address, phone number and email appear on the store page.</>,
              ]}
            />
          </Section>

          <Section id="app-store">
            <Header id="app-store-heading" copy={{ kicker: "Apple", title: "How to publish an app on the App Store", lead: "You need an active Apple Developer Program membership and a build made with Xcode 26 or later." }} />
            <List
              ordered
              items={[
                <><strong className={strong}>Register the app ID.</strong>{" "}Apple calls it a bundle ID. It usually looks like com.yourcompany.appname.</>,
                <><strong className={strong}>Create the app in App Store Connect.</strong>{" "}Enter its name, main language and bundle ID.</>,
                <><strong className={strong}>Set up purchases, if you have them.</strong>{" "}The paid apps agreement must be active before you can <X href={APPLE.iap}>test in-app purchases</X>.</>,
                <><strong className={strong}>Upload the build.</strong>{" "}Send it from Xcode or your build service, which signs it with your Apple certificate. Answer the encryption question so that TestFlight can use the build.</>,
                <><strong className={strong}>Test that exact build in TestFlight.</strong>{" "}Do not test one version and submit another.</>,
                <><strong className={strong}>Complete the product page.</strong>{" "}Add screenshots, description, keywords, support link, privacy answers and age rating.</>,
                <><strong className={strong}>Choose price and countries.</strong>{" "}Attach your first in-app purchase to this version, because Apple reviews the two together.</>,
                <><strong className={strong}>Fill in App Review Information.</strong>{" "}Add a demo account, contact details and notes.</>,
                <><strong className={strong}>Choose manual release, then submit.</strong>{" "}After approval, the app waits until you release it in App Store Connect.</>,
              ]}
            />
            <p className={prose}>
              Good review notes save time. Here is a pattern you can copy and change. The cleaning company is an example, not a client.
            </p>
            <CodeBlock title="Example notes for the reviewer" code={NOTES_TEMPLATE} />
            <p className={prose}>
              Our page on <A href="/mobile-app-development/ios-development">iOS app development</A> covers private and business distribution, and what happens after launch.
            </p>
          </Section>

          <Section id="google-play">
            <Header id="google-play-heading" copy={{ kicker: "Google", title: "How to publish an app on Google Play", lead: "You need a verified Play Console account and a signed Android App Bundle that targets Android 16." }} />
            <List
              ordered
              items={[
                <><strong className={strong}>Create the app in Play Console.</strong>{" "}Enter its name and language, and say whether it is an app or a game, free or paid.</>,
                <><strong className={strong}>Accept Play App Signing.</strong>{" "}Google keeps the final signing key, and you keep an upload key. You upload an .aab file, and Google makes the installable APK files from it.</>,
                <><strong className={strong}>Upload to internal testing first.</strong>{" "}It is the fastest way to put a store build on your team&rsquo;s phones.</>,
                <><strong className={strong}>Read the pre-launch report.</strong>{" "}Google <X href={GOOGLE.prelaunch}>tests your upload on its own devices</X>{" "}and lists the problems it finds.</>,
                <><strong className={strong}>Complete the App content page.</strong>{" "}This covers privacy, data safety, ads, audience, content rating and login details for reviewers.</>,
                <><strong className={strong}>Finish the store listing</strong>{" "}and choose countries. Google expects this before a closed test.</>,
                <><strong className={strong}>Run the closed test</strong>{" "}if your account needs one, then apply for production access.</>,
                <><strong className={strong}>Create the production release and send it for review.</strong>{" "}Be ready to go live, because a new app cannot use <X href={GOOGLE.managed}>managed publishing</X>, the setting that holds approved changes until you choose.</>,
              ]}
            />
            <p className={prose}>
              One detail catches many people. Saving a change does not submit it. Check the Publishing overview page for anything still marked{" "}
              <X href={GOOGLE.review}>&ldquo;Changes not yet sent for review&rdquo;</X>. For phone choice, permissions and private business apps, see our{" "}
              <A href="/mobile-app-development/android-development">Android app development</A>{" "}page.
            </p>
          </Section>

          <Section id="build-tools">
            <Header id="build-tools-heading" copy={{ kicker: "How the app was made", title: "Publishing a Flutter, React Native or AI-built app", lead: "The stores apply the same rules whatever tool you used. Only the way you create the upload changes." }} />
            <Rows caption="How the build tool changes publishing" head={["Built with", "How you create the release", "Watch out for"]} rows={TOOLS} minWidth="md:min-w-[660px]" />
            <p className={prose}>
              One shared codebase still means two store releases: two accounts, two sets of forms and two reviews. Our pages on{" "}
              <A href="/mobile-app-development/flutter-app-development">Flutter</A>,{" "}
              <A href="/mobile-app-development/react-native">React Native</A>{" "}and{" "}
              <A href="/mobile-app-development/cross-platform-development">cross-platform development</A>{" "}explain what is shared and what is not.
            </p>
            <h3 className={h3}>Can you publish an app made with AI?</h3>
            <p className={prose}>
              Yes. We found no rule on either store against using AI to write the code. The risk is in the result. Apple rejects apps that are{" "}
              <X href={`${APPLE.guidelines}#spam`}>hard to tell apart from what already exists</X>, and it rejects apps from template or app generation services unless the owner of the content submits them. So use your own account, and check these points before you submit:
            </p>
            <List
              items={[
                "Secret keys for paid services are kept on a server, not inside the app.",
                "One user cannot open another user’s data. Test this with two accounts.",
                "Purchases, account deletion and lost connections work, not only the main path.",
                "The privacy answers describe what the generated code really sends. Apple also wants clear permission before personal data goes to a third-party AI service.",
                "Someone can explain and fix the code when an update breaks it.",
              ]}
            />
          </Section>

          <Section id="rejection">
            <Header id="rejection-heading" copy={{ kicker: "Review", title: "Why apps get rejected, and how to avoid it", lead: "Rejection is common and usually fixable. Apple reviewed 9,100,620 submissions in 2025 and rejected 2,093,244, which is about 23%." }} />
            <p className={prose}>
              The figures come from <X href={APPLE.transparency}>Apple&rsquo;s 2025 transparency report</X>. They count submissions, not apps, so one app can appear several times. Rules on performance, which include crashes and unfinished apps, were cited 1,354,418 times. Legal rules, which include privacy, came next with 495,673. Apple also says that{" "}
              <X href={APPLE.review}>over 40% of unresolved issues</X>{" "}concern guideline 2.1, about complete apps.
            </p>
            <p className={prose}>
              Google reports its numbers differently. It says it stopped <X href={GOOGLE.safety2025}>over 1.75 million policy-breaking apps</X> from being published in 2025. The two figures should not be compared directly.
            </p>
            <Rows caption="Common app rejection reasons and fixes" head={["Problem", "Rule", "What to do"]} rows={REJECTIONS} minWidth="md:min-w-[660px]" />
            <p className={prose}>
              Rule numbers refer to the <X href={APPLE.guidelines}>App Review Guidelines</X>. The payment rules differ by country and change often, so read the current text before you decide how to charge for digital content.
            </p>
          </Section>

          <Section id="after-rejection">
            <Header id="after-rejection-heading" copy={{ kicker: "If it happens", title: "What to do after an app is rejected", lead: "Read the message twice before changing anything. It names the rule, and often the screen." }} />
            <List
              ordered
              items={[
                <><strong className={strong}>Try to reproduce the problem.</strong>{" "}Use the same device type, the submitted build and the demo account.</>,
                <><strong className={strong}>Decide what kind of problem it is.</strong>{" "}Missing information needs only a reply. A bug needs a new build. A rule about your business model needs a decision.</>,
                <><strong className={strong}>Ask if it is unclear.</strong>{" "}Reply to Apple in App Store Connect with one short question.</>,
                <><strong className={strong}>Fix the cause everywhere.</strong>{" "}If one screen lacks a restore button, look for others.</>,
                <><strong className={strong}>Send it back with an explanation</strong>{" "}of the cause, the fix and how to check it.</>,
              ]}
            />
            <CodeBlock title="Example reply to App Review" code={REPLY_TEMPLATE} />
            <p className={prose}>
              Appeal when you believe the rule was applied wrongly. It is not a faster route for a real problem. Apple accepts{" "}
              <X href={APPLE.review}>one appeal for each rejected submission</X>, and wants you to answer its open questions first.
            </p>
            <p className={prose}>
              On Google Play, one rejection does not harm your account&rsquo;s standing. <X href={GOOGLE.enforcement}>Repeated rejections can lead to suspension</X>, though, and Google asks you not to resubmit until every violation is fixed. Never open a second account to get around a decision.
            </p>
          </Section>

          <Section id="launch">
            <Header id="launch-heading" copy={{ kicker: "Going live", title: "Release day, without surprises", lead: "On the App Store, get approval first and choose the date afterwards. On Google Play, a first release can go live as soon as it is approved, so announce it only when you can see it." }} />
            <List
              items={[
                <><strong className={strong}>Start small.</strong>{" "}Gradual release works for updates only. Google says plainly that it is <X href={GOOGLE.staged}>not available for a first release</X>. For a first version, you can open in one country and add others later.</>,
                <><strong className={strong}>Install it from the store yourself.</strong>{" "}Sign up as a new customer, on a phone that never had a test version.</>,
                <><strong className={strong}>Watch four things in the first week:</strong>{" "}crashes, failed sign-ups, failed payments and written reviews.</>,
                <><strong className={strong}>Release updates gradually.</strong>{" "}Apple spreads an update <X href={APPLE.phased}>over seven days</X>, and you can pause it for up to 30 days in total. Google lets you choose the percentage and stop the rollout.</>,
                <><strong className={strong}>Know how you will ship an urgent fix.</strong>{" "}Neither store can put the old version back on phones that already updated. You ship a newer version instead.</>,
              ]}
            />
            <p className={prose}>
              Publishing is also the start of a maintenance job. Someone must handle new phones, new system versions and the yearly store deadlines below. Decide who that is before launch, and see how a first version grows in{" "}
              <A href="/blogs/mvp-to-full-product">from MVP to full product</A>.
            </p>
          </Section>

          <Section id="deadlines">
            <Header id="deadlines-heading" copy={{ kicker: "Plan ahead", title: "App store rules changing in 2027", lead: "An outdated app may be unable to ship updates until it is rebuilt. Put these dates in the calendar." }} />
            <Rows caption="App Store and Google Play requirements for 2027" head={["When", "Where", "What changes"]} rows={DEADLINES} minWidth="md:min-w-[600px]" />
            <p className={prose}>
              Existing Android apps have their own limit. If yours targets Android 14 or lower, new users with newer phones{" "}
              <X href={GOOGLE.target}>can no longer find it on Google Play</X>. Some US states and other countries also have new laws about users&rsquo; ages. Apple keeps{" "}
              <X href={APPLE.age}>a page about them</X>. If children may use your app, ask a lawyer which ones apply.
            </p>
          </Section>

          <Section id="checklist">
            <Header id="checklist-heading" copy={{ kicker: "Free tool", title: "App release checklist", lead: "Tell it about your app, and it hides the tasks you do not need. Your checkmarks disappear when you close the page." }} />
            <AppReleaseChecklist />
          </Section>

          <Section id="questions">
            <Header id="questions-heading" copy={{ kicker: "Quick answers", title: "Common questions about publishing an app" }} />
            <div className="mt-8 max-w-3xl divide-y divide-white/10 border-y border-white/10">
              {QUESTIONS.map((item) => (
                <div key={item.q} className="py-6">
                  <h3 className="text-lg font-medium tracking-tight text-white/90">{item.q}</h3>
                  <p className="mt-3 text-base leading-relaxed text-white/65">{item.a}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="next">
            <Header id="next-heading" copy={{ kicker: "Next step", title: "Start with the account, today", lead: "Check whether your company has a D-U-N-S number, and decide who will own the accounts. These two can delay a launch. Most other tasks can run during development." }} />
            <p className={prose}>
              ClickMasters prepares store releases as part of its <A href="/mobile-app-development">mobile app development</A> work, always from accounts you own. If your app is finished but stuck, or was rejected and you are not sure why, send us the message you received. We will tell you what we think it needs, and give you a free written quote if you want help.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={s.ctaPrimary}>
                Ask about your app
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </Link>
            </div>
            <p className="mt-4 text-sm text-white/55">We aim to reply within {REPLY_TIME_HOURS} hours.</p>
            <div className="mt-14 max-w-3xl">
              <LinkList title="Related articles" items={RELATED_READING} />
            </div>
          </Section>
        </article>
      </div>
    </main>
  );
}

// Blog article: native or cross-platform (/blogs/native-or-cross-platform-app).
//
// Keyword ownership: "native or cross-platform app: how to choose" (+ when to use
// native app development, native vs cross-platform pros and cons, Flutter vs
// React Native vs Kotlin Multiplatform, Swift vs Kotlin, migrate a native app to
// cross-platform). Informational / decision intent. Not owned here:
// - /mobile-app-development/mobile-development: "mobile app development
//   company" and the generic "native vs cross-platform app development" H2.
// - /compare/native-vs-hybrid-vs-cross-platform, /compare/flutter-vs-react-native:
//   the short commercial comparisons. This article links to both.
// - iOS, Android and cross-platform service pages: their "... services" terms.
//
// Claims policy: framework, OS and store facts were checked on the linked
// official pages on December 31, 2026 (research record below). No prices, no
// cost or code-sharing percentages, no third-party benchmarks. Company
// experience: the published mobile apps (telehealth, fleet driver app) are React
// Native; there is no published native or Flutter case study. Scenarios are
// labeled examples, not client projects.
// Research record: docs/SEO-BLOG-NATIVE-OR-CROSS-PLATFORM-APP-2026-12.md
import type { ReactNode } from "react";
import { A, ArticleShell, Header, List, NextStep, Note, Questions, Rows, Section, Sources, X, articleMetadata, h3, prose, strong, type ArticleInfo, type LinkItem, type TocItem } from "@/components/blog/ArticleParts";

export const ARTICLE: ArticleInfo = {
  path: "/blogs/native-or-cross-platform-app",
  title: "Native or Cross-Platform? How to Choose for iOS and Android",
  description:
    "How to choose between native Swift and Kotlin, Flutter, React Native and Kotlin Multiplatform: rendering, performance, device features, store rules, upkeep.",
  h1: "Native or Cross-Platform App? How to Choose for iOS and Android",
  crumb: "Native or Cross-Platform?",
  published: "2026-12-31",
  modified: "2026-12-31",
  modifiedLabel: "December 31, 2026",
  modifiedPrefix: "Sources checked",
  readTime: "20 min read",
  section: "Mobile Apps",
  tags: ["Mobile apps", "iOS", "Android", "Flutter", "React Native", "Kotlin Multiplatform"],
  keywords: [
    "native or cross-platform app",
    "how to choose between native and cross-platform",
    "when to use native app development",
    "native vs cross-platform pros and cons",
    "Flutter vs React Native vs Kotlin Multiplatform",
    "Swift vs Kotlin",
    "migrate native app to cross-platform",
  ],
  eyebrow: "Mobile Apps",
};

export const nativeOrCrossPlatformMetadata = articleMetadata(ARTICLE);

const IOS = "/mobile-app-development/ios-development";
const ANDROID = "/mobile-app-development/android-development";
const CROSS = "/mobile-app-development/cross-platform-development";

const TOC: TocItem[] = [
  { id: "routes", label: "The four routes" },
  { id: "native", label: "iOS vs Android native" },
  { id: "how-shared", label: "How shared code works" },
  { id: "compare", label: "Side by side" },
  { id: "performance", label: "Performance" },
  { id: "design", label: "Look and feel" },
  { id: "features", label: "Device features" },
  { id: "security", label: "Security and privacy" },
  { id: "testing", label: "Testing and release" },
  { id: "upkeep", label: "Upgrades and upkeep" },
  { id: "team", label: "Team and cost" },
  { id: "decide", label: "Decision framework" },
  { id: "scenarios", label: "Five scenarios" },
  { id: "migration", label: "Existing native apps" },
  { id: "myths", label: "Five myths" },
  { id: "questions", label: "Common questions" },
  { id: "sources", label: "Sources" },
  { id: "next", label: "Next step" },
];

/* Primary sources, each read on December 31, 2026. */
const SRC = {
  // Apple
  appleReqs: "https://developer.apple.com/news/upcoming-requirements/",
  xcode27: "https://developer.apple.com/documentation/xcode-release-notes/xcode-27-release-notes",
  wwdc26: "https://developer.apple.com/videos/play/wwdc2026/102/",
  hosting: "https://developer.apple.com/documentation/swiftui/uihostingcontroller",
  glass: "https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass",
  glassOptOut: "https://developer.apple.com/documentation/bundleresources/information-property-list/uidesignrequirescompatibility",
  widgetkit: "https://developer.apple.com/documentation/widgetkit",
  liveActivities: "https://developer.apple.com/documentation/activitykit/displaying-live-data-with-live-activities",
  appIntents: "https://developer.apple.com/documentation/appintents",
  carplay: "https://developer.apple.com/documentation/carplay",
  appClip: "https://developer.apple.com/documentation/appclip",
  privacyManifest: "https://developer.apple.com/documentation/bundleresources/privacy-manifest-files",
  sdkReqs: "https://developer.apple.com/support/third-party-SDK-requirements/",
  review: "https://developer.apple.com/app-store/review/guidelines/",
  dpla: "https://developer.apple.com/support/terms/apple-developer-program-license-agreement/",
  swiftTesting: "https://developer.apple.com/documentation/testing",
  testflight: "https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview",
  keychain: "https://developer.apple.com/documentation/security/keychain-services",
  appAttest: "https://developer.apple.com/documentation/devicecheck/establishing-your-app-s-integrity",
  // Android
  arch: "https://developer.android.com/topic/architecture",
  compose: "https://developer.android.com/develop/ui/compose",
  kotlinFirst: "https://developer.android.com/kotlin/first",
  targetSdk: "https://developer.android.com/google/play/requirements/target-sdk",
  pageSizes: "https://developer.android.com/guide/practices/page-sizes",
  glance: "https://developer.android.com/develop/ui/compose/glance",
  fgs: "https://developer.android.com/develop/background-work/services/fgs/service-types",
  tiles: "https://developer.android.com/develop/ui/views/quicksettings-tiles",
  cars: "https://developer.android.com/training/cars",
  wear: "https://developer.android.com/training/wearables",
  composeTesting: "https://developer.android.com/develop/ui/compose/testing",
  testLab: "https://firebase.google.com/docs/test-lab",
  playTracks: "https://support.google.com/googleplay/android-developer/answer/9845334",
  playTesters: "https://support.google.com/googleplay/android-developer/answer/14151465",
  keystore: "https://developer.android.com/privacy-and-security/keystore",
  integrity: "https://developer.android.com/google/play/integrity/overview",
  playCode: "https://support.google.com/googleplay/android-developer/answer/9888379",
  androidKmp: "https://developer.android.com/kotlin/multiplatform",
  // Flutter
  flutterArch: "https://docs.flutter.dev/resources/architectural-overview",
  impeller: "https://docs.flutter.dev/perf/impeller",
  flutterPlatforms: "https://docs.flutter.dev/reference/supported-platforms",
  flutterReleases: "https://docs.flutter.dev/release/whats-new",
  flutterInterop: "https://docs.flutter.dev/interop",
  platformViews: "https://docs.flutter.dev/platform-integration/android/platform-views",
  flutterGlass: "https://github.com/flutter/flutter/issues/170310",
  cupertinoPkg: "https://docs.flutter.dev/release/breaking-changes/material-ui-and-cupertino-ui",
  addToApp: "https://docs.flutter.dev/add-to-app",
  flutterA11y: "https://docs.flutter.dev/ui/accessibility",
  flutterPerf: "https://docs.flutter.dev/perf/best-practices",
  // React Native
  rnArch: "https://reactnative.dev/architecture/landing-page",
  rn082: "https://reactnative.dev/blog/2025/10/08/react-native-0.82",
  rn084: "https://reactnative.dev/blog/2026/02/11/react-native-0.84",
  rn089: "https://reactnative.dev/blog/2026/12/09/react-native-0.89",
  rnSupport: "https://github.com/reactwg/react-native-releases/blob/main/docs/support.md",
  rnComponents: "https://reactnative.dev/docs/intro-react-native-components",
  rnFramework: "https://reactnative.dev/docs/environment-setup",
  turboModules: "https://reactnative.dev/docs/turbo-native-modules-introduction",
  expoModules: "https://docs.expo.dev/modules/overview/",
  rnExisting: "https://reactnative.dev/docs/integration-with-existing-apps",
  easUpdate: "https://docs.expo.dev/eas-update/introduction/",
  expoGlass: "https://docs.expo.dev/versions/latest/sdk/glass-effect/",
  rn077: "https://reactnative.dev/blog/2025/01/21/version-0.77",
  rnPerf: "https://reactnative.dev/docs/performance",
  // Kotlin Multiplatform
  kmp: "https://kotlinlang.org/docs/multiplatform/kmp-overview.html",
  kmpPlatforms: "https://kotlinlang.org/docs/multiplatform/supported-platforms.html",
  swiftExport: "https://kotlinlang.org/docs/native-swift-export.html",
  expectActual: "https://kotlinlang.org/docs/multiplatform/multiplatform-expect-actual.html",
  kmpExisting: "https://kotlinlang.org/docs/multiplatform/multiplatform-integrate-in-existing-app.html",
};

/* ------------------------------------------------------------------ */
/* Tables                                                              */
/* ------------------------------------------------------------------ */

const ROUTES: ReactNode[][] = [
  ["Two native apps", "Swift for iOS, Kotlin for Android", "Nothing between the apps, except the backend", "Each app uses its platform’s own tools and controls"],
  ["Flutter", "Dart", "Screens and logic", "Flutter draws every pixel itself"],
  ["React Native", "JavaScript or TypeScript, with React", "Screens and logic", "React components become real iOS and Android views"],
  ["Kotlin Multiplatform", "Kotlin, plus Swift for iOS screens", "Logic by default; screens too, if you choose Compose Multiplatform", "Native screens, or shared screens drawn by Compose"],
];

const NATIVE: ReactNode[][] = [
  ["Language", <>Swift. <X key="x" href={SRC.xcode27}>Xcode 27 includes Swift 6.4</X></>, <>Kotlin. Android has been <X key="k" href={SRC.kotlinFirst}>Kotlin-first since 2019</X></>],
  ["UI toolkit", <>SwiftUI, which Apple calls <X key="s" href={SRC.wwdc26}>“the best way to build apps for any Apple device”</X>, alongside UIKit</>, <>Jetpack Compose, <X key="c" href={SRC.compose}>Android’s recommended modern toolkit</X>, alongside the older View system</>],
  ["Mixing old and new", <>SwiftUI and UIKit embed each other, for example with <X key="h" href={SRC.hosting}>UIHostingController</X></>, "Compose and Views embed each other in the same screen"],
  ["Recommended structure", "No single official pattern; SwiftUI apps usually separate views from observable state", <>Google’s <X key="a" href={SRC.arch}>architecture guide</X>: a UI layer, a data layer, an optional domain layer, one-way data flow and Hilt for dependency injection</>],
  ["Tools", "Xcode on a Mac. Xcode 27 is current", "Android Studio on Mac, Windows or Linux"],
  ["Design language", "Liquid Glass since iOS 26", "Material Design"],
  ["Store minimum", <>Uploads must be <X key="r" href={SRC.appleReqs}>built with Xcode 26 or later</X>{" "}and, since September 9, 2026, target iOS 13 or later</>, <>New apps and updates must <X key="t" href={SRC.targetSdk}>target Android 16 (API level 36)</X>{" "}since August 31, 2026</>],
  ["Tests", <><X key="st" href={SRC.swiftTesting}>Swift Testing</X>{" "}and XCTest, including UI tests</>, <><X key="ct" href={SRC.composeTesting}>Compose testing APIs</X>{" "}and Espresso</>],
  ["Secure storage", <><X key="kc" href={SRC.keychain}>Keychain</X></>, <><X key="ks" href={SRC.keystore}>Android Keystore</X></>],
  ["Beta testing", <><X key="tf" href={SRC.testflight}>TestFlight</X>: up to 10,000 external testers; each build lasts 90 days</>, <><X key="pt" href={SRC.playTracks}>Play testing tracks</X>: internal (up to 100), closed and open</>],
];

const APPROACHES: ReactNode[][] = [
  ["How the UI is drawn", "By each platform’s own controls", <>By Flutter’s <X key="i" href={SRC.impeller}>Impeller</X>{" "}renderer, not the system’s controls</>, <>As <X key="v" href={SRC.rnComponents}>real iOS and Android views</X>, created from React components</>, "Native controls, or Compose Multiplatform drawing shared screens"],
  ["Code that runs", "Compiled Swift and Kotlin", <>Dart <X key="d" href={SRC.flutterArch}>compiled to machine code</X>{" "}for release</>, <>JavaScript on the Hermes engine, talking to native code directly through <X key="j" href={SRC.rnArch}>JSI</X></>, "Kotlin: JVM bytecode on Android, native machine code on iOS"],
  ["What is shared", "Nothing (except the backend)", "Screens and logic", "Screens and logic", "Logic by default; you choose how much more"],
  ["Calling platform APIs", "Directly", <>Plugins, or your own Swift and Kotlin code connected through generators such as <X key="p" href={SRC.flutterInterop}>Pigeon, FFIgen or JNIgen</X></>, <>Libraries, or your own <X key="t" href={SRC.turboModules}>Turbo Native Modules</X>{" "}or <X key="e" href={SRC.expoModules}>Expo modules</X></>, <>Directly, from platform-specific Kotlin code joined to shared code by interfaces or <X key="ea" href={SRC.expectActual}>expected and actual declarations</X></>],
  ["When the OS redesigns", "Standard controls update when you rebuild", "Flutter must re-create the look in its own widgets", "System controls follow the OS; custom ones do not", "Native screens update; shared Compose screens do not"],
  ["Upgrade rhythm", "Yearly OS and SDK cycles", <>A stable release <X key="r" href={SRC.flutterReleases}>about every three months</X></>, <>About every two months in 2026; only the <X key="sp" href={SRC.rnSupport}>three latest minor versions</X>{" "}are supported</>, "Kotlin releases, plus your Android and Xcode tools"],
  ["Skills you need", "A Swift team and a Kotlin team", "Dart, plus some Swift and Kotlin", "React and TypeScript, plus some Swift and Kotlin", "Kotlin, plus Swift for the iPhone app"],
];

const PERFORMANCE: ReactNode[][] = [
  ["Two native apps", "Few layers between your code and the system", "Poor code, too much work on the main thread, heavy images"],
  ["Flutter", "Ahead-of-time compiled Dart and its own renderer, so animations behave the same on both platforms", <>Embedding native views such as maps or web views, which in the default hybrid composition mode <X key="p" href={SRC.platformViews}>costs frame rate on Android</X></>],
  ["React Native", "Native views, and direct calls between JavaScript and native code since the New Architecture", <>Long work on the JavaScript thread: <X key="r" href={SRC.rnPerf}>if it stalls for a frame, that frame is dropped</X>; old libraries that were never updated</>],
  ["Kotlin Multiplatform", "Shared logic compiles to each platform’s native format; screens can stay fully native", "Shared Compose screens on iOS carry their own renderer; Kotlin and Swift interop needs care at the boundary"],
];

const FEATURES: ReactNode[][] = [
  [<>Home screen widgets (<X key="w" href={SRC.widgetkit}>WidgetKit</X>)</>, "iOS", "A widget extension with SwiftUI views, in every approach"],
  [<><X key="l" href={SRC.liveActivities}>Live Activities</X>{" "}and the Dynamic Island</>, "iOS", "Built on WidgetKit and SwiftUI, in a widget extension"],
  [<>Siri, Shortcuts and Spotlight (<X key="a" href={SRC.appIntents}>App Intents</X>)</>, "iOS", "Swift code in the app or an extension"],
  [<><X key="c" href={SRC.carplay}>CarPlay</X>{" "}and <X key="ac" href={SRC.appClip}>App Clips</X></>, "iOS", "CarPlay templates need an entitlement; an App Clip is its own target"],
  [<>Home screen widgets (<X key="g" href={SRC.glance}>Jetpack Glance</X>)</>, "Android", "Kotlin, built on the Compose runtime"],
  [<><X key="ws" href={SRC.wear}>Wear OS</X>{" "}and <X key="au" href={SRC.cars}>Android Auto</X></>, "Android", "Compose for Wear OS; the Android for Cars App Library, or media sessions for audio apps"],
  [<><X key="t" href={SRC.tiles}>Quick Settings tiles</X>{" "}and <X key="f" href={SRC.fgs}>foreground services</X></>, "Android", "A TileService; each foreground service must declare a type since Android 14"],
  ["Camera, Bluetooth, location, payments, biometrics", "Both", "Usually available as maintained plugins or libraries, or written once per platform and shared behind one interface"],
];

const RELEASE: ReactNode[][] = [
  ["Unit tests", "Swift Testing or XCTest; JUnit", "Dart tests, once for both", "JavaScript tests, once for both", "Shared Kotlin tests, once for both"],
  ["UI tests", "XCTest UI tests; Compose testing or Espresso", "Flutter integration tests, plus native tests for native parts", "Community tools such as Detox or Maestro, plus native tests", "Native UI tests per platform; Compose tests if screens are shared"],
  ["Updates without review", "None: every change is a store build", "No official mechanism; third-party code push exists", <>JavaScript and assets only, for example with <X key="e" href={SRC.easUpdate}>Expo Update</X>; native changes need a store build</>, "None: every change is a store build"],
];

const UPKEEP: ReactNode[][] = [
  ["Apple SDK minimum", "Rises yearly. Since April 28, 2026 uploads need Xcode 26", "Every approach. The framework must support the new SDK first"],
  ["Google Play target level", "Rises yearly. API 36 for new apps and updates since August 31, 2026", "Every approach. Plugins must keep up"],
  [<>16 KB memory pages (<X key="p" href={SRC.pageSizes}>Google Play</X>)</>, "From February 1, 2027, app updates that do not support 16 KB pages cannot be released", "Apps that ship native .so libraries: Flutter, React Native and any SDK using the NDK. Apps written only in Kotlin or Java, with no native libraries in any dependency, already comply"],
  [<>Liquid Glass (<X key="g" href={SRC.glassOptOut}>opt-out key</X>)</>, "Ignored when you build with the iOS 27 SDK", "Every iOS app; most work for custom UI and for Flutter"],
  ["Framework upgrades", "Flutter about quarterly; React Native about every two months; Kotlin and Compose with your tools", "Cross-platform apps. Skipped upgrades pile up"],
  ["Plugins and libraries", "Abandoned packages, breaking changes, privacy manifests", "Cross-platform apps most, native apps too"],
];

const DECIDE: ReactNode[][] = [
  ["Do both platforms launch together?", "Shared code helps most when they do", "One platform first makes native for that platform simpler"],
  ["How much depends on platform-only features?", "A few: shared code with native modules", "Widgets, watch, car, background work at the core: native, or KMP with native screens"],
  ["Should it feel like iOS on iPhone and Android on Android?", "React Native, KMP with native screens, or native", "A single branded look on both: Flutter fits naturally"],
  ["Who maintains it in three years?", "A React team: React Native. Kotlin skills: KMP", "Separate iOS and Android teams already: native stays simplest"],
  ["Is there an existing app?", "Add shared code gradually", "A rewrite only when the old code blocks the business"],
  ["What would hurt most if it were slow?", "Prototype that screen first, in release mode, on your slowest target phone", "Choose from the measurement, not a benchmark"],
];

const SCENARIOS: ReactNode[][] = [
  ["Consumer startup: MVP on iOS and Android", "Flutter or React Native", "One team ships both apps and tests the idea. Pick React Native if the team knows React, Flutter if a single custom design matters. Keep the backend separate so the app can be rebuilt later if the product changes"],
  ["Heavy hardware integration: Bluetooth devices, background location, camera pipelines", "Native, or KMP with native screens", "The hard parts are platform code either way. With shared UI, every device feature crosses a bridge you must maintain. KMP can still share protocol and data logic"],
  ["Enterprise app with platform-specific workflows: managed devices, widgets, shortcuts, offline field work", "Native, or KMP with native screens; React Native if most screens are forms", "Platform features and long support periods favor native code. Shared logic keeps business rules identical"],
  ["One consistent branded interface on both platforms", "Flutter", "It draws the same pixels everywhere, so the brand looks identical. Budget time for iOS and Android habits such as back gestures and text selection"],
  ["Existing native app considering cross-platform", "Usually gradual: KMP for shared logic, or one new feature in Flutter or React Native", "A full rewrite stops feature work and risks regressions. Add shared code screen by screen and measure before going further"],
];

/* ------------------------------------------------------------------ */
/* FAQ and sources                                                     */
/* ------------------------------------------------------------------ */

const QUESTIONS: { q: string; a: ReactNode }[] = [
  {
    q: "Is a cross-platform app slower than a native app?",
    a: (
      <p>
        Not necessarily. Most business apps can reach smooth scrolling and animation in Flutter or React Native, and Kotlin Multiplatform logic compiles to each platform’s native format. Problems appear in specific places: embedded native views in Flutter, long JavaScript work in React Native, or heavy graphics and real-time processing. Build the most demanding screen first and measure it in a release build on your slowest target phone.
      </p>
    ),
  },
  {
    q: "Is native development always more expensive?",
    a: (
      <p>
        No. Two native apps mean two codebases, but a cross-platform app still needs platform work, plugin maintenance and framework upgrades. For a simple app on both platforms, shared code usually costs less. For an app built around platform-only features, native can cost less over its life because there is no framework layer to maintain. We do not publish percentages because the answer depends on the app.
      </p>
    ),
  },
  {
    q: "Can I switch from cross-platform to native later?",
    a: (
      <p>
        Yes, and it does not have to be all at once. Both Flutter and React Native apps can contain native screens, so you can replace the most demanding parts first. Keeping business logic on the server, or in Kotlin Multiplatform, makes either move cheaper.
      </p>
    ),
  },
  {
    q: "Flutter, React Native or Kotlin Multiplatform: which should I pick?",
    a: (
      <p>
        Flutter suits a custom, identical design on both platforms. React Native suits teams that already use React and want each app to use real platform controls. Kotlin Multiplatform suits teams with Kotlin skills, existing Android apps, or apps that need fully native screens with shared rules. Our{" "}
        <A href="/compare/flutter-vs-react-native/">Flutter and React Native comparison</A>{" "}goes further on those two.
      </p>
    ),
  },
  {
    q: "Can a cross-platform app be updated without App Store review?",
    a: (
      <p>
        Partly. React Native apps can update JavaScript and images over the air, but Apple allows downloaded interpreted code only if it{" "}
        <X href={SRC.dpla}>does not change the app’s primary purpose</X>{" "}or bypass security, and Google Play bans downloading executable code outside Play except{" "}
        <X href={SRC.playCode}>code run in a virtual machine or interpreter</X>. Native code changes always need a store release. Use over-the-air updates for fixes, not new features.
      </p>
    ),
  },
  {
    q: "Does a cross-platform app pass App Store and Google Play review the same way?",
    a: (
      <p>
        Yes. Reviewers judge the app, not the framework. You still submit two builds and meet each store’s rules, including Apple’s privacy manifests and Google Play’s target level. Our guide on{" "}
        <A href="/blogs/how-to-publish-an-app">how to publish an app</A>{" "}walks through both stores.
      </p>
    ),
  },
  {
    q: "What does ClickMasters use?",
    a: (
      <p>
        Our published mobile apps, for a{" "}
        <A href="/case-studies/healthcare-telehealth-platform">telehealth platform</A>{" "}and a fleet driver app, were built with React Native. We have not yet published a native or Flutter case study, so ask us about experience close to your project. We recommend the approach that fits the app, including native when that is the better answer.
      </p>
    ),
  },
];

const SOURCES = [
  { label: "Apple: upcoming App Store requirements", href: SRC.appleReqs },
  { label: "Apple: adopting Liquid Glass", href: SRC.glass },
  { label: "Apple: UIDesignRequiresCompatibility", href: SRC.glassOptOut },
  { label: "Apple: WidgetKit", href: SRC.widgetkit },
  { label: "Apple: third-party SDK requirements", href: SRC.sdkReqs },
  { label: "Apple: App Review Guidelines", href: SRC.review },
  { label: "Apple Developer Program License Agreement", href: SRC.dpla },
  { label: "Android: guide to app architecture", href: SRC.arch },
  { label: "Android: target API level requirements", href: SRC.targetSdk },
  { label: "Android: support 16 KB page sizes", href: SRC.pageSizes },
  { label: "Google Play: Device and Network Abuse policy", href: SRC.playCode },
  { label: "Android: Kotlin Multiplatform", href: SRC.androidKmp },
  { label: "Flutter: architectural overview", href: SRC.flutterArch },
  { label: "Flutter: Impeller rendering engine", href: SRC.impeller },
  { label: "Flutter: supported platforms", href: SRC.flutterPlatforms },
  { label: "Flutter: add to an existing app", href: SRC.addToApp },
  { label: "Flutter issue 170310: Liquid Glass in Cupertino widgets", href: SRC.flutterGlass },
  { label: "React Native: the New Architecture", href: SRC.rnArch },
  { label: "React Native 0.89 release", href: SRC.rn089 },
  { label: "React Native: integration with existing apps", href: SRC.rnExisting },
  { label: "React Native: performance overview", href: SRC.rnPerf },
  { label: "Expo: Expo Update", href: SRC.easUpdate },
  { label: "Kotlin Multiplatform overview", href: SRC.kmp },
  { label: "Kotlin Multiplatform: supported platforms and stability", href: SRC.kmpPlatforms },
  { label: "Kotlin: Swift export", href: SRC.swiftExport },
];

const RELATED: LinkItem[] = [
  { label: "iOS app development", href: IOS },
  { label: "Android app development", href: ANDROID },
  { label: "Cross-platform app development", href: CROSS },
  { label: "Native, hybrid or cross-platform", href: "/compare/native-vs-hybrid-vs-cross-platform/" },
  { label: "How to publish an app", href: "/blogs/how-to-publish-an-app" },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

/** How each route turns code into pixels. Text only, readable without CSS. */
function RenderDiagram() {
  const rows = [
    { name: "Native", steps: ["Swift / Kotlin", "System controls", "Screen"] },
    { name: "React Native", steps: ["TypeScript", "JSI", "System controls", "Screen"] },
    { name: "Flutter", steps: ["Dart", "Impeller renderer", "Screen"] },
    { name: "Kotlin Multiplatform", steps: ["Shared Kotlin logic", "SwiftUI / Compose screens", "Screen"] },
  ];
  return (
    <figure className="mt-10 max-w-3xl">
      <div className="grid gap-3">
        {rows.map((r) => (
          <div key={r.name} className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.03] p-4 sm:flex sm:items-center sm:gap-4">
            <p className="text-sm font-medium text-white/90 sm:w-44 sm:shrink-0">{r.name}</p>
            <ol className="mt-2 flex flex-wrap items-center gap-2 sm:mt-0" aria-label={`${r.name}: how code reaches the screen`}>
              {r.steps.map((step, i) => (
                <li key={step} className="flex items-center gap-2 text-xs text-white/65">
                  <span className="rounded-full border border-white/15 px-3 py-1">{step}</span>
                  {i < r.steps.length - 1 && <span aria-hidden="true" className="text-cyan-300/70">→</span>}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      <figcaption className="mt-4 text-sm text-white/55">
        Flutter skips the system’s controls and draws everything itself. React Native and native apps end in the system’s own controls.
      </figcaption>
    </figure>
  );
}

export function NativeOrCrossPlatformArticle() {
  return (
    <ArticleShell
      a={ARTICLE}
      toc={TOC}
      intro={
        <>
          <p>
            You need an app on iPhone and Android. The first big decision is whether to build two native apps or share code between them, and if you share, with what. Most guides answer with a pros-and-cons list and a percentage nobody can source. This one explains how each approach actually works, what changed in 2026, and how to decide for your app.
          </p>
          <p className="mt-5">
            It is written for founders, product owners and IT leaders, with enough technical detail for the engineers advising them. Platform, framework and store facts were checked on official documentation, linked beside each claim.
          </p>
        </>
      }
      shortAnswer={{
        title: "Native or cross-platform app: the short answer",
        body: (
          <List
            items={[
              <><strong className={strong}>Choose native</strong>{" "}(Swift and Kotlin) when the app is built around platform-only features, needs each platform’s newest design on day one, or you already run separate iOS and Android teams.</>,
              <><strong className={strong}>Choose Flutter</strong>{" "}for one custom, identical design on both platforms from a single team.</>,
              <><strong className={strong}>Choose React Native</strong>{" "}when your team knows React and you want real platform controls on each phone.</>,
              <><strong className={strong}>Choose Kotlin Multiplatform</strong>{" "}to share business logic while keeping native screens, especially if you already have an Android app.</>,
              <><strong className={strong}>Whatever you pick,</strong>{" "}some platform-specific work remains: widgets, store rules, permissions and two releases.</>,
            ]}
          />
        ),
      }}
    >
      <Section id="routes">
        <Header toc={TOC} id="routes-heading" copy={{ kicker: "Start here", title: "The four realistic routes to iOS and Android", lead: "“Cross-platform” is not one thing. The three main frameworks share different amounts of code and draw the screen in different ways." }} />
        <Rows caption="Four ways to build for iOS and Android" head={["Route", "Language", "What is shared", "How the screen is drawn"]} rows={ROUTES} />
        <RenderDiagram />
        <p className={prose}>
          Web-based hybrid apps, which run a website inside an app shell, are a fifth option for simple content apps. We compare all three families on{" "}
          <A href="/compare/native-vs-hybrid-vs-cross-platform/">native, hybrid and cross-platform</A>. This guide focuses on the four routes above, because they are what most new business apps choose between.
        </p>
      </Section>

      <Section id="native">
        <Header toc={TOC} id="native-heading" copy={{ kicker: "Native", title: "Swift and SwiftUI vs Kotlin and Jetpack Compose", lead: "“Native” means each app is written with its platform’s own language, toolkit and tools. In 2026 the two platforms look more alike than ever, but they are still two separate apps." }} />
        <Rows caption="Native iOS and Android development compared, as of December 2026" head={["Area", "iOS", "Android"]} rows={NATIVE} />
        <p className={prose}>
          Both platforms moved to declarative UI: you describe the screen for a given state, and the toolkit updates it. A developer who knows SwiftUI can read Compose, and the reverse. They still have to write it twice, test it twice and follow two sets of design guidelines. Xcode only runs on macOS, so iOS builds need a Mac whichever approach you choose: your own, or a cloud build service.
        </p>
        <p className={prose}>
          For a deeper look at each platform, see our{" "}
          <A href={IOS}>iOS app development</A>{" "}and{" "}
          <A href={ANDROID}>Android app development</A>{" "}pages, which cover SwiftUI and UIKit, Compose, architecture and each store’s rules.
        </p>
      </Section>

      <Section id="how-shared">
        <Header toc={TOC} id="how-shared-heading" copy={{ kicker: "Shared code", title: "How Flutter, React Native and Kotlin Multiplatform really work", lead: "Many comparisons get this wrong, and the differences explain almost every trade-off later in this guide." }} />
        <h3 className={h3}>Flutter: draws every pixel itself</h3>
        <p className={prose}>
          Flutter{" "}
          <X href={SRC.flutterArch}>has its own implementation of each control</X>{" "}instead of using the system’s. Your Dart code is compiled to machine code for release, and Flutter’s{" "}
          <X href={SRC.impeller}>Impeller</X>{" "}engine renders the result. Impeller is the only renderer on iOS and the default on Android API 29 and later; older or non-Vulkan Android devices fall back to OpenGL. Because Flutter paints the screen, an app looks identical everywhere, and it must re-create any new system look itself. As of December 2026 the current release is 3.50, and it supports{" "}
          <X href={SRC.flutterPlatforms}>iOS 15 and Android 7 (API 24) or later</X>.
        </p>
        <h3 className={h3}>React Native: real native views, driven by JavaScript</h3>
        <p className={prose}>
          React Native{" "}
          <X href={SRC.rnComponents}>creates the corresponding Android and iOS views</X>{" "}for your React components, so a button is a real platform view. The old asynchronous “bridge” is gone. The New Architecture replaced it with{" "}
          <X href={SRC.rnArch}>JSI</X>{" "}(the JavaScript Interface), which lets JavaScript and native code call each other directly instead of passing messages. It has been the only architecture since{" "}
          <X href={SRC.rn082}>version 0.82</X>, and Hermes V1 became the default JavaScript engine in{" "}
          <X href={SRC.rn084}>0.84</X>. The current version is{" "}
          <X href={SRC.rn089}>0.89</X>, from December 2026. React Native now{" "}
          <X href={SRC.rnFramework}>recommends starting new apps with a framework</X>{" "}such as Expo.
        </p>
        <h3 className={h3}>Kotlin Multiplatform: share the logic, choose about the screens</h3>
        <p className={prose}>
          Kotlin Multiplatform lets you{" "}
          <X href={SRC.kmp}>share all of your business logic while keeping the UI native</X>, or share screens too with Compose Multiplatform. Both are{" "}
          <X href={SRC.kmpPlatforms}>stable on Android and iOS</X>, and Google{" "}
          <X href={SRC.androidKmp}>officially supports it</X>{" "}for sharing business logic, with Jetpack libraries such as Room, DataStore, Lifecycle and ViewModel available. Where shared code needs a platform feature, it declares what it expects and each platform supplies the actual implementation. On iOS the shared code appears as a framework that Swift calls. A more natural{" "}
          <X href={SRC.swiftExport}>Swift export</X>{" "}is still in beta as of Kotlin 2.5.
        </p>
        <Note title="What none of them remove">
          Every approach still needs someone who can read Swift and Kotlin, a Mac or cloud Mac builds for iOS, two store listings, and platform code for features the framework does not cover. Shared code reduces platform work. It does not remove it.
        </Note>
      </Section>

      <Section id="compare">
        <Header toc={TOC} id="compare-heading" copy={{ kicker: "Comparison", title: "Native vs Flutter vs React Native vs Kotlin Multiplatform", lead: "The same questions, answered for each approach. Facts as of December 2026." }} />
        <Rows caption="Native, Flutter, React Native and Kotlin Multiplatform compared" head={["Question", "Native", "Flutter", "React Native", "Kotlin Multiplatform"]} rows={APPROACHES} minWidth="md:min-w-[880px]" />
        <p className={prose}>
          Our{" "}
          <A href={CROSS}>cross-platform app development</A>{" "}page goes further on what each framework lets you share and how we choose between them for a project.
        </p>
      </Section>

      <Section id="performance">
        <Header toc={TOC} id="performance-heading" copy={{ kicker: "Performance", title: "Performance: where each approach can struggle", lead: "“Native is faster” is too simple. All four can hit smooth frame rates for typical business screens. Each has specific weak spots." }} />
        <p className={prose}>
          The target is the same everywhere. React Native’s docs ask for{" "}
          <X href={SRC.rnPerf}>at least 60 frames per second</X>, about 16.67 ms per frame. Flutter’s{" "}
          <X href={SRC.flutterPerf}>performance guide</X>{" "}notes that 120 Hz phones leave under 8 ms per frame in total. What differs is where the time goes:
        </p>
        <Rows caption="Performance and rendering considerations by approach" head={["Approach", "Strength", "Where it can struggle"]} rows={PERFORMANCE} />
        <p className={prose}>
          Two rules matter more than the choice of framework. Measure in release or profile builds, because debug builds of every framework are much slower. And test on the slowest phone your customers actually use, not the newest one on the developer’s desk. If one screen worries you, such as a live map, video or a long animated list, build that screen first in the candidate framework and measure it before you commit.
        </p>
      </Section>

      <Section id="design">
        <Header toc={TOC} id="design-heading" copy={{ kicker: "User experience", title: "Look and feel: platform habits and the Liquid Glass test", lead: "iPhone and Android users expect different navigation, gestures and controls. Each approach handles that differently, and 2026 gave a clear test case." }} />
        <p className={prose}>
          With iOS 26, Apple introduced{" "}
          <X href={SRC.glass}>Liquid Glass</X>, a new material for bars, sheets and controls. Standard SwiftUI and UIKit components adopt it automatically when the app is built with the latest SDK. A{" "}
          <X href={SRC.glassOptOut}>temporary opt-out key</X>{" "}let apps keep the old design, but the system ignores it for apps built with the iOS 27 SDK. Here is how each approach coped:
        </p>
        <List
          items={[
            <><strong className={strong}>Native:</strong>{" "}rebuild with the new SDK, then fix custom views using the new glass APIs.</>,
            <><strong className={strong}>React Native:</strong>{" "}screens built from system controls and native navigation pick up system styling, because they are platform views. For custom views, Expo offers an official{" "}<X href={SRC.expoGlass}>glass effect component</X>{" "}for iOS 26 and later.</>,
            <><strong className={strong}>Flutter:</strong>{" "}Flutter’s Cupertino widgets draw their own iOS look, so they do not change automatically. Support is tracked in{" "}<X href={SRC.flutterGlass}>an open Flutter issue</X>, and the Cupertino library now{" "}<X href={SRC.cupertinoPkg}>ships as a separate package</X>, so iOS-style updates no longer wait for Flutter releases. Official Liquid Glass widgets have not shipped yet, so teams wanting the look today use community packages.</>,
            <><strong className={strong}>Kotlin Multiplatform:</strong>{" "}native SwiftUI screens update like any native app; shared Compose screens do not.</>,
          ]}
        />
        <p className={prose}>
          The same pattern applies to any future redesign. It is not a reason to rule Flutter out: many products want one branded look on both platforms, and Flutter is very good at that. It is a reason to decide early whether your app should look like iOS on iPhone, or like your brand everywhere. Accessibility follows the same logic. Native and React Native inherit platform accessibility from system views, while Flutter builds its own{" "}
          <X href={SRC.flutterA11y}>accessibility support</X>{" "}on top of the operating system’s. All of them need testing with VoiceOver and TalkBack.
        </p>
      </Section>

      <Section id="features">
        <Header toc={TOC} id="features-heading" copy={{ kicker: "Native features", title: "Device features and platform APIs", lead: "Common features have mature plugins in every framework. Some features, though, need platform code whatever you choose." }} />
        <Rows caption="Platform features and what they require" head={["Feature", "Platform", "What it takes"]} rows={FEATURES} />
        <p className={prose}>
          The question is not whether a framework can reach native code. All three can. It is how much of your app lives in that native code. If widgets, a watch app, car integration or background work are central to the product, a shared-code app becomes a native app with a shared shell, and you maintain the boundary between them.
        </p>
        <p className={prose}>
          Third-party plugins deserve a check before you commit. Look at who maintains each one, when it was last released, and whether it supports the framework’s current version. React Native libraries that never moved to the New Architecture, or Flutter plugins that ship old native libraries, are a common source of upgrade pain. Our note on{" "}
          <A href="/resources/security-compliance/third-party-dependency-risk/">third-party dependency risk</A>{" "}covers how to assess them.
        </p>
      </Section>

      <Section id="security">
        <Header toc={TOC} id="security-heading" copy={{ kicker: "Security", title: "Security and privacy requirements", lead: "The platform’s rules apply to the app, not the framework. A cross-platform app has the same duties and sometimes more dependencies to vet." }} />
        <List
          items={[
            <><strong className={strong}>Store secrets in the platform’s secure storage:</strong>{" "}the{" "}<X href={SRC.keychain}>Keychain</X>{" "}on iOS and the{" "}<X href={SRC.keystore}>Android Keystore</X>{" "}on Android. Frameworks reach them through plugins; check that the plugin really uses them.</>,
            <><strong className={strong}>Never ship secret keys in the app.</strong>{" "}Compiled Dart, Hermes bytecode and native code can all be inspected. Keep secrets on the server.</>,
            <><strong className={strong}>Privacy manifests.</strong>{" "}Apple requires a{" "}<X href={SRC.privacyManifest}>privacy manifest</X>{" "}for required-reason APIs, including those used by SDKs. Its{" "}<X href={SRC.sdkReqs}>list of SDKs</X>{" "}that need a manifest and signature includes Flutter, several Flutter plugins and Hermes, so cross-platform apps must keep these dependencies current.</>,
            <><strong className={strong}>App integrity.</strong>{" "}Google’s{" "}<X href={SRC.integrity}>Play Integrity API</X>{" "}and Apple’s{" "}<X href={SRC.appAttest}>App Attest</X>{" "}let your server check it is talking to your genuine app. Both are available to every approach, natively or through a plugin.</>,
          ]}
        />
      </Section>

      <Section id="testing">
        <Header toc={TOC} id="testing-heading" copy={{ kicker: "Quality", title: "Testing and release workflows", lead: "Shared code lets you write some tests once. It does not let you skip testing either platform." }} />
        <Rows caption="Testing and release workflows by approach" head={["Stage", "Native", "Flutter", "React Native", "Kotlin Multiplatform"]} rows={RELEASE} minWidth="md:min-w-[880px]" />
        <p className={prose}>
          Every approach still ends in two signed builds, two store reviews and testing on real devices of both platforms, for example through{" "}
          <X href={SRC.testLab}>Firebase Test Lab</X>, which runs real Android and iOS devices.
        </p>
        <p className={prose}>
          Over-the-air updates are often sold as a cross-platform advantage, so be precise. Apple’s guidelines say apps may not download code that{" "}
          <X href={SRC.review}>introduces or changes features or functionality</X>, and its license agreement allows downloaded interpreted code only if it does not change the app’s primary purpose or bypass security. Google Play bans downloading executable code outside Play, with an exception for code that runs in a virtual machine or interpreter with only indirect access to Android APIs. Expo’s own docs say{" "}
          <X href={SRC.easUpdate}>Expo Update</X>{" "}cannot change native code, permissions or the SDK version. Treat these updates as a way to ship fixes fast, not to skip review for new features.
        </p>
        <p className={prose}>
          Two store rules catch new teams out in every approach: Google Play requires new personal developer accounts to run a closed test with{" "}
          <X href={SRC.playTesters}>at least 12 testers for 14 days</X>, and TestFlight builds expire after 90 days. Our guide on{" "}
          <A href="/blogs/how-to-publish-an-app">how to publish an app</A>{" "}covers both stores step by step, and our notes on{" "}
          <A href="/resources/qa-testing/mobile-app-testing-devices/">choosing test devices</A>{" "}help build the device list.
        </p>
      </Section>

      <Section id="upkeep">
        <Header toc={TOC} id="upkeep-heading" copy={{ kicker: "Long term", title: "Upgrades and maintenance: the cost nobody quotes", lead: "An app is never finished. Apple and Google change their rules every year, and a cross-platform app adds the framework’s own cycle on top." }} />
        <Rows caption="Maintenance drivers for mobile apps, as of December 2026" head={["Driver", "What happens", "Who it affects"]} rows={UPKEEP} />
        <p className={prose}>
          The 16 KB rule is a good example of a hidden difference. Google says an app{" "}
          <X href={SRC.pageSizes}>written only in Java or Kotlin already supports 16 KB pages</X>. Flutter and React Native apps ship native engine libraries, so they need a framework version and plugins built for 16 KB. React Native has been{" "}
          <X href={SRC.rn077}>ready since 0.77</X>; the risk is usually an older plugin or SDK. Kotlin Multiplatform code compiles to JVM bytecode on Android, so it is unaffected unless it adds native libraries.
        </p>
        <p className={prose}>
          React Native supports{" "}
          <X href={SRC.rnSupport}>only its three latest minor versions</X>{" "}and released about every two months in 2026, from{" "}
          <X href={SRC.rn084}>0.84 in February</X>{" "}to{" "}
          <X href={SRC.rn089}>0.89 in December</X>. Flutter releases about quarterly. Neither is a problem if you upgrade in small steps. Both become expensive if an app is left for two years and then needs a store-required update in a hurry.
        </p>
      </Section>

      <Section id="team">
        <Header toc={TOC} id="team-heading" copy={{ kicker: "People and budget", title: "Team skills, workflow and what drives cost", lead: "The best technical choice is the one your team can maintain. Cost follows from team shape and product scope, not from a fixed percentage." }} />
        <List
          items={[
            <><strong className={strong}>Two native teams:</strong>{" "}each moves at its platform’s pace and adopts new features first. The work is to keep features, analytics and releases in step.</>,
            <><strong className={strong}>One Flutter team:</strong>{" "}one codebase and one design system. Needs at least one person comfortable with Swift and Kotlin for plugins and store issues.</>,
            <><strong className={strong}>One React Native team:</strong>{" "}fits companies with React on the web, sharing skills and sometimes code. Also needs native skills for modules and upgrades.</>,
            <><strong className={strong}>Kotlin Multiplatform:</strong>{" "}Android developers write the shared code; iOS developers build SwiftUI screens on top. It needs both skills, but they work on one set of rules.</>,
          ]}
        />
        <p className={prose}>
          Cost drivers: how much is genuinely shared, the number of platform-only features, design complexity, how often the framework and plugins must be upgraded, and how long the app must be supported. A simple app on both platforms usually costs less with shared code. An app built around platform features can cost less natively over its life. For a figure for your app,{" "}
          <A href="/contact">contact us</A>{" "}for a free written quote.
        </p>
      </Section>

      <Section id="decide">
        <Header toc={TOC} id="decide-heading" copy={{ kicker: "Decision framework", title: "How to choose between native and cross-platform", lead: "Answer these six questions in order. The answers usually point clearly to one or two routes." }} />
        <Rows caption="Questions that decide native or cross-platform" head={["Question", "Points toward", "Or toward"]} rows={DECIDE} />
      </Section>

      <Section id="scenarios">
        <Header toc={TOC} id="scenarios-heading" copy={{ kicker: "Examples", title: "Five scenarios and the approach that usually fits", lead: "These are typical situations, not client projects. Real projects mix them, so treat each answer as a starting point." }} />
        <Rows caption="Which approach usually fits each scenario" head={["Scenario", "Usually fits", "Why"]} rows={SCENARIOS} />
      </Section>

      <Section id="migration">
        <Header toc={TOC} id="migration-heading" copy={{ kicker: "Existing apps", title: "Moving an existing native app to shared code", lead: "You rarely need a rewrite. All three frameworks can be added to a native app one piece at a time." }} />
        <List
          items={[
            <><strong className={strong}>Kotlin Multiplatform:</strong>{" "}move{" "}<X href={SRC.kmpExisting}>shared business logic</X>, such as the data layer, into a shared Kotlin module and grow it from there. Google notes you{" "}<X href={SRC.androidKmp}>don’t need to rewrite your whole application</X>{" "}to start. Screens stay as they are.</>,
            <><strong className={strong}>Flutter add-to-app:</strong>{" "}embed{" "}<X href={SRC.addToApp}>Flutter screens in a native app</X>. Each Flutter engine runs separately, multi-view mode is not supported on mobile, and you can only include one Flutter module per app.</>,
            <><strong className={strong}>React Native:</strong>{" "}officially{" "}<X href={SRC.rnExisting}>works well for adding a single view or user flow</X>{" "}to an existing native app.</>,
          ]}
        />
        <p className={prose}>
          During the transition you maintain two stacks, so plan an end state before starting. A full rewrite makes sense when the old code blocks every change, the original team is gone and the app is small enough to rebuild quickly. Even then, rebuild behind the existing app and release it when it matches. Our guide on{" "}
          <A href="/blogs/how-to-modernize-legacy-systems">modernizing legacy systems</A>{" "}covers the same trade-offs for larger systems.
        </p>
      </Section>

      <Section id="myths">
        <Header toc={TOC} id="myths-heading" copy={{ kicker: "Common claims", title: "Five myths about native and cross-platform apps" }} />
        <List
          ordered
          items={[
            <><strong className={strong}>“Cross-platform apps always perform worse.”</strong>{" "}Typical business screens run smoothly in all four approaches. Specific workloads, not the label, decide performance.</>,
            <><strong className={strong}>“Native is always more expensive.”</strong>{" "}Not over the life of an app built around platform features, where shared code adds a layer to maintain.</>,
            <><strong className={strong}>“Shared code means no platform work.”</strong>{" "}Widgets, store rules, permissions, signing and two releases remain.</>,
            <><strong className={strong}>“Flutter and React Native work the same way.”</strong>{" "}Flutter draws its own controls; React Native uses the platform’s. That single difference drives most trade-offs above.</>,
            <><strong className={strong}>“Every serious app needs native.”</strong>{" "}Many successful apps share code. The right answer depends on features, design, team and how long the app must live.</>,
          ]}
        />
      </Section>

      <Section id="questions">
        <Header toc={TOC} id="questions-heading" copy={{ kicker: "Quick answers", title: "Common questions about native and cross-platform apps" }} />
        <Questions items={QUESTIONS} />
      </Section>

      <Section id="sources">
        <Header toc={TOC} id="sources-heading" copy={{ kicker: "References", title: "Sources", lead: "Official documentation from Apple, Google, the Flutter and React Native teams and JetBrains, read on December 31, 2026. These change often." }} />
        <Sources items={SOURCES} />
      </Section>

      <Section id="next">
        <Header toc={TOC} id="next-heading" copy={{ kicker: "Next step", title: "Test the riskiest feature before you commit", lead: "List your must-have features, mark which ones are platform-specific, and pick the screen you are most worried about. That list is enough for a useful first conversation." }} />
        <NextStep
          body={
            <>
              Send it to us and we will tell you which route fits and why, including native when it is the better answer. We build{" "}
              <A href={IOS}>native iOS apps</A>,{" "}
              <A href={ANDROID}>native Android apps</A>{" "}and{" "}
              <A href={CROSS}>cross-platform apps</A>, and the quote is free and in writing.
            </>
          }
          ctaLabel="Send us your feature list"
          related={RELATED}
        />
      </Section>
    </ArticleShell>
  );
}

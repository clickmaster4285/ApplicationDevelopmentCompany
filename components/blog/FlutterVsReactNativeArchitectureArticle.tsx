// Blog article: Flutter vs React Native architecture
// (/blogs/flutter-vs-react-native-architecture).
//
// Keyword ownership: "flutter vs react native architecture" (+ for large apps,
// scalability, performance, state management, testing, long-term maintenance,
// React Native New Architecture, Flutter Impeller, Expo vs bare React Native).
// Engineering / informational intent. Not owned here:
// - /compare/flutter-vs-react-native: "flutter vs react native" (+ 2026, for
//   business, which is better). This article links to it.
// - /blogs/native-or-cross-platform-app: the native vs shared-code decision.
// - Flutter, React Native and Mobile development service pages: their
//   "... development services / company" terms.
//
// Claims policy: every framework fact was checked on the linked official page on
// December 31, 2026 (research record below). No benchmarks, package counts,
// star counts, prices or percentages. Company experience: published mobile apps
// are React Native; there is no published Flutter project. Scenarios are
// labeled examples, not client projects. Community libraries are named as
// community libraries, not official recommendations.
// Research record: docs/SEO-BLOG-FLUTTER-VS-REACT-NATIVE-ARCHITECTURE-2026-12.md
import type { ReactNode } from "react";
import { A, ArticleShell, CodeBlock, Header, List, NextStep, Note, Questions, Rows, Section, Sources, X, articleMetadata, h3, prose, strong, type ArticleInfo, type LinkItem, type TocItem } from "@/components/blog/ArticleParts";

export const ARTICLE: ArticleInfo = {
  path: "/blogs/flutter-vs-react-native-architecture",
  title: "Flutter vs React Native Architecture for Scalable Apps",
  description:
    "How Flutter and React Native differ in rendering, state, navigation, testing, security and upgrades, and how to choose for apps you will maintain for years.",
  h1: "Flutter vs React Native Architecture: Building Mobile Apps That Scale and Last",
  crumb: "Flutter vs React Native Architecture",
  published: "2026-12-31",
  modified: "2026-12-31",
  modifiedLabel: "December 31, 2026",
  modifiedPrefix: "Sources checked",
  readTime: "22 min read",
  section: "Mobile Apps",
  tags: ["Flutter", "React Native", "Mobile apps", "App architecture"],
  keywords: [
    "flutter vs react native architecture",
    "flutter vs react native for large apps",
    "flutter vs react native performance",
    "flutter vs react native state management",
    "react native new architecture",
    "flutter impeller",
    "flutter vs react native long-term maintenance",
    "expo vs bare react native",
  ],
  eyebrow: "Mobile Apps",
};

export const flutterVsReactNativeArchitectureMetadata = articleMetadata(ARTICLE);

const FLUTTER = "/mobile-app-development/flutter-app-development";
const RN = "/mobile-app-development/react-native";
const MOBILE = "/mobile-app-development/mobile-development";

const TOC: TocItem[] = [
  { id: "rendering", label: "Architecture and rendering" },
  { id: "languages", label: "Dart vs TypeScript" },
  { id: "ui", label: "UI and platform design" },
  { id: "performance", label: "Performance" },
  { id: "native", label: "Native integrations" },
  { id: "state", label: "State and app structure" },
  { id: "navigation", label: "Navigation and lifecycle" },
  { id: "workflow", label: "Workflow and builds" },
  { id: "testing", label: "Testing and debugging" },
  { id: "packages", label: "Packages and dependency risk" },
  { id: "security", label: "Security" },
  { id: "accessibility", label: "Accessibility and layout" },
  { id: "upgrades", label: "Upgrades and upkeep" },
  { id: "scaling", label: "Scaling the app and team" },
  { id: "scenarios", label: "Six scenarios" },
  { id: "myths", label: "Five myths" },
  { id: "questions", label: "Common questions" },
  { id: "sources", label: "Sources" },
  { id: "next", label: "Next step" },
];

/* Primary sources, each read on December 31, 2026. */
const SRC = {
  // Flutter and Dart
  flArch: "https://docs.flutter.dev/resources/architectural-overview",
  impeller: "https://docs.flutter.dev/perf/impeller",
  uiPerf: "https://docs.flutter.dev/perf/ui-performance",
  flPerf: "https://docs.flutter.dev/perf/best-practices",
  isolates: "https://docs.flutter.dev/perf/isolates",
  nullSafety: "https://dart.dev/null-safety",
  sealed: "https://dart.dev/language/class-modifiers",
  hotReload: "https://docs.flutter.dev/tools/hot-reload",
  appArch: "https://docs.flutter.dev/app-architecture/guide",
  archRecs: "https://docs.flutter.dev/app-architecture/recommendations",
  stateOptions: "https://docs.flutter.dev/data-and-backend/state-mgmt/options",
  flNav: "https://docs.flutter.dev/ui/navigation",
  goRouter: "https://pub.dev/packages/go_router",
  deepLinks: "https://docs.flutter.dev/ui/navigation/deep-linking",
  lifecycle: "https://api.flutter.dev/flutter/widgets/AppLifecycleListener-class.html",
  flTesting: "https://docs.flutter.dev/testing/overview",
  goldens: "https://api.flutter.dev/flutter/flutter_test/matchesGoldenFile.html",
  devtools: "https://docs.flutter.dev/tools/devtools",
  pubScoring: "https://pub.dev/help/scoring",
  verified: "https://dart.dev/tools/pub/verified-publishers",
  favorites: "https://docs.flutter.dev/packages-and-plugins/favorites",
  workspaces: "https://dart.dev/tools/pub/workspaces",
  obfuscate: "https://docs.flutter.dev/deployment/obfuscate",
  semantics: "https://docs.flutter.dev/ui/accessibility/assistive-technologies",
  a11yTesting: "https://docs.flutter.dev/ui/accessibility/accessibility-testing",
  adaptive: "https://docs.flutter.dev/ui/adaptive-responsive",
  flavors: "https://docs.flutter.dev/deployment/flavors",
  flCd: "https://docs.flutter.dev/deployment/cd",
  flUpgrade: "https://docs.flutter.dev/release/upgrade",
  breaking: "https://docs.flutter.dev/release/breaking-changes",
  compat: "https://docs.flutter.dev/release/compatibility-policy",
  appSize: "https://docs.flutter.dev/perf/app-size",
  interop: "https://docs.flutter.dev/interop",
  platformViews: "https://docs.flutter.dev/platform-integration/android/platform-views",
  uiPackages: "https://docs.flutter.dev/release/breaking-changes/material-ui-and-cupertino-ui",
  flReleases: "https://docs.flutter.dev/release/whats-new",
  // React Native, React and Expo
  rnArch: "https://reactnative.dev/architecture/landing-page",
  fabric: "https://reactnative.dev/architecture/fabric-renderer",
  newArchHere: "https://reactnative.dev/blog/2024/10/23/the-new-architecture-is-here",
  codegen: "https://reactnative.dev/docs/the-new-architecture/what-is-codegen",
  turbo: "https://reactnative.dev/docs/turbo-native-modules-introduction",
  rn082: "https://reactnative.dev/blog/2025/10/08/react-native-0.82",
  rn084: "https://reactnative.dev/blog/2026/02/11/react-native-0.84",
  rn089: "https://reactnative.dev/blog/2026/12/09/react-native-0.89",
  rnPerf: "https://reactnative.dev/docs/performance",
  jsLoading: "https://reactnative.dev/docs/optimizing-javascript-loading",
  rnComponents: "https://reactnative.dev/docs/intro-react-native-components",
  rnFramework: "https://reactnative.dev/docs/environment-setup",
  expoModules: "https://docs.expo.dev/modules/overview/",
  compiler: "https://react.dev/blog/2025/10/07/react-compiler-1",
  stateStructure: "https://react.dev/learn/choosing-the-state-structure",
  reducerContext: "https://react.dev/learn/scaling-up-with-reducer-and-context",
  reactNavigation: "https://reactnavigation.org/docs/getting-started",
  expoRouter: "https://docs.expo.dev/router/introduction/",
  appState: "https://reactnative.dev/docs/appstate",
  bgTask: "https://docs.expo.dev/versions/latest/sdk/background-task/",
  fastRefresh: "https://reactnative.dev/docs/fast-refresh",
  rnTesting: "https://reactnative.dev/docs/testing-overview",
  rnDevtools: "https://reactnative.dev/docs/react-native-devtools",
  rn074: "https://reactnative.dev/blog/2024/04/22/release-0.74",
  rn076: "https://reactnative.dev/blog/2024/10/23/release-0.76-new-architecture",
  rnDirectory: "https://github.com/react-native-community/directory",
  rnSecurity: "https://reactnative.dev/docs/security",
  rnA11y: "https://reactnative.dev/docs/accessibility",
  windowDims: "https://reactnative.dev/docs/usewindowdimensions",
  expoBuild: "https://docs.expo.dev/build/introduction/",
  expoSubmit: "https://docs.expo.dev/submit/introduction/",
  rnUpgrade: "https://reactnative.dev/docs/upgrading",
  rnSupport: "https://github.com/reactwg/react-native-releases/blob/main/docs/support.md",
  expoVersions: "https://docs.expo.dev/versions/latest/",
  expoUpgrade: "https://docs.expo.dev/workflow/upgrading-expo-sdk-walkthrough/",
  expoMonorepo: "https://docs.expo.dev/guides/monorepos/",
  // Platform and security
  masvs: "https://mas.owasp.org/MASVS/",
  targetSdk: "https://developer.android.com/google/play/requirements/target-sdk",
};

/* ------------------------------------------------------------------ */
/* Comparison tables                                                   */
/* ------------------------------------------------------------------ */

const ARCH: ReactNode[][] = [
  ["What your code produces", <>A tree of widgets that Flutter lays out and paints <X key="a" href={SRC.flArch}>with its own controls</X></>, <>React components that become <X key="b" href={SRC.rnComponents}>real Android and iOS views</X></>],
  ["Renderer", <><X key="i" href={SRC.impeller}>Impeller</X>: the only renderer on iOS, the default on Android API 29 and later, with an OpenGL fallback on older devices or those without Vulkan</>, <><X key="f" href={SRC.fabric}>Fabric</X>, which computes layout in shared C++ and mounts real native views</>],
  ["Talking to native code", "Messages through platform channels, or direct bindings generated by Pigeon, FFIgen or JNIgen", <><X key="j" href={SRC.rnArch}>JSI</X>: JavaScript holds direct references to native objects, with no serialized bridge</>],
  ["Release code", <>Dart <X key="c" href={SRC.flArch}>compiled to ARM or x64 machine code</X></>, <>JavaScript <X key="h" href={SRC.jsLoading}>compiled to Hermes bytecode ahead of time</X>; Hermes V1 is the default engine since 0.84</>],
  ["Threads that matter", <>The <X key="u" href={SRC.uiPerf}>UI thread</X>{" "}builds frames (merged with the platform thread since 3.29), the raster thread draws them; heavy work moves to isolates</>, "The JavaScript thread runs your React code; the main thread runs native views"],
  ["Version as of December 2026", <><X key="r" href={SRC.flReleases}>Flutter 3.50</X>, November 2026</>, <><X key="n" href={SRC.rn089}>React Native 0.89</X>, December 2026, with React 19.3. The latest Expo SDK still uses 0.88</>],
];

const LANG: ReactNode[][] = [
  ["Language", <>Dart, with <X key="n" href={SRC.nullSafety}>sound null safety</X>{" "}enforced since Dart 3 (May 2023)</>, "TypeScript or JavaScript, with React"],
  ["Modeling data", <>Records, patterns and <X key="s" href={SRC.sealed}>sealed classes</X>, so a switch over every state is checked by the compiler</>, "TypeScript unions and discriminated types, checked at build time only"],
  ["Concurrency", <><X key="i" href={SRC.isolates}>Isolates</X>{" "}with separate memory that talk by message passing</>, "One JavaScript thread; heavy work goes to native code or async APIs"],
  ["UI paradigm", "Widgets rebuilt from state", <>React components rebuilt from state; <X key="c" href={SRC.compiler}>React Compiler 1.0</X>{" "}memoizes automatically</>],
  ["Hiring pool", "Smaller, Flutter-specific", "Large, shared with React web developers"],
  ["Code shared with the web", "Flutter web, which draws in a canvas", "Business logic, types and API clients shared with React web apps; screens usually are not"],
];

const UI: ReactNode[][] = [
  ["Default look", <>Material and Cupertino widgets, now in the standalone <X key="p" href={SRC.uiPackages}>material_ui and cupertino_ui packages</X></>, "The platform’s own controls where a core component maps to one"],
  ["Fully custom design", "Natural: every pixel is Flutter’s, so a brand looks identical everywhere", "Possible with custom components and animation libraries; more of it runs outside the platform’s controls"],
  ["Following each platform", "Deliberate work: adaptive layouts and platform-specific widgets", "Partly automatic for system controls; custom components still need platform checks"],
  ["When the OS redesigns", "Flutter must re-create the new look", "System controls follow; custom ones do not"],
  ["Animation", "Built into the framework and its renderer", <>The built-in Animated API, plus community libraries such as Reanimated; a <X key="an" href={SRC.rn089}>shared animation backend</X>{" "}added in 0.85 is on by default since 0.89</>],
];

const PERF: ReactNode[][] = [
  ["Frame budget", <>About 16 ms per frame at 60 Hz, <X key="b" href={SRC.flPerf}>under 8 ms at 120 Hz</X></>, <><X key="p" href={SRC.rnPerf}>16.67 ms per frame</X>{" "}for 60 frames per second</>],
  ["Typical bottleneck", "Too much rebuilding on the UI thread, expensive effects on the raster thread", "Long work on the JavaScript thread: a stalled frame is a dropped frame"],
  ["Heavy computation", <>Move it to an isolate: <X key="i" href={SRC.isolates}>the one hard rule</X>{" "}is when it causes jank</>, "Move it to native code or a background API"],
  ["Embedding native views", <>Maps or web views as <X key="v" href={SRC.platformViews}>platform views</X>, which can cost frame rate on Android</>, "Native views are the default, so embedding is cheap"],
  ["Startup", "AOT code starts quickly; app size grows with assets and plugins", <>Bytecode loads fast; <X key="l" href={SRC.jsLoading}>lazy-load screens</X>{" "}so new screens do not slow startup</>],
  ["Where to measure", <>Profile mode with <X key="d" href={SRC.devtools}>DevTools</X>{" "}on the slowest target phone</>, <><X key="r" href={SRC.rnDevtools}>React Native DevTools</X>{" "}in development, then release builds with Xcode Instruments and the Android Studio profiler</>],
];

const NATIVE: ReactNode[][] = [
  ["Ready-made", "Plugins on pub.dev", "Libraries on npm, and Expo SDK modules"],
  ["Your own module", <>Swift and Kotlin code connected by <X key="p" href={SRC.interop}>Pigeon</X>{" "}(typed messages) or FFIgen and JNIgen (direct bindings)</>, <><X key="t" href={SRC.turbo}>Turbo Native Modules</X>{" "}from a typed spec, or the <X key="e" href={SRC.expoModules}>Expo Modules API</X>{" "}in Swift and Kotlin</>],
  ["Type safety at the boundary", "Pigeon generates matching types on both sides", <><X key="c" href={SRC.codegen}>Codegen</X>{" "}generates native interfaces from TypeScript or Flow specs</>],
  ["Native UI inside the app", "Platform views, with performance trade-offs", "Native components rendered by Fabric like any other view"],
  ["Loading", "Plugins register at startup", <>Modules are <X key="l" href={SRC.newArchHere}>loaded lazily</X>, only when first used</>],
];

const STATE: ReactNode[][] = [
  ["Official structure", <>A UI layer (views and view models) and a data layer (repositories and services), <X key="a" href={SRC.appArch}>based on MVVM</X>. A domain layer is optional</>, <>No official app structure. React’s guidance covers <X key="s" href={SRC.stateStructure}>how to shape state</X>{" "}and <X key="r" href={SRC.reducerContext}>combining a reducer with context</X></>],
  ["Built-in tools", <>setState, ValueNotifier with InheritedNotifier, and InheritedWidget, listed on the <X key="o" href={SRC.stateOptions}>state management options</X>{" "}page; ChangeNotifier for view models</>, "useState, useReducer and context"],
  ["Common packages", <>Flutter recommends <X key="p" href={SRC.archRecs}>the provider package for dependency injection</X>; state packages such as Riverpod or Bloc are “personal preference”</>, "Community libraries: a server-state cache such as TanStack Query, plus a small client store such as Zustand or Redux Toolkit"],
  ["The real split", "Data from the server vs state of the screen", "Data from the server vs state of the screen"],
];

const NAV: ReactNode[][] = [
  ["Router", <><X key="n" href={SRC.flNav}>Navigator</X>{" "}for simple apps, Router for deep linking. Flutter calls <X key="g" href={SRC.archRecs}>go_router “the preferred way”</X>{" "}for most apps</>, <><X key="r" href={SRC.reactNavigation}>React Navigation</X>{" "}7, or <X key="e" href={SRC.expoRouter}>Expo Router</X>, which is file-based</>],
  ["Deep links", <>The <X key="d" href={SRC.deepLinks}>default deep link handler</X>{" "}is on since Flutter 3.27; Android App Links and iOS universal links still need domain verification</>, "Expo Router makes every screen deep linkable; React Navigation needs a linking config"],
  ["Lifecycle", <><X key="l" href={SRC.lifecycle}>AppLifecycleListener</X></>, <><X key="a" href={SRC.appState}>AppState</X>, and the useAppState hook covered in the 0.89 release</>],
  ["Background work", "Community plugins built on WorkManager and BGTaskScheduler; plugins can also run in background isolates", <><X key="b" href={SRC.bgTask}>expo-background-task</X>, on WorkManager and BGTaskScheduler, minimum interval 15 minutes</>],
];

const WORKFLOW: ReactNode[][] = [
  ["Instant feedback", <><X key="h" href={SRC.hotReload}>Hot reload</X>{" "}keeps app state; debug mode only</>, <><X key="f" href={SRC.fastRefresh}>Fast Refresh</X>, on by default</>],
  ["Native code changes", "Full restart and rebuild", "Native rebuild, or a new development build with Expo"],
  ["Environments", <><X key="v" href={SRC.flavors}>Flavors</X>{" "}for staging and production builds</>, "Build profiles and app config per environment"],
  ["Builds and store upload", <>flutter build appbundle and flutter build ipa, automated with <X key="c" href={SRC.flCd}>fastlane or a CI service</X></>, <><X key="b" href={SRC.expoBuild}>Expo Build</X>{" "}in the cloud or locally, and <X key="s" href={SRC.expoSubmit}>Expo Submit</X>; or Gradle and Xcode archives</>],
  ["Mac needed for iOS", "Yes, or a cloud Mac", "Yes, or Expo Build’s cloud Macs"],
];

const TESTING: ReactNode[][] = [
  ["Unit and component", <><X key="t" href={SRC.flTesting}>Unit and widget tests</X>, fast and run without a device</>, <><X key="j" href={SRC.rnTesting}>Jest</X>{" "}and React Native Testing Library</>],
  ["Visual regressions", <><X key="g" href={SRC.goldens}>Golden image tests</X>{" "}built in</>, "Snapshot tests of the component tree, or third-party screenshot tools"],
  ["End to end", "integration_test; it cannot tap system dialogs, so tools such as Patrol fill that gap", "Detox, Maestro or Appium"],
  ["Debugger", <><X key="d" href={SRC.devtools}>Flutter DevTools</X>: inspector, performance, CPU, network, memory, app size, deep links</>, <><X key="r" href={SRC.rnDevtools}>React Native DevTools</X>, <X key="r6" href={SRC.rn076}>default since 0.76</X>; Flipper was <X key="f" href={SRC.rn074}>dropped from new projects</X>{" "}in 0.74</>],
  ["Still needed", "Real iOS and Android devices, and native tools for native code", "Real iOS and Android devices, and native tools for native code"],
];

const PACKAGES: ReactNode[][] = [
  ["Registry", "pub.dev", "npm, plus React Native Directory and the Expo SDK"],
  ["Quality signals", <><X key="s" href={SRC.pubScoring}>Pub points</X>, likes, downloads and <X key="v" href={SRC.verified}>verified publishers</X></>, "Maintenance history and New Architecture support"],
  ["Curated lists", <>The <X key="f" href={SRC.favorites}>Flutter Favorite</X>{" "}program</>, <><X key="d" href={SRC.rnDirectory}>React Native Directory</X>{" "}flags New Architecture support</>],
  ["Typical risk", "Plugins whose native code lags behind iOS or Android changes", "Libraries never updated for the New Architecture; an interop layer covers many, not all"],
];

const UPKEEP: ReactNode[][] = [
  ["Release rhythm", <>A stable release <X key="u" href={SRC.flUpgrade}>about every three months</X></>, <>About every two months in 2026; only the <X key="s" href={SRC.rnSupport}>three latest minor versions</X>{" "}are supported</>],
  ["Upgrade tools", <>flutter upgrade, and <X key="b" href={SRC.breaking}>dart fix</X>{" "}for many breaking changes</>, <>The <X key="h" href={SRC.rnUpgrade}>Upgrade Helper</X>; with Expo, <X key="e" href={SRC.expoUpgrade}>npx expo install --fix</X>{" "}and expo-doctor</>],
  ["Deprecations", <>Removed <X key="c" href={SRC.compat}>without a fixed schedule</X></>, <>The Legacy Architecture was <X key="l" href={SRC.rn082}>switched off in 0.82</X>{" "}and is being removed</>],
  ["Companion platform", "None: Flutter is the whole SDK", <>Expo SDK releases, <X key="v" href={SRC.expoVersions}>three a year</X>{" "}so far, each tied to a React Native version</>],
  ["Store pressure", <>Each year’s Google Play target level (<X key="t" href={SRC.targetSdk}>API 36</X>{" "}since August 2026) and Apple SDK minimum</>, "The same, plus every native library must keep up"],
];

const TEAM: ReactNode[][] = [
  ["Core skill", "Dart and Flutter", "TypeScript and React"],
  ["Also needed", "Some Swift and Kotlin for plugins and store issues", "Some Swift and Kotlin for modules, builds and upgrades"],
  ["Ramp-up for web developers", "Learn a new language and widget model", "Familiar language and paradigm; new layout and native concerns"],
  ["Design system", "Lives in Dart widgets and themes", "Lives in React components; tokens can be shared with web"],
];

const SCENARIOS: ReactNode[][] = [
  ["Startup building its first mobile product", "Either; lean on the team you have", "Speed and the ability to change direction matter most. Keep business rules on the server, use one state approach, and skip custom native work until users ask for it"],
  ["Enterprise app with complex business logic", "Either; React Native if web teams are React", "Invest in the data layer, typed API clients and test coverage. Single sign-on, device management and offline work need early proof"],
  ["Extensive custom UI and animation", "Flutter often fits", "Its renderer and animation system are built for this. Plan accessibility and platform habits deliberately"],
  ["Heavy hardware and native APIs", "Either, with native engineers", "Most of the hard code is Swift and Kotlin whichever framework wraps it. Choose the boundary tooling you prefer: Pigeon or Turbo Modules"],
  ["Existing React or JavaScript team", "React Native, usually with Expo", "Shared language, tooling and some code with the web app. Budget for native skills on the team"],
  ["Long-term maintenance across iOS and Android", "Either, with an upgrade habit", "Plan small, regular framework upgrades, watch plugin health, and keep native code minimal and documented"],
];

const DART_VM = `class OrdersViewModel extends ChangeNotifier {
  OrdersViewModel(this._repository);
  final OrdersRepository _repository;

  List<Order> orders = [];
  bool loading = false;

  Future<void> load() async {
    loading = true;
    notifyListeners();
    orders = await _repository.fetchOrders();
    loading = false;
    notifyListeners();
  }
}`;

const TS_VM = `export function useOrders(repository: OrdersRepository) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setOrders(await repository.fetchOrders());
    setLoading(false);
  }, [repository]);

  return { orders, loading, load };
}`;

/* ------------------------------------------------------------------ */
/* FAQ and sources                                                     */
/* ------------------------------------------------------------------ */

const QUESTIONS: { q: string; a: ReactNode }[] = [
  {
    q: "Is Flutter faster than React Native?",
    a: (
      <p>
        Not in general. Both can reach smooth frame rates for business apps. Flutter has an edge in heavy custom animation because it controls its renderer; React Native has an edge when screens embed many native views. The bottlenecks differ, so profile your most demanding screen in a release build rather than trusting a benchmark chart.
      </p>
    ),
  },
  {
    q: "Does React Native still use the bridge?",
    a: (
      <p>
        No. Since{" "}
        <X href={SRC.rn082}>React Native 0.82</X>{" "}the New Architecture is the only one. JavaScript talks to native code through JSI, Fabric renders the UI and Turbo Native Modules load lazily. Articles that describe the asynchronous bridge as current are out of date.
      </p>
    ),
  },
  {
    q: "Expo or bare React Native: do I need to eject for native code?",
    a: (
      <p>
        No. React Native itself{" "}
        <X href={SRC.rnFramework}>recommends starting new apps with a framework such as Expo</X>. You can write native code in Swift and Kotlin with the Expo Modules API and build with development builds, without leaving Expo.
      </p>
    ),
  },
  {
    q: "Which state management should we use?",
    a: (
      <p>
        Start with what the framework provides and add a package when the app needs it. Flutter’s own guidance is MVVM, often with ChangeNotifier, and it treats state packages as a preference. In React Native, separate server data (a caching library) from screen state (React state or a small store). Comparing Redux with Bloc misses the point: one is a library, the other a pattern.
      </p>
    ),
  },
  {
    q: "Can Flutter and React Native share code with our website?",
    a: (
      <p>
        React Native can share business logic, types and API clients with a React website. Screens are usually separate. Flutter can target the web, but it draws into a canvas, which suits app-like tools more than content sites.
      </p>
    ),
  },
  {
    q: "Can we switch frameworks later?",
    a: (
      <p>
        Screens would be rewritten, because the UI code is not portable. What survives a switch is everything outside the app: APIs, business rules on the server and design decisions. Keeping logic out of the screens and on the server is the cheapest insurance.
      </p>
    ),
  },
  {
    q: "Which one does ClickMasters use?",
    a: (
      <p>
        Our published mobile apps, for a{" "}
        <A href="/case-studies/healthcare-telehealth-platform">telehealth platform</A>{" "}and a fleet driver app, were built with React Native. We have not published a Flutter project yet. We recommend the framework that fits your team and product, and explain why in writing.
      </p>
    ),
  },
];

const SOURCES = [
  { label: "Flutter: architectural overview", href: SRC.flArch },
  { label: "Flutter: Impeller rendering engine", href: SRC.impeller },
  { label: "Flutter: guide to app architecture", href: SRC.appArch },
  { label: "Flutter: architecture recommendations", href: SRC.archRecs },
  { label: "Flutter: concurrency and isolates", href: SRC.isolates },
  { label: "Flutter: testing overview", href: SRC.flTesting },
  { label: "Flutter: obfuscating Dart code", href: SRC.obfuscate },
  { label: "Flutter: adaptive and responsive design", href: SRC.adaptive },
  { label: "Flutter: compatibility policy", href: SRC.compat },
  { label: "Dart: sound null safety", href: SRC.nullSafety },
  { label: "pub.dev: package scoring", href: SRC.pubScoring },
  { label: "React Native: the New Architecture", href: SRC.rnArch },
  { label: "React Native: Fabric renderer", href: SRC.fabric },
  { label: "React Native 0.82: New Architecture only", href: SRC.rn082 },
  { label: "React Native 0.89 release", href: SRC.rn089 },
  { label: "React Native: performance overview", href: SRC.rnPerf },
  { label: "React Native: testing overview", href: SRC.rnTesting },
  { label: "React Native: security", href: SRC.rnSecurity },
  { label: "React Native: accessibility", href: SRC.rnA11y },
  { label: "React Native: upgrading", href: SRC.rnUpgrade },
  { label: "React: choosing the state structure", href: SRC.stateStructure },
  { label: "React Compiler 1.0", href: SRC.compiler },
  { label: "Expo: Expo Router", href: SRC.expoRouter },
  { label: "Expo: Expo Build", href: SRC.expoBuild },
  { label: "OWASP Mobile Application Security Verification Standard", href: SRC.masvs },
];

const RELATED: LinkItem[] = [
  { label: "Flutter app development", href: FLUTTER },
  { label: "React Native app development", href: RN },
  { label: "Mobile app development", href: MOBILE },
  { label: "Flutter vs React Native: the short verdict", href: "/compare/flutter-vs-react-native/" },
  { label: "Native or cross-platform?", href: "/blogs/native-or-cross-platform-app" },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

/** The two pipelines from code to pixels. Text only. */
function PipelineDiagram() {
  const rows = [
    { name: "Flutter", steps: ["Dart widgets", "Element and render trees", "Impeller", "Pixels"] },
    { name: "React Native", steps: ["React components", "Fabric (C++)", "Native views", "Pixels"] },
  ];
  return (
    <figure className="mt-10 max-w-3xl">
      <div className="grid gap-3">
        {rows.map((r) => (
          <div key={r.name} className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.03] p-4 sm:flex sm:items-center sm:gap-4">
            <p className="text-sm font-medium text-white/90 sm:w-32 sm:shrink-0">{r.name}</p>
            <ol className="mt-2 flex flex-wrap items-center gap-2 sm:mt-0" aria-label={`${r.name}: from code to pixels`}>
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
        Flutter owns every step to the pixels. React Native hands the last step to the platform’s own views.
      </figcaption>
    </figure>
  );
}

export function FlutterVsReactNativeArchitectureArticle() {
  return (
    <ArticleShell
      a={ARTICLE}
      toc={TOC}
      intro={
        <>
          <p>
            Choosing between Flutter and React Native is easy to get roughly right and hard to get right for the next five years. Most comparisons stop at performance charts and package counts. The questions that decide whether an app is still pleasant to change in year three are about architecture: how each framework renders, where state lives, how it talks to native code, how you test it, and how often it makes you upgrade.
          </p>
          <p className="mt-5">
            This guide answers those questions for engineering leads and product owners. Every framework fact was checked on official Flutter, Dart, React, React Native and Expo documentation, linked beside the claim. If you are still deciding between shared code and two native apps, start with our guide to{" "}
            <A href="/blogs/native-or-cross-platform-app">native or cross-platform</A>.
          </p>
        </>
      }
      shortAnswer={{
        title: "Flutter vs React Native architecture: the short answer",
        body: (
          <List
            items={[
              <><strong className={strong}>Flutter</strong>{" "}draws every pixel with its own engine and compiles Dart to machine code. It suits custom, identical design on both platforms and teams willing to learn Dart.</>,
              <><strong className={strong}>React Native</strong>{" "}renders real platform views through Fabric and talks to native code through JSI. It suits teams that know React and products that should follow each platform’s controls.</>,
              <><strong className={strong}>Neither is universally faster or better.</strong>{" "}Each has different bottlenecks, testing tools and upgrade rhythms.</>,
              <><strong className={strong}>Both still need native engineering</strong>{" "}for some features, testing on real iOS and Android devices, and a regular upgrade habit.</>,
            ]}
          />
        ),
      }}
    >
      <Section id="rendering">
        <Header toc={TOC} id="rendering-heading" copy={{ kicker: "Architecture", title: "How Flutter and React Native differ architecturally", lead: "One draws its own interface; the other drives the platform’s. Almost every trade-off later in this guide follows from that." }} />
        <PipelineDiagram />
        <Rows caption="Architecture and rendering, as of December 2026" head={["Topic", "Flutter", "React Native"]} rows={ARCH} />
        <h3 className={h3}>React Native’s New Architecture: Fabric, TurboModules and JSI</h3>
        <p className={prose}>
          Many articles still describe an asynchronous “bridge” that serializes messages between JavaScript and native code. It is gone. JSI lets JavaScript{" "}
          <X href={SRC.rnArch}>invoke native methods directly through a memory reference, without serialization costs</X>. Fabric can{" "}
          <X href={SRC.fabric}>measure and render surfaces synchronously</X>{" "}and supports React’s concurrent features. Turbo Native Modules load only when first used. Since{" "}
          <X href={SRC.rn082}>0.82</X>{" "}this is the only architecture, which matters when you inherit an app built on libraries that never moved to it.
        </p>
        <h3 className={h3}>Flutter’s rendering: Impeller and the widget tree</h3>
        <p className={prose}>
          Flutter rebuilds lightweight widgets when state changes, keeps longer-lived element and render objects underneath, and paints the result with{" "}
          <X href={SRC.impeller}>Impeller</X>. The renderer is part of your app, so screens look the same on every supported OS version. The flip side is that any new platform look has to be re-created by Flutter or by you.
        </p>
      </Section>

      <Section id="languages">
        <Header toc={TOC} id="languages-heading" copy={{ kicker: "Languages", title: "Dart vs TypeScript: languages and developer ecosystem", lead: "The language shapes hiring, code review and how much the compiler catches before users do." }} />
        <Rows caption="Programming languages and developer ecosystem" head={["Topic", "Flutter (Dart)", "React Native (TypeScript)"]} rows={LANG} />
        <p className={prose}>
          Dart’s strengths for large apps are its sound type system and exhaustive switches over sealed types, which make every screen state explicit. TypeScript’s strength is reach: a much larger pool of developers and the chance to share types and API clients with a React website. Our{" "}
          <A href={RN}>React Native development</A>{" "}page covers reusing web code in more depth.
        </p>
      </Section>

      <Section id="ui">
        <Header toc={TOC} id="ui-heading" copy={{ kicker: "Interface", title: "UI customization and platform-specific design", lead: "Neither framework gives a native look for free in every case. They fail in opposite directions." }} />
        <Rows caption="UI customization and platform design" head={["Topic", "Flutter", "React Native"]} rows={UI} />
        <p className={prose}>
          React Native apps look native only where they use components that map to platform controls. A screen built from custom-styled views, gradients and animation libraries is as custom as a Flutter one. Flutter apps can follow each platform closely, but someone has to choose and maintain the platform-specific widgets. Decide early which you want: the platform’s look on each phone, or your brand on both. Our{" "}
          <A href={FLUTTER}>Flutter app development</A>{" "}page explains how we approach one design on two platforms.
        </p>
      </Section>

      <Section id="performance">
        <Header toc={TOC} id="performance-heading" copy={{ kicker: "Performance", title: "Flutter vs React Native performance: real bottlenecks", lead: "Both frameworks can hit smooth frame rates. What differs is where the time goes when they do not." }} />
        <Rows caption="Performance considerations and bottlenecks" head={["Topic", "Flutter", "React Native"]} rows={PERF} />
        <p className={prose}>
          We do not reproduce benchmark charts here. Published benchmarks usually test one synthetic screen, on one device, at one framework version, and both frameworks change every few months. A better method: build the screen you are most worried about, such as a long list with images, a live map or a complex animation, and measure it in a release or profile build on the slowest phone your customers use.
        </p>
      </Section>

      <Section id="native">
        <Header toc={TOC} id="native-heading" copy={{ kicker: "Native code", title: "Native API access and platform integrations", lead: "Cross-platform does not mean no native development. It means choosing how native code plugs in." }} />
        <Rows caption="Native integrations" head={["Topic", "Flutter", "React Native"]} rows={NATIVE} />
        <p className={prose}>
          Home screen widgets, watch apps, car integrations and some background work need Swift and Kotlin in both frameworks. For an app with a lot of hardware or OS integration, judge each framework by its boundary tooling, because your team will live there.
        </p>
      </Section>

      <Section id="state">
        <Header toc={TOC} id="state-heading" copy={{ kicker: "Architecture", title: "Flutter vs React Native state management and app architecture", lead: "State management debates usually compare things that are not alike. Start from structure, then pick tools." }} />
        <Rows caption="State management and app architecture" head={["Topic", "Flutter", "React Native"]} rows={STATE} />
        <p className={prose}>
          The structure that scales looks similar in both: screens that only display state and send user actions; a layer per screen or feature that holds screen state; repositories that own data from the server and the device; and services that wrap APIs and platform features. Flutter documents this as{" "}
          <X href={SRC.appArch}>views, view models, repositories and services</X>. In React Native you build the same layers with hooks, a server-state cache and typed API clients.
        </p>
        <h3 className={h3}>The same view model in Dart and TypeScript</h3>
        <p className={prose}>Simplified, with error handling left out. The shape is the same; only the language and the update mechanism differ.</p>
        <CodeBlock title="Flutter: a view model with ChangeNotifier" code={DART_VM} />
        <CodeBlock title="React Native: the same logic as a hook" code={TS_VM} />
        <Note title="A common mistake">
          “Redux vs Bloc” compares a JavaScript library with a Dart pattern. The decision that matters in both frameworks is separating data that comes from the server, which needs caching and refreshing, from state that only exists on the screen.
        </Note>
      </Section>

      <Section id="navigation">
        <Header toc={TOC} id="navigation-heading" copy={{ kicker: "Navigation", title: "Navigation, deep links and the app lifecycle", lead: "Navigation decides how deep links, notifications and the back button behave. Lifecycle decides what happens when the OS pauses or kills your app." }} />
        <Rows caption="Navigation and application lifecycle" head={["Topic", "Flutter", "React Native"]} rows={NAV} />
        <p className={prose}>
          In both frameworks the OS may end a backgrounded app to free memory. Save drafts and in-progress work as the user goes, not only when they press Save, and restore the screen from a deep link rather than assuming the previous state is still in memory.
        </p>
      </Section>

      <Section id="workflow">
        <Header toc={TOC} id="workflow-heading" copy={{ kicker: "Workflow", title: "Development workflow and builds", lead: "Day to day, both frameworks feel fast. The differences show up around native code and release builds." }} />
        <Rows caption="Development workflow" head={["Topic", "Flutter", "React Native"]} rows={WORKFLOW} />
        <p className={prose}>
          Store releases work the same way for both: two signed builds, two reviews, and each store’s yearly requirements. Our guide on{" "}
          <A href="/blogs/how-to-publish-an-app">how to publish an app</A>{" "}walks through App Store Connect and Google Play step by step, and our{" "}
          <A href={MOBILE}>mobile app development</A>{" "}page covers how we run launches and maintenance after release.
        </p>
      </Section>

      <Section id="testing">
        <Header toc={TOC} id="testing-heading" copy={{ kicker: "Quality", title: "Testing strategies and debugging", lead: "Shared code lets you write many tests once. It does not remove testing on each platform." }} />
        <Rows caption="Testing and debugging" head={["Topic", "Flutter", "React Native"]} rows={TESTING} />
        <p className={prose}>
          A practical split for either framework: many fast unit tests on view models and repositories, component or widget tests on screens, and a small set of end-to-end tests for sign-in, purchase and other flows that must never break. Run the end-to-end set on real devices from both platforms before each release. Our notes on{" "}
          <A href="/resources/qa-testing/mobile-app-testing-devices/">choosing test devices</A>{" "}help build the list.
        </p>
      </Section>

      <Section id="packages">
        <Header toc={TOC} id="packages-heading" copy={{ kicker: "Dependencies", title: "Package ecosystems and dependency risk", lead: "Registry size and GitHub stars say little about whether a package will survive your next upgrade." }} />
        <Rows caption="Package ecosystem" head={["Topic", "Flutter", "React Native"]} rows={PACKAGES} />
        <p className={prose}>Before adding a package, check:</p>
        <List
          items={[
            "Who publishes it, and whether more than one person maintains it.",
            "When it was last released, and whether it supports the current framework version.",
            "Whether it ships native code, and if so, whether that code is kept up to date with iOS and Android changes.",
            "How hard it would be to replace, and whether you could maintain a fork.",
          ]}
        />
        <p className={prose}>
          Our note on{" "}
          <A href="/resources/security-compliance/third-party-dependency-risk/">third-party dependency risk</A>{" "}covers the security side of the same question.
        </p>
      </Section>

      <Section id="security">
        <Header toc={TOC} id="security-heading" copy={{ kicker: "Security", title: "Security considerations for Flutter and React Native", lead: "Both frameworks inherit the platform’s security model. Their documentation gives the same warning about secrets." }} />
        <List
          items={[
            <><strong className={strong}>No secrets in the app.</strong>{" "}React Native’s docs say anything in your code{" "}<X href={SRC.rnSecurity}>could be accessed in plain text</X>{" "}by anyone inspecting the bundle. Flutter’s say obfuscation{" "}<X href={SRC.obfuscate}>only renames symbols</X>{" "}and does not protect against reverse engineering.</>,
            <><strong className={strong}>Secure storage:</strong>{" "}use the Keychain and Keystore through a maintained plugin, not unencrypted storage such as Async Storage or shared preferences.</>,
            <><strong className={strong}>Deep links carry no secrets:</strong>{" "}React Native’s guide warns they are not secure.</>,
            <><strong className={strong}>Certificate pinning</strong>{" "}is possible in both, but plan for certificate rotation, or an expired certificate will lock users out.</>,
            <><strong className={strong}>Use a baseline:</strong>{" "}the{" "}<X href={SRC.masvs}>OWASP MASVS</X>{" "}groups controls into storage, cryptography, authentication, network, platform, code, resilience and privacy. It applies to both frameworks equally.</>,
          ]}
        />
      </Section>

      <Section id="accessibility">
        <Header toc={TOC} id="accessibility-heading" copy={{ kicker: "Inclusive design", title: "Accessibility and responsive interfaces", lead: "Accessibility is where the rendering difference becomes very practical." }} />
        <p className={prose}>
          React Native renders platform views, so screen readers see real controls; you add{" "}
          <X href={SRC.rnA11y}>labels, roles and states</X>{" "}to describe them. VoiceOver is not available in the iOS simulator, so test on a device or with Accessibility Inspector. Flutter’s standard widgets{" "}
          <X href={SRC.semantics}>generate an accessibility tree automatically</X>, and custom widgets need the Semantics widget. Flutter also ships an{" "}
          <X href={SRC.a11yTesting}>accessibility guideline API</X>{" "}that checks tap target size, labels and contrast in tests.
        </p>
        <p className={prose}>
          For tablets, foldables and large text, Flutter’s{" "}
          <X href={SRC.adaptive}>adaptive design guide</X>{" "}recommends layouts based on available space, not on whether the device is a phone or tablet. React Native’s{" "}
          <X href={SRC.windowDims}>useWindowDimensions</X>{" "}updates when the screen size or font scale changes. In both, test with the largest text size your users can choose.
        </p>
      </Section>

      <Section id="upgrades">
        <Header toc={TOC} id="upgrades-heading" copy={{ kicker: "Long term", title: "Long-term maintenance and framework upgrades", lead: "The cost of a mobile app after launch is mostly upgrades: the framework’s, the stores’ and every package’s." }} />
        <Rows caption="Maintenance and upgrades, as of December 2026" head={["Topic", "Flutter", "React Native"]} rows={UPKEEP} />
        <p className={prose}>
          Neither rhythm is a problem if you upgrade in small steps, ideally within weeks of each stable release. Both become expensive when an app is left for a year or two and then needs an urgent store-required update. If you are taking over an app that has fallen behind, our{" "}
          <A href={RN}>React Native</A>{" "}and{" "}
          <A href={FLUTTER}>Flutter</A>{" "}service pages describe how we approach takeovers and upgrades. The same logic applies to code quality generally; see{" "}
          <A href="/blogs/technical-debt-why-startups-should-care">why technical debt matters</A>.
        </p>
      </Section>

      <Section id="scaling">
        <Header toc={TOC} id="scaling-heading" copy={{ kicker: "Scale", title: "Scaling the app as features, users and teams grow", lead: "“Scalable” means three different things for a mobile app. The framework affects only some of them." }} />
        <List
          items={[
            <><strong className={strong}>More users:</strong>{" "}mostly a backend question. The app’s part is efficient API use, caching and handling poor connections. Our notes on{" "}<A href="/resources/software-engineering/offline-first-mobile/">offline-first mobile apps</A>{" "}cover the patterns.</>,
            <><strong className={strong}>More features:</strong>{" "}split the app by feature, with shared packages for design system, networking and data. Dart supports this with{" "}<X href={SRC.workspaces}>pub workspaces</X>; Expo has{" "}<X href={SRC.expoMonorepo}>first-class monorepo support</X>. Lazy-load screens in React Native and watch app size in Flutter with{" "}<X href={SRC.appSize}>--analyze-size</X>.</>,
            <><strong className={strong}>More developers:</strong>{" "}clear ownership per feature, one state approach, enforced lint rules, and a performance budget checked before each release.</>,
          ]}
        />
        <Rows caption="Team skills" head={["Topic", "Flutter", "React Native"]} rows={TEAM} />
        <p className={prose}>
          Moving from a first version to a product that grows is mostly about these habits, not the framework. Our guide to going{" "}
          <A href="/blogs/mvp-to-full-product">from MVP to full product</A>{" "}covers the transition.
        </p>
      </Section>

      <Section id="scenarios">
        <Header toc={TOC} id="scenarios-heading" copy={{ kicker: "Examples", title: "Six real-world scenarios", lead: "Typical situations, not client projects. Each answer is a starting point; your team and features may change it." }} />
        <Rows caption="Which framework may fit each scenario" head={["Scenario", "May fit", "Architectural considerations"]} rows={SCENARIOS} />
      </Section>

      <Section id="myths">
        <Header toc={TOC} id="myths-heading" copy={{ kicker: "Common claims", title: "Five myths about Flutter and React Native" }} />
        <List
          ordered
          items={[
            <><strong className={strong}>“Flutter is always faster.”</strong>{" "}It has advantages in custom animation; React Native has advantages with native views. Measure your own screens.</>,
            <><strong className={strong}>“React Native always looks native.”</strong>{" "}Only where it uses components that map to platform controls.</>,
            <><strong className={strong}>“One framework is better.”</strong>{" "}They are optimized for different teams and products.</>,
            <><strong className={strong}>“Cross-platform means no native development.”</strong>{" "}Widgets, extensions, some device features and every store build involve native code.</>,
            <><strong className={strong}>“Shared code means one round of testing.”</strong>{" "}Shared logic tests once; the app still runs on two operating systems and many devices.</>,
          ]}
        />
      </Section>

      <Section id="questions">
        <Header toc={TOC} id="questions-heading" copy={{ kicker: "Quick answers", title: "Common questions about Flutter and React Native" }} />
        <Questions items={QUESTIONS} />
      </Section>

      <Section id="sources">
        <Header toc={TOC} id="sources-heading" copy={{ kicker: "References", title: "Sources", lead: "Official Flutter, Dart, React, React Native, Expo and OWASP documentation, read on December 31, 2026. Both frameworks change every few months." }} />
        <Sources items={SOURCES} />
      </Section>

      <Section id="next">
        <Header toc={TOC} id="next-heading" copy={{ kicker: "Next step", title: "Get a framework recommendation in writing", lead: "Tell us about your team’s skills, the screens you worry about most and the native features you need. That is enough for a useful first conversation." }} />
        <NextStep
          body={
            <>
              We will recommend Flutter, React Native or, when it fits better, native, and explain why. See how we work on{" "}
              <A href={MOBILE}>mobile app development</A>, or compare the two frameworks quickly on our{" "}
              <A href="/compare/flutter-vs-react-native/">Flutter vs React Native</A>{" "}page. The quote is free and in writing.
            </>
          }
          ctaLabel="Ask for a recommendation"
          related={RELATED}
        />
      </Section>
    </ArticleShell>
  );
}

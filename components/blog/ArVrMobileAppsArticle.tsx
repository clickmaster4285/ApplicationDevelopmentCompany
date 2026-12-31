// Blog article: AR and VR in mobile apps (/blogs/ar-vr-in-mobile-apps).
//
// Keyword ownership: "AR in mobile apps" / "augmented reality in mobile apps"
// (+ how to add AR to a mobile app, mobile AR development, cross-platform AR
// development, Flutter AR, React Native AR, ARKit vs ARCore, WebAR vs native AR,
// AR vs VR vs MR vs XR). Informational intent. Not owned here:
// - /mobile-app-development/ar-vr-development: "AR/VR development services",
//   "AR/VR development company" and its short device and engine comparisons.
// - /mobile-app-development/mobile-development: "mobile app development company".
// - /mobile-app-development/cross-platform-development: "cross-platform app
//   development services".
// - /technologies/unity: "Unity development company".
//
// Claims policy: platform, browser, engine and package facts were checked on the
// linked official pages on December 31, 2026 (research record below). No prices,
// no market-size figures, no third-party benchmarks. Company experience: no
// AR or VR case study is published, and the article says so. Every scenario is a
// labeled example, not a client project.
// Research record: docs/SEO-BLOG-AR-VR-IN-MOBILE-APPS-2026-12.md
import type { ReactNode } from "react";
import { A, ArticleShell, Header, List, NextStep, Note, Questions, Rows, Section, Sources, X, articleMetadata, h3, prose, strong, type ArticleInfo, type LinkItem, type TocItem } from "@/components/blog/ArticleParts";

export const ARTICLE: ArticleInfo = {
  path: "/blogs/ar-vr-in-mobile-apps",
  title: "AR and VR in Mobile Apps: ARKit, ARCore, Flutter, WebXR",
  description:
    "How AR and VR fit into mobile apps: ARKit vs ARCore, Flutter and React Native routes, WebAR limits on iPhone, 3D assets, performance, privacy and testing.",
  h1: "Beyond the Screen: How AR and VR Fit Into Mobile Apps",
  crumb: "AR and VR in Mobile Apps",
  published: "2026-12-31",
  modified: "2026-12-31",
  modifiedLabel: "December 31, 2026",
  modifiedPrefix: "Sources checked",
  readTime: "26 min read",
  section: "Mobile Apps",
  tags: ["AR and VR", "Mobile apps", "ARKit", "ARCore", "WebXR", "Flutter", "React Native"],
  keywords: [
    "AR in mobile apps",
    "augmented reality in mobile apps",
    "how to add AR to a mobile app",
    "mobile AR development",
    "cross-platform AR development",
    "Flutter AR",
    "React Native AR",
    "ARKit vs ARCore",
    "WebAR vs native AR",
    "AR vs VR vs MR vs XR",
  ],
  eyebrow: "Mobile Apps",
};

export const arVrMobileAppsMetadata = articleMetadata(ARTICLE);

const ARVR = "/mobile-app-development/ar-vr-development";
const MOBILE = "/mobile-app-development/mobile-development";
const CROSS = "/mobile-app-development/cross-platform-development";

const TOC: TocItem[] = [
  { id: "terms", label: "AR, VR, MR and XR" },
  { id: "phone-or-headset", label: "Phone AR vs headsets" },
  { id: "tracking", label: "How mobile AR works" },
  { id: "arkit-arcore", label: "ARKit vs ARCore" },
  { id: "devices", label: "Device compatibility" },
  { id: "routes", label: "Five ways to add AR" },
  { id: "cross-platform", label: "Flutter and React Native" },
  { id: "web", label: "WebAR vs native" },
  { id: "engines", label: "Unity and Unreal" },
  { id: "assets", label: "3D assets" },
  { id: "performance", label: "Performance and battery" },
  { id: "backend", label: "Backend and content" },
  { id: "privacy", label: "Privacy and permissions" },
  { id: "ux", label: "UX and accessibility" },
  { id: "testing", label: "Testing" },
  { id: "maintenance", label: "Release and upkeep" },
  { id: "decide", label: "Decision framework" },
  { id: "examples", label: "Five examples" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "questions", label: "Common questions" },
  { id: "sources", label: "Sources" },
  { id: "next", label: "Next step" },
];

/* Primary sources, each read on December 31, 2026. */
const SRC = {
  // Apple
  arkit: "https://developer.apple.com/documentation/arkit",
  worldTracking: "https://developer.apple.com/documentation/arkit/understanding-world-tracking",
  arkitSupport: "https://developer.apple.com/documentation/arkit/verifying-device-support-and-user-permission",
  trackedImages: "https://developer.apple.com/documentation/arkit/arworldtrackingconfiguration/maximumnumberoftrackedimages",
  referenceObject: "https://developer.apple.com/documentation/arkit/arreferenceobject",
  faceTracking: "https://developer.apple.com/documentation/arkit/arfacetrackingconfiguration",
  bodySample: "https://developer.apple.com/documentation/arkit/capturing-body-motion-in-3d",
  geoTracking: "https://developer.apple.com/documentation/arkit/argeotrackingconfiguration",
  sceneReconstruction: "https://developer.apple.com/documentation/arkit/arworldtrackingconfiguration/scenereconstruction",
  sceneDepth: "https://developer.apple.com/documentation/arkit/arconfiguration/framesemantics-swift.struct/scenedepth",
  peopleOcclusion: "https://developer.apple.com/documentation/arkit/occluding-virtual-content-with-people",
  worldMap: "https://developer.apple.com/documentation/arkit/arworldmap",
  collaboration: "https://developer.apple.com/documentation/arkit/arworldtrackingconfiguration/iscollaborationenabled",
  realitykit: "https://developer.apple.com/documentation/realitykit",
  realitykitPerf: "https://developer.apple.com/documentation/realitykit/improving-the-performance-of-a-realitykit-app",
  scenekit: "https://developer.apple.com/documentation/scenekit",
  quickLook: "https://developer.apple.com/documentation/arkit/previewing-a-model-with-ar-quick-look",
  quickLookOverview: "https://developer.apple.com/augmented-reality/quick-look/",
  visionArkit: "https://developer.apple.com/documentation/visionos/bringing-your-arkit-app-to-visionos",
  visionSubmit: "https://developer.apple.com/visionos/submit/",
  hig: "https://developer.apple.com/design/human-interface-guidelines/augmented-reality",
  review: "https://developer.apple.com/app-store/review/guidelines/",
  thermal: "https://developer.apple.com/documentation/foundation/processinfo/thermalstate-swift.enum/serious",
  safari18: "https://webkit.org/blog/15865/webkit-features-in-safari-18-0/",
  safari27: "https://webkit.org/blog/18325/webkit-features-for-safari-27-0/",
  webkitBug: "https://bugs.webkit.org/show_bug.cgi?id=309550",
  // Google
  fundamentals: "https://developers.google.com/ar/develop/fundamentals",
  arcoreDevices: "https://developers.google.com/ar/devices",
  enableArcore: "https://developers.google.com/ar/develop/java/enable-arcore",
  arcoreIos: "https://developers.google.com/ar/develop/ios/enable-arcore",
  depth: "https://developers.google.com/ar/develop/depth",
  depthGuide: "https://developers.google.com/ar/develop/java/depth/developer-guide",
  augmentedImages: "https://developers.google.com/ar/develop/augmented-images",
  cloudAnchors: "https://developers.google.com/ar/develop/cloud-anchors",
  cloudAnchorsGuide: "https://developers.google.com/ar/develop/java/cloud-anchors/developer-guide",
  geospatial: "https://developers.google.com/ar/develop/geospatial",
  geospatialEnable: "https://developers.google.com/ar/develop/java/geospatial/enable",
  arcorePrivacy: "https://developers.google.com/ar/develop/privacy-requirements",
  recording: "https://developers.google.com/ar/develop/recording-and-playback",
  emulator: "https://developers.google.com/ar/develop/java/emulator",
  sceneViewer: "https://developers.google.com/ar/develop/scene-viewer",
  arcorePerf: "https://developers.google.com/ar/develop/java/performance",
  arcoreWebxr: "https://developers.google.com/ar/develop/webxr/requirements",
  arcoreNews: "https://developers.google.com/ar/whatsnew-arcore",
  sceneform: "https://github.com/google-ar/sceneform-android-sdk",
  androidXr: "https://developer.android.com/develop/xr/get-started",
  androidXrExisting: "https://developer.android.com/develop/xr/jetpack-xr-sdk/add-xr-to-existing",
  androidXrQuality: "https://developer.android.com/docs/quality-guidelines/android-xr/immersive",
  androidXrWeb: "https://developer.android.com/develop/xr/web",
  playUserData: "https://support.google.com/googleplay/android-developer/answer/10144311",
  playPermissions: "https://support.google.com/googleplay/android-developer/answer/9888170",
  // Web
  webxr: "https://www.w3.org/TR/webxr/",
  webxrGroup: "https://www.w3.org/groups/wg/immersive-web/publications/",
  mdnWebxr: "https://developer.mozilla.org/en-US/docs/Web/API/WebXR_Device_API",
  caniuse: "https://caniuse.com/webxr",
  modelViewer: "https://modelviewer.dev/",
  modelViewerDocs: "https://modelviewer.dev/docs/index.html#augmentedreality",
  eighthWall: "https://8thwall.org/docs/migration/faq",
  metaWebxr: "https://developers.meta.com/horizon/documentation/web/webxr-mixed-reality/",
  // Formats and standards
  gltf: "https://www.khronos.org/gltf/",
  basisu: "https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_texture_basisu/README.md",
  draco: "https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_draco_mesh_compression/README.md",
  meshopt: "https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Vendor/EXT_meshopt_compression/README.md",
  openusd: "https://openusd.org/release/intro.html",
  openxr: "https://www.khronos.org/openxr/",
  // Engines
  arFoundation: "https://docs.unity3d.com/Packages/com.unity.xr.arfoundation@6.7/manual/index.html",
  unityLibrary: "https://docs.unity.com/en-us/engine/current/manual/platform-specific/cross-platform-features/unityasa-library",
  unitySize: "https://docs.unity.com/en-us/engine/6000.7/manual/platform-specific/iphone/ios-developing/performance/player-size-optimization",
  unityXrPerf: "https://docs.unity.com/en-us/engine/6000.7/manual/xr/graphics/untethered-device-optimization",
  unityMobileTips: "https://unity.com/how-to/mobile-game-optimization-tips-part-1",
  unityPlans: "https://unity.com/products/compare-plans",
  polyspatial: "https://docs.unity3d.com/Packages/com.unity.polyspatial.visionos@4.0/manual/index.html",
  unrealHandheld: "https://dev.epicgames.com/documentation/en-us/unreal-engine/developing-for-handheld-augmented-reality-experiences-in-unreal-engine",
  unrealXr: "https://dev.epicgames.com/documentation/en-us/unreal-engine/developing-for-xr-experiences-in-unreal-engine",
  lumen: "https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-technical-details-in-unreal-engine",
  nanite: "https://dev.epicgames.com/documentation/en-us/unreal-engine/nanite-virtualized-geometry-in-unreal-engine",
  unrealLicense: "https://www.unrealengine.com/license",
  // Cross-platform frameworks
  flutterViewsAndroid: "https://docs.flutter.dev/platform-integration/android/platform-views",
  flutterViewsIos: "https://docs.flutter.dev/platform-integration/ios/platform-views",
  arkitPlugin: "https://pub.dev/packages/arkit_plugin",
  arFlutterPlugin: "https://pub.dev/packages/ar_flutter_plugin",
  arcoreFlutterPlugin: "https://pub.dev/packages/arcore_flutter_plugin",
  flutterUnity: "https://pub.dev/packages/flutter_unity_widget",
  modelViewerPlus: "https://pub.dev/packages/model_viewer_plus",
  viro: "https://github.com/ReactVision/viro",
  viroInstall: "https://viro-community.readme.io/docs/installation-instructions",
  rnArkit: "https://github.com/react-native-ar/react-native-arkit",
  expoAr: "https://github.com/expo/fyi/blob/main/deprecating-ar.md",
  rnQuest: "https://reactnative.dev/blog/2026/02/24/react-native-comes-to-meta-quest",
  kmpNative: "https://kotlinlang.org/docs/multiplatform/native-and-cross-platform.html",
  // Headsets
  questPerf: "https://developers.meta.com/horizon/resources/vrc-quest-performance-1/",
  questPort: "https://developers.meta.com/horizon/documentation/android-apps/port-an-existing-app/",
  hololens: "https://learn.microsoft.com/en-us/hololens/hololens-release-notes",
};

/* ------------------------------------------------------------------ */
/* Tables                                                              */
/* ------------------------------------------------------------------ */

const TERMS: ReactNode[][] = [
  ["Augmented reality (AR)", "The real place, with digital content added on top", "A phone or tablet you already own; also glasses and headsets", "The position of the device and some surfaces", "A sofa shown at real size in your living room"],
  ["Mixed reality (MR)", "The real place, with digital content that reacts to it: it sits on the table, hides behind the door", "A headset with cameras that show the room, or a phone with depth data", "The shape of the room, hands and sometimes eyes", "A full-size machine on an empty factory floor"],
  ["Virtual reality (VR)", "Only the digital place. The real one is hidden", "A headset", "Head and hands or controllers, inside a safe area", "A fire drill in a building that does not exist"],
];

const PHONE_HEADSET: ReactNode[][] = [
  ["Who has the device", "Most customers and staff already carry one", "You usually buy, manage and charge the headsets"],
  ["What is drawn", "One camera image with 3D content on top", "Two images, one per eye, for the whole field of view"],
  ["Frame-rate bar", <>Apple’s guidelines ask AR apps to <X href={SRC.hig}>update the scene 60 times per second</X></>, <>Meta’s store rule requires <X href={SRC.questPerf}>at least 60 frames per second</X>, and interactive apps must run at a refresh rate of 72 Hz or more. Android XR’s quality guidelines set a <X href={SRC.androidXrQuality}>frame budget under 11.1 ms at 90 Hz, or 13.8 ms at 72 Hz</X></>],
  ["Input", "Touch, with one hand holding the device", "Hands, controllers, eyes and voice"],
  ["Session length", "Short: an arm gets tired, and the phone warms up", "Longer, limited by comfort and battery"],
  ["Tracking API", "ARKit on iPhone and iPad, ARCore on Android", <>Each headset’s own runtime. Many follow <X href={SRC.openxr}>OpenXR</X>; Apple Vision Pro is not among the runtimes Khronos lists</>],
  ["Where you publish", "App Store and Google Play, or a web link", "The headset’s store, or your device management"],
  ["Your existing mobile app", "AR becomes one more screen in it", <>Often runs as a flat window: Android apps appear <X href={SRC.androidXrExisting}>as a 2D panel on Android XR</X>, and most iPhone and iPad apps <X href={SRC.visionSubmit}>run unmodified on Apple Vision Pro</X>. Immersive scenes are new work</>],
];

const SDKS: ReactNode[][] = [
  ["Runs on", <>iPhone and iPad. Apple Vision Pro uses <X href={SRC.visionArkit}>a different set of ARKit APIs</X></>, <>Android phones and tablets that <X href={SRC.arcoreDevices}>Google has certified</X>, through Google Play Services for AR. Some features also <X href={SRC.arcoreIos}>ship for iOS 15 and later</X></>],
  ["Minimum device", <><X href={SRC.arkitSupport}>iOS 11 and an A9 chip</X>{" "}for basic tracking. Newer features ask for more</>, "A device on Google’s list, running Android 7.0 or the version listed for it"],
  ["Flat surfaces", "Horizontal and vertical planes", "Horizontal and vertical planes"],
  ["Printed images", <>Up to <X href={SRC.trackedImages}>four images tracked at once</X>{" "}in a world-tracking session</>, <>Up to <X href={SRC.augmentedImages}>20 images tracked at once</X>, from a database of up to 1,000</>],
  ["Real 3D objects", <><X href={SRC.referenceObject}>Detects reference objects</X>; iOS 27 can also track them as they move</>, "No equivalent in the phone SDK. Unity’s feature table lists object tracking for iOS, not Android"],
  ["Depth and occlusion", <>Scene depth needs <X href={SRC.sceneDepth}>a LiDAR scanner</X>. Hiding content behind people works on <X href={SRC.peopleOcclusion}>A12 chips and later</X></>, <>Calculated from motion, so <X href={SRC.depthGuide}>no depth sensor is needed</X>. Google says <X href={SRC.arcoreDevices}>over 85% of active devices</X>{" "}supported it as of November 2026</>],
  ["Mesh of the room", <>Yes, on <X href={SRC.sceneReconstruction}>devices with LiDAR</X></>, "Not on phones"],
  ["People", <>Face tracking; <X href={SRC.bodySample}>body tracking</X>{" "}on A12 chips and later</>, "Face tracking (Augmented Faces). No body tracking"],
  ["Outdoor places", <><X href={SRC.geoTracking}>Geotracking</X>: A12 or later with cellular hardware, in specific areas in over 20 countries</>, <><X href={SRC.geospatial}>Geospatial API</X>: for areas covered by Google Street View</>],
  ["Saving and sharing a scene", <>You save a <X href={SRC.worldMap}>world map</X>{" "}or run a <X href={SRC.collaboration}>collaborative session</X>, and send the data yourself</>, <><X href={SRC.cloudAnchors}>Cloud Anchors</X>, hosted by Google and shared between Android and iOS. They last from 1 to 365 days, or <X href={SRC.cloudAnchorsGuide}>24 hours at most with API-key authorization</X></>],
  ["Drawing the 3D content", <><X href={SRC.realitykit}>RealityKit</X>. Apple has <X href={SRC.scenekit}>deprecated SceneKit</X></>, <>You bring a renderer, such as Google’s open-source Filament or a 3D engine. Google’s own <X href={SRC.sceneform}>Sceneform was archived in 2020</X></>],
];

const ROUTES: ReactNode[][] = [
  ["1. The system’s 3D viewer", <><X href={SRC.quickLook}>AR Quick Look</X>{" "}on iPhone and <X href={SRC.sceneViewer}>Scene Viewer</X>{" "}on Android open a model file in AR</>, "Seeing a product at real size from a product page", "View and place only. No custom logic, no shared look across platforms"],
  ["2. A native AR screen", "ARKit with RealityKit on iOS; ARCore with a renderer on Android", "AR that must use the newest tracking features and feel part of the app", "Written twice, by people who know each platform"],
  ["3. A cross-platform AR library", "A Flutter or React Native package that wraps ARKit and ARCore", "Simple placement in an app that is already cross-platform", "You get only what the wrapper exposes, and only while it is maintained"],
  ["4. A 3D engine", "Unity or Unreal, as the whole app or as one embedded view", "Rich 3D scenes, animation, and the same scene on phones and headsets", "A larger download, a second toolchain, and limits on how it embeds"],
  ["5. The web", "A link or QR code that opens AR in the browser", "Campaigns, packaging and first-time visitors who will not install an app", "Different technology on iPhone and Android, and fewer tracking features"],
];

const INTEGRATION: ReactNode[][] = [
  ["New ARKit and ARCore features", "Available the day they ship", "Available the day they ship, in the native module", "When the package author adds them", "When the engine’s plug-ins add them"],
  ["Code shared between platforms", "None in the app; the backend is shared", "Everything except the AR screen", "Almost everything, with platform differences left inside the package", "The 3D scene and its logic"],
  ["Main risk", "Two teams and two release trains", "The boundary between shared and native code", "An abandoned package", "Engine upgrades, app size and embedding limits"],
  ["Rest of the app", "Native screens", "Flutter or React Native screens", "Flutter or React Native screens", "Native, Flutter or React Native screens around an engine view, or the engine’s own UI"],
  ["Skills needed", "Swift and Kotlin, plus 3D", "Dart or TypeScript, plus Swift and Kotlin for the AR module", "Dart or TypeScript, and the ability to read the package’s native code", "C# or C++, plus engine and 3D skills"],
];

const WEB: ReactNode[][] = [
  ["Installation", "App Store or Google Play", "None: a link", "None: a link"],
  ["iPhone and iPad", "ARKit", <>Not available. Safari on iOS <X href={SRC.caniuse}>does not support WebXR</X></>, <>AR Quick Look with a USDZ file</>],
  ["Android", "ARCore", <>Chrome, on <X href={SRC.arcoreWebxr}>ARCore-supported devices</X>{" "}with Google Play Services for AR</>, "Scene Viewer with a glTF or GLB file"],
  ["Tracking features", "Everything the platform SDK offers", "Hit testing, anchors, depth and light estimation where the browser supports each module", "Place on a floor or wall, move, rotate, scale"],
  ["Custom logic and design", "Full", "Full, inside the browser’s limits", "Almost none: the system owns the screen"],
  ["Standard status", "Vendor SDKs, on each vendor’s release schedule", <>A <X href={SRC.webxr}>W3C Candidate Recommendation Draft</X>; several modules are earlier drafts</>, "Vendor features with stable link formats"],
  ["Best for", "Repeat use, accuracy, offline use", "Android audiences, headset browsers, experiments", "Product pages that must work on nearly every modern phone"],
];

const ENGINES: ReactNode[][] = [
  ["Phone AR", <>Through <X href={SRC.arFoundation}>AR Foundation</X>, which defines one interface and uses ARKit and ARCore underneath</>, <>A <X href={SRC.unrealHandheld}>unified handheld AR framework</X>{" "}over ARKit and ARCore</>, "ARKit with RealityKit; ARCore with your renderer"],
  ["Headsets", "Quest, Android XR and Apple Vision Pro through provider plug-ins", <>Through OpenXR, which in Unreal <X href={SRC.unrealXr}>supports head-mounted devices only</X></>, "Each platform’s own SDK"],
  ["Inside an existing native app", <><X href={SRC.unityLibrary}>Unity as a Library</X>: one instance, full-screen rendering only on standard plans, and memory stays in use after unloading</>, "No documented equivalent for iOS or Android that we could find", "It is already part of the app"],
  ["Rendering limits on mobile", "Unity’s own guidance for standalone XR is to turn off HDR, depth textures and other costly effects", <><X href={SRC.lumen}>Lumen is not supported by the mobile renderer</X>, and <X href={SRC.nanite}>Nanite does not support stereo rendering for VR</X></>, "You control every draw call, and write more of the rendering yourself"],
  ["App size", <>Unity puts an empty iOS project at <X href={SRC.unitySize}>roughly 12 to 20 MB in the App Store</X>, depending on code stripping</>, "An engine runtime is included as well", "No engine runtime to ship"],
  ["License", <>Plans depend on revenue or funding; see <X href={SRC.unityPlans}>Unity’s plan comparison</X>. Apple Vision Pro support <X href={SRC.polyspatial}>needs a paid plan</X></>, <>Terms differ for games and other industries; read the <X href={SRC.unrealLicense}>Unreal license</X></>, "No engine license"],
  ["Choose it when", "The same 3D scene must run on phones and headsets, or the scene is the product", "Visual quality on headsets or PCs matters most", "AR is one feature of a normal app"],
];

const ASSETS: ReactNode[][] = [
  ["glTF / GLB", <>An open <X href={SRC.gltf}>Khronos format, also an ISO standard</X></>, "Android Scene Viewer, WebXR, model-viewer, most engines and renderers"],
  ["USDZ", <>A packaged form of <X href={SRC.openusd}>OpenUSD</X></>, "AR Quick Look and RealityKit on Apple devices"],
  ["Textures", <>KTX 2 with <X href={SRC.basisu}>Basis Universal</X>{" "}compression, a ratified glTF extension</>, "Smaller downloads and less GPU memory than PNG or JPEG"],
  ["Geometry", <><X href={SRC.draco}>Draco</X>{" "}or <X href={SRC.meshopt}>meshopt</X>{" "}compression</>, "Smaller files. The viewer must support the extension"],
];

const BACKEND: ReactNode[][] = [
  ["Accounts and sign-in", "Who the user is, on every device", "The same account system as the rest of the app. AR adds nothing special here"],
  ["Content API", "The list of products, lessons or procedures, with the 3D files for each", "Return one record per item with a GLB link, a USDZ link, real-world size, file size, version and checksum"],
  ["3D asset storage and delivery", "Model files, downloaded when needed", "Object storage behind a CDN. Cache on the device and re-download only when the version changes"],
  ["Content management", "How non-developers add and replace models", "Upload, automatic conversion and checks, preview on a real device, approval, publish"],
  ["Saved experiences", "What the user arranged, to return to later", "Usually a list of items and positions relative to each other, plus a screenshot. Spatial anchors only when the same physical place matters"],
  ["Analytics", "Whether AR works for people, not only whether they open it", "Time to find a surface, model load time, tracking lost, placements, and the action that follows, such as add to cart"],
];

const PRIVACY: ReactNode[][] = [
  ["Camera access", <>iOS needs a camera purpose string, and ARKit <X href={SRC.arkitSupport}>asks permission the first time</X>{" "}a session runs. Android needs the runtime CAMERA permission <X href={SRC.enableArcore}>before a session is created</X></>, "Ask at the moment the user taps the AR button, and explain why. Keep the rest of the app usable if they refuse"],
  ["ARCore disclosure", <>Google requires apps to <X href={SRC.arcorePrivacy}>disclose the use of Google Play Services for AR</X>, and supplies wording you can use</>, "Add the disclosure to the app’s menu or notice screen"],
  ["Cloud features", <>Hosting a Cloud Anchor <X href={SRC.cloudAnchorsGuide}>uploads visual data and device poses</X>{" "}to Google; Google says the visual data is discarded within 24 hours. Geospatial also needs <X href={SRC.geospatialEnable}>location permission at run time</X></>, "Show Google’s recommended notice before the session. Do not add cloud anchors unless the feature needs them"],
  ["Face and depth data", <>Apple’s review guidelines say data from <X href={SRC.review}>depth or facial mapping tools</X>{" "}may not be used for marketing, advertising or data mining</>, "Process on the device, and keep nothing you do not need"],
  ["Google Play", <>The <X href={SRC.playUserData}>User Data policy</X>{" "}treats camera data as sensitive, and the <X href={SRC.playPermissions}>permissions policy</X>{" "}allows only permissions that current features need</>, "Complete the Data safety form accurately, and request permissions in context"],
  ["Bystanders", "A camera in a shop, school or factory sees other people and screens", "Do not record or upload frames by default. Agree rules for sites where cameras are restricted"],
];

const TESTS: ReactNode[][] = [
  ["Devices", "At least: an iPhone with LiDAR and one without, the oldest iPhone you support, a recent Android flagship, and the slowest ARCore-certified phone your users have", "Missing features, slow model loading, heat"],
  ["Places", "Bright and dim light, plain white surfaces, glossy floors, patterned carpet, outdoors", "Surfaces that are never found, and objects that drift"],
  ["Interruptions", "A phone call, switching apps, covering the camera, walking to another room", "Content that returns in the wrong place"],
  ["Permissions", "Refuse the camera, then allow it later in Settings", "A black screen or a dead end"],
  ["Unsupported devices", "An Android phone that is not certified, and one without Google Play Services for AR", "A crash instead of a fallback"],
  ["Long sessions", "Ten minutes or more of continuous use on a warm device", "Falling frame rate and battery drain"],
  ["Content", "Every model at real size next to a tape measure, in both formats", "Wrong scale, wrong colors, missing animation in USDZ"],
];

const DECIDE: ReactNode[][] = [
  ["1. Does 3D in the real place answer a question a photo cannot?", "Size, fit, position or a step on real equipment", "If not, a photo, video or 3D viewer costs less and reaches everyone"],
  ["2. Does the real place matter?", "Yes: AR. The user needs to see their room, their machine, their street", "No, or it is dangerous or does not exist yet: VR"],
  ["3. Who must be able to use it, on what?", "The public, on their own phones: system viewers, web or a mobile app", "Known staff on devices you supply: a headset or a chosen tablet becomes realistic"],
  ["4. How often will one person use it?", "Once or twice: no installation, so web and system viewers", "Regularly: inside the app, with an account and saved state"],
  ["5. What must it track?", "A floor or table: any route works", "Printed images, real objects, a room mesh or outdoor places: check each platform first; some are one-platform features"],
  ["6. Is there already an app?", "Native app: add a native AR screen", "Flutter or React Native app: keep it, and add a native AR module or a maintained library"],
  ["7. Who updates the 3D content?", "Developers, a few times a year: models can ship in the app", "A content team, often: plan the content pipeline and backend first"],
];

const EXAMPLES: ReactNode[][] = [
  ["Furniture and interiors", "See whether a sofa fits, in the right fabric", "System viewers on the web product page; a native AR screen in the shopping app for placing several items", "True scale, many fabric variants as textures not separate models, add to cart from the AR screen"],
  ["Retail product pages", "Look at a product from every side before buying", "A 3D viewer on the page, with AR through Quick Look and Scene Viewer. No app needed", "File size on mobile data, and both GLB and USDZ for every product"],
  ["Education", "A printed page comes alive: a heart, an engine, a map", "Image tracking in a tablet app, cross-platform shell with a native AR module", "Image limits differ: four at once in an ARKit world-tracking session, 20 on ARCore. Offer the same model without AR for shared or older devices"],
  ["Industrial training and equipment", "Practice a shutdown safely; see part names on the real machine", "VR on managed headsets for practice; tablet AR next to the machine for guidance", "Object tracking is an iOS feature on phones and tablets. Shiny metal and poor light need testing on site"],
  ["Location-based experiences", "Content appears at real places outdoors", "A mobile app with ARCore Geospatial or ARKit geotracking", "Coverage is uneven. Check every location, and design a map-based fallback"],
];

/* ------------------------------------------------------------------ */
/* FAQ and sources                                                     */
/* ------------------------------------------------------------------ */

const QUESTIONS: { q: string; a: ReactNode }[] = [
  {
    q: "Can you add AR to an existing mobile app?",
    a: (
      <p>
        Yes. AR does not need its own app. In a native app it is one more screen built with ARKit or ARCore. In a Flutter or React Native app it is a native view or a library behind one screen. The simplest version, opening a 3D model in the system’s AR viewer, needs a model file and a button. On Android, declare the app as <X href={SRC.enableArcore}>AR Optional</X>{" "}so people with unsupported phones can still install it.
      </p>
    ),
  },
  {
    q: "Do all phones support AR?",
    a: (
      <p>
        No. ARKit needs <X href={SRC.arkitSupport}>an A9 chip or later</X>, and features such as room meshes need LiDAR. ARCore runs only on <X href={SRC.arcoreDevices}>devices Google has certified</X>{" "}that have Google Play Services for AR. Even among supported phones, depth, face tracking and outdoor positioning vary. Check support in code, and give everyone else a version without AR.
      </p>
    ),
  },
  {
    q: "Can one codebase use both ARKit and ARCore?",
    a: (
      <p>
        Partly. Unity’s AR Foundation and libraries such as ViroReact put one interface over both, and that covers surfaces, anchors, images and faces. Features that only one platform has, such as body tracking on ARKit, stay single-platform whatever you use. ARKit and ARCore are not the same product with two names.
      </p>
    ),
  },
  {
    q: "Can I build an AR app with Flutter or React Native?",
    a: (
      <p>
        Yes, with care. Neither framework has AR built in. You use a community library, write a native AR view yourself, or embed a 3D engine. Check when a library was last released before you depend on it: several well-known Flutter AR packages have not been updated in years. Our guide to <A href="/blogs/flutter-vs-react-native-architecture">Flutter and React Native architecture</A>{" "}explains how each framework hosts native views.
      </p>
    ),
  },
  {
    q: "Does WebAR work on iPhone?",
    a: (
      <p>
        Not through WebXR: Safari on iOS does not support it as of iOS 27.3. A web page can still open a USDZ model in AR Quick Look, and Safari 27 added the <X href={SRC.safari27}>HTML model element</X>{" "}for 3D models in the page. Custom AR in the iPhone browser needs a third-party tracking engine that works from the camera feed, or an App Clip.
      </p>
    ),
  },
  {
    q: "Do I need Unity or Unreal to build AR?",
    a: (
      <p>
        No. ARKit with RealityKit, ARCore with a renderer, and the system viewers all work without a game engine. An engine earns its place when the 3D scene is the product, when the same scene must run on phones and headsets, or when the team already works in it.
      </p>
    ),
  },
  {
    q: "What is the difference between AR, VR, MR and XR?",
    a: (
      <p>
        AR adds digital content to the real place. VR replaces the real place. MR is AR in which content reacts to the room, for example by hiding behind furniture. XR is the umbrella word for all three.
      </p>
    ),
  },
  {
    q: "Should we build AR into our app or a separate VR application?",
    a: (
      <p>
        Choose AR in the app when users need to see their own surroundings and already have a phone. Choose a VR application when the task needs full attention, the place is unsafe or unavailable, and you can supply headsets. Many companies need only the first.
      </p>
    ),
  },
  {
    q: "Does AR drain the battery?",
    a: (
      <p>
        More than ordinary screens do. The camera, motion tracking and 3D rendering run together, and Google notes that an app <X href={SRC.arcorePerf}>shares limited CPU and GPU resources with ARCore</X>. Keep sessions short by design, pause the session when the AR screen closes, and lower the workload when the phone reports heat.
      </p>
    ),
  },
  {
    q: "What does ClickMasters build in this area?",
    a: (
      <p>
        Our <A href={ARVR}>AR/VR development</A>{" "}page lists what we offer. We have not published an AR or VR case study yet; our published mobile apps, for a <A href="/case-studies/healthcare-telehealth-platform">telehealth platform</A>{" "}and a fleet driver app, are React Native apps without AR. Ask us what we can show that is close to your idea, and expect a small prototype on a real device before a larger commitment.
      </p>
    ),
  },
];

const SOURCES = [
  { label: "Apple: ARKit documentation", href: SRC.arkit },
  { label: "Apple: understanding world tracking", href: SRC.worldTracking },
  { label: "Apple: verifying device support and user permission", href: SRC.arkitSupport },
  { label: "Apple: RealityKit", href: SRC.realitykit },
  { label: "Apple: SceneKit (deprecated)", href: SRC.scenekit },
  { label: "Apple: previewing a model with AR Quick Look", href: SRC.quickLook },
  { label: "Apple: bringing your ARKit app to visionOS", href: SRC.visionArkit },
  { label: "Apple: Human Interface Guidelines, augmented reality", href: SRC.hig },
  { label: "Apple: App Review Guidelines", href: SRC.review },
  { label: "WebKit: features in Safari 18.0 (WebXR on visionOS)", href: SRC.safari18 },
  { label: "WebKit: features in Safari 27.0 (the model element)", href: SRC.safari27 },
  { label: "WebKit bug 309550: WebXR on iOS", href: SRC.webkitBug },
  { label: "Google: ARCore fundamental concepts", href: SRC.fundamentals },
  { label: "Google: ARCore supported devices", href: SRC.arcoreDevices },
  { label: "Google: enable ARCore (AR Required and AR Optional)", href: SRC.enableArcore },
  { label: "Google: ARCore Depth", href: SRC.depth },
  { label: "Google: Augmented Images", href: SRC.augmentedImages },
  { label: "Google: Cloud Anchors", href: SRC.cloudAnchors },
  { label: "Google: Geospatial API", href: SRC.geospatial },
  { label: "Google: ARCore user privacy requirements", href: SRC.arcorePrivacy },
  { label: "Google: ARCore performance considerations", href: SRC.arcorePerf },
  { label: "Google: Recording and Playback", href: SRC.recording },
  { label: "Google: Scene Viewer", href: SRC.sceneViewer },
  { label: "Android: get started with Android XR", href: SRC.androidXr },
  { label: "Android XR: quality guidelines for immersive apps", href: SRC.androidXrQuality },
  { label: "Google Play: User Data policy", href: SRC.playUserData },
  { label: "W3C: WebXR Device API", href: SRC.webxr },
  { label: "W3C Immersive Web Working Group publications", href: SRC.webxrGroup },
  { label: "MDN: WebXR Device API", href: SRC.mdnWebxr },
  { label: "Can I use: WebXR Device API", href: SRC.caniuse },
  { label: "model-viewer", href: SRC.modelViewer },
  { label: "8th Wall: migration FAQ", href: SRC.eighthWall },
  { label: "Khronos: glTF", href: SRC.gltf },
  { label: "Khronos: OpenXR", href: SRC.openxr },
  { label: "OpenUSD: introduction", href: SRC.openusd },
  { label: "Unity: AR Foundation 6.7", href: SRC.arFoundation },
  { label: "Unity: Unity as a Library", href: SRC.unityLibrary },
  { label: "Unity: optimize for untethered XR devices", href: SRC.unityXrPerf },
  { label: "Unreal Engine: handheld augmented reality", href: SRC.unrealHandheld },
  { label: "Unreal Engine: developing for XR", href: SRC.unrealXr },
  { label: "Unreal Engine: Lumen technical details", href: SRC.lumen },
  { label: "Flutter: Android platform views", href: SRC.flutterViewsAndroid },
  { label: "ViroReact on GitHub", href: SRC.viro },
  { label: "React Native: React Native comes to Meta Quest", href: SRC.rnQuest },
  { label: "Kotlin: native and cross-platform development", href: SRC.kmpNative },
  { label: "Meta: VRC.Quest.Performance.1", href: SRC.questPerf },
  { label: "Microsoft: HoloLens release notes", href: SRC.hololens },
];

const RELATED: LinkItem[] = [
  { label: "AR/VR development", href: ARVR },
  { label: "Mobile app development for iOS and Android", href: MOBILE },
  { label: "Cross-platform app development", href: CROSS },
  { label: "Native or cross-platform? How to choose", href: "/blogs/native-or-cross-platform-app" },
  { label: "Flutter vs React Native architecture", href: "/blogs/flutter-vs-react-native-architecture" },
  { label: "How to publish an app", href: "/blogs/how-to-publish-an-app" },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

/** The parts of an AR product and what passes between them. Text only, readable without CSS. */
function SystemDiagram() {
  const rows = [
    { name: "Content team", steps: ["CAD or 3D source file", "Convert and compress", "GLB and USDZ", "Approve"] },
    { name: "Backend", steps: ["Content API", "Asset storage and CDN", "Accounts", "Analytics"] },
    { name: "Mobile app", steps: ["Shared screens: catalog, account, cart", "AR screen", "Saved rooms"] },
    { name: "AR screen", steps: ["Check device support", "Ask for the camera", "Find a surface", "Download the model", "Place it"] },
    { name: "Web page", steps: ["3D viewer", "AR Quick Look or Scene Viewer"] },
  ];
  return (
    <figure className="mt-10 max-w-3xl">
      <div className="grid gap-3">
        {rows.map((r) => (
          <div key={r.name} className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.03] p-4 sm:flex sm:items-center sm:gap-4">
            <p className="text-sm font-medium text-white/90 sm:w-32 sm:shrink-0">{r.name}</p>
            <ol className="mt-2 flex flex-wrap items-center gap-2 sm:mt-0" aria-label={`${r.name}: steps`}>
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
        Only the AR screen is AR-specific code. Everything else is ordinary app, web and backend work, and it is usually the larger share.
      </figcaption>
    </figure>
  );
}

export function ArVrMobileAppsArticle() {
  return (
    <ArticleShell
      a={ARTICLE}
      toc={TOC}
      intro={
        <>
          <p>
            A phone can now show a sofa in your living room at its real size, and a headset can put a trainee inside a plant that has not been built. For a business, the useful question is narrower: how does that fit into the mobile app you have or plan, and what does it take to build and keep running?
          </p>
          <p className="mt-5">
            This guide covers augmented reality in mobile apps from the camera to the backend, and where VR headsets fit beside them. It is written for product owners and the engineers who advise them. Platform facts were checked on official documentation, linked beside each claim.
          </p>
        </>
      }
      shortAnswer={{
        title: "AR and VR in mobile apps: the short answer",
        body: (
          <List
            items={[
              <><strong className={strong}>AR is usually a feature, not an app.</strong>{" "}It is one screen that uses the camera, inside an app that still needs accounts, content and a backend.</>,
              <><strong className={strong}>ARKit and ARCore are different products.</strong>{" "}They share the basics, such as surfaces, anchors and images, and differ on depth, object tracking, body tracking and outdoor positioning.</>,
              <><strong className={strong}>Flutter and React Native have no built-in AR.</strong>{" "}You keep the shared app and add AR through a native module, a maintained library or an embedded engine.</>,
              <><strong className={strong}>The web works differently on each phone.</strong>{" "}WebXR runs in Chrome on Android but not in Safari on iPhone, where pages open models in AR Quick Look instead.</>,
              <><strong className={strong}>VR is a separate product decision.</strong>{" "}It needs headsets you supply, stricter frame rates and its own design.</>,
            ]}
          />
        ),
      }}
    >
      <Section id="terms">
        <Header toc={TOC} id="terms-heading" copy={{ kicker: "Start here", title: "AR, VR, MR and XR: what each term means", lead: "The four terms describe how much of the real world the user still sees, and how much the software knows about it." }} />
        <Rows caption="Augmented, mixed and virtual reality compared" head={["Term", "What the user sees", "Typical device", "What the software tracks", "Example"]} rows={TERMS} minWidth="md:min-w-[880px]" />
        <p className={prose}>
          <strong className={strong}>XR</strong>, or extended reality, is the umbrella word for all three. The line between AR and MR is not sharp: a phone that hides a virtual chair behind a real table is doing something most people would call mixed reality. What matters for a project is not the label but the list of things the software must understand about the room.
        </p>
      </Section>

      <Section id="phone-or-headset">
        <Header toc={TOC} id="phone-or-headset-heading" copy={{ kicker: "Hardware", title: "Mobile AR vs headset experiences", lead: "A phone and a headset can show the same 3D model. Almost everything else about the two projects differs, starting with who owns the device." }} />
        <Rows caption="Mobile AR compared with dedicated VR and MR headsets" head={["Question", "Mobile AR (phone or tablet)", "VR and MR headsets"]} rows={PHONE_HEADSET} />
        <p className={prose}>
          The hardware requirements are not the same. Phone AR needs one good camera, motion sensors and a supported chip. A headset must draw two images at a high, steady rate, because dropped frames in a headset cause discomfort, not just a rough animation. That is why store rules for headsets set frame-rate minimums and phone stores do not.
        </p>
        <p className={prose}>
          The headset market also changes quickly. Android XR is <X href={SRC.androidXr}>an extension of Android</X>{" "}for headsets and glasses. Meta’s headsets run an operating system <X href={SRC.questPort}>built on the Android Open Source Project</X>{" "}but without Google’s services. Microsoft’s <X href={SRC.hololens}>HoloLens 2 is no longer manufactured</X>. For most business ideas, phone AR is the place to start, because the devices are already in people’s hands. Our <A href={ARVR}>AR/VR development services</A>{" "}page compares phone, web and headset projects from a buyer’s point of view.
        </p>
        <h3 className={h3}>What carries over from a mobile app to a headset</h3>
        <List
          items={[
            <><strong className={strong}>Carries over:</strong>{" "}the backend, accounts, content API and analytics, and the source 3D models.</>,
            <><strong className={strong}>Needs rework:</strong>{" "}the models, which are prepared again for the headset’s frame rate, and all interaction, because touch becomes hands, controllers or gaze.</>,
            <><strong className={strong}>Does not carry over:</strong>{" "}the phone’s AR code. ARKit on Apple Vision Pro uses different APIs, and other headsets use their own runtimes. Flat screens can often appear as windows, but an immersive scene is built for the headset.</>,
          ]}
        />
      </Section>

      <Section id="tracking">
        <Header toc={TOC} id="tracking-heading" copy={{ kicker: "How it works", title: "How mobile AR works: tracking and spatial understanding", lead: "AR on a phone is built from a few steps. Knowing them explains most of the limits you will meet in testing." }} />
        <h3 className={h3}>1. The phone works out where it is</h3>
        <p className={prose}>
          Apple calls the technique <X href={SRC.worldTracking}>visual-inertial odometry</X>: ARKit combines the motion sensors with computer vision analysis of the camera image. Google describes the same idea as <X href={SRC.fundamentals}>simultaneous localization and mapping</X>, joining distinct visual features with readings from the motion sensors. Both need visible detail. Apple warns that tracking gets worse when the camera faces a blank wall or the scene is too dark, and Google says a white wall may not be detected properly.
        </p>
        <h3 className={h3}>2. It finds surfaces</h3>
        <p className={prose}>
          Both SDKs look for groups of feature points that lie on a flat horizontal or vertical surface and report them as planes. This is <strong className={strong}>plane detection</strong>. It takes a moment, and the user has to move the phone, so the first seconds of any AR screen need guidance.
        </p>
        <h3 className={h3}>3. The user picks a spot</h3>
        <p className={prose}>
          A tap on the screen becomes a ray into the scene. Where the ray meets a plane is where the object goes. Apple calls this raycasting and Google calls it hit testing.
        </p>
        <h3 className={h3}>4. An anchor holds the object in place</h3>
        <p className={prose}>
          An <strong className={strong}>anchor</strong>{" "}is a position and direction in the real world that the system keeps tracking. As the phone learns more about the room, it adjusts the anchor so the object stays put. Without an anchor, placed content slowly drifts.
        </p>
        <h3 className={h3}>5. Optional: images, objects, depth, light and location</h3>
        <List
          items={[
            <><strong className={strong}>Image tracking</strong>{" "}recognizes a flat printed picture, such as a label or a page, and attaches content to it.</>,
            <><strong className={strong}>Object detection</strong>{" "}recognizes a real 3D item the app was prepared for.</>,
            <><strong className={strong}>Depth</strong>{" "}measures how far away things are, so a real table can hide part of a virtual chair. This effect is called occlusion.</>,
            <><strong className={strong}>Light estimation</strong>{" "}matches the brightness and color of the room so the object does not look pasted on.</>,
            <><strong className={strong}>Location</strong>{" "}ties content to a place outdoors by comparing the camera view with map imagery.</>,
          ]}
        />
        <p className={prose}>
          The first four steps work on every supported phone. The optional ones are where iPhone and Android start to differ.
        </p>
      </Section>

      <Section id="arkit-arcore">
        <Header toc={TOC} id="arkit-arcore-heading" copy={{ kicker: "Platforms", title: "ARKit vs ARCore: capabilities and compatibility", lead: "Apple’s ARKit and Google’s ARCore cover the same basics. Beyond those, each has features the other lacks. Facts as of December 2026." }} />
        <Rows caption="ARKit and ARCore compared, as of December 2026" head={["Area", "ARKit (Apple)", "ARCore (Google)"]} rows={SDKS} />
        <p className={prose}>
          Three points in this table surprise people. First, depth on Android does not need special hardware: ARCore <X href={SRC.depth}>calculates it from motion</X>, so the user must move the phone before depth is valid, and plain surfaces give imprecise results. Second, ARCore is not only for Android: Cloud Anchors and the Geospatial API also ship for iOS, which is how one shared outdoor experience can serve both platforms. Third, neither company gives you a finished renderer for both platforms. Apple offers RealityKit for its own devices, and on Android you choose one.
        </p>
        <Note title="What this means for a cross-platform product">
          Design the shared experience around what both platforms do well: surfaces, anchors, images and faces. Treat room meshes, body tracking, object tracking and precise outdoor positioning as extras that some users get, and make sure the feature still works without them.
        </Note>
      </Section>

      <Section id="devices">
        <Header toc={TOC} id="devices-heading" copy={{ kicker: "Compatibility", title: "Device compatibility: plan for phones that cannot do it", lead: "Not every phone supports AR, and supported phones do not all support the same features. An app has to check, and has to have an answer when the check fails." }} />
        <List
          items={[
            <><strong className={strong}>On Android, choose AR Required or AR Optional.</strong>{" "}Google Play shows an <X href={SRC.enableArcore}>AR Required app</X>{" "}only on devices that support ARCore. An AR Optional app installs everywhere and checks at run time. If AR is one feature of a larger app, AR Optional is almost always right.</>,
            <><strong className={strong}>On iOS, check before showing the button.</strong>{" "}Apple’s advice is to <X href={SRC.arkitSupport}>check that a configuration is supported</X>{" "}before offering AR in the interface. Only an app that cannot work without AR should require ARKit in its device capabilities.</>,
            <><strong className={strong}>Check each feature separately.</strong>{" "}A phone can support AR and still lack depth, a room mesh or outdoor positioning. Google says <X href={SRC.depthGuide}>not all ARCore-compatible devices support the Depth API</X>.</>,
            <><strong className={strong}>Remember markets without Google Play.</strong>{" "}Google notes that <X href={SRC.arcoreDevices}>devices in China do not ship with the Google Play Store</X>, so Google Play Services for AR comes from other app stores there.</>,
            <><strong className={strong}>Give a fallback.</strong>{" "}A 3D viewer the user can rotate with a finger, or good photos with dimensions, serves everyone the AR screen cannot.</>,
          ]}
        />
        <p className={prose}>
          Decide the supported device list with real numbers from your own analytics, not from a global chart. A field team on company tablets and a public shopping app have very different lists.
        </p>
      </Section>

      <Section id="routes">
        <Header toc={TOC} id="routes-heading" copy={{ kicker: "Integration", title: "Five ways to add AR to a mobile app", lead: "“Building AR” covers very different amounts of work. These five routes go from a link to a file, up to a full 3D engine." }} />
        <Rows caption="Five ways to add AR features to a mobile product" head={["Route", "What it is", "Good for", "Limits"]} rows={ROUTES} />
        <p className={prose}>
          Many products use more than one. A retailer might use route 1 on the website and route 2 in the app. The routes also form a sensible order of investment: a system viewer proves whether customers use AR at all, before anyone writes tracking code.
        </p>
        <p className={prose}>
          Route 1 deserves more attention than it gets. On iPhone, a link to a USDZ file opens <X href={SRC.quickLookOverview}>AR Quick Look</X>, which is built into Safari, Messages, Mail and other apps. On Android, Scene Viewer opens a glTF or GLB file. Neither needs an AR SDK in your app. The price is control: the system owns the screen, and you cannot add your own logic on top.
        </p>
        <p className={prose}>
          Whichever route you choose, the AR screen sits inside a normal app with navigation, sign-in and data. Our <A href={MOBILE}>mobile app development</A>{" "}page covers that surrounding work for iOS and Android.
        </p>
      </Section>

      <Section id="cross-platform">
        <Header toc={TOC} id="cross-platform-heading" copy={{ kicker: "Shared code", title: "Cross-platform AR development with Flutter and React Native", lead: "Cross-platform frameworks do not come with AR. They can host it, and how you host it decides how much trouble you have later." }} />
        <h3 className={h3}>Flutter</h3>
        <p className={prose}>
          Flutter has no AR API of its own; AR comes from community packages on pub.dev. Their condition varies. As of December 2026, <X href={SRC.arkitPlugin}>arkit_plugin</X>{" "}is maintained but covers iOS only. The two packages most tutorials still recommend, <X href={SRC.arFlutterPlugin}>ar_flutter_plugin</X>{" "}and <X href={SRC.arcoreFlutterPlugin}>arcore_flutter_plugin</X>, were last published years ago. Newer forks exist, mostly from unverified publishers.
        </p>
        <p className={prose}>
          The dependable route is a platform view: a native ARKit view and a native ARCore view, shown inside the Flutter app and controlled through a small interface. Flutter documents the cost. On Android, <X href={SRC.flutterViewsAndroid}>platform views come with performance trade-offs</X>, and on iOS some effects, such as <X href={SRC.flutterViewsIos}>shader masks and color filters</X>, do not apply to them. For a full-screen AR view these limits rarely matter, because Flutter draws only a few controls on top.
        </p>
        <h3 className={h3}>React Native</h3>
        <p className={prose}>
          React Native has no built-in AR either, and Expo <X href={SRC.expoAr}>removed its experimental AR module</X>{" "}years ago. The main library is <X href={SRC.viro}>ViroReact</X>, maintained by ReactVision. It wraps ARKit and ARCore and also lists Meta Quest and Apple Vision Pro as targets. It is actively released, and it follows React Native closely: its <X href={SRC.viroInstall}>current versions require React Native 0.88</X>{" "}and the New Architecture. The older <X href={SRC.rnArkit}>react-native-arkit</X>{" "}says in its own README that it is not maintained.
        </p>
        <p className={prose}>
          React Native also reaches headsets in a limited way. Meta announced <X href={SRC.rnQuest}>official React Native support for Quest devices</X>, where apps run as windows. That brings your existing screens to a headset. It does not make them immersive.
        </p>
        <h3 className={h3}>Other frameworks</h3>
        <p className={prose}>
          Kotlin Multiplatform shares logic and leaves each platform’s AR code native. JetBrains itself lists <X href={SRC.kmpNative}>augmented reality among the cases that favor native development</X>.
        </p>
        <h3 className={h3}>Native development vs cross-platform integration</h3>
        <Rows caption="Ways to combine AR with native and cross-platform apps" head={["Question", "Two native apps", "Shared app, native AR module", "Shared app, AR library", "3D engine (Unity)"]} rows={INTEGRATION} minWidth="md:min-w-[920px]" />
        <p className={prose}>
          For most business apps that are already cross-platform, the second column is the safest: keep the shared code for everything ordinary, and write the AR screen natively on each platform behind one interface. The shared part calls “show this model” and listens for “placed”, “closed” and “failed”. That keeps the AR code small and replaceable, and it is never blocked by a package that stopped updating. A library is reasonable for simple placement, if you check its release history first and could replace it if needed.
        </p>
        <p className={prose}>
          This is the same boundary we describe on our <A href={CROSS}>cross-platform app development</A>{" "}page: share what is the same on both platforms, and keep platform features native. If you are still choosing a framework, start with our guide to <A href="/blogs/native-or-cross-platform-app">choosing native or cross-platform</A>.
        </p>
      </Section>

      <Section id="web">
        <Header toc={TOC} id="web-heading" copy={{ kicker: "Browser", title: "WebAR and WebXR vs native development", lead: "AR from a link is attractive because nobody installs anything. The catch is that “WebAR” means different technology on iPhone and on Android." }} />
        <Rows caption="Native AR, WebXR and system viewers launched from the web" head={["Question", "Native app", "WebXR in the browser", "System viewer from a link"]} rows={WEB} minWidth="md:min-w-[880px]" />
        <p className={prose}>
          WebXR is the web standard for AR and VR. It is still a <X href={SRC.webxr}>W3C Candidate Recommendation Draft</X>, and MDN marks it as <X href={SRC.mdnWebxr}>experimental with limited availability</X>. Chrome on Android supports it, and so do headset browsers: Meta’s browser offers <X href={SRC.metaWebxr}>immersive AR sessions with passthrough</X>, and <X href={SRC.androidXrWeb}>Chrome on Android XR supports WebXR</X>. Firefox ships it disabled by default.
        </p>
        <p className={prose}>
          Safari is the exception that shapes every web project. Apple added WebXR to <X href={SRC.safari18}>Safari on visionOS, for immersive VR sessions</X>. It has not added it to iPhone or iPad: in March 2026 a WebKit developer answered a bug report with the words <X href={SRC.webkitBug}>“WebXR isn’t supported on iOS devices”</X>, and <X href={SRC.caniuse}>Can I use</X>{" "}still lists Safari on iOS as not supported through version 27.3.
        </p>
        <p className={prose}>
          So a web page that wants AR on both platforms uses a component such as <X href={SRC.modelViewerDocs}>model-viewer</X>, which by default tries WebXR, then Scene Viewer, then AR Quick Look. If you do not supply a USDZ file it generates one, though its documentation says animations are not yet supported in that conversion. Safari 27 also added the <X href={SRC.safari27}>HTML model element</X>{" "}on iPhone, iPad and Mac, which shows an interactive 3D model in the page.
        </p>
        <Note title="A warning about hosted WebAR platforms">
          Custom AR in the iPhone browser has depended on third-party engines that do their own tracking from the camera feed. The best known, 8th Wall, <X href={SRC.eighthWall}>closed its hosted platform in February 2026</X>, and hosted projects are due to go offline in February 2027. Parts of the engine continue as open source. If a campaign depends on one vendor’s platform, plan for what happens when that platform changes.
        </Note>
      </Section>

      <Section id="engines">
        <Header toc={TOC} id="engines-heading" copy={{ kicker: "3D engines", title: "Unity and Unreal Engine: when a mobile app needs one", lead: "Not every immersive app needs a game engine. An engine is a large dependency, and it pays off only for certain kinds of product." }} />
        <Rows caption="Unity, Unreal Engine and no engine for mobile AR and VR" head={["Question", "Unity", "Unreal Engine", "No engine"]} rows={ENGINES} minWidth="md:min-w-[880px]" />
        <p className={prose}>
          Unity’s AR Foundation is the usual answer to “one project for iOS and Android”, and it is honest about its limits: its <X href={SRC.arFoundation}>feature table</X>{" "}shows body tracking, object tracking, meshing and shared sessions for iOS but not for Android phones. Shared code does not create features the platform lacks.
        </p>
        <p className={prose}>
          Embedding matters for existing apps. With <X href={SRC.unityLibrary}>Unity as a Library</X>, a native app can open a Unity view, and Flutter and React Native apps do the same through wrapper packages such as <X href={SRC.flutterUnity}>flutter_unity_widget</X>. Unity lists the limits: only one instance of the runtime, full-screen rendering only unless you hold an industry license, and memory that stays in use after the view is unloaded. Test this on your oldest supported phone before committing.
        </p>
        <p className={prose}>
          Unreal Engine supports handheld AR and is strongest where image quality matters most. Its headline rendering features do not carry over to phones and standalone headsets, so a mobile project uses a simpler rendering path than the demos suggest. If Unity is on your shortlist, see our <A href="/technologies/unity">Unity development</A>{" "}page.
        </p>
      </Section>

      <Section id="assets">
        <Header toc={TOC} id="assets-heading" copy={{ kicker: "3D content", title: "3D models, rendering, animation and interaction", lead: "The code for placing an object is small. Preparing the objects is often the largest and most underestimated part of the work." }} />
        <Rows caption="3D formats and compression used in mobile AR" head={["Item", "What it is", "Where it is used"]} rows={ASSETS} plain />
        <p className={prose}>
          Most products need every model in two formats: GLB for Android and the web, USDZ for Apple’s viewers. Keep one source file and generate both, so they cannot drift apart.
        </p>
        <h3 className={h3}>Optimize for a phone</h3>
        <List
          items={[
            <><strong className={strong}>Triangles.</strong>{" "}Design and engineering files carry far more detail than a phone needs. As one published reference, Google recommends that models for <X href={SRC.sceneViewer}>Scene Viewer</X>{" "}stay under 100,000 triangles.</>,
            <><strong className={strong}>Textures.</strong>{" "}Textures are often the larger share of a model’s memory. Scene Viewer’s limit is 2048 by 2048 pixels. Unity advises compressed GPU texture formats on both platforms and <X href={SRC.unityMobileTips}>combining several textures into one</X>{" "}to reduce draw calls.</>,
            <><strong className={strong}>File size.</strong>{" "}People open AR on mobile data. Google’s guidance for Scene Viewer is 10 MB per model, and says larger files may give a poor experience.</>,
            <><strong className={strong}>Variants.</strong>{" "}Ten colors of one chair should be one model with ten small textures, not ten models.</>,
            <><strong className={strong}>Scale.</strong>{" "}The whole value of AR is true size. Set real-world dimensions in the file and check them with a tape measure.</>,
          ]}
        />
        <h3 className={h3}>Rendering, animation and interaction</h3>
        <p className={prose}>
          Modern viewers use physically based materials: the file describes how rough or metallic a surface is, and the renderer lights it using the room’s estimated light. A soft shadow under the object does more for realism than extra polygons. Animation, such as a door opening or an exploded view, is stored in the file as named clips that the app plays. Check that your clips survive conversion to both formats.
        </p>
        <p className={prose}>
          For interaction, people expect to drag an object along the floor, rotate it with two fingers, and sometimes scale it. For true-size products, lock scaling. Keep buttons at the edge of the screen and large enough to tap with the thumb of the hand holding the phone.
        </p>
      </Section>

      <Section id="performance">
        <Header toc={TOC} id="performance-heading" copy={{ kicker: "Limits", title: "Mobile device limits: performance, heat and battery", lead: "An AR session runs the camera, motion tracking and 3D rendering at once. That is one of the heaviest things a phone does, and it shows up as heat before it shows up as slow frames." }} />
        <List
          items={[
            <><strong className={strong}>You share the phone with the tracker.</strong>{" "}Google states that an app <X href={SRC.arcorePerf}>shares limited CPU and GPU resources with ARCore</X>, and that some features raise CPU use while they are on. Turn off the features a screen does not use.</>,
            <><strong className={strong}>Steady beats fast.</strong>{" "}The same page says users generally prefer a frame rate that is consistent and lower over one that is variable and higher. Apple asks for <X href={SRC.hig}>60 updates per second</X>{" "}so objects do not jump or flicker.</>,
            <><strong className={strong}>Watch the temperature.</strong>{" "}Both platforms report thermal state. When iOS reports a <X href={SRC.thermal}>serious thermal state</X>, Apple suggests dropping from 60 to 30 frames per second and lowering detail. On Android, Google points developers to the platform’s thermal APIs for the same purpose.</>,
            <><strong className={strong}>Cut the expensive effects first.</strong>{" "}Apple’s RealityKit guidance names <X href={SRC.realitykitPerf}>depth of field and motion blur as particularly expensive</X>, and suggests lowering the render resolution when the GPU is the limit.</>,
            <><strong className={strong}>Stores care too.</strong>{" "}Apple’s review guidelines say apps <X href={SRC.review}>should not rapidly drain battery or generate excessive heat</X>.</>,
            <><strong className={strong}>End the session.</strong>{" "}Pause tracking when the user leaves the AR screen or the app goes to the background. A camera left running in the background drains the battery for nothing.</>,
          ]}
        />
        <p className={prose}>
          Neither Apple nor Google publishes battery figures for AR, so measure your own: run a ten-minute session on your slowest supported phone and record frame rate, temperature state and battery drop. Repeat it after every major change.
        </p>
      </Section>

      <Section id="backend">
        <Header toc={TOC} id="backend-heading" copy={{ kicker: "The whole system", title: "Backend, accounts, content and analytics", lead: "If 3D models ship inside the app, every new product needs a new release. A backend and a content pipeline are what make an AR feature maintainable." }} />
        <Rows caption="Backend parts of an AR mobile product" head={["Part", "What it holds", "How to build it"]} rows={BACKEND} />
        <h3 className={h3}>How the pieces fit: a worked example</h3>
        <p className={prose}>
          This is an invented example, not a ClickMasters client project. A furniture retailer has a React Native shopping app and wants customers to see furniture at home.
        </p>
        <SystemDiagram />
        <List
          ordered
          items={[
            <><strong className={strong}>The mobile app</strong>{" "}keeps its shared screens: catalog, product page, account, cart. One team maintains them for iOS and Android.</>,
            <><strong className={strong}>The AR screen</strong>{" "}is a native module on each platform, ARKit with RealityKit and ARCore with a renderer, behind one interface. It checks support, asks for the camera, guides the user to a floor, downloads the model and places it.</>,
            <><strong className={strong}>The cross-platform layer</strong>{" "}passes a product ID in and receives events back. The AR button appears only where the device check passes; other users get a 3D viewer.</>,
            <><strong className={strong}>The backend API</strong>{" "}returns, for each product, a GLB link, a USDZ link, dimensions, version and checksum. The app caches files and replaces them only when the version changes. Signed-in users can save a room: the items and their positions relative to one another.</>,
            <><strong className={strong}>The content pipeline</strong>{" "}lets the retailer’s team upload a source model. A job simplifies it, compresses textures, exports both formats and rejects files over the size limit. A person approves it on a real phone before it goes live.</>,
            <><strong className={strong}>The website</strong>{" "}uses the same files through a 3D viewer with AR Quick Look and Scene Viewer, for visitors without the app.</>,
          ]}
        />
        <p className={prose}>
          Two design choices in this example save the most rework. The first is the API contract: agree the shape of the model record before either the app or the pipeline is built, as we describe in our guide to <A href="/blogs/api-first-development">API-first development</A>. The second is what “saved” means. An ARKit <X href={SRC.worldMap}>world map</X>{" "}restores content only in the same physical environment, and Cloud Anchors expire. For a shopping app, saving the list and layout is enough and far simpler.
        </p>
        <p className={prose}>
          For analytics, count outcomes, not openings. The numbers that show whether the feature works are how long people wait before a surface is found, how many give up before placing anything, and what they do next. Our note on the <A href="/resources/product-management/product-analytics-stack/">product analytics stack</A>{" "}covers the tooling.
        </p>
      </Section>

      <Section id="privacy">
        <Header toc={TOC} id="privacy-heading" copy={{ kicker: "Trust", title: "Security, privacy, camera permissions and consent", lead: "An AR feature points a camera at someone’s home or workplace. The rules are specific, and both stores enforce them." }} />
        <Rows caption="Privacy and permission requirements for AR apps" head={["Topic", "The rule", "What to do"]} rows={PRIVACY} />
        <p className={prose}>
          Most AR features can run entirely on the device: the camera frames are processed in memory and never leave the phone. Say so plainly in the permission explanation, and make sure it is true, including in any analytics or crash-reporting SDK you add. On the security side, model files are downloaded content: serve them over HTTPS, verify the checksum from the API, and never treat a downloaded file as code.
        </p>
      </Section>

      <Section id="ux">
        <Header toc={TOC} id="ux-heading" copy={{ kicker: "Design", title: "User experience and accessibility", lead: "Many people have used AR only a few times. The design has to teach, and has to work for people who cannot or will not use the camera view." }} />
        <List
          items={[
            <><strong className={strong}>Guide the first seconds.</strong>{" "}Apple recommends its <X href={SRC.hig}>built-in coaching view</X>{" "}to show people how to move the device while tracking starts. Do the equivalent on Android.</>,
            <><strong className={strong}>Explain problems in plain words.</strong>{" "}“Move the phone more slowly” or “Try a brighter spot” helps. “Tracking limited” does not.</>,
            <><strong className={strong}>Handle interruptions.</strong>{" "}Apple notes that after an interruption, placed objects are likely to appear in the wrong positions. Offer a quick way to place them again, and let people cancel a recovery attempt.</>,
            <><strong className={strong}>Keep people safe and comfortable.</strong>{" "}Do not ask for fast, sweeping movements, and remember that holding a device up for long is tiring. Aim for sessions of a minute or two.</>,
            <><strong className={strong}>Always offer a route without AR.</strong>{" "}A 3D view on the screen, with dimensions as text, serves people with limited mobility or vision, people in a place where a camera is not welcome, and everyone on an unsupported phone.</>,
            <><strong className={strong}>Make controls reachable and readable.</strong>{" "}Large buttons, good contrast over a busy camera image, labels for screen readers, and no information carried by color alone.</>,
          ]}
        />
        <p className={prose}>
          Our guide to <A href="/resources/ui-ux-design/accessibility-wcag-business-apps/">accessibility for business apps</A>{" "}covers the general requirements that still apply to the screens around the camera view.
        </p>
      </Section>

      <Section id="testing">
        <Header toc={TOC} id="testing-heading" copy={{ kicker: "Quality", title: "Testing across devices and operating system versions", lead: "AR cannot be fully tested at a desk. The room, the light and the phone are all inputs." }} />
        <Rows caption="A test plan for AR features" head={["Test", "What to cover", "What it finds"]} rows={TESTS} />
        <p className={prose}>
          Tools reduce the walking. ARCore’s <X href={SRC.recording}>Recording and Playback API</X>{" "}stores the camera stream and sensor data from a real session so it can be replayed at a desk. ARCore also runs in the <X href={SRC.emulator}>Android Emulator</X>, with a simulated room, on x86 system images from API level 27. Both help with logic and regressions. Neither shows heat, real light or how a first-time user behaves.
        </p>
        <p className={prose}>
          Test on each new major iOS and Android version before it is released, because tracking behavior and permissions change between versions. For choosing the device list in general, see our notes on <A href="/resources/qa-testing/mobile-app-testing-devices/">testing mobile apps on real devices</A>.
        </p>
      </Section>

      <Section id="maintenance">
        <Header toc={TOC} id="maintenance-heading" copy={{ kicker: "Long term", title: "Deployment, updates and long-term maintenance", lead: "AR depends on more moving parts than a normal screen: two platform SDKs, a renderer, maybe an engine or a library, and a set of 3D files." }} />
        <h3 className={h3}>Release</h3>
        <List
          items={[
            <><strong className={strong}>App Store review.</strong>{" "}Apple’s guidelines say apps using ARKit should provide <X href={SRC.review}>rich and integrated augmented reality experiences</X>, and that merely dropping a model into an AR view is not enough. AR as part of a useful app is fine; an app that is only a model viewer may not be.</>,
            <><strong className={strong}>Google Play filtering.</strong>{" "}An AR Required declaration hides the app from unsupported devices. Check the device count in the Play Console before and after.</>,
            <><strong className={strong}>Download size.</strong>{" "}Keep models out of the app bundle and fetch them when needed. An engine adds its own runtime to the download.</>,
          ]}
        />
        <p className={prose}>
          The rest of the release process is the same as for any app, and our guide on <A href="/blogs/how-to-publish-an-app">how to publish an app</A>{" "}covers both stores step by step.
        </p>
        <h3 className={h3}>Upkeep</h3>
        <p className={prose}>
          The past few years show what changes under an AR app. Google <X href={SRC.sceneform}>archived Sceneform</X>, once its recommended Android renderer. Apple deprecated SceneKit in favor of RealityKit. ARCore’s iOS SDK <X href={SRC.arcoreNews}>left CocoaPods</X>{" "}for Swift Package Manager. Popular Flutter AR packages stopped being updated. 8th Wall closed its hosted platform. HoloLens 2 went out of production. None of these broke apps overnight, and each one created work for the teams that depended on it.
        </p>
        <List
          items={[
            <><strong className={strong}>Update with the platforms.</strong>{" "}Rebuild and retest the AR screen against each yearly iOS and Android release.</>,
            <><strong className={strong}>Keep the dependency list short.</strong>{" "}Every library between your code and ARKit or ARCore is something that can fall behind. Our note on <A href="/resources/security-compliance/third-party-dependency-risk/">third-party dependency risk</A>{" "}explains how to assess one.</>,
            <><strong className={strong}>Update content without releases.</strong>{" "}New and corrected models should go through the content pipeline, not the app stores.</>,
            <><strong className={strong}>Keep the source files.</strong>{" "}Store the original models and the conversion settings, so every asset can be regenerated when a format or a size limit changes.</>,
          ]}
        />
      </Section>

      <Section id="decide">
        <Header toc={TOC} id="decide-heading" copy={{ kicker: "Decision framework", title: "How to decide whether, and how, to build it", lead: "Answer these seven questions in order. The first one is the most important, and “no” is a useful answer." }} />
        <Rows caption="Questions that decide whether and how to add AR or VR" head={["Question", "If so", "Otherwise"]} rows={DECIDE} />
        <h3 className={h3}>When AR features make more sense than a standalone VR application</h3>
        <List
          items={[
            <>The user’s own surroundings are part of the answer: their room, their equipment, their street.</>,
            <>The audience is the public, or staff who already carry a phone or tablet.</>,
            <>Sessions are short and happen in the middle of another task, such as shopping or a repair.</>,
            <>You already have a mobile app with accounts and content that AR can reuse.</>,
          ]}
        />
        <p className={prose}>
          VR is the better choice when the task needs full attention, when practice in the real place is dangerous, expensive or impossible, and when you can supply and manage the headsets. It is a separate product with its own design and budget, even if it shares 3D models and a backend with the mobile app.
        </p>
        <h3 className={h3}>Decisions to make before development starts</h3>
        <List
          ordered
          items={[
            <>The one task the feature must make easier, and how you will measure it.</>,
            <>The supported devices, and what everyone else sees instead.</>,
            <>Which tracking features are essential and which are optional extras.</>,
            <>Where the 3D models come from, who owns the rights, and who updates them.</>,
            <>What is stored about the user and their space, and what never leaves the device.</>,
            <>A small prototype on a real device, in a real location, before the full build.</>,
          ]}
        />
      </Section>

      <Section id="examples">
        <Header toc={TOC} id="examples-heading" copy={{ kicker: "Examples", title: "Five examples and the approach that usually fits", lead: "These are typical situations, not client projects. Each shows how the mobile app, the AR feature, cross-platform code and the backend divide the work." }} />
        <Rows caption="Typical immersive products and how they are usually built" head={["Product", "What the user wants", "Usual approach", "What to watch"]} rows={EXAMPLES} minWidth="md:min-w-[880px]" />
        <p className={prose}>
          The industrial case often involves live data from equipment as well. Our guide on <A href="/blogs/how-to-build-an-iot-app">how to build an IoT app</A>{" "}covers how readings get from a machine to a phone.
        </p>
      </Section>

      <Section id="mistakes">
        <Header toc={TOC} id="mistakes-heading" copy={{ kicker: "Lessons", title: "Common mistakes in immersive mobile projects" }} />
        <List
          ordered
          items={[
            <><strong className={strong}>Starting from the technology.</strong>{" "}“We want AR” is not a requirement. “Customers return sofas that do not fit” is.</>,
            <><strong className={strong}>Assuming every phone behaves alike.</strong>{" "}Features differ by platform, by model and by sensor. Without a fallback, part of your audience gets nothing.</>,
            <><strong className={strong}>Assuming the framework handles it.</strong>{" "}Flutter and React Native do not provide complete AR support. Someone has to own the native side.</>,
            <><strong className={strong}>Assuming the web works the same everywhere.</strong>{" "}WebXR is not available in Safari on iPhone. Test the link on both platforms on day one.</>,
            <><strong className={strong}>Using design files directly.</strong>{" "}A model made for manufacturing or rendering will be too heavy. Budget for preparation.</>,
            <><strong className={strong}>Shipping models inside the app.</strong>{" "}It works for five products and fails for five hundred.</>,
            <><strong className={strong}>Testing only at a desk.</strong>{" "}Clean tables and office light hide most tracking problems.</>,
            <><strong className={strong}>Forgetting upkeep.</strong>{" "}SDKs, engines and libraries change every year. An AR feature left alone for two years can need substantial rework.</>,
            <><strong className={strong}>Picking an engine for a single model.</strong>{" "}Showing one product in a room does not need Unity or Unreal.</>,
          ]}
        />
      </Section>

      <Section id="questions">
        <Header toc={TOC} id="questions-heading" copy={{ kicker: "Quick answers", title: "Common questions about AR and VR in mobile apps" }} />
        <Questions items={QUESTIONS} />
      </Section>

      <Section id="sources">
        <Header toc={TOC} id="sources-heading" copy={{ kicker: "References", title: "Sources", lead: "Official documentation from Apple, Google, the W3C, Khronos, Unity, Epic Games, Meta and the framework teams, read on December 31, 2026. These pages change often." }} />
        <Sources items={SOURCES} />
      </Section>

      <Section id="next">
        <Header toc={TOC} id="next-heading" copy={{ kicker: "Next step", title: "Write down the task, the devices and the models", lead: "Three short lists are enough for a useful first conversation: what the user should be able to do, which devices they hold, and what 3D content you already have." }} />
        <NextStep
          body={
            <>
              Send them to us and we will tell you which route fits, including when a 3D viewer or a photo would do the job. See our <A href={ARVR}>AR and VR development</A>{" "}page for what we offer, and our <A href={MOBILE}>mobile app development company</A>{" "}and <A href={CROSS}>cross-platform development</A>{" "}pages for the app around it. The quote is free and in writing.
            </>
          }
          ctaLabel="Send us your idea"
          related={RELATED}
        />
      </Section>
    </ArticleShell>
  );
}

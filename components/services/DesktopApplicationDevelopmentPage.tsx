// Desktop Application Development service page
// (/software-development/desktop-application-development).
// Supporting page of the Software Development pillar.
//
// Keyword ownership (see docs/SEO-DESKTOP-APPLICATION-DEVELOPMENT-2026-12.md):
// - this page: "desktop application development services" (+ company, custom
//   desktop application development, desktop software development, Windows /
//   macOS / Linux / cross-platform desktop development).
// - web application, custom software, custom application, embedded and IoT
//   pages own their own terms and are linked, not repeated.
//
// Claims policy: company figures from lib/company.ts; NDA, written quote and
// 24-hour reply from the About page commitments; IP ownership from the
// /about/security FAQ. No price (user decision, Dec 2026), timeline, SLA or
// certification claim. Framework descriptions are technical explanations;
// only technologies with a published technology page are linked. Platform
// facts follow vendor documentation cited in the report.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Activity,
  AppWindow,
  ArrowRight,
  Blocks,
  Cable,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  CloudOff,
  Cpu,
  Database,
  FileCheck2,
  Gauge,
  HardDrive,
  KeyRound,
  Layers,
  LifeBuoy,
  Lock,
  MonitorSmartphone,
  PackageCheck,
  Plug,
  RefreshCw,
  ShieldCheck,
  TestTubes,
  Wrench,
} from "lucide-react";
import { canonicalUrl } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { CLIENTS_LABEL, FOUNDED_YEAR, PROJECTS_LABEL, REPLY_TIME_HOURS } from "@/lib/company";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ContactForm } from "@/app/contact/contact-form";
import { OnThisPage, type TocItem } from "./OnThisPage";
import { Header as SectionHeader, Section, Table, h2Class, rowHead, td, th, wrap, SoftwareDevelopmentSiblings } from "./ServicePageParts";
import { A, Bullets, IconCardGrid, LinkList, pillarStyles as s, type IconCard, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const DESKTOP_PATH = "/software-development/desktop-application-development";
const CUSTOM_SOFTWARE_PATH = "/software-development/custom-software-development";
const ENTERPRISE_SOFTWARE_PATH = "/software-development/enterprise-software-development";

const TITLE = "Desktop Application Development Services | ClickMasters";
const DESCRIPTION =
  "Desktop application development services for Windows, macOS and Linux: native or cross-platform apps with offline data, hardware integration and signed updates.";
const H1 = "Desktop Application Development Services for Windows, macOS and Linux";
const LAST_UPDATED = "2026-12-23";
const KEYWORDS = [
  "desktop application development services",
  "desktop application development company",
  "custom desktop application development",
  "desktop software development",
  "Windows desktop application development",
  "cross-platform desktop application development",
];

const TOC: TocItem[] = [
  { id: "what-is", label: "What desktop apps are" },
  { id: "compare", label: "Desktop, web or hybrid" },
  { id: "services", label: "Our desktop services" },
  { id: "platforms", label: "Windows, macOS and Linux" },
  { id: "approach", label: "Native vs cross-platform" },
  { id: "architecture", label: "Architecture" },
  { id: "offline", label: "Offline-first apps" },
  { id: "hardware", label: "Hardware integration" },
  { id: "security", label: "Security and performance" },
  { id: "modernization", label: "Legacy modernization" },
  { id: "testing", label: "QA and testing" },
  { id: "deployment", label: "Deployment and updates" },
  { id: "process", label: "Development process" },
  { id: "cost", label: "Cost and timeline" },
  { id: "patterns", label: "Example patterns" },
  { id: "prepare", label: "Before you hire" },
  { id: "plan", label: "Plan your software" },
  { id: "faq", label: "FAQs" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Software Development", path: "/software-development" },
  { name: "Desktop Application Development", path: DESKTOP_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader {...props} toc={TOC} />;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const DESKTOP_TRAITS: IconCard[] = [
  {
    icon: Cpu,
    title: "Local processing",
    body: "Work runs on the user's machine, using its CPU, memory and GPU. That suits large files, heavy calculations and tasks that cannot wait for a server.",
  },
  {
    icon: HardDrive,
    title: "Local storage and files",
    body: "The app can keep a local database and read and write files on disk or network shares, within the permissions the operating system grants.",
  },
  {
    icon: Cable,
    title: "Hardware and peripherals",
    body: "Printers, scanners, instruments and USB or serial devices can be reached through drivers, operating-system APIs and vendor SDKs.",
  },
  {
    icon: CloudOff,
    title: "Offline operation",
    body: "When it is designed for it, the app keeps working without a connection and syncs later. Offline support is an architecture decision, not a default.",
  },
  {
    icon: AppWindow,
    title: "Operating-system integration",
    body: "File associations, notifications, system tray, background services, keyboard shortcuts and single sign-on with the user's work account.",
  },
  {
    icon: Plug,
    title: "Connected when needed",
    body: "Most business desktop apps are clients of a backend: they authenticate against a central service, call APIs and share data with web and mobile apps.",
  },
];

const COMPARISON: { factor: string; desktop: string; web: string }[] = [
  { factor: "Installation", desktop: "Installed on each machine, or deployed centrally by IT", web: "None; opened in a browser" },
  { factor: "Browser access", desktop: "No; runs as its own application", web: "Yes, from any supported browser" },
  { factor: "Offline use", desktop: "Strong, when designed for it", web: "Limited; possible with service workers and local storage" },
  { factor: "Local processing", desktop: "Full use of the device's CPU, memory and GPU", web: "Limited by the browser; heavy work usually runs on the server" },
  { factor: "Hardware access", desktop: "Broad, through drivers, OS APIs and vendor SDKs", web: "Narrow; some browsers support selected USB, serial and Bluetooth APIs" },
  { factor: "OS integration", desktop: "Deep: files, tray, background services, shortcuts", web: "Basic: notifications, file pickers" },
  { factor: "Deployment", desktop: "Packages per OS, signing, enterprise distribution", web: "One deployment on the server for every user" },
  { factor: "Updates", desktop: "Update mechanism needed; several versions may be in use", web: "Every user gets the new version on next load" },
  { factor: "Multi-device access", desktop: "Needs a build for each supported OS", web: "Any device with a browser" },
  { factor: "Security focus", desktop: "Local data protection, signing, secure updates, device trust", web: "Server hardening, browser security, session handling" },
  { factor: "Maintenance", desktop: "OS version changes, installers and support matrix", web: "Browser compatibility and server operations" },
];

const WHEN_FITS: { title: string; items: string[] }[] = [
  {
    title: "Desktop usually fits when",
    items: [
      "Users work offline or on unreliable networks",
      "The app talks to local hardware or instruments",
      "Large files or heavy processing must run locally",
      "Power users need dense, keyboard-driven interfaces",
    ],
  },
  {
    title: "Web usually fits when",
    items: [
      "Users are outside your organization or on many devices",
      "You want one deployment and instant updates",
      "The work is forms, records and dashboards",
      "There is no special hardware or offline need",
    ],
  },
  {
    title: "Hybrid fits when",
    items: [
      "Most users need a browser, and a few need hardware or offline",
      "A web app needs a desktop companion for local tasks",
      "You want shared business logic behind several front ends",
      "A progressive web app covers basic offline needs",
    ],
  },
];

type ServiceItem = { icon: typeof Layers; title: string; body: ReactNode; href?: string; linkText?: string };

const SERVICES: ServiceItem[] = [
  {
    icon: AppWindow,
    title: "Custom desktop application development",
    body: "New desktop software built around your users, data and equipment: internal tools, operator workstations, engineering utilities and commercial desktop products.",
  },
  {
    icon: MonitorSmartphone,
    title: "Cross-platform desktop development",
    body: "One application for Windows, macOS and Linux where shared code is worth more than full native depth, with platform-specific code where it is needed.",
  },
  {
    icon: CloudOff,
    title: "Offline and sync-enabled applications",
    body: "Local databases, change queues and synchronization with your central systems, with conflict rules agreed before build.",
  },
  {
    icon: Cable,
    title: "Hardware and system integration",
    body: (
      <>
        Connecting desktop software to printers, scanners, instruments and line-of-business systems
        through drivers, SDKs and <A href="/web-development/api-development">APIs</A>.
      </>
    ),
  },
  {
    icon: RefreshCw,
    title: "Legacy desktop modernization",
    body: "Assessment and staged modernization of ageing desktop software, such as .NET Framework, WinForms, WPF or VB6 applications, without stopping the business that depends on them.",
    href: "/services/legacy-software-modernization/",
    linkText: "See legacy software modernization",
  },
  {
    icon: TestTubes,
    title: "Desktop QA and compatibility testing",
    body: "Testing across the operating systems, versions and hardware in your support matrix, including installation and update tests.",
    href: "/services/qa-software-testing/",
    linkText: "See QA and software testing",
  },
  {
    icon: PackageCheck,
    title: "Packaging, signing and deployment",
    body: "Installers, code signing, macOS notarization, enterprise distribution and an update channel with a rollback plan.",
  },
  {
    icon: LifeBuoy,
    title: "Desktop maintenance and support",
    body: "Bug fixes, OS compatibility updates, dependency and security patches, and new features after release.",
    href: "/software-development/software-maintenance-support",
    linkText: "See maintenance and support",
  },
];

const PLATFORMS: { platform: string; stack: ReactNode; distribution: string; notes: string }[] = [
  {
    platform: "Windows",
    stack: (
      <>
        <A href="/technologies/dotnet/">.NET</A> with WPF, WinForms or WinUI 3 (Windows App SDK); C++ and Win32 for low-level work
      </>
    ),
    distribution: "MSI or MSIX installers, winget, the Microsoft Store, or enterprise deployment through Intune or Configuration Manager",
    notes: "Signing identifies the publisher and is required for MSIX. SmartScreen warnings fade as a signed app builds reputation, and Smart App Control can block unsigned code.",
  },
  {
    platform: "macOS",
    stack: (
      <>
        <A href="/technologies/swift/">Swift</A> with SwiftUI or AppKit
      </>
    ),
    distribution: "Mac App Store (App Review and sandbox), or direct download signed with a Developer ID and notarized by Apple",
    notes: "Camera, microphone, file and accessibility access need user permission. Set the minimum macOS version early.",
  },
  {
    platform: "Linux",
    stack: "Qt (C++ or Python) or GTK; cross-platform frameworks below",
    distribution: "deb, rpm, AppImage, Flatpak or Snap, depending on the distributions you support",
    notes: "Agree a support matrix of distributions and versions. The Flatpak and Snap sandboxes limit device access unless permissions are granted; AppImage is not sandboxed.",
  },
];

const APPROACHES: { approach: string; platforms: string; how: string; strengths: string; tradeoffs: string }[] = [
  {
    approach: "Native Windows (.NET: WPF, WinForms, WinUI 3)",
    platforms: "Windows",
    how: "Microsoft's UI frameworks on .NET",
    strengths: "Deep Windows integration and mature tooling for line-of-business software",
    tradeoffs: "Windows only. WPF and WinForms are mature; WinUI 3 is Microsoft's current direction for new apps",
  },
  {
    approach: "Native macOS (Swift: SwiftUI, AppKit)",
    platforms: "macOS",
    how: "Apple's own frameworks",
    strengths: "The best fit with macOS behaviour and system features",
    tradeoffs: "macOS only, so a separate codebase for other platforms",
  },
  {
    approach: "Qt (C++ or Python with PySide6)",
    platforms: "Windows, macOS, Linux",
    how: "One framework, with Qt Widgets or QML interfaces, that renders its own controls on each OS",
    strengths: "Performance, hardware-heavy and Linux applications",
    tradeoffs: "Needs C++ or PySide6 skills; open-source (LGPL/GPL) and commercial licence terms need review",
  },
  {
    approach: "Electron",
    platforms: "Windows, macOS, Linux",
    how: "A web interface with Chromium and Node.js bundled into the app",
    strengths: "Reuses web skills and code; consistent UI on every OS",
    tradeoffs: "Larger installs and memory use; security settings need care",
  },
  {
    approach: "Tauri",
    platforms: "Windows, macOS, Linux",
    how: "A web interface in the operating system's own webview (WebView2 on Windows, WKWebView on macOS, WebKitGTK on Linux), with a Rust core",
    strengths: "Smaller bundles, because no browser engine is shipped",
    tradeoffs: "Rendering can differ between the webviews on each OS; younger ecosystem",
  },
  {
    approach: ".NET MAUI",
    platforms: "Windows, macOS (Mac Catalyst)",
    how: "One C# interface shared across desktop and mobile",
    strengths: "Shares code with .NET mobile apps",
    tradeoffs: "No Linux support; macOS runs through Mac Catalyst",
  },
];

const ARCHITECTURE: { decision: string; options: string; how: string }[] = [
  { decision: "Application structure", options: "Interface, business logic and data access in separate layers", how: "Keeps logic testable and lets the interface change, or move to another framework, without a rewrite" },
  { decision: "Local data", options: "Embedded database such as SQLite, local files, or none", how: "Offline needs, data volume and how sensitive the data is" },
  { decision: "Remote data and APIs", options: "Desktop app as a client of a backend API, or direct database access on a closed network", how: "An API is usually safer and easier to evolve; direct access suits small, closed environments" },
  { decision: "Background processing", options: "Worker threads, background services, scheduled tasks", how: "Long tasks never block the interface; always-on work runs as a service" },
  { decision: "Authentication", options: "Work-account sign-in through OpenID Connect, local accounts, or device-bound sign-in", how: "Your identity provider and whether users share machines; tokens kept in the OS credential store" },
  { decision: "Authorization and roles", options: "Roles enforced on the server, with local checks for the interface only", how: "Anything a local user could tamper with is never the only control" },
  { decision: "Logging and errors", options: "Structured logs, crash reports collected with consent", how: "What support needs to diagnose problems on machines you cannot see" },
  { decision: "Updates", options: "Built-in updater, MSIX or App Store updates, or IT-managed deployment", how: "Who controls installs, and the oldest version you will support" },
  { decision: "Data integrity", options: "Transactions, versioned local schema migrations, checksums for files", how: "Upgrades must never corrupt data already on users' machines" },
  { decision: "Scalability", options: "Server scales for many users; the client pages and virtualizes large datasets", how: "Data volumes per user and in total" },
];

const OFFLINE: IconCard[] = [
  {
    icon: Database,
    title: "Local data store",
    body: "An embedded database holds what users need to work offline, with the schema versioned so updates migrate it safely.",
  },
  {
    icon: ClipboardList,
    title: "A queue of changes",
    body: "Edits made offline are recorded as operations and sent in order when the connection returns, so nothing is silently lost.",
  },
  {
    icon: RefreshCw,
    title: "Safe retries",
    body: "Sync requests are idempotent and retried with back-off, so a dropped connection mid-sync cannot create duplicates.",
  },
  {
    icon: Lock,
    title: "Local security",
    body: "Sensitive local data is encrypted, keys are kept in the operating system's credential store, and lost devices can be revoked.",
  },
  {
    icon: Activity,
    title: "Clear offline states",
    body: "Users can see what is offline, what is waiting to sync and what failed, and can act on it.",
  },
];

const CONFLICTS: { strategy: string; how: string; fits: string }[] = [
  { strategy: "Last write wins", how: "The most recent change replaces the earlier one. It relies on reliable timestamps and silently discards the other edit", fits: "Personal settings and data only one person edits" },
  { strategy: "Field-level merge", how: "Changes to different fields of the same record are combined", fits: "Shared records where people usually edit different parts" },
  { strategy: "Server is authoritative", how: "The central system's version wins; local changes are rejected with a reason", fits: "Stock, prices and other data the business must control" },
  { strategy: "Manual review", how: "Both versions are kept and a person decides", fits: "High-value records where a wrong merge is costly" },
];

const HARDWARE: { device: string; interfaces: string; depends: string }[] = [
  { device: "Receipt and label printers", interfaces: "OS print drivers, vendor SDKs or printer command languages such as ESC/POS or ZPL", depends: "Driver and SDK support on each OS" },
  { device: "Document scanners", interfaces: "TWAIN or WIA on Windows, Image Capture on macOS, SANE on Linux", depends: "The scanner's driver support per OS" },
  { device: "Barcode readers", interfaces: "Keyboard emulation, serial port or vendor SDK", depends: "Reader configuration and the data format required" },
  { device: "POS devices", interfaces: "OPOS or JavaPOS for cash drawers and displays; the payment provider's SDK for card terminals", depends: "Payment provider rules and certified terminal models" },
  { device: "Industrial equipment", interfaces: "Serial (RS-232/485), Modbus, OPC UA or Ethernet protocols", depends: "Protocol documentation and network access on site" },
  { device: "Measurement instruments", interfaces: "USB, serial or instrument libraries such as VISA", depends: "Vendor libraries and their OS support" },
  { device: "USB and serial devices", interfaces: "USB HID, virtual COM ports or direct USB access", depends: "Drivers, user permissions and any app sandbox" },
  { device: "Cameras and other peripherals", interfaces: "OS camera APIs or vendor SDKs for industrial cameras", depends: "Permission prompts and SDK support per OS" },
];

const SECURITY: IconCard[] = [
  { icon: KeyRound, title: "Authentication and authorization", body: "Sign-in with your identity provider, roles enforced on the server, and session tokens kept in the OS credential store rather than plain files." },
  { icon: Lock, title: "Secure local storage", body: "Encryption for sensitive local data and files, with keys protected by the operating system." },
  { icon: Plug, title: "API security", body: "Encrypted connections, short-lived tokens and server-side validation of everything the client sends." },
  { icon: ShieldCheck, title: "Input validation and dependencies", body: "Validation of files and user input, plus dependency scanning and updates, including the embedded browser engine in web-based frameworks." },
  { icon: FileCheck2, title: "Signing and secure updates", body: "Signed binaries and installers, with signing keys held on a hardware token, HSM or cloud signing service, and updates downloaded over secure connections and checked for a valid signature before they run." },
  { icon: Activity, title: "Logging and permissions", body: "Audit logs for sensitive actions, and only the OS permissions the app needs." },
];

const PERFORMANCE: IconCard[] = [
  { icon: Gauge, title: "Startup and responsiveness", body: "Fast startup and an interface that stays responsive, with long work moved off the UI thread." },
  { icon: Cpu, title: "CPU and memory", body: "Profiling against realistic data to find the code paths and memory use that slow machines down." },
  { icon: Database, title: "Large datasets and local files", body: "Paging, virtualized lists, indexed local queries and streamed file reads instead of loading everything at once." },
  { icon: Cable, title: "Hardware communication", body: "Device I/O on background threads with timeouts, so a slow or disconnected device never freezes the app." },
];

const MODERNIZATION: { option: string; when: string; risk: string }[] = [
  { option: "Maintain", when: "The app works, the platform is still supported and changes are rare", risk: "Lowest cost now; problems build up if the platform ages out" },
  { option: "Refactor", when: "The code is hard to change but the technology is still sound", risk: "Low; done in small steps behind tests" },
  { option: "Migrate", when: "The framework is ageing, for example .NET Framework to modern .NET", risk: "Medium; some APIs need replacing" },
  { option: "Re-platform or rewrite", when: "The technology has no path forward, such as VB6, or the app must run on new platforms", risk: "Highest; best done module by module" },
  { option: "Replace", when: "An off-the-shelf product or a web app now does the job", risk: "Data migration and process change rather than code" },
];

const TESTING: IconCard[] = [
  { icon: TestTubes, title: "Functional and regression testing", body: "Automated tests for business logic and key workflows, run on every change, plus manual testing for what automation misses." },
  { icon: MonitorSmartphone, title: "Compatibility and OS testing", body: "Every OS version, distribution, screen scaling and locale in your support matrix." },
  { icon: PackageCheck, title: "Installation and update testing", body: "Clean installs, upgrades from older versions, uninstalls, and installs without administrator rights where required." },
  { icon: Cable, title: "Integration and hardware testing", body: "Tests against real devices and connected systems, including disconnects and unexpected device responses." },
  { icon: Gauge, title: "Performance and security testing", body: "Startup, memory and large-data tests on representative hardware, and a security review of local storage, updates and APIs." },
  { icon: CheckCircle2, title: "User acceptance testing", body: "Your users test real workflows on their own machines before release." },
];

const DEPLOYMENT: { os: string; packaging: string; signing: string; enterprise: string; updates: string }[] = [
  { os: "Windows", packaging: "MSI, MSIX or an installer executable; winget listing", signing: "Code-signing certificate; MSIX requires a signature", enterprise: "Intune, Configuration Manager or group policy", updates: "Built-in updater, MSIX App Installer, winget or the Microsoft Store" },
  { os: "macOS", packaging: "Signed app in a DMG or PKG, or the Mac App Store", signing: "Developer ID signing with the Hardened Runtime, then Apple notarization, for direct downloads", enterprise: "Mobile device management tools", updates: "A built-in updater such as Sparkle for direct downloads, or the Mac App Store" },
  { os: "Linux", packaging: "deb, rpm, AppImage, Flatpak or Snap", signing: "Signed package repositories", enterprise: "Configuration management or internal repositories", updates: "Package manager, Flatpak or Snap, or a built-in updater" },
];

const MAINTENANCE = [
  "Bug fixes and support for your team",
  "Compatibility updates for new OS versions",
  "Dependency, framework and security updates",
  "Performance improvements from real usage",
  "Feature enhancements",
  "Integration updates when connected systems change",
  "Technical documentation kept current",
];

type Stage = { title: string; what: string; decisions: string; receive: string[]; why: string };

const PROCESS: Stage[] = [
  {
    title: "Discovery and requirements",
    what: "We learn your users, workflows, data, devices and existing systems.",
    decisions: "What the app must do, for whom, and what is out of scope.",
    receive: ["Requirements and user roles", "List of systems and devices"],
    why: "Desktop scope depends on the environment as much as on features.",
  },
  {
    title: "Platform and technology assessment",
    what: "We compare desktop, web and hybrid options, then native and cross-platform frameworks.",
    decisions: "Supported OS versions and distributions, and the framework.",
    receive: ["Support matrix", "Technology recommendation with reasons"],
    why: "The framework is the hardest decision to reverse later.",
  },
  {
    title: "Architecture planning",
    what: "Data storage, sync, APIs, authentication, updates and deployment are designed together.",
    decisions: "Local vs remote data, sync and conflict rules, update channel.",
    receive: ["Architecture outline", "Decision records", "Written quote with milestones and expected timeline"],
    why: "Offline, hardware and update needs shape the whole application.",
  },
  {
    title: "UI and UX design",
    what: "Workflows, wireframes and prototypes for the screens users spend most time on.",
    decisions: "Layout density, keyboard use and how each OS's conventions apply.",
    receive: ["User flows", "Prototype", "Screen designs"],
    why: "Desktop users are often heavy daily users; small friction adds up.",
  },
  {
    title: "Development",
    what: "Iterations with working builds you can install and test.",
    decisions: "Priorities for each iteration, based on what you see.",
    receive: ["Installable test builds", "Source code in your repository", "Progress against milestones"],
    why: "You test the real app on your machines throughout, not only at the end.",
  },
  {
    title: "Integrations",
    what: "Connections to devices, APIs, databases and business systems, built and tested with real equipment where possible.",
    decisions: "Integration methods, error handling and fallbacks.",
    receive: ["Working integrations", "Integration test results"],
    why: "Device and system behaviour is where desktop projects most often surprise.",
  },
  {
    title: "QA and compatibility testing",
    what: "Functional, regression, installation, update and hardware tests across the support matrix.",
    decisions: "Release readiness against agreed criteria.",
    receive: ["Test results", "Known issues list", "Release checklist"],
    why: "A desktop bug ships to every machine and is slower to fix than a web bug.",
  },
  {
    title: "Deployment",
    what: "Signed installers or packages, distribution through your chosen channels and a staged rollout.",
    decisions: "Rollout groups, timing and the rollback plan.",
    receive: ["Signed release packages", "Deployment guide", "Rollback plan"],
    why: "A controlled rollout limits the effect of any problem.",
  },
  {
    title: "Documentation and handover",
    what: "Setup, build, release and architecture documentation, plus walkthroughs for your team.",
    decisions: "Who owns builds, signing certificates and releases from now on.",
    receive: ["Technical documentation", "Build and release instructions", "Handover of accounts and signing setup"],
    why: "Desktop releases depend on certificates and build setups that must not live in one person's head.",
  },
  {
    title: "Maintenance and improvements",
    what: "Fixes, OS compatibility updates and new features after release, or support for your own team.",
    decisions: "Release cadence and the oldest version you will support.",
    receive: ["Maintenance releases", "Updated roadmap"],
    why: "Operating systems change every year; desktop software needs to keep up.",
  },
];

const COST_DRIVERS: { factor: string; effect: string }[] = [
  { factor: "Application complexity", effect: "The number of workflows, screens and business rules is the largest driver." },
  { factor: "Operating systems supported", effect: "Each OS and version adds builds, packaging and testing." },
  { factor: "Native or cross-platform", effect: "Several native apps cost more to build and maintain; cross-platform shares code but may need native modules." },
  { factor: "UI and UX requirements", effect: "Dense professional interfaces, custom controls and accessibility work add design and build time." },
  { factor: "Hardware integrations", effect: "Each device type needs integration, testing with real equipment and error handling." },
  { factor: "Offline functionality", effect: "Local storage, sync and conflict handling are significant engineering work." },
  { factor: "Database and API requirements", effect: "A new backend costs more than connecting to existing APIs." },
  { factor: "Security requirements", effect: "Encryption, audit logs and security reviews scale with how sensitive the data is." },
  { factor: "Testing", effect: "A wider support matrix and more hardware mean more test effort." },
  { factor: "Deployment", effect: "Signing, notarization, store submissions and enterprise packaging each add setup." },
  { factor: "Legacy modernization", effect: "The condition of existing code and data decides how much can be kept." },
  { factor: "Maintenance", effect: "Ongoing OS updates and support are a separate, recurring cost." },
];

const PATTERNS: { title: string; need: string; approach: string; points: string[] }[] = [
  {
    title: "Offline field inspection tool",
    need: "Inspectors work on laptops at sites with poor connectivity.",
    approach: "Cross-platform app with a local database, photo capture and a change queue that syncs to the central system.",
    points: ["Field-level merge for shared records", "Encrypted local data", "Clear sync status"],
  },
  {
    title: "Instrument-connected workstation",
    need: "Lab or production staff capture readings from measurement equipment.",
    approach: "Windows app talking to instruments over USB or serial, processing results locally and posting them to a central database.",
    points: ["Device I/O off the UI thread", "Tests with real instruments", "Audit log of readings"],
  },
  {
    title: "Counter and point-of-sale application",
    need: "Staff serve customers with printers, scanners and a cash drawer, even when the network drops.",
    approach: "Windows app with POS device integration, an offline sales queue and central reporting.",
    points: ["Server-authoritative stock and prices", "Receipt printing via device SDKs", "IT-managed deployment"],
  },
  {
    title: "Staged modernization of a WinForms application",
    need: "A business-critical .NET Framework app is hard to change and runs on an unsupported stack.",
    approach: "Port to modern .NET in stages, replace unsupported APIs, add tests and move shared data behind an API.",
    points: ["Business keeps running throughout", "New screens added incrementally", "Old and new run side by side during transition"],
  },
];

const PREPARE = [
  "Who will use the app, and on which operating systems and versions",
  "Whether users work offline, and for how long",
  "Devices and equipment the app must talk to, with models and SDKs",
  "Systems it must connect to, such as ERP, CRM or databases",
  "How the app will be distributed: download, store or IT-managed",
  "Existing software being replaced, and its data",
  "Security, compliance and any deadline or budget range",
];

const VENDOR_QUESTIONS: { q: string; ours: ReactNode }[] = [
  { q: "Which operating systems and versions will you support, and how will you test them?", ours: "We agree a written support matrix during the technology assessment and test against it." },
  { q: "Why this framework for our app?", ours: "You receive a written recommendation that compares the options against your requirements." },
  { q: "How will you test with our hardware?", ours: "With the real devices, or remote access to them, before scope is committed." },
  { q: "Who owns the code and the signing certificates?", ours: (
    <>
      You do. Code and IP are assigned to you on payment, and signing certificates are registered to your
      organization, with keys in a hardware token or cloud signing service in your own account. See <A href="/resources/hiring-developers/ip-protection-outsourced-teams/">IP protection with outsourced teams</A>.
    </>
  ) },
  { q: "Can you work with our existing application or team?", ours: (
    <>
      Yes. We start with a code and dependency review, and can work alongside your developers or as a{" "}
      <A href="/services/dedicated-development-teams/">dedicated team</A>.
    </>
  ) },
];

const FAQS = [
  {
    question: "What is the difference between a desktop application and a web application?",
    answer:
      "A desktop application is installed on a computer and runs as its own program, so it can use local processing, files, hardware and offline storage. A web application runs in a browser, so it needs no installation and is updated for everyone at once. Neither is better in general. Desktop suits offline, hardware and heavy local work; web suits broad access and central deployment. See [web application development](/web-development/web-application-development) if browser access matters most.",
  },
  {
    question: "Should we build a native or a cross-platform desktop application?",
    answer:
      "Choose native when deep integration with one operating system, top performance or platform-specific features matter most, for example a Windows-only line-of-business app. Choose cross-platform when you need Windows, macOS and Linux and shared code saves more than it costs. We compare the options against your requirements in a written recommendation.",
  },
  {
    question: "Can you build one application for Windows, macOS and Linux?",
    answer:
      "Yes, with a cross-platform framework such as Qt, Electron or Tauri. Each has different trade-offs in install size, performance and native feel. .NET MAUI covers Windows and macOS but not Linux. We agree a support matrix of the exact versions and distributions before development.",
  },
  {
    question: "Can a desktop application work offline?",
    answer:
      "It can, but only if it is designed to. Offline use needs a local data store, a queue of changes, safe retries and rules for resolving conflicts when two people edit the same data. We agree those rules during architecture planning.",
  },
  {
    question: "Can desktop software integrate with our hardware?",
    answer:
      "Usually, if the device has a usable interface: an OS driver, a vendor SDK, a documented protocol or a standard such as serial, USB HID or OPOS. Compatibility depends on drivers and SDK support for each operating system, so we confirm it with the real device before scope is committed.",
  },
  {
    question: "Can you modernize our WinForms, WPF or VB6 application?",
    answer:
      "Yes. WinForms and WPF apps can usually move from .NET Framework to modern .NET in stages, staying on Windows, although a few older APIs have no direct equivalent and must be replaced. VB6 applications have no direct upgrade path and are rebuilt module by module. We start with an assessment of the code, dependencies and data. See [legacy software modernization](/services/legacy-software-modernization/).",
  },
  {
    question: "Do desktop applications need code signing?",
    answer:
      "In practice, yes. On Windows, signing identifies the publisher, is required for MSIX packages and helps the app build SmartScreen reputation; Smart App Control can block unsigned code. macOS expects apps downloaded outside the Mac App Store to be signed with a Developer ID and notarized by Apple. Signing also protects the update process. Certificates should be registered to your organization, with the keys kept on a hardware token or in a cloud signing service.",
  },
  {
    question: "How much does desktop application development cost, and how long does it take?",
    answer:
      "Both depend on scope: features, supported operating systems, hardware, offline needs, integrations and testing. [Contact us](/contact) and you receive a free written quote that sets out what is included, the milestones and the expected timeline.",
  },
  {
    question: "Will you sign an NDA, and who owns the code?",
    answer:
      "Yes. We are happy to sign a non-disclosure agreement before you share detailed requirements. Code and intellectual property are assigned to you on payment under the contract.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Custom software development", href: CUSTOM_SOFTWARE_PATH },
  { label: "Custom application development", href: "/services/custom-application-development/" },
  { label: "Web application development", href: "/web-development/web-application-development" },
  { label: "Mobile app development", href: "/mobile-app-development/mobile-development" },
  { label: "Embedded software development", href: "/mobile-app-development/embedded-software-development" },
  { label: "IoT development", href: "/mobile-app-development/iot-development" },
  { label: "Enterprise software development", href: ENTERPRISE_SOFTWARE_PATH },
  { label: "IT staff augmentation", href: "/services/it-staff-augmentation/" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Legacy system assessment", href: "/resources/digital-transformation/legacy-system-assessment/" },
  { label: "Strangler fig pattern for legacy replacement", href: "/resources/architecture/strangler-fig-legacy-replacement/" },
  { label: "Redesigning legacy software", href: "/resources/ui-ux-design/redesigning-legacy-software/" },
  { label: "UX for enterprise power users", href: "/resources/ui-ux-design/enterprise-ux-power-users/" },
  { label: "Test automation strategy", href: "/resources/qa-testing/test-automation-strategy-testing-pyramid/" },
  { label: "Build vs buy framework", href: "/frameworks/build-vs-buy/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const desktopApplicationDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: KEYWORDS,
  alternates: { canonical: canonicalUrl(DESKTOP_PATH) },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: canonicalUrl(DESKTOP_PATH),
    siteName: "ClickMasters",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(DESKTOP_PATH);
  const offers = SERVICES.map((x) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: x.title },
  }));
  // No FAQPage (FAQ rich results are limited to government and health sites),
  // no price (none is published) and no rating markup.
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
        inLanguage: "en-US",
        dateModified: LAST_UPDATED,
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORGANIZATION_ID },
        about: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "Desktop Application Development",
        alternateName: ["Desktop software development", "Custom desktop application development"],
        serviceType: "Desktop application development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "Software Development Services", url: canonicalUrl("/software-development") },
          { "@type": "Service", name: "Web Application Development", url: canonicalUrl("/web-development/web-application-development") },
        ],
        hasOfferCatalog: { "@type": "OfferCatalog", name: "Desktop application development services", itemListElement: offers },
      },
      { ...breadcrumbJsonLd(CRUMBS), "@id": `${url}#breadcrumb` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2 text-sm text-white/65">
      {items.map((o) => (
        <li key={o} className="flex gap-2.5">
          <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300/80" />
          {o}
        </li>
      ))}
    </ul>
  );
}

export function DesktopApplicationDevelopmentPage() {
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
                    <span aria-current="page" className="text-white/75">
                      {crumb.name}
                    </span>
                  ) : (
                    <>
                      <HoverPrefetchLink href={crumb.path} className="transition-colors hover:text-white">
                        {crumb.name}
                      </HoverPrefetchLink>
                      <ChevronRight aria-hidden="true" className="h-3 w-3 text-white/25" />
                    </>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className={s.eyebrow}>Desktop software development</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">
                {H1}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/65">
                ClickMasters provides desktop application development services for US businesses that
                need installed software: apps that work offline, process data locally, talk to printers,
                scanners and instruments, or modernize an ageing Windows tool. We help you choose
                between desktop, web and hybrid, and between native and cross-platform, then design,
                build, sign, deploy and maintain the application.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#plan" className={s.ctaPrimary}>
                  Plan Your Desktop Software
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#approach" className={s.ctaSecondary}>
                  Native or Cross-Platform?
                </a>
              </div>
              <dl className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
                <div className="px-3 py-4 sm:px-5">
                  <dt className="text-xs text-white/60">Building software since</dt>
                  <dd className="mt-1 text-2xl font-medium">{FOUNDED_YEAR}</dd>
                </div>
                <div className="px-3 py-4 sm:px-5">
                  <dt className="text-xs text-white/60">Projects delivered</dt>
                  <dd className="mt-1 text-2xl font-medium">{PROJECTS_LABEL}</dd>
                </div>
                <div className="px-3 py-4 sm:px-5">
                  <dt className="text-xs text-white/60">Clients served</dt>
                  <dd className="mt-1 text-2xl font-medium">{CLIENTS_LABEL}</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs text-white/55">
                Last updated <time dateTime={LAST_UPDATED}>December 23, 2026</time>
              </p>
            </div>

            <HeroFormCard formId="desktop_application_hero" title="Tell us about your desktop application" />
          </div>

          <aside aria-labelledby="next-steps-heading" className={`${s.cardBase} mt-12 p-7 md:p-8`}>
            <h2 id="next-steps-heading" className="text-lg font-medium tracking-tight">
              What happens when you get in touch
            </h2>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                ["A reply from our team", `We aim to reply within ${REPLY_TIME_HOURS} hours, with questions about your users, platforms and devices.`],
                ["A conversation about the environment", "Which operating systems, which hardware, offline needs and the systems the app must connect to."],
                ["A written quote", "Once the scope is clear: what is included, the milestones and the expected timeline."],
              ].map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-xs text-cyan-200">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-medium text-white/90">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/55">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/10 pt-6 text-sm text-white/70">
              {["NDA before detailed requirements", "Free written quote with milestones", "Code and IP assigned to you on payment"].map((p) => (
                <li key={p} className="flex items-center gap-2.5">
                  <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-300" />
                  {p}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Body */}
      <div className={`${wrap} xl:grid xl:grid-cols-[minmax(0,1fr)_15rem] xl:gap-12`}>
        <aside className="hidden pt-20 xl:order-2 xl:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 [scrollbar-width:thin]">
            <OnThisPage items={TOC} cta={{ label: "Plan your software", href: "#plan" }} />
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
                  <a href={`#${item.id}`} className="block py-1.5 text-white/65 transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </details>

          {/* What it is */}
          <Section id="what-is">
            <Header
              id="what-is-heading"
              copy={{
                kicker: "Definition",
                title: "What desktop application development is",
                lead: (
                  <>
                    Desktop application development, also called desktop app development or desktop software development, is building software
                    that is installed on Windows, macOS or Linux computers and runs as its own program
                    rather than in a browser. Custom desktop application development shapes that software
                    around one organization&rsquo;s users, data and equipment. It is one part of our{" "}
                    <A href="/software-development">software development services</A>.
                  </>
                ),
              }}
            />
            <IconCardGrid items={DESKTOP_TRAITS} />
            <div className={`${s.cardBase} mt-10 p-7`}>
              <h3 className="text-lg font-medium tracking-tight">The trade-offs</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                Desktop software has to be installed, signed and updated on every machine, and you build
                and test for each operating system you support. Several versions may be in use at once.
                Those costs are worth paying when offline work, hardware, local processing or deep OS
                integration matter; otherwise a web application is often simpler.
              </p>
            </div>
          </Section>

          {/* Compare */}
          <Section id="compare">
            <Header
              id="compare-heading"
              copy={{
                kicker: "Decision",
                title: "Desktop vs web application: which fits",
                lead: (
                  <>
                    Desktop is not automatically better than web. The right choice depends on where users
                    work, what the software must touch and how you want to deploy it. When browser access
                    and central deployment matter most, see{" "}
                    <A href="/web-development/web-application-development">web application development</A>.
                  </>
                ),
              }}
            />
            <Table caption="Desktop applications compared with web applications" minWidth="min-w-[680px]" head={["Factor", "Desktop application", "Web application"]}>
              {COMPARISON.map((r) => (
                <tr key={r.factor}>
                  <th scope="row" className={rowHead}>{r.factor}</th>
                  <td className={td}>{r.desktop}</td>
                  <td className={td}>{r.web}</td>
                </tr>
              ))}
            </Table>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {WHEN_FITS.map((g) => (
                <div key={g.title} className={`${s.cardBase} p-7`}>
                  <h3 className="text-lg font-medium tracking-tight">{g.title}</h3>
                  <Bullets items={g.items} className="mt-4 text-sm text-white/60" />
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              A <A href="/services/progressive-web-app-development/">progressive web app</A> is a middle
              ground: installable and partly offline, but with the browser&rsquo;s limits on hardware and
              local processing.
            </p>
          </Section>

          {/* Services */}
          <Section id="services">
            <Header
              id="services-heading"
              copy={{
                kicker: "What we deliver",
                title: "Our desktop application development services",
                lead: "From new desktop software to modernizing the application your business already depends on.",
              }}
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {SERVICES.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className={`${s.cardBase} group flex flex-col p-7`}>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-sky-500/20 to-cyan-400/5 text-cyan-300">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-xl font-medium tracking-tight">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/60">{item.body}</p>
                    {item.href && item.linkText && (
                      <div className="mt-auto pt-6">
                        <Link href={item.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-100">
                          {item.linkText}
                          <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </Section>

          {/* Platforms */}
          <Section id="platforms">
            <Header
              id="platforms-heading"
              copy={{
                kicker: "Platforms",
                title: "Windows, macOS and Linux desktop application development",
                lead: "Each operating system has its own frameworks, distribution rules and constraints. We agree which versions and distributions you support before development starts.",
              }}
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Windows desktop application development</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Most business desktop software runs on Windows. New apps can use .NET with WPF or
                  WinUI 3, which Microsoft recommends for new Windows apps through the Windows App SDK.
                  Existing WinForms and WPF apps keep working on modern .NET. Maintaining a legacy app and
                  starting a new one are different decisions, covered under modernization below.
                </p>
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">macOS (Mac) application development</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Native Mac apps use Swift with SwiftUI or AppKit. Apps distributed outside the Mac App
                  Store are signed with a Developer ID and notarized by Apple; store apps go through App
                  Review. The approach depends on the native features you need and the oldest macOS
                  version you must support.
                </p>
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Linux desktop application development</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Linux apps commonly use Qt or GTK, or a cross-platform framework. Distributions, desktop
                  environments and packaging formats vary, so we support a defined list of distributions and
                  versions rather than promising every one, and check dependencies, updates and device
                  permissions for each.
                </p>
              </div>
            </div>
            <Table caption="Desktop platforms: common native stack, distribution and constraints" minWidth="min-w-[820px]" head={["Platform", "Common native stack", "Distribution", "Notes"]}>
              {PLATFORMS.map((r) => (
                <tr key={r.platform}>
                  <th scope="row" className={rowHead}>{r.platform}</th>
                  <td className={td}>{r.stack}</td>
                  <td className={td}>{r.distribution}</td>
                  <td className={td}>{r.notes}</td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Approach */}
          <Section id="approach">
            <Header
              id="approach-heading"
              copy={{
                kicker: "Technology",
                title: "Native vs cross-platform desktop application development",
                lead: "Frameworks differ in what they can do, not only in how they are written. This is how the common options compare.",
              }}
            />
            <Table caption="Native and cross-platform desktop frameworks compared" minWidth="min-w-[880px]" head={["Approach", "Platforms", "How it works", "Strengths", "Trade-offs"]}>
              {APPROACHES.map((r) => (
                <tr key={r.approach}>
                  <th scope="row" className={rowHead}>{r.approach}</th>
                  <td className={td}>{r.platforms}</td>
                  <td className={td}>{r.how}</td>
                  <td className={td}>{r.strengths}</td>
                  <td className={td}>{r.tradeoffs}</td>
                </tr>
              ))}
            </Table>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Choose native when</h3>
                <Bullets
                  items={[
                    "Users are on one operating system, as with many Windows line-of-business apps",
                    "You need deep OS features or the best possible performance",
                    "The app must feel exactly like other software on that platform",
                  ]}
                  className="mt-4 text-sm text-white/60"
                />
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Choose cross-platform when</h3>
                <Bullets
                  items={[
                    "Users are split across Windows, macOS and Linux",
                    "Shared code saves more than the platform-specific work it needs",
                    "Your team or a web product already uses the same technology",
                  ]}
                  className="mt-4 text-sm text-white/60"
                />
              </div>
            </div>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              We publish technology pages for <A href="/technologies/dotnet/">.NET</A>,{" "}
              <A href="/technologies/electron/">Electron</A>, <A href="/technologies/swift/">Swift</A>,{" "}
              <A href="/technologies/java/">Java</A> and <A href="/technologies/python/">Python</A>. For other
              frameworks, we confirm the fit and the team&rsquo;s experience with it during the technology assessment.
              Other options include Avalonia or Uno Platform for .NET apps that must also run on Linux, JavaFX,
              and Flutter or Compose Multiplatform for desktop.
            </p>
          </Section>

          {/* Architecture */}
          <Section id="architecture">
            <Header
              id="architecture-heading"
              copy={{
                kicker: "Engineering",
                title: "Desktop application architecture",
                lead: "Architecture follows the requirements. A single-user utility and a networked app used across a company need very different designs.",
              }}
            />
            <Table caption="Desktop application architecture decisions and how they are made" minWidth="min-w-[760px]" head={["Decision", "Common options", "What decides it"]}>
              {ARCHITECTURE.map((r) => (
                <tr key={r.decision}>
                  <th scope="row" className={rowHead}>{r.decision}</th>
                  <td className={td}>{r.options}</td>
                  <td className={td}>{r.how}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              Where the app needs a new backend or database, we build it through our{" "}
              <A href="/web-development/api-development">API development</A> and{" "}
              <A href="/services/database-development/">database development</A> services. For a desktop
              app that is one part of a wider system, our{" "}
              <A href="/software-development/software-architecture-consulting">software architecture consulting</A>{" "}
              reviews how it fits with the services and data around it.
            </p>
          </Section>

          {/* Offline */}
          <Section id="offline">
            <Header
              id="offline-heading"
              copy={{
                kicker: "Offline",
                title: "Offline-first desktop applications",
                lead: "A desktop app does not work offline automatically. Offline-first design keeps work going without a connection and brings data back together safely afterwards.",
              }}
            />
            <IconCardGrid items={OFFLINE} />
            <h3 className="mt-14 text-lg font-medium tracking-tight">Resolving sync conflicts</h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60">
              When two people change the same data while offline, the app needs a rule. Different data in the
              same app often needs different rules.
            </p>
            <Table caption="Offline sync conflict strategies and when each fits" minWidth="min-w-[640px]" head={["Strategy", "How it works", "Fits"]}>
              {CONFLICTS.map((r) => (
                <tr key={r.strategy}>
                  <th scope="row" className={rowHead}>{r.strategy}</th>
                  <td className={td}>{r.how}</td>
                  <td className={td}>{r.fits}</td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Hardware */}
          <Section id="hardware">
            <Header
              id="hardware-heading"
              copy={{
                kicker: "Devices",
                title: "Hardware and device integration",
                lead: (
                  <>
                    Compatibility depends on the device&rsquo;s interface, its drivers, operating-system support
                    and the vendor&rsquo;s SDK, so we confirm it with the real device before committing scope.
                    For firmware or connected-device work, see{" "}
                    <A href="/mobile-app-development/embedded-software-development">embedded software development</A> and{" "}
                    <A href="/mobile-app-development/iot-development">IoT development</A>.
                  </>
                ),
              }}
            />
            <Table caption="Desktop hardware integrations: devices, typical interfaces and what compatibility depends on" minWidth="min-w-[760px]" head={["Device", "Typical interfaces", "Compatibility depends on"]}>
              {HARDWARE.map((r) => (
                <tr key={r.device}>
                  <th scope="row" className={rowHead}>{r.device}</th>
                  <td className={td}>{r.interfaces}</td>
                  <td className={td}>{r.depends}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/55">
              Building a counter or retail system? See <A href="/solutions/pos-system/">POS system development</A>.
            </p>
          </Section>

          {/* Security and performance */}
          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Quality",
                title: "Desktop application security and performance",
                lead: "Security is scoped to the app's real risk: the data it holds, the users and the environment it runs in. No checklist makes software risk-free.",
              }}
            />
            <h3 className="mt-12 text-lg font-medium tracking-tight">Security</h3>
            <IconCardGrid items={SECURITY} />
            <h3 className="mt-14 text-lg font-medium tracking-tight">Performance engineering</h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60">
              Performance targets are agreed early so they shape the architecture, then checked by profiling
              on hardware like your users&rsquo;.
            </p>
            <IconCardGrid items={PERFORMANCE} />
          </Section>

          {/* Modernization */}
          <Section id="modernization">
            <Header
              id="modernization-heading"
              copy={{
                kicker: "Modernization",
                title: "Legacy desktop application modernization",
                lead: (
                  <>
                    Modernization starts with an assessment of the code, dependencies, data and how the
                    business uses the app. Then you can choose the option that fits. Our{" "}
                    <A href="/services/legacy-software-modernization/">legacy software modernization</A> service
                    covers wider systems.
                  </>
                ),
              }}
            />
            <Table caption="Options for a legacy desktop application: when each fits and its risk" minWidth="min-w-[680px]" head={["Option", "When it fits", "Risk"]}>
              {MODERNIZATION.map((r) => (
                <tr key={r.option}>
                  <th scope="row" className={rowHead}>{r.option}</th>
                  <td className={td}>{r.when}</td>
                  <td className={td}>{r.risk}</td>
                </tr>
              ))}
            </Table>
            <div className={`${s.cardBase} mt-10 p-7`}>
              <h3 className="text-lg font-medium tracking-tight">WinForms and WPF on modern .NET</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                WinForms and WPF apps can move from .NET Framework to modern .NET and remain Windows
                applications. .NET Framework still receives security fixes but no new features. Some older
                technologies, such as AppDomains, .NET Remoting and Code Access Security, have no direct
                equivalent and need replacing. The old WebBrowser control is usually replaced with WebView2,
                and new WinUI controls can be added step by step. Interfaces, databases and integrations can
                be modernized in the same staged plan, using patterns such as the{" "}
                <A href="/resources/architecture/strangler-fig-legacy-replacement/">strangler fig</A>.
              </p>
            </div>
          </Section>

          {/* Testing */}
          <Section id="testing">
            <Header
              id="testing-heading"
              copy={{
                kicker: "Testing",
                title: "Desktop QA and compatibility testing",
                lead: (
                  <>
                    A desktop app runs on machines you do not control, so testing covers each OS version and
                    hardware configuration in the support matrix. Repeated checks are automated through our{" "}
                    <A href="/services/automation-testing/">automation testing</A> service.
                  </>
                ),
              }}
            />
            <IconCardGrid items={TESTING} />
          </Section>

          {/* Deployment */}
          <Section id="deployment">
            <Header
              id="deployment-heading"
              copy={{
                kicker: "Release",
                title: "Desktop application deployment, updates and maintenance",
                lead: "Getting software onto machines, and keeping it up to date, is part of the build. We plan signing, distribution, versioning and rollback before the first release.",
              }}
            />
            <Table caption="Desktop deployment by operating system: packaging, signing, enterprise distribution and updates" minWidth="min-w-[880px]" head={["OS", "Packaging", "Signing", "Enterprise deployment", "Updates"]}>
              {DEPLOYMENT.map((r) => (
                <tr key={r.os}>
                  <th scope="row" className={rowHead}>{r.os}</th>
                  <td className={td}>{r.packaging}</td>
                  <td className={td}>{r.signing}</td>
                  <td className={td}>{r.enterprise}</td>
                  <td className={td}>{r.updates}</td>
                </tr>
              ))}
            </Table>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Release management</h3>
                <Bullets
                  items={[
                    "Version numbers and release notes for every build",
                    "Staged rollout to a pilot group first",
                    "A rollback plan, and a minimum supported version",
                    "Configuration kept separate from the build",
                  ]}
                  className="mt-4 text-sm text-white/60"
                />
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Maintenance and support</h3>
                <Bullets items={MAINTENANCE} className="mt-4 text-sm text-white/60" />
                <p className="mt-4 text-sm text-white/55">
                  See <A href="/software-development/software-maintenance-support">software maintenance and support</A>.
                </p>
              </div>
            </div>
          </Section>

          {/* Process */}
          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we deliver",
                title: "Our desktop application development process",
                lead: (
                  <>
                    Ten stages from requirements to maintenance. You approve the output of each stage before
                    the next. Read more about <A href="/process">how we run projects</A>.
                  </>
                ),
              }}
            />
            <ol className="mt-14 grid gap-5 md:grid-cols-2">
              {PROCESS.map((p, i) => (
                <li key={p.title} className={`${s.cardBase} flex flex-col p-6 md:p-7`}>
                  <span className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-xl font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{p.what}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">
                    <span className="text-white/75">Decisions: </span>
                    {p.decisions}
                  </p>
                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">What you receive</p>
                  <CheckList items={p.receive} />
                  <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed text-white/55">
                    <span className="text-white/75">Why it matters: </span>
                    {p.why}
                  </p>
                </li>
              ))}
            </ol>
          </Section>

          {/* Cost */}
          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budgeting",
                title: "Desktop application development cost and timeline",
                lead: "Cost and timeline follow the confirmed scope. Contact us about your application and you receive a free written quote that sets out what is included, the milestones and the expected timeline.",
              }}
            />
            <Table caption="What affects desktop application development cost and timeline" minWidth="min-w-[560px]" head={["Factor", "How it affects cost and time"]}>
              {COST_DRIVERS.map((r) => (
                <tr key={r.factor}>
                  <th scope="row" className={rowHead}>{r.factor}</th>
                  <td className={td}>{r.effect}</td>
                </tr>
              ))}
            </Table>
            <div className={`${s.cardBase} mt-10 flex flex-col items-start justify-between gap-6 p-7 md:flex-row md:items-center`}>
              <div>
                <h3 className="text-lg font-medium tracking-tight">Get a written quote for your desktop application</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/60">
                  Share the users, platforms, devices and systems involved. We aim to reply within {REPLY_TIME_HOURS} hours
                  with questions and the next step towards your quote.
                </p>
              </div>
              <a href="#plan" className={`${s.ctaPrimary} shrink-0`}>
                Get a Desktop App Quote
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </a>
            </div>
          </Section>

          {/* Patterns */}
          <Section id="patterns">
            <Header
              id="patterns-heading"
              copy={{
                kicker: "Illustrative examples",
                title: "Example desktop architecture patterns",
                lead: (
                  <>
                    These are illustrative patterns that show how we approach common desktop needs. They are
                    not client projects. We have not yet published a desktop case study; our published{" "}
                    <A href="/case-studies">case studies</A> cover web and mobile platforms.
                  </>
                ),
              }}
            />
            <ul className="mt-12 grid gap-6 lg:grid-cols-2">
              {PATTERNS.map((c) => (
                <li key={c.title} className={`${s.cardBase} flex h-full flex-col p-7`}>
                  <span className="self-start rounded-full border border-cyan-300/25 bg-cyan-300/[0.06] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-cyan-200">
                    Illustrative
                  </span>
                  <h3 className="mt-3 text-xl font-medium tracking-tight">{c.title}</h3>
                  <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                    <div>
                      <dt className="text-white/75">The need</dt>
                      <dd className="text-white/55">{c.need}</dd>
                    </div>
                    <div>
                      <dt className="text-white/75">Likely approach</dt>
                      <dd className="text-white/55">{c.approach}</dd>
                    </div>
                  </dl>
                  <CheckList items={c.points} />
                </li>
              ))}
            </ul>
          </Section>

          {/* Prepare */}
          <Section id="prepare">
            <Header
              id="prepare-heading"
              copy={{
                kicker: "Before you hire",
                title: "Choosing a desktop application development company",
                lead: "You do not need a specification. Rough answers to these questions make the first conversation far more useful.",
              }}
            />
            <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">What to prepare</h3>
                <Bullets items={PREPARE} className="mt-4 text-sm text-white/60" />
              </div>
              <div className="min-w-0 overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full min-w-[520px] border-collapse">
                  <caption className="sr-only">Questions to ask a desktop application development company, and our answers</caption>
                  <thead className="bg-white/[0.03]">
                    <tr>
                      <th scope="col" className={th}>Ask every vendor</th>
                      <th scope="col" className={th}>Our answer</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {VENDOR_QUESTIONS.map((v) => (
                      <tr key={v.q}>
                        <th scope="row" className={rowHead}>{v.q}</th>
                        <td className={td}>{v.ours}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Section>

          {/* Form */}
          <Section id="plan">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300/80">
                  <span className="font-mono tracking-normal text-white/60">{String(TOC.findIndex((t) => t.id === "plan") + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-cyan-300/40" />
                  Start a project
                </p>
                <h2 id="plan-heading" className={h2Class}>
                  Plan your desktop software with us
                </h2>
                <p className={s.lead}>
                  Tell us what the application needs to do and where it will run. We aim to reply within{" "}
                  {REPLY_TIME_HOURS} hours with questions and the next step towards a scope and a written quote.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">Helpful to include</h3>
                <Bullets
                  items={["Users and operating systems", "Devices and systems it must connect to", "Offline needs", "Any existing application, deadline or budget range"]}
                  className="mt-3 text-sm text-white/60"
                />
                <p className="mt-6 text-sm text-white/50">
                  Need an NDA first? Say so in your message. Prefer to talk? <A href="/contact">Contact us</A>.
                </p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm compact formId="desktop_application_assessment" />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Desktop application development FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          {/* Related */}
          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related development services" items={RELATED_SERVICES} />
              <LinkList title="Guides for modernization and delivery" items={RELATED_GUIDES} />
            </div>
            <SoftwareDevelopmentSiblings current={DESKTOP_PATH} />
            <Link href="/software-development" className={`${s.cardBase} group mt-6 flex items-center justify-between gap-4 p-6`}>
              <span>
                <span className="block text-xs uppercase tracking-[0.3em] text-white/60">Part of our practice</span>
                <span className="mt-2 block text-xl font-medium tracking-tight group-hover:text-cyan-100">
                  Software development services overview
                </span>
                <span className="mt-1 block text-sm text-white/55">
                  Custom, enterprise, SaaS, MVP and desktop software, plus architecture, maintenance and modernization.
                </span>
              </span>
              <Blocks aria-hidden="true" className="h-6 w-6 shrink-0 text-cyan-300" />
            </Link>
          </Section>
        </div>
      </div>

      {/* Final CTA */}
      <section aria-labelledby="final-cta-heading" className={`${wrap} pb-28 pt-8`}>
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-[#08090b] px-8 py-16 text-center md:px-16 md:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(14,165,233,0.22),transparent_70%)]" />
          <div className="relative">
            <Wrench aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              Desktop software that fits how your people actually work
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              A new application, a cross-platform rebuild or an ageing Windows tool that needs a future: tell
              us what it must do and where it runs.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#plan" className={s.ctaPrimary}>
                Request a Project Assessment
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </a>
              <Link href="/contact" className={s.ctaSecondary}>
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

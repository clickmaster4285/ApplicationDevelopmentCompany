// Embedded software development service page
// (/mobile-app-development/embedded-software-development), a child of the
// Mobile App Development pillar. Moved from
// /services/embedded-software-development (301 in next.config.ts).
// See docs/SEO-EMBEDDED-SOFTWARE-DEVELOPMENT-2026-12.md.
//
// Topic ownership:
// - this page: "embedded software development services / company", firmware,
//              drivers, BSP, bootloaders, RTOS, embedded Linux, device tests.
// - /mobile-app-development/iot-development: connectivity, cloud, dashboards,
//              device management.
// - /solutions/iot-solutions: IoT business use cases.
//
// Claims policy: company figures from lib/company.ts. There is NO published
// embedded project, supported-chip list or certification: the page says so.
// Do not name a chip, RTOS or board as past work without the owner's proof.
// No prices, durations or benchmarks. We do not make hardware.
// Technical facts were checked on the linked official pages on 2026-12-30.
// Recheck twice a year: Yocto, Buildroot and Zephyr support periods, EU CRA.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ChevronRight, CircuitBoard, Cpu, HardDrive, Layers, MonitorSmartphone, Plug, RefreshCw, ShieldCheck, TestTube2, Timer } from "lucide-react";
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

export const EMBEDDED_SOFTWARE_DEVELOPMENT_PATH = "/mobile-app-development/embedded-software-development";
const PILLAR_PATH = "/mobile-app-development";

const TITLE = "Embedded Software Development Services | ClickMasters";
const DESCRIPTION =
  "Embedded software development services: firmware, drivers, BSPs, RTOS, embedded Linux and testing on real boards. Get a free written quote.";
const H1 = "Embedded Software Development Services for Custom Hardware";
const CTA_LABEL = "Discuss Your Device";
const LAST_UPDATED = "2026-12-30";

const TOC: TocItem[] = [
  { id: "overview", label: "The basics" },
  { id: "services", label: "Services" },
  { id: "layers", label: "Software layers" },
  { id: "limits", label: "Hardware limits" },
  { id: "approach", label: "Bare-metal, RTOS, Linux" },
  { id: "bring-up", label: "Board bring-up" },
  { id: "updates", label: "Security and updates" },
  { id: "testing", label: "Testing" },
  { id: "modernization", label: "Existing firmware" },
  { id: "products", label: "Products and IoT" },
  { id: "process", label: "Process" },
  { id: "why-us", label: "Why ClickMasters" },
  { id: "estimate", label: "Request a quote" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Mobile App Development", path: PILLAR_PATH },
  { name: "Embedded Software Development", path: EMBEDDED_SOFTWARE_DEVELOPMENT_PATH },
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

const SERVICES: { icon: typeof Cpu; title: string; text: string; link?: LinkItem }[] = [
  { icon: Cpu, title: "Firmware development", text: "The program inside a microcontroller: reading sensors, controlling outputs, handling faults and saving power. Written in C or C++, with or without an operating system." },
  { icon: CircuitBoard, title: "Board bring-up and BSPs", text: "First start of a new board, then the board support package (BSP) that lets an operating system run on it." },
  { icon: Plug, title: "Device driver development", text: "Code that lets your software use a sensor, display, radio or custom chip over SPI, I2C, UART, CAN or USB." },
  { icon: Timer, title: "RTOS development", text: "Tasks, priorities and timing on a real-time operating system such as FreeRTOS or Zephyr, including moving older firmware to one." },
  { icon: HardDrive, title: "Embedded Linux development", text: "A Linux system cut down to what your device needs: kernel configuration, drivers, start-up and a repeatable Yocto or Buildroot build." },
  { icon: ShieldCheck, title: "Bootloaders and secure updates", text: "Signed firmware, checks at start-up and an update process that can recover when something goes wrong." },
  { icon: MonitorSmartphone, title: "Embedded applications and HMI", text: "The product’s own logic, the middleware below it and the screen on the device, designed for its memory and display. For a phone app that controls the device, see mobile development.", link: { label: "Mobile development", href: "/mobile-app-development/mobile-development" } },
  { icon: TestTube2, title: "Testing on real hardware", text: "A test plan for the computer and for your board. It can include power cuts, bad signals and long runs.", link: { label: "QA and software testing", href: "/services/qa-software-testing/" } },
  { icon: RefreshCw, title: "Firmware modernization", text: "Taking over existing firmware, replacing a discontinued chip or making old code safe to change.", link: { label: "Legacy software modernization", href: "/services/legacy-software-modernization/" } },
];

const LIMITS: ReactNode[][] = [
  ["Memory", "Buffers get a fixed size. Many teams avoid requesting memory while the device runs, because it can fail after weeks", "Room for two firmware versions, if you want safe remote updates"],
  ["Power", "The device sleeps most of the time, and sensors and radio run in short bursts", "Battery size, reporting interval, wake-up signals"],
  ["Timing", "Urgent work is separated from slow work, and the worst case is measured, not the average", "What must react, how fast, and what happens if it is late"],
  ["Environment", "Limits for heat, electrical noise and unstable supply voltage are handled in code", "A watchdog that restarts a stuck device, and a safe state for outputs"],
  ["Product life", "Hardware-specific code is kept apart, so a chip can be replaced later", "How long you will sell, repair and update the product"],
];

const APPROACHES: ReactNode[][] = [
  ["What it is", "One program, no operating system. A main loop plus interrupts", "A small system that switches between tasks by priority", "A full operating system with processes, files and networking"],
  ["Good fit when", "The device does a few things and must be small, cheap or very low power", "Several jobs run at once, and some have deadlines", "You need a rich screen, a camera, complex networking or many existing libraries"],
  ["Hardware", "Small microcontroller", "Microcontroller, often with more memory", "Usually a processor with external memory and storage"],
  ["Timing", "Very direct, but one slow function can delay the rest", "Predictable if priorities and shared data are designed well", "Good for most work. Strict deadlines need extra measures or a second chip"],
  ["Watch out for", "The main loop gets hard to manage as features are added", "Task conflicts and stack sizes, which need testing", "Longer start-up, more power, and security updates for years"],
];

const BUILD_TOOLS: ReactNode[][] = [
  ["Best for", "Several products or variants that share a base", "One focused device with a small system"],
  ["Learning", <>More to learn. The project itself names a <Ext key="y" href="https://docs.yoctoproject.org/overview-manual/yp-intro.html">steep learning curve</Ext></>, "Easier to read and start with"],
  ["After a change", "Rebuilds the affected parts", <>Some changes need a <Ext key="b" href="https://buildroot.org/downloads/manual/manual.html">full rebuild</Ext></>],
  ["Updates in the field", "Single packages or the complete system", "Usually the complete system, because Buildroot does not create installable packages"],
  ["Long-term versions", <>Every two years, <Ext key="y2" href="https://docs.yoctoproject.org/dev/ref-manual/release-process.html">supported for four</Ext></>, <>Every two years, <Ext key="b2" href="https://buildroot.org/lts.html">supported for three</Ext></>],
];

const BRING_UP: { title: string; text: string }[] = [
  { title: "Power and clock", text: "Voltages and reset are measured before any code runs. Clock signals follow, on some chips only once a first small program starts them. A board with the wrong voltage can look like a software bug." },
  { title: "First sign of life", text: "Connect a debugger, load a tiny program, blink a light and print one line of text." },
  { title: "Memory", text: "Test it under load. Unstable memory causes random crashes that are hard to trace later." },
  { title: "One part at a time", text: "Each sensor, display and radio is tested alone, then together with the others." },
  { title: "Written results", text: "Your hardware team gets a list of what works, what does not, and what the next board version should change." },
];

const UPDATE_STEPS: { title: string; text: ReactNode }[] = [
  { title: "Sign", text: "Your release process signs the new version with a private key. The key never goes onto the device and is kept away from the source code." },
  { title: "Download", text: "The device stores the new version next to the working one. A lost connection or an empty battery must not damage the version in use." },
  { title: "Check", text: <>The bootloader verifies the signature before it starts anything. <Ext href="https://docs.mcuboot.com/">MCUboot</Ext> does this for 32-bit microcontrollers. <Ext href="https://docs.u-boot.org/en/latest/usage/fit/verified-boot.html">U-Boot verified boot</Ext> can do it on Linux devices.</> },
  { title: "Try, then confirm", text: <>The new version runs a self-test and marks itself as good. If it crashes first, MCUboot can <Ext href="https://docs.mcuboot.com/design.html">return to the old version at the next restart</Ext>, if it is set up in a mode that supports this. A watchdog should restart a version that hangs.</> },
];

const SECURITY = [
  "Secure boot only helps if the first piece of code and its key cannot be changed. That needs support in the chip, so it belongs in the hardware choice",
  "Debug ports are closed or protected on devices you sell",
  "Every device has its own key. No shared default password",
  "Protection against installing an older, vulnerable version",
  "A list of the open-source parts in each release, so you can check new security reports against it",
];

const TESTS: ReactNode[][] = [
  ["On a computer", "Calculations, state changes, message formats", "Runs in seconds on every code change", "Real timing and electrical behavior"],
  ["On the target board", "Drivers, memory use, timing, power draw", "Shows what the chip really does", "Rare faults that are hard to create by hand"],
  ["Hardware in the loop", "Reactions to simulated sensors, motors and faults", "Repeats dangerous or rare situations safely", "Problems missing from the simulation"],
  ["Long run and field", "Slow memory loss, heat, weak signal, real users", "Finds what only appears after days", "It is slow, so it cannot be the only test"],
];

const MODERNIZE: { title: string; text: string }[] = [
  { title: "1. Rebuild what you ship", text: "We check that the source code and tools can produce the version now in your devices. If they cannot, that is the first problem to solve." },
  { title: "2. Record today’s behavior", text: "Tests capture what the device does now, including odd behavior that customers rely on." },
  { title: "3. Separate the hardware code", text: "Chip-specific code moves behind a clear interface, called a hardware abstraction layer." },
  { title: "4. Change one thing at a time", text: "New chip, new RTOS or new features, but not all in one step. Then a fault has one likely cause." },
];

const PRODUCTS: ReactNode[][] = [
  ["Machines and controllers", "Motor control, sensor input, operator panel", "Safe state after a fault, long service life"],
  ["Battery sensors and trackers", "Measuring, storing, sending in short bursts", "Power use and lost connections"],
  ["Smart home and consumer products", "Buttons, display, pairing with a phone", "Simple setup and updates that never break the product"],
  ["Gateways and vehicle units", "CAN or serial data, local storage, networking", "Changing supply voltage, sudden power loss"],
  ["Lab and monitoring equipment", "Precise readings, display, data export", "Calibration, traceable records and any rules for your market"],
];

const STAGES: { title: string; text: string; get: string }[] = [
  { title: "Hardware and requirements review", text: "Schematics, data sheets, existing code, and what the product must do on its worst day.", get: "Open questions, risks and a written scope" },
  { title: "Architecture", text: "Bare-metal, RTOS or Linux, memory plan, update method and the line between software and hardware work.", get: "A short document with each decision and its reason" },
  { title: "Prototype of the riskiest part", text: "On a development kit if your board is not ready. Often this is radio, power use or timing.", get: "Measured results, and a decision to continue or change" },
  { title: "Bring-up and low-level code", text: "Board tests, bootloader, drivers and BSP, together with your hardware team.", get: "A board that starts reliably, and a findings list" },
  { title: "Features in milestones", text: "Product functions, connectivity and screen, delivered as versions you can load and try.", get: "Installable versions with release notes" },
  { title: "Release and support", text: "Long tests, production programming, update test and handover.", get: "Source code, build instructions and a maintenance plan" },
];

const READY = [
  "What the product does, and who uses it",
  "The chip or board, if chosen, with schematics or data sheets",
  "The hardware status: idea, development kit, prototype or already sold",
  "Any limits for battery life, reaction time, size or unit cost",
  "Existing source code, and whether it still builds",
  "Countries and industries you sell to, because rules differ",
];

const WHY_US: { title: string; text: ReactNode }[] = [
  { title: "Straight answers about fit", text: "Send us the exact chip and operating system. We tell you before you commit whether the project suits us, and what we would have to learn or test first." },
  { title: "Honest about proof", text: <>We have not published an embedded case study yet. The closest is a <A href="/case-studies/logistics-fleet-management-platform/">fleet platform</A> that uses data from vehicle devices, where we built the software around the devices, not their firmware. Ask us about experience close to your project.</> },
  { title: "Device, app and cloud in one plan", text: "The same company can build the mobile app, API and backend, so the message format is agreed once and not guessed twice." },
  { title: "Your code and keys", text: "IP is assigned to you on payment. We recommend that the repository and the signing keys belong to your company from the start." },
  { title: "Clear about hardware", text: "We write software. Circuit design, manufacturing and product certification stay with you or your hardware partner, and we work with them directly." },
  { title: `Software since ${FOUNDED_YEAR}`, text: <>{PROJECTS_LABEL} software projects of all kinds for {CLIENTS_LABEL} clients. We aim to reply within {REPLY_TIME_HOURS} hours and sign an NDA if you need one. Our <A href="/about/security">security practices</A> are public.</> },
];

const SCOPE_DRIVERS = [
  "Chip and board, and whether the hardware is finished",
  "Bare-metal, RTOS or Linux",
  "Number of drivers, and the quality of the chip maker’s code",
  "Radio, power and timing limits",
  "Secure start-up and remote updates",
  "Test equipment, and the rules for your industry",
];

const FAQS = [
  { question: "What does an embedded software development company do?", answer: "It writes the software that runs inside a physical product. That can be firmware for a small chip, drivers, a bootloader, a real-time operating system or a complete Linux system. It also tests that software on the real hardware." },
  { question: "How much does embedded software development cost?", answer: "The chip, the state of your hardware and the amount of testing matter most. New hardware adds risk, because faults can be in the board or in the code. [Contact us](/contact) for a free written quote." },
  { question: "How long does an embedded project take?", answer: "It depends on the scope, and often on the hardware. Each new board version can add weeks for production and delivery. Starting on a development kit helps, because work can begin before your board arrives. Your quote includes milestones and an expected timeline." },
  { question: "Which microcontrollers and processors do you support?", answer: "Send us the exact part number and the operating system. We will tell you what experience we have with it, what we would need to learn, and which development kit we would use for a first test. If another supplier is a better fit, we would rather say so early." },
  { question: "Can you start before our hardware is ready?", answer: "Often, yes. A development kit with the same or a similar chip is enough for much of the logic, the connectivity and the first drivers. Final timing, power use and radio range must be measured on your own board." },
  { question: "How do you test if our hardware is at our site?", answer: "Embedded work usually needs real boards on both sides. Before the project starts, we agree how many units are needed, who ships and keeps them, and which tests your team runs on site. Some boards can also be reached remotely through a computer connected to them. Plan spare units, because early boards do get damaged." },
  { question: "Should we choose FreeRTOS or Zephyr?", answer: "FreeRTOS is a small kernel, and you add the parts you need. [Zephyr](https://docs.zephyrproject.org/latest/introduction/index.html) brings more with it, such as drivers, networking and a hardware description system, but there is more to learn. The chip maker's support for your exact chip often decides." },
  { question: "Can you take over firmware from another developer?", answer: "Yes, if you have the source code and the right to change it. We first check whether we can rebuild the version now in your devices. If only the compiled file exists, a rewrite is often the safer route, and we will say so." },
  { question: "Can devices already in the field be updated?", answer: "Only if they were built for it. They need a connection, enough memory and a bootloader that accepts new versions. If a device lacks these, a technician may have to update it by cable, or you plan the feature for the next hardware version." },
  { question: "Do you handle FCC, medical or automotive certification?", answer: "No, and we do not claim certification for functional safety, medical or automotive standards. If your product needs it, tell us at the start. The standard affects documents, tests and tools from the first day, and your certification partner should be involved early." },
  { question: "Do we get the source code?", answer: "Yes. IP is assigned to you on payment. Chip makers' libraries and open-source parts keep their own licenses, so we list them. Some open-source licenses come with obligations when you sell a device, which your lawyer should review." },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "IoT development: cloud, dashboards and device management", href: "/mobile-app-development/iot-development" },
  { label: "Custom application development", href: "/services/custom-application-development/" },
  { label: "Desktop applications for device setup", href: "/software-development/desktop-application-development" },
  { label: "Wearable app development", href: "/services/wearable-app-development/" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "How to build an IoT app: firmware, cloud and mobile app", href: "/blogs/how-to-build-an-iot-app" },
  { label: "IoT solutions by use case", href: "/solutions/iot-solutions/" },
  { label: "Smart manufacturing: sensors and plant systems", href: "/resources/industry-insights/smart-manufacturing-iiot-mes/" },
  { label: "How to modernize legacy systems", href: "/blogs/how-to-modernize-legacy-systems" },
  { label: "Software maintenance and support", href: "/software-development/software-maintenance-support" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const embeddedSoftwareDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(EMBEDDED_SOFTWARE_DEVELOPMENT_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(EMBEDDED_SOFTWARE_DEVELOPMENT_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(EMBEDDED_SOFTWARE_DEVELOPMENT_PATH);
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
        name: "Embedded Software Development",
        serviceType: "Embedded software development",
        description: "Development of firmware, device drivers, board support packages, bootloaders, RTOS-based software and embedded Linux systems for custom hardware.",
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Embedded software development services",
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

/** The software layers in a device, from the product's own logic down to the hardware. */
function StackDiagram() {
  const layers: [string, string, string][] = [
    ["Application", "What makes your product yours", "“Close the valve above 80 °F”"],
    ["Middleware", "Shared services: messages, storage, encryption", "Formats the reading and stores it"],
    ["Operating system", "Decides what runs when. Small devices may not have one", "Wakes the control task on time"],
    ["Drivers and BSP", "Knowledge about this chip and this board", "Reads the sensor over I2C"],
    ["Bootloader", "Starts first, and checks the software before it runs", "Verifies the firmware at power-on"],
    ["Hardware", "From you or your hardware partner", "Sensor, chip, valve"],
  ];
  return (
    <figure className="mt-10">
      <ol className="grid gap-2 rounded-2xl border border-white/10 bg-white/[0.02] p-4 md:p-6">
        {layers.map(([title, text, example], i) => (
          <li
            key={title}
            className={`grid gap-1 rounded-xl border px-4 py-3 md:grid-cols-[11rem_1fr_1fr] md:gap-4 ${i === layers.length - 1 ? "border-dashed border-white/20" : i === 3 ? "border-cyan-300/40 bg-cyan-400/[0.07]" : "border-white/15 bg-black/50"}`}
          >
            <span className="text-sm font-medium text-white/90">{title}</span>
            <span className="text-sm leading-relaxed text-white/65">{text}</span>
            <span className="text-sm leading-relaxed text-cyan-100/75">{example}</span>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-sm text-white/60">Example: a controller that closes a valve when it gets too warm. Simple devices combine or skip some layers.</figcaption>
    </figure>
  );
}

export function EmbeddedSoftwareDevelopmentPage() {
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
              <p className={s.eyebrow}>Software that runs inside your product</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">{H1}</h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                We take on the software inside your device: firmware, drivers, bootloaders, RTOS and embedded Linux. We check your
                chip and board first, and confirm which parts we can do before you commit. Then we test the riskiest part first and
                plan for the years after launch.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
                <a href="#estimate" className={s.ctaPrimary}>
                  {CTA_LABEL}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#approach" className={s.ctaSecondary}>Compare Your Options</a>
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
            <HeroFormCard formId="embedded_software_hero" title="Tell us about your device" messageLabel="What does your device need to do?" messagePlaceholder="Chip or board if you know it, and whether the hardware exists yet" />
          </div>
        </div>
      </section>

      {/* Body */}
      <div className={`${wrap} xl:grid xl:grid-cols-[minmax(0,1fr)_15rem] xl:gap-12`}>
        <aside className="hidden pt-20 xl:order-2 xl:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 [scrollbar-color:rgba(255,255,255,0.2)_transparent] [scrollbar-width:thin]">
            <OnThisPage items={TOC} cta={{ label: "Discuss your project", href: "#estimate" }} />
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
            <Header id="overview-heading" copy={{ kicker: "The basics", title: "What is embedded software development?", lead: "Embedded software runs inside a product that is not a normal computer: a pump controller, a door lock, a handheld meter. Developing it means writing code for one specific piece of hardware, and proving that both work together." }} />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Firmware or embedded software?</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  Embedded software is the wider term. Firmware usually means the low-level part that is stored in the device and
                  controls the hardware directly. In a small sensor, the firmware is all the software there is. In a device with a
                  touchscreen and Linux, it is only one layer. People use the two words loosely, so we ask what you mean.
                </p>
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">How it differs from web or app development</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  A web app can get more memory in minutes, and a bug can be fixed the same day. A device keeps the memory it was
                  sold with. A bad update may need a technician or a recall. And when something fails, the cause can be the code,
                  the board or a loose cable.
                </p>
              </div>
            </div>
          </Section>

          <Section id="services">
            <Header id="services-heading" copy={{ kicker: "What we offer", title: "Our embedded software development services", lead: "Custom embedded software development for a new product, one missing part, or embedded systems you already sell. Your hardware team keeps the board. We take the software." }} />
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
              Few projects need all of this. Before we quote, we check your chip, board and requirements, and confirm which parts we
              can staff. If there is a part we cannot take on, we tell you then, so you can plan for another supplier.
            </p>
          </Section>

          <Section id="layers">
            <Header id="layers-heading" copy={{ kicker: "Inside the device", title: "The software layers in an embedded device", lead: "Knowing the layers helps you see what you already have, what the chip maker supplies, and what must be built." }} />
            <StackDiagram />
            <p className={note}>
              <strong className="font-medium text-white/90">Driver or BSP?</strong> A driver handles one part, such as a temperature sensor. A board support package is
              the full set for one board: start-up settings, a description of the hardware, and the drivers that belong to it.
              Chip makers often supply a BSP for their own development kit. Your board is different, so it has to be adapted.
            </p>
          </Section>

          <Section id="limits">
            <Header id="limits-heading" copy={{ kicker: "Hardware limits", title: "How hardware limits shape the software", lead: "Decide these points early. Some cannot be fixed with an update after the boards are made." }} />
            <Rows fold="Five limits and what they change" caption="Hardware limits and how they affect embedded software" head={["Limit", "What it means for the software", "Decide early"]} rows={LIMITS} first="md:w-1/6" />
            <div className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-6 md:p-7">
              <h3 className="text-lg font-medium tracking-tight">A small setting, a big effect on the battery</h3>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/70">
                Take an example sensor that uses 10 µA asleep and 20 mA for one second when it sends. With a 1,000 mAh battery, sending
                every minute gives about four months. Sending every ten minutes gives about two and a half years. The hardware is the
                same. Real batteries last less, because of age, cold and weak signal, so this has to be measured on your board.
              </p>
            </div>
          </Section>

          <Section id="approach">
            <Header id="approach-heading" copy={{ kicker: "The main decision", title: "Bare-metal, RTOS or embedded Linux?", lead: "This choice affects the chip, unit cost, battery and team you need. None is best for every product." }} />
            <Rows fold="The three options compared" caption="Bare-metal, RTOS and embedded Linux compared" head={["Question", "Bare-metal", "RTOS", "Embedded Linux"]} rows={APPROACHES} first="md:w-[15%]" />
            <ul className="mt-8 grid max-w-3xl gap-4 text-base leading-relaxed text-white/65">
              <li><strong className="font-medium text-white/90">“Real-time” means on time, not fast.</strong> An RTOS such as FreeRTOS runs <Ext href="https://docs.aws.amazon.com/freertos/latest/userguide/freertos-kernel-scheduler.html">the highest-priority task that is ready</Ext>. It cannot rescue a design where that task is too slow.</li>
              <li><strong className="font-medium text-white/90">Linux can come closer to real-time.</strong> The <Ext href="https://docs.kernel.org/core-api/real-time/theory.html">PREEMPT_RT option</Ext> shortens the delay before an urgent task runs. The result still has to be measured on your hardware.</li>
              <li><strong className="font-medium text-white/90">You can combine them.</strong> Some products use Linux for the screen and network, and a small microcontroller for the motor or safety stop.</li>
            </ul>
            <h3 className="mt-14 text-xl font-medium tracking-tight">Yocto or Buildroot for embedded Linux?</h3>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/65">Both build a Linux system made for your device. They are not operating systems themselves.</p>
            <Rows fold="Yocto and Buildroot compared" caption="Yocto and Buildroot compared" head={["Question", "Yocto Project", "Buildroot"]} rows={BUILD_TOOLS} first="md:w-1/5" />
            <InlineCta label={CTA_LABEL} text="Not sure which one fits? Tell us what the device must do and how it gets power. We will tell you which option we would test first, and why." />
          </Section>

          <Section id="bring-up">
            <Header id="bring-up-heading" copy={{ kicker: "Board bring-up", title: "What happens when your first board arrives", lead: "Board bring-up is the first start of new hardware. It goes in small steps, so that you know whether a fault is in the board or in the code." }} />
            <ol className="mt-12 grid gap-x-10 gap-y-7 md:grid-cols-2">
              {BRING_UP.map((p, i) => (
                <li key={p.title} className="flex gap-4 border-t border-white/10 pt-4">
                  <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-medium text-white/90">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/65">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h3 className="mt-14 text-xl font-medium tracking-tight">How a driver talks to a part on the board</h3>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/65">
              A temperature sensor may signal “new value ready” on a separate interrupt line. This interrupts the processor. The driver does the
              minimum at once, then reads the value over a bus such as SPI or I2C, checks it and hands it to the application.
              If the sensor does not answer, the driver must report that. A device should never show an old value as if it were new.
            </p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/65">
              Where the parts sit on the board is often described in a file called a devicetree. On most ARM boards, Linux <Ext href="https://docs.kernel.org/devicetree/usage-model.html">reads it at start-up</Ext>.
              Zephyr <Ext href="https://docs.zephyrproject.org/latest/build/dts/intro-scope-purpose.html">turns it into code when the firmware is built</Ext>. So a new board version can need a new description rather than a new driver.
            </p>
          </Section>

          <Section id="updates">
            <Header id="updates-heading" copy={{ kicker: "Security and updates", title: "Secure start-up and firmware updates that can fail safely", lead: "Sooner or later you will need to fix a device you have already sold. A remote update, often called OTA (over the air), should survive a power cut in the middle." }} />
            <ol className="mt-12 grid gap-x-10 gap-y-7 md:grid-cols-2">
              {UPDATE_STEPS.map((p, i) => (
                <li key={p.title} className="flex gap-4 border-t border-white/10 pt-4">
                  <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-medium text-white/90">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/65">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className={note}>
              <strong className="font-medium text-white/90">Firmware or complete system?</strong> A microcontroller usually gets one new firmware file. A Linux device can
              update a single application, or replace the whole system in one step. The whole system is a bigger download, but every
              device then runs a combination you have tested. Many products keep two copies and switch between them.
            </p>
            <h3 className="mt-12 text-xl font-medium tracking-tight">Other security points we plan for</h3>
            <Bullets items={SECURITY} className="mt-4 max-w-3xl text-base text-white/65" />
            <p className={note}>
              <strong className="font-medium text-white/90">Selling in the US?</strong> California requires reasonable security features in connected devices sold there. For
              devices with remote sign-in, one accepted way is a different password for each device, or a new one set before first use. Other rules depend on your industry.
            </p>
            <p className={note.replace("mt-8", "mt-4")}>
              <strong className="font-medium text-white/90">Selling in the EU?</strong> Since September 11, 2026, the Cyber Resilience Act has required manufacturers to <Ext href="https://digital-strategy.ec.europa.eu/en/policies/cra-reporting">report actively exploited
              vulnerabilities and severe security incidents</Ext>, with a first warning within 24 hours. The <Ext href="https://digital-strategy.ec.europa.eu/en/policies/cra-summary">main rules apply from December 11, 2027</Ext>, including a stated support period. This
              can apply to US companies too. We can build the technical side. Ask a lawyer what applies to your product.
            </p>
          </Section>

          <Section id="testing">
            <Header id="testing-heading" copy={{ kicker: "Testing", title: "How embedded software is tested on real hardware", lead: "No single test finds everything. Each kind has a blind spot, so we combine them and agree on the mix with you. The same goes for the coding standard, such as MISRA C, and automatic code checks." }} />
            <Rows fold="Four kinds of tests compared" caption="Kinds of embedded software tests" head={["Where", "What it checks", "Why it helps", "What it can miss"]} rows={TESTS} first="md:w-[18%]" />
            <p className={note}>
              Ask any supplier one question: what happens if the power is cut while the device is writing to memory? A good answer
              describes a test they have run.
            </p>
          </Section>

          <Section id="modernization">
            <Header id="modernization-heading" copy={{ kicker: "Existing products", title: "Modernizing firmware you already sell", lead: "The usual reasons are a discontinued chip, a developer who left, or a customer who wants connectivity. A full rewrite is rarely the first step." }} />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {MODERNIZE.map((q) => (
                <div key={q.title} className={`${s.cardBase} p-7`}>
                  <h3 className="text-lg font-medium tracking-tight">{q.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{q.text}</p>
                </div>
              ))}
            </div>
            <p className={note}>
              After that, plan regular care. Our <A href="/software-development/software-maintenance-support">software maintenance and support</A> covers fixes and updates once a product is in use.
            </p>
          </Section>

          <Section id="products">
            <Header id="products-heading" copy={{ kicker: "Where it is used", title: "Products that need embedded software", lead: "Every product has one or two requirements that decide the design. The table shows typical products. It is not a list of our projects." }} />
            <Rows fold="Five product types compared" caption="Product types, typical embedded software and the point that decides the design" head={["Product", "What the software does", "What often decides the design"]} rows={PRODUCTS} />
            <h3 className="mt-14 text-xl font-medium tracking-tight">Embedded software or IoT development?</h3>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/65">
              Embedded software ends at the edge of the device. It reads the sensor, makes local decisions and sends a message by
              Bluetooth, Wi-Fi, cellular or cable. <A href="/mobile-app-development/iot-development">IoT development</A> starts there: receiving data, managing many devices, dashboards and
              alerts. Many devices never go online and need only the first part. If yours does, plan both together. The device
              should keep working when the connection is lost, and the <A href="/web-development/api-development">API</A> should expect late or repeated messages.
            </p>
          </Section>

          <Section id="process">
            <Header id="process-heading" copy={{ kicker: "How we work", title: "Our embedded software development process", lead: "Hardware changes are slow and code changes are quick. So we look for hardware problems first." }} />
            <ol className="mt-12 grid gap-x-10 gap-y-7 md:grid-cols-2">
              {STAGES.map((p, i) => (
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
            <h3 className="mt-14 text-xl font-medium tracking-tight">What helps us start</h3>
            <Bullets items={READY} className="mt-4 max-w-3xl text-base text-white/65" />
            <p className={note}>Do not wait until the list is complete. The first line is enough for a first talk.</p>
          </Section>

          <Section id="why-us">
            <Header id="why-us-heading" copy={{ kicker: "Why ClickMasters", title: "Why choose ClickMasters as your embedded software development company", lead: "What you can expect from us, and what we do not claim." }} />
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
                <h2 id="estimate-heading" className={h2Class}>Request an embedded software quote</h2>
                <p className={s.lead}>
                  Describe the device and what it must do in a few sentences. We aim to reply within {REPLY_TIME_HOURS} hours with questions, then suggest a route and
                  prepare a free written quote with scope, milestones and an expected timeline.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">What affects your quote</h3>
                <Bullets items={SCOPE_DRIVERS} className="mt-3 text-sm text-white/65" />
                <p className="mt-6 text-sm text-white/60">Prefer another way to reach us? <A href="/contact">Contact us</A>.</p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm compact formId="embedded_software_project" messageLabel="What does your device need to do?" messagePlaceholder="Chip or board if you know it, and whether the hardware exists yet" />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Embedded software development FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related services" items={RELATED_SERVICES} />
              <LinkList title="Use cases and guides" items={RELATED_GUIDES} />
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
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">Tell us what your device has to do</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Send the chip, the board status and the hardest requirement. We will tell you whether it suits us, what we would
              test first, and what we need for a quote.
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

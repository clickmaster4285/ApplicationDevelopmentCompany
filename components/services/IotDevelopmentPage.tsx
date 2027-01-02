// IoT development service page (/mobile-app-development/iot-development), a
// child of the Mobile App Development pillar. Moved from
// /services/iot-development (301 in next.config.ts).
// See docs/SEO-IOT-DEVELOPMENT-2026-12.md.
//
// Topic ownership:
// - this page: "IoT development services / company", integration, cloud,
//              dashboards, apps, device management.
// - /solutions/iot-solutions: business use cases, "IoT solutions".
// - /mobile-app-development/embedded-software-development: firmware, drivers, RTOS.
//
// Claims policy: company figures from lib/company.ts. The only IoT project is
// the fleet platform in content/case-studies.ts; its quote is word for word and
// was confirmed by the owner on 2026-12-30. No partnerships, prices, durations
// or result figures. We do not make hardware (content/solutions.ts).
// Platform facts were checked on the linked official pages on 2026-12-30.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, BarChart3, ChevronRight, Compass, Cpu, Layers, LayoutDashboard, LifeBuoy, Plug, Server, Smartphone, Wrench } from "lucide-react";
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

export const IOT_DEVELOPMENT_PATH = "/mobile-app-development/iot-development";
const PILLAR_PATH = "/mobile-app-development";

const TITLE = "IoT Development Services for US Businesses | ClickMasters";
const DESCRIPTION =
  "IoT development services: device integration, cloud backends, dashboards, mobile apps and links to your business systems. Get a free written quote.";
const H1 = "IoT Development Services for Connected Devices and Apps";
const CTA_LABEL = "Discuss Your IoT Project";
const LAST_UPDATED = "2026-12-30";

const TOC: TocItem[] = [
  { id: "overview", label: "Custom or ready-made?" },
  { id: "services", label: "Services" },
  { id: "work", label: "Our project" },
  { id: "how-it-works", label: "How it works" },
  { id: "connectivity", label: "Networks" },
  { id: "offline", label: "Lost connections" },
  { id: "device-management", label: "Managing devices" },
  { id: "security", label: "Security" },
  { id: "use-cases", label: "Use cases" },
  { id: "process", label: "Process" },
  { id: "why-us", label: "Why ClickMasters" },
  { id: "estimate", label: "Request a quote" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Mobile App Development", path: PILLAR_PATH },
  { name: "IoT Development", path: IOT_DEVELOPMENT_PATH },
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

const BUILD_OR_BUY: { title: string; items: string[] }[] = [
  {
    title: "Start with a ready-made platform when",
    items: [
      "You need to see readings and get alerts, and little else",
      "Your devices already work with that platform",
      "The number of devices is small and will stay small",
      "You can export your raw data at any time",
    ],
  },
  {
    title: "Custom development makes sense when",
    items: [
      "The app or dashboard is part of a product you sell",
      "Readings must start work in your own systems, such as an order or a repair",
      "You combine devices from several makers",
      "User roles, offline work or reports do not fit a standard tool",
    ],
  },
];

const SERVICES: { icon: typeof Smartphone; title: string; text: string; link?: LinkItem }[] = [
  { icon: Compass, title: "IoT consulting and architecture", text: "We compare networks, cloud services and ready-made platforms with your devices and budget, and write down what we recommend and why." },
  { icon: Cpu, title: "Device and gateway integration", text: "Connecting sensors, trackers, machines and gateways through their protocols, SDKs or maker’s API. Firmware is planned as its own part of the project.", link: { label: "Embedded software development", href: "/mobile-app-development/embedded-software-development" } },
  { icon: Server, title: "IoT cloud and backend development", text: "Receiving, checking and storing readings, running rules and alerts, and serving the data to your apps. We also extend IoT platforms you already run.", link: { label: "Cloud application development", href: "/services/cloud-application-development/" } },
  { icon: Wrench, title: "Device management", text: "A clear view of every device: who has it, which software it runs, when it last reported, and what needs attention." },
  { icon: LayoutDashboard, title: "IoT web dashboards", text: "Maps, charts, alerts and user roles for the people who run the operation.", link: { label: "Web application development", href: "/web-development/web-application-development" } },
  { icon: Smartphone, title: "IoT mobile apps", text: "Apps for customers, drivers and technicians, including pairing a device over Bluetooth and working without a signal.", link: { label: "Mobile development", href: "/mobile-app-development/mobile-development" } },
  { icon: Plug, title: "Business system integration", text: "Readings that create a work order, update stock or start a bill in your ERP, CRM or service software.", link: { label: "API development and integration", href: "/web-development/api-development" } },
  { icon: BarChart3, title: "IoT data and analytics", text: "Reports and trends first. Forecasts and AI only when you have enough good data to support them.", link: { label: "Data analytics", href: "/ai-data-cloud-development/data-analytics" } },
  { icon: LifeBuoy, title: "Support after launch", text: "Monitoring, updates and changes for the software, by us or by your own team after a handover.", link: { label: "Software maintenance and support", href: "/software-development/software-maintenance-support" } },
];

const LAYERS: ReactNode[][] = [
  ["Devices and sensors", "Integration, and firmware if it is in scope", "The hardware, or a hardware partner"],
  ["Gateway, if you need one", "Software that collects, filters and stores readings on site", "A place, power and network access"],
  ["Network", "The choice, and handling of lost connections", "SIM cards, Wi-Fi access or a provider contract"],
  ["Cloud and backend", "Data flow, storage, rules, alerts and API", "The cloud account, in your company’s name"],
  ["Dashboard and mobile app", "Design, development and user roles", "People who will use it and can test it"],
  ["Business systems", "The connection and error handling", "Access and a contact person for each system"],
];

const NETWORKS: ReactNode[][] = [
  ["Bluetooth Low Energy", "A phone or gateway is close by", "Short range. Phones limit work in the background"],
  ["Wi-Fi or Ethernet", "Devices stay in one building with power", "Password changes and guest networks can cut devices off"],
  ["Cellular, including LTE-M and NB-IoT", "Vehicles and remote sites. In the US, LTE-M suits many small sensors. Use NB-IoT only if your carrier confirms long-term support", "A running cost for every device, gaps in coverage, and networks that carriers retire. Confirm carrier support before you choose the radio module"],
  ["LoRaWAN", "Many battery sensors send small readings over a long distance", "Needs a gateway in range. Not made for video or large files. Battery devices usually receive commands only after they send"],
  ["Zigbee or Thread", "Smart-home and building products with many small devices. Matter, a common smart-home standard, can use Thread or Wi-Fi", "Needs a hub or border router, which also has to be maintained"],
  ["Wired industrial protocols", "Existing machines and controllers", "Usually needs a gateway and access to the machine’s documentation"],
];

const OFFLINE: { title: string; text: ReactNode }[] = [
  { title: "Readings are stored first", text: "The device or gateway keeps them, with the time of measurement, and sends them later. How long it can wait depends on its memory." },
  { title: "Late and double messages are normal", text: "The backend sorts readings by when they were measured and ignores repeats. Otherwise one bad connection can create two alerts or two orders." },
  { title: "Commands can expire", text: <>A command to an offline device may wait, fail or arrive too late. In Azure IoT Hub, for example, a waiting message <Ext href="https://learn.microsoft.com/en-us/azure/iot-hub/iot-hub-devguide-messages-c2d">expires after one hour by default</Ext>{" "}and after two days at most.</> },
  { title: "Silence is also a signal", text: "A device that stops reporting must be visible in the dashboard. “No alarm” and “no connection” should never look the same." },
];

const LIFECYCLE: { title: string; text: ReactNode }[] = [
  { title: "Register", text: <>Every device gets its own identity. With many devices, this can happen <Ext href="https://learn.microsoft.com/en-us/azure/iot-dps/about-iot-dps">automatically at first start</Ext>, if the devices are prepared for it at the factory.</> },
  { title: "Configure", text: <>The system stores the wanted setting and the one the device reports. AWS calls this a <Ext href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html">device shadow</Ext>. If the two differ, you know what is still open.</> },
  { title: "Monitor", text: "Last contact, battery, signal, software version and error messages, with alerts to the right person." },
  { title: "Update", text: "If the device supports remote updates, start with a small group, check the result, then continue. A failed update needs a way back." },
  { title: "Retire", text: "A lost, sold or broken device is blocked, and its customer data is handled as you have agreed." },
];

const SECURITY: ReactNode[][] = [
  ["Device", <>A <Ext key="c" href="https://docs.aws.amazon.com/iot/latest/developerguide/x509-client-certs.html">separate certificate or key for each device</Ext>, no shared default password</>, "One stolen device can be blocked without stopping the others"],
  ["Connection", "Encrypted transport (TLS) wherever the device can support it", "Readings and commands cannot simply be read or changed on the way"],
  ["Cloud", "Each device may only send and read its own data", "A hacked device cannot see the whole fleet"],
  ["Dashboard and app", "Roles checked on the server, and a log for commands", "You can see who opened a valve or changed a limit"],
  ["Over the years", "Updates, certificate renewal and a contact for security reports", "Devices often stay in use longer than the first software version"],
];

const USES: ReactNode[][] = [
  ["Vehicles and trailers", "Position, engine data, driving hours", "Plans routes, warns about delays, prepares records"],
  ["Machines", "Running time, temperature, vibration, error codes", "Creates a service task before a small fault stops work"],
  ["Cold storage and transport", "Temperature and door status", "Alerts someone in time and keeps the history for proof"],
  ["Buildings and energy", "Consumption, air quality, occupancy", "Shows waste by area and controls approved equipment"],
  ["Products you sell", "Status, usage and faults, with the customer’s consent", "Gives customers an app and your support team a diagnosis"],
];

const STAGES: { title: string; text: string; get: string }[] = [
  { title: "Discovery", text: "The decision or task you want to improve, the devices, the sites and the systems involved.", get: "Written scope and open risks" },
  { title: "Proof of concept", text: "The riskiest question on real hardware. Often this is signal, battery or data quality.", get: "An answer: continue, change or stop" },
  { title: "Architecture and design", text: "Network, cloud, data model, security and screens, based on the test results.", get: "Plan and screens, ready for the build" },
  { title: "First version", text: "One use case from the sensor to the business system, in milestones you can try.", get: "A working system on test devices" },
  { title: "Pilot", text: "Real users at one site or with one group of devices. We test lost connections, wrong readings and high load.", get: "Results, and a list of changes" },
  { title: "Rollout and support", text: "More devices in groups, with monitoring, training and a plan for updates.", get: "Support plan or handover" },
];

const READY = [
  "The problem in one sentence, and what it costs you today",
  "Device names or data sheets, if you already have hardware",
  "Where the devices will be: indoors, outdoors, moving, with or without power",
  "Roughly how many devices at the start and later",
  "The systems that should receive the data",
];

const WHY_US: { title: string; text: ReactNode }[] = [
  { title: "App, backend and integration together", text: "The people who build the screens also plan the data behind them, so one team can trace a missing reading through our software and tell you where it stopped." },
  { title: "Clear about hardware", text: "We build software and work with your hardware or hardware partner. We do not manufacture devices." },
  { title: "Your accounts and keys", text: "We recommend that the cloud account, device certificates and repository belong to your company from the start. IP is assigned to you on payment." },
  { title: "Advice before code", text: "We compare cloud services and ready-made tools with what you already use. If a standard tool is enough, we can say so before you pay for custom work." },
  { title: "Milestones you approve", text: `We aim to reply within ${REPLY_TIME_HOURS} hours. The written quote is free, and we sign an NDA if you need one.` },
  { title: `Software since ${FOUNDED_YEAR}`, text: <>{PROJECTS_LABEL} software projects delivered for {CLIENTS_LABEL} clients. Our <A href="/about/security">security practices</A> are public.</> },
];

const SCOPE_DRIVERS = [
  "Type and number of devices, and whether firmware must change",
  "Network, coverage and offline needs",
  "How often devices send data, and how long you keep it",
  "Dashboards, mobile apps and user roles",
  "Business systems to connect, and security or industry rules",
];

const FAQS = [
  { question: "What does an IoT development company do?", answer: "It builds the software that turns readings from devices into something people can use. That includes connecting the devices, receiving and storing data, dashboards and apps, alerts, and links to business systems. Some companies also design hardware. We focus on software and work with your hardware partner." },
  { question: "How much does IoT development cost?", answer: "It depends on the devices, network, apps, integrations and security needs. Plan for running costs too: cloud, SIM cards, support and updates grow with the number of devices. [Contact us](/contact) for a free written quote." },
  { question: "How long does an IoT project take?", answer: "A test with a few devices is much quicker than a full rollout. Hardware delivery, certification, site access and other suppliers often decide the date, so we list these in the plan. Your quote includes milestones and an expected timeline." },
  { question: "Can you work with devices we already have?", answer: "Often, yes. We need to know how the device shares its data: through an open protocol, an SDK or the maker's cloud. If the maker blocks access, we tell you early and look at a gateway or another device." },
  { question: "Do you develop firmware and hardware?", answer: "Firmware can be part of the project through our [embedded software development](/mobile-app-development/embedded-software-development) service. We do not manufacture hardware. Boards, casings and product certification, such as FCC approval, stay with you or your hardware partner, and we agree the interface with them." },
  { question: "Should we use AWS or Azure for IoT?", answer: "Both can connect and manage devices. The better choice usually depends on what your company already uses, the protocols your devices speak, and who will run the system. Our [cloud comparison](/compare/aws-vs-azure-vs-google-cloud/) explains the general differences." },
  { question: "Does every IoT device use MQTT?", answer: "No. [MQTT](https://mqtt.org/) is a common choice for small messages and weak networks. Other devices use HTTPS, AMQP, Bluetooth or an industrial protocol. What your device supports comes first." },
  { question: "Do we need edge computing?", answer: "Only if there is a reason: a reaction that cannot wait for the cloud, a site that loses its connection, or too much data to send. Otherwise a gateway is one more thing to update and repair." },
  { question: "What happens if a cloud service is discontinued?", answer: "Your data and device identities should be movable. We keep business rules in your own code where that is practical, document the connection, and recommend that you own the accounts. Moving is still work, but it should not mean starting again." },
  { question: "Who owns the data and the code?", answer: "The code is yours once it is paid for. IP is assigned to you on payment. Data ownership depends on your contracts with customers, device makers and cloud providers, so check these before launch." },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "IoT solutions by use case", href: "/solutions/iot-solutions/" },
  { label: "Embedded software and firmware", href: "/mobile-app-development/embedded-software-development" },
  { label: "React Native app development", href: "/mobile-app-development/react-native" },
  { label: "Wearable app development", href: "/services/wearable-app-development/" },
  { label: "AI application development", href: "/services/ai-application-development/" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "How to build an IoT app: firmware, cloud and mobile app", href: "/blogs/how-to-build-an-iot-app" },
  { label: "Smart manufacturing: sensors and plant systems", href: "/resources/industry-insights/smart-manufacturing-iiot-mes/" },
  { label: "Logistics software", href: "/industries/logistics/" },
  { label: "Offline-first mobile apps", href: "/resources/software-engineering/offline-first-mobile/" },
  { label: "Monitoring and observability", href: "/resources/cloud-devops/monitoring-observability-stack/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const iotDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(IOT_DEVELOPMENT_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(IOT_DEVELOPMENT_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(IOT_DEVELOPMENT_PATH);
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
        name: "IoT Development",
        serviceType: "IoT development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "IoT development services",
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

/** The path of one reading, from the sensor to a task in a business system. */
function ReadingDiagram() {
  const steps: [string, string][] = [
    ["Sensor", "Measures 48 °F in a cold room"],
    ["Gateway", "Adds the time, stores it, sends it"],
    ["Backend", "Compares it with the 41 °F limit"],
    ["App", "Alerts the person on duty"],
    ["Service system", "Opens a repair task"],
  ];
  return (
    <figure className="mt-10">
      <ol className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/[0.02] p-4 md:flex-row md:items-stretch md:p-6">
        {steps.map(([title, text], i) => (
          <li key={title} className="flex min-w-0 flex-1 flex-col items-center gap-2 md:flex-row">
            <div className={`h-full w-full rounded-xl border px-3 py-3 ${i === 2 ? "border-cyan-300/40 bg-cyan-400/[0.07]" : "border-white/15 bg-black/50"}`}>
              <p className="text-sm font-medium text-white/90">{title}</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">{text}</p>
            </div>
            {i < steps.length - 1 && <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 rotate-90 text-cyan-200 md:rotate-0" />}
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-sm text-white/60">Example with made-up values. Not every system needs a gateway, and not every alert needs a repair task.</figcaption>
    </figure>
  );
}

export function IotDevelopmentPage() {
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
              <p className={s.eyebrow}>From the device to the decision</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">{H1}</h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                We build the software around your devices: the connection, the cloud backend, dashboards, mobile apps and links to
                the systems you already use. Bring your own hardware or hardware partner. We help you test the idea on a few
                devices before you pay for a full rollout.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
                <a href="#estimate" className={s.ctaPrimary}>
                  {CTA_LABEL}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#how-it-works" className={s.ctaSecondary}>See How It Works</a>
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
            <HeroFormCard formId="iot_development_hero" title="Tell us about your IoT project" messageLabel="What do you want to connect?" messagePlaceholder="Which devices or machines, and what should happen with the data?" />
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
            <Header id="overview-heading" copy={{ kicker: "Before you decide", title: "What IoT development involves, and when to go custom", lead: "IoT development connects physical things with the software your people use. The aim is not more data. It is a better decision, a faster repair or a product your customers can control." }} />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {BUILD_OR_BUY.map((p) => (
                <div key={p.title} className={`${s.cardBase} p-7`}>
                  <h3 className="text-lg font-medium tracking-tight">{p.title}</h3>
                  <Bullets items={p.items} className="mt-4 text-sm text-white/65" />
                </div>
              ))}
            </div>
            <p className={note}>
              Both can be combined: a standard cloud service for the devices, and custom software for what makes your business
              different.
            </p>
          </Section>

          <Section id="services">
            <Header id="services-heading" copy={{ kicker: "What we deliver", title: "Our IoT development services", lead: "IoT application development from the device connection to the screen, including IoT app development for phones and the web. Hire us for all of it, or for the one part your team or hardware partner does not cover." }} />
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

          <Section id="work">
            <Header id="work-heading" copy={{ kicker: "Our project", title: "A connected fleet, from vehicle devices to the customer portal", lead: "A published project that shows what connected-device software looks like in daily work." }} />
            <div className={`${s.cardBase} mt-10 grid gap-8 p-7 md:grid-cols-[1.2fr_0.8fr] md:p-9`}>
              <div>
                <p className="text-base leading-relaxed text-white/65">
                  A regional logistics company tracked 200+ vehicles on whiteboards and spreadsheets. Its dispatch, vehicle and customer systems were not
                  connected. We brought live data from devices in the vehicles, through the Samsara API and electronic logging
                  devices (ELDs), together with a dispatch dashboard, a driver app and a customer portal. The system sends alerts
                  for idling, speeding and harsh braking. The devices came from existing makers. We built the software around them, not
                  the devices or their firmware.
                </p>
                <p className="mt-4 text-sm"><A href="/case-studies/logistics-fleet-management-platform/">Read the fleet platform case study</A></p>
              </div>
              <figure className="border-l-2 border-cyan-300/40 pl-5">
                <blockquote className="text-base leading-relaxed text-white/90">“We went from whiteboards and spreadsheets to real-time visibility across our entire fleet.”</blockquote>
                <figcaption className="mt-3 text-xs text-white/60">Mike Johnson, VP of Operations</figcaption>
              </figure>
            </div>
          </Section>

          <Section id="how-it-works">
            <Header id="how-it-works-heading" copy={{ kicker: "The whole system", title: "How an IoT system works, and who does what", lead: "Follow one reading. Each step is simple. Gaps appear between the steps, when two suppliers each think the other is responsible." }} />
            <ReadingDiagram />
            <Rows fold="Who is responsible for each part" caption="Parts of an IoT system, what we can build and what comes from you or a partner" head={["Part", "What we can build", "What comes from you or a partner"]} rows={LAYERS} />
          </Section>

          <Section id="connectivity">
            <Header id="connectivity-heading" copy={{ kicker: "Connectivity", title: "Choosing the network for your devices", lead: "Distance, power, data volume and place decide this, not fashion. The choice affects battery life and running costs for years." }} />
            <Rows fold="Six network options compared" caption="Network options for connected devices" head={["Network", "Good fit when", "Watch out for"]} rows={NETWORKS} />
            <p className={note}>
              On top of the network, devices need a common language. Small devices often use <Ext href="https://mqtt.org/">MQTT</Ext>. AWS IoT Core{" "}
              <Ext href="https://docs.aws.amazon.com/iot/latest/developerguide/protocols.html">accepts MQTT, and HTTPS for sending only</Ext>. Azure IoT Hub{" "}
              <Ext href="https://learn.microsoft.com/en-us/azure/iot-hub/iot-hub-devguide-protocols">also accepts AMQP</Ext>. Older devices may need a
              gateway that translates.
            </p>
          </Section>

          <Section id="offline">
            <Header id="offline-heading" copy={{ kicker: "Edge and offline", title: "What happens when the connection drops?", lead: "Sooner or later, it will. Ask every supplier this question, because the answer shapes the whole system." }} />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {OFFLINE.map((q) => (
                <div key={q.title} className={`${s.cardBase} p-7`}>
                  <h3 className="text-lg font-medium tracking-tight">{q.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{q.text}</p>
                </div>
              ))}
            </div>
            <p className={note}>
              Some decisions should be made on site, close to the machine. This is called edge computing, and it helps when a
              reaction cannot wait or when sending everything is too expensive. Functions that protect people must never depend on
              an app or a cloud connection.
            </p>
            <InlineCta label={CTA_LABEL} text="Tell us where your devices are and what they measure. We will tell you which part we would test first." />
          </Section>

          <Section id="device-management">
            <Header id="device-management-heading" copy={{ kicker: "Device management", title: "Managing devices from the first start to the last", lead: "Ten devices can live in a spreadsheet. A thousand cannot. These five steps should be planned before the first device is shipped." }} />
            <ol className="mt-12 grid gap-x-10 gap-y-7 md:grid-cols-2">
              {LIFECYCLE.map((p, i) => (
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
              The platform needs updates too. AWS, for example, <Ext href="https://docs.aws.amazon.com/greengrass/v2/developerguide/what-is-iot-greengrass.html">ended support for version 1 of its
              Greengrass edge software on October 7, 2026</Ext>. A system that nobody maintains can stop working even if no device is broken.
            </p>
          </Section>

          <Section id="security">
            <Header id="security-heading" copy={{ kicker: "IoT security", title: "Security for every part, not only the cloud", lead: "No single product makes an IoT system secure. Each part needs its own protection, and no honest supplier will promise zero risk." }} />
            <Rows fold="Protection for each part" caption="Security measures for each part of an IoT system" head={["Part", "What we plan for", "Why it matters"]} rows={SECURITY} />
            <p className={note}>
              A useful reference is the list of <Ext href="https://pages.nist.gov/IoT-Device-Cybersecurity-Requirement-Catalogs/technical/">device security capabilities published by NIST</Ext>, the US
              standards institute. Very small devices cannot always support every measure. Then the gateway or network has to protect them.
            </p>
            <p className={note}>
              If you sell connected devices, security can also be a legal duty. California, for example, requires reasonable security
              features in connected devices sold there, and the EU has <A href="/mobile-app-development/embedded-software-development#updates">its own rules</A>. Ask a lawyer what applies to your product.
            </p>
          </Section>

          <Section id="use-cases">
            <Header id="use-cases-heading" copy={{ kicker: "Use cases", title: "Where connected devices pay off", lead: "A good first project has one clear reader for the data: someone who will act on it." }} />
            <Rows caption="Examples of IoT use cases, the data and what the software does with it" head={["Where", "What is measured", "What the software does"]} rows={USES} />
            <p className={note}>
              These are examples, not a list of past projects. For more on business cases, see{" "}
              <A href="/solutions/iot-solutions/">IoT solutions</A>. Predicting failures with{" "}
              <A href="/services/ai-application-development/">AI</A> needs a history of real failures, so it is rarely the first step.
            </p>
          </Section>

          <Section id="process">
            <Header id="process-heading" copy={{ kicker: "How we work", title: "Our IoT development process: from test to rollout", lead: "IoT gets expensive when problems are found after hundreds of devices are installed. So we start small, with real hardware." }} />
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
            <p className={note}>You do not need all of this for a first talk. The first line is enough.</p>
          </Section>

          <Section id="why-us">
            <Header id="why-us-heading" copy={{ kicker: "Why ClickMasters", title: "Why choose ClickMasters as your IoT development company", lead: "What you can hold us to." }} />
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
                <h2 id="estimate-heading" className={h2Class}>Request an IoT development quote</h2>
                <p className={s.lead}>
                  Describe the devices and the goal in a few sentences. We aim to reply within {REPLY_TIME_HOURS} hours with questions, then suggest a route and
                  prepare a free written quote with scope, milestones and an expected timeline.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">What affects your quote</h3>
                <Bullets items={SCOPE_DRIVERS} className="mt-3 text-sm text-white/65" />
                <p className="mt-6 text-sm text-white/60">Prefer another way to reach us? <A href="/contact">Contact us</A>.</p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm compact formId="iot_development_project" messageLabel="What do you want to connect?" messagePlaceholder="Which devices or machines, and what should happen with the data?" />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "IoT development FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related services" items={RELATED_SERVICES} />
              <LinkList title="Industries and guides" items={RELATED_GUIDES} />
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
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">Talk to us about your connected devices</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Tell us what you want to measure or control. We will tell you what we would test first, and what we need to prepare a
              quote.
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

// AR/VR development service page
// (/mobile-app-development/ar-vr-development), a child of the Mobile App
// Development pillar. Moved from /services/ar-vr-development (301 in
// next.config.ts). See docs/SEO-AR-VR-DEVELOPMENT-2026-12.md.
//
// Topic ownership:
// - this page: "AR/VR development services / company", augmented, virtual and
//              mixed reality apps, device and engine choice, 3D assets, testing.
// - /technologies/unity/: "Unity development company", engine-specific intent.
// - /mobile-app-development/mobile-development: general mobile apps.
// - /mobile-app-development/iot-development: connected devices and their data.
//
// Claims policy: company figures from lib/company.ts. There is NO published
// AR/VR project, headset list or partnership: the page says so. Do not name a
// headset as supported or tested without the owner's proof. No prices,
// durations, results or medical claims.
// Technical facts were checked on the linked official pages on 2026-12-30.
// Recheck twice a year: AR Foundation platform table, WebXR on iPhone, Quest
// frame-rate rule (VRC.Quest.Performance.1), HoloLens 2 support, Unity plan needed for Vision Pro.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Box, ChevronRight, FlaskConical, Glasses, Globe, GraduationCap, Layers, Plug, RefreshCw, Smartphone } from "lucide-react";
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

export const AR_VR_DEVELOPMENT_PATH = "/mobile-app-development/ar-vr-development";
const PILLAR_PATH = "/mobile-app-development";

const TITLE = "AR/VR Development Services for Business | ClickMasters";
const DESCRIPTION =
  "AR/VR development services for phones, web and headsets: product views, VR training, 3D assets and integrations. Get a free written quote.";
const H1 = "AR/VR Development Services for Business Applications";
const CTA_LABEL = "Discuss Your AR/VR Idea";
const LAST_UPDATED = "2026-12-30";

const TOC: TocItem[] = [
  { id: "overview", label: "The basics" },
  { id: "services", label: "Services" },
  { id: "use-cases", label: "Use cases" },
  { id: "devices", label: "Phone, web or headset" },
  { id: "how-it-works", label: "How it works" },
  { id: "tools", label: "Engines and toolkits" },
  { id: "assets", label: "3D models and speed" },
  { id: "comfort", label: "Comfort and safety" },
  { id: "integrations", label: "Integrations" },
  { id: "testing", label: "Testing and rollout" },
  { id: "process", label: "Process" },
  { id: "why-us", label: "Why ClickMasters" },
  { id: "estimate", label: "Request a quote" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Mobile App Development", path: PILLAR_PATH },
  { name: "AR/VR Development", path: AR_VR_DEVELOPMENT_PATH },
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

const SERVICES: { icon: typeof Box; title: string; text: string; link?: LinkItem }[] = [
  { icon: Smartphone, title: "Mobile AR apps", text: "Augmented reality app development for iPhone, iPad and Android: place a product in a room, recognize a printed image, or show steps on top of a machine. Built as a new app, or as a feature in one you have.", link: { label: "iOS development", href: "/mobile-app-development/ios-development" } },
  { icon: Globe, title: "WebAR and 3D on the web", text: "A 3D or AR view that opens from a link or QR code, with nothing to install. Good for product pages, packaging and events.", link: { label: "Web application development", href: "/web-development/web-application-development" } },
  { icon: Glasses, title: "VR and mixed reality apps", text: "Virtual reality app development for headsets, where people look around, move and use their hands or controllers. The headset model is agreed before design starts." },
  { icon: GraduationCap, title: "VR training and simulation", text: "Practice for tasks that are risky, rare or hard to set up. Each step can be checked, repeated and reported." },
  { icon: Box, title: "3D asset preparation", text: "Turning CAD files, scans or existing 3D models into versions light enough for a phone or headset." },
  { icon: Plug, title: "Backend and integrations", text: "Content management, accounts, results and links to your catalog, learning or maintenance system.", link: { label: "API development", href: "/web-development/api-development" } },
  { icon: FlaskConical, title: "Prototype and feasibility check", text: "One small scene on the real device. It shows whether tracking, comfort and image quality are good enough before you pay for the rest." },
  { icon: RefreshCw, title: "Updates and porting", text: "Moving an AR or VR app to a newer headset, engine version or phone system, or fixing speed and tracking problems." },
];

const TERMS: { term: string; name: string; text: string; example: string }[] = [
  { term: "AR", name: "Augmented reality", text: "You see the real place, with digital content added to it. Usually on a phone or tablet.", example: "A sofa shown in your own living room" },
  { term: "MR", name: "Mixed reality", text: "Digital objects react to the room: they stand on the table or hide behind a wall. Usually in a headset or glasses.", example: "A full-size machine on the empty factory floor" },
  { term: "VR", name: "Virtual reality", text: "The real place is replaced. You see and hear only the digital one.", example: "A fire drill in a building that does not exist" },
];

const USE_CASES: ReactNode[][] = [
  ["Product views and retail", "Customers place an item at real size, or change color and options", "Phone, web", "True size and color, fast loading, a clear way to buy"],
  ["Architecture and real estate", "Clients walk through a building before it exists, or see a design on the site", "VR headset, tablet", "How design files get in, and how quickly a change shows"],
  ["Industrial and workforce training", "Staff practice start-up, shutdown or emergencies, and make mistakes safely", "VR headset", "Correct steps from your experts, and a record of who passed"],
  ["Manufacturing and maintenance", "Instructions or part names appear on the equipment", "Tablet, headset", "Tracking near shiny metal, hands-free use, current documents"],
  ["Remote assistance", "An expert sees the technician’s camera view and draws on it", "Phone, tablet", "Signal on site, and what the camera may show"],
  ["Education", "Students explore a cell, an engine or a historic place in 3D", "Tablet, shared headsets", "A lesson plan, device sharing and accessible alternatives"],
  ["Healthcare visualization", "Anatomy or a device is shown in 3D for teaching or explanation", "Tablet, headset", "Expert review and privacy. We make no claims about medical results"],
  ["Virtual tours and demos", "Visitors see a site, or a product too large to ship", "Web, VR headset", "Easy to start for a first-time user"],
  ["Team collaboration", "People in different places look at the same 3D model", "Headset, with a desktop view", "Shared position, voice, and people without a headset"],
];

const ROUTES: ReactNode[][] = [
  ["Best for", "Repeat use, accurate placement, use without a signal", "Quick product views and campaigns", "Hands-free work with the room in view", "Full attention: training, simulation, walkthroughs"],
  ["What people need", "A supported phone or tablet", "A phone and a link. Features depend on the browser", "A headset or glasses you provide", "A headset you provide, and clear floor space or a chair"],
  ["Tracking and graphics", "Strongest tracking on a phone. The phone’s heat and battery set the limit", "Usually simpler scenes and fewer tracking features", "Understands the room. Battery and view differ by model", "Two images at a steady rate. Few outside distractions"],
  ["How you publish", "App Store, Google Play or private company distribution", "Your own website", "The headset’s store or your device management", "The headset’s store or your device management"],
  ["Main drawback", "People must install it", "Behaves differently on iPhone and Android", "Hardware cost and a smaller user group", "Users cannot see around them. Some feel unwell"],
];

const TRACKING: { title: string; text: ReactNode }[] = [
  { title: "Follow the phone", text: <>The software combines camera images with motion sensors, many times a second, to work out <Ext href="https://developers.google.com/ar/develop/fundamentals">where the phone is and where it points</Ext>.</> },
  { title: "Find surfaces", text: <>It looks for visible detail on floors, tables and walls. Google notes that <Ext href="https://developers.google.com/ar/develop/fundamentals">a plain white wall may not be detected</Ext>.</> },
  { title: "Fix the object in place", text: "The object is tied to a point in the room, called an anchor. The anchor is corrected as the phone learns more, which reduces drift." },
  { title: "Make it look right", text: <>Light and shadow are matched to the room. With depth data, a real chair can cover part of the object. On Android, <Ext href="https://developers.google.com/ar/develop/depth">only some devices support depth</Ext>.</> },
];

const PLACEMENT = [
  <><strong key="s" className="font-medium text-white/90">On a surface:</strong> the user taps the floor or table. Best for furniture and equipment</>,
  <><strong key="i" className="font-medium text-white/90">On an image:</strong> the app recognizes a label, poster or page. Best when the position must match something printed</>,
  <><strong key="o" className="font-medium text-white/90">On a known object:</strong> the app recognizes a product it was prepared for. Unity’s AR Foundation 6.3 lists this for iPhone, iPad and Vision Pro, but not for Android phones, Quest or Android XR</>,
  <><strong key="l" className="font-medium text-white/90">At a location:</strong> content is tied to a place outdoors. Google’s <Ext href="https://developers.google.com/ar/develop/geospatial">Geospatial API</Ext> compares the camera view with Street View data. Where that is missing it relies on GPS, so placement can be less exact</>,
];

const INPUTS: ReactNode[][] = [
  ["Touch", "Phone and tablet AR", "Everyone knows it. One hand is busy holding the device"],
  ["Controllers", "Training, precise actions", "Exact and with vibration. New users must learn the buttons"],
  ["Hands", "Short sessions, public demos", "Nothing to hold. Less exact, and hands must stay in view of the cameras"],
  ["Eyes and a pinch", "Headsets that track the eyes", "Little effort. Needs large targets and care with eye data"],
  ["Voice", "Gloves on, hands busy", "Quick for simple commands. Fails in loud places"],
];

const ENGINES: ReactNode[][] = [
  ["Often fits", "Phones and tablets, standalone headsets, one project for several devices", "High visual detail, large scenes, headsets connected to a strong PC"],
  ["Mobile AR", <>Through <Ext key="a" href="https://docs.unity3d.com/Packages/com.unity.xr.arfoundation@6.3/manual/index.html">AR Foundation</Ext>, which uses ARKit and ARCore</>, <>Has <Ext key="b" href="https://dev.epicgames.com/documentation/en-us/unreal-engine/developing-for-handheld-augmented-reality-experiences-in-unreal-engine">ARKit and ARCore support</Ext>, with differences between the two</>],
  ["Code", "C#", "C++ and visual scripting, called Blueprints"],
  ["Watch out for", <>Some platforms need more. Apple Vision Pro apps beyond simple windows need a <Ext key="c" href="https://docs.unity3d.com/6000.4/Documentation/Manual/xr-support-packages.html">paid Unity plan</Ext></>, "Its best effects may be too heavy for a phone or standalone headset"],
];

const AR_SDKS: ReactNode[][] = [
  ["Runs on", "iPhone and iPad. Vision Pro has its own version", "Android devices that Google has certified. Some features also on iOS", "Both, plus several headsets, from one Unity project"],
  ["Strong points", "Few device models to test. Tracks bodies and scanned objects. Room mesh on models with LiDAR", "Reaches many Android brands. Outdoor placement with Geospatial", "Shared code for scenes and interaction"],
  ["Limits", "Apple devices only", "Camera and depth quality differ by phone", <>Not every feature is <Ext key="p" href="https://docs.unity3d.com/Packages/com.unity.xr.arfoundation@6.3/manual/index.html">available on every platform</Ext></>],
  ["Choose it when", "Your users have iPhones, or AR is one screen in a native iOS app", "Your users have Android, or your company buys the devices", "You need iOS and Android with the same 3D experience"],
];

const VR_KINDS: ReactNode[][] = [
  ["Goal", "The person can do a task correctly afterward", "The person understands or enjoys a place or product"],
  ["Design", "Set steps, mistakes that have consequences, feedback", "Free movement, few rules"],
  ["What you measure", "Steps done, errors, time, need for help", "Visits, questions asked, decisions made"],
  ["Hardest part", "Getting the correct procedure from your experts and keeping it current", "Visual quality and easy movement for beginners"],
];

const ASSET_STEPS: { title: string; text: ReactNode }[] = [
  { title: "Collect", text: "CAD files, scans, photos or existing models, with the right to use them." },
  { title: "Simplify", text: "A CAD model of a pump can include every screw thread. A viewer sees none of that from six feet away. We remove hidden parts and reduce the shape." },
  { title: "Rebuild the look", text: "Fine detail moves from geometry into images on the surface. Colors are checked against the real product." },
  { title: "Export", text: <><Ext href="https://www.khronos.org/gltf/">glTF</Ext> is a common open format for web viewers, and many engines can import it, sometimes with an add-on. Apple’s built-in viewer, Quick Look, uses <Ext href="https://developer.apple.com/quick-look-gallery/">USDZ</Ext>. Many projects need both.</> },
  { title: "Test on the slowest device", text: "Speed, memory, heat and loading time are measured on the oldest device you want to support, not on a new one." },
];

const COMFORT = [
  "Move by teleport, or let people stay still and look around. Smooth movement with a stick is more likely to cause discomfort",
  "Keep the picture steady. Do not move the camera for the user",
  "Support sitting as well as standing",
  "Keep sessions short, with a clear way to stop",
  "Give text good size and contrast, add captions to speech, and never use color as the only signal",
  "Allow one-handed use, and offer a version without a headset for people who cannot wear one",
  "Agree who is nearby, how the floor is kept clear and how shared headsets are cleaned",
];

const INTEGRATIONS: ReactNode[][] = [
  ["Product catalog or store", "Sizes, options, stock, the correct 3D file", "Showing a variant you no longer sell"],
  ["Learning system (LMS)", <>Who trained, on what, and the result, often through <Ext key="x" href="https://xapi.com/scorm-vs-the-experience-api-xapi/">SCORM or xAPI</Ext></>, "Headsets shared without a sign-in, so results have no name"],
  ["Maintenance or ERP system", "Work orders, part numbers, instructions", "Old instructions stored on the device"],
  [<A key="i" href="/mobile-app-development/iot-development">Connected equipment</A>, "Live values next to the machine", "An old reading that looks current. Show the time"],
  ["Company sign-in", "The same accounts and permissions as your other tools", "Typing a long password in a headset. Use a code or a phone"],
];

const TESTS: ReactNode[][] = [
  ["In the editor or a simulator", "Logic, menus, data, saved results", "Comfort, real tracking, heat"],
  ["On every target device", "Frame rate, memory, loading, battery, controls", "How it behaves in your building"],
  ["In real places", "Poor light, shiny floors, crowds, weak Wi-Fi", "Problems of first-time users"],
  ["With real users", "Whether they understand it, feel well and finish the task", "Rare technical faults"],
];

const STAGES: { title: string; text: string; get: string }[] = [
  { title: "Goal and users", text: "What should be better afterward, who uses it, where, and on which device.", get: "A written scope, and an honest view on whether AR or VR is needed" },
  { title: "Concept and storyboard", text: "The main steps drawn as simple scenes, before any 3D work.", get: "A storyboard your experts can correct" },
  { title: "Prototype on the device", text: "One scene with simple shapes. It tests the riskiest point, often tracking or comfort.", get: "Something to try on, and a decision to go on, change or stop" },
  { title: "3D assets and design", text: "Models, sound, interaction and text, with one finished sample approved first.", get: "An approved sample that sets the quality level" },
  { title: "Development in milestones", text: "Scenes, backend and integrations, delivered as versions you can install.", get: "Working versions with notes" },
  { title: "Pilot and rollout", text: "A small group first, then stores or managed headsets, with training for the person in charge.", get: "Source code, project files, setup guide and an update plan" },
];

const READY = [
  "What people should be able to do, see or decide afterward",
  "Who will use it, how many, and where",
  "Devices you already own, or plan to buy",
  "3D models, CAD files or good photos, if you have them",
  "Systems it must connect to",
  "An expert on your side who can confirm the content",
];

const WHY_US: { title: string; text: ReactNode }[] = [
  { title: "The cheaper option first", text: "If a video, a 3D view on your website or a normal app would do the job, we say so before you pay for AR or VR." },
  { title: "Honest about proof", text: <>We have not published an AR or VR case study yet. Our published <A href="/case-studies">case studies</A> cover other kinds of software. Ask what we can show you that is close to your idea, and which headsets we would need to test first.</> },
  { title: "The parts around the scene", text: "Accounts, content updates, results and reports are normal software. The same company can build these, the mobile app and the API." },
  { title: "You own the work", text: "IP is assigned to you on payment. Before we start, we write down which project files and editable 3D models you receive. Bought assets, plug-ins and the engine keep their own licenses." },
  { title: "One step at a time", text: "The prototype comes with a decision point. You can stop there with what you have learned." },
  { title: `Software since ${FOUNDED_YEAR}`, text: <>{PROJECTS_LABEL} software projects of all kinds for {CLIENTS_LABEL} clients. We sign an NDA if you need one, and our <A href="/about/security">security practices</A> are public.</> },
];

const SCOPE_DRIVERS = [
  "Phone, web or headset, and how many device types",
  "How many 3D models, and what state they are in",
  "Number of scenes and how much people can do in them",
  "One user, or several in the same space",
  "Links to other systems, accounts and reports",
  "Rollout: public stores or your own managed headsets",
];

const FAQS = [
  { question: "What do AR/VR development services include?", answer: "Choosing the device and tools, designing the experience, preparing 3D models, programming, connecting it to your systems, testing on real devices and publishing. You can also order one part, such as a prototype or an update to an existing app." },
  { question: "Should we choose AR or VR?", answer: "Choose AR when the real place matters, such as a product in a room or steps on a machine. Choose VR when the real place is dangerous, far away or not built yet. If people only need to look at an object from all sides, a 3D view on a web page may be enough." },
  { question: "How much does AR/VR development cost?", answer: "The number of 3D models, the devices and the amount of interaction matter most. A small prototype helps you limit the risk before a larger decision. [Contact us](/contact) for a free written quote." },
  { question: "How long does it take to build an AR or VR app?", answer: "It depends on the scenes, 3D models and integrations. Allow time for your experts to check the content. Your quote includes milestones and an expected timeline." },
  { question: "Which headsets can you build for?", answer: "Tell us the exact model, or the job it must do. We confirm what the headset and engine support, what we have to test, and which devices are needed, before you commit. We do not publish a list of supported headsets, because features differ by model and software version. New types also appear: [Android XR](https://developer.android.com/develop/xr) now covers headsets, wired glasses and lighter smart glasses." },
  { question: "Do we have to buy headsets before we start?", answer: "Not for the first talks or the storyboard. For the prototype, both sides need the same model. We agree who buys the devices, how many, and who keeps them. Do not place a large order until real users have tested the prototype." },
  { question: "Can one app run on every phone and headset?", answer: "Much of the code can be shared, but not all. Controls, screen, speed and tracking features differ. Each device you add needs its own testing and usually some of its own design." },
  { question: "Can you use our CAD files or 3D models?", answer: "Usually, but rarely without changes. CAD files are made for production and are often far too detailed for a phone or headset. Send one typical file, and we will check what it needs." },
  { question: "Does VR training work better than classroom training?", answer: "It depends on the task. VR is useful when practice is dangerous, rare or expensive to set up. For facts and rules, a normal course is often enough. Measure it: compare a small VR group with your current training before you roll it out. VR may not replace hands-on practice that a law or standard requires." },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Mobile app development for iOS and Android", href: "/mobile-app-development/mobile-development" },
  { label: "Android app development", href: "/mobile-app-development/android-development" },
  { label: "Cross-platform app development", href: "/mobile-app-development/cross-platform-development" },
  { label: "Unity development", href: "/technologies/unity" },
  { label: "UI/UX design", href: "/services/ui-ux-design" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "AR and VR in mobile apps: a technical guide", href: "/blogs/ar-vr-in-mobile-apps" },
  { label: "MVP development: test an idea first", href: "/software-development/mvp-development" },
  { label: "QA and software testing", href: "/services/qa-software-testing" },
  { label: "Software for manufacturing", href: "/industries/manufacturing" },
  { label: "Software for healthcare", href: "/industries/healthcare" },
  { label: "Custom application development", href: "/services/custom-application-development" },
  { label: "Software maintenance and support", href: "/software-development/software-maintenance-support" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const arVrDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(AR_VR_DEVELOPMENT_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(AR_VR_DEVELOPMENT_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(AR_VR_DEVELOPMENT_PATH);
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
        name: "AR/VR Development",
        serviceType: "AR/VR development",
        description: "Development of augmented reality, virtual reality and mixed reality applications for phones, web browsers and headsets, including 3D asset preparation and system integration.",
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "AR/VR development services",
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

/** From the real room to a fully digital one. */
function SpectrumFigure() {
  return (
    <figure className="mt-10">
      <ol className="grid gap-3 md:grid-cols-3">
        {TERMS.map((t, i) => (
          <li key={t.term} className={`rounded-2xl border p-6 ${["border-white/15 bg-white/[0.02]", "border-cyan-300/25 bg-cyan-400/[0.05]", "border-cyan-300/45 bg-cyan-400/[0.12]"][i]}`}>
            <h3 className="text-lg font-medium tracking-tight"><span className="text-cyan-200">{t.term}</span> {t.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/70">{t.text}</p>
            <p className="mt-3 text-sm text-cyan-100/80">{t.example}</p>
          </li>
        ))}
      </ol>
      <div aria-hidden="true" className="mt-4 hidden items-center gap-4 text-xs text-white/60 md:flex">
        <span>Real surroundings</span>
        <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-cyan-300/60" />
        <span>Fully digital</span>
      </div>
      <figcaption className="mt-3 text-sm text-white/60">XR, or extended reality, is the umbrella word for all three.</figcaption>
    </figure>
  );
}

/** What happens between a click in the content system and a result in a report. */
function SystemFigure() {
  const parts: [string, string][] = [
    ["Your systems", "Catalog, learning system, work orders"],
    ["API and content store", "Checks who is asking, sends the right model version"],
    ["AR or VR app", "Shows the scene, and keeps working when the signal drops"],
    ["Results", "Finished steps, choices and errors go back to your reports"],
  ];
  return (
    <figure className="mt-10">
      <ol className="grid gap-3 md:grid-cols-4">
        {parts.map(([title, text], i) => (
          <li key={title} className={`relative rounded-xl border px-4 py-4 ${i === 2 ? "border-cyan-300/40 bg-cyan-400/[0.07]" : "border-white/15 bg-white/[0.02]"}`}>
            <span className="font-mono text-xs text-cyan-200">{i + 1}</span>
            <span className="mt-1 block text-sm font-medium text-white/90">{title}</span>
            <span className="mt-1 block text-sm leading-relaxed text-white/65">{text}</span>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-sm text-white/60">A typical setup. A simple product viewer may need only a 3D file on your website.</figcaption>
    </figure>
  );
}

/** Numbered steps. `as` keeps the heading order: h3 directly under a section, h4 under an h3. */
function Steps({ items, as: Title = "h4" }: { items: { title: string; text: ReactNode }[]; as?: "h3" | "h4" }) {
  return (
    <ol className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-2">
      {items.map((p, i) => (
        <li key={p.title} className="flex gap-4 border-t border-white/10 pt-4">
          <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <Title className="font-medium text-white/90">{p.title}</Title>
            <p className="mt-1 text-sm leading-relaxed text-white/65">{p.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

const h3 = "mt-14 text-xl font-medium tracking-tight";
const para = "mt-3 max-w-3xl text-base leading-relaxed text-white/65";
const strong = "font-medium text-white/90";

export function ArVrDevelopmentPage() {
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
              <p className={s.eyebrow}>Augmented, virtual and mixed reality</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">{H1}</h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                We develop AR and VR software for work: products shown in a customer’s room, safe practice for risky tasks, and
                buildings you can walk through before they exist. We start with the goal and the device, and test one small scene
                before you commit to the full app.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
                <a href="#estimate" className={s.ctaPrimary}>
                  {CTA_LABEL}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#devices" className={s.ctaSecondary}>Compare Your Options</a>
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
            <HeroFormCard formId="ar_vr_hero" title="Tell us about your idea" messageLabel="What should people see or do?" messagePlaceholder="Who will use it, where, and on a phone, web page or headset if you know" />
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
            <Header id="overview-heading" copy={{ kicker: "The basics", title: "What is AR/VR development?", lead: "AR/VR development means building software that shows digital 3D content in the space around a person. It joins app development with 3D design, motion tracking and testing on real devices." }} />
            <SpectrumFigure />
            <p className={note}>
              The words overlap in daily use, and some headsets can do both VR and mixed reality. The difference still matters for
              your project: it decides whether people can see where they walk, which device they need and how the content is made.
            </p>
          </Section>

          <Section id="services">
            <Header id="services-heading" copy={{ kicker: "What we offer", title: "Our AR/VR development services", lead: "Order a complete app or one part of it. We build business applications, not entertainment games." }} />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2">
              {SERVICES.map((x) => {
                const Icon = x.icon;
                return (
                  <li key={x.title} className={`${s.cardBase} flex gap-4 p-6`}>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-sky-500/20 to-cyan-400/5 text-cyan-300">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-medium tracking-tight">{x.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/65">{x.text}</p>
                      {x.link && <p className="mt-3 text-sm"><A href={x.link.href}>{x.link.label}</A></p>}
                    </div>
                  </li>
                );
              })}
            </ul>
            <p className={note}>
              Your quote says which of these parts we do for your device and engine. If a part needs another specialist, such as
              film-quality animation, we tell you before you commit.
            </p>
          </Section>

          <Section id="use-cases">
            <Header id="use-cases-heading" copy={{ kicker: "Business use", title: "Where AR and VR help a business", lead: "AR and VR help most when something is too big, too far away, too dangerous or not built yet. These are typical examples, not a list of past projects." }} />
            <Rows fold="Nine use cases compared" caption="Business use cases for AR and VR" head={["Use case", "What people do", "Typical device", "What decides success"]} rows={USE_CASES} first="md:w-1/5" />
            <div className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-6 md:p-7">
              <h3 className="text-lg font-medium tracking-tight">When you do not need AR or VR</h3>
              <Bullets
                items={[
                  "People only need to see the product from all sides. A 3D view on your web page does that",
                  "The process changes every few weeks. Updating scenes would cost more than it helps",
                  "The task is reading, forms or numbers. A normal screen is faster",
                  "Nobody will charge, clean and update the headsets",
                ]}
                className="mt-4 max-w-3xl text-base text-white/70"
              />
            </div>
          </Section>

          <Section id="devices">
            <Header id="devices-heading" copy={{ kicker: "The first decision", title: "Phone, web or headset?", lead: "Choose the device before the technology. It sets who can take part, what they can do and how you publish." }} />
            <Rows fold="The four routes compared" caption="Mobile AR, WebAR, mixed reality and VR compared" head={["Question", "AR app on a phone", "WebAR", "Mixed reality headset", "VR headset"]} rows={ROUTES} first="md:w-[13%]" />
            <h3 className={h3}>AR app or WebAR?</h3>
            <p className={para}>
              WebAR wins when people will use it once and would never install an app. An AR app wins when they return, work without a
              signal or need exact placement. A web page can open the phone’s own viewer: <Ext href="https://developer.apple.com/quick-look-gallery/">Quick Look</Ext> on iPhone and iPad, <Ext href="https://developers.google.com/ar/develop/scene-viewer">Scene Viewer</Ext> on many
              Android phones. These show one object well, but your own steps and logic are limited.
            </p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/65">
              For more freedom there is <Ext href="https://developer.mozilla.org/en-US/docs/Web/API/WebXR_Device_API">WebXR</Ext>, a browser standard for AR and VR. It is not supported everywhere. In December 2026, <Ext href="https://developer.mozilla.org/en-US/docs/Web/API/XRSystem">MDN’s
              browser table</Ext> lists it for Chrome, Edge, Samsung Internet and the Meta Quest browser, but not for Safari on iPhone or for Firefox. Other WebAR tools avoid WebXR by doing
              their own tracking in the page, so quality has to be tested on your customers’ phones.
            </p>
            <h3 className={h3}>VR training or a virtual tour?</h3>
            <p className={para}>Both put people inside a digital place, but they are different products. Decide which one you need before you ask for quotes.</p>
            <Rows fold="Training and tours compared" caption="VR training compared with an interactive virtual environment" head={["Question", "VR training", "Interactive virtual environment"]} rows={VR_KINDS} first="md:w-1/5" />
            <InlineCta label={CTA_LABEL} text="Not sure which route fits? Tell us who will use it and where. We will suggest a device, or tell you if a simpler tool is enough." />
          </Section>

          <Section id="how-it-works">
            <Header id="how-it-works-heading" copy={{ kicker: "How it works", title: "How AR tracking and VR headsets work", lead: "You do not need the mathematics. But knowing what the device can and cannot see explains most problems in AR and VR projects." }} />
            <h3 className={h3}>How a phone places an object in your room</h3>
            <Steps items={TRACKING} />
            <p className={note}>
              Dim light, shiny floors, blank walls and moving crowds make this harder.
            </p>
            <h3 className={h3}>Four ways to place AR content</h3>
            <ul className="mt-4 grid max-w-3xl gap-3 text-base leading-relaxed text-white/65">
              {PLACEMENT.map((x, i) => <li key={i} className="border-l border-cyan-300/30 pl-4">{x}</li>)}
            </ul>
            <h3 className={h3}>How a VR headset keeps the world in place</h3>
            <p className={para}>
              The headset follows the position of the head and hands, usually with its own cameras and motion sensors. It then draws
              two images, one for each eye, again and again. If you lean forward, the picture must follow at once. If it is late or
              uneven, the world seems to swim, and people can feel sick. So speed affects comfort in VR, and it cannot wait until the end.
            </p>
            <h3 className={h3}>Hands, controllers or touch?</h3>
            <Rows fold="Five ways to interact" caption="Ways to interact in AR and VR" head={["Input", "Good for", "Keep in mind"]} rows={INPUTS} first="md:w-1/5" />
          </Section>

          <Section id="tools">
            <Header id="tools-heading" copy={{ kicker: "Technology choices", title: "Unity or Unreal, ARKit or ARCore?", lead: "There is no best tool for every project. The device, the look you need and who will maintain the app decide." }} />
            <h3 className={h3}>Unity vs. Unreal Engine</h3>
            <p className={para}>An engine draws the 3D scene and handles movement, sound and input. These are the two best-known choices.</p>
            <Rows fold="Unity and Unreal compared" caption="Unity and Unreal Engine compared for AR and VR" head={["Question", "Unity", "Unreal Engine"]} rows={ENGINES} first="md:w-1/6" />
            <p className={note}>
              If you have already decided on Unity, see our <A href="/technologies/unity">Unity development</A> page. A small AR feature in an existing app
              often needs no engine at all.
            </p>
            <h3 className={h3}>ARKit vs. ARCore vs. AR Foundation</h3>
            <p className={para}>
              ARKit is Apple’s toolkit for AR, and ARCore is Google’s. AR Foundation is a Unity package that sits on top of both.
            </p>
            <Rows fold="Three AR toolkits compared" caption="ARKit, ARCore and AR Foundation compared" head={["Question", "ARKit", "ARCore", "AR Foundation (Unity)"]} rows={AR_SDKS} first="md:w-[14%]" />
            <p className={note}>
              <strong className={strong}>What “not every feature” means.</strong> In Unity’s own table for version 6.3, plane detection is listed for iOS, Android, Meta Quest and
              Vision Pro. Image tracking is not listed for Quest or Android XR, and body tracking only for iOS. Even a listed feature can depend on the
              phone model. We check the features you need against that table before the design starts.
            </p>
            <h3 className={h3}>What OpenXR does, and what it does not</h3>
            <p className={para}>
              <Ext href="https://www.khronos.org/openxr/">OpenXR</Ext> is an open standard that lets one app talk to headsets from different makers in the same way. It saves
              work when you add or replace a headset. It does not make headsets equal: extra features come through optional extensions, and
              each model has its own controllers, speed and store rules.
            </p>
          </Section>

          <Section id="assets">
            <Header id="assets-heading" copy={{ kicker: "3D content and speed", title: "3D models that run smoothly on your device", lead: "3D content is often the largest part of the work. Heavy models are also a common reason for a slow app." }} />
            <Steps as="h3" items={ASSET_STEPS} />
            <div className="mt-10 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-6 md:p-7">
              <h3 className="text-lg font-medium tracking-tight">Why every model has a budget</h3>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/70">
                Meta’s store rules ask Quest apps to draw <Ext href="https://developers.meta.com/vr/resources/vrc-quest-performance-1/">at least 60 images per second, and recommend 72 or more</Ext>. At
                72, there are about 14 milliseconds to draw each one, for both eyes. So we agree limits for detail, textures and light at the start, and measure them in every version. If a scene is
                too heavy, we simplify the scene, not the frame rate.
              </p>
            </div>
          </Section>

          <Section id="comfort">
            <Header id="comfort-heading" copy={{ kicker: "Comfort and safety", title: "Comfort, safety, privacy and accessibility", lead: "An app that makes people dizzy, or that some staff cannot use, will not be used for long. These points belong in the first design." }} />
            <Bullets items={COMFORT} className="mt-8 max-w-3xl text-base text-white/65" />
            <p className={note}>
              Meta’s <Ext href="https://developers.meta.com/vr/resources/locomotion-comfort-usability/">guide to movement in VR</Ext> explains the causes of discomfort. The W3C lists <Ext href="https://www.w3.org/TR/xaur/">accessibility needs for XR</Ext>. Neither can
              promise that every person feels well, so test with a mixed group.
            </p>
            <p className={note}>
              <strong className={strong}>Privacy.</strong> AR devices use cameras, and some headsets also follow hands and eyes or map the room. Decide what is stored, for how long, and
              who can see it. We suggest keeping as little as possible, and telling staff and visitors what is recorded. Ask your lawyer which rules apply to you.
            </p>
          </Section>

          <Section id="integrations">
            <Header id="integrations-heading" copy={{ kicker: "Your systems", title: "Connecting AR and VR to your existing systems", lead: "If content sits inside the app, every new product or changed instruction needs a new version. A connection to your systems avoids that." }} />
            <SystemFigure />
            <Rows fold="Five connections and their risks" caption="Common integrations for AR and VR apps" head={["System", "What moves", "A common mistake"]} rows={INTEGRATIONS} first="md:w-1/4" />
          </Section>

          <Section id="testing">
            <Header id="testing-heading" copy={{ kicker: "Testing and rollout", title: "Testing on real devices, then rolling out", lead: "A scene that runs well on a developer’s computer can still fail in a warehouse. Each kind of test finds something different." }} />
            <Rows fold="Four kinds of tests" caption="How AR and VR apps are tested" head={["Where", "What it checks", "What it can miss"]} rows={TESTS} first="md:w-1/4" />
            <h3 className={h3}>Plan for the life of the device</h3>
            <p className={para}>
              A headset model can lose support before your software is out of date. Microsoft, for example, has shipped its <Ext href="https://learn.microsoft.com/en-us/hololens/hololens-release-notes">last feature release for HoloLens 2</Ext>, with
              security updates through December 2027. Meta <Ext href="https://arborxr.com/blog/a-practical-guide-to-the-meta-hms-changes-for-xr-teams">stopped selling business versions of its Quest headsets</Ext>{" "}
              in February 2026, and says it will support its headset management service until January 2030. Before you buy, check how long the maker will support the model, how many headsets
              you can manage from one place, and who updates them. Keeping your content and business rules outside the headset app makes a later change cheaper.
            </p>
          </Section>

          <Section id="process">
            <Header id="process-heading" copy={{ kicker: "How we work", title: "Our process, from concept to rollout", lead: "A storyboard cannot tell you how a scene feels. So you try a small version on the device before most of the money is spent." }} />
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
            <h3 className={h3}>What helps us start</h3>
            <Bullets items={READY} className="mt-4 max-w-3xl text-base text-white/65" />
            <p className={note}>The first two lines are enough for a first talk.</p>
          </Section>

          <Section id="why-us">
            <Header id="why-us-heading" copy={{ kicker: "Why ClickMasters", title: "Why choose ClickMasters as your AR/VR development company", lead: "What you can expect from us, and what we do not claim." }} />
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
                <h2 id="estimate-heading" className={h2Class}>Request an AR/VR development quote</h2>
                <p className={s.lead}>
                  Describe the idea, the users and the place in a few sentences. We aim to reply within {REPLY_TIME_HOURS} hours with questions, then suggest a route and
                  prepare a free written quote with scope, milestones and an expected timeline.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">What affects your quote</h3>
                <Bullets items={SCOPE_DRIVERS} className="mt-3 text-sm text-white/65" />
                <p className="mt-6 text-sm text-white/60">Prefer another way to reach us? <A href="/contact">Contact us</A>.</p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm compact formId="ar_vr_project" messageLabel="What should people see or do?" messagePlaceholder="Who will use it, where, and on a phone, web page or headset if you know" />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "AR/VR development FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Mobile, engine and design" items={RELATED_SERVICES} />
              <LinkList title="Planning and support" items={RELATED_GUIDES} />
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
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">Tell us what people should see, learn or decide</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Send the goal, the users and the place where they will use it. We will tell you whether AR or VR fits, which device
              we would test first, and what we need for a quote.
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

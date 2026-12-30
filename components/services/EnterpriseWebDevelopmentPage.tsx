// Enterprise Web Development service page
// (/web-development/enterprise-web-development). Supporting page of the Web
// Development pillar; moved from /services/enterprise-application-development
// (301 in next.config.ts). See docs/SEO-ENTERPRISE-WEB-DEVELOPMENT-2026-12.md.
//
// Keyword ownership:
// - this page: "enterprise web development" (+ enterprise web application
//              development, enterprise web portal / intranet development).
//              Angle: browser-based platforms used by several departments,
//              regions or partner companies, and what IT must approve.
// - /software-development/enterprise-software-development: "enterprise software
//   development", the whole program: ERP, systems of record, data migration.
// - /web-development/web-application-development: one application for one team.
//
// Claims policy: company figures from lib/company.ts; commitments from
// content/about.ts only; no prices, durations, SLA or certification claims;
// case-study facts from content/case-studies.ts, without result figures.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Files,
  Globe,
  LayoutDashboard,
  RefreshCw,
  ShieldCheck,
  Users,
  Workflow,
} from "lucide-react";
import { canonicalUrl } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { PILLARS } from "@/lib/pillars";
import { CLIENTS_LABEL, FOUNDED_YEAR, PROJECTS_LABEL, REPLY_TIME_HOURS } from "@/lib/company";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ContactForm } from "@/app/contact/contact-form";
import { OnThisPage, type TocItem } from "./OnThisPage";
import { Header as SectionHeader, InlineCta, Section, Table, h2Class, rowHead, td, wrap } from "./ServicePageParts";
import { A, Bullets, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const ENTERPRISE_WEB_PATH = "/web-development/enterprise-web-development";
const PILLAR_PATH = "/web-development";
const ENTERPRISE_SOFTWARE_PATH = "/software-development/enterprise-software-development";
const WEB_APPLICATION_PATH = "/web-development/web-application-development";
const API_PATH = "/web-development/api-development";
const MODERNIZATION_PATH = "/services/legacy-software-modernization/";
const CMS_PATH = "/services/cms-development/";

const TITLE = "Enterprise Web Development Services | ClickMasters";
const DESCRIPTION =
  "Enterprise web development for US organizations: portals, intranets and web platforms with single sign-on, role-based access, audit logs and integrations.";
const H1 = "Enterprise Web Development Services";
const CTA_LABEL = "Discuss Your Enterprise Project";
const LAST_UPDATED = "2026-12-28";

const TOC: TocItem[] = [
  { id: "what-is", label: "What it is" },
  { id: "services", label: "What we build" },
  { id: "identity", label: "Sign-in and access" },
  { id: "architecture", label: "Architecture" },
  { id: "integration", label: "Integration" },
  { id: "security", label: "Security and audit" },
  { id: "accessibility", label: "Accessibility and usability" },
  { id: "replacement", label: "Replacing old tools" },
  { id: "process", label: "Process" },
  { id: "decide", label: "Buy, extend or build" },
  { id: "work", label: "Project evidence" },
  { id: "why-us", label: "Why ClickMasters" },
  { id: "estimate", label: "Start a project" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Web Development", path: PILLAR_PATH },
  { name: "Enterprise Web Development", path: ENTERPRISE_WEB_PATH },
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

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const DIFFERENCES: { topic: string; team: string; enterprise: string }[] = [
  { topic: "Who signs in", team: "One main group of users, with app accounts or single sign-on", enterprise: "Employees, contractors and partners through the company identity provider" },
  { topic: "Permissions", team: "A small set of roles", enterprise: "Roles by department, region and record, with approvals for sensitive changes" },
  { topic: "Data", team: "The app owns its data", enterprise: "Several systems own parts of it, and the owner of each field must be agreed" },
  { topic: "Changes", team: "Released when ready", enterprise: "Released with notice, a record of what changed and a way back" },
  { topic: "Sign-off", team: "One business owner", enterprise: "Business owner, IT, security and sometimes legal or compliance" },
];

const SERVICES: { icon: typeof Globe; title: string; body: ReactNode; deliverables: string[] }[] = [
  {
    icon: Users,
    title: "Employee portals and intranets",
    body: (
      <>
        One place for requests, policies, forms and company news, showing each person what applies to
        their role and location. See also our <A href="/solutions/employee-portal/">employee portal solution</A>.
      </>
    ),
    deliverables: ["Role-based home pages and search", "Request forms with approval steps", "Content ownership and review dates"],
  },
  {
    icon: Building2,
    title: "Customer, vendor and partner portals",
    body: (
      <>
        Outside companies get controlled access to their own orders, documents and cases, and manage
        their own users. Related: <A href="/solutions/customer-portal/">customer portals</A> and{" "}
        <A href="/solutions/vendor-portal/">vendor portals</A>. Our guide shows{" "}
        <A href="/blogs/enterprise-web-portal-development">how to plan portal roles and workflows</A>.
      </>
    ),
    deliverables: ["Separate access for each company", "Delegated user administration", "Status views fed from your core systems"],
  },
  {
    icon: Workflow,
    title: "Workflow and approval platforms",
    body: "Requests that now move by email and spreadsheet become tracked steps with an owner, a due date and a history. Rules live in one place, so a policy change does not need ten edits.",
    deliverables: ["Process map agreed with each department", "Routing, reminders and stand-ins", "Exportable decision history"],
  },
  {
    icon: LayoutDashboard,
    title: "Operations dashboards and admin tools",
    body: "Screens for the people who use them all day: fast tables, saved filters, bulk actions and keyboard support, with figures that match the source systems.",
    deliverables: ["Agreed definition for each figure", "Drill-down from totals to records", "Access limited by role and region"],
  },
  {
    icon: Files,
    title: "Multi-site content platforms",
    body: (
      <>
        Many brands, regions or departments publishing from shared components, with local editors and
        central control. <A href={CMS_PATH}>CMS development</A> covers the platform choice.
      </>
    ),
    deliverables: ["Shared design system", "Editor, reviewer and publisher roles", "Translation and regional content rules"],
  },
  {
    icon: RefreshCw,
    title: "Replacing legacy web tools",
    body: (
      <>
        Older internal applications are moved one process at a time, while people keep working. Large
        back-office programs belong with <A href={MODERNIZATION_PATH}>legacy software modernization</A>.
      </>
    ),
    deliverables: ["Inventory of tools, users and data", "Order of replacement by risk and value", "Plan for switching off each old tool"],
  },
];

const IDENTITY: { part: string; does: ReactNode; decide: string }[] = [
  { part: "Single sign-on", does: <>People sign in with your identity provider, such as Microsoft Entra ID or Okta, through SAML 2.0 or <Ext href="https://openid.net/specs/openid-connect-core-1_0.html">OpenID Connect</Ext>.</>, decide: "Whether outside partners use their own provider or guest accounts in yours" },
  { part: "Joiners, movers and leavers", does: <><Ext href="https://www.rfc-editor.org/rfc/rfc7644">SCIM</Ext> creates, updates and disables accounts when your directory changes. With single sign-on alone, disabling someone in your directory blocks new sign-ins, but their account and any open session can remain in the application. We design the application to end those sessions too.</>, decide: "Which directory groups map to which roles" },
  { part: "Roles and record rules", does: "The server checks the role and the record on every request: a regional manager can open their own region, not only see fewer buttons.", decide: "Who may approve, and who may never approve their own request" },
  { part: "Stronger checks for risky actions", does: "Changing bank details or exporting personal data can ask for a fresh sign-in or a second approver.", decide: "Which actions count as risky" },
  { part: "Administrator access", does: "Admin rights are separate, limited and logged, including ours during the project.", decide: "Who reviews access, and how often" },
];

const ARCHITECTURE: { choice: string; fits: string; watch: string }[] = [
  { choice: "One application with clear modules", fits: "Most portals and internal platforms, and teams that release together", watch: "Boundaries between modules need rules, or it becomes hard to change" },
  { choice: "Several services behind one interface", fits: "Parts that must scale, release or be owned separately", watch: "More to run and monitor; failures between services must be planned for" },
  { choice: "Separate frontends in one shell", fits: "Many teams shipping screens to the same portal", watch: "Shared design system and versions, or users see several different products" },
  { choice: "Extending a platform you already license", fits: "Needs close to what SharePoint, ServiceNow or Salesforce already does", watch: "Licenses for occasional users, and limits you cannot change" },
];

const INTEGRATIONS: { system: string; exchange: string; plan: string }[] = [
  { system: "ERP and finance", exchange: "Orders, invoices, cost centers, suppliers", plan: "Which system owns each field, and what happens during month-end close" },
  { system: "HR system", exchange: "People, managers, locations, employment status", plan: "How quickly a leaver must lose access" },
  { system: "CRM", exchange: "Accounts, contacts, cases", plan: "Duplicate rules and consent flags" },
  { system: "Document storage", exchange: "Contracts, policies, signed forms", plan: "Whether permissions follow the document or the portal" },
  { system: "Data warehouse and BI", exchange: "Events and reporting tables", plan: "One agreed definition for each figure" },
  { system: "Older internal systems", exchange: "Files or database views when there is no API", plan: "Reconciliation, and a date to retire the workaround" },
];

const SECURITY: { area: string; practice: ReactNode }[] = [
  { area: "Company separation", practice: <>In a partner platform, each query is limited to the user&apos;s own company, and tests try to open another company&apos;s records. See <A href="/resources/architecture/multi-tenant-saas-architecture/">multi-tenant architecture</A>.</> },
  { area: "Requirements you can test", practice: "Security needs are written as checks before the build, so your security team can review them early instead of the week before launch." },
  { area: "Audit log", practice: "Who did what, to which record, when, and the value before and after. Logs are kept apart from the data they describe and are hard to alter." },
  { area: "Data handling", practice: "Encryption in transit and at rest, only the personal data each feature needs, and retention rules that delete on schedule." },
  { area: "Code and dependencies", practice: "Dependency, static and secret scanning run before code is merged, and every change is reviewed." },
  { area: "Environments", practice: "Development, test and production are kept apart, and production data is not copied to developer machines." },
  { area: "Recovery", practice: "Backups, a restore test and agreed targets for how much data and time you can afford to lose." },
];

const USABILITY = [
  "Full keyboard use, visible focus and correct labels for screen readers",
  "Enough contrast, and no meaning carried by color alone",
  "Tables that stay usable with thousands of rows",
  "Saved filters, bulk actions and sensible defaults for daily users",
  "Plain guidance for people who visit twice a year",
  "Automated accessibility checks, plus manual tests of the main tasks",
];

const REPLACEMENT: { title: string; text: string }[] = [
  { title: "List what exists", text: "Every tool, its owner, its users, the data it holds and what would break without it. This step can reveal unused tools and hidden dependencies." },
  { title: "Pick a first process", text: "Useful enough to matter, small enough to finish. It proves sign-in, permissions and integration before bigger moves." },
  { title: "Run side by side", text: "Old and new run together for an agreed period, and records are compared so differences are found by us, not by finance." },
  { title: "Move the next group", text: "Departments switch in turn, with training material written for their tasks and a named contact for questions." },
  { title: "Switch the old tool off", text: "Data is archived, links are redirected and licenses are cancelled. Skip this step and you are left running two systems." },
];

const PROCESS: { title: string; text: string }[] = [
  { title: "Discovery with every group", text: "We speak to the business owner, daily users, IT and security separately, because they describe different problems. You get a written scope that also lists what is left out." },
  { title: "Architecture and security review", text: "Hosting, identity, data flows and risks go to your reviewers in writing before the build. Decisions and their reasons are recorded." },
  { title: "Design with real tasks", text: "Clickable screens are tested with people from different departments. Exceptions and approvals are designed too, not only the simple case." },
  { title: "Build in short cycles", text: "You see working software in regular demos on a test environment connected to test versions of your systems." },
  { title: "Test against the requirements", text: "Functional, permission, load, accessibility and security tests, then acceptance by the people who will use it." },
  { title: "Roll out in groups", text: "A pilot group first, then wider, with feature switches, monitoring and a tested way back." },
  { title: "Support or hand over", text: "We keep maintaining it, or your team takes over with documentation and access to everything." },
];

const DECISION: { option: string; choose: string; check: string }[] = [
  { option: "Buy a product", choose: "The process is standard and you can change how you work to match", check: "Fees for occasional users, single sign-on only in higher plans, how you export your data" },
  { option: "Extend what you own", choose: "Most of the need is already covered by a platform your staff know", check: "Whether custom parts survive upgrades, and who can maintain them" },
  { option: "Build", choose: "Several systems and departments must work as one, or the process is what sets you apart", check: "Who owns the product after launch, and a yearly budget for it" },
];

// Facts from content/case-studies.ts. No result figures.
const CASE_STUDIES = [
  {
    href: "/case-studies/healthcare-telehealth-platform/",
    sector: "Healthcare",
    title: "Telehealth platform",
    relevance: "several user groups, sensitive records and older systems to connect.",
    facts: ["Audit trails for all patient data access", "Integration with Epic, Cerner and athenahealth records systems", "Separate tools for patients and providers"],
  },
  {
    href: "/case-studies/logistics-fleet-management-platform/",
    sector: "Logistics",
    title: "Fleet management platform",
    relevance: "one platform for dispatchers, drivers and customers across 15 states.",
    facts: ["Dispatch dashboard with a live view of all vehicles", "Customer portal for tracking, documents and rescheduling", "Connections to telematics and mapping services"],
  },
];

const WHY_US: { title: string; text: ReactNode }[] = [
  { title: `Building software since ${FOUNDED_YEAR}`, text: `${PROJECTS_LABEL} projects delivered for ${CLIENTS_LABEL} clients.` },
  { title: "Answers for your security review", text: <>Access control, code review and secret handling are described on our <A href="/about/security">security practices page</A>. Send us your questionnaire.</> },
  { title: "Works alongside your IT team", text: "Your identity provider, your repositories and your cloud accounts where possible, with decisions written down." },
  { title: "Honest about packaged products", text: <>If a product you can buy covers the need, we will say so. The <A href="/frameworks/build-vs-buy/">build-vs-buy framework</A> shows how we compare.</> },
  { title: "A written quote first", text: "Scope, milestones and an expected timeline before you commit. We are happy to sign an NDA first." },
  { title: "You own the result", text: "IP is assigned to you on payment, so another team can take the platform over." },
];

const SCOPE_DRIVERS = [
  "Departments, regions and outside companies involved",
  "Number of roles and approval rules",
  "Systems to connect, and how good their APIs are",
  "Data to move, and its condition",
  "Security, accessibility and compliance reviews to pass",
];

const FAQS = [
  {
    question: "What is enterprise web development?",
    answer:
      "It is the design and development of web platforms used across a large organization, such as portals, intranets and approval systems. The difference is less in the screens than in what surrounds them: company sign-in, detailed permissions, audit history, integration with existing systems and controlled releases.",
  },
  {
    question: "How is this different from enterprise software development?",
    answer:
      "This page covers platforms people use in a browser. [Enterprise software development](/software-development/enterprise-software-development) covers the wider program, including ERP, systems of record, data migration and governance. If you are not sure which you need, describe the problem and we will tell you.",
  },
  {
    question: "Can you connect the platform to our identity provider?",
    answer:
      "Yes, if it supports SAML 2.0 or OpenID Connect, as Microsoft Entra ID, Okta and similar products do. Where your directory and plan support SCIM provisioning, we can build the matching endpoint so accounts are created and disabled automatically.",
  },
  {
    question: "Can it be hosted in our own cloud or network?",
    answer:
      "Usually, yes. We can deploy to your AWS, Azure or Google Cloud account. Hosting inside your own network is possible too, but it affects the design, updates and monitoring, so tell us early.",
  },
  {
    question: "Do you hold SOC 2 or ISO 27001 certification?",
    answer:
      "We do not list any certifications on this site. Our [security practices](/about/security) are published, and we answer security questionnaires. If your policy requires a certified supplier, ask us for our current status before you spend time on a proposal.",
  },
  {
    question: "Can you make the platform HIPAA or SOC 2 compliant?",
    answer:
      "We can build the technical controls these frameworks expect, such as access control, audit logs and encryption. Software alone cannot be compliant: SOC 2 is an independent auditor's report on an organization's controls, and HIPAA has no official software certification. If we would handle protected health information, raise a business associate agreement with us early.",
  },
  {
    question: "How much does an enterprise web platform cost?",
    answer:
      "It depends on the departments, roles, integrations, data and reviews involved. [Contact us](/contact) with a short description and we will send a free written quote with scope and milestones.",
  },
  {
    question: "How long does it take?",
    answer:
      "It depends on scope, and often on how quickly access to other systems and security approval arrive. We plan a small first release for one group, then expand. Your quote includes an expected timeline by milestone.",
  },
  {
    question: "Can we start with one department?",
    answer:
      "Yes, and we recommend it. A first release for one group tests sign-in, permissions and integrations with less risk. We design the data and roles with the next departments in mind so the start is not thrown away.",
  },
  {
    question: "Who supports it after launch?",
    answer:
      "Either we do, under a support agreement that sets out coverage and response targets, or your team does, with documentation and full access. See [maintenance and support](/software-development/software-maintenance-support).",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Enterprise software development", href: ENTERPRISE_SOFTWARE_PATH },
  { label: "Software architecture consulting", href: "/software-development/software-architecture-consulting" },
  { label: "Legacy software modernization", href: MODERNIZATION_PATH },
  { label: "Workflow automation", href: "/solutions/workflow-automation/" },
  { label: "Document management systems", href: "/solutions/document-management-system/" },
  { label: "UI/UX design", href: "/services/ui-ux-design/" },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Designing for auditability", href: "/resources/architecture/designing-for-auditability/" },
  { label: "Enterprise software integration", href: "/blogs/enterprise-software-integration/" },
  { label: "UX for daily users of business software", href: "/resources/ui-ux-design/enterprise-ux-power-users/" },
  { label: "Accessibility for business apps", href: "/resources/ui-ux-design/accessibility-wcag-business-apps/" },
  { label: "Monolith vs microservices", href: "/compare/monolith-vs-microservices/" },
  { label: "Disaster recovery: RTO and RPO", href: "/resources/cloud-devops/disaster-recovery-rto-rpo/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const enterpriseWebDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(ENTERPRISE_WEB_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(ENTERPRISE_WEB_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(ENTERPRISE_WEB_PATH);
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
        name: "Enterprise Web Development",
        alternateName: "Enterprise web application development",
        serviceType: "Enterprise web development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "Web Development Services", url: canonicalUrl(PILLAR_PATH) },
          { "@type": "Service", name: "Web Application Development", url: canonicalUrl(WEB_APPLICATION_PATH) },
          { "@type": "Service", name: "Enterprise Software Development", url: canonicalUrl(ENTERPRISE_SOFTWARE_PATH) },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Enterprise web development services",
          itemListElement: SERVICES.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.title } })),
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

/** The other services of the Web Development pillar, from lib/pillars.ts. */
function WebDevelopmentSiblings() {
  const items = PILLARS["web-development"].services.filter((x) => x.href !== ENTERPRISE_WEB_PATH);
  return (
    <div className="mt-6">
      <h3 className="text-lg font-medium tracking-tight">More web development services</h3>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((x) => (
          <li key={x.href}>
            <Link href={x.href} className={`${s.cardBase} group flex h-full flex-col p-5`}>
              <span className="flex items-center justify-between gap-3 font-medium text-white/90 group-hover:text-cyan-100">
                {x.label}
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-300 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="mt-2 text-sm leading-relaxed text-white/60">{x.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function EnterpriseWebDevelopmentPage() {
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
              <p className={s.eyebrow}>Enterprise web development</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">
                {H1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                ClickMasters designs and builds portals, intranets and web platforms for US organizations
                where several departments share the same data. They work with your company sign-in, show
                each person only what their role allows, connect to the systems you already run and keep
                a record of who changed what.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
                <a href="#estimate" className={s.ctaPrimary}>
                  {CTA_LABEL}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#services" className={s.ctaSecondary}>
                  Explore Our Services
                </a>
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
                Last updated <time dateTime={LAST_UPDATED}>December 28, 2026</time>
              </p>
            </div>

            <HeroFormCard formId="enterprise_web_development_hero" title="Tell us about your enterprise project" messageLabel="What should the platform do?" messagePlaceholder="Which departments will use it, and which systems must it connect to?" />
          </div>

          <aside aria-labelledby="next-steps-heading" className={`${s.cardBase} mt-12 p-7 md:p-8`}>
            <p id="next-steps-heading" className="text-lg font-medium tracking-tight">
              What happens after you get in touch
            </p>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                ["We read your message", `We aim to reply within ${REPLY_TIME_HOURS} hours, with questions about the users, systems and reviews involved.`],
                ["We suggest a route", "Buy, extend or build, and which group to start with, with the reasons."],
                ["You get a written quote", "Free, with scope, milestones and an expected timeline."],
              ].map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-xs text-cyan-200">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-medium text-white/90">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/60">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      {/* Body */}
      <div className={`${wrap} xl:grid xl:grid-cols-[minmax(0,1fr)_15rem] xl:gap-12`}>
        <aside className="hidden pt-20 xl:order-2 xl:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 [scrollbar-width:thin]">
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
                  <a href={`#${item.id}`} className="block py-1.5 text-white/65 transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </details>

          <Section id="what-is">
            <Header
              id="what-is-heading"
              copy={{
                kicker: "Definition",
                title: "What makes web development “enterprise”",
                lead: (
                  <>
                    Not company size alone. A web platform becomes an enterprise project when several
                    departments, systems or outside companies depend on it. It is one of our{" "}
                    <A href={PILLAR_PATH}>web development services</A>.
                  </>
                ),
              }}
            />
            <Table caption="How an enterprise web platform differs from an application with one owner" minWidth="min-w-[680px]" head={["Topic", "Application with one owner", "Enterprise web platform"]}>
              {DIFFERENCES.map((r) => (
                <tr key={r.topic}>
                  <th scope="row" className={rowHead}>{r.topic}</th>
                  <td className={td}>{r.team}</td>
                  <td className={td}>{r.enterprise}</td>
                </tr>
              ))}
            </Table>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">One owner, one main group of users?</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  If the first column describes you, <A href={WEB_APPLICATION_PATH}>web application development</A>{" "}
                  is a simpler starting point.
                </p>
              </div>
              <div className={`${s.cardBase} p-7`}>
                <h3 className="text-lg font-medium tracking-tight">Replacing a core system?</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  ERP, systems of record and company-wide data migration are covered by{" "}
                  <A href={ENTERPRISE_SOFTWARE_PATH}>enterprise software development</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="services">
            <Header
              id="services-heading"
              copy={{
                kicker: "What we build",
                title: "Enterprise web application development services",
                lead: "Six kinds of platform we build. They can be combined. Each card lists what you receive.",
              }}
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {SERVICES.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className={`${s.cardBase} flex flex-col p-7`}>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-sky-500/20 to-cyan-400/5 text-cyan-300">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-xl font-medium tracking-tight">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/65">{item.body}</p>
                    <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">What you receive</p>
                    <Bullets items={item.deliverables} label={`${item.title} deliverables`} className="mt-3 text-sm text-white/65" />
                  </article>
                );
              })}
            </div>
          </Section>

          <Section id="identity">
            <Header
              id="identity-heading"
              copy={{
                kicker: "Sign-in and access",
                title: "Single sign-on, roles and account removal",
                lead: "Open access questions can hold up an enterprise project, so we settle them first. The last column lists the decisions only you can make.",
              }}
            />
            <Table caption="Parts of enterprise access control and the decision each one needs" minWidth="min-w-[760px]" head={["Part", "What it does", "What you decide"]}>
              {IDENTITY.map((r) => (
                <tr key={r.part}>
                  <th scope="row" className={rowHead}>{r.part}</th>
                  <td className={td}>{r.does}</td>
                  <td className={td}>{r.decide}</td>
                </tr>
              ))}
            </Table>
          </Section>

          <Section id="architecture">
            <Header
              id="architecture-heading"
              copy={{
                kicker: "Architecture",
                title: "Choosing a structure you can live with",
                lead: (
                  <>
                    We start with the simplest option that meets the need. Our{" "}
                    <A href="/compare/monolith-vs-microservices/">monolith vs microservices comparison</A> goes deeper.
                  </>
                ),
              }}
            />
            <Table caption="Four ways to structure an enterprise web platform" minWidth="min-w-[720px]" head={["Structure", "Fits when", "Watch for"]}>
              {ARCHITECTURE.map((r) => (
                <tr key={r.choice}>
                  <th scope="row" className={rowHead}>{r.choice}</th>
                  <td className={td}>{r.fits}</td>
                  <td className={td}>{r.watch}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-8 text-sm leading-relaxed text-white/65">
              Common building blocks are <A href="/technologies/react/">React</A> or{" "}
              <A href="/technologies/angular/">Angular</A> for the interface,{" "}
              <A href="/technologies/dotnet/">.NET</A>, <A href="/technologies/java/">Java</A> or{" "}
              <A href="/technologies/nodejs/">Node.js</A> on the server, and{" "}
              <A href="/technologies/azure/">Azure</A> or <A href="/technologies/aws/">AWS</A> for hosting. What
              your own team already runs usually matters more than our preference.
            </p>
          </Section>

          <Section id="integration">
            <Header
              id="integration-heading"
              copy={{
                kicker: "Integration",
                title: "Connecting the systems departments already use",
                lead: (
                  <>
                    A portal that shows old data loses trust quickly. For each connection we agree who
                    owns the data and what happens when a system is down. Technical detail is on our{" "}
                    <A href={API_PATH}>API development and integration</A> page.
                  </>
                ),
              }}
            />
            <Table caption="Systems an enterprise platform connects to, what is exchanged and what to plan" minWidth="min-w-[720px]" head={["System", "What is exchanged", "What to plan"]}>
              {INTEGRATIONS.map((r) => (
                <tr key={r.system}>
                  <th scope="row" className={rowHead}>{r.system}</th>
                  <td className={td}>{r.exchange}</td>
                  <td className={td}>{r.plan}</td>
                </tr>
              ))}
            </Table>
          </Section>

          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Security and audit",
                title: "Designed with your security review in mind",
                lead: (
                  <>
                    We can use the{" "}
                    <Ext href="https://owasp.org/www-project-application-security-verification-standard/">OWASP Application Security Verification Standard</Ext>{" "}
                    as a shared list of requirements. It is a reference for testing, not a certificate.
                  </>
                ),
              }}
            />
            <dl className="mt-12 grid gap-5 md:grid-cols-2">
              {SECURITY.map((x) => (
                <div key={x.area} className={`${s.cardBase} p-6`}>
                  <dt className="font-medium text-white/90">{x.area}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-white/65">{x.practice}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-sm leading-relaxed text-white/65">
              Read more in our guide to{" "}
              <A href="/resources/architecture/designing-for-auditability/">designing for auditability</A>.
            </p>
          </Section>

          <Section id="accessibility">
            <Header
              id="accessibility-heading"
              copy={{
                kicker: "Accessibility and usability",
                title: "Software that every employee can use",
                lead: (
                  <>
                    Staff cannot choose another tool, so a barrier in an internal platform stops someone
                    doing their job. We suggest{" "}
                    <Ext href="https://www.w3.org/TR/WCAG22/">WCAG 2.2 level AA</Ext> as the target. Your legal
                    team confirms which rules apply to you.
                  </>
                ),
              }}
            />
            <div className={`${s.cardBase} mt-12 p-7`}>
              <h3 className="text-lg font-medium tracking-tight">What we design and test for</h3>
              <Bullets items={USABILITY} className="mt-4 grid gap-x-8 text-sm text-white/65 sm:grid-cols-2" />
            </div>
          </Section>

          <Section id="replacement">
            <Header
              id="replacement-heading"
              copy={{
                kicker: "Replacing old tools",
                title: "Moving departments without stopping work",
                lead: (
                  <>
                    Switching everyone on one day is the riskiest option. We replace one process at a time,
                    an approach known as the{" "}
                    <A href="/resources/architecture/strangler-fig-legacy-replacement/">strangler fig pattern</A>.
                  </>
                ),
              }}
            />
            <ol className="mt-12 grid gap-5 md:grid-cols-2">
              {REPLACEMENT.map((p, i) => (
                <li key={p.title} className={`${s.cardBase} p-6`}>
                  <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-lg font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{p.text}</p>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we work",
                title: "Our enterprise web development process",
                lead: (
                  <>
                    Security and IT reviewers join at the start, not the end. See also{" "}
                    <A href="/process">how we run projects</A>.
                  </>
                ),
              }}
            />
            <ol className="mt-12 grid gap-5 md:grid-cols-2">
              {PROCESS.map((p, i) => (
                <li key={p.title} className={`${s.cardBase} p-6 md:p-7`}>
                  <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-xl font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{p.text}</p>
                </li>
              ))}
            </ol>
            <InlineCta
              label={CTA_LABEL}
              text="Not sure where to start? Tell us which departments are involved and which systems must connect."
            />
          </Section>

          <Section id="decide">
            <Header
              id="decide-heading"
              copy={{
                kicker: "Decision",
                title: "Buy, extend or build?",
                lead: "Building is not always the right answer. This is the comparison we make with you before any design work.",
              }}
            />
            <Table caption="When to buy, extend or build an enterprise web platform" minWidth="min-w-[680px]" head={["Option", "Choose it when", "Check first"]}>
              {DECISION.map((r) => (
                <tr key={r.option}>
                  <th scope="row" className={rowHead}>{r.option}</th>
                  <td className={td}>{r.choose}</td>
                  <td className={td}>{r.check}</td>
                </tr>
              ))}
            </Table>
          </Section>

          <Section id="work">
            <Header
              id="work-heading"
              copy={{
                kicker: "Project evidence",
                title: "Platforms with several user groups",
                lead: "Two published projects with several user groups and external systems to connect. The clients are a startup and a regional company, not large corporations, so ask us which of our work is closest to yours.",
              }}
            />
            <ul className="mt-12 grid gap-6 lg:grid-cols-2">
              {CASE_STUDIES.map((c) => (
                <li key={c.href}>
                  <article className={`${s.cardBase} group relative flex h-full flex-col p-7`}>
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-cyan-200">{c.sector}</p>
                    <h3 className="mt-3 text-xl font-medium tracking-tight">
                      <Link href={c.href} className="after:absolute after:inset-0 after:content-[''] hover:text-cyan-100">
                        {c.title} case study
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/60">
                      <span className="text-white/75">Relevant because: </span>
                      {c.relevance}
                    </p>
                    <ul className="mt-5 space-y-2 text-sm text-white/75">
                      {c.facts.map((r) => (
                        <li key={r} className="flex gap-2.5">
                          <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300/80" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="why-us">
            <Header
              id="why-us-heading"
              copy={{
                kicker: "Why ClickMasters",
                title: "What you can expect from working with us",
                lead: "How we work, and the terms we agree with you in writing.",
              }}
            />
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
                  Start a project
                </p>
                <h2 id="estimate-heading" className={h2Class}>
                  Discuss your enterprise web project
                </h2>
                <p className={s.lead}>
                  Tell us who will use it and what it must connect to. We aim to reply within {REPLY_TIME_HOURS} hours with
                  questions and the next step towards a free written quote.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">What affects your quote</h3>
                <Bullets items={SCOPE_DRIVERS} className="mt-3 text-sm text-white/65" />
                <p className="mt-6 text-sm text-white/60">
                  Prefer another way to reach us? <A href="/contact">Contact us</A>.
                </p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm compact formId="enterprise_web_development_project" messageLabel="What should the platform do?" messagePlaceholder="Which departments will use it, and which systems must it connect to?" />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Enterprise web development FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related services" items={RELATED_SERVICES} />
              <LinkList title="Guides and comparisons" items={RELATED_GUIDES} />
            </div>
            <WebDevelopmentSiblings />
            <Link href={PILLAR_PATH} className={`${s.cardBase} group mt-6 flex items-center justify-between gap-4 p-6`}>
              <span>
                <span className="block text-xs uppercase tracking-[0.3em] text-white/60">Part of our practice</span>
                <span className="mt-2 block text-xl font-medium tracking-tight group-hover:text-cyan-100">
                  Web development services overview
                </span>
                <span className="mt-1 block text-sm text-white/60">Compare every web service in one place.</span>
              </span>
              <Globe aria-hidden="true" className="h-6 w-6 shrink-0 text-cyan-300" />
            </Link>
          </Section>
        </div>
      </div>

      {/* Final CTA */}
      <section aria-labelledby="final-cta-heading" className={`${wrap} pb-28 pt-8`}>
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-[#08090b] px-8 py-16 text-center md:px-16 md:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(14,165,233,0.22),transparent_70%)]" />
          <div className="relative">
            <ShieldCheck aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              One platform your departments can share
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Bring the list of tools you want to replace, or one process that causes trouble. We will
              suggest what to buy, what to build and where to start.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#estimate" className={s.ctaPrimary}>
                {CTA_LABEL}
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

// Cybersecurity Services page (/services/cybersecurity-services).
// The address was kept on purpose. See docs/SEO-CYBERSECURITY-SERVICES-2027-01.md.
//
// Keyword ownership:
// - this page:  "cybersecurity services" for companies that build or run software (+ application
//               security assessment, vulnerability assessment, security audit, readiness, remediation).
// - /resources/security-compliance/penetration-testing-expectations/: how to buy a penetration test.
// - /resources/security-compliance/*: questions about one standard (OWASP Top 10, SOC 2, HIPAA, PCI DSS).
// - /ai-data-cloud-development/devops-services: automated security checks in the pipeline (DevSecOps).
// - /services/qa-software-testing: functional testing, with security cases in the test suite.
//
// What we may claim, and where it comes from:
// - Security audits, OWASP-aligned hardening, penetration-test COORDINATION and remediation, and
//   SOC 2/HIPAA programs: the earlier version of this page.
// - Formal penetration tests are done by an independent firm: content/services.ts (QA page FAQ),
//   BackendDevelopmentPage, MobileAppSecurityArticle. Never write that ClickMasters performs them.
// - Scanning, threat modeling, access rules, NDAs, deletion of client data: content/about.ts.
// No certifications, named experts, engagement counts, results, prices, durations or compliance
// promises. No monitoring center, incident response, forensics or red teaming. Examples are invented
// and say so. Standards change: recheck REFERENCES and ASSURANCE against the linked sources.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Code2,
  FileSearch,
  Handshake,
  Network,
  Plug,
  ScanSearch,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { canonicalUrl } from "@/lib/site";
import { REPLY_TIME_HOURS } from "@/lib/company";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ContactForm } from "@/app/contact/contact-form";
import { OnThisPage, type TocItem } from "./OnThisPage";
import { DataTable, Ext, Header as SectionHeader, InlineCta, Section, h2Class, wrap } from "./ServicePageParts";
import { A, Bullets, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const CYBERSECURITY_SERVICES_PATH = "/services/cybersecurity-services";
const PILLAR_PATH = "/ai-data-cloud-development";
const DEVOPS_PATH = "/ai-data-cloud-development/devops-services";
const CLOUD_APPS_PATH = "/services/cloud-application-development/";
const QA_PATH = "/services/qa-software-testing/";
const LEGACY_PATH = "/services/legacy-software-modernization/";
const ARCHITECTURE_PATH = "/software-development/software-architecture-consulting";
const SUPPORT_PATH = "/software-development/software-maintenance-support";
const SAAS_PATH = "/software-development/saas-development";
const WEB_APPS_PATH = "/web-development/web-application-development";
const API_PATH = "/web-development/api-development";
const PENTEST_GUIDE = "/resources/security-compliance/penetration-testing-expectations/";
const OWASP_GUIDE = "/resources/security-compliance/owasp-top-10-business-applications/";
const SOC2_GUIDE = "/resources/security-compliance/soc-2-compliance-for-saas/";
const HIPAA_GUIDE = "/resources/security-compliance/hipaa-software-development-checklist/";
const PCI_GUIDE = "/resources/security-compliance/pci-dss-applications-payments/";
const DEPENDENCY_GUIDE = "/resources/security-compliance/third-party-dependency-risk/";
const SECRETS_GUIDE = "/resources/cloud-devops/managing-secrets/";
const CLOUD_BASELINE_GUIDE = "/resources/cloud-devops/cloud-security-baseline/";
const ABOUT_SECURITY = "/about/security";

const ASVS_ASSESSMENT = "https://github.com/OWASP/ASVS/blob/master/5.0/en/0x04-Assessment_and_Certification.md";

const TITLE = "Cybersecurity Services for Business Software | ClickMasters";
const DESCRIPTION =
  "Cybersecurity services for US companies with web apps, APIs and SaaS products: security assessments, penetration test support and fixes made in the code.";
const H1 = "Cybersecurity Services for the Software Your Business Runs On";
const CTA_LABEL = "Request a Security Assessment";
const LAST_UPDATED = "2027-01-02";

const TOC: TocItem[] = [
  { id: "services", label: "Services" },
  { id: "overview", label: "Where security work fits" },
  { id: "types", label: "Assessment or pen test?" },
  { id: "independence", label: "Who should test" },
  { id: "example", label: "Worked example" },
  { id: "risks", label: "Common risks" },
  { id: "process", label: "Process" },
  { id: "deliverables", label: "What you receive" },
  { id: "engineering", label: "Fixing the cause" },
  { id: "who", label: "Who it is for" },
  { id: "when", label: "When to assess" },
  { id: "standards", label: "OWASP and NIST" },
  { id: "compliance", label: "SOC 2, PCI DSS, HIPAA…" },
  { id: "cost", label: "Cost and timeline" },
  { id: "choosing", label: "Choosing a company" },
  { id: "estimate", label: "Start a project" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Cybersecurity Services", path: CYBERSECURITY_SERVICES_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader toc={TOC} {...props} />;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const HERO_POINTS = [
  "Findings ranked by what they could cost you, not only by a scanner’s score",
  "Fixes made in the code by software engineers, or explained to your own team",
  "A plain answer on when you need an independent testing firm instead of us",
];

const SERVICES: {
  icon: typeof Code2;
  title: string;
  body: ReactNode;
  reviewed: string[];
  deliverables: string[];
  next: string;
}[] = [
  {
    icon: FileSearch,
    title: "Application security assessment",
    body: "A person studies how your application works and looks for ways to misuse it. This finds the problems that tools cannot see, because the tool does not know your rules.",
    reviewed: ["Sign-in, roles and access to records", "How input and files are handled", "Sensitive data, settings and integrations"],
    deliverables: ["Findings with evidence", "A fix for each one, in order of priority"],
    next: "We walk your developers through the findings, and you decide who fixes them.",
  },
  {
    icon: ScanSearch,
    title: "Vulnerability assessment",
    body: <>A broad search for known weaknesses in your code, its <A href={DEPENDENCY_GUIDE}>third-party libraries</A> and the systems in scope. Tools do the searching. We remove false alarms and say what matters.</>,
    reviewed: ["Outdated libraries and components", "Exposed services and weak settings", "Passwords and keys left in code"],
    deliverables: ["A checked list, without duplicates", "An update plan in a sensible order"],
    next: "The same checks can run automatically with every release, so the list stays short.",
  },
  {
    icon: Network,
    title: "Security audit of design and access",
    body: <>A review of how the system is put together and who can reach what. It covers the application and its <A href={CLOUD_BASELINE_GUIDE}>cloud setup</A>, and suits systems that have grown for years.</>,
    reviewed: ["Architecture and data flows", "User, staff and system accounts", "Backups, logs and release practice"],
    deliverables: ["Map of sensitive data and who can reach it", "Risks with recommended changes"],
    next: "Quick changes go first. Larger ones become a plan with effort and order.",
  },
  {
    icon: Code2,
    title: "Secure software development",
    body: "Security work during a project, when a weak design still costs a conversation and not a rebuild. It applies to software that we build or that your team builds.",
    reviewed: ["Security requirements for each feature", "Threat modeling for sign-in, payments and uploads", "Code review, libraries and secrets"],
    deliverables: ["Written security requirements", "Automated checks and access tests"],
    next: "The tests stay in your project and run again with each change.",
  },
  {
    icon: Handshake,
    title: "Penetration test support",
    body: <>A formal penetration test is carried out by an independent firm, not by us. We help you define the scope, prepare the application and deal with the report. Our guide explains <A href={PENTEST_GUIDE}>what to expect from a penetration test</A>.</>,
    reviewed: ["Scope and questions for the testing firm", "Test accounts, data and environment", "Obvious weaknesses, before you pay to have them found"],
    deliverables: ["Scope document for quotes", "Plan for the findings, with owners"],
    next: "We fix what was found, and the testing firm confirms it with a retest.",
  },
  {
    icon: ClipboardCheck,
    title: "Security and compliance readiness",
    body: <>Technical preparation for a customer’s security review, or for an audit such as <A href={SOC2_GUIDE}>SOC 2</A>. We close gaps in the software and collect evidence. We do not issue reports or certificates.</>,
    reviewed: ["Requirements compared with what exists", "Access, logs, encryption and change records", "Answers to technical questions"],
    deliverables: ["Gap list with an owner for each item", "Evidence for your auditor or customer"],
    next: "Your auditor, legal adviser or customer decides whether it is enough.",
  },
  {
    icon: Wrench,
    title: "Remediation",
    body: "You already have a report, from us or from anyone else, and need the problems solved. We repair the cause in the application and check that the weakness is gone.",
    reviewed: ["Which findings are real, and which share a cause", "Code, settings and libraries behind them", "Similar weaknesses in other places"],
    deliverables: ["Corrected code, reviewed by a second person", "A test for each fix, so the weakness cannot return unnoticed"],
    next: "You receive a record of what was fixed, what was accepted and by whom.",
  },
];

const NOT_INCLUDED = ["24/7 security monitoring", "Emergency incident response and forensics", "Red team exercises", "Certification of any kind"];

const LIFECYCLE: { name: string; does: string; kind: "Prevent" | "Find" | "Repair" }[] = [
  { name: "Design", does: "Decide who may do what, and what an attacker would want", kind: "Prevent" },
  { name: "Build", does: "Use proven components, review code, keep secrets out of it", kind: "Prevent" },
  { name: "Check", does: "Scan every change, and test the access rules", kind: "Find" },
  { name: "Assess", does: "A person looks for misuse before a launch or a big change", kind: "Find" },
  { name: "Fix", does: "Repair the cause and add a test", kind: "Repair" },
];

const TYPES: { name: string; question: string; how: string; not: string }[] = [
  { name: "Vulnerability assessment", question: "Which known weaknesses do we have?", how: "Mostly tools, with results checked by a person", not: "Does not show whether weaknesses can be combined, or find flaws in your own rules" },
  { name: "Application security assessment", question: "How could our application be misused?", how: "A person, with access to code and documents", not: "Is not an independent opinion if we also built the software" },
  { name: "Penetration test", question: "How far could an attacker get?", how: "Independent testers attack within an agreed scope and time", not: "Says nothing about what was out of scope or changed afterward" },
  { name: "Security audit", question: "Are our design, access and practices sound?", how: "Review of documents, settings and interviews", not: "Is not a certificate, and does not replace testing" },
  { name: "Compliance audit", question: "Do we meet a named standard?", how: "An outside auditor examines controls and evidence", not: "Does not prove that the software has no weaknesses" },
];

const WHO_TESTS: { situation: string; who: string; why: string }[] = [
  { situation: "You want to find and fix weaknesses early", who: "Us, or your own team", why: "Access to the code and quick fixes matter more than independence" },
  { situation: "We built the application", who: "Another firm, for the final test", why: "Nobody should mark their own work" },
  { situation: "A customer wants a penetration test report", who: "An independent firm. We prepare and fix", why: "An outside report is usually what they mean. Ask what they will accept before you order one" },
  { situation: "You need a SOC 2 report or an ISO 27001 certificate", who: "A CPA firm, or a certification body", why: "Only they can issue it. We do the technical preparation" },
  { situation: "You are under attack now", who: "An incident response specialist, and your insurer", why: "Evidence has to be kept and hours count. We can help repair the software afterward" },
];

/** Invented application and findings. */
const EXAMPLE: { key: string; finding: string; scanner: string; context: string; order: string }[] = [
  { key: "invoice", finding: "A customer can open another customer’s invoice by changing a number in the address", scanner: "Not found", context: "Every customer’s data is exposed, and no special skill is needed", order: "1. Today" },
  { key: "accounts", finding: "Two former employees still have administrator accounts", scanner: "Not found", context: "Full access, and removing it costs nothing", order: "2. Today" },
  { key: "reset", finding: "A password reset link still works after it has been used", scanner: "Not found", context: "Anyone who finds an old email can take over the account", order: "3. This week" },
  { key: "library", finding: "Known weakness in an image library", scanner: "Critical", context: "Used only when the software is built. It never receives files from users", order: "4. Next release" },
  { key: "header", finding: "A recommended browser security setting is missing", scanner: "Medium", context: "A useful extra layer, but nothing depends on it here", order: "5. Next release" },
];

const RISKS: { risk: string; plain: string; cost: string; check: string }[] = [
  { risk: "Broken access control", plain: "People can see or change what is not theirs", cost: "Customer data leaks, and customers must be told", check: "Each role against each record and action" },
  { risk: "Weak authentication", plain: "Accounts can be guessed, stolen or reset by others", cost: "Fraud, and lost accounts", check: "Sign-in, password reset, sessions, second factor" },
  { risk: "Injection", plain: "Input from a form is run as a command", cost: "The whole database can be read or changed", check: "Every place where outside data reaches a query or command" },
  { risk: "Security misconfiguration", plain: "Something is open that should be closed", cost: "Files or admin pages are public", check: "Cloud storage, default accounts, error messages" },
  { risk: "Exposed sensitive data", plain: "Data is stored or sent without protection, or kept too long", cost: "A small incident becomes a large one", check: "What you store, where, for how long and how it is encrypted" },
  { risk: "API weaknesses", plain: "The app hides data that the API still sends", cost: "Data is collected without opening your app", check: "What each response contains, limits, old versions still online" },
  { risk: "Software supply chain", plain: "A library you use has a weakness, or someone tampers with the way your software is built", cost: "You inherit somebody else’s problem", check: "Library list and versions, whether the weak part is used, and who can change the build" },
  { risk: "Mishandled errors", plain: "When a check fails, the software lets the request through or reveals too much", cost: "A small fault becomes a way in", check: "What happens when a service is down, slow or sends nonsense" },
  { risk: "Poor logging and alerts", plain: "Nobody notices, and nobody can say what happened", cost: "Longer incidents, and questions you cannot answer", check: "Which events are recorded, and who is told" },
  { risk: "Business logic flaws", plain: "Each step works, but the order can be abused", cost: "Discounts used twice, approvals skipped", check: "Your rules, step by step, with someone who knows them" },
];

const AI_CHECKS = [
  "Whether the AI sees only what the signed-in user is allowed to see",
  "What it can do by itself, and which actions need a person’s approval",
  "Whether its answers are checked before another system uses them",
  "Which data goes to the model provider, and what is kept in logs",
];

const PHASES: { title: string; text: ReactNode; output: string }[] = [
  { title: "First conversation", text: "We ask what the software does, which data it holds and why you are asking now. If you need a different kind of provider, we say so here.", output: "A recommendation on the type of work" },
  { title: "Scope and permission", text: "We agree in writing what will be examined, what is off limits, when, and who to call. Nothing is tested without the owner’s written permission.", output: "Scope document, and a confidentiality agreement" },
  { title: "Preparation", text: <>We use a test environment with invented data where possible, and check the rules of your hosting provider. AWS, for example, allows <Ext href="https://aws.amazon.com/security/penetration-testing/">testing of many services without prior approval, but prohibits flooding and denial-of-service tests</Ext>.</>, output: "Test accounts for each role, and a test plan" },
  { title: "Review and testing", text: "Tools cover the known weaknesses. A person covers access rules, business logic and design. If we confirm something serious, we tell you at once and do not wait for the final report.", output: "Notes and evidence" },
  { title: "Ranking", text: "Each finding is confirmed and then ranked twice: how severe it is in general, and how urgent it is for you.", output: "Findings without false alarms or duplicates" },
  { title: "Report", text: "One part for managers, one for developers. We present both and answer questions.", output: "Report and a meeting" },
  { title: "Fix plan", text: "Findings with the same cause become one task. You choose whether your team, ours or both will do the work.", output: "Ordered tasks, with effort and owners" },
  { title: "Retest", text: "Where it is part of the scope, we try each weakness again after the fix and update the report.", output: "Status of every finding: fixed, open or accepted" },
];

const CLIENT_ROLE = [
  "Written permission from whoever owns the software and its hosting",
  "A test environment, with two accounts for each role so that we can test one user against another",
  "Read access to the code and any design documents",
  "A developer who can answer questions while we test",
  "Someone who can decide which risks to fix and which to accept",
];

const DELIVERABLES: ReactNode[] = [
  <><strong className="font-medium text-white/85">Summary for managers.</strong> The main risks, in business terms, on a page or two.</>,
  <><strong className="font-medium text-white/85">Technical findings.</strong> Where each problem is, how to see it and how to fix it.</>,
  <><strong className="font-medium text-white/85">Action plan.</strong> What to do today, this month and later, with an owner for each item.</>,
  <><strong className="font-medium text-white/85">What we did not test.</strong> Parts out of scope, and checks that were not possible. A report without this list is hard to trust.</>,
  <><strong className="font-medium text-white/85">Retest result,</strong> if it is in the agreed scope.</>,
];

/** Invented, and matches the first row of EXAMPLE. */
const SAMPLE_FINDING: { label: string; text: string }[] = [
  { label: "Finding", text: "Customers can open invoices that belong to other customers" },
  { label: "Where", text: "Invoice page and the API behind it" },
  { label: "What could happen", text: "Any signed-in customer can read names, addresses and amounts of all others" },
  { label: "Evidence", text: "Seen with two test accounts. Steps and screenshots attached, no real data opened" },
  { label: "Severity and priority", text: "High. Fix today" },
  { label: "Cause", text: "The page checks that you are signed in, but not that the invoice is yours" },
  { label: "Fix", text: "Check ownership on the server for every request, in one shared function" },
  { label: "How to confirm", text: "Automatic test: customer A asks for customer B’s invoice and is refused" },
];

const LAYERS: { layer: string; patch: string; fix: string }[] = [
  { layer: "Website and app screens", patch: "Hide the admin button", fix: "The server refuses the action, whatever the screen shows" },
  { layer: "API", patch: "Remove one field from one response", fix: "Each response lists the fields it may contain, and everything else stays out" },
  { layer: "Access rules", patch: "Add a check to the page in the report", fix: "One shared rule for all pages, closed by default, with a test for each role" },
  { layer: "Database", patch: "Filter a dangerous character", fix: "Queries that keep commands and data apart, and an account with limited rights" },
  { layer: "Integrations", patch: "Block one sender", fix: "Verify every incoming message, and give each partner its own limited key" },
  { layer: "Cloud", patch: "Close the open storage by hand", fix: "Private by default in the infrastructure code, so that the next release does not reopen it" },
  { layer: "Releases", patch: "Delete the password from the code", fix: "Replace the password, move it to a secret store and scan every change" },
];

const WHO: { title: string; text: ReactNode }[] = [
  { title: "SaaS companies", text: <>Many customers share one system, so the wall between them matters most. We test it from both sides. See <A href={SAAS_PATH}>SaaS development</A>.</> },
  { title: "Startups", text: "You need the few measures that matter now, not a program made for a bank. Access rules, sign-in, secrets and backups usually come first." },
  { title: "Enterprise software teams", text: "Your security team finds problems faster than developers can fix them. We take on the repairs and remove shared causes." },
  { title: "Customer portals and online services", text: <>They are open to everyone, all day. We focus on accounts, payments and personal data in your <A href={WEB_APPS_PATH}>web application</A>.</> },
  { title: "Companies facing a security review", text: "A large customer has sent a long questionnaire. We help you answer it truthfully and fix the gaps that could cost you the contract." },
  { title: "Owners of older systems", text: <>Some parts can no longer be updated. We reduce the exposure first, and plan <A href={LEGACY_PATH}>modernization</A> where patching is not enough.</> },
];

const TRIGGERS: { when: string; focus: string }[] = [
  { when: "Before a major launch", focus: "The complete application, with time left to fix what is found" },
  { when: "Before a large customer’s review", focus: "What their questions cover, and whether they need an independent test" },
  { when: "After a large change in architecture", focus: "New connections between systems, and old ones nobody removed" },
  { when: "Before you store more sensitive data", focus: "Who can reach it, how it is encrypted, and whether you need it at all" },
  { when: "After changes to sign-in or roles", focus: "Access rules for every role. A small scope, but an important one" },
  { when: "After a security incident", focus: "The cause, and the same weakness elsewhere, once responders have finished" },
  { when: "At regular intervals", focus: "What has changed since the last time" },
];

/** Versions read at the source on January 2, 2027. */
const REFERENCES: { key: string; name: ReactNode; is: string; use: string; limit: ReactNode }[] = [
  {
    key: "top10",
    name: <Ext href="https://top10.owasp.org/2025">OWASP Top 10:2025</Ext>,
    is: "The ten most important groups of risk for web applications",
    use: "Training, and a first conversation about risk",
    limit: <>OWASP calls it <Ext href="https://owasp.org/www-project-top-ten/">an awareness document</Ext>. Passing it proves little</>,
  },
  {
    key: "api",
    name: <Ext href="https://api-security.owasp.org/editions/2023/en/0x11-t10">OWASP API Security Top 10 (2023)</Ext>,
    is: "The same idea, for APIs",
    use: "Software whose value sits in its API, such as mobile apps and integrations",
    limit: "Also a list of risks, not of requirements",
  },
  {
    key: "asvs",
    name: <Ext href="https://asvs.owasp.org/">OWASP ASVS 5.0</Ext>,
    is: "Security requirements that can be checked, in three levels",
    use: "Agreeing what “secure enough” means in a contract or a scope",
    limit: <>OWASP <Ext href={ASVS_ASSESSMENT}>does not certify software or suppliers</Ext></>,
  },
  {
    key: "wstg",
    name: <Ext href="https://owasp.org/www-project-web-security-testing-guide/">OWASP Testing Guide (WSTG) 4.2</Ext>,
    is: "Methods for testing web applications",
    use: "Planning tests, and describing exactly what was done",
    limit: "Version 4.2 dates from 2020, so newer technology needs additional tests",
  },
  {
    key: "csf",
    name: <Ext href="https://www.nist.gov/cyberframework">NIST CSF 2.0</Ext>,
    is: "A way to organize security for a whole company: govern, identify, protect, detect, respond, recover",
    use: "Seeing where software security fits in your wider plan",
    limit: <>Much wider than our service. NIST <Ext href="https://www.nist.gov/cyberframework/faqs">offers no certification for it</Ext></>,
  },
];

const ASSURANCE: { key: string; name: string; is: ReactNode; who: string; help: ReactNode }[] = [
  {
    key: "soc2",
    name: "SOC 2",
    is: <>A report on the controls of a service company, <Ext href="https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2">under AICPA standards</Ext>. It is not a certificate</>,
    who: "An independent CPA firm",
    help: <>Access control, change records, logs and evidence. See our <A href={SOC2_GUIDE}>SOC 2 guide</A></>,
  },
  {
    key: "iso",
    name: "ISO/IEC 27001",
    is: <>A standard for managing information security across an organization. ISO itself <Ext href="https://www.iso.org/certification.html">does not issue certificates</Ext></>,
    who: "A certification body",
    help: "The technical measures in your software. Policies and management stay with you",
  },
  {
    key: "pci",
    name: "PCI DSS",
    is: "The payment card industry’s security standard. It applies if you store, process or transmit card data. How much of it applies depends on how you take payments",
    who: "Your bank or the card brands say how you must prove it. Some companies need an outside assessor",
    help: <>Keeping card data out of your own systems where possible, then access, logs and testing. See our <A href={PCI_GUIDE}>PCI DSS guide</A></>,
  },
  {
    key: "hipaa",
    name: "HIPAA",
    is: <>US law on health information. Certification is not required, and <Ext href="https://www.hhs.gov/hipaa/for-professionals/faq/2003/are-we-required-to-certify-our-organizations-compliance-with-the-standards/index.html">a private certificate does not remove your legal duties</Ext></>,
    who: "You, with legal advice. HHS enforces it",
    help: <>Access, audit logs and encryption. See our <A href={HIPAA_GUIDE}>HIPAA checklist</A></>,
  },
  {
    key: "gdpr",
    name: "GDPR",
    is: <>EU law on personal data. Article 32 asks for <Ext href="https://gdpr-info.eu/art-32-gdpr/">regular testing of your security measures</Ext></>,
    who: "You, with legal advice. Data protection authorities enforce it",
    help: "Data protection built into the software, deletion and regular tests",
  },
];

const COSTS: { factor: string; less: string; more: string }[] = [
  { factor: "Size", less: "One application with a few main tasks", more: "Several applications, or many separate services" },
  { factor: "Roles", less: "One or two kinds of user", more: "Many roles, companies and levels of approval" },
  { factor: "APIs and integrations", less: "A few, with documentation", more: "Many, or nobody has a complete list" },
  { factor: "Depth", less: "Check for known weaknesses", more: "Detailed review of code, design and business logic" },
  { factor: "Access", less: "Code, documents and a test environment are ready", more: "We have to work out how the system behaves" },
  { factor: "Evidence", less: "Internal report", more: "Evidence arranged for an auditor or a customer" },
  { factor: "After the report", less: "Your team fixes the findings", more: "We fix them and retest" },
];

const CHOOSING: { ask: string; why: string; ours: ReactNode }[] = [
  { ask: "Will a person test, or only a tool?", why: "A scan with a logo on it can look like a full assessment", ours: "Both. The report states which part was done by whom" },
  { ask: "Do you carry out penetration tests yourselves?", why: "The report may be useless to your customer if the tester is not independent", ours: "No. An independent firm does the formal test. We prepare for it and fix the findings" },
  { ask: "Who will fix the findings?", why: "Many providers stop at the report", ours: "We can, because we are a software development company. So can your team, with our notes" },
  { ask: "What will you not test?", why: "Silence here is a risk you carry without knowing it", ours: "It is written in the scope before we start, and in the report at the end" },
  { ask: "How do you protect what you see?", why: "You are handing over a map of your weak points", ours: <>Confidentiality agreement, limited access that ends with the project, and deletion of client data. See our <A href={ABOUT_SECURITY}>security practices</A></> },
  { ask: "Can you guarantee we will be secure?", why: "The right answer is no", ours: "No. We reduce risk, show you what remains and make problems easier to notice" },
];

const TO_SEND = [
  "What the software does, and who uses it",
  "Why now: a launch, a customer’s question, an audit or a worry",
  "The kind of data it holds",
  "Whether you have an earlier report, and how old it is",
];

const FAQS = [
  {
    question: "What are cybersecurity services?",
    answer:
      "They are services that help a company prevent, find and repair security weaknesses. The term covers a lot, from office networks to round-the-clock monitoring. ClickMasters works on one part of it: the applications, APIs and cloud systems that your business builds or runs.",
  },
  {
    question: "Which cybersecurity services does a software business need?",
    answer:
      "Most need three things: automated checks with every release, an assessment by a person before large changes, and someone who has time for the fixes. An independent penetration test is added when customers, an auditor or the level of risk require it.",
  },
  {
    question: "What is the difference between a vulnerability assessment and a penetration test?",
    answer:
      "A vulnerability assessment lists known weaknesses across many systems. A penetration test shows how far an attacker could get by using and combining weaknesses, within an agreed scope. The first is broad and can be repeated often. The second is deeper and shows one moment in time.",
  },
  {
    question: "Does ClickMasters do penetration testing?",
    answer:
      `We do security assessments and OWASP-aligned security testing. We do not carry out formal penetration tests, because the people who build or repair software should not also be its final judge. We help you choose the scope, prepare the software and fix the findings. See our [guide to penetration testing](${PENTEST_GUIDE}).`,
  },
  {
    question: "What does an application security assessment include?",
    answer:
      "It looks at sign-in, access rules, input, sensitive data, settings, libraries and connections to other systems. A person also follows your main business processes and tries to misuse them. The exact list is written in the scope, together with what is left out.",
  },
  {
    question: "What should a penetration testing report include?",
    answer:
      "A summary for managers, the scope and dates, the method, and every finding with evidence, severity and a recommended fix. It should also say what was not tested. After the fixes, ask for an updated version with the retest results.",
  },
  {
    question: "How often should an application be security tested?",
    answer:
      "Automated checks belong in every release. A review by a person makes sense after important changes, such as a new sign-in or payment process, and at a regular interval that fits your risk. Some contracts and standards set the interval for you: PCI DSS, for example, asks for a penetration test at least every 12 months where that requirement applies.",
  },
  {
    question: "Can our own development team fix the findings?",
    answer:
      "Yes, and that is often the best choice, because they know the code. Our findings include the cause, a suggested fix and a way to confirm it. We can also do the work, or review your team’s fixes.",
  },
  {
    question: "Can you assess an application that another company built?",
    answer:
      "Yes. You need the right to have it tested, and we work best with access to the code, a test environment and someone who can answer questions. Without the code we can still test, but we will see less and the report will say so.",
  },
  {
    question: "What is the difference between the OWASP Top 10 and ASVS?",
    answer:
      `The Top 10 is a short list of the most important risks, made to raise awareness. ASVS is a long list of requirements that can be checked one by one, so it suits contracts and tests. Neither makes an application “OWASP certified”. Our [OWASP Top 10 guide](${OWASP_GUIDE}) explains the risks.`,
  },
  {
    question: "How do these services help with a customer’s security review?",
    answer:
      "We go through the questions with you, show what is already in place, fix technical gaps and collect evidence. If something is missing, an honest answer with a date is better than a vague yes. Ask the customer early whether they need an independent penetration test.",
  },
  {
    question: "Will testing disturb our live system?",
    answer:
      "We prefer a separate test environment with invented data. If something can only be checked in production, we agree the time, the method and a contact person first. Denial-of-service tests are not part of our assessments.",
  },
  {
    question: "How much do cybersecurity services cost?",
    answer:
      "It depends on the size of the application, the number of roles and integrations, the depth of testing and whether we also fix the findings. We do not publish prices. An independent penetration test is quoted separately by the firm that does it. [Contact us](/contact) for a free written quote.",
  },
  {
    question: "How long does a security assessment take?",
    answer:
      "One application with a clear scope is a short project. Several systems, missing documents or slow access make it longer. Plan time for the fixes and the retest as well, because they often take longer than the assessment. Your quote includes an expected timeline.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "DevOps services and automated security checks", href: DEVOPS_PATH },
  { label: "QA and software testing", href: QA_PATH },
  { label: "Software architecture consulting", href: ARCHITECTURE_PATH },
  { label: "Software maintenance and support", href: SUPPORT_PATH },
  { label: "API development", href: API_PATH },
  { label: "Cloud application development", href: CLOUD_APPS_PATH },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Penetration testing: what to expect", href: PENTEST_GUIDE },
  { label: "OWASP Top 10 for business applications", href: OWASP_GUIDE },
  { label: "Security testing in the QA cycle", href: "/resources/qa-testing/security-testing-qa-cycle/" },
  { label: "Risk from third-party libraries", href: DEPENDENCY_GUIDE },
  { label: "PCI DSS for applications", href: PCI_GUIDE },
  { label: "Checking a supplier’s security", href: "/resources/hiring-developers/vetting-security-practices/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const cybersecurityServicesMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(CYBERSECURITY_SERVICES_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(CYBERSECURITY_SERVICES_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
  },
  // No `images` here: app/…/cybersecurity-services/opengraph-image.tsx supplies the share
  // image, and an explicit `images` value would override that file.
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

function JsonLd() {
  const url = canonicalUrl(CYBERSECURITY_SERVICES_PATH);
  // No FAQPage (Google removed FAQ rich results in 2026) and no rating markup
  // (no verified review source).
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
        name: "Cybersecurity Services",
        serviceType: "Application security",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Cybersecurity services",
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

const body = "max-w-3xl leading-relaxed text-white/65";
const h3Class = "mt-14 text-lg font-medium tracking-tight";
const cardLabel = "text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60";

/** Security work across a project, as plain HTML so the text is readable and responsive. */
function LifecycleDiagram() {
  return (
    <figure className="mt-12 rounded-2xl border border-white/10 bg-[#0a0b0d] p-5 md:p-7">
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {LIFECYCLE.map((step, i) => (
          <li
            key={step.name}
            className={`rounded-xl border px-4 py-4 ${
              step.kind === "Repair" ? "border-cyan-300/40 bg-cyan-300/[0.06]" : "border-white/10 bg-white/[0.03]"
            }`}
          >
            <p className="text-xs text-white/60">{step.kind}</p>
            <p className="mt-1 text-sm font-medium text-white/90">
              <span aria-hidden="true" className="mr-2 font-mono text-cyan-200">{i + 1}</span>
              {step.name}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/65">{step.does}</p>
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 text-sm text-white/60">
        Security work during the life of an application. What you learn in step five should change step one of the next project.
      </figcaption>
    </figure>
  );
}

export function CybersecurityServicesPage() {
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
              <p className={s.eyebrow}>Application security for US businesses</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.2rem]">
                {H1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                ClickMasters finds and fixes security weaknesses in web applications, APIs, SaaS products and the cloud
                systems behind them. The service is for companies that depend on their software and have a launch, a large
                customer or an audit ahead, or a report full of findings that nobody has time to fix.
              </p>
              <ul className="mt-7 space-y-3 text-sm text-white/75 md:text-base">
                {HERO_POINTS.map((point) => (
                  <li key={point} className="flex gap-3">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300/80" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3 md:mt-9">
                <a href="#hero-form" className={s.ctaPrimary}>
                  {CTA_LABEL}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#deliverables" className={s.ctaSecondary}>
                  See a Sample Finding
                </a>
              </div>
              <p className="mt-6 text-xs text-white/60">
                Last updated <time dateTime={LAST_UPDATED}>January 2, 2027</time>
              </p>
            </div>

            <HeroFormCard
              formId="cybersecurity_services_hero"
              title="What do you need to protect?"
              messageLabel="What is the software, and why now?"
              messagePlaceholder="For example: a customer portal, and a large client has sent us a security questionnaire..."
            />
          </div>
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

          <Section id="services">
            <Header
              id="services-heading"
              copy={{
                kicker: "What we do",
                title: "Our cybersecurity services",
                lead: "Begin with one assessment, or with a report you already have. You do not need all seven.",
              }}
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {SERVICES.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className={`${s.cardBase} flex flex-col p-7 md:last:odd:col-span-2`}>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-sky-500/20 to-cyan-400/5 text-cyan-300">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-xl font-medium tracking-tight">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/65">{item.body}</p>
                    <p className={`mt-5 ${cardLabel}`}>What we look at</p>
                    <Bullets items={item.reviewed} label={`${item.title}: what we look at`} className="mt-3 text-sm text-white/65" />
                    <p className={`mt-5 ${cardLabel}`}>What you receive</p>
                    <Bullets items={item.deliverables} label={`${item.title}: deliverables`} className="mt-3 text-sm text-white/65" />
                    <p className="mt-5 border-t border-white/[0.06] pt-4 text-sm leading-relaxed text-white/80">
                      <span className="text-white/60">Afterward: </span>
                      {item.next}
                    </p>
                  </article>
                );
              })}
            </div>
            <div className={`${s.cardBase} mt-6 p-7`}>
              <h3 className="text-lg font-medium tracking-tight">Not part of this service</h3>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/65">
                These need a specialist security company. If one of them is what you are looking for, we will tell you in
                the first conversation.
              </p>
              <Bullets items={NOT_INCLUDED} label="Not part of this service" className="mt-4 text-sm text-white/65" />
            </div>
          </Section>

          <Section id="overview">
            <Header
              id="overview-heading"
              copy={{
                kicker: "The basics",
                title: "Where security work fits in software",
                lead: "Testing tells you where you are weak. Engineering decides whether you stay that way. You need both, at different times.",
              }}
            />
            <LifecycleDiagram />
            <p className={`mt-8 ${body}`}>
              Cybersecurity is a wide field. Firewalls, laptops and staff training protect the office. They do little for a
              web application that is open to the internet, because its visitors are supposed to get in. What they may do
              once they are inside is decided by your code, and that is the part we work on.
            </p>
            <p className={`mt-4 ${body}`}>
              The US cybersecurity agency, CISA, asks software makers to treat security as{" "}
              <Ext href="https://www.cisa.gov/securebydesign">a core business requirement and not only a technical feature</Ext>,
              from the design stage onward. For a small company that can be simple: decide the access rules before the
              screens are drawn, and test them with each release. The automated part belongs to our{" "}
              <A href={DEVOPS_PATH}>DevOps services</A>.
            </p>
          </Section>

          <Section id="types">
            <Header
              id="types-heading"
              copy={{
                kicker: "Terms compared",
                title: "Security assessment, audit or penetration test?",
                lead: "Providers use these words loosely, and quotes are hard to compare as a result. Start with the question you want answered.",
              }}
            />
            <DataTable
              caption="Vulnerability assessment, application security assessment, penetration test, security audit and compliance audit compared"
              head={["Type", "Question it answers", "How it is done", "Its limit"]}
              rows={TYPES.map((r) => ({ key: r.name, cells: [r.name, r.question, r.how, r.not] }))}
            />
            <h3 className={h3Class}>Should testers see your code?</h3>
            <p className={`mt-3 ${body}`}>
              Many buyers hide the code to make the test “realistic”. OWASP, a nonprofit for software security,{" "}
              <Ext href={ASVS_ASSESSMENT}>discourages testing without code or documents</Ext>, even for its lowest level. An
              attacker has months. Your testers have days, and should not spend them guessing. Give them documents, test
              accounts and a developer who answers questions.
            </p>
          </Section>

          <Section id="independence">
            <Header
              id="independence-heading"
              copy={{
                kicker: "Independence",
                title: "Who should test your software?",
                lead: "Sometimes not us. Ordering the wrong kind of report is an expensive mistake, and an easy one to avoid.",
              }}
            />
            <DataTable
              caption="Who should carry out a security test in different situations"
              head={["Your situation", "Who should do it", "Why"]}
              rows={WHO_TESTS.map((r) => ({ key: r.situation, cells: [r.situation, r.who, r.why] }))}
            />
            <p className={`mt-8 ${body}`}>
              Independent does not always mean external. PCI DSS, for example, accepts{" "}
              <Ext href="https://learn.microsoft.com/en-us/entra/standards/pci-requirement-11">a qualified tester from inside your company</Ext>{" "}
              if that person is organizationally independent. Customers can be stricter, so ask before you pay for an
              outside test.
            </p>
          </Section>

          <Section id="example">
            <Header
              id="example-heading"
              copy={{
                kicker: "Worked example",
                title: "Why the scanner’s order is the wrong order",
                lead: "Five findings from a customer portal. The portal is invented, but each of these weaknesses is common.",
              }}
            />
            <DataTable
              caption="Five example findings with the scanner’s rating, the context and the order in which to fix them"
              head={["Finding", "Scanner says", "In this application", "Fix order"]}
              rows={EXAMPLE.map((r) => ({ key: r.key, cells: [r.finding, r.scanner, r.context, r.order] }))}
            />
            <p className={`mt-8 ${body}`}>
              A team that works from the scanner’s list starts with the image library and never hears about the first three.
              The tool is not broken. It knows the library’s version number, but it does not know that an invoice belongs to
              one customer.
            </p>
            <p className={`mt-4 ${body}`}>
              The common severity score, CVSS, has the same limit. Its own guide says the base score{" "}
              <Ext href="https://www.first.org/cvss/v4.0/user-guide">measures severity and should not be used alone to assess risk</Ext>.
              We add three questions: can someone reach it, what would they get, and is it already being used in attacks? For
              the last one, CISA keeps{" "}
              <Ext href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog">a public list of weaknesses that are being exploited</Ext>.
            </p>
            <InlineCta
              label="Ask About Your Report"
              text="Do you already have a long list of findings? Tell us how many and where they came from. We will explain how we would sort them."
            />
          </Section>

          <Section id="risks">
            <Header
              id="risks-heading"
              copy={{
                kicker: "What goes wrong",
                title: "Common application security risks",
                lead: (
                  <>
                    Broken access control is{" "}
                    <Ext href="https://top10.owasp.org/2025/A01_2025-Broken_Access_Control">number one in the OWASP Top 10</Ext>, and
                    tools are poor at finding it. So it gets the most time in our assessments.
                  </>
                ),
              }}
            />
            <DataTable
              caption="Common application security risks, their business consequences and what we check"
              head={["Risk", "In plain words", "What it can cost", "What we check"]}
              rows={RISKS.map((r) => ({ key: r.risk, cells: [r.risk, r.plain, r.cost, r.check] }))}
            />
            <h3 className={h3Class}>Does your application use AI?</h3>
            <p className={`mt-3 ${body}`}>
              A chatbot or document reader adds a risk that the table does not cover. Instructions hidden in an email, a
              file or a web page can steer the model. This is called prompt injection, and OWASP’s 2026 guidance says that{" "}
              <Ext href="https://genai.owasp.org/llm2026/llm012026-prompt-injection/">no reliable prevention exists today</Ext>.
              So we do not ask only whether the model can be fooled. We assume that it can, and check what it could then
              reach:
            </p>
            <Bullets items={AI_CHECKS} label="What we check in AI features" className="mt-5 max-w-3xl text-white/65" />
          </Section>

          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we work",
                title: "Our security assessment process",
                lead: "Eight steps, from the first conversation to a confirmed fix.",
              }}
            />
            <ol className="mt-12 space-y-4">
              {PHASES.map((p, i) => (
                <li key={p.title} className={`${s.cardBase} grid gap-3 p-6 md:grid-cols-[14rem_1fr] md:gap-8`}>
                  <div>
                    <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-1 text-lg font-medium tracking-tight">{p.title}</h3>
                  </div>
                  <div>
                    <p className="leading-relaxed text-white/65">{p.text}</p>
                    <p className="mt-3 text-sm text-white/80">
                      <span className="text-white/60">Result: </span>
                      {p.output}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <h3 className={h3Class}>What we need from your team</h3>
            <Bullets items={CLIENT_ROLE} label="What we need from your team" className="mt-5 max-w-3xl text-white/65" />
          </Section>

          <Section id="deliverables">
            <Header
              id="deliverables-heading"
              copy={{
                kicker: "The report",
                title: "What you receive",
                lead: "A report is useful if a manager can decide from it and a developer can work from it.",
              }}
            />
            <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <Bullets items={DELIVERABLES} label="Parts of the report" className="text-white/65" />
              <figure className="rounded-2xl border border-cyan-400/20 bg-[#0a0b0d] p-6 md:p-7">
                <h3 className="text-lg font-medium tracking-tight">Sample finding</h3>
                <dl className="mt-4 divide-y divide-white/[0.06] text-sm leading-relaxed">
                  {SAMPLE_FINDING.map((row) => (
                    <div key={row.label} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr] sm:gap-4">
                      <dt className="text-white/60">{row.label}</dt>
                      <dd className="text-white/80">{row.text}</dd>
                    </div>
                  ))}
                </dl>
                <figcaption className="mt-4 text-sm text-white/60">An invented example, not taken from a client’s report.</figcaption>
              </figure>
            </div>
          </Section>

          <Section id="engineering">
            <Header
              id="engineering-heading"
              copy={{
                kicker: "Security and engineering",
                title: "Patch the symptom, or fix the cause?",
                lead: "A finding names one page. Its cause is often in the design, where it can affect many others.",
              }}
            />
            <DataTable
              caption="Quick patch compared with a lasting fix, for each part of an application"
              head={["Where", "Quick patch", "Lasting fix"]}
              rows={LAYERS.map((r) => ({ key: r.layer, cells: [r.layer, r.patch, r.fix] }))}
            />
            <p className={`mt-8 ${body}`}>
              Sometimes the patch is right for tonight and the lasting fix for next month. We say which is which. The
              lasting version is ordinary software work: changing an <A href={API_PATH}>API</A>, moving a rule into shared
              code, or reviewing the <A href={ARCHITECTURE_PATH}>architecture</A>. That is why it helps when the people who
              explain the finding also build software. Our guide to <A href={SECRETS_GUIDE}>managing secrets</A> covers the
              last row.
            </p>
            <h3 className={h3Class}>What if you cannot fix it now?</h3>
            <p className={`mt-3 ${body}`}>
              A supplier may have no update yet, or the fix may need a redesign. Then reduce the exposure: switch the
              feature off, limit who can reach it, or watch it closely. Write down who accepted the remaining risk, why, and
              the date on which you will look again. Without that date, a temporary exception tends to become permanent.
            </p>
          </Section>

          <Section id="who">
            <Header
              id="who-heading"
              copy={{ kicker: "Who we help", title: "Who needs these services?", lead: "The risk depends on what your software does, more than on the size of your company." }}
            />
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {WHO.map((item) => (
                <article key={item.title} className={`${s.cardBase} p-6`}>
                  <h3 className="font-medium text-white/90">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{item.text}</p>
                </article>
              ))}
            </div>
          </Section>

          <Section id="when">
            <Header
              id="when-heading"
              copy={{
                kicker: "Timing",
                title: "When should you assess your security?",
                lead: "An event is a better reason than a date in the calendar, because the scope is clear.",
              }}
            />
            <DataTable
              caption="Events that call for a security assessment and what to focus on"
              head={["When", "Focus on"]}
              rows={TRIGGERS.map((r) => ({ key: r.when, cells: [r.when, r.focus] }))}
            />
            <h3 className={h3Class}>Is a schedule set for you?</h3>
            <p className={`mt-3 ${body}`}>
              Sometimes. Where its penetration testing rules apply, PCI DSS asks for a test{" "}
              <Ext href="https://listings.pcisecuritystandards.org/documents/PCI-DSS-v4-0-SAQ-D-Merchant.pdf">at least every 12 months and after significant changes</Ext>.
              For health data, you may read that HIPAA demands a yearly test. That comes from{" "}
              <Ext href="https://www.federalregister.gov/documents/2025/01/06/2024-30983/hipaa-security-rule-to-strengthen-the-cybersecurity-of-electronic-protected-health-information">a rule proposed in January 2025</Ext>,
              and we found no final version when we checked on January 2, 2027. Customer contracts can set their own dates,
              so read those as well.
            </p>
            <h3 className={h3Class}>Leave time for the fixes</h3>
            <p className={`mt-3 ${body}`}>
              Do not plan the assessment for the last week before a launch. You would learn about the problems and have no
              time to solve them. Between assessments, regular updates are part of{" "}
              <A href={SUPPORT_PATH}>software maintenance</A>.
            </p>
          </Section>

          <Section id="standards">
            <Header
              id="standards-heading"
              copy={{
                kicker: "Frameworks",
                title: "OWASP and NIST: what each one is for",
                lead: "These are good references. None of them is a seal of approval. We checked the versions on January 2, 2027.",
              }}
            />
            <DataTable
              caption="OWASP Top 10, API Security Top 10, ASVS, WSTG and NIST CSF compared"
              head={["Reference", "What it is", "Useful for", "Its limit"]}
              rows={REFERENCES.map((r) => ({ key: r.key, cells: [r.name, r.is, r.use, r.limit] }))}
            />
            <p className={`mt-8 ${body}`}>
              We agree in the scope which reference applies. For ASVS, OWASP says{" "}
              <Ext href="https://github.com/OWASP/ASVS/blob/master/5.0/en/0x03-What-is-the-ASVS.md">most applications should aim for level 2</Ext>,
              which is about 70% of its requirements. That is a lot for a first assessment, so many teams start with level 1.
              The report lists the requirements we checked. “Based on OWASP” without that list tells you very little.
            </p>
          </Section>

          <Section id="compliance">
            <Header
              id="compliance-heading"
              copy={{
                kicker: "Compliance",
                title: "SOC 2, ISO 27001, PCI DSS, HIPAA and GDPR compared",
                lead: "One is a report, two are standards and two are laws. A security assessment can support all five and replaces none.",
              }}
            />
            <DataTable
              caption="SOC 2, ISO/IEC 27001, PCI DSS, HIPAA and GDPR: what they are, who decides and how we help"
              head={["Name", "What it is", "Who decides", "Where we can help"]}
              rows={ASSURANCE.map((r) => ({ key: r.key, cells: [r.name, r.is, r.who, r.help] }))}
            />
            <h3 className={h3Class}>Do you sell software in the EU?</h3>
            <p className={`mt-3 ${body}`}>
              The Cyber Resilience Act covers software products sold there, including many that customers install, such as
              mobile and desktop apps. Since September 11, 2026, their manufacturers must{" "}
              <Ext href="https://digital-strategy.ec.europa.eu/en/policies/cra-reporting">send an early warning within 24 hours and a full notification within 72 hours</Ext>{" "}
              of learning that a weakness is being exploited, or of a severe incident. The reporting duty{" "}
              <Ext href="https://digital-strategy.ec.europa.eu/en/policies/cra-summary">also applies to products already on the market</Ext>.
              Most other duties follow on December 11, 2027. Software used only through a browser may fall outside the Act,
              so ask a lawyer whether yours is covered.
            </p>
            <p className={`mt-4 ${body}`}>
              The engineering part is easier to prepare early. You need a current list of the libraries in each version, an
              address where people can report a weakness, and a way to release a fix quickly. We can help build these.
              Reporting remains your responsibility.
            </p>
            <p className={`mt-8 ${body}`}>
              This is general information and not legal advice. We do not declare software or companies compliant.
            </p>
          </Section>

          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budget",
                title: "What affects cost and timeline",
                lead: "The number of roles and rules usually matters more than the number of pages.",
              }}
            />
            <DataTable
              caption="Factors that lower or raise the cost and time of a security assessment"
              head={["Factor", "Quicker and cheaper when", "Slower and costlier when"]}
              rows={COSTS.map((r) => ({ key: r.factor, cells: [r.factor, r.less, r.more] }))}
            />
            <p className={`mt-8 ${body}`}>
              Keep part of the budget for the fixes. When you compare quotes, ask whether a retest is included and how much
              of the work is done by a person. A very low price often means a scan.
            </p>
          </Section>

          <Section id="choosing">
            <Header
              id="choosing-heading"
              copy={{
                kicker: "Why ClickMasters",
                title: "How to choose a cybersecurity company",
                lead: "You are about to show someone your weak points. These six questions help you decide who, and the last column holds our own answers.",
              }}
            />
            <DataTable
              caption="Questions to ask a cybersecurity company, and ClickMasters’ answers"
              head={["Ask", "Why it matters", "Our answer"]}
              rows={CHOOSING.map((r) => ({ key: r.ask, cells: [r.ask, r.why, r.ours] }))}
            />
            <p className={`mt-8 ${body}`}>
              We are a software development company with a security service, not a security company with a monitoring center.
              If your main need is to have weaknesses in an application understood and repaired, that is an advantage. If you
              need round-the-clock defense, choose a specialist.
            </p>
          </Section>

          <Section id="estimate">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300/80">
                  <span className="font-mono tracking-normal text-white/60">{String(TOC.findIndex((t) => t.id === "estimate") + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-cyan-300/40" />
                  Next step
                </p>
                <h2 id="estimate-heading" className={h2Class}>
                  Start with the application that worries you
                </h2>
                <p className={s.lead}>
                  Tell us about one system and what is at stake. We will recommend the kind of work that fits, even if the
                  answer is an independent testing firm.
                </p>
                <h3 className="mt-10 text-lg font-medium tracking-tight">Helpful to include</h3>
                <Bullets items={TO_SEND} className="mt-4 text-sm text-white/65" />
              </div>
              <div className={`${s.cardBase} self-start p-6 md:p-8`}>
                <h3 className="text-xl font-medium tracking-tight">Discuss your project</h3>
                <p className="mb-6 mt-2 text-sm leading-relaxed text-white/65">
                  We aim to reply within {REPLY_TIME_HOURS} hours with questions. Once the scope is clear, you
                  receive a free written quote with what is included, the milestones and an expected timeline.
                </p>
                <ContactForm
                  compact
                  formId="cybersecurity_services_project"
                  messageLabel="What should we look at?"
                  messagePlaceholder="The application, the kind of data, your deadline and any existing report..."
                />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  Please do not send passwords, reports or details of a weakness through this form. We will agree a safe way
                  to share them. We use your details to respond to your inquiry; see our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Cybersecurity services FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related services" items={RELATED_SERVICES} />
              <LinkList title="Security guides" items={RELATED_GUIDES} />
            </div>
            <Link href={PILLAR_PATH} className={`${s.cardBase} group mt-6 flex items-center justify-between gap-4 p-6`}>
              <span>
                <span className="block text-xs uppercase tracking-[0.3em] text-white/60">Part of our practice</span>
                <span className="mt-2 block text-xl font-medium tracking-tight group-hover:text-cyan-100">
                  AI, Data &amp; Cloud Development overview
                </span>
                <span className="mt-1 block text-sm text-white/60">Compare every AI, data and cloud service in one place.</span>
              </span>
              <Plug aria-hidden="true" className="h-6 w-6 shrink-0 text-cyan-300" />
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
              What would you not want a customer to find first?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Tell us about your application, your deadline and any findings you already have. We will say what we would
              check first and who should do it.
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

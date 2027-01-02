// DevOps Services page (/ai-data-cloud-development/devops-services).
// Supporting page of the AI, Data & Cloud pillar; moved from /services/devops-services
// (301 in next.config.ts). See docs/SEO-DEVOPS-SERVICES-2027-01.md.
//
// Keyword ownership:
// - this page:  "devops services" (+ company, consulting, implementation, as a service, transformation,
//               managed). DevSecOps, SRE and platform engineering are short sections, because no
//               dedicated service page exists for them. Angle: where a release really waits, which
//               tool defaults surprise teams, and what not to build.
// - /services/ci-cd-implementation: a pipeline as a project of its own.
// - /ai-data-cloud-development/cloud-migration: moving systems that already exist.
// - /services/cloud-application-development: building new cloud software.
// - /software-development/software-maintenance-support: fixing and updating the application itself.
// - /resources/cloud-devops/*: informational questions. /cost/devops-services-cost: the cost query.
//
// Claims policy: no prices, durations, savings, deployment metrics, client counts, certifications or
// partnerships; no 24/7 cover, uptime or compliance promise. Working practices come from
// content/about.ts (security page). Worked examples are invented and say so.
// Vendor behavior and plan limits change: recheck DEFAULTS and CLOUDS against the linked documentation.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  Boxes,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  GitBranch,
  LayoutTemplate,
  LifeBuoy,
  Plug,
  Rocket,
  ServerCog,
  ShieldCheck,
} from "lucide-react";
import { canonicalUrl } from "@/lib/site";
import { REPLY_TIME_HOURS } from "@/lib/company";
import { PILLARS } from "@/lib/pillars";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ContactForm } from "@/app/contact/contact-form";
import { OnThisPage, type TocItem } from "./OnThisPage";
import { DataTable, Ext, Header as SectionHeader, InlineCta, Section, h2Class, wrap } from "./ServicePageParts";
import { A, Bullets, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const DEVOPS_SERVICES_PATH = "/ai-data-cloud-development/devops-services";
const PILLAR_PATH = "/ai-data-cloud-development";

/**
 * Current address of a sibling service, read from the pillar so it follows that page when
 * it moves. Fails the build, rather than linking to the wrong page, if the label changes.
 */
function siblingPath(label: string): string {
  const service = PILLARS["ai-data-cloud-development"].services.find((x) => x.label === label);
  if (!service) throw new Error(`No AI, Data & Cloud service labelled "${label}" in lib/pillars.ts`);
  return service.href;
}

const CLOUD_APPS_PATH = siblingPath("Cloud Application Development");
const MIGRATION_PATH = siblingPath("Cloud Migration");
const SECURITY_SERVICES_PATH = siblingPath("Cybersecurity Services");
const CI_CD_PATH = "/services/ci-cd-implementation/";
const QA_PATH = "/services/qa-software-testing/";
const STAFF_PATH = "/services/it-staff-augmentation/";
const SUPPORT_PATH = "/software-development/software-maintenance-support";
const AWS_PATH = "/technologies/aws/";
const AZURE_PATH = "/technologies/azure/";
const GOOGLE_CLOUD_PATH = "/technologies/google-cloud/";
const TERRAFORM_PATH = "/technologies/terraform/";
const DOCKER_PATH = "/technologies/docker/";
const KUBERNETES_PATH = "/technologies/kubernetes/";
const COST_GUIDE = "/cost/devops-services-cost/";
const DB_CHANGES_GUIDE = "/resources/software-engineering/zero-downtime-database-migrations/";

const TITLE = "DevOps Services & Consulting for US Teams | ClickMasters";
const DESCRIPTION =
  "DevOps services for US software teams: CI/CD pipelines, infrastructure as code, containers, monitoring and security checks, built in accounts you own.";
const H1 = "DevOps Services That Make Software Releases Routine";
const CTA_LABEL = "Request a DevOps Assessment";
const LAST_UPDATED = "2027-01-02";

const TOC: TocItem[] = [
  { id: "services", label: "Services" },
  { id: "what", label: "What DevOps means" },
  { id: "example", label: "Worked example" },
  { id: "pipelines", label: "CI/CD pipelines" },
  { id: "infrastructure", label: "Infrastructure as code" },
  { id: "containers", label: "Containers and Kubernetes" },
  { id: "defaults", label: "Surprising defaults" },
  { id: "monitoring", label: "Monitoring" },
  { id: "security", label: "DevSecOps" },
  { id: "reliability", label: "SRE" },
  { id: "platform", label: "Platform engineering" },
  { id: "clouds", label: "AWS, Azure, Google Cloud" },
  { id: "models", label: "Ways to work with us" },
  { id: "process", label: "Process" },
  { id: "challenges", label: "Common problems" },
  { id: "tools", label: "Tools" },
  { id: "compare", label: "DevOps vs. SRE and others" },
  { id: "cost", label: "Cost and timeline" },
  { id: "choosing", label: "Choosing a company" },
  { id: "estimate", label: "Start a project" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "AI, Data & Cloud Development", path: PILLAR_PATH },
  { name: "DevOps Services", path: DEVOPS_SERVICES_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader toc={TOC} {...props} />;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const HERO_POINTS = [
  "We find where releases wait before we recommend a tool",
  "Everything is built in your repositories and cloud accounts",
  "You receive runbooks and training, so you can run it without us",
];

const SERVICES: { icon: typeof Boxes; title: string; body: ReactNode; deliverables: string[] }[] = [
  {
    icon: ClipboardList,
    title: "DevOps consulting and assessment",
    body: "We follow a real change from commit to production, review your infrastructure and access, and say what to fix first. You can stop after this step and do the work yourself.",
    deliverables: ["Map of your release process, with waiting times", "Risks in order of importance", "A roadmap with effort for each step"],
  },
  {
    icon: GitBranch,
    title: "CI/CD pipeline development",
    body: <>Automated builds, tests and deployments for each application, with approvals where you want them. If a pipeline is all you need, see <A href={CI_CD_PATH}>CI/CD implementation</A>.</>,
    deliverables: ["Pipeline stored as code", "One tested package used in every environment", "A rehearsed way back"],
  },
  {
    icon: ServerCog,
    title: "Infrastructure as code and cloud automation",
    body: "We describe networks, servers, databases and permissions in files that can be reviewed and run again. Existing environments can be brought under control without rebuilding them.",
    deliverables: ["Environment definitions in your repository", "Review step for every change", "Scheduled check for manual changes"],
  },
  {
    icon: Boxes,
    title: "Containers and Kubernetes",
    body: "We package applications in containers and choose the simplest platform that can run them. If Kubernetes is the right answer, we set it up with an upgrade plan.",
    deliverables: ["Container images with a rebuild schedule", "Written reason for the platform", "Upgrade and access plan"],
  },
  {
    icon: Activity,
    title: "Monitoring and reliability",
    body: "Measurements, logs and alerts that show what your users experience. We set reliability targets with you and give each alert an owner and an instruction.",
    deliverables: ["Dashboards for the services that matter", "Alerts linked to runbooks", "Agreed reliability targets"],
  },
  {
    icon: ShieldCheck,
    title: "DevSecOps",
    body: "Security checks that run with every change: your code, its dependencies, container images, infrastructure files and accidentally committed passwords.",
    deliverables: ["Automated checks in the pipeline", "Rules for what blocks a release", "Short-lived access in place of stored keys"],
  },
  {
    icon: LayoutTemplate,
    title: "Platform engineering",
    body: "For companies with several development teams: templates and self-service environments, so each team does not have to solve the same problem again.",
    deliverables: ["A standard path for new services", "Templates with security built in", "Documentation that developers can follow alone"],
  },
  {
    icon: LifeBuoy,
    title: "DevOps as a service",
    body: "Ongoing work on your pipelines, infrastructure, upgrades and cloud costs, for teams that do not need a full-time DevOps engineer. Hours and responsibilities are agreed in writing.",
    deliverables: ["Agreed scope and support hours", "Regular upgrades and cost reviews", "Record of every change"],
  },
];

const FIT: { service: string; link?: string; owns: string; say: string }[] = [
  { service: "DevOps services", owns: "How software is released and run", say: "“Every release is a stressful evening.”" },
  { service: "CI/CD implementation", link: CI_CD_PATH, owns: "One pipeline, as a project of its own", say: "“We only need automatic tests and deployment.”" },
  { service: "Cloud migration", link: MIGRATION_PATH, owns: "Moving existing systems to another place", say: "“Our data center contract ends next year.”" },
  { service: "Cloud application development", link: CLOUD_APPS_PATH, owns: "Building new software for the cloud", say: "“We want to launch a new product.”" },
  { service: "Software maintenance", link: SUPPORT_PATH, owns: "Fixing and updating the application itself", say: "“We have bugs and nobody to fix them.”" },
  { service: "Cybersecurity services", link: SECURITY_SERVICES_PATH, owns: "Security assessments, penetration test support and fixes", say: "“A customer wants a security report.”" },
];

/** Invented team. Totals are quoted in the text: 11 hours of work, 7 working days of waiting. */
const CHANGE_PATH: { step: string; work: string; wait: string; fix: string }[] = [
  { step: "Code review", work: "1 hour", wait: "1 day", fix: "Smaller changes, and an agreed time to respond" },
  { step: "Manual testing", work: "6 hours", wait: "2 days, for the shared test environment", fix: "Automated tests for the main tasks, and a temporary environment for each change" },
  { step: "Building the package", work: "1 hour", wait: "None", fix: "Built once by the pipeline" },
  { step: "Waiting for release day", work: "None", wait: "4 days", fix: "Approve each change when it is ready, not on a fixed day" },
  { step: "Deploying by hand", work: "2 hours", wait: "None", fix: "Automated deployment with a way back" },
  { step: "Checking production", work: "1 hour", wait: "None", fix: "Automatic health checks and alerts" },
];

/** DORA's current five measures. */
const METRICS: { name: string; means: string; tells: string }[] = [
  { name: "Change lead time", means: "From commit to running in production", tells: "Where changes wait" },
  { name: "Deployment frequency", means: "How often you deploy", tells: "Whether changes are small enough" },
  { name: "Failed deployment recovery time", means: "How long it takes to recover from a bad deployment", tells: "Whether the way back works" },
  { name: "Change fail rate", means: "Share of deployments that need a rollback or urgent fix", tells: "Whether tests catch what matters" },
  { name: "Deployment rework rate", means: "Share of deployments that were unplanned, because of an incident", tells: "How much time goes to repairs" },
];

const PIPELINE: { name: string; does: string; stops: string }[] = [
  { name: "Commit", does: "A developer submits a small change for review", stops: "No reviewer approval" },
  { name: "Build", does: "The package is built once and given a unique version", stops: "Build fails" },
  { name: "Test and scan", does: "Automated tests and security checks run together", stops: "A test fails, or a serious weakness is found" },
  { name: "Staging", does: "The same package runs in a copy of production", stops: "Main user tasks do not work" },
  { name: "Approval", does: "A named person approves, if you want this step", stops: "Nobody approves" },
  { name: "Production", does: "A few users get the new version first, then everyone", stops: "Errors rise, so traffic returns to the old version" },
];

const RELEASE_TYPES: { name: string; how: string; suits: string; cost: string }[] = [
  { name: "Rolling update", how: "Copies are replaced a few at a time", suits: "Most web applications", cost: "Old and new versions run together for a while" },
  { name: "Blue-green", how: "A full second copy is prepared, then traffic is switched", suits: "Changes that need a quick way back", cost: "Two environments during the release" },
  { name: "Canary", how: "A small share of users gets the new version first", suits: "Busy systems with good monitoring", cost: "With little traffic, problems may not show" },
  { name: "Feature flag", how: "Code is deployed but switched off until you turn it on", suits: "Separating a launch date from a deployment", cost: "Old flags must be removed" },
];

const IAC_POINTS: ReactNode[] = [
  <><strong className="font-medium text-white/85">Review.</strong> A change to a firewall is proposed, read and approved like a change to the application. You can see who changed what, and why.</>,
  <><strong className="font-medium text-white/85">Repeat.</strong> Test and production come from the same files, with different sizes and settings. This removes many “it worked in staging” problems.</>,
  <><strong className="font-medium text-white/85">Rebuild.</strong> If an environment is lost, the files describe how to create it again. Your data still needs its own backups.</>,
  <><strong className="font-medium text-white/85">Configure.</strong> If you run your own servers, a configuration tool such as Ansible keeps their settings the same. Managed services often make this unnecessary.</>,
];

const PLATFORM_CHOICE: { situation: string; fits: string; why: string }[] = [
  { situation: "One website or web application", fits: "A managed web hosting service", why: "You deploy code. The provider looks after the servers" },
  { situation: "A few services, one or two teams", fits: "Managed containers, such as Amazon ECS, Google Cloud Run or Azure Container Apps", why: "You get containers, scaling and safe releases with no cluster to upgrade" },
  { situation: "Short jobs that run now and then", fits: "Serverless functions", why: "You pay when they run" },
  { situation: "Many services, several teams, shared rules", fits: "Managed Kubernetes", why: "One consistent way to run everything starts to repay the extra work" },
  { situation: "Software that is supplied for Kubernetes, or needs its features directly", fits: "Managed Kubernetes", why: "The requirement decides" },
  { situation: "Stable software on a virtual machine, rarely changed", fits: "Leave it, and automate patching and backups", why: "Containers would add work and solve nothing" },
];

/** Read at the source on January 2, 2027. */
const DEFAULTS: { key: string; tool: string; assume: string; says: ReactNode; action: string }[] = [
  {
    key: "k8s-rollback",
    tool: "Kubernetes",
    assume: "A failed release is rolled back automatically",
    says: <>It <Ext href="https://kubernetes.io/docs/concepts/workloads/controllers/deployment/#failed-deployment">reports the stalled release and takes no other action</Ext></>,
    action: "Have the pipeline watch the release and start the rollback",
  },
  {
    key: "ecs",
    tool: "Amazon ECS",
    assume: "The circuit breaker always has a version to return to",
    says: <>It needs <Ext href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html">an earlier completed deployment</Ext>. Without one, the release stalls. Rollback is an option you turn on</>,
    action: "Turn it on, and alert on failed deployments",
  },
  {
    key: "argo",
    tool: "Argo CD",
    assume: "Automatic sync removes what you delete and reverses manual changes",
    says: <><Ext href="https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/">Both are off by default</Ext>. Its rollback command does not work while automatic sync is on</>,
    action: "Decide on each setting. Go back by reverting the change in Git",
  },
  {
    key: "k8s-secrets",
    tool: "Kubernetes Secrets",
    assume: "Secrets are encrypted",
    says: <>They are <Ext href="https://kubernetes.io/docs/concepts/configuration/secret/">stored unencrypted in the cluster’s database by default</Ext></>,
    action: "Check what your provider encrypts, limit who can read them, or use a separate secret store",
  },
  {
    key: "tf-state",
    tool: "Terraform",
    assume: "Passwords stay out of its files",
    says: <>Secret values in the configuration are <Ext href="https://developer.hashicorp.com/terraform/language/state/sensitive-data">also saved in the state and plan files</Ext></>,
    action: "Store state remotely with encryption and limited access, and use temporary values where supported",
  },
  {
    key: "approval",
    tool: "GitHub Actions and GitLab",
    assume: "Any plan can require approval before production",
    says: <>For private repositories, GitHub includes <Ext href="https://docs.github.com/en/get-started/learning-about-github/githubs-plans">deployment protection rules in Enterprise</Ext>. GitLab includes <Ext href="https://docs.gitlab.com/ci/environments/deployment_approvals/">deployment approvals in Premium and Ultimate</Ext></>,
    action: "Check your plan before you design the approval step",
  },
  {
    key: "eks",
    tool: "Amazon EKS",
    assume: "An old Kubernetes version costs the same",
    says: <>After 14 months a version enters <Ext href="https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html">extended support, at an extra hourly charge</Ext>. Clusters created outside the AWS console are enrolled unless you choose otherwise</>,
    action: "Set the upgrade policy and plan upgrades for the year",
  },
];

const SIGNALS: { signal: string; answers: string; example: string }[] = [
  { signal: "Metrics", answers: "Is something wrong, and since when?", example: "Checkout errors rose from 14:05" },
  { signal: "Traces", answers: "Where in the system is the delay?", example: "The payment step waits for the address service" },
  { signal: "Logs", answers: "What exactly happened?", example: "The address service reports an expired certificate" },
];

const SECURITY_CHECKS: { stage: string; check: string; finds: string }[] = [
  { stage: "Before commit", check: "Secret scanning", finds: "Passwords and keys about to enter the code" },
  { stage: "Review", check: "Static analysis", finds: "Unsafe patterns in your own code" },
  { stage: "Build", check: "Dependency scanning", finds: "Known weaknesses in the libraries you use" },
  { stage: "Package", check: "Container image scanning", finds: "Outdated system packages in the image" },
  { stage: "Infrastructure", check: "Scanning of infrastructure files", finds: "Public storage, open ports, overly broad access" },
  { stage: "Staging", check: "Tests against the running application", finds: "Missing headers and weak sign-in handling" },
];

/** 30 days = 43,200 minutes. 0.5% = 216 min; 0.1% = 43.2; 0.05% = 21.6; 0.01% = 4.3. */
const BUDGETS: { target: string; allows: string; means: string }[] = [
  { target: "99.5%", allows: "3 hours 36 minutes", means: "Alerts must reach someone outside office hours too. One fault on a Friday night can use the whole month" },
  { target: "99.9%", allows: "43 minutes", means: "Someone must be able to start work at any hour, and recovery must be rehearsed" },
  { target: "99.95%", allows: "22 minutes", means: "Recovery has to be mostly automatic" },
  { target: "99.99%", allows: "4 minutes", means: "Nobody can react in time. The design itself must survive faults" },
];

const SRE_WORK: ReactNode[] = [
  <><strong className="font-medium text-white/85">Incidents.</strong> One person leads, one place holds the timeline, and customers hear from one source.</>,
  <><strong className="font-medium text-white/85">Reviews.</strong> After an incident, the team looks for causes in the system and not for someone to blame. Each action gets an owner and a date.</>,
  <><strong className="font-medium text-white/85">Capacity.</strong> Load tests before a busy season show which part fails first.</>,
  <><strong className="font-medium text-white/85">Recovery.</strong> Backups are restored as a test. Our guide to <A href="/resources/cloud-devops/disaster-recovery-rto-rpo/">recovery time and data loss targets</A> helps you set the goals.</>,
];

const CLOUDS: { key: string; name: ReactNode; run: string; access: ReactNode; know: ReactNode }[] = [
  {
    key: "aws",
    name: <A href={AWS_PATH}>AWS</A>,
    run: "Amazon ECS for most containers, EKS for Kubernetes, Lambda for functions. CloudWatch for monitoring",
    access: "IAM roles, with temporary credentials for the pipeline through OpenID Connect",
    know: <><Ext href="https://docs.aws.amazon.com/apprunner/latest/dg/what-is-apprunner.html">App Runner is closed to new customers</Ext>. AWS recommends Amazon ECS Express Mode instead, so older advice may be out of date</>,
  },
  {
    key: "azure",
    name: <A href={AZURE_PATH}>Microsoft Azure</A>,
    run: "App Service for web applications, Container Apps for containers, AKS for Kubernetes. Azure Monitor for monitoring",
    access: <>Microsoft recommends <Ext href="https://learn.microsoft.com/en-us/azure/devops/pipelines/library/connect-to-azure?view=azure-devops">workload identity federation</Ext> for Azure Pipelines, so no secret has to be stored</>,
    know: <>The older issuer for these connections <Ext href="https://learn.microsoft.com/en-us/azure/devops/pipelines/library/connect-to-azure?view=azure-devops">retires on July 1, 2027</Ext>. Check connections that were set up earlier. Container Apps gives <Ext href="https://learn.microsoft.com/en-us/azure/container-apps/compare-options">no direct access to Kubernetes</Ext></>,
  },
  {
    key: "google",
    name: <A href={GOOGLE_CLOUD_PATH}>Google Cloud</A>,
    run: "Cloud Run for containers, GKE for Kubernetes. Google Cloud Observability for monitoring",
    access: <><Ext href="https://docs.cloud.google.com/iam/docs/workload-identity-federation-with-deployment-pipelines">Workload Identity Federation</Ext> works with GitHub Actions, GitLab and Azure DevOps</>,
    know: <>Cloud Run can <Ext href="https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration">split traffic between versions and return to an old one at once</Ext>, but it does not repeat the health checks on the old version first</>,
  },
];

const MODELS: { name: string; suits: string; get: string; responsible: string }[] = [
  { name: "Assessment", suits: "You know releases are a problem, but not what to fix first", get: "Findings and a roadmap", responsible: "You. We only need read access" },
  { name: "Implementation project", suits: "You need pipelines, infrastructure code or monitoring set up once", get: "A working system, documents and training", responsible: "You, after the handover" },
  { name: "DevOps as a service", suits: "You have ongoing work, but not enough for a full-time engineer", get: "Regular upgrades, improvements and agreed support", responsible: "Shared, as the agreement states" },
  { name: "Embedded engineer", suits: "Your platform team needs more hands", get: "An engineer who works in your team and your tools", responsible: "You. Your team leads the work" },
  { name: "Rescue", suits: "The person who built it has left and nothing is written down", get: "Access, backups and monitoring first, then documentation and repairs", responsible: "Agreed at the start, step by step" },
];

const HIRE_OR_SERVICE: { option: string; fits: string; plan: string }[] = [
  { option: "Hire", fits: "There is work every day, and production knowledge has to stay in the company", plan: "Vacations, nights and resignations. One person cannot cover them all" },
  { option: "Use a service", fits: "The work comes in bursts, or needs several skills for a short time", plan: "Time from your developers, and a clear answer on what happens outside support hours" },
  { option: "Service first, then hire", fits: "You need progress now, and the right person may take months to find", plan: "A date on which the new engineer takes over, and overlap before it" },
];

const PHASES: { title: string; text: ReactNode; output: string }[] = [
  { title: "Assessment", text: "We follow two or three recent changes from commit to production, and read the scripts, access lists and cloud bill. We also talk to the people who do the releases.", output: "Map of the current process, with risks and waiting times" },
  { title: "Goals and starting figures", text: "We agree what should improve and measure it first. Without a starting figure, nobody can say later whether the work helped.", output: "Starting measurements and agreed goals" },
  { title: "Design and tool choice", text: "We keep the tools that work. Each new one needs a reason, an owner and a known running cost.", output: "Short design document, with the alternatives" },
  { title: "First pipeline", text: "One real application goes first, from commit to production. It is useful straight away and shows what the others will need.", output: "Working pipeline and a rehearsed rollback" },
  { title: "Infrastructure and access", text: <>Environments are described in code, usually with <A href={TERRAFORM_PATH}>Terraform</A>. Existing resources are imported, and stored keys are replaced with temporary access.</>, output: "Infrastructure code, and an access list you approve" },
  { title: "Security and monitoring", text: "Checks start as warnings so that old findings do not stop all work. They begin to block releases once the team has cleared the serious ones.", output: "Security rules, dashboards and alerts with runbooks" },
  { title: "Validation", text: "We break things on purpose in a test environment: a bad release, a lost server, a restore from backup.", output: "Test record with measured recovery times" },
  { title: "Rollout and handover", text: "Other applications follow, while your team does more of the work and we do less. The last one should be yours, with us watching.", output: "Runbooks, diagrams and training" },
  { title: "Review and improvement", text: "We compare the results with the starting figures, and agree what to do next or where to stop.", output: "Before-and-after comparison" },
];

const CLIENT_ROLE = [
  "One person who can decide on priorities and approve changes to production",
  "A developer who knows the application, with time set aside for questions and reviews",
  "Read access to code, cloud accounts and the bill first. Wider access comes later, only where the work needs it",
  "Dates to avoid, such as a product launch or your busiest season",
];

const CHALLENGES: { problem: string; looks: string; action: ReactNode }[] = [
  { problem: "Manual deployments", looks: "One person knows the steps, and is on vacation", action: "Write the steps down, then turn them into a pipeline one at a time" },
  { problem: "Different environments", looks: "“It worked in staging”", action: "Build one package, and create environments from the same files" },
  { problem: "Configuration drift", looks: "A manual fix disappears with the next deployment", action: "Limit manual changes, and compare code with reality on a schedule" },
  { problem: "Slow releases", looks: "Finished work waits for a release day", action: "Measure the waiting first, then make changes smaller" },
  { problem: "Unreliable pipelines", looks: "People press “retry” until it turns green", action: <>Repair or remove unstable tests. Our guide to <A href="/resources/qa-testing/regression-testing-without-slowing-releases/">regression testing</A> explains how</> },
  { problem: "Too much infrastructure", looks: "A small product runs on a platform built for a large one", action: "Remove parts nobody would miss, or move to a managed service" },
  { problem: "Kubernetes upkeep", looks: "Upgrades are postponed until a version is no longer supported", action: "Schedule upgrades, or move to managed containers" },
  { problem: "Poor monitoring", looks: "Customers report problems first", action: "Measure what users do, and delete alerts that need no action" },
  { problem: "Security gaps", looks: "A permanent cloud key is stored in the pipeline", action: "Temporary access, limited rights and automatic scanning" },
  { problem: "Rising cloud bill", looks: "Nobody can say which product causes the cost", action: <>Label every resource, switch off test systems at night, then adjust sizes. See <A href="/resources/cloud-devops/cloud-cost-optimization/">cloud cost optimization</A></> },
  { problem: "Unclear ownership", looks: "An alert goes to a channel that nobody reads", action: "One named owner for each service and each alert" },
  { problem: "No documentation", looks: "The same question is asked at every incident", action: "A short runbook for each alert, corrected after each use" },
];

const TOOLS: { area: string; options: ReactNode; choose: string }[] = [
  { area: "CI/CD", options: "GitHub Actions, GitLab CI/CD, Azure Pipelines, Jenkins", choose: "Use what comes with your code hosting. Jenkins suits unusual needs, but you maintain it yourself" },
  { area: "Infrastructure", options: <><A href={TERRAFORM_PATH}>Terraform</A>, OpenTofu, Ansible for servers</>, choose: "OpenTofu is open source and can encrypt its own state files. Terraform has HashiCorp’s support and services" },
  { area: "Containers", options: <><A href={DOCKER_PATH}>Docker</A>, managed containers, <A href={KUBERNETES_PATH}>Kubernetes</A></>, choose: "Start with managed containers, and move when there is a reason" },
  { area: "GitOps", options: "Argo CD, Flux", choose: "Useful with Kubernetes and several teams. Otherwise the pipeline can deploy directly" },
  { area: "Monitoring", options: "Prometheus, Grafana, OpenTelemetry, or your cloud’s own service", choose: "Collect data with OpenTelemetry, so you can change the product that stores it" },
  { area: "Security", options: "The scanners in your code hosting first, then specialist tools", choose: "Two tools whose findings get fixed are better than six that are ignored" },
];

const COMPARE: { practice: string; question: string; overlap: string }[] = [
  { practice: "DevOps", question: "How do we release and run software as one team?", overlap: "The shared way of working. The others build on it" },
  { practice: "CI/CD", question: "How does a change reach production safely?", overlap: "One part of DevOps, and often the first" },
  { practice: "DevSecOps", question: "How do we find security problems before release?", overlap: "DevOps with security checks and shared responsibility for them" },
  { practice: "SRE", question: "How reliable must this be, and are we meeting that?", overlap: "Applies engineering to operations, with targets and error budgets" },
  { practice: "Platform engineering", question: "How do many teams avoid solving the same problem?", overlap: "Turns good DevOps practices into an internal product" },
  { practice: "Cloud engineering", question: "How should networks, servers and services be designed?", overlap: "Supplies the environments that DevOps automates" },
];

const COSTS: { factor: string; less: string; more: string }[] = [
  { factor: "Applications", less: "A few, built in a similar way", more: "Many, in different languages and ages" },
  { factor: "Environments", less: "Test and production", more: "Several regions, or one for each customer" },
  { factor: "Starting point", less: "Code in Git, and some automated tests", more: "Manual builds, no tests, missing access" },
  { factor: "Infrastructure", less: "One cloud account with clear owners", more: "Several providers, or servers set up by hand" },
  { factor: "Containers", less: "Managed containers, or none", more: "Kubernetes, with upgrades and access rules" },
  { factor: "Security", less: "Standard checks", more: "Audit evidence, separated duties, strict data rules" },
  { factor: "Monitoring", less: "A cloud provider’s own service", more: "Tracing across many services" },
  { factor: "Support", less: "Handover to your team", more: "Ongoing work with agreed response times" },
];

const CHOOSING: { ask: string; why: string; ours: ReactNode }[] = [
  { ask: "What would you leave as it is?", why: "A supplier who replaces everything may be selling its favorite tools", ours: "The assessment lists what to keep, with reasons" },
  { ask: "Do we need Kubernetes?", why: "The answer shows whether they have asked about your workload", ours: "Often not. We give you the reason in writing" },
  { ask: "Whose accounts will you work in?", why: "You should be able to change supplier", ours: <>Yours, wherever possible, with access that you can remove. See our <A href="/about/security">security commitments</A></> },
  { ask: "How will we know it worked?", why: "“Faster” means nothing without a starting figure", ours: "We measure before we change anything, and again at the end" },
  { ask: "Who answers at 3 a.m.?", why: "“Support included” can mean office hours", ours: "We agree who is on call, when, and for what, before the work starts. We do not assume round-the-clock cover" },
  { ask: "What can our team do without you afterward?", why: "Documents alone are not a handover", ours: "Your engineers carry out a release and a rollback themselves before we finish" },
];

const TO_SEND = [
  "How a change reaches production today, even if the steps are untidy",
  "Your cloud provider and where the code is hosted",
  "Roughly how many applications and environments you have",
  "What went wrong in the last difficult release",
];

const FAQS = [
  {
    question: "What are DevOps services?",
    answer:
      "They cover the work between writing code and running it reliably: automated builds, tests and deployments, infrastructure described in code, monitoring, security checks and the habits that connect developers with operations. You can buy them as advice, as a project or as ongoing support.",
  },
  {
    question: "What does a DevOps services company do?",
    answer:
      "It studies how your software is released, finds the delays and risks, and then builds the automation to remove them. ClickMasters also develops software, so we can change the application when it is the reason that a release is difficult.",
  },
  {
    question: "What is included in DevOps consulting?",
    answer:
      "A review of your release process, infrastructure, access, monitoring and cloud costs, followed by a roadmap in order of importance. Consulting ends with a plan. Implementation is separate, and you can give it to your own team or another supplier.",
  },
  {
    question: "What is DevOps as a service?",
    answer:
      "An outside team looks after your pipelines, infrastructure and upgrades for an agreed number of hours or tasks. It suits companies without enough work for a full-time engineer. Ask what happens outside working hours, because suppliers mean different things by support.",
  },
  {
    question: "What is CI/CD, and why do businesses need it?",
    answer:
      `Continuous integration builds and tests every change. Continuous delivery keeps each change ready to release, and continuous deployment releases it without a manual approval. The benefit is smaller releases, which are easier to check and to reverse. See [CI/CD implementation](${CI_CD_PATH}) if a pipeline is your only need.`,
  },
  {
    question: "What is infrastructure as code?",
    answer:
      `Servers, networks and permissions are described in files, and a tool such as [Terraform](${TERRAFORM_PATH}) creates them. Changes can be reviewed and repeated. It reduces differences between environments, but a mistake in the code is repeated too, so review and testing still matter.`,
  },
  {
    question: "Do all applications need Kubernetes?",
    answer:
      `No. One application or a few services usually run well on managed containers or a web hosting service. Kubernetes makes sense with many services and several teams. Our [comparison of Kubernetes and serverless](/compare/kubernetes-vs-serverless/) goes further.`,
  },
  {
    question: "What is the difference between DevOps and DevSecOps?",
    answer:
      "DevSecOps adds security to the same process. Code, libraries, container images and infrastructure files are checked automatically with each change, instead of in one review before launch. It does not replace penetration testing or a security assessment.",
  },
  {
    question: "What is the difference between DevOps and SRE?",
    answer:
      "DevOps is about how development and operations work together. Site reliability engineering is one way to do the operations part, with measured targets and an agreed response when they are missed. Many companies use a few SRE practices and never create an SRE team.",
  },
  {
    question: "Can DevOps work with our existing cloud environment?",
    answer:
      `Yes, and that is the usual case. Resources that were created by hand can be brought into code step by step while they stay in use. If you want to change provider or leave your own servers, that is [cloud migration](${MIGRATION_PATH}).`,
  },
  {
    question: "Can DevOps improve how often we deploy?",
    answer:
      "It can, if the delay is in testing, environments or deployment. If changes wait for decisions or for a fixed release day, tools alone will not help. We measure where the time goes first, and we do not promise a figure before that.",
  },
  {
    question: "Can you reduce our cloud bill?",
    answer:
      "Sometimes. Unused resources, oversized servers and test systems that run all night are common causes. We can tell you what is possible only after looking at your usage, so be careful with anyone who quotes a percentage in advance.",
  },
  {
    question: "Does DevOps make us SOC 2 or HIPAA compliant?",
    answer:
      "No supplier or tool can do that alone. Pipelines can produce useful evidence, such as who approved each change and who had access. Your auditor or legal adviser decides whether your controls are enough. See our guides to [SOC 2 for SaaS](/resources/security-compliance/soc-2-compliance-for-saas/) and [HIPAA](/resources/security-compliance/hipaa-software-development-checklist/).",
  },
  {
    question: "How much do DevOps services cost?",
    answer:
      `It depends on the number of applications and environments, your starting point, security needs and support hours. We do not publish prices. Our [DevOps cost guide](${COST_GUIDE}) explains what raises or lowers a quote. [Contact us](/contact) for a free written quote.`,
  },
  {
    question: "How long does DevOps implementation take?",
    answer:
      "A pipeline for one well-tested application is a small project. Changing how several teams release software takes much longer and is best done one application at a time. Your written quote includes milestones and an expected timeline.",
  },
  {
    question: "Can you work with our own developers?",
    answer:
      `Yes. We need them, because they know the application. We can work on an agreed project or join your team through [staff augmentation](${STAFF_PATH}). Your developers review the changes, so the knowledge stays with you.`,
  },
  {
    question: "Do you provide ongoing DevOps support?",
    answer:
      "Yes, under a written agreement that states the tasks, support hours and who responds to incidents. On-call cover is agreed separately and is not assumed. You can also take over completely after the handover.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "CI/CD implementation", href: CI_CD_PATH },
  { label: "Cloud migration", href: MIGRATION_PATH },
  { label: "Cloud application development", href: CLOUD_APPS_PATH },
  { label: "QA and software testing", href: QA_PATH },
  { label: "Cybersecurity services", href: SECURITY_SERVICES_PATH },
  { label: "Software maintenance and support", href: SUPPORT_PATH },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Blue-green or canary releases", href: "/resources/cloud-devops/blue-green-vs-canary/" },
  { label: "GitOps: infrastructure by pull request", href: "/resources/cloud-devops/gitops-infrastructure-pull-requests/" },
  { label: "Choosing an observability stack", href: "/resources/cloud-devops/monitoring-observability-stack/" },
  { label: "Error budgets and SLOs", href: "/resources/cloud-devops/sre-error-budgets-slos/" },
  { label: "Shift-left security", href: "/resources/cloud-devops/devsecops-shift-left/" },
  { label: "Kubernetes vs. serverless", href: "/compare/kubernetes-vs-serverless/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const devOpsServicesMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(DEVOPS_SERVICES_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(DEVOPS_SERVICES_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
  },
  // No `images` here: app/…/devops-services/opengraph-image.tsx supplies the share image,
  // and an explicit `images` value would override that file.
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

function JsonLd() {
  const url = canonicalUrl(DEVOPS_SERVICES_PATH);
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
        name: "DevOps Services",
        serviceType: "DevOps",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "AI, Data & Cloud Development Services", url: canonicalUrl(PILLAR_PATH) },
          { "@type": "Service", name: "CI/CD Implementation", url: canonicalUrl(CI_CD_PATH) },
          { "@type": "Service", name: "Cloud Migration", url: canonicalUrl(MIGRATION_PATH) },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "DevOps services",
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

/** Release pipeline as plain HTML, so the text is readable, crawlable and responsive. */
function PipelineDiagram() {
  return (
    <figure className="mt-12 rounded-2xl border border-white/10 bg-[#0a0b0d] p-5 md:p-7">
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PIPELINE.map((step, i) => (
          <li
            key={step.name}
            className={`rounded-xl border px-5 py-4 ${
              step.name === "Production" ? "border-cyan-300/40 bg-cyan-300/[0.06]" : "border-white/10 bg-white/[0.03]"
            }`}
          >
            <p className="text-sm font-medium text-white/90">
              <span aria-hidden="true" className="mr-2 font-mono text-cyan-200">{i + 1}</span>
              {step.name}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/65">{step.does}</p>
            <p className="mt-3 border-t border-white/[0.06] pt-3 text-sm leading-relaxed text-white/80">
              <span className="text-white/60">Stops if: </span>
              {step.stops}
            </p>
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 text-sm text-white/60">
        A typical pipeline. The package built in step two is the one that reaches production; it is never built again on the way.
      </figcaption>
    </figure>
  );
}

export function DevOpsServicesPage() {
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
              <p className={s.eyebrow}>DevOps company for US businesses</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.2rem]">
                {H1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                ClickMasters sets up the pipelines, cloud infrastructure, monitoring and security checks around your
                software. The service suits teams whose releases are slow or risky, whose environments never quite match,
                or whose setup only one person understands. Choose a one-time project or ongoing support.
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
                <a href="#example" className={s.ctaSecondary}>
                  See a Worked Example
                </a>
              </div>
              <p className="mt-6 text-xs text-white/60">
                Last updated <time dateTime={LAST_UPDATED}>January 2, 2027</time>
              </p>
            </div>

            <HeroFormCard
              formId="devops_services_hero"
              title="What makes your releases hard?"
              messageLabel="How do you release software today?"
              messagePlaceholder="For example: three apps on AWS, deployed by hand every second Thursday..."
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
                title: "Our DevOps services",
                lead: (
                  <>
                    Few teams need all eight. An assessment or one pipeline is a good start. DevOps is part of our{" "}
                    <A href={PILLAR_PATH}>AI, data and cloud practice</A>.
                  </>
                ),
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

          <Section id="what">
            <Header
              id="what-heading"
              copy={{
                kicker: "The basics",
                title: "What are DevOps services?",
                lead: "They help the people who write software and the people who run it work as one team, with automation for the steps that should be the same every time.",
              }}
            />
            <p className={`mt-8 ${body}`}>
              In many companies, developers are rewarded for change and operations for stability. Each side protects
              itself: changes pile up, releases grow, and large releases fail more often. DevOps breaks that circle. Both
              share responsibility for the result, releases become small, and a machine does the repetitive work.
            </p>
            <p className={`mt-4 ${body}`}>
              Tools are only part of it. A pipeline does not help if a change still waits a week for a signature, and a
              dashboard does not help if nobody owns the alert. That is why we look at people, process and tools together.
            </p>
            <h3 className={h3Class}>Is DevOps the service you need?</h3>
            <p className={`mt-3 ${body}`}>Look for the sentence that sounds like your situation.</p>
            <DataTable
              caption="DevOps services compared with CI/CD, cloud migration, cloud development, maintenance and cybersecurity"
              head={["Service", "What it covers", "What you might say"]}
              rows={FIT.map((r) => ({ key: r.service, cells: [r.link ? <A key="link" href={r.link}>{r.service}</A> : r.service, r.owns, r.say] }))}
            />
          </Section>

          <Section id="example">
            <Header
              id="example-heading"
              copy={{
                kicker: "Worked example",
                title: "Where does a release lose its time?",
                lead: "Follow one small change through a team that releases every week. The team and its figures are invented, but the pattern is common.",
              }}
            />
            <DataTable
              caption="Path of one change from code review to production, with working time, waiting time and possible improvement"
              head={["Step", "Work", "Waiting", "What would help"]}
              rows={CHANGE_PATH.map((r) => ({ key: r.step, cells: [r.step, r.work, r.wait, r.fix] }))}
            />
            <p className={`mt-8 ${body}`}>
              The change needed 11 hours of work and waited seven working days. The team had planned to automate the
              deployment, because that was the unpleasant part. It would have saved two hours. Ending the fixed release
              day would save four days, and it costs no software at all.
            </p>
            <p className={`mt-4 ${body}`}>
              The order still matters. Releasing more often without automated tests and a way back would only bring
              problems sooner. So we would start with tests for the main tasks, then the deployment, then the release day.
            </p>
            <h3 className={h3Class}>How to measure progress</h3>
            <p className={`mt-3 ${body}`}>
              We use the <Ext href="https://dora.dev/guides/dora-metrics/">five delivery measures from DORA</Ext>, Google’s
              research program on software delivery. Three show speed, two show stability, and they are only useful together.
            </p>
            <DataTable
              caption="The five DORA software delivery metrics and what each one shows"
              head={["Measure", "Meaning", "What it shows you"]}
              rows={METRICS.map((r) => ({ key: r.name, cells: [r.name, r.means, r.tells] }))}
            />
            <p className={`mt-8 ${body}`}>
              DORA warns against using these figures as targets or to compare teams. People then improve the number and not
              the work. Compare each application with its own past.
            </p>
            <InlineCta
              label="Ask About Your Releases"
              text="Where do your changes wait? Describe your last release, and we will tell you what we would look at first."
            />
          </Section>

          <Section id="pipelines">
            <Header
              id="pipelines-heading"
              copy={{
                kicker: "Delivery automation",
                title: "CI/CD pipeline development",
                lead: "A pipeline is a list of reasons to stop a release. If nothing can stop it, it is only a faster way to deploy mistakes.",
              }}
            />
            <PipelineDiagram />
            <p className={`mt-8 ${body}`}>
              Three terms are often mixed up. <strong className="font-medium text-white/85">Continuous integration</strong>{" "}
              builds and tests every change. <strong className="font-medium text-white/85">Continuous delivery</strong> keeps
              it ready to release, and a person decides when.{" "}
              <strong className="font-medium text-white/85">Continuous deployment</strong>{" "}
              <Ext href="https://aws.amazon.com/devops/continuous-delivery/">removes that manual approval</Ext>. The last one
              is not a goal for everyone. Medical, financial and packaged software often keeps the approval for good reasons.
            </p>
            <p className={`mt-4 ${body}`}>
              The design follows your application. One web application needs one short pipeline. Services that are released
              separately need one each, plus a check that they still understand each other. A mobile app also has to wait for
              store review, so it relies more on feature flags.
            </p>
            <h3 className={h3Class}>Four ways to release</h3>
            <DataTable
              caption="Rolling, blue-green, canary and feature flag releases compared"
              head={["Method", "How it works", "Suits", "Price"]}
              rows={RELEASE_TYPES.map((r) => ({ key: r.name, cells: [r.name, r.how, r.suits, r.cost] }))}
            />
            <h3 className={h3Class}>Why automatic rollback is not enough</h3>
            <p className={`mt-3 ${body}`}>
              A rollback brings back the old code. It does not bring back the old database. If the new version has renamed a
              column, the old version fails as soon as it returns. The safe way takes two releases: first add the new column
              and let both versions work, then remove the old one later, when nobody needs to go back. Our guide to{" "}
              <A href={DB_CHANGES_GUIDE}>database changes without downtime</A> shows the steps.
            </p>
            <h3 className={h3Class}>Your developers use AI. Is the pipeline ready?</h3>
            <p className={`mt-3 ${body}`}>
              AI tools write code faster than people can review it. DORA’s research links more AI use with{" "}
              <Ext href="https://dora.dev/insights/balancing-ai-tensions/">both faster delivery and less stable delivery</Ext>, and
              it names small changes as a key safeguard. That puts more weight on the pipeline. We would set a limit on the
              size of a change, strengthen the tests for your main tasks, and apply the same approval and security checks
              whoever, or whatever, wrote the code. An AI tool should not be able to approve its own work.
            </p>
          </Section>

          <Section id="infrastructure">
            <Header
              id="infrastructure-heading"
              copy={{
                kicker: "Cloud automation",
                title: "Infrastructure as code and GitOps",
                lead: "Your servers, networks and permissions are written in files, kept with version history and changed through review.",
              }}
            />
            <Bullets items={IAC_POINTS} className="mt-10 max-w-3xl text-white/65" />
            <h3 className={h3Class}>What a drift check can miss</h3>
            <p className={`mt-3 ${body}`}>
              Drift is the gap between the files and reality, usually after someone made a quick change by hand. Terraform
              can find it, but{" "}
              <Ext href="https://developer.hashicorp.com/terraform/tutorials/state/resource-drift">only for resources it already manages</Ext>.
              A server that somebody created separately does not appear in the report. We therefore compare the cloud
              account’s own inventory with the code, and decide whether each extra item should be imported or removed.
            </p>
            <h3 className={h3Class}>Certificates will expire sooner</h3>
            <p className={`mt-3 ${body}`}>
              The certificate behind the padlock in a browser has an end date. If nobody renews it, visitors see a warning
              instead of your website. Under the industry’s rules, a new public certificate{" "}
              <Ext href="https://cabforum.org/working-groups/server/baseline-requirements/requirements/">may last at most 200 days, falling to 100 days from March 15, 2027 and 47 days from March 15, 2029</Ext>.
              A yearly reminder in someone’s calendar no longer works. We list every certificate, including those on load
              balancers, mail servers and partner connections, automate renewal where the system allows it, and add an alert
              for any that did not renew.
            </p>
            <h3 className={h3Class}>When does GitOps help?</h3>
            <p className={`mt-3 ${body}`}>
              With GitOps, a program inside your environment{" "}
              <Ext href="https://opengitops.dev/">keeps reading the approved state from Git and applies it</Ext>. Every
              change has an author, a review and a history, and going back means reverting a commit. It works well with
              Kubernetes and several teams. With one application and a simple pipeline, it adds a system to maintain and
              little else. Our <A href="/resources/cloud-devops/gitops-infrastructure-pull-requests/">GitOps guide</A>{" "}
              covers the preparation.
            </p>
          </Section>

          <Section id="containers">
            <Header
              id="containers-heading"
              copy={{
                kicker: "Containers",
                title: "Docker, Kubernetes and simpler options",
                lead: "A container packs an application with everything it needs, so it runs the same way everywhere. What should run the container is a separate question.",
              }}
            />
            <DataTable
              caption="Which platform usually fits which kind of workload"
              head={["Your situation", "Usually fits", "Why"]}
              rows={PLATFORM_CHOICE.map((r) => ({ key: r.situation, cells: [r.situation, r.fits, r.why] }))}
            />
            <h3 className={h3Class}>What Kubernetes asks of you</h3>
            <p className={`mt-3 ${body}`}>
              Kubernetes{" "}
              <Ext href="https://kubernetes.io/docs/concepts/overview/#what-kubernetes-is-not">does not build your application, and it leaves logging, monitoring and alerts to you</Ext>.
              Each version is supported for{" "}
              <Ext href="https://kubernetes.io/releases/patch-releases/">about 14 months</Ext>, so upgrades never end.
              Common parts can also disappear: the widely used Ingress NGINX controller{" "}
              <Ext href="https://kubernetes.io/blog/2025/11/11/ingress-nginx-retirement/">was retired in March 2026 and gets no more security fixes</Ext>.
              If you still run it, plan its replacement now.
            </p>
            <h3 className={h3Class}>Container images age</h3>
            <p className={`mt-3 ${body}`}>
              An image is a snapshot. Its system packages stay as old as the day it was built, even if your code never
              changes. Docker advises{" "}
              <Ext href="https://docs.docker.com/build/building/best-practices/">rebuilding images regularly</Ext>. It also
              explains a trade-off: fixing the exact base image protects you from surprises, but you stop receiving security
              updates unless something proposes them. We set up both, the fixed version and the automatic proposal.
            </p>
          </Section>

          <Section id="defaults">
            <Header
              id="defaults-heading"
              copy={{
                kicker: "From the documentation",
                title: "Seven defaults that surprise teams",
                lead: "Good tools do not always do what people expect of them. We checked each row against the vendor’s documentation on January 2, 2027.",
              }}
            />
            <DataTable
              caption="Common assumptions about DevOps tools, what the documentation says and what to do"
              head={["Tool", "What people assume", "What the documentation says", "What to do"]}
              rows={DEFAULTS.map((r) => ({ key: r.key, cells: [r.tool, r.assume, r.says, r.action] }))}
            />
            <p className={`mt-8 ${body}`}>
              None of these is a fault. Each is a decision that somebody has to make, and a quick setup often skips it. This
              list is a good test for an existing environment too.
            </p>
          </Section>

          <Section id="monitoring">
            <Header
              id="monitoring-heading"
              copy={{
                kicker: "Visibility",
                title: "Monitoring and observability",
                lead: "Monitoring tells you that something you expected has gone wrong. Observability helps you explain something you did not expect.",
              }}
            />
            <DataTable
              caption="Metrics, traces and logs, and the question each one answers"
              head={["Signal", "Question it answers", "Example"]}
              rows={SIGNALS.map((r) => ({ key: r.signal, cells: [r.signal, r.answers, r.example] }))}
            />
            <p className={`mt-8 ${body}`}>
              Start from the user. “Can customers pay?” is a better first alert than “the processor is at 85%”, which may be
              normal. An alert that wakes someone should need action now and link to instructions. Everything else belongs on
              a dashboard.
            </p>
            <h3 className={h3Class}>Two limits to know before you choose tools</h3>
            <Bullets
              items={[
                <>OpenTelemetry collects and sends data, but{" "}<Ext href="https://opentelemetry.io/docs/what-is-opentelemetry/">it is not a place to store or view it</Ext>. You need a second product for that</>,
                <>Prometheus is a strong choice for trends and alerts. Its own documentation says{" "}<Ext href="https://prometheus.io/docs/introduction/overview/#when-does-it-not-fit">not to use it where you need 100% accuracy</Ext>, such as billing by request</>,
              ]}
              className="mt-5 max-w-3xl text-white/65"
            />
            <p className={`mt-6 ${body}`}>
              Storage is often the larger cost. Decide how long each type of data is useful before you collect all of it.
            </p>
          </Section>

          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "DevSecOps",
                title: "Security checks in the pipeline",
                lead: "A weakness found in review is often a small correction. The same weakness found after launch can become an incident.",
              }}
            />
            <DataTable
              caption="Security checks at each stage of a pipeline and what they find"
              head={["Stage", "Check", "What it finds"]}
              rows={SECURITY_CHECKS.map((r) => ({ key: r.stage, cells: [r.stage, r.check, r.finds] }))}
            />
            <h3 className={h3Class}>Protect the pipeline itself</h3>
            <p className={`mt-3 ${body}`}>
              A pipeline can change production, which makes it a target. Permanent cloud keys stored inside it are the usual
              weak point. GitHub’s guidance is to{" "}
              <Ext href="https://docs.github.com/en/actions/reference/security/secure-use">use short-lived access, give each job the fewest rights it needs, and fix third-party actions to an exact version</Ext>.
              We also keep a record of who approved and released each change. See our guide to{" "}
              <A href="/resources/cloud-devops/managing-secrets/">managing secrets</A>.
            </p>
            <p className={`mt-4 ${body}`}>
              Can you prove that the package in production came from your own code? A signed build record, called an
              attestation, links a package to the commit and workflow that made it. GitHub is clear about its limits: it{" "}
              <Ext href="https://docs.github.com/en/actions/concepts/security/artifact-attestations">does not show that the package is secure, and it gives no benefit unless something checks it</Ext>.
              So if we add the record, we also add the check before deployment.
            </p>
            <h3 className={h3Class}>What these checks cannot do</h3>
            <p className={`mt-3 ${body}`}>
              Scanners find known patterns. They do not notice that one customer can open another customer’s invoice. That
              takes tests written for your rules, and a <A href={SECURITY_SERVICES_PATH}>security assessment</A> by a person.
              Nor do they make a company compliant: they can supply evidence, but your auditor or legal adviser decides
              whether it is enough.
            </p>
          </Section>

          <Section id="reliability">
            <Header
              id="reliability-heading"
              copy={{
                kicker: "Site reliability engineering",
                title: "SRE: how reliable is reliable enough?",
                lead: (
                  <>
                    Google’s SRE teams say plainly that{" "}
                    <Ext href="https://sre.google/workbook/implementing-slos/">100% is the wrong target</Ext>. Every extra
                    step costs more, and users notice it less.
                  </>
                ),
              }}
            />
            <p className={`mt-8 ${body}`}>
              The method has three parts. An <strong className="font-medium text-white/85">indicator (SLI)</strong> measures
              what users experience, such as the share of payments that succeed. An{" "}
              <strong className="font-medium text-white/85">objective (SLO)</strong> is your internal target for it. An{" "}
              <strong className="font-medium text-white/85">agreement (SLA)</strong> is a promise to customers, with
              consequences, so it should be easier to meet than the objective. What lies between the objective and 100% is the{" "}
              <strong className="font-medium text-white/85">error budget</strong>.
            </p>
            <DataTable
              caption="Downtime allowed in 30 days at four availability targets"
              head={["Target", "Allowed downtime in 30 days", "What that requires"]}
              rows={BUDGETS.map((r) => ({ key: r.target, cells: [r.target, r.allows, r.means] }))}
            />
            <p className={`mt-8 ${body}`}>
              The budget settles an old argument. While some of it remains, the team can release freely. When it is used up,
              repairs come before new features. Agree that rule in advance, because nobody will agree to it during an
              incident. These are examples for choosing a target, not levels that we guarantee.
            </p>
            <h3 className={h3Class}>The rest of the work</h3>
            <Bullets items={SRE_WORK} className="mt-5 max-w-3xl text-white/65" />
          </Section>

          <Section id="platform">
            <Header
              id="platform-heading"
              copy={{
                kicker: "Platform engineering",
                title: "When several teams need the same things",
                lead: "An internal platform gives developers a ready path: create a service, get a pipeline, monitoring and safe settings, and ask nobody for a ticket.",
              }}
            />
            <p className={`mt-8 ${body}`}>
              The ready path is often called a golden path, and a developer portal is a website that brings the paths
              together. Neither has to be large. The{" "}
              <Ext href="https://tag-app-delivery.cncf.io/whitepapers/platforms/">CNCF’s paper on platforms</Ext> says the
              simplest version can be a wiki page with links to standard procedures, and that a platform should be treated as
              a product with users.
            </p>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <div className={`${s.cardBase} p-6`}>
                <h3 className="font-medium text-white/90">Signs that you need one</h3>
                <Bullets
                  items={["Several teams maintain nearly the same pipeline", "A new service takes weeks to reach production", "Each team has solved security in its own way"]}
                  className="mt-4 text-sm text-white/65"
                />
              </div>
              <div className={`${s.cardBase} p-6`}>
                <h3 className="font-medium text-white/90">Signs that it is too early</h3>
                <Bullets
                  items={["You have one or two development teams", "The first pipeline is not reliable yet", "Nobody has time to maintain the platform as a product"]}
                  className="mt-4 text-sm text-white/65"
                />
              </div>
            </div>
          </Section>

          <Section id="clouds">
            <Header
              id="clouds-heading"
              copy={{
                kicker: "Cloud platforms",
                title: "DevOps on AWS, Azure and Google Cloud",
                lead: "The practices are the same on all three. The services, permissions and deadlines are not.",
              }}
            />
            <DataTable
              caption="Running, access and points to know for DevOps on AWS, Microsoft Azure and Google Cloud"
              head={["Platform", "Run and monitor", "Pipeline access", "Worth knowing"]}
              rows={CLOUDS.map((r) => ({ key: r.key, cells: [r.name, r.run, r.access, r.know] }))}
            />
            <p className={`mt-8 ${body}`}>
              We recommend separate accounts or projects for test and production, so that a mistake in one cannot reach the
              other. Product names are examples, not partnerships or certifications. For new software, see{" "}
              <A href={CLOUD_APPS_PATH}>cloud application development</A>; to move existing systems, see{" "}
              <A href={MIGRATION_PATH}>cloud migration</A>.
            </p>
          </Section>

          <Section id="models">
            <Header
              id="models-heading"
              copy={{
                kicker: "Engagement models",
                title: "Five ways to work with us",
                lead: "The last column matters most. Be clear about who is responsible for production before anyone signs.",
              }}
            />
            <DataTable
              caption="DevOps engagement models, when each suits and who is responsible for production"
              head={["Model", "Suits you if", "What you get", "Who runs production"]}
              rows={MODELS.map((r) => ({ key: r.name, cells: [r.name, r.suits, r.get, r.responsible] }))}
            />
            <p className={`mt-8 ${body}`}>
              A DevOps transformation is usually a series of these: an assessment, a project for the first application, then
              support while your teams move the rest. Embedded engineers are part of our{" "}
              <A href={STAFF_PATH}>IT staff augmentation</A>.
            </p>
            <h3 className={h3Class}>Should you hire a DevOps engineer instead?</h3>
            <DataTable
              caption="Hiring a DevOps engineer compared with using an outside DevOps service"
              head={["Option", "Makes sense when", "Plan for"]}
              rows={HIRE_OR_SERVICE.map((r) => ({ key: r.option, cells: [r.option, r.fits, r.plan] }))}
            />
          </Section>

          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we work",
                title: "Our DevOps implementation process",
                lead: (
                  <>
                    One application goes all the way before the others start. Our <A href="/process">general process</A>{" "}
                    covers milestones and approvals.
                  </>
                ),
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
                      <span className="text-white/60">You receive: </span>
                      {p.output}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <h3 className={h3Class}>What we need from your team</h3>
            <Bullets items={CLIENT_ROLE} label="What we need from your team" className="mt-5 max-w-3xl text-white/65" />
          </Section>

          <Section id="challenges">
            <Header
              id="challenges-heading"
              copy={{
                kicker: "Problems and fixes",
                title: "Common DevOps challenges",
                lead: "If you recognize three or more of these, begin with an assessment. They often share a cause.",
              }}
            />
            <DataTable
              caption="Common DevOps problems, how they appear and how to address them"
              head={["Problem", "How it shows up", "What we do"]}
              rows={CHALLENGES.map((r) => ({ key: r.problem, cells: [r.problem, r.looks, r.action] }))}
            />
          </Section>

          <Section id="tools">
            <Header
              id="tools-heading"
              copy={{
                kicker: "Technology",
                title: "DevOps tools and how to choose them",
                lead: "The best tool is usually the one your team already runs well. Changing it should solve a problem you can name.",
              }}
            />
            <DataTable
              caption="DevOps tool options by area, with advice on choosing"
              head={["Area", "Common options", "How to choose"]}
              rows={TOOLS.map((r) => ({ key: r.area, cells: [r.area, r.options, r.choose] }))}
            />
            <p className={`mt-8 ${body}`}>
              This is a guide to the options, not a list of certifications. Ask us which of them the engineers on your
              project have used in production. OpenTofu’s{" "}
              <Ext href="https://opentofu.org/docs/language/state/encryption/">state encryption</Ext> has one condition worth
              noting: lose the key, and you lose the state.
            </p>
            <h3 className={h3Class}>Where we have used this</h3>
            <p className={`mt-3 ${body}`}>
              Our <A href="/case-studies/logistics-fleet-management-platform/">fleet management</A> case study describes a
              platform on AWS and Kubernetes. The <A href="/case-studies/ecommerce-ops-platform/">e-commerce operations</A>{" "}
              platform runs on Amazon ECS and Lambda, without Kubernetes. Both were software projects, not DevOps
              engagements, so they show our engineering and not DevOps results.
            </p>
          </Section>

          <Section id="compare">
            <Header
              id="compare-heading"
              copy={{
                kicker: "Terms compared",
                title: "DevOps vs. DevSecOps, SRE and platform engineering",
                lead: "These are not rival choices. They answer different questions, and one person in a small company may cover several.",
              }}
            />
            <DataTable
              caption="DevOps compared with CI/CD, DevSecOps, SRE, platform engineering and cloud engineering"
              head={["Practice", "Main question", "How it relates to DevOps"]}
              rows={COMPARE.map((r) => ({ key: r.practice, cells: [r.practice, r.question, r.overlap] }))}
            />
          </Section>

          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budget",
                title: "What affects DevOps cost and timeline",
                lead: "Your starting point usually matters more than your size.",
              }}
            />
            <DataTable
              caption="Factors that lower or raise the cost and time of DevOps services"
              head={["Factor", "Quicker and cheaper when", "Slower and costlier when"]}
              rows={COSTS.map((r) => ({ key: r.factor, cells: [r.factor, r.less, r.more] }))}
            />
            <p className={`mt-8 ${body}`}>
              Ask whether a quote includes tool licenses, pipeline running time, log storage and your own team’s hours. They
              are easy to leave out. We do not promise a saving or a return before we have seen your setup. Our{" "}
              <A href={COST_GUIDE}>DevOps services cost guide</A> explains how a quote is built.
            </p>
          </Section>

          <Section id="choosing">
            <Header
              id="choosing-heading"
              copy={{
                kicker: "Why ClickMasters",
                title: "How to choose a DevOps company",
                lead: "A DevOps supplier gets the keys to your production systems. Ask these six questions first. The last column shows how we answer them.",
              }}
            />
            <DataTable
              caption="Questions to ask a DevOps company, and ClickMasters’ answers"
              head={["Ask", "Why it matters", "Our answer"]}
              rows={CHOOSING.map((r) => ({ key: r.ask, cells: [r.ask, r.why, r.ours] }))}
            />
            <p className={`mt-8 ${body}`}>
              We build software as well as the systems around it. Sometimes the slow part is a test that takes an hour or an
              application that cannot run in two copies. In those cases we can correct the code.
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
                  Start with one application
                </h2>
                <p className={s.lead}>
                  Pick the one whose releases cause the most trouble. It shows what the others will need, and you can judge
                  our work before you commit to more.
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
                  formId="devops_services_project"
                  messageLabel="How do you release software today?"
                  messagePlaceholder="Applications, cloud provider, how you deploy and what goes wrong..."
                />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  Please do not send passwords or access keys through this form. We use your details to respond to your
                  inquiry; see our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "DevOps services FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related services" items={RELATED_SERVICES} />
              <LinkList title="DevOps guides" items={RELATED_GUIDES} />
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
            <Rocket aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              What happened in your last release?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Tell us how your software reaches production and what worries you about it. We will say what we would look at
              first, and what we would leave alone.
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

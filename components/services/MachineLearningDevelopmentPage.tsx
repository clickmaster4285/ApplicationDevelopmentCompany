// Machine Learning Development service page (/ai-data-cloud-development/machine-learning-development).
// Supporting page of the AI, Data & Cloud pillar; moved from
// /services/machine-learning-development (301 in next.config.ts).
// See docs/SEO-MACHINE-LEARNING-DEVELOPMENT-2027-01.md.
//
// Keyword ownership:
// - this page:  "machine learning development services" (+ machine learning development company,
//               custom machine learning development, ML model development, ML application
//               development, predictive analytics development, ML integration, MLOps). Angle: a
//               prediction is worth building only when it changes a decision.
// - Generative AI page: LLM applications, RAG, copilots. AI agent page: agents, autonomous workflows.
// - /technologies/computer-vision, /technologies/pytorch, /technologies/tensorflow,
//   /solutions/recommendation-engines, /solutions/fraud-detection: their own commercial terms.
//   This page explains the model behind them and links across.
// - /ai-data-cloud-development/data-engineering: pipelines and warehouses. /ai-data-cloud-development/data-analytics: analysis and metrics.
//
// Claims policy: no prices, durations, client counts, results or certifications.
// Commitments (IP, NDAs) come from content/about.ts; case-study facts are features from
// content/case-studies.ts, never result figures. Worked examples use invented numbers and say so.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Activity,
  AppWindow,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Compass,
  Plug,
  RefreshCw,
  TrendingUp,
  Wrench,
} from "lucide-react";
import { canonicalUrl } from "@/lib/site";
import { REPLY_TIME_HOURS } from "@/lib/company";
import { PILLARS } from "@/lib/pillars";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ContactForm } from "@/app/contact/contact-form";
import { OnThisPage, type TocItem } from "./OnThisPage";
import { DataTable, Ext, Header as SectionHeader, InlineCta, LinkedList, Section, h2Class, wrap } from "./ServicePageParts";
import { A, Bullets, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const MACHINE_LEARNING_DEVELOPMENT_PATH = "/ai-data-cloud-development/machine-learning-development";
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

const AGENTS_PATH = siblingPath("AI Agent Development");
const GENERATIVE_AI_PATH = siblingPath("Generative AI Development");
const AI_APPS_PATH = "/services/ai-application-development/";
const CHATBOT_PATH = "/services/chatbot-development/";
const NLP_PATH = "/technologies/nlp/";
const AUTOMATION_PATH = siblingPath("AI Automation Development");
const WORKFLOW_PATH = "/solutions/workflow-automation/";
const DATA_ENGINEERING_PATH = siblingPath("Data Engineering");
const DATA_ANALYTICS_PATH = siblingPath("Data Analytics");
const API_PATH = "/web-development/api-development";
const CLOUD_PATH = "/services/cloud-application-development/";
const WEB_APPS_PATH = "/web-development/web-application-development";
const MOBILE_PATH = "/mobile-app-development";
const QA_PATH = "/services/qa-software-testing/";
const SUPPORT_PATH = "/software-development/software-maintenance-support";

const TITLE = "Machine Learning Development Services | ClickMasters";
const DESCRIPTION =
  "Custom machine learning development for US businesses: forecasting, scoring and detection models, tested on your data and built into your software.";
const H1 = "Machine Learning Development Services for Custom Predictive Models";
const CTA_LABEL = "Discuss Your Machine Learning Project";
const LAST_UPDATED = "2027-01-01";

const TOC: TocItem[] = [
  { id: "services", label: "Development services" },
  { id: "fit", label: "Is ML the right fit?" },
  { id: "models", label: "Types of ML models" },
  { id: "use-cases", label: "Business use cases" },
  { id: "data", label: "Data readiness" },
  { id: "approach", label: "Choosing a model" },
  { id: "evaluation", label: "Model evaluation" },
  { id: "integration", label: "ML applications" },
  { id: "deployment", label: "Deployment" },
  { id: "mlops", label: "MLOps and monitoring" },
  { id: "security", label: "Security" },
  { id: "process", label: "Process" },
  { id: "cost", label: "Cost and timeline" },
  { id: "technology", label: "Technology" },
  { id: "choosing", label: "Choosing a company" },
  { id: "estimate", label: "Start a project" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "AI, Data & Cloud Development", path: PILLAR_PATH },
  { name: "Machine Learning Development", path: MACHINE_LEARNING_DEVELOPMENT_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader toc={TOC} {...props} />;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const HERO_POINTS = [
  "A data check before you commit to building a model",
  "Models judged by what mistakes cost you, not by accuracy alone",
  "Predictions delivered inside your existing software",
];

const SERVICES: { icon: typeof Plug; title: string; body: ReactNode; deliverables: string[] }[] = [
  {
    icon: Compass,
    title: "Machine learning consulting and feasibility",
    body: "We look at the decision you want to improve, the records behind it and what a wrong prediction would cost. Sometimes the answer is a rule or a report, and we say so.",
    deliverables: ["Written problem definition and success measure", "Review of your data, with gaps listed", "Recommendation to build, wait or use something simpler"],
  },
  {
    icon: BrainCircuit,
    title: "Custom machine learning model development",
    body: "A model trained on your own history for one defined task. We start with a simple version, then add complexity only where it earns its keep.",
    deliverables: ["Trained model and the code that produced it", "Test report on data the model never saw", "Notes on where the model is weak"],
  },
  {
    icon: TrendingUp,
    title: "Predictive analytics development",
    body: (
      <>
        Forecasts and risk scores for planning, sales, service or operations. Where people need to see them
        beside other figures, our <A href={DATA_ANALYTICS_PATH}>data analytics</A> team builds the dashboard.
      </>
    ),
    deliverables: ["Forecasts with a likely range, not one number", "Backtest against past periods", "Scheduled updates into your planning tool"],
  },
  {
    icon: AppWindow,
    title: "Machine learning application development",
    body: "The full product around the model: screens, accounts, business rules, data storage and reporting. Suitable when no current system can use the prediction.",
    deliverables: ["Web or mobile application", "Review and override screens for staff", "Record of each prediction and what was done with it"],
  },
  {
    icon: Plug,
    title: "Machine learning integration",
    body: "A new or existing model connected to software you already run, such as an online store, CRM, ERP or SaaS product.",
    deliverables: ["Documented prediction API or scheduled job", "Fallback for when the model is unavailable", "Tests across both systems"],
  },
  {
    icon: RefreshCw,
    title: "MLOps and model rescue",
    body: "Repeatable training, release and monitoring for models in production. We also take over models that worked in a notebook but never reached users, or that have lost accuracy.",
    deliverables: ["Versioned models and training data", "Monitoring and alerts", "A tested way back to the previous version"],
  },
];

const FIT: { need: string; option: string; link?: string; why: string }[] = [
  { need: "“Which orders will arrive late?”", option: "Machine learning", why: "The answer is a prediction, and past orders show what happened" },
  { need: "“Flag every invoice over $10,000.”", option: "A business rule", link: WORKFLOW_PATH, why: "The rule is known and exact; a model would only add error" },
  { need: "“What did we sell last quarter, by region?”", option: "Data analytics", link: DATA_ANALYTICS_PATH, why: "The answer is already in your data and needs reporting, not predicting" },
  { need: "“Our records sit in five systems that disagree.”", option: "Data engineering", link: DATA_ENGINEERING_PATH, why: "A model trained on this would learn the disagreement" },
  { need: "“Summarize these contracts and answer questions.”", option: "Generative AI", link: GENERATIVE_AI_PATH, why: "The output is new text rather than a score, category or number" },
  { need: "“Look into the late order and arrange a fix.”", option: "AI agent", link: AGENTS_PATH, why: "The software must choose steps and act in other systems" },
  { need: "“Answer customers on our website.”", option: "Chatbot", link: CHATBOT_PATH, why: "The conversation itself is the product" },
];

const MODEL_TYPES: { type: string; learns: ReactNode; example: string; judge: string }[] = [
  { type: "Classification", learns: "Which category a case belongs to, or how likely it is", example: "Will this customer cancel? Is this payment suspicious?", judge: "Cost of missed cases and false alarms" },
  { type: "Regression", learns: "A number", example: "Delivery time in hours, repair cost, property value", judge: "Average size of the error, and how bad the worst errors are" },
  { type: "Time-series forecasting", learns: "Future values from past ones, including trend and season", example: "Units per store per week, calls per hour", judge: "Error on past periods, against a simple forecast such as the same week last year" },
  { type: "Clustering", learns: "Groups of similar records, with no correct answer given", example: "Customer segments, machines that behave alike", judge: "Whether groups are stable and someone would treat them differently" },
  { type: "Anomaly detection", learns: "What normal looks like, so that unusual cases stand out", example: "Odd sensor readings, unusual transactions", judge: "How many alerts turn out to matter" },
  { type: "Recommendation and ranking", learns: "Which items suit this person or situation", example: "Products to show, articles to suggest, leads to call first", judge: "A controlled test with real users" },
  { type: "Computer vision", learns: "What an image shows, and where", example: "Scratches on a part, items on a shelf", judge: "Results by defect type and by camera or site" },
];

const USE_CASES: { use: string; link?: string; predicts: string; decision: string; trap: string }[] = [
  { use: "Demand and inventory forecasting", link: "/solutions/inventory-management-system/", predicts: "Sales per product, place and week, with a range", decision: "How much to order, and when", trap: "Sales records show what sold, not what people wanted while you were out of stock" },
  { use: "Customer churn", predicts: "Chance that an account leaves in the next 60 days", decision: "Who gets a call this week", trap: "A high score does not show that a call would change anything. Only a test does" },
  { use: "Sales forecasting and lead scoring", link: "/solutions/crm-development/", predicts: "Chance that a deal closes, or its value", decision: "Where the sales team spends time", trap: "Fields filled in after the deal closed give the answer away" },
  { use: "Fraud and risk signals", link: "/solutions/fraud-detection/", predicts: "How unusual or risky a transaction is", decision: "Approve, hold or send to an analyst", trap: "Confirmed fraud is rare and often reported weeks later" },
  { use: "Recommendations", link: "/solutions/recommendation-engines/", predicts: "Items this person is likely to want", decision: "What to show first", trap: "New products and new visitors have no history" },
  { use: "Visual inspection", link: "/technologies/computer-vision/", predicts: "Whether a part has a defect, and where", decision: "Pass, rework or ask an inspector", trap: "A model trained under one light can fail under another" },
  { use: "Operations and delivery", link: "/solutions/fleet-management-software/", predicts: "Arrival time, workload or staffing need", decision: "Which route, shift or promise to make", trap: "Your own planning changes the data the model learns from" },
];

const DATA_CHECKS: { check: string; question: string; action: string }[] = [
  { check: "Outcome", question: "Is the thing you want to predict recorded, with a date?", action: "Define it in writing, or start recording it now" },
  { check: "Enough examples", question: "How many times has the rare outcome happened?", action: "Count the rare cases, not the total rows. A million orders with 30 returns is a small data set" },
  { check: "Availability", question: "Would this field be known at the moment of prediction?", action: "Remove anything filled in later" },
  { check: "Missing values", question: "Why is the value missing?", action: "Fill, flag or leave it, depending on the reason. A blank can be a signal in itself" },
  { check: "Labels", question: "Do two experts give the same case the same label?", action: "Write a labeling guide and measure agreement before labeling thousands" },
  { check: "Coverage", question: "Does the history include every site, season and customer type you will serve?", action: "Collect more, or limit where the model is used" },
  { check: "Permission", question: "May this data be used for this purpose?", action: "Agree it with your privacy or legal team, and drop fields you do not need" },
];

const MODEL_CHOICE: { question: string; simple: string; trees: string; deep: string }[] = [
  { question: "Usually suits", simple: "Few inputs, clear relationships, decisions that must be explained", trees: "Business tables: orders, customers, sensors, transactions", deep: "Images, audio, free text and very large sequence data" },
  { question: "Data needed", simple: "Least", trees: "Moderate", deep: "Most, though a pretrained model reduces it" },
  { question: "Explaining a result", simple: "Direct: each input has a visible weight", trees: "Possible with explanation tools", deep: "Hardest; explanations are approximate" },
  { question: "Cost to run", simple: "Very low", trees: "Low; ordinary servers are enough", deep: "Higher; may need a GPU or a smaller version of the model" },
  { question: "Main risk", simple: "Misses complex patterns", trees: "For numbers, cannot extend a trend beyond the range it has seen", deep: "Cost and effort that a simpler model would have avoided" },
];

/** Invented example: 1,000 machines, 20 fail, $8,000 per missed failure, $200 per inspection. */
const THRESHOLDS: { setting: string; alerts: string; caught: string; accuracy: string; cost: string }[] = [
  { setting: "No model, repair on failure", alerts: "0", caught: "0 of 20", accuracy: "98.0%", cost: "$160,000" },
  { setting: "Cautious: alert only when very sure", alerts: "15", caught: "12 of 20", accuracy: "98.9%", cost: "$67,000" },
  { setting: "Balanced", alerts: "40", caught: "17 of 20", accuracy: "97.4%", cost: "$32,000" },
  { setting: "Sensitive: alert at the first sign", alerts: "160", caught: "19 of 20", accuracy: "85.8%", cost: "$40,000" },
];

const FLOW: { step: string; does: string; example: string }[] = [
  { step: "Source data", does: "Systems and devices supply current records.", example: "A pump sends vibration, temperature and pressure. The maintenance system holds its repair history." },
  { step: "Feature preparation", does: "Raw values become the inputs the model was trained on, using the same code as in training.", example: "Average vibration over 24 hours, the change since last week, and days since the last service." },
  { step: "Model", does: "The model returns a score, number or category with its version.", example: "A 31% chance of failure within 14 days, from model version 12." },
  { step: "Decision rule", does: "Ordinary code turns the score into an action, using limits the business has agreed.", example: "Above 3%, create an inspection. Above 50%, alert the shift manager too." },
  { step: "Workflow", does: "The result appears where the work is done.", example: "An inspection is added to the maintenance plan, with the readings that raised the score." },
  { step: "Outcome", does: "What really happened is recorded.", example: "The technician finds a worn bearing and confirms the fault." },
  { step: "Learning", does: "Outcomes show whether the model still works and supply new training data.", example: "The monthly report compares warnings with confirmed faults." },
];

const INFERENCE: { mode: string; how: string; suits: string; tradeoff: string }[] = [
  { mode: "Batch", how: "Scores many records on a schedule and stores the results", suits: "Weekly forecasts, nightly churn scores, lead lists", tradeoff: "Simplest and cheapest to run, but results are as old as the last run" },
  { mode: "Real-time API", how: "Answers one request while the user or system waits", suits: "Payment checks, live recommendations, delivery estimates at checkout", tradeoff: "Needs fast access to current data, constant availability and a fallback" },
  { mode: "Streaming or queued", how: "Processes events as they arrive, without anyone waiting", suits: "Sensor alerts, large files, image uploads", tradeoff: "More moving parts than batch; delays must be monitored" },
  { mode: "Edge or on-device", how: "Runs on a phone, camera, gateway or machine", suits: "Poor connections, very fast reactions, images that should stay on site", tradeoff: "Limited memory and power, and updates must reach every device" },
];

const MLOPS: { title: string; text: ReactNode }[] = [
  { title: "Versions you can trace", text: <>Each model is stored with its code, data version, settings and test results. A registry such as <Ext href="https://mlflow.org/docs/latest/ml/model-registry/">MLflow’s</Ext> links a model to the run that produced it.</> },
  { title: "Repeatable training", text: "Training runs as a pipeline, not as steps in one person’s notebook. Someone else can produce the same model next year." },
  { title: "Gradual release", text: "A new model can first run silently beside the old one, or serve a small share of requests, while the previous version stays ready." },
  { title: "Input monitoring", text: "Missing fields, new categories and changed units are caught first. A broken data feed is a common reason for sudden bad predictions." },
  { title: "Outcome monitoring", text: "Once real outcomes arrive, we compare them with the predictions. This is the only direct measure of whether the model still works." },
  { title: "Business monitoring", text: "We track whether people follow the predictions and whether the result improves. An accurate model that everyone ignores has failed." },
];

const DRIFT: { what: string; example: string; response: string }[] = [
  { what: "Data drift: the inputs change", example: "You open stores in a new region, so order sizes look different", response: "Check whether accuracy has suffered there. Drift alone is not proof of a problem" },
  { what: "Concept drift: the link between inputs and outcome changes", example: "A competitor cuts prices, and loyal customers start leaving", response: "Retrain on recent data, and review whether the inputs still explain the outcome" },
  { what: "Broken data", example: "A sensor update switches from Fahrenheit to Celsius", response: "Fix the source. Retraining would teach the model the mistake" },
];

const RISKS: { risk: string; how: string; control: ReactNode }[] = [
  { risk: "Exposed training data", how: "Customer records are copied to laptops or shared folders to build the model", control: "Work in a controlled environment, give access by role, and remove or mask personal fields" },
  { risk: "Poisoned or altered data", how: "Someone who can write to the source changes what the model learns", control: "Limit who can write, validate new data and keep dated copies of training sets" },
  { risk: "Unsafe model files", how: "Some model formats can run hidden code when opened", control: <>Load files only from trusted sources. scikit-learn warns <Ext href="https://scikit-learn.org/stable/model_persistence.html">never to load an untrusted pickle file</Ext></> },
  { risk: "Probing the prediction API", how: "Repeated requests are used to copy the model or learn about its training data", control: "Sign-in, rate limits, logging, and no more detail in the response than is needed" },
  { risk: "Unfair results", how: "The history reflects past bias, or one group has too few examples", control: "Compare error rates by group, and keep people in charge of decisions that affect others" },
  { risk: "Overreliance", how: "Staff accept a score without question", control: "Show the reasons and the uncertainty, and make overriding easy" },
];

const PHASES: { title: string; text: string; output: string }[] = [
  { title: "Discovery and problem definition", text: "We agree on one decision, who makes it, how often, and what each type of mistake costs.", output: "Problem statement and success measure" },
  { title: "Data feasibility assessment", text: "We check a sample of real records against the list above and look for a usable signal. This is the cheapest point to stop.", output: "Findings and a go, wait or stop recommendation" },
  { title: "Data preparation", text: "We join sources, fix errors, create features and set aside the test data before modeling starts.", output: "Documented training data and the code that builds it" },
  { title: "Baseline", text: "We measure your current method and a simple model. Everything after this must beat both.", output: "A reference score" },
  { title: "Training and experiments", text: "We compare several approaches and record every run, including those that fail.", output: "Candidate models with comparable results" },
  { title: "Evaluation and validation", text: "We test once on untouched data, then review errors with the people who know the work.", output: "Test report and agreed decision limits" },
  { title: "Application integration", text: "We connect the model to your software, with the screens, rules and fallback that users need.", output: "Working feature in a test environment" },
  { title: "Deployment", text: "The model can run silently or for a small group first, and the rollout widens as results hold.", output: "Live system and operating guide" },
  { title: "Monitoring and maintenance", text: "We watch inputs, outcomes and use, and retrain when the evidence supports it.", output: "Regular report and reviewed updates" },
];

const COSTS: { factor: string; less: string; more: string }[] = [
  { factor: "Data", less: "One clean source with recorded outcomes", more: "Several systems, missing outcomes or manual labeling" },
  { factor: "Problem", less: "One question, and mistakes are cheap", more: "Rare events, or errors that affect safety, money or rights" },
  { factor: "Model", less: "A table of business records", more: "Images, audio or a deep learning model that needs GPUs" },
  { factor: "Delivery", less: "A weekly file or report", more: "Instant answers inside a product, or models on devices" },
  { factor: "Software", less: "An existing screen shows the result", more: "A new application with accounts and workflows" },
  { factor: "Oversight", less: "Internal planning", more: "Regulated use with audit, explanation and fairness testing" },
];

const RUN_COSTS = [
  "Hosting, which depends on how often and how quickly predictions are needed",
  "Data storage and pipelines",
  "Monitoring, and someone to act on alerts",
  "Labeling or confirming new outcomes",
  "Retraining, testing and releasing new versions",
];

const TECHNOLOGY: { role: string; items: LinkItem[]; also: string; when: string }[] = [
  { role: "Language and data work", items: [{ label: "Python", href: "/technologies/python/" }, { label: "PostgreSQL", href: "/technologies/postgresql/" }], also: "pandas, SQL", when: "Python for modeling; SQL wherever the database can do the work" },
  { role: "Models for business tables", items: [], also: "scikit-learn, XGBoost", when: "Our usual first choice for orders, customers and sensor summaries" },
  { role: "Deep learning", items: [{ label: "PyTorch", href: "/technologies/pytorch/" }, { label: "TensorFlow", href: "/technologies/tensorflow/" }], also: "Hugging Face models", when: "Images, audio and text. Often decided by what your team or an existing model already uses" },
  { role: "Serving predictions", items: [{ label: "FastAPI", href: "/technologies/fastapi/" }, { label: "Docker", href: "/technologies/docker/" }], also: "ONNX Runtime", when: "An API for live requests, a scheduled job for batch. ONNX helps when a model must run on different hardware" },
  { role: "Cloud ML platforms", items: [{ label: "AWS", href: "/technologies/aws/" }, { label: "Azure", href: "/technologies/azure/" }, { label: "Google Cloud", href: "/technologies/google-cloud/" }], also: "including Amazon SageMaker AI and Azure Machine Learning", when: "Usually the cloud that already holds your data" },
  { role: "Tracking and pipelines", items: [{ label: "Kubernetes", href: "/technologies/kubernetes/" }], also: "MLflow, Kubeflow", when: "MLflow for most teams. Kubeflow when you already run Kubernetes and have many models" },
];

const CHOOSING: { ask: string; why: string; ours: ReactNode }[] = [
  { ask: "What will you compare the model with?", why: "A score means little without a reference", ours: "Your current method and a simple model, tested on the same data" },
  { ask: "How did you split the test data?", why: "A poor split can make a weak model look excellent", ours: "By time where time matters, with related records kept together, and explained in the report" },
  { ask: "When would you tell us to stop?", why: "Some data holds no useful signal", ours: "After the data assessment, or if the model does not beat the baseline" },
  { ask: "Who builds the software around it?", why: "Many models never get past a notebook", ours: <>We do. The same company covers <A href={API_PATH}>APIs</A>, <A href={WEB_APPS_PATH}>web applications</A> and <A href={MOBILE_PATH}>mobile apps</A></> },
  { ask: "What happens when accuracy drops?", why: "Models age, and nobody is told", ours: "Before launch we agree with you what triggers an alert, who responds and how to go back a version" },
  { ask: "What do we own?", why: "You may need to change supplier", ours: <>The code, trained model and documentation. IP is assigned on payment, including work by subcontractors; open-source parts keep their own licenses. See our <A href="/about/security">security and contract commitments</A></> },
];

const RELATED_PROJECTS: { sector: string; title: string; text: string; link: LinkItem }[] = [
  {
    sector: "Logistics",
    title: "Route optimization and maintenance prediction for a fleet",
    text: "A fleet platform brings live vehicle data, dispatch and a driver app together. Custom models support route planning, and maintenance predictions are part of its analytics and reporting.",
    link: { label: "Read the fleet management case study", href: "/case-studies/logistics-fleet-management-platform/" },
  },
  {
    sector: "E-commerce",
    title: "Custom classifiers inside an operations platform",
    text: "An online brand replaced a set of separate apps with one platform for inventory, orders and service. Its AI services, built in Python, include custom classifiers.",
    link: { label: "Read the e-commerce case study", href: "/case-studies/ecommerce-ops-platform/" },
  },
];

/** No prices or durations. */
const SCOPES: { name: string; text: string }[] = [
  { name: "Data feasibility assessment", text: "One decision and one data sample reviewed, with a clear recommendation" },
  { name: "Model development", text: "From prepared data to a tested model, compared with your current method" },
  { name: "Full machine learning application", text: "Model, integration, deployment and monitoring" },
];

const TO_SEND = [
  "The decision you want to improve, and how it is made today",
  "What data you have, and roughly how far back it goes",
  "What a wrong prediction would cost",
  "Where the result should appear",
];

const FAQS = [
  {
    question: "What do machine learning development services include?",
    answer:
      "Checking whether the problem suits machine learning, preparing data, training and testing models, connecting them to your software, releasing them and monitoring them afterwards. You can buy the whole path or one part, such as a feasibility check or help with a model that already exists.",
  },
  {
    question: "How much data do we need to train a machine learning model?",
    answer:
      "No single number is right. It depends on how strong the pattern is, how many inputs there are and how rare the outcome is. Some table-based problems work with a few thousand records, while a vision model trained from scratch needs far more. We train on growing portions of your data and watch whether results keep improving, which shows if more data would help.",
  },
  {
    question: "Can we start if our data is messy or incomplete?",
    answer:
      `Often, yes. Gaps and duplicates can usually be handled. The harder problem is an outcome that nobody recorded, because the model then has nothing to learn from. If the sources need fixing first, [data engineering](${DATA_ENGINEERING_PATH}) comes before modeling.`,
  },
  {
    question: "Should we build a custom model or use a ready-made API?",
    answer:
      "Use a ready-made service for common tasks such as reading printed text or recognizing everyday objects. Build your own when the prediction depends on your history, your products or your rules. A ready-made forecast or fraud tool may also be enough, so compare it with a custom model on the same data. Our [build or buy guide](/frameworks/build-vs-buy/) covers the wider decision.",
  },
  {
    question: "How accurate will the model be?",
    answer:
      "Nobody can say honestly before seeing the data, and you should question any promise of a fixed percentage. What we can agree on early is the result to beat, how it will be measured and the point below which the project should stop.",
  },
  {
    question: "Can machine learning be added to software we already use?",
    answer:
      `Usually. The model runs as a separate service, and your system calls it through an [API](${API_PATH}) or reads scores from a table. If the software has no API or cannot be changed, a scheduled import or a small companion screen may work instead.`,
  },
  {
    question: "What is MLOps, and does a single model need it?",
    answer:
      "MLOps is the set of practices that keep models reproducible, releasable and monitored. One model with weekly predictions needs only the basics: saved versions, a repeatable training script, input checks and a regular look at results. Automated pipelines pay off when you have several models or frequent retraining.",
  },
  {
    question: "How often should a model be retrained?",
    answer:
      "When evidence shows it would help. Some models stay useful for a year, while others fade in weeks because prices, products or behavior change. A fixed schedule is easy to run, but each new version should still beat the current one on recent data before it replaces it.",
  },
  {
    question: "What is the difference between machine learning and generative AI?",
    answer:
      `Generative AI is a branch of machine learning that creates text, images or other content. The models on this page produce a number, a category or a ranking, usually from your own records. They are often cheaper to run and easier to measure. For assistants, document questions and content, see [generative AI development](${GENERATIVE_AI_PATH}).`,
  },
  {
    question: "How is a machine learning model different from an AI agent?",
    answer:
      `A model predicts. An agent plans and acts. A model might score which shipments will be late, and an agent could then contact the carrier and rebook. The two work well together, but the agent needs its own permissions and approvals, which our [AI agent development](${AGENTS_PATH}) page explains.`,
  },
  {
    question: "How much does machine learning development cost?",
    answer:
      "It depends mostly on the state of your data, the cost of mistakes and how the prediction reaches users. We do not publish prices, because two projects with the same name can differ widely. [Contact us](/contact) for a free written quote, or price the feasibility assessment alone first.",
  },
  {
    question: "How long does it take to develop a machine learning model?",
    answer:
      "A first model on clean data is quick compared with the work around it: getting access, preparing data, integrating and testing with users. Some outcomes also take time to appear. A 60-day churn prediction needs at least 60 days before you can check it live. Your written quote includes milestones and an expected timeline.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "AI application development", href: AI_APPS_PATH },
  { label: "Generative AI development", href: GENERATIVE_AI_PATH },
  { label: "AI agent development", href: AGENTS_PATH },
  { label: "Natural language processing", href: NLP_PATH },
  { label: "Data engineering", href: DATA_ENGINEERING_PATH },
  { label: "Data analytics and BI", href: DATA_ANALYTICS_PATH },
  { label: "AI automation development", href: AUTOMATION_PATH },
  { label: "Cloud application development", href: CLOUD_PATH },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "AI readiness assessment", href: "/resources/ai-development/ai-readiness-assessment/" },
  { label: "Human review in AI systems", href: "/resources/ai-development/human-in-the-loop-ai/" },
  { label: "Enterprise AI governance", href: "/resources/ai-development/enterprise-ai-governance/" },
  { label: "Computer vision for quality control", href: "/resources/industry-insights/computer-vision-manufacturing-qa/" },
  { label: "What drives AI application cost", href: "/cost/ai-application-development-cost/" },
  { label: "Testing AI features", href: "/resources/qa-testing/testing-ai-features-non-deterministic/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const machineLearningDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(MACHINE_LEARNING_DEVELOPMENT_PATH) },
  openGraph: {
    type: "website",
    url: canonicalUrl(MACHINE_LEARNING_DEVELOPMENT_PATH),
    siteName: "ClickMasters",
    title: TITLE,
    description: DESCRIPTION,
  },
  // No `images` here: app/…/machine-learning-development/opengraph-image.tsx supplies the
  // share image, and an explicit `images` value would override that file.
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

function JsonLd() {
  const url = canonicalUrl(MACHINE_LEARNING_DEVELOPMENT_PATH);
  // No FAQPage (Google no longer shows FAQ rich results for it) and no rating markup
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
        name: "Machine Learning Development",
        alternateName: "Custom machine learning development",
        serviceType: "Machine learning development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "AI, Data & Cloud Development Services", url: canonicalUrl(PILLAR_PATH) },
          { "@type": "Service", name: "Data Engineering", url: canonicalUrl(DATA_ENGINEERING_PATH) },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Machine learning development services",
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

/** Path of one prediction as plain HTML, so the text is readable, crawlable and responsive. */
function FlowDiagram() {
  return (
    <figure className="mt-12 rounded-2xl border border-white/10 bg-[#0a0b0d] p-5 md:p-7">
      <div aria-hidden="true" className="mb-4 hidden gap-5 px-5 text-xs text-white/60 lg:grid lg:grid-cols-[12rem_1fr_1fr]">
        <span>Stage</span>
        <span>What happens</span>
        <span>Example: predictive maintenance</span>
      </div>
      <ol>
        {FLOW.map((f, i) => (
          <li key={f.step} className="relative pb-3 last:pb-0">
            <div className="grid gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 lg:grid-cols-[12rem_1fr_1fr] lg:gap-5">
              <h3 className="flex items-baseline gap-3 font-medium text-white/90">
                <span aria-hidden="true" className="font-mono text-xs text-cyan-200">{i + 1}</span>
                {f.step}
              </h3>
              <p className="text-sm leading-relaxed text-white/65">{f.does}</p>
              <p className="border-l border-cyan-300/30 pl-4 text-sm leading-relaxed text-white/75">
                <span className="text-white/60 lg:sr-only">Example: </span>
                {f.example}
              </p>
            </div>
            {i < FLOW.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-8 h-3 w-px bg-cyan-300/50" />}
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 text-sm text-white/60">
        Machine learning application architecture, from sensor reading to confirmed repair. The example is invented.
      </figcaption>
    </figure>
  );
}

export function MachineLearningDevelopmentPage() {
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
              <p className={s.eyebrow}>Custom machine learning development</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.2rem]">
                {H1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                ClickMasters builds models that learn from your records to forecast demand, score risk, spot
                unusual activity and rank what matters most. We then connect them to the software where your
                team makes the decision, because a prediction nobody acts on is only a number.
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
                <a href="#use-cases" className={s.ctaSecondary}>
                  See Business Use Cases
                </a>
              </div>
              <p className="mt-6 text-xs text-white/60">
                Last updated <time dateTime={LAST_UPDATED}>January 1, 2027</time>
              </p>
            </div>

            <HeroFormCard
              formId="machine_learning_development_hero"
              title="What do you want to predict?"
              messageLabel="Which decision should the model improve?"
              messagePlaceholder="How it is made today, and what data you have..."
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
                title: "Our machine learning development services",
                lead: (
                  <>
                    A model is a file that turns inputs into a prediction. A machine learning application is the
                    software that feeds it, checks it and uses the result. We build either, as part of our{" "}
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

          <Section id="fit">
            <Header
              id="fit-heading"
              copy={{
                kicker: "Right tool",
                title: "Do you need a machine learning model?",
                lead: "Not always. A model makes sense when the same decision comes up often, past examples show how it turned out, and the pattern is too complex to write down as rules.",
              }}
            />
            <DataTable
              caption="Common business requests and the approach that fits each one"
              head={["What you might ask", "What fits", "Why"]}
              rows={FIT.map((r) => ({ key: r.option, cells: [r.need, r.link ? <A key="link" href={r.link}>{r.option}</A> : r.option, r.why] }))}
            />
            <p className={`mt-8 ${body}`}>
              Google’s own engineering advice is to{" "}
              <Ext href="https://developers.google.com/machine-learning/guides/rules-of-ml">launch without machine learning</Ext>{" "}
              when it is not needed, and to wait until you have data. We agree. When one product needs several of
              these approaches, our <A href={AI_APPS_PATH}>AI application development</A> service plans them
              together.
            </p>
            <InlineCta
              label="Check Whether ML Fits"
              text="Describe the decision and the data in a few sentences. If a rule or a report would do the job, we will tell you."
            />
          </Section>

          <Section id="models">
            <Header
              id="models-heading"
              copy={{
                kicker: "Model types",
                title: "Types of machine learning models we develop",
                lead: "The question you ask decides the type of model, and the type decides how it should be judged.",
              }}
            />
            <DataTable
              caption="Types of machine learning models, what each learns, examples and how each is judged"
              head={["Type", "What it learns", "Example", "How we judge it"]}
              rows={MODEL_TYPES.map((r) => ({ key: r.type, cells: [r.type, r.learns, r.example, r.judge] }))}
            />
            <div className="mt-12 space-y-10">
              <article className="max-w-3xl">
                <h3 className="text-xl font-medium tracking-tight">Supervised and unsupervised learning</h3>
                <p className="mt-3 leading-relaxed text-white/65">
                  Supervised learning uses examples where the answer is known: past customers, and whether they
                  left. Classification, regression and most forecasting work this way, and results can be checked
                  against those answers.
                </p>
                <p className="mt-3 leading-relaxed text-white/65">
                  Unsupervised learning has no answers to learn from. Clustering can suggest that your customers
                  fall into five groups, but many methods return groups even when none really exist. We therefore
                  check that they stay similar on new data, and ask your team whether they would treat each one
                  differently. If not, the segments will change nothing.
                </p>
              </article>
              <article className="max-w-3xl">
                <h3 className="text-xl font-medium tracking-tight">Recommendation systems</h3>
                <p className="mt-3 leading-relaxed text-white/65">
                  Collaborative filtering uses behavior: people who bought this also bought that. It finds
                  surprising matches, but it{" "}
                  <Ext href="https://developers.google.com/machine-learning/recommendation/collaborative/summary">struggles with items it has never seen</Ext>.
                  Content-based methods compare the items themselves, so a new product can appear at once, though
                  suggestions may feel repetitive. Hybrid systems combine both and suit catalogs that change
                  often. With a small catalog or little traffic, a “most popular in this category” list is hard to
                  beat. See <A href="/solutions/recommendation-engines/">recommendation engines</A> for the full
                  product.
                </p>
              </article>
              <article className="max-w-3xl">
                <h3 className="text-xl font-medium tracking-tight">Anomaly detection</h3>
                <p className="mt-3 leading-relaxed text-white/65">
                  This helps when problems are rare or keep changing, so there are few examples to learn from. The
                  model flags what is unusual, which is not the same as what is wrong: a holiday sale is unusual
                  too. We plan the review step with the model, and once enough cases are confirmed, a supervised
                  model can often take over part of the work.
                </p>
              </article>
              <article className="max-w-3xl">
                <h3 className="text-xl font-medium tracking-tight">Computer vision</h3>
                <p className="mt-3 leading-relaxed text-white/65">
                  Image classification gives a whole picture one label. Object detection also marks where things
                  are, which needs more detailed labeling. For inspection, steady lighting and camera position
                  often help more than a larger model. Our{" "}
                  <A href="/technologies/computer-vision/">computer vision development</A> page covers this work.
                </p>
              </article>
            </div>
          </Section>

          <Section id="use-cases">
            <Header
              id="use-cases-heading"
              copy={{
                kicker: "Business use cases",
                title: "Machine learning solutions for business decisions",
                lead: "Each of these begins with a decision someone already makes. The last column is the trap that catches many first attempts.",
              }}
            />
            <DataTable
              caption="Machine learning use cases, what the model predicts, the decision it supports and a common trap"
              head={["Use case", "The model predicts", "Someone decides", "Common trap"]}
              rows={USE_CASES.map((r) => ({ key: r.use, cells: [r.link ? <A key="link" href={r.link}>{r.use}</A> : r.use, r.predicts, r.decision, r.trap] }))}
            />
            <p className={`mt-8 ${body}`}>
              The churn trap deserves a second look. A model can find customers who are likely to leave, but{" "}
              <Ext href="https://scikit-learn.org/stable/auto_examples/inspection/plot_causal_interpretation.html">prediction is not proof of cause</Ext>.
              To learn whether your offer keeps them, give it to some of the high-risk customers, leave a similar
              group alone and compare.
            </p>
            <h3 className={h3Class}>Related projects from our case studies</h3>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {RELATED_PROJECTS.map((p) => (
                <article key={p.link.href} className={`${s.cardBase} flex flex-col p-6 md:p-7`}>
                  <p className="text-xs font-medium text-cyan-200">{p.sector}</p>
                  <h4 className="mt-2 text-xl font-medium tracking-tight">{p.title}</h4>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{p.text}</p>
                  <p className="mt-auto pt-4 text-sm">
                    <A href={p.link.href}>{p.link.label}</A>
                  </p>
                </article>
              ))}
            </div>
          </Section>

          <Section id="data">
            <Header
              id="data-heading"
              copy={{
                kicker: "Data readiness",
                title: "Is your data ready for machine learning?",
                lead: "We answer this before choosing an algorithm, because the data decides which algorithms are possible. These seven checks settle most of it.",
              }}
            />
            <DataTable
              caption="Data readiness checks before machine learning development"
              head={["Check", "Question we ask", "What we do about it"]}
              rows={DATA_CHECKS.map((r) => ({ key: r.check, cells: [r.check, r.question, r.action] }))}
            />
            <h3 className={h3Class}>Data leakage: why some models look too good</h3>
            <p className={`mt-3 ${body}`}>
              Leakage means the model saw something in training that it will not have in real use. Suppose a churn
              model uses “number of support calls”, and that count includes the call in which the customer
              canceled. Test results look superb, and the live model fails.{" "}
              <Ext href="https://scikit-learn.org/stable/common_pitfalls.html">scikit-learn’s guidance</Ext> is to
              split the data before any preparation step, and its example shows random data appearing 76% accurate
              when that order is reversed. When a first result is surprisingly good, we look for leakage before
              anything else.
            </p>
            <h3 className={h3Class}>Feature engineering</h3>
            <p className={`mt-3 ${body}`}>
              Features are the inputs a model receives. An order date means little by itself, while “days since
              the last order, compared with this customer’s usual gap” may say a lot. Good features come from
              people who know the work, so we interview them. Each feature must also be available, in the same
              form, when the live system asks for a prediction. Keeping it that way across several sources is{" "}
              <A href={DATA_ENGINEERING_PATH}>data engineering</A> work, and often the larger part of the project.
            </p>
          </Section>

          <Section id="approach">
            <Header
              id="approach-heading"
              copy={{
                kicker: "Model selection",
                title: "Simple models, tree models or deep learning?",
                lead: "Newer and larger does not mean better. We try the simplest option first and move up only if the test results justify it.",
              }}
            />
            <DataTable
              caption="Simple models, tree-based models and deep learning compared"
              head={["Question", "Linear and logistic models", "Tree-based models", "Deep learning"]}
              rows={MODEL_CHOICE.map((r) => ({ key: r.question, cells: [r.question, r.simple, r.trees, r.deep] }))}
            />
            <h3 className={h3Class}>When deep learning development makes sense</h3>
            <p className={`mt-3 ${body}`}>
              Deep learning is usually the right choice for images, sound and language, where useful patterns are
              hard to describe by hand. For ordinary business tables it often is not. A 2022{" "}
              <Ext href="https://arxiv.org/abs/2207.08815">study of 45 data sets</Ext> found that tree-based models
              still led on medium-sized tables of around 10,000 rows. When the choice is
              close, we test both.
            </p>
            <p className={`mt-4 ${body}`}>
              Nor do you need to start from nothing. Very few people{" "}
              <Ext href="https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html">train an image network from scratch</Ext>,
              according to the course notes quoted in PyTorch’s tutorial. Adapting a pretrained model, known as transfer learning, can work
              with far fewer images. For narrow language tasks, see{" "}
              <A href={NLP_PATH}>natural language processing</A>.
            </p>
          </Section>

          <Section id="evaluation">
            <Header
              id="evaluation-heading"
              copy={{
                kicker: "Testing",
                title: "Model evaluation: accuracy is not enough",
                lead: "If 2% of machines fail, a model that never predicts a failure is 98% accurate and useless. So we measure mistakes by what they cost you.",
              }}
            />
            <Bullets
              className="mt-10 max-w-3xl text-white/65"
              items={[
                <span key="precision">
                  <strong className="font-medium text-white/85">Precision:</strong> of the cases the model flagged, how many were real? Low
                  precision wastes your team’s time on false positives.
                </span>,
                <span key="recall">
                  <strong className="font-medium text-white/85">Recall:</strong> of the real cases, how many did the model find? Low recall
                  means false negatives, the ones you miss.
                </span>,
                <span key="error">
                  <strong className="font-medium text-white/85">Error size:</strong> for forecasts, how far off is the prediction in units
                  you use? Mean absolute error treats all errors in proportion; squared error punishes large ones.
                </span>,
              ]}
            />
            <h3 className={h3Class}>A worked example with invented numbers</h3>
            <p className={`mt-3 ${body}`}>
              Take 1,000 machines, of which 20 will fail this month. A failure costs $8,000. An inspection costs
              $200 and, to keep things simple, always prevents it. The same model can be set to be more or less
              sensitive:
            </p>
            <DataTable
              caption="Example: the cost of one model at different alert thresholds, with invented numbers"
              head={["Setting", "Alerts", "Failures caught", "Accuracy", "Total cost"]}
              rows={THRESHOLDS.map((r) => ({ key: r.setting, cells: [r.setting, r.alerts, r.caught, r.accuracy, r.cost] }))}
            />
            <p className={`mt-8 ${body}`}>
              The balanced setting costs least, although it is less accurate than having no model at all. Chasing
              accuracy would have picked the cautious setting and spent more than twice as much. At these prices an
              inspection pays for itself once the risk of failure passes 2.5%, which is $200 divided by $8,000.
              That only holds if a predicted 3% really means about 3 failures in 100, so we check this too.
              This sum is why we ask what mistakes cost in the first meeting. scikit-learn’s documentation also says the
              usual cut-off of 50% is{" "}
              <Ext href="https://scikit-learn.org/stable/modules/classification_threshold.html">not ideal for most uses</Ext>.
            </p>
            <h3 className={h3Class}>Keeping the test honest</h3>
            <p className={`mt-3 ${body}`}>
              We divide the data three ways: one part to train, one to compare versions and one to test at the
              end. For forecasts we{" "}
              <Ext href="https://scikit-learn.org/stable/modules/cross_validation.html">train on the past and test on what came later</Ext>,
              because mixing dates lets the model see the future. Records from one customer or machine stay in
              the same part. We also report results by region, product or group, since a good average can hide a
              bad result for some of them.
            </p>
            <InlineCta
              label="Ask About Your Use Case"
              text="Tell us what a missed case costs and what a false alarm costs. Two rough figures are enough to start."
            />
          </Section>

          <Section id="integration">
            <Header
              id="integration-heading"
              copy={{
                kicker: "Applications and integration",
                title: "Machine learning application development and integration",
                lead: "The model is one stage of seven. Here is the whole path, using predictive maintenance as the example.",
              }}
            />
            <FlowDiagram />
            <p className={`mt-8 ${body}`}>
              The two thresholds belong in the decision rule, not in the model, so your team can change them
              without retraining. Predictive maintenance also shows why history matters. If parts are always
              replaced early, the records contain few failures, and the first step may be better sensor data
              through <A href="/mobile-app-development/iot-development">IoT development</A>.
            </p>
            <h3 className={h3Class}>Where the prediction can appear</h3>
            <Bullets
              className="mt-5 max-w-3xl text-white/65"
              items={[
                <span key="web">
                  <strong className="font-medium text-white/85">Web and SaaS products:</strong> a score, ranking or estimate inside a
                  screen people already use. See <A href={WEB_APPS_PATH}>web application development</A>.
                </span>,
                <span key="mobile">
                  <strong className="font-medium text-white/85">Mobile apps:</strong> from your server, or on the phone when the app must
                  work offline. See <A href={MOBILE_PATH}>mobile app development</A>.
                </span>,
                <span key="enterprise">
                  <strong className="font-medium text-white/85">ERP, CRM and internal systems:</strong> as a field, a task or a sorted
                  list, updated on a schedule or on demand.
                </span>,
                <span key="reports">
                  <strong className="font-medium text-white/85">Reports:</strong> a forecast beside actual figures, for planning meetings.
                </span>,
              ]}
            />
            <p className={`mt-8 ${body}`}>
              We usually put the model in its own service behind a documented <A href={API_PATH}>API</A>. The API
              checks the input, returns the prediction with the model version and refuses requests it cannot
              handle. If the service is down, the application falls back to a default, such as last week’s
              forecast, and carries on.
            </p>
          </Section>

          <Section id="deployment">
            <Header
              id="deployment-heading"
              copy={{
                kicker: "Deployment",
                title: "Machine learning model deployment: batch, real-time or edge",
                lead: "The main question is how old a prediction may be when someone uses it. If yesterday’s answer is fine, do not pay for an instant one.",
              }}
            />
            <DataTable
              caption="Batch, real-time, streaming and edge machine learning inference compared"
              head={["Mode", "How it works", "Suits", "Trade-off"]}
              rows={INFERENCE.map((r) => ({ key: r.mode, cells: [r.mode, r.how, r.suits, r.tradeoff] }))}
            />
            <p className={`mt-8 ${body}`}>
              The cloud platforms support these choices directly. Azure, for example, separates{" "}
              <Ext href="https://learn.microsoft.com/en-us/azure/machine-learning/concept-endpoints">online and batch endpoints</Ext>,
              and with batch you pay for computing only while the job runs. Networks, accounts and scaling belong
              to <A href={CLOUD_PATH}>cloud application development</A>, which we can handle with the model.
            </p>
            <h3 className={h3Class}>Edge machine learning and model optimization</h3>
            <p className={`mt-3 ${body}`}>
              A model often has to shrink to fit a device. Quantization stores its numbers with less precision,
              pruning removes parts that add little, and distillation trains a small model to copy a large one.
              Each can cost some accuracy. Speed is not guaranteed either: on older chips, a quantized model{" "}
              <Ext href="https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html">can even run slower</Ext>.
              We measure both on the real device before you buy a thousand of them. Device software is covered by{" "}
              <A href="/mobile-app-development/embedded-software-development">embedded development</A>.
            </p>
          </Section>

          <Section id="mlops">
            <Header
              id="mlops-heading"
              copy={{
                kicker: "After launch",
                title: "MLOps: monitoring, drift and retraining",
                lead: "When ordinary software breaks, it usually shows an error. A model keeps answering, but makes more mistakes. MLOps makes that visible and gives you a safe way to respond.",
              }}
            />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {MLOPS.map((x) => (
                <div key={x.title} className={`${s.cardBase} p-6`}>
                  <h3 className="font-medium text-white/90">{x.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{x.text}</p>
                </div>
              ))}
            </div>
            <h3 className={h3Class}>Model drift, and when to retrain</h3>
            <DataTable
              caption="Types of change that affect a model in production and the right response"
              head={["What changed", "Example", "What to do"]}
              rows={DRIFT.map((r) => ({ key: r.what, cells: [r.what, r.example, r.response] }))}
            />
            <p className={`mt-8 ${body}`}>
              Retraining can run on a schedule, when new outcomes arrive or when performance falls. In each case
              the new model should be{" "}
              <Ext href="https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning">compared with the one in use</Ext>{" "}
              before it takes over, because newer does not always mean better.
            </p>
            <p className={`mt-4 ${body}`}>
              Tools change as well. Amazon has{" "}
              <Ext href="https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html">closed SageMaker Model Monitor to new customers</Ext>{" "}
              and now suggests a mix of open-source monitoring, QuickSight and CloudWatch instead. Keeping the
              checks in code you own makes a change like that easier to absorb. Ongoing care can be part of{" "}
              <A href={SUPPORT_PATH}>software maintenance and support</A>, or handed to your team.
            </p>
          </Section>

          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Security and governance",
                title: "Security, privacy and responsible use",
                lead: "A model adds new things to protect: the training data, the model file and the predictions. It can also be wrong about people, which is a governance question as much as a technical one.",
              }}
            />
            <DataTable
              caption="Machine learning security and governance risks and the controls for each"
              head={["Risk", "How it happens", "How we reduce it"]}
              rows={RISKS.map((r) => ({ key: r.risk, cells: [r.risk, r.how, r.control] }))}
            />
            <p className={`mt-8 ${body}`}>
              For your own review, the{" "}
              <Ext href="https://www.nist.gov/itl/ai-risk-management-framework">NIST AI Risk Management Framework</Ext>{" "}
              is a voluntary starting point, and OWASP keeps a draft{" "}
              <Ext href="https://owasp.org/www-project-machine-learning-security-top-10/">Machine Learning Security Top 10</Ext>.
              Credit, hiring, insurance and health decisions may carry legal duties to explain or review a result.
              Tell us early, because those duties can limit which models you may use. Your legal team should
              confirm what applies.
            </p>
          </Section>

          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we work",
                title: "Our machine learning development process",
                lead: (
                  <>
                    Nine steps, with points to stop after the data assessment and after evaluation. Our <A href="/process">general process</A> covers
                    milestones and approvals.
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
            <p className={`mt-8 ${body}`}>
              The steps repeat in practice. A test result often sends us back to the data. The application around
              the model goes through normal <A href={QA_PATH}>software testing</A> too.
            </p>
          </Section>

          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budget",
                title: "Machine learning development cost and timeline",
                lead: "The algorithm is rarely the expensive part. Data work, integration and the cost of being wrong shape most budgets and schedules.",
              }}
            />
            <DataTable
              caption="Factors that lower or raise machine learning development cost and time"
              head={["Factor", "Quicker and cheaper when", "Slower and costlier when"]}
              rows={COSTS.map((r) => ({ key: r.factor, cells: [r.factor, r.less, r.more] }))}
            />
            <div className={`${s.cardBase} mt-8 p-7`}>
              <h3 className="text-lg font-medium tracking-tight">What you pay after launch</h3>
              <Bullets items={RUN_COSTS} className="mt-4 text-sm text-white/65" />
            </div>
            <p className={`mt-8 ${body}`}>
              We do not publish fixed prices or promise a delivery date before seeing the data. You can order the
              feasibility assessment on its own, so the larger quote rests on your real records.
            </p>
          </Section>

          <Section id="technology">
            <Header
              id="technology-heading"
              copy={{
                kicker: "Technology",
                title: "Machine learning frameworks and platforms",
                lead: "No project uses all of these. We start from what you already run and add a tool only when it solves a problem you have.",
              }}
            />
            <DataTable
              caption="Technologies for machine learning development, by role"
              head={["Role", "Options", "How we choose"]}
              rows={TECHNOLOGY.map((r) => ({
                key: r.role,
                cells: [
                  r.role,
                  <span key="items">
                    <LinkedList items={r.items} />
                    {r.items.length > 0 && ", "}
                    {r.also}
                  </span>,
                  r.when,
                ],
              }))}
            />
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Named products are examples, not partnerships.
            </p>
          </Section>

          <Section id="choosing">
            <Header
              id="choosing-heading"
              copy={{
                kicker: "Why ClickMasters",
                title: "How to choose a machine learning development company",
                lead: "Ask every provider these six questions, including us. The last column is what we answer.",
              }}
            />
            <DataTable
              caption="Questions to ask a machine learning development company, and ClickMasters’ answers"
              head={["Ask", "Why it matters", "Our answer"]}
              rows={CHOOSING.map((r) => ({ key: r.ask, cells: [r.ask, r.why, r.ours] }))}
            />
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
                  Start your machine learning project
                </h2>
                <p className={s.lead}>Ask us to price one stage or the whole project.</p>
                <ul className="mt-8 space-y-3">
                  {SCOPES.map((x) => (
                    <li key={x.name} className="rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4">
                      <h3 className="text-sm font-medium text-white/90">{x.name}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/65">{x.text}</p>
                    </li>
                  ))}
                </ul>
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
                  formId="machine_learning_development_project"
                  messageLabel="Which decision should the model improve?"
                  messagePlaceholder="How it is made today, and what data you have..."
                />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  Please do not send data files, passwords or customer records through this form. We use your
                  details to respond to your inquiry; see our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Machine learning development FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related services" items={RELATED_SERVICES} />
              <LinkList title="Guides for planning your project" items={RELATED_GUIDES} />
            </div>
            <Link href={PILLAR_PATH} className={`${s.cardBase} group mt-6 flex items-center justify-between gap-4 p-6`}>
              <span>
                <span className="block text-xs uppercase tracking-[0.3em] text-white/60">Part of our practice</span>
                <span className="mt-2 block text-xl font-medium tracking-tight group-hover:text-cyan-100">
                  AI, Data &amp; Cloud Development overview
                </span>
                <span className="mt-1 block text-sm text-white/60">Compare every AI, data and cloud service in one place.</span>
              </span>
              <Activity aria-hidden="true" className="h-6 w-6 shrink-0 text-cyan-300" />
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
              Which decision would you like to get right more often?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              Start there. Tell us how you decide today and what records you keep, and we will tell you whether
              machine learning is likely to help.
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

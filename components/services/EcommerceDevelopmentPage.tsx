// E-commerce Development service page (/web-development/ecommerce-development).
// Supporting page of the Web Development pillar; moved from
// /services/ecommerce-development (301 in next.config.ts).
// See docs/SEO-ECOMMERCE-DEVELOPMENT-2026-12.md.
//
// Keyword ownership:
// - this page:  "e-commerce development services" (+ ecommerce development
//               company, ecommerce website development, custom / B2B ecommerce
//               development). Angle: building and improving the selling side.
// - /platforms/shopify|woocommerce|magento|bigcommerce: one platform each;
//   /industries/ecommerce: the operations software behind the store;
//   /solutions/marketplace-development: two-sided marketplaces.
//
// Claims policy as for the other migrated pages: company figures from
// lib/company.ts; commitments from /about and /about/security only; no prices,
// durations, partnerships, certifications or guarantees; case-study facts
// verbatim from content/case-studies.ts. Platform facts were checked against
// the vendor and Google documentation linked on the page (December 2026).
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowLeftRight,
  ArrowRight,
  Boxes,
  Building2,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  CreditCard,
  FileText,
  Gauge,
  KeyRound,
  LayoutTemplate,
  Lock,
  PackageSearch,
  Plug,
  RefreshCw,
  ScrollText,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Store,
  Tags,
  UserRound,
  Users,
  Webhook,
  Wrench,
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
import { A, Bullets, IconCardGrid, LinkList, pillarStyles as s, type IconCard, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const ECOMMERCE_PATH = "/web-development/ecommerce-development";
const PILLAR_PATH = "/web-development";
const API_PATH = "/web-development/api-development";
const SHOPIFY = "/platforms/shopify/";
const WOO = "/platforms/woocommerce/";
const MAGENTO = "/platforms/magento/";
const BIGCOMMERCE = "/platforms/bigcommerce/";
const MARKETPLACE = "/solutions/marketplace-development/";
const MAINTENANCE = "/software-development/software-maintenance-support";

const TITLE = "E-commerce Development Services: Custom & B2B | ClickMasters";
const DESCRIPTION =
  "E-commerce development services for US businesses: online stores, B2B portals and custom storefronts on Shopify, WooCommerce, Magento or headless stacks.";
const H1 = "E-commerce Development Services for Scalable Online Stores";
const CTA = "Discuss Your E-commerce Project";
const LAST_UPDATED = "2026-12-28";
const KEYWORDS = [
  "e-commerce development services",
  "ecommerce development company",
  "ecommerce website development",
  "custom ecommerce development",
  "B2B ecommerce development",
  "headless commerce development",
];

const TOC: TocItem[] = [
  { id: "what-is", label: "What it includes" },
  { id: "services", label: "Our e-commerce services" },
  { id: "platforms", label: "Platforms compared" },
  { id: "choosing", label: "Platform or custom" },
  { id: "custom", label: "Custom e-commerce" },
  { id: "b2b", label: "B2B e-commerce" },
  { id: "integrations", label: "Integrations" },
  { id: "checkout", label: "Checkout and payments" },
  { id: "performance", label: "Speed and scale" },
  { id: "seo", label: "E-commerce SEO" },
  { id: "security", label: "Security and PCI DSS" },
  { id: "process", label: "Development process" },
  { id: "work", label: "Project evidence" },
  { id: "why-us", label: "Why ClickMasters" },
  { id: "cost", label: "What drives cost" },
  { id: "estimate", label: "Discuss your project" },
  { id: "faq", label: "FAQs" },
];

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Web Development", path: PILLAR_PATH },
  { name: "E-commerce Development", path: ECOMMERCE_PATH },
];

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader {...props} toc={TOC} />;
}

/** External reference link, opened in a new tab. */
function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 transition-colors hover:text-white hover:decoration-cyan-200">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

const h3Class = "mt-14 text-xl font-medium tracking-tight";
const prose = "mt-4 max-w-3xl leading-relaxed text-white/65";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

// The path of one order, used as the page's explanatory diagram.
const ORDER_FLOW: { icon: typeof Store; part: string; does: string; question: string }[] = [
  { icon: Store, part: "Storefront", does: "Shows products, content and prices, and lets people search and browse.", question: "Who edits it, and how often does it change?" },
  { icon: Tags, part: "Catalog", does: "Holds products, variants, categories, attributes and price rules.", question: "How many products, and how do they vary?" },
  { icon: ShoppingCart, part: "Cart", does: "Keeps the selection, quantities and discounts correct as they change.", question: "Do promotions stack, or depend on the customer?" },
  { icon: FileText, part: "Checkout", does: "Collects address, delivery choice and tax, then confirms the total.", question: "Is anything about your checkout unusual?" },
  { icon: CreditCard, part: "Payment", does: "Authorizes and captures money through a payment provider.", question: "Cards only, or invoices, wallets and subscriptions?" },
  { icon: Boxes, part: "Inventory", does: "Reserves stock so the same unit is not sold twice.", question: "Which system holds the true stock figure?" },
  { icon: PackageSearch, part: "Fulfillment", does: "Picks, ships, tracks and handles returns.", question: "Your own warehouse, a 3PL, or both?" },
];

const POSITIONING: { need: string; service: LinkItem }[] = [
  { need: "A store, B2B portal or storefront, before or after the platform is chosen", service: { label: "E-commerce development (this page)", href: ECOMMERCE_PATH } },
  { need: "Work on a platform you already run", service: { label: "Shopify, WooCommerce or Magento", href: SHOPIFY } },
  { need: "Order, stock and customer service software behind the store", service: { label: "Software for e-commerce businesses", href: "/industries/ecommerce/" } },
  { need: "A platform where many independent sellers trade", service: { label: "Marketplace development", href: MARKETPLACE } },
  { need: "A browser-based product that is not mainly a shop", service: { label: "Web application development", href: "/web-development/web-application-development" } },
];

type ServiceItem = { icon: typeof Store; title: string; body: ReactNode; deliverables: string[] };

const SERVICES: ServiceItem[] = [
  {
    icon: LayoutTemplate,
    title: "E-commerce website and storefront development",
    body: "New online stores and redesigns: home, category, product, cart and account pages built from your designs or ours, on a hosted platform or your own stack.",
    deliverables: ["Responsive storefront", "Editable content and merchandising areas", "Search, categories and filters"],
  },
  {
    icon: ShoppingBag,
    title: "Shopify development",
    body: (
      <>
        Themes, private apps for logic the admin cannot hold, and integrations with your other
        systems. Details are on our <A href={SHOPIFY}>Shopify development</A> page.
      </>
    ),
    deliverables: ["Custom or adapted theme", "Private apps where configuration is not enough", "Review of installed apps and scripts"],
  },
  {
    icon: Store,
    title: "WooCommerce, Magento and BigCommerce development",
    body: (
      <>
        Builds, performance work and takeovers on <A href={WOO}>WooCommerce</A>,{" "}
        <A href={MAGENTO}>Magento (Adobe Commerce)</A> and <A href={BIGCOMMERCE}>BigCommerce</A>,
        including stores another team left behind.
      </>
    ),
    deliverables: ["Theme, plugin or module development", "Performance and code review", "Upgrade and update plan"],
  },
  {
    icon: ArrowLeftRight,
    title: "Headless commerce development",
    body: (
      <>
        A storefront built separately, usually in <A href="/technologies/nextjs/">Next.js</A>, over
        the commerce engine of a platform such as Shopify or BigCommerce.
      </>
    ),
    deliverables: ["Storefront application", "Commerce API layer", "Content editing workflow with previews"],
  },
  {
    icon: Building2,
    title: "B2B portals and custom commerce platforms",
    body: (
      <>
        Account pricing, quoting, approvals, configurators and other rules that do not fit a standard
        store. See <A href="#b2b">B2B e-commerce</A> and <A href="#custom">custom e-commerce</A> below.
      </>
    ),
    deliverables: ["Pricing and account model", "Buyer and staff interfaces", "Order hand-off to your ERP"],
  },
  {
    icon: Users,
    title: "Multi-vendor marketplaces",
    body: (
      <>
        Seller onboarding, listings, split payments and payouts. The business model questions come
        first; our <A href={MARKETPLACE}>marketplace development</A> page covers them.
      </>
    ),
    deliverables: ["Seller and buyer journeys", "Payment splitting and payouts", "Moderation tools"],
  },
  {
    icon: Plug,
    title: "Payment, inventory, ERP and CRM integration",
    body: (
      <>
        Connections that carry orders, stock, customers and refunds between the store and the systems
        behind it, built with our <A href={API_PATH}>API integration</A> practice.
      </>
    ),
    deliverables: ["Field mapping agreed with your team", "Retries and failed-record queue", "Reconciliation report"],
  },
  {
    icon: RefreshCw,
    title: "E-commerce platform migration",
    body: "Moving products, customers, order history and URLs from one platform to another, with redirects and tracking checked before the old store is switched off.",
    deliverables: ["Data migration scripts and test runs", "URL map and 301 redirects", "Cutover plan"],
  },
  {
    icon: Wrench,
    title: "Maintenance and optimization",
    body: (
      <>
        Platform and dependency updates, monitoring, peak-season preparation and a backlog of
        improvements, through our <A href={MAINTENANCE}>maintenance and support</A> service.
      </>
    ),
    deliverables: ["Update and patch schedule", "Monitoring of key journeys", "Prioritized improvement list"],
  },
];

type Platform = { name: string; link?: LinkItem; what: string; fits: string; work: string; limits: ReactNode };

const PLATFORMS: Platform[] = [
  {
    name: "Shopify",
    link: { label: "Shopify development", href: SHOPIFY },
    what: "Hosted platform. Shopify runs the servers, core updates and checkout.",
    fits: "Most consumer brands and many wholesalers that want to launch and run a store without managing infrastructure.",
    work: "Setup, themes, private apps, integrations and headless storefronts.",
    limits: (
      <>
        You work within its rules. Apps that change the information, shipping and payment steps of
        checkout <Ext href="https://help.shopify.com/en/manual/checkout-settings/customize-checkout-configurations">need Shopify Plus</Ext>,
        and URL prefixes such as /products/ are fixed. Each added app brings a fee and often a script.
      </>
    ),
  },
  {
    name: "WooCommerce",
    link: { label: "WooCommerce development", href: WOO },
    what: "Open-source plugin that adds a store to WordPress, on hosting you control.",
    fits: "Businesses with an established WordPress site, or where articles and products sell together.",
    work: "Themes, custom plugins, catalog structure, integrations and speed work.",
    limits: (
      <>
        Hosting, updates, security and plugin conflicts are your responsibility. Stores created before
        version 8.2 may still need to move to{" "}
        <Ext href="https://woocommerce.com/document/high-performance-order-storage/">high-performance order storage</Ext>.
      </>
    ),
  },
  {
    name: "Magento / Adobe Commerce",
    link: { label: "Magento development", href: MAGENTO },
    what: "Extensible platform, available as free Magento Open Source or paid Adobe Commerce.",
    fits: "Large catalogs, configurable products, several stores from one back office, and complex B2B rules.",
    work: "Module development, performance work, integrations, upgrades and migration planning.",
    limits: (
      <>
        Needs capable hosting and developers who know it. The{" "}
        <Ext href="https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction">B2B features</Ext>{" "}
        belong to Adobe Commerce, not Magento Open Source. Heavy for a simple catalog.
      </>
    ),
  },
  {
    name: "Headless commerce",
    what: "A separate storefront that reads products and sends orders to a commerce backend through APIs.",
    fits: "Content-led brands, several storefronts on one backend, or interfaces a theme cannot deliver.",
    work: "Storefront application, API layer, content system, previews and hosting.",
    limits: "Two systems to host, monitor and update. Features that arrive free with a theme or app, such as reviews or previews, have to be connected. Faster only if it is built to be.",
  },
  {
    name: "Custom e-commerce",
    what: "A commerce application written for your rules, often using a payment provider and other ready-made services.",
    fits: "Unusual pricing, configurators, quoting, regulated selling steps or marketplace mechanics.",
    work: "Data model, storefront, checkout, back office, integrations and operations.",
    limits: "The longest route to launch, and you fund every future feature, update and security fix. Hard to justify when a platform already covers the need.",
  },
];

const CHOOSING: { choice: string; when: string; notWhen: string }[] = [
  {
    choice: "Shopify is enough",
    when: "You sell standard products to consumers, or to trade customers with simple price lists; the standard checkout works; and nobody on your team wants to run servers.",
    notWhen: "Several apps are being combined to imitate one business rule, and staff correct the result by hand.",
  },
  {
    choice: "WooCommerce suits you",
    when: "WordPress already runs your site and your editors like it, the catalog is moderate, and someone is responsible for updates and hosting.",
    notWhen: "Nobody will maintain it, or order volume and plugins already make the admin slow.",
  },
  {
    choice: "Magento / Adobe Commerce is appropriate",
    when: "Catalog structure, multiple stores or B2B pricing are complex now, and you have budget for specialist development and hosting.",
    notWhen: "The complexity is a plan for later years, not a present need.",
  },
  {
    choice: "Headless makes sense",
    when: "The commerce engine is fine but the storefront holds you back, and you have developers, in-house or contracted, to run a second application.",
    notWhen: "The goal is only speed. A lighter theme and fewer scripts are cheaper to try first.",
  },
  {
    choice: "Custom is justified",
    when: "The way you price, configure, approve or fulfil orders is part of your advantage and no platform supports it without constant workarounds.",
    notWhen: "The unusual part is one step. A private app or service beside a platform can handle that.",
  },
];

const DECISION_FACTORS = [
  "Business model: consumer, trade, both, or many sellers",
  "Catalog: number of products, variants and configuration rules",
  "Checkout: anything a standard flow cannot do",
  "Integrations: which systems must agree with the store",
  "Budget: launch cost plus fees, hosting and changes afterwards",
  "Team: who updates content, and who maintains the software",
  "Lifespan: how easily you could move your data and URLs later",
];

const CUSTOM_PARTS: { part: string; text: string }[] = [
  { part: "Storefront architecture", text: "Pages rendered on the server or ahead of time so products load quickly and can be crawled, with a separate API for cart and account actions." },
  { part: "Product catalog", text: "Products, variants, bundles and attributes modeled around how you buy and sell. This decision affects filters, feeds and stock, so it comes first." },
  { part: "Product pages", text: "Variant selection, media, specifications, availability and delivery information, with a layout that holds up for both short and long product data." },
  { part: "Categories and filters", text: "Navigation that matches how customers describe products, and filters driven by clean attributes instead of free-text tags." },
  { part: "Cart and checkout flow", text: "Prices and stock rechecked on the server, carts that survive a change of device for signed-in customers, and only the checkout steps your orders need." },
  { part: "Customer accounts", text: "Order history, tracking, saved addresses, returns and reordering, with secure sign-in and password recovery." },
  { part: "Order management", text: "Status changes, partial shipments, cancellations, refunds and notes, with a record of who did what." },
  { part: "Promotions", text: "Discount rules with defined priority, limits and end dates, so two offers cannot combine by accident." },
  { part: "Admin and catalog tools", text: "Bulk editing, imports, scheduled changes and permissions, designed with the people who will use them every day." },
];

const B2B_COMPARISON: { topic: string; b2c: string; b2b: string }[] = [
  { topic: "Who buys", b2c: "One person, for themselves", b2b: "Several people at one company, with different permissions" },
  { topic: "Price", b2c: "The same for everyone, apart from promotions", b2b: "Contract prices, customer price lists and quantity breaks" },
  { topic: "Finding products", b2c: "Browsing, search and recommendations", b2b: "SKU search, saved lists, CSV upload and past orders" },
  { topic: "Order size", b2c: "A few items", b2b: "Many lines, with minimums and case quantities" },
  { topic: "Decision", b2c: "Immediate", b2b: "May need a quote, a budget check or a manager's approval" },
  { topic: "Payment", b2c: "Card or wallet at checkout", b2b: "Purchase order number, invoice and agreed terms, or card" },
];

const B2B_CAPABILITIES: IconCard[] = [
  { icon: Tags, title: "Customer pricing and wholesale catalogs", body: "Each account sees its own products and contract prices after sign-in, with quantity breaks, minimum order quantities and case sizes checked in the cart and not after the order is placed." },
  { icon: ScrollText, title: "Bulk and repeat ordering", body: "Quick order by SKU, spreadsheet upload, saved lists and one-step reorder, because a trade buyer often knows exactly what they need." },
  { icon: FileText, title: "Quote to order", body: "A buyer requests a price, your team adjusts it, and the accepted quote becomes an order without retyping. Quotes carry an expiry date and a history." },
  { icon: Users, title: "Company accounts and approvals", body: "Several buyers and delivery locations under one company, with spending limits and approval steps set by the customer's own administrator." },
  { icon: CreditCard, title: "Purchase orders and payment terms", body: "Checkout with a PO number and, where you offer credit, net terms. Credit limits usually come from the accounting or ERP system." },
  { icon: UserRound, title: "Sales rep ordering", body: "Representatives can build carts and quotes on behalf of their accounts, so phone and email orders follow the same rules as online ones." },
];

const B2B_EXAMPLE = [
  "The kitchen manager at one restaurant opens last week's order, changes two quantities and adds a new item by SKU.",
  "The cart shows the group's contract prices and rounds gloves up to a full case.",
  "The total is above the manager's limit, so the order goes to head office for approval.",
  "Head office approves it and adds a purchase order number. Nobody enters a card.",
  "The order reaches the wholesaler's ERP under the right account, location and payment terms, and the sales rep can see it.",
];

const INTEGRATIONS: { system: string; exchanged: string; watch: string }[] = [
  { system: "Payment provider", exchanged: "Authorizations, captures, refunds, disputes", watch: "A payment that succeeds while the order fails to save" },
  { system: "ERP", exchanged: "Orders, customers, prices, stock, invoices", watch: "Which system owns each field, and what happens while the ERP is offline" },
  { system: "Inventory and warehouse", exchanged: "Stock by location, reservations, picks", watch: "Two channels selling the last unit at the same moment" },
  { system: "Shipping carriers and 3PLs", exchanged: "Rates, labels, tracking, returns", watch: "Rate requests that time out during checkout" },
  { system: "Accounting", exchanged: "Sales, tax, fees, payouts", watch: "Payouts that combine many orders, minus fees and refunds" },
  { system: "CRM", exchanged: "Customers, order history, account owner", watch: "Duplicate contacts for guest and signed-in orders" },
  { system: "Email and customer messaging", exchanged: "Consent, segments, order events", watch: "Marketing sent without recorded consent" },
  { system: "POS and marketplaces", exchanged: "Listings, orders, stock", watch: "Different product codes for the same item in each channel" },
];

const CHECKOUT: IconCard[] = [
  { icon: ClipboardCheck, title: "Clear steps, few fields", body: "Ask only for what the order needs, show progress, and let people go back without losing what they typed. Guest checkout suits most consumer stores; B2B orders usually need an account." },
  { icon: Gauge, title: "Built for phones first", body: "Correct keyboards for each field, browser autofill, large touch targets and wallet payments where your provider supports them." },
  { icon: ScrollText, title: "The full price, early", body: "Delivery options, dates, tax and fees shown before the last step. Sales tax rules differ by state, so rates normally come from the platform or a tax service, and your accountant confirms where you must collect." },
  { icon: ShieldCheck, title: "Errors people can fix", body: "Labelled fields and messages next to the problem that say what to do. A declined card keeps the cart and offers another method. Forms work with a keyboard and a screen reader." },
  { icon: FileText, title: "Confirmation and follow-up", body: "An order page and email with items, delivery estimate, returns policy and contact details. Cart reminders go only where the platform supports them and the customer has agreed." },
  { icon: CreditCard, title: "Payment states handled", body: "Bank verification, pending payments, double clicks and refunds are all tested. Each payment attempt carries a unique key so a retry does not charge twice." },
];

const PERFORMANCE: { area: string; practice: ReactNode }[] = [
  { area: "Product images", practice: "Modern formats, several sizes per image, dimensions reserved in the layout, and lazy loading below the first screen. The main product image is loaded first, never lazily." },
  { area: "Rendering", practice: "Category and product pages generated on the server or ahead of time and refreshed when data changes, so shoppers and crawlers receive complete HTML." },
  { area: "Caching and CDN", practice: "Static files and public pages served from a CDN. Carts, accounts and customer-specific prices are never stored in a shared cache." },
  { area: "JavaScript", practice: "Only the code each page needs, and a regular review of chat, analytics, review and advertising scripts, which often weigh more than the store itself." },
  { area: "Database", practice: "Indexes and query plans checked with a realistic number of products and orders, and slow work such as feeds and emails moved to background jobs." },
  { area: "Search and filters", practice: "A dedicated search index once the catalog outgrows database queries, with typo tolerance and filter counts that stay quick." },
  { area: "Traffic spikes", practice: <>Load tests that follow the real path from browsing to payment before a sale or launch, and a plan for what to switch off first. See our <A href="/resources/checklists/ecommerce-peak-season-readiness/">peak season checklist</A>.</> },
  { area: "Checkout reliability", practice: "Timeouts and fallbacks for shipping, tax and payment calls, with alerts when completed orders drop below the normal level." },
];

const SEO_TOPICS: { topic: string; text: ReactNode }[] = [
  {
    topic: "Category pages and internal links",
    text: "Categories follow the terms customers search for, and every product can be reached through ordinary links. Breadcrumbs show the hierarchy to people and search engines.",
  },
  {
    topic: "Product titles and descriptions",
    text: "Templates produce a sensible title for every product, and editors can override them. Important products get original descriptions, not the manufacturer's text that other stores also use.",
  },
  {
    topic: "Structured data and availability",
    text: "Product markup generated from the same data as the page, so price and stock match what visitors see. Temporarily unavailable products stay live and are marked out of stock; discontinued ones redirect only to a genuine replacement.",
  },
  {
    topic: "Variants",
    text: (
      <>
        Each size or color needs a URL that opens it preselected, with a deliberate choice about which
        one is canonical. Google supports{" "}
        <Ext href="https://developers.google.com/search/docs/appearance/structured-data/product-variants">ProductGroup markup</Ext>{" "}
        for grouping them.
      </>
    ),
  },
  {
    topic: "Filters and faceted navigation",
    text: (
      <>
        Filters can create a near-endless number of URLs. Combinations with no search value should not
        be crawled, and Google notes that canonical tags and nofollow are{" "}
        <Ext href="https://developers.google.com/crawling/docs/faceted-navigation">generally less effective</Ext>{" "}
        for this than blocking them in robots.txt or using URL fragments. Filters people do search for can become real category pages.
      </>
    ),
  },
  {
    topic: "Pagination",
    text: (
      <>
        Each page in a series has its own URL and its own canonical, and{" "}
        <Ext href="https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading">“load more” buttons</Ext>{" "}
        are backed by real links, because Google&apos;s crawler does not click buttons.
      </>
    ),
  },
  {
    topic: "Duplicate product URLs",
    text: "One preferred address per product, even when it sits in several categories or arrives with tracking parameters, used consistently in links, canonicals and the sitemap.",
  },
  {
    topic: "Sitemaps and indexation",
    text: (
      <>
        XML sitemaps list only canonical, live pages. Crawl budget is mainly a concern for{" "}
        <Ext href="https://developers.google.com/crawling/docs/crawl-budget">very large or fast-changing sites</Ext>;
        smaller stores gain more from removing thin and duplicate pages.
      </>
    ),
  },
];

const SECURITY: IconCard[] = [
  { icon: CreditCard, title: "Card data stays with the provider", body: "Customers enter card details on the payment provider's page or in its embedded fields, so full card numbers do not pass through or rest on your servers." },
  { icon: KeyRound, title: "Sign-in and access", body: "Rate-limited sign-in, multi-factor authentication for staff, and roles that limit who can refund, export customers or change prices. Every permission is checked on the server." },
  { icon: Lock, title: "Sessions and customer data", body: "Secure, short-lived session cookies, encryption in transit and at rest, and only the personal data you need, kept for a defined period." },
  { icon: Webhook, title: "Webhooks and APIs", body: "Signatures verified on every webhook, repeated deliveries ignored, keys kept in a secrets store, and one customer never able to load another's order by changing an ID." },
  { icon: ShieldCheck, title: "Input and price checks", body: "All input validated on the server. Prices, discounts and totals are recalculated there and never trusted from the browser." },
  { icon: RefreshCw, title: "Updates and monitoring", body: "Platform, plugin and library updates on a schedule, with logs and alerts for unusual sign-ins, refunds and changes to checkout scripts." },
];

const PROCESS: { title: string; text: ReactNode; output: string }[] = [
  { title: "Business and requirements discovery", text: "We map who buys, what they buy, how orders are fulfilled today and where staff step in by hand. Systems, reports and seasonal peaks are listed too.", output: "Prioritized requirements and a list of systems" },
  { title: "Platform and architecture selection", text: "Your requirements are compared with what each platform does out of the box, what an app covers and what needs code. Risky points, such as an old ERP, are tested early.", output: "Written recommendation with trade-offs" },
  { title: "Storefront planning and design", text: <>Navigation, page templates and the path to checkout are prototyped and reviewed on a phone as well as a desktop, with our <A href="/services/ui-ux-design/">UI/UX design</A> team.</>, output: "Approved prototype and page templates" },
  { title: "Product catalog and data modeling", text: "Products, variants, attributes and categories are structured with your real data. Gaps such as missing weights or images are found now and not in launch week.", output: "Catalog model and a cleaned sample import" },
  { title: "Frontend and backend development", text: "Working features are delivered in milestones and demonstrated on a staging store, starting with the path from product to paid order.", output: "Staging store you can use" },
  { title: "Payment and third-party integrations", text: "Payment, tax, shipping and messaging services are connected in test mode first, including declined cards, refunds and timeouts.", output: "Tested payment and service flows" },
  { title: "Inventory and fulfillment integration", text: "Stock, orders and tracking move between the store and your warehouse, ERP or 3PL. A daily comparison shows any record that does not match.", output: "Working sync and reconciliation report" },
  { title: "Testing and quality assurance", text: <>Automated tests on the order path, plus device, accessibility, security and load checks by our <A href="/services/qa-software-testing/">testing practice</A>. Your team runs its own real-life orders.</>, output: "Test results and an agreed launch list" },
  { title: "SEO and performance checks", text: "Redirects, canonicals, structured data, sitemaps and analytics are checked against the old site, and page speed is measured on the main templates.", output: "Redirect map and measured page speed" },
  { title: "Launch and post-launch monitoring", text: "Cutover happens in a quiet trading period with a way back. Orders, payments, errors and search indexing are then watched closely before routine maintenance begins.", output: "Live store, monitoring and an improvement list" },
];

// Verbatim figures from content/case-studies.ts (ecommerce-ops-platform).
const CASE_FACTS = [
  "One source of inventory data across Shopify, Amazon and warehouses",
  "Integrations with Shopify, Amazon SP-API, Stripe and ShipStation",
  "Oversell rate cut from 15% to 0.2%",
  "Automated order routing to fulfillment centers",
];

const WHY_US: { title: string; text: ReactNode }[] = [
  { title: "Requirements before platform", text: "We build on hosted platforms, open-source platforms and custom stacks, so the recommendation can follow your catalog and workflows. Most stores do not need a custom build, and we will say when yours does not." },
  { title: "Integrations planned from the start", text: "Stock, ERP and fulfillment connections shape the data model and the schedule. They are designed in discovery, not added after the storefront is finished." },
  { title: "Speed and SEO in the build", text: "Rendering, images, URLs, redirects and structured data are part of the work from the first templates, and are checked again before launch." },
  { title: "A free, written quote", text: "What is included, the milestones and the expected timeline, before you commit. We can sign an NDA before you share details." },
  {
    title: "Your code and accounts",
    text: (
      <>
        IP assigned to you on payment, with repositories, store and cloud accounts in your name where
        possible. See <A href="/about/security">how we approach security</A>.
      </>
    ),
  },
  { title: "Support after launch", text: <>The team can stay on for <A href={MAINTENANCE}>updates, monitoring and improvements</A>, or hand over to yours with documentation. Building software since {FOUNDED_YEAR}, with {PROJECTS_LABEL} projects delivered.</> },
];

const COST_DRIVERS: { title: string; text: string }[] = [
  { title: "Platform and approach", text: "Configuring a hosted store is a smaller job than a headless or custom build." },
  { title: "Design", text: "An adapted theme costs less than original templates for every page type." },
  { title: "Catalog", text: "Variants, configurators and messy source data add more work than the raw number of products." },
  { title: "Integrations", text: "Each connected system adds mapping, testing and error handling. Older systems without a usable API add more." },
  { title: "B2B rules", text: "Contract pricing, approvals and quoting each need design, build and testing." },
  { title: "Migration", text: "Order history, customer accounts and a large set of old URLs all have to be moved and checked." },
  { title: "Running costs", text: "Platform and app subscriptions, payment fees, hosting and maintenance continue after launch." },
];

const FAQS = [
  {
    question: "What does e-commerce development include?",
    answer:
      "It includes everything needed to sell online: the storefront, product catalog, search, cart, checkout, payments and customer accounts, plus the admin tools and the connections to stock, shipping, accounting and other systems. Testing, launch and maintenance are part of it too. Some projects need all of this; others only need one part improved.",
  },
  {
    question: "Should I build a custom e-commerce website or use Shopify?",
    answer:
      "Start with Shopify if you sell standard products and its checkout suits you, which is the case for many stores. Consider custom development when your pricing, product configuration, approvals or fulfillment do not fit and staff spend time on workarounds. There is also a middle route: a platform with a private app or a custom storefront. See [Shopify vs Magento vs custom](/compare/shopify-vs-magento-vs-custom/).",
  },
  {
    question: "What is headless commerce, and do we need it?",
    answer:
      "Headless commerce separates the storefront customers see from the system that manages products, carts and orders. The two communicate through APIs. It gives more design freedom and lets several storefronts share one backend, but you then run two systems. If a well-built theme does what you need, you probably do not need it yet.",
  },
  {
    question: "Can you develop a B2B e-commerce portal?",
    answer:
      "Yes. Depending on your needs that can be the B2B features of Shopify, Adobe Commerce or BigCommerce, or a custom portal with customer pricing, bulk ordering, quotes, approvals and purchase orders. We usually begin with your price list and a few real orders, because they show which rules a platform can handle.",
  },
  {
    question: "We sell to consumers and to businesses. Do we need two stores?",
    answer:
      "Often one backend with two experiences works best: shared products and stock, with separate pricing, checkout and account rules for each audience. Two unrelated stores mean maintaining stock and product data twice. Separate stores can still make sense when the brands or catalogs barely overlap.",
  },
  {
    question: "Can an online store connect to our ERP, inventory and accounting software?",
    answer:
      "Usually, yes. Whether you run an ERP such as NetSuite or accounting software such as QuickBooks, it depends on the edition, its API and any customization. We confirm access during discovery, agree which system owns each piece of data, then build the sync with error handling and a reconciliation report. More on [API development and integration](/web-development/api-development).",
  },
  {
    question: "How do you handle payment gateway integration?",
    answer:
      "We use the provider's hosted page or embedded fields so card numbers do not touch your servers, then connect captures, refunds and webhooks to your orders. Declines, bank verification, duplicate clicks and delayed confirmations are tested before launch. The provider choice depends on your platform, countries, payment methods and fees.",
  },
  {
    question: "Can you migrate our existing store without losing SEO?",
    answer:
      "We can migrate the store and take the steps that protect search visibility: an inventory of ranking URLs, one-to-one 301 redirects, matching titles, content and structured data, and monitoring in Search Console. No one can promise unchanged rankings.",
  },
  {
    question: "How can we make our current store faster?",
    answer:
      "Measure first, using real visitor data where there is enough of it. Common causes are oversized images, too many third-party scripts and apps, slow server responses and heavy themes. Many stores improve without a rebuild. We fix the largest cause on the category, product and checkout pages, then measure again.",
  },
  {
    question: "What affects the cost of e-commerce development?",
    answer:
      "Mainly the platform, the amount of original design, catalog complexity, the number of integrations, B2B rules and data migration. Running costs such as platform fees, apps and hosting matter as well. Every project is quoted individually: after a call you receive a free written quote with the scope, milestones and expected timeline.",
  },
  {
    question: "How long does it take to build an online store?",
    answer:
      "It depends on scope. Configuring a hosted store is much quicker than building a custom B2B platform with ERP integration. Product data and third-party access are common causes of delay, so it helps to prepare them early. Your written quote includes an expected timeline, and larger projects can launch in phases.",
  },
  {
    question: "What ongoing maintenance does an online store need?",
    answer:
      "Every store needs integrations checked, scripts and apps reviewed, backups tested and key journeys monitored. Self-hosted stores such as WooCommerce and Magento also need platform, plugin and server updates, while a hosted platform handles its own core. Before busy periods, add load testing and a freeze on risky changes. See [maintenance and support](/software-development/software-maintenance-support).",
  },
  {
    question: "Can you add subscriptions or AI features to our store?",
    answer:
      "Yes, where they fit. Subscriptions need renewals, failed-payment handling, pauses and plan changes, through a platform app or [custom subscription billing](/resources/how-to/how-to-implement-subscription-billing/). AI is most useful for [product search](/resources/how-to/how-to-add-ai-search-to-your-product/), [recommendations](/solutions/recommendation-engines/) and support questions about orders. Good product data comes first in each case.",
  },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Shopify development", href: SHOPIFY },
  { label: "WooCommerce development", href: WOO },
  { label: "Magento development", href: MAGENTO },
  { label: "BigCommerce development", href: BIGCOMMERCE },
  { label: "Marketplace development", href: MARKETPLACE },
  { label: "Inventory management systems", href: "/solutions/inventory-management-system/" },
  { label: "POS systems", href: "/solutions/pos-system/" },
  { label: "Software maintenance and support", href: MAINTENANCE },
];

const RELATED_GUIDES: LinkItem[] = [
  { label: "Shopify vs Magento vs custom", href: "/compare/shopify-vs-magento-vs-custom/" },
  { label: "What drives e-commerce cost", href: "/cost/ecommerce-development-cost/" },
  { label: "Build vs buy framework", href: "/frameworks/build-vs-buy/" },
  { label: "Peak season readiness checklist", href: "/resources/checklists/ecommerce-peak-season-readiness/" },
  { label: "Website launch checklist", href: "/resources/checklists/website-launch-checklist/" },
  { label: "B2B vs B2C user experience", href: "/resources/ui-ux-design/b2b-vs-b2c-ux/" },
  { label: "Data migration planning", href: "/resources/digital-transformation/data-migration-planning/" },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const ecommerceDevelopmentMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: KEYWORDS,
  alternates: { canonical: canonicalUrl(ECOMMERCE_PATH) },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: canonicalUrl(ECOMMERCE_PATH),
    siteName: "ClickMasters",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
};

function JsonLd() {
  const url = canonicalUrl(ECOMMERCE_PATH);
  const offers = SERVICES.map((x) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: x.title },
  }));
  // No Product markup (nothing is sold on this page), no FAQPage (FAQ rich
  // results are limited to government and health sites) and no rating markup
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
        name: "E-commerce Development",
        alternateName: "Ecommerce website development",
        serviceType: "E-commerce development",
        description: DESCRIPTION,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        isRelatedTo: [
          { "@type": "Service", name: "Web Development Services", url: canonicalUrl(PILLAR_PATH) },
          { "@type": "Service", name: "Shopify Development", url: canonicalUrl(SHOPIFY) },
          { "@type": "Service", name: "API Development and Integration", url: canonicalUrl(API_PATH) },
          { "@type": "Service", name: "Marketplace Development", url: canonicalUrl(MARKETPLACE) },
        ],
        hasOfferCatalog: { "@type": "OfferCatalog", name: "E-commerce development services", itemListElement: offers },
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
  const items = PILLARS["web-development"].services.filter((x) => x.href !== ECOMMERCE_PATH);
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
              <span className="mt-2 text-sm leading-relaxed text-white/55">{x.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two-column list of short titled notes, used where cards would be too heavy. */
function NoteGrid({ items }: { items: { title: string; text: ReactNode }[] }) {
  return (
    <ul className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2">
      {items.map((x) => (
        <li key={x.title} className="border-l border-cyan-300/25 pl-5">
          <h3 className="text-base font-medium tracking-tight text-white/90">{x.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/60">{x.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function EcommerceDevelopmentPage() {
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
              <p className={s.eyebrow}>E-commerce development company</p>
              <h1 id="hero-heading" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">
                {H1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:mt-7 md:text-lg">
                ClickMasters builds e-commerce websites, B2B ordering portals and custom commerce
                platforms for US businesses. We start with how you price, stock and ship, then choose
                Shopify, WooCommerce, Magento, headless or custom development to match.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
                <a href="#estimate" className={s.ctaPrimary}>
                  {CTA}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
                <a href="#services" className={s.ctaSecondary}>
                  Explore Our E-commerce Services
                </a>
              </div>
              <dl className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
                <div className="px-5 py-4">
                  <dt className="text-xs text-white/60">Building software since</dt>
                  <dd className="mt-1 text-2xl font-medium">{FOUNDED_YEAR}</dd>
                </div>
                <div className="px-5 py-4">
                  <dt className="text-xs text-white/60">Projects delivered</dt>
                  <dd className="mt-1 text-2xl font-medium">{PROJECTS_LABEL}</dd>
                </div>
                <div className="px-5 py-4">
                  <dt className="text-xs text-white/60">Clients served</dt>
                  <dd className="mt-1 text-2xl font-medium">{CLIENTS_LABEL}</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs text-white/55">
                Last updated <time dateTime={LAST_UPDATED}>December 28, 2026</time>
              </p>
            </div>

            <HeroFormCard
              formId="ecommerce_development_hero"
              title="Tell us about your store"
              messageLabel="What do you want to build or improve?"
              messagePlaceholder="What you sell, your current platform, and what needs to change..."
            />
          </div>

          <aside aria-labelledby="hero-fit-heading" className={`${s.cardBase} mt-12 p-7 md:p-8`}>
            <p id="hero-fit-heading" className="text-lg font-medium tracking-tight">
              Where are you starting from?
            </p>
            <ul className="mt-5 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Launching a first online store", "Compare the platforms", "#platforms"],
                ["Selling to trade or wholesale customers", "See B2B e-commerce", "#b2b"],
                ["Outgrowing the current platform", "Platform or custom?", "#choosing"],
                ["Stock and orders that never match", "See integrations", "#integrations"],
                ["Moving a store that already ranks in search", "Read the SEO approach", "#seo"],
              ].map(([situation, label, href]) => (
                <li key={href}>
                  <a href={href} className="group flex items-center justify-between gap-4 rounded-lg py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
                    <span>
                      <span className="block text-sm font-medium text-white/90">{situation}</span>
                      <span className="mt-0.5 block text-sm text-cyan-200 group-hover:text-white">{label}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-300 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-white/10 pt-5 text-sm leading-relaxed text-white/60">
              Send us a short brief and we aim to reply within {REPLY_TIME_HOURS} hours with questions and a first view.
            </p>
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

          {/* What it is */}
          <Section id="what-is">
            <Header
              id="what-is-heading"
              copy={{
                kicker: "Definition",
                title: "What is e-commerce development?",
                lead: (
                  <>
                    E-commerce development is the design, building and integration of software that sells
                    products or services online. The storefront is the visible part. Behind it, a catalog,
                    cart, checkout, payment, inventory and fulfillment have to agree on every order. It is
                    one of our <A href={PILLAR_PATH}>web development services</A>.
                  </>
                ),
              }}
            />
            <h3 className={h3Class}>How one order moves through an online store</h3>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ORDER_FLOW.map((p, i) => {
                const Icon = p.icon;
                return (
                  <li key={p.part} className={`${s.cardBase} p-5`}>
                    <span className="flex items-center gap-3">
                      <Icon aria-hidden="true" className="h-5 w-5 text-cyan-300" />
                      <span className="font-medium">{p.part}</span>
                      <span aria-hidden="true" className="ml-auto font-mono text-xs text-white/50">
                        {i + 1}
                      </span>
                    </span>
                    <span className="mt-3 block text-sm leading-relaxed text-white/60">{p.does}</span>
                    <span className="mt-3 block text-sm leading-relaxed text-cyan-100/80">{p.question}</span>
                  </li>
                );
              })}
            </ol>
            <h3 className={h3Class}>A simple store or a commerce platform?</h3>
            <p className={prose}>
              A simple store has one price list, one stock location and a standard checkout. Most of that
              can be configured on a hosted platform. A more complex commerce platform adds customer-specific
              prices, several warehouses or brands, approvals, or systems that must stay in step.
            </p>
            <p className={prose}>
              The difference is in the rules, not the number of visitors or the look of the site. That is why
              the questions in the cards above come before any choice of architecture or platform: the same
              answers that make Shopify ideal for one business make it frustrating for another.
            </p>
            <h3 className={h3Class}>Is this the right page?</h3>
            <Table caption="Which ClickMasters page fits your commerce project" minWidth="min-w-0" head={["If you need", "Go to"]}>
              {POSITIONING.map((r) => (
                <tr key={r.need}>
                  <th scope="row" className={rowHead}>{r.need}</th>
                  <td className={td}>
                    {r.service.href === ECOMMERCE_PATH ? (
                      <span className="font-medium text-white/85">{r.service.label}</span>
                    ) : r.service.href === SHOPIFY ? (
                      <>
                        <A href={SHOPIFY}>Shopify</A>, <A href={WOO}>WooCommerce</A>, <A href={MAGENTO}>Magento</A> or{" "}
                        <A href={BIGCOMMERCE}>BigCommerce</A>
                      </>
                    ) : (
                      <A href={r.service.href}>{r.service.label}</A>
                    )}
                  </td>
                </tr>
              ))}
            </Table>
          </Section>

          {/* Services */}
          <Section id="services">
            <Header
              id="services-heading"
              copy={{
                kicker: "What we deliver",
                title: "Our e-commerce development services",
                lead: "From a first online store to a B2B platform connected to your ERP. Take the whole project or the one part that is holding you back.",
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
                    <p className="mt-3 text-sm leading-relaxed text-white/60">{item.body}</p>
                    <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">What you receive</p>
                    <Bullets items={item.deliverables} label={`${item.title} deliverables`} className="mt-3 text-sm text-white/60" />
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
                title: "E-commerce platform development: five routes compared",
                lead: "No platform is best for everyone. Each one trades control against the work of running it, and the limits matter as much as the features.",
              }}
            />
            <Table caption="Shopify, WooCommerce, Magento, headless and custom e-commerce compared" minWidth="min-w-[900px]" head={["Route", "What it is", "Fits", "Limits to plan for"]}>
              {PLATFORMS.map((p) => (
                <tr key={p.name}>
                  <th scope="row" className={rowHead}>{p.link ? <A href={p.link.href}>{p.name}</A> : p.name}</th>
                  <td className={td}>
                    {p.what}
                    <span className="mt-3 block text-white/75">
                      <span className="font-medium text-white/85">Our work: </span>
                      {p.work}
                    </span>
                  </td>
                  <td className={td}>{p.fits}</td>
                  <td className={td}>{p.limits}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/60">
              Platform details checked in December 2026. Vendors change plans and features, so we confirm
              the current position during platform selection.
            </p>
          </Section>

          {/* Choosing */}
          <Section id="choosing">
            <Header
              id="choosing-heading"
              copy={{
                kicker: "Decision guide",
                title: "When to use an existing platform and when to go custom",
                lead: "Most stores do not need custom software. These are the signs that point each way.",
              }}
            />
            <Table caption="When each e-commerce approach makes sense" minWidth="min-w-[760px]" head={["Option", "Good signs", "Warning signs"]}>
              {CHOOSING.map((c) => (
                <tr key={c.choice}>
                  <th scope="row" className={rowHead}>{c.choice}</th>
                  <td className={td}>{c.when}</td>
                  <td className={td}>{c.notWhen}</td>
                </tr>
              ))}
            </Table>
            <div className={`${s.cardBase} mt-8 p-7`}>
              <h3 className="text-lg font-medium tracking-tight">Seven things to weigh up</h3>
              <Bullets items={DECISION_FACTORS} className="mt-4 text-sm text-white/60 md:columns-2 md:gap-10 [&>li]:break-inside-avoid" />
              <p className="mt-5 text-sm leading-relaxed text-white/60">
                For a longer comparison, read <A href="/compare/shopify-vs-magento-vs-custom/">Shopify vs Magento vs custom</A>{" "}
                or work through the <A href="/frameworks/build-vs-buy/">build vs buy framework</A>.
              </p>
            </div>
            <InlineCta
              label={CTA}
              text="Not sure which row describes you? Tell us what you sell and what your current setup cannot do. We will tell you if a simpler option is enough."
            />
          </Section>

          {/* Custom */}
          <Section id="custom">
            <Header
              id="custom-heading"
              copy={{
                kicker: "Custom development",
                title: "Custom e-commerce website development",
                lead: "When a custom build is the right answer, these are the parts we design. When you keep a platform, the same list shows what to customize and what to leave alone.",
              }}
            />
            <NoteGrid items={CUSTOM_PARTS.map((x) => ({ title: x.part, text: x.text }))} />
            <p className={`${prose} mt-10`}>
              Custom does not mean writing everything again. Payment, tax, email and search are usually better
              bought than built, and custom code is kept for the rules that make your business different. If the
              whole product is unusual, our{" "}
              <A href="/web-development/full-stack-development">full-stack development</A> team can own it from
              storefront to database.
            </p>
          </Section>

          {/* B2B */}
          <Section id="b2b">
            <Header
              id="b2b-heading"
              copy={{
                kicker: "B2B and wholesale",
                title: "B2B e-commerce development",
                lead: "A trade buyer is doing a job, not shopping. They reorder known items at agreed prices, often for a colleague, within a budget someone else controls. A consumer checkout makes each of those steps harder.",
              }}
            />
            <Table caption="How B2B ordering differs from B2C shopping" minWidth="min-w-[640px]" head={["Topic", "Consumer (B2C)", "Business (B2B)"]}>
              {B2B_COMPARISON.map((r) => (
                <tr key={r.topic}>
                  <th scope="row" className={rowHead}>{r.topic}</th>
                  <td className={td}>{r.b2c}</td>
                  <td className={td}>{r.b2b}</td>
                </tr>
              ))}
            </Table>
            <h3 className={h3Class}>What a B2B portal needs to handle</h3>
            <div className="-mt-6">
              <IconCardGrid items={B2B_CAPABILITIES} />
            </div>
            <div className={`${s.cardBase} mt-10 p-7 md:p-9`}>
              <h3 className="text-xl font-medium tracking-tight">Example: a restaurant group orders packaging</h3>
              <p className="mt-2 text-sm text-white/60">An illustration of the workflow, not a client project.</p>
              <ol className="mt-6 space-y-4">
                {B2B_EXAMPLE.map((step, i) => (
                  <li key={step} className="flex gap-4 text-sm leading-relaxed text-white/70">
                    <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 font-mono text-xs text-cyan-200">
                      {i + 1}
                    </span>
                    <span className="pt-1">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm leading-relaxed text-white/60">
                On a consumer store, the same order often ends up as a phone call, a spreadsheet and somebody retyping it.
              </p>
            </div>
            <h3 className={h3Class}>Platform B2B features or a custom portal?</h3>
            <p className={prose}>
              Check the platforms first. Shopify includes company accounts, quantity rules, purchase order
              numbers and net terms on its{" "}
              <Ext href="https://help.shopify.com/en/manual/b2b/getting-started/plan-features">Basic, Grow, Advanced and Plus plans</Ext>,
              with up to three active catalog assignments below Plus. Assigning a catalog
              directly to one company, which contract pricing often needs, requires Plus. Adobe Commerce adds shared catalogs, negotiable
              quotes, requisition lists and purchase order approval rules.
            </p>
            <p className={prose}>
              A custom portal makes sense when prices are calculated and not listed, when approvals follow your
              customers&apos; own structure, or when the ERP must decide price and credit on every order. In that
              case <A href="/solutions/erp-development/">ERP integration</A> is the largest part of the project,
              so it should be tested first.
            </p>
            <InlineCta
              label="Discuss Your B2B Portal"
              text="Bring a price list and two or three real orders, including an awkward one. They tell us more than a feature list."
            />
          </Section>

          {/* Integrations */}
          <Section id="integrations">
            <Header
              id="integrations-heading"
              copy={{
                kicker: "Connected systems",
                title: "E-commerce integrations: keeping orders and stock consistent",
                lead: "The storefront takes the order. The business runs on what happens next, and the hard part is what to do when one system is slow, offline or out of date.",
              }}
            />
            <Table caption="Systems an online store connects to" minWidth="min-w-[720px]" head={["System", "What is exchanged", "What to plan for"]}>
              {INTEGRATIONS.map((r) => (
                <tr key={r.system}>
                  <th scope="row" className={rowHead}>{r.system}</th>
                  <td className={td}>{r.exchanged}</td>
                  <td className={td}>{r.watch}</td>
                </tr>
              ))}
            </Table>
            <NoteGrid
              items={[
                { title: "Decide who owns each field", text: "Stock might belong to the warehouse system, prices to the ERP and descriptions to the store. Without a named owner, two systems overwrite each other." },
                { title: "Match the sync to the data", text: "Orders and stock usually travel as events within seconds. Product descriptions can wait for a scheduled job. A small stock buffer protects fast-selling items." },
                { title: "Expect failures", text: <>Failed messages are retried, then held in a queue where staff can see and fix them. Operations are <A href="/resources/software-engineering/idempotency-in-apis/">idempotent</A>, so a retry never creates a second order.</> },
                { title: "Reconcile every day", text: "A report compares orders, payments and stock across systems and lists the differences. Small mismatches are found before the month-end close, not during it." },
              ]}
            />
            <p className={`${prose} mt-10 text-sm`}>
              Our published e-commerce project connected Shopify, Amazon, Stripe and ShipStation. For any other
              product, we check its API, edition and access limits before we quote. See{" "}
              <A href={API_PATH}>API development and integration</A>, <A href="/platforms/stripe/">Stripe integration</A>,{" "}
              <A href="/solutions/inventory-management-system/">inventory management systems</A> and{" "}
              <A href="/solutions/warehouse-management-system/">warehouse management systems</A>.
            </p>
          </Section>

          {/* Checkout */}
          <Section id="checkout">
            <Header
              id="checkout-heading"
              copy={{
                kicker: "Customer experience",
                title: "Checkout, payments and customer experience",
                lead: "People who reach checkout have already decided to buy. The aim is to remove reasons to stop: surprise costs, unnecessary fields and errors with no explanation.",
              }}
            />
            <IconCardGrid items={CHECKOUT} />
            <p className={`${prose} mt-10`}>
              We do not promise a conversion increase, because results depend on your products, prices and
              traffic. What we can do is measure where people leave, change one thing at a time and compare.
              On hosted platforms, part of the checkout is fixed, so we tell you early what can be changed.
            </p>
            <p className={prose}>
              For the technical side, our guide to{" "}
              <A href="/blogs/ecommerce-checkout-architecture">ecommerce checkout architecture</A>{" "}
              explains how payments, stock and orders stay in agreement, and what should happen when one of them fails.
            </p>
          </Section>

          {/* Performance */}
          <Section id="performance">
            <Header
              id="performance-heading"
              copy={{
                kicker: "Performance",
                title: "E-commerce performance and scalability",
                lead: (
                  <>
                    Slow pages lose shoppers&apos; patience, and Google uses page experience signals in ranking,
                    although relevance matters more. The{" "}
                    <Ext href="https://web.dev/articles/vitals">Core Web Vitals</Ext> targets are a largest
                    contentful paint within 2.5 seconds, an interaction to next paint of 200 milliseconds or less
                    and a layout shift of 0.1 or less, for at least 75% of visits.
                  </>
                ),
              }}
            />
            <Table caption="Performance practices for online stores" minWidth="min-w-0" head={["Area", "What we do"]}>
              {PERFORMANCE.map((r) => (
                <tr key={r.area}>
                  <th scope="row" className={rowHead}>{r.area}</th>
                  <td className={td}>{r.practice}</td>
                </tr>
              ))}
            </Table>
            <p className={`${prose} mt-8 text-sm`}>
              A growing catalog slows a store as surely as traffic does, so we test with the number of products
              you expect to have and not only the number you have now. Our guide to{" "}
              <A href="/resources/best-practices/web-performance-core-web-vitals/">web performance</A> goes further,
              and <A href="/web-development/frontend-development">frontend development</A> covers interface speed.
            </p>
          </Section>

          {/* SEO */}
          <Section id="seo">
            <Header
              id="seo-heading"
              copy={{
                kicker: "Search visibility",
                title: "E-commerce SEO built into the store",
                lead: "Stores create thousands of URLs without anyone planning to. These are the structural decisions developers make, whether or not anyone discusses them.",
              }}
            />
            <NoteGrid items={SEO_TOPICS.map((x) => ({ title: x.topic, text: x.text }))} />
            <div className={`${s.cardBase} mt-10 p-7`}>
              <h3 className="text-lg font-medium tracking-tight">Platform choice and migration</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                Platforms differ in how much of this you control: URL patterns, robots.txt rules, structured data
                and how pages are rendered. In a migration we list every URL that has traffic or links, map each to its
                closest new page with a single 301 redirect, and carry over titles, content and markup. Google advises
                keeping redirects{" "}
                <Ext href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes">for at least a year</Ext>{" "}
                and treats some fluctuation as normal, so plan the move away from your peak season. The{" "}
                <A href="/resources/checklists/website-launch-checklist/">website launch checklist</A> covers the final checks.
              </p>
            </div>
          </Section>

          {/* Security */}
          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Protection",
                title: "E-commerce security and PCI DSS",
                lead: "An online store holds names, addresses, order history and access to refunds, all worth stealing. These controls are designed in, not added before launch.",
              }}
            />
            <IconCardGrid items={SECURITY} />
            <div className={`${s.cardBase} mt-8 p-7`}>
              <h3 className="text-lg font-medium tracking-tight">Who is responsible for PCI DSS?</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                If you accept cards, PCI DSS applies to your business, even when a provider processes the payment.
                Using a hosted payment page or embedded fields reduces how much of your system is in scope; it does not
                remove the obligation. Merchants who fully outsource card handling may qualify for the shorter
                self-assessment, SAQ A. Since 2025, if the provider&apos;s payment form is embedded in your page, SAQ A also
                requires you to confirm that the site is not susceptible to script attacks. That criterion{" "}
                <Ext href="https://blog.pcisecuritystandards.org/faq-clarifies-new-saq-a-eligibility-criteria-for-e-commerce-merchants">does not apply</Ext>{" "}
                when customers are redirected to the provider to pay.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                Your acquiring bank or payment provider tells you what you must complete. We can design the store to
                keep scope small and document how card data flows, but we do not certify compliance and we are not a
                PCI assessor. Read our <A href="/resources/security-compliance/pci-dss-applications-payments/">guide to PCI DSS for applications</A>.
              </p>
            </div>
          </Section>

          {/* Process */}
          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "How we deliver",
                title: "Our e-commerce development process",
                lead: (
                  <>
                    Our <A href="/process">six project phases</A>, broken down into the ten pieces of work a store
                    needs. Several overlap in practice. You approve milestones and see working software along the way.
                  </>
                ),
              }}
            />
            <ol className="mt-14 grid gap-5 md:grid-cols-2">
              {PROCESS.map((p, i) => (
                <li key={p.title} className={`${s.cardBase} flex flex-col p-6 md:p-7`}>
                  <span aria-hidden="true" className="font-mono text-sm text-cyan-200">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-lg font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{p.text}</p>
                  <p className="mt-auto flex gap-2.5 pt-5 text-sm text-white/75">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300/80" />
                    {p.output}
                  </p>
                </li>
              ))}
            </ol>
          </Section>

          {/* Evidence */}
          <Section id="work">
            <Header
              id="work-heading"
              copy={{
                kicker: "Project evidence",
                title: "Work behind a multi-channel store",
                lead: "A direct-to-consumer brand sold through Shopify, Amazon and retail partners using 14 apps that did not share data. We built the operations platform behind those channels, not the storefront.",
              }}
            />
            <article className={`${s.cardBase} group relative mt-12 p-7 md:p-9`}>
              <h3 className="text-xl font-medium tracking-tight">
                <Link href="/case-studies/ecommerce-ops-platform/" className="after:absolute after:inset-0 after:content-[''] hover:text-cyan-100">
                  E-commerce operations platform case study
                </Link>
              </h3>
              <ul className="mt-5 grid gap-3 text-sm text-white/75 md:grid-cols-2">
                {CASE_FACTS.map((r) => (
                  <li key={r} className="flex gap-2.5">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300/80" />
                    {r}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-white/60">
                Figures are as reported in the case study. They show what integration achieved for one business and
                are not a forecast for yours.
              </p>
            </article>
          </Section>

          {/* Why us */}
          <Section id="why-us">
            <Header
              id="why-us-heading"
              copy={{
                kicker: "Why ClickMasters",
                title: "Why choose ClickMasters as your e-commerce development company",
                lead: "How we work on stores, and what you can expect from us.",
              }}
            />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_US.map((w) => (
                <li key={w.title} className={`${s.cardBase} p-6`}>
                  <h3 className="text-lg font-medium tracking-tight">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{w.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          {/* Cost */}
          <Section id="cost">
            <Header
              id="cost-heading"
              copy={{
                kicker: "Budgeting",
                title: "What drives e-commerce development cost",
                lead: "Two stores that look alike can differ greatly in cost, because most of the work is in rules, data and integrations. We quote after a call, in writing and free of charge.",
              }}
            />
            <NoteGrid items={COST_DRIVERS} />
            <p className={`${prose} mt-10`}>
              To control the budget, launch with the products and rules that bring in most of your orders, and
              schedule the rest as later milestones.{" "}
              <a href="#estimate" className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 transition-colors hover:text-white">
                Ask for a written quote
              </a>
              .
            </p>
          </Section>

          {/* Form */}
          <Section id="estimate">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300/80">
                  <span className="font-mono tracking-normal text-white/60">{String(TOC.findIndex((t) => t.id === "estimate") + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-cyan-300/40" />
                  Start a project
                </p>
                <h2 id="estimate-heading" className={h2Class}>
                  Discuss your e-commerce project
                </h2>
                <p className={s.lead}>
                  Tell us what you sell and what you want to change. We aim to reply within {REPLY_TIME_HOURS} hours
                  with questions and the next step towards a written quote.
                </p>
                <h3 className="mt-8 text-base font-medium text-white/85">Helpful to include</h3>
                <Bullets
                  items={["Your current store or platform, if you have one", "Who you sell to, and roughly how many products", "Systems the store must connect to", "Your target launch date and any busy season to avoid"]}
                  className="mt-3 text-sm text-white/60"
                />
                <p className="mt-6 text-sm text-white/60">
                  Prefer to talk first? <A href="/contact">Contact us</A>.
                </p>
              </div>
              <div className={`${s.cardBase} p-6 md:p-8`}>
                <ContactForm
                  compact
                  formId="ecommerce_development_enquiry"
                  messageLabel="What do you want to build or improve?"
                  messagePlaceholder="What you sell, your current platform, and what needs to change..."
                />
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  We use these details to respond to your inquiry and discuss your project. See our <A href="/privacy">privacy policy</A>.
                </p>
              </div>
            </div>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "E-commerce development FAQs" }} />
            <div className="mt-12">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          {/* Related */}
          <Section id="related">
            <Header id="related-heading" copy={{ kicker: "Keep exploring", title: "Related services and guides" }} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <LinkList title="Platforms and solutions" items={RELATED_SERVICES} />
              <LinkList title="Guides and comparisons" items={RELATED_GUIDES} />
            </div>
            <WebDevelopmentSiblings />
            <Link href={PILLAR_PATH} className={`${s.cardBase} group mt-6 flex items-center justify-between gap-4 p-6`}>
              <span>
                <span className="block text-xs uppercase tracking-[0.3em] text-white/60">Part of our practice</span>
                <span className="mt-2 block text-xl font-medium tracking-tight group-hover:text-cyan-100">
                  Web development services overview
                </span>
                <span className="mt-1 block text-sm text-white/55">
                  Web applications, frontend, backend, full-stack, e-commerce, websites and API integration.
                </span>
              </span>
              <ArrowRight aria-hidden="true" className="h-6 w-6 shrink-0 text-cyan-300" />
            </Link>
          </Section>
        </div>
      </div>

      {/* Final CTA */}
      <section aria-labelledby="final-cta-heading" className={`${wrap} pb-28 pt-8`}>
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-[#08090b] px-8 py-16 text-center md:px-16 md:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(14,165,233,0.22),transparent_70%)]" />
          <div className="relative">
            <ShoppingCart aria-hidden="true" className="mx-auto h-7 w-7 text-cyan-300" />
            <h2 id="final-cta-heading" className="mx-auto mt-5 max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              Build a store that fits how you sell
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">
              A first store, a B2B portal or a platform you have outgrown: tell us where you are and we will
              recommend the smallest project that solves it.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#estimate" className={s.ctaPrimary}>
                {CTA}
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

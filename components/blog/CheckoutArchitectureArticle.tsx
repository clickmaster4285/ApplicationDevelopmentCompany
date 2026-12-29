// Blog article: ecommerce checkout architecture
// (/blogs/ecommerce-checkout-architecture).
//
// A dedicated component rather than the generic markdown blog template, for
// the same reasons as CustomVsOffTheShelfArticle. The post is still registered
// in content/blogs.ts for the blog index, sitemap and "More articles" lists.
//
// Keyword ownership: this post targets "ecommerce checkout architecture"
// (informational). These stay with other pages:
//   "e-commerce development services"  /web-development/ecommerce-development
//   "idempotency in APIs"              /resources/software-engineering/idempotency-in-apis
//   "webhooks" (building them)         /resources/software-engineering/webhooks-done-right
//   "PCI DSS for applications"         /resources/security-compliance/pci-dss-applications-payments
// Research and audit: docs/SEO-BLOG-ECOMMERCE-CHECKOUT-ARCHITECTURE-2026-12.md
//
// Claims policy: no client names, results, prices or timelines. The camping
// store, its customers and its last tent are invented and labelled so. Provider
// facts (PROVIDERS, webhook retries, PCI) were read in the linked documentation
// in December 2026; recheck them when updating.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { canonicalUrl, SITE_URL } from "@/lib/site";
import { REPLY_TIME_HOURS } from "@/lib/company";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { OnThisPage, type TocItem } from "@/components/services/OnThisPage";
import { Header as SectionHeader, Section, th, wrap } from "@/components/services/ServicePageParts";
import { A, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export const ARTICLE_PATH = "/blogs/ecommerce-checkout-architecture";
const ECOMMERCE_PATH = "/web-development/ecommerce-development";
const BACKEND_PATH = "/web-development/backend-development";
const FRONTEND_PATH = "/web-development/frontend-development";
const API_PATH = "/web-development/api-development";

const TITLE = "Ecommerce Checkout Architecture: Payments, Stock and Orders";
const DESCRIPTION =
  "How ecommerce checkout architecture works, from cart to fulfillment: prevent double charges and overselling, handle failed payments and keep checkout secure.";
const H1 = "Ecommerce Checkout Architecture: How to Build a Reliable, Secure, and High-Converting Checkout Experience";
export const PUBLISHED = "2026-12-29";
const MODIFIED = "2026-12-29";
const READ_TIME = "17 min read";

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blogs" },
  { name: "Ecommerce Checkout Architecture", path: ARTICLE_PATH },
];

const TOC: TocItem[] = [
  { id: "what", label: "What it is" },
  { id: "process", label: "How checkout works" },
  { id: "components", label: "Core components" },
  { id: "cart", label: "Cart and validation" },
  { id: "payments", label: "Payment integration" },
  { id: "duplicates", label: "Duplicate payments" },
  { id: "inventory", label: "Preventing overselling" },
  { id: "states", label: "Order and payment states" },
  { id: "failures", label: "When checkout fails" },
  { id: "security", label: "Security and PCI DSS" },
  { id: "guest", label: "Guest or registered" },
  { id: "testing", label: "Testing and monitoring" },
  { id: "custom", label: "When to build custom" },
  { id: "faq", label: "FAQs" },
  { id: "next", label: "Final thoughts" },
];

function X({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 hover:text-white" target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const STEPS: { step: string; browser: string; server: string }[] = [
  { step: "Add to cart and review", browser: "Shows items and lets the shopper change quantities", server: "Stores the cart and reads current prices" },
  { step: "Start checkout", browser: "Sends the cart ID, not a total", server: "Checks availability and recalculates prices and discounts" },
  { step: "Contact and delivery", browser: "Collects the address and catches typing errors", server: "Validates the address and requests delivery rates and tax" },
  { step: "Confirm the total", browser: "Shows the full amount and anything that changed", server: "Saves the agreed total against this checkout" },
  { step: "Hold the stock", browser: "Shows that the order is being placed", server: "Reserves the items for this checkout, for a limited time, or stops here" },
  { step: "Pay", browser: "Shows the provider’s payment form and any bank approval step", server: "Creates one payment for the saved total" },
  { step: "Verify the payment", browser: "Waits, and asks the server for the status", server: "Confirms the result with the provider directly" },
  { step: "Confirm the order", browser: "Shows the order number", server: "Marks the order confirmed, once" },
  { step: "Fulfill and notify", browser: "Nothing. The shopper may have left", server: "Queues the email, warehouse and accounting updates" },
];

const SURFACES: string[][] = [
  ["Provider-hosted page", "On the provider’s own page", "Least work and least exposure", "Less control over layout. The shopper leaves your page and may not come back to it"],
  ["Embedded form or fields", "In a form the provider serves inside your page", "The shopper stays with you, and you control the page around it", "Your page can be attacked through its scripts, so it needs protecting"],
  ["Your own card form", "On your servers", "Full control", "Far more PCI DSS work. Rarely worth it for a store"],
];

const PROVIDERS: ReactNode[][] = [
  ["Separate capture", <>Optional. Online card holds <X href="https://docs.stripe.com/payments/place-a-hold-on-a-payment-method">typically last 7 days</X></>, <>Optional for some methods. By default, capture <X href="https://docs.adyen.com/online-payments/capture">follows authorization immediately</X></>, <>Optional. <X href="https://developer.paypal.com/v5/checkout/auth-capture">Valid for 29 days</X>, but capture within 3 or request approval again</>],
  ["Header for safe retries", "Idempotency-Key", "idempotency-key", "PayPal-Request-Id"],
  ["How long the key is remembered", <><X href="https://docs.stripe.com/error-low-level">At least 24 hours</X>{" "}on its main API</>, <><X href="https://docs.adyen.com/development-resources/api-idempotency/">7 to 14 days</X></>, <><X href="https://developer.paypal.com/api/rest/reference/idempotency/">Depends on the API</X>, and not every API accepts it</>],
];

const DUPLICATES: string[][] = [
  ["Repeated clicks on Pay", "The server allows one open payment attempt per checkout. Disabling the button helps, but it is only a courtesy"],
  ["Refreshing the confirmation page", "The page reads an existing order. Loading it never creates one"],
  ["A retry after a timeout", "The same idempotency key and the same details as the first request"],
  ["Two servers handling the same checkout", "A uniqueness rule in the database, so the second record is refused"],
  ["The same webhook delivered twice", "Finished events are recorded by ID and skipped, and the order moves only from the state you expect"],
  ["A retry after the provider has forgotten the key", "Stop retrying. Look the payment up by your own reference, and settle the result before charging again"],
];

const RECORDS: string[][] = [
  ["Checkout opened", "None", "1 on hand, 0 reserved", "Pending"],
  ["Maya presses Pay", "Attempt started", "1 on hand, 1 reserved", "Awaiting payment"],
  ["Her bank approves, but the store has not heard", "Provider: authorized. Store: unknown", "1 on hand, 1 reserved", "Awaiting payment"],
  ["The store verifies the payment", "Authorized in both", "1 on hand, 1 reserved (committed)", "Confirmed"],
  ["The tent is packed and the money collected", "Captured", "1 on hand, 1 reserved (committed)", "Processing"],
  ["The carrier takes the tent", "Captured", "0 on hand, 0 reserved", "Fulfilled"],
];

const STATES: string[][] = [
  ["Pending", "The shopper is still checking out", "Not started"],
  ["Awaiting payment", "Submitted, but the result is not known", "Started, processing or unknown"],
  ["Confirmed", "The store has accepted the order", "Authorized or captured"],
  ["Processing", "Being picked, packed or made", "Authorized or captured"],
  ["Fulfilled", "Handed to the carrier or the customer", "Captured, perhaps partly refunded later"],
  ["Cancelled", "Stopped before fulfillment", "None, authorization cancelled, or refunded"],
];

const FAILURES: { t: string; what: string; danger: string; recover: string; see: string }[] = [
  {
    t: "The payment is declined",
    what: "The bank or the provider refused it. This is a clear answer.",
    danger: "The shopper loses the cart, or an old payment page stays open and is paid later as well.",
    recover: "Keep the cart and the hold. Continue the same payment if your provider allows that. Otherwise cancel it first, then start a new one with a new key. Limit the attempts.",
    see: "The payment did not go through. Your cart is saved. Try again or choose another method.",
  },
  {
    t: "The payment provider times out",
    what: "The request was sent and no answer came back. The charge may or may not exist.",
    danger: "Treating silence as failure invites a second charge.",
    recover: "Mark the payment as unknown and keep the stock held. Repeat the same request with the same key, or look the payment up. One empty search is not proof that no charge exists.",
    see: "We are confirming your payment. Please do not pay again. We will email you the result.",
  },
  {
    t: "The customer closes the browser after paying",
    what: "The money moved, and nobody returned to the confirmation page.",
    danger: "If that page creates the order, there is no order.",
    recover: "The provider’s webhook completes the order. A scheduled check finds any the webhook missed.",
    see: "A confirmation email, and the correct status if they come back.",
  },
  {
    t: "The payment succeeds but confirmation is late",
    what: "The webhook is delayed, or the method takes days, as bank debits can.",
    danger: "The stock hold ends and the item is sold to someone else.",
    recover: "Give slow methods a longer hold. If the payment still lands too late, reserve again. If nothing is left, cancel the authorization, or refund if the money was captured.",
    see: "We have your order and are waiting for confirmation of your payment.",
  },
  {
    t: "Stock runs out during checkout",
    what: "Another order or a stock count took the last unit.",
    danger: "You take money for something you cannot send.",
    recover: "Reserve before paying, so checkout stops here, before any charge.",
    see: "Which item sold out, what is still in the cart, and that no payment was taken.",
  },
  {
    t: "The shipping calculation fails",
    what: "The carrier’s service is slow or down.",
    danger: "A guess of zero costs you money. A blank screen costs you the order.",
    recover: "Use a short timeout, then a fallback rate the business has agreed in advance. Never take payment without a delivery cost.",
    see: "The delivery options that are available, with the address still filled in.",
  },
  {
    t: "The same webhook arrives twice",
    what: "The provider was not sure the first delivery worked.",
    danger: "Two parcels, two emails, or stock deducted twice.",
    recover: "If the first copy was fully processed, change nothing and reply with success. If it was only saved, finish the work once.",
    see: "Nothing at all.",
  },
  {
    t: "The order cannot be saved after authorization",
    what: "The bank has set the money aside and your database write failed.",
    danger: "The customer has a pending charge, and your order is missing or still says “awaiting payment”.",
    recover: "The checkout saved before payment gives you a record to finish from. Retry the save. If it cannot succeed, cancel the authorization, or refund if the money was captured, and alert someone.",
    see: "We are finalizing your order, with a reference number. Then a confirmation, or a clear notice that it was cancelled.",
  },
];

const GUEST: string[][] = [
  ["Effort before paying", "Lowest. Only what the order needs", "A sign-in or a new password, then faster on later visits"],
  ["Saved addresses and cards", "None, unless a wallet supplies them", "Yes, with cards stored as provider tokens"],
  ["Order history", "Through a private, expiring link sent by email", "In the account"],
  ["Cart on another device", "Usually lost", "Kept"],
  ["Suits", "First purchases, gifts, occasional buyers", "Repeat buyers, subscriptions, trade customers with agreed prices"],
];

const TESTS: string[][] = [
  ["Unit", "Discounts, rounding, tax rules and allowed status changes", "Every total matches a worked example"],
  ["Integration", "Real calls to the provider’s test environment, including declines, bank approval steps and refunds", "Each result leaves the right payment and order status"],
  ["End to end", "Guest and signed-in purchases in a browser, on a phone-sized screen", "The order, the email and the stock all agree"],
  ["Duplicate requests", "Send the same Pay request twice at the same moment", "One payment, one order"],
  ["Concurrency", "Many shoppers trying to buy the last unit together", "Exactly one succeeds"],
  ["Webhooks", "Deliver them twice, late, out of order and with a bad signature", "No repeated effects, none lost after a crash, and the bad one rejected"],
  ["Broken connection", "Drop the provider’s reply after it has taken the payment", "The order is confirmed later, with no second charge"],
];

const CHOICES: string[][] = [
  ["You control", "Branding, and the settings and extensions the platform allows", "Every step, rule and screen, except the card fields"],
  ["You maintain", "Settings and apps", "Totals, stock holds, retries, webhooks, tests and monitoring"],
  ["PCI DSS", "Smaller scope, but still your duty to confirm", "Depends on how card fields are embedded, and includes your page’s scripts"],
  ["Main risk", "Workarounds pile up around a fixed flow", "Underestimating the failure cases in this guide"],
];

const FAQS = [
  {
    question: "Should an order be created before or after payment?",
    answer:
      "Both work. Creating it first gives the payment something to attach to, but you must close unpaid orders. Creating it after payment keeps the order list clean, but you need another saved record in the meantime, such as the checkout itself. Either way, save something in your own database before you ask the provider for money.",
  },
  {
    question: "How long should checkout hold stock?",
    answer:
      "Long enough for a normal shopper to pay, including a bank approval step, and no longer. Shopify describes its own holds as lasting several minutes. Scarce items justify shorter holds. Payment methods that take days to confirm need their own rule, because a short hold will always end first.",
  },
  {
    question: "What should checkout do when the payment provider is down?",
    answer:
      "Stop sending new payments after repeated failures, keep the cart, and tell shoppers when to try again. A second provider can keep sales going, but it doubles the integration work, and saved cards usually do not transfer. Never send a payment to the second provider while its result at the first is unknown.",
  },
];

const RELATED_READING: LinkItem[] = [
  { label: "Idempotency in APIs", href: "/resources/software-engineering/idempotency-in-apis" },
  { label: "Ecommerce peak season checklist", href: "/resources/checklists/ecommerce-peak-season-readiness" },
  { label: "Shopify vs Magento vs custom", href: "/compare/shopify-vs-magento-vs-custom" },
  { label: "Enterprise software integration", href: "/blogs/enterprise-software-integration" },
  { label: "Web application performance optimization", href: "/blogs/web-application-performance-optimization" },
];

const RELATED_SERVICES: LinkItem[] = [
  { label: "Ecommerce development", href: ECOMMERCE_PATH },
  { label: "Backend development", href: BACKEND_PATH },
  { label: "Frontend development", href: FRONTEND_PATH },
  { label: "API development", href: API_PATH },
];

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const checkoutArchitectureMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(ARTICLE_PATH) },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  authors: [{ name: "ClickMasters", url: `${SITE_URL}/` }],
  openGraph: {
    type: "article",
    url: canonicalUrl(ARTICLE_PATH),
    siteName: "ClickMasters",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    publishedTime: PUBLISHED,
    modifiedTime: MODIFIED,
    authors: ["ClickMasters"],
    section: "Software Development",
    tags: ["Ecommerce checkout", "Payment integration", "Inventory reservation", "Order management", "Checkout security"],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

function JsonLd() {
  const url = canonicalUrl(ARTICLE_PATH);
  // BlogPosting + BreadcrumbList. No FAQPage: FAQ rich results are limited to
  // government and health sites, and the rest of the site follows that rule.
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      websiteJsonLd(),
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: H1,
        description: DESCRIPTION,
        url,
        mainEntityOfPage: url,
        image: { "@type": "ImageObject", url: `${url}/opengraph-image`, width: 1200, height: 630 },
        datePublished: PUBLISHED,
        dateModified: MODIFIED,
        inLanguage: "en-US",
        author: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "ClickMasters", url: `${SITE_URL}/` },
        publisher: { "@id": ORGANIZATION_ID },
        isPartOf: { "@id": WEBSITE_ID },
        articleSection: "Software Development",
        keywords: ["ecommerce checkout architecture", "ecommerce checkout process", "payment gateway integration", "inventory reservation", "idempotency", "payment webhooks"],
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      { ...breadcrumbJsonLd(CRUMBS), "@id": `${url}#breadcrumb` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

/* ------------------------------------------------------------------ */
/* Page pieces                                                         */
/* ------------------------------------------------------------------ */

function Header(props: { id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader {...props} toc={TOC} />;
}

const prose = "mt-5 max-w-3xl text-base leading-relaxed text-white/65";
const strong = "font-medium text-white/85";
const h3 = "mt-12 max-w-3xl text-xl font-medium tracking-tight text-white/90";

function List({ items, ordered = false }: { items: ReactNode[]; ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className="mt-5 max-w-3xl space-y-3 text-base leading-relaxed text-white/65">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          {ordered ? (
            <span aria-hidden="true" className="w-5 shrink-0 font-mono text-sm leading-[1.85] text-cyan-200">{i + 1}</span>
          ) : (
            <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/70" />
          )}
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </Tag>
  );
}

/**
 * A table whose first column is a row header. On phones, text tables become
 * stacked rows with each value labelled. The explicit roles keep the table
 * readable to assistive technology once CSS changes the display type.
 */
function Rows({ caption, head, rows, minWidth }: { caption: string; head: string[]; rows: ReactNode[][]; minWidth: string }) {
  return (
    <div className="relative mt-10 rounded-2xl border border-white/10 md:overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
      <table role="table" className={`block w-full border-collapse md:table ${minWidth}`}>
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="sr-only bg-white/[0.03] md:not-sr-only md:table-header-group">
          <tr role="row">
            {head.map((h, i) => (
              <th key={i} role="columnheader" scope="col" className={th}>{h || <span className="sr-only">Question</span>}</th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block divide-y divide-white/[0.08] md:table-row-group">
          {rows.map((r, i) => (
            <tr key={i} role="row" className="block px-5 py-5 md:table-row md:p-0">
              <th role="rowheader" scope="row" className="block text-left text-base font-medium leading-snug text-white/90 md:table-cell md:px-5 md:py-4 md:align-top md:text-sm md:leading-relaxed md:text-white/85">{r[0]}</th>
              {r.slice(1).map((c, j) => (
                <td key={j} role="cell" className="mt-2.5 block text-sm leading-relaxed text-white/65 md:mt-0 md:table-cell md:px-5 md:py-4 md:align-top">
                  <span aria-hidden="true" className="block text-xs text-cyan-200/80 md:hidden">{head[j + 1]}</span>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CodeBlock({ title, code }: { title: string; code: string }) {
  return (
    <div className={`${s.cardBase} mt-6 min-w-0 max-w-3xl p-5`}>
      <p className="text-sm font-medium text-white/85">{title}</p>
      <pre
        tabIndex={0}
        role="region"
        aria-label={title}
        className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 font-mono text-[13px] leading-relaxed text-cyan-50/85"
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}

const box = "rounded-xl border border-white/10 bg-black/40 px-4 py-3";

function Flow({ down, up }: { down: string; up: string }) {
  return (
    <p className="flex flex-col gap-1 py-3 text-sm text-cyan-100/80 sm:flex-row sm:justify-center sm:gap-10">
      <span><span aria-hidden="true">↓ </span>{down}</span>
      <span><span aria-hidden="true">↑ </span>{up}</span>
    </p>
  );
}

function Band({ label, items, dashed = false }: { label: string; items: [string, string][]; dashed?: boolean }) {
  return (
    <div className={`rounded-2xl border p-4 ${dashed ? "border-dashed border-cyan-300/30" : "border-white/10"}`}>
      <p className="text-sm font-medium text-cyan-200">{label}</p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
        {items.map(([t, d]) => (
          <li key={t} className={box}>
            <p className="text-sm font-medium text-white/90">{t}</p>
            <p className="mt-1 text-sm leading-snug text-white/60">{d}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The parts of a checkout, by who runs them, and what passes between them. */
function ArchitectureDiagram() {
  return (
    <figure className="mt-10">
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 md:p-7">
        <Band label="Browser" items={[["Checkout interface", "Details, total, status"], ["Provider’s payment form", "Card details go straight to the provider"]]} />
        <Flow down="Cart ID, address, choices" up="Agreed total, order status" />
        <Band
          label="Your backend, coordinated by the checkout service"
          items={[["Cart", "Items and quantities"], ["Pricing", "Prices, discounts and the total"], ["Inventory", "Units on hand and on hold"], ["Payments", "Attempts and results, never card numbers"], ["Orders", "What was sold, and its status"]]}
        />
        <Flow down="Requests with a retry-safe key" up="Replies, and signed webhooks later" />
        <Band label="Outside services" items={[["Payment provider", "Authorizes, captures, refunds"], ["Carriers", "Delivery rates"], ["Tax service", "Tax for the address"]]} />
        <p className="py-3 text-sm text-cyan-100/80 sm:text-center"><span aria-hidden="true">↓ </span>From Orders, through a queue, once the order is confirmed</p>
        <Band dashed label="Background work the shopper does not wait for" items={[["Notifications", "Email and text"], ["Fulfillment", "Pick, pack, ship"], ["Other systems", "ERP and accounting"]]} />
      </div>
      <figcaption className="mt-3 text-sm text-white/55">
        Ecommerce checkout architecture. In a small store, the five backend parts can be modules in one application.
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function CheckoutArchitectureArticle() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#050505] text-white">
      <JsonLd />

      {/* Hero */}
      <header className="relative overflow-hidden pb-16 pt-32 md:pt-36">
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
          <p className={s.eyebrow}>Blog · Software development</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight md:text-[3.2rem]">{H1}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-white/65">
            Checkout is where an online store makes promises: this price, this item, one charge. A store can show its products
            perfectly and still lose orders, because prices, stock, payments and orders live in different systems that have to
            agree within seconds. This guide explains how a well-built checkout keeps them in agreement, and what it does when
            one of them fails.
          </p>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/55">
            <span>By the ClickMasters team</span>
            <span aria-hidden="true">·</span>
            <span>
              Published <time dateTime={PUBLISHED}>December 29, 2026</time>
            </span>
            <span aria-hidden="true">·</span>
            <span>{READ_TIME}</span>
          </p>
        </div>
      </header>

      {/* Body */}
      <div className={`${wrap} xl:grid xl:grid-cols-[minmax(0,1fr)_17rem] xl:gap-12`}>
        <aside aria-label="Table of contents" className="hidden pt-20 xl:order-2 xl:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <OnThisPage items={TOC} />
          </div>
        </aside>
        <article className="min-w-0 xl:order-1">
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

          {/* Short answer */}
          <aside aria-labelledby="short-answer" className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-6 md:p-7">
            <p id="short-answer" className="text-lg font-medium text-white/90">The short answer</p>
            <List
              items={[
                <><strong className={strong}>The server decides.</strong> Prices, stock and payment results come from your backend and your provider, never from the browser.</>,
                <><strong className={strong}>Hold the stock before taking the money,</strong>{" "}and release it if payment does not follow.</>,
                <><strong className={strong}>Make every step safe to repeat.</strong> Clicks, retries and provider messages will all arrive twice sooner or later.</>,
                <><strong className={strong}>&ldquo;No answer&rdquo; is not &ldquo;failed&rdquo;.</strong> Find out what happened to a payment before trying it again.</>,
                <><strong className={strong}>Compare the records every day.</strong> Something will slip through, and you should find it before a customer does.</>,
              ]}
            />
          </aside>

          {/* What */}
          <Section id="what">
            <Header
              id="what-heading"
              copy={{
                kicker: "Definition",
                title: "What is ecommerce checkout architecture?",
                lead: "Ecommerce checkout architecture is the design of the systems that turn a cart into a paid, deliverable order. It sets out which part decides the price, which holds the stock, which talks to the payment provider, and what happens when one of them fails.",
              }}
            />
            <p className={prose}>
              Three records matter most: the <strong className={strong}>payment</strong>, the{" "}
              <strong className={strong}>stock</strong>{" "}and the <strong className={strong}>order</strong>. Customers assume they
              change together, but they cannot. You keep a copy of the payment, but the version that counts is your provider&rsquo;s, so no single database
              operation can update all three. For a few seconds, or a few days with some payment methods, they will disagree.
            </p>
            <p className={prose}>
              A reliable checkout expects that, notices it and repairs it.
            </p>
          </Section>

          {/* Process */}
          <Section id="process">
            <Header
              id="process-heading"
              copy={{
                kicker: "Step by step",
                title: "How the ecommerce checkout process works",
                lead: "Each step has two sides. The browser collects choices and shows results. The server makes every decision that involves money or stock.",
              }}
            />
            <Rows
              caption="The ecommerce checkout process, with browser and server responsibilities"
              head={["Step", "Browser (frontend)", "Server (backend)"]}
              rows={STEPS.map((x, i) => [`${i + 1}. ${x.step}`, x.browser, x.server])}
              minWidth="md:min-w-[680px]"
            />
            <p className={prose}>
              The order of steps 5 to 8 matters most. Stock is held before the payment, and the order is confirmed only after the
              server has checked the payment for itself. Arriving at a &ldquo;thank you&rdquo; page proves nothing, because anyone
              can open that address.
            </p>
          </Section>

          {/* Components */}
          <Section id="components">
            <Header
              id="components-heading"
              copy={{
                kicker: "Building blocks",
                title: "Core components of a custom ecommerce checkout system",
                lead: "Each part should own one kind of fact. When two parts both think they own the price or the stock level, they will eventually give different answers.",
              }}
            />
            <ArchitectureDiagram />
            <p className={prose}>
              The checkout service is the coordinator. It calls the five parts in order, saves progress after each step, and knows how
              to undo earlier steps when a later one fails. Architects call this{" "}
              <X href="https://learn.microsoft.com/en-us/azure/architecture/patterns/saga">a saga</X>: a series of small steps, each
              with a way back.
            </p>
            <p className={prose}>
              Once an order is confirmed, the rest goes through a queue, so a broken email service cannot block a sale. Save the
              order and the message about it in one database transaction, a method called the{" "}
              <X href="https://microservices.io/patterns/data/transactional-outbox.html">transactional outbox</X>. Otherwise a crash between the two leaves an order that the warehouse never hears about. The queue can deliver a message twice, so the warehouse and email steps must recognize an order they have already handled.
            </p>
            <p className={prose}>
              These are responsibilities, not separate servers. One well-organized application with one database is easier to keep correct than nine services.
            </p>
          </Section>

          {/* Cart */}
          <Section id="cart">
            <Header
              id="cart-heading"
              copy={{
                kicker: "Before payment",
                title: "Shopping cart management and checkout validation",
                lead: "A cart is a wish list with quantities. It may be weeks old, so checkout has to check every line again.",
              }}
            />
            <p className={prose}>
              Anyone can edit what a browser sends. If your server accepts a total from the page, a shopper can change it before
              pressing Pay. So the browser sends product IDs, quantities and codes, and the server{" "}
              <X href="https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Payment_Gateway_Integration_Cheat_Sheet.html">recalculates the total from its own data</X>.
              At checkout it should check:
            </p>
            <List
              items={[
                <><strong className={strong}>Price.</strong> If it changed, show the old and new totals and ask the shopper to accept. Never charge a different amount silently.</>,
                <><strong className={strong}>Discounts.</strong> Is the code still valid, for this customer and these items? Has it reached its usage limit?</>,
                <><strong className={strong}>Quantity and availability.</strong> Check limits per order, pack sizes and current stock.</>,
                <><strong className={strong}>Delivery and tax.</strong> Both depend on the address, so a new address means a new total.</>,
              ]}
            />
            <p className={prose}>
              Then save that total in whole cents, charge exactly that amount, and give it an expiry time. An abandoned cart can wait for weeks. An abandoned checkout should expire quickly, because it may be holding stock and an old price.
            </p>
            <h3 className={h3}>Guest carts, signed-in carts and merging</h3>
            <p className={prose}>
              A guest cart is tied to one browser, a signed-in cart to the account. When a guest signs in and both exist, keep every
              item, and where the same item appears twice, keep the larger quantity rather than adding them. Tell the shopper what
              changed.
            </p>
            
          </Section>

          {/* Payments */}
          <Section id="payments">
            <Header
              id="payments-heading"
              copy={{
                kicker: "Taking money",
                title: "Payment gateway integration",
                lead: "The payment provider collects card details, asks the customer’s bank for approval, moves the money and reports the result. Your system decides how much to ask for, when to ask, and what the answer means for the order.",
              }}
            />
            <h3 className={h3}>Hosted checkout or embedded payment form?</h3>
            <Rows caption="Hosted, embedded and self-built payment forms compared" head={["Option", "Where card details are typed", "Advantage", "Cost"]} rows={SURFACES} minWidth="md:min-w-[760px]" />
            <p className={prose}>
              With the first two, your server never sees a card number. It gets a <strong className={strong}>token</strong>, a
              stand-in that works only through that provider. Store the token, not the card. In both, the
              browser usually confirms the payment with the provider directly. Your server creates the payment beforehand, for the
              saved total, and checks the result afterwards. Some banks also ask the customer to approve the purchase, a step called
              3-D Secure.
            </p>
            <h3 className={h3}>What is the difference between payment authorization and capture?</h3>
            <p className={prose}>
              <strong className={strong}>Authorization</strong>{" "}asks the bank to approve the amount and set it aside.{" "}
              <strong className={strong}>Capture</strong>{" "}collects it. Many integrations do both at once, which suits digital goods.
              A store that ships parcels may authorize at checkout and capture at dispatch. If the item turns out to be missing, you
              cancel the authorization instead of refunding a payment.
            </p>
            <p className={prose}>
              There are two catches. An authorization expires, so capture earlier if you often ship late. And capture can fail, so
              collect the money before the parcel leaves, and hold the parcel if the money does not come.
            </p>
            <h3 className={h3}>How do payment webhooks work?</h3>
            <p className={prose}>
              A webhook is a message the provider sends to your server when something happens: a payment succeeded, failed or was
              refunded. It does not depend on the shopper&rsquo;s browser, which makes it the most dependable trigger for
              confirming an order. It has its own habits, though. Stripe{" "}
              <X href="https://docs.stripe.com/webhooks">retries for up to three days</X>{" "}in live mode, may send the same event
              twice, and does not promise to send events in order.
            </p>
            <p className={prose}>
              So verify the signature against the message exactly as it arrived, save the event as &ldquo;received&rdquo;, reply with success, and then do the work. Mark the event
              &ldquo;done&rdquo; only when the work is finished, and have a job pick up any that were received but never done. Skipping
              every event ID you have seen before would lose an order whenever a crash falls between the two. If the sequence
              matters, ask the provider for the payment&rsquo;s current status. Our short
              guide to <A href="/resources/software-engineering/webhooks-done-right">webhooks done right</A>{" "}covers the sending side
              as well.
            </p>
            <h3 className={h3}>Providers do not all work the same way</h3>
            <p className={prose}>
              Here are three providers on three points that affect your design. Their documentation was checked in December 2026.
            </p>
            <Rows caption="Differences between Stripe, Adyen and PayPal in capture and safe retries" head={["", "Stripe", "Adyen", "PayPal"]} rows={PROVIDERS} minWidth="md:min-w-[760px]" />
            <p className={prose}>
              A refund is a separate operation with its own reference, status and chance of failing. Record how much has been returned, because partial refunds are common.
            </p>
          </Section>

          {/* Duplicates */}
          <Section id="duplicates">
            <Header
              id="duplicates-heading"
              copy={{
                kicker: "Exactly one charge",
                title: "How to prevent duplicate payments and orders",
                lead: "Make every request safe to repeat. This is called idempotency: sending the same request twice has the same effect as sending it once.",
              }}
            />
            <p className={prose}>
              Take an invented camping store whose server sends each charge. Maya buys a tent and presses Pay. Her bank approves, but the connection drops before
              the store receives the answer. She sees an error and presses Pay again.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className={`${s.cardBase} p-5`}>
                <h3 className="font-medium text-white/90">Without protection</h3>
                <List
                  ordered
                  items={[
                    "The store records a failed payment.",
                    "The second click sends a new request.",
                    "The provider sees two unrelated purchases and charges both.",
                    "Maya finds two charges and calls her bank.",
                  ]}
                />
              </div>
              <div className={`${s.cardBase} p-5`}>
                <h3 className="font-medium text-white/90">With an idempotency key</h3>
                <List
                  ordered
                  items={[
                    "Before calling the provider, the store saves a payment attempt with a unique key.",
                    "The second click finds that attempt still open.",
                    "The store repeats the same request with the same key.",
                    "The provider recognizes the key and does not charge again. Maya pays once.",
                  ]}
                />
              </div>
            </div>
            <p className={prose}>
              The key must belong to the attempt, not to the click. If the code creates a new key for each request, the protection
              is gone. A new key is right only when the first attempt has definitely ended and can no longer be paid.
            </p>
            <p className={prose}>
              Read the reply carefully as well. A provider may answer that the first request is still running, or return the server error
              it saved the first time. Neither is a decline. Wait, then check the payment&rsquo;s status. Duplicates also have other
              sources, and each needs its own defense:
            </p>
            <Rows caption="Sources of duplicate payments and orders, and the defense for each" head={["Source", "Defense"]} rows={DUPLICATES} minWidth="md:min-w-[560px]" />
            <p className={prose}>
              Send your own checkout reference with every payment. When all else fails, it matches a charge at the provider to a shopper in your records.
            </p>
          </Section>

          {/* Inventory */}
          <Section id="inventory">
            <Header
              id="inventory-heading"
              copy={{
                kicker: "Exactly one tent",
                title: "Inventory management: how to prevent overselling",
                lead: "Reserve the item at the moment of purchase, in one database operation that fails if the stock is gone. Checking when the shopper adds it to the cart is too early, because the stock can sell while they type their address.",
              }}
            />
            <p className={prose}>
              Our camping store has one tent left. Maya and Daniel both have it in their carts and press Pay in the same second. If
              the code reads the stock, sees 1, and then writes 0, both requests can read 1 before either writes. Both orders go
              through, and one customer gets an apology.
            </p>
            <p className={prose}>
              The fix is to check and reserve in a single statement, and to record which checkout the hold belongs to:
            </p>
            <CodeBlock
              title="Reserve one tent for one checkout (PostgreSQL)"
              code={`BEGIN;

-- One hold per checkout and item
INSERT INTO holds
  (checkout_id, sku, status, expires_at)
VALUES
  ('CHK-1042', 'TENT-2P', 'active',
   now() + interval '15 minutes')
ON CONFLICT (checkout_id, sku) DO NOTHING;
-- 0 rows: a hold exists. ROLLBACK and
-- check its status (see below).

UPDATE stock
SET    reserved = reserved + 1
WHERE  sku = 'TENT-2P'
AND    on_hand - reserved >= 1;
-- 0 rows: sold out. ROLLBACK, take no money.

COMMIT;`}
            />
            <p className={prose}>
              If Maya presses Pay twice, the second request finds her existing hold instead of competing with it. If that hold is active, extend it and carry on. If it is committed, show her the order. If it has expired, settle the old payment first, then reserve again. If Daniel presses it
              at the same moment, his update waits for hers, then{" "}
              <X href="https://www.postgresql.org/docs/current/transaction-iso.html#XACT-READ-COMMITTED">checks the condition again</X>{" "}
              against the new values. Nothing is free, so he learns that the tent is gone before he pays. The hold must be in place before the payment can go through: before the shopper is sent to a hosted page, or before an embedded form is submitted. For a cart with several items, reserve them in a fixed order, so that two checkouts cannot block each other.
            </p>
            <h3 className={h3}>Reservation and deduction are different operations</h3>
            <p className={prose}>
              A <strong className={strong}>reservation</strong>{" "}is a temporary promise: the tent is still in the building, but nobody
              else can buy it. A <strong className={strong}>deduction</strong>{" "}is permanent: the tent has been sold or has left.
              Shopify&rsquo;s engineers describe the same two operations as{" "}
              <X href="https://shopify.engineering/scaling-inventory-reservations">reserve and claim</X>, with a hold of several
              minutes while payment completes.
            </p>
            <List
              items={[
                <><strong className={strong}>When payment is verified,</strong>{" "}mark the hold as committed in the same transaction that confirms the order. A committed hold no longer expires.</>,
                <><strong className={strong}>If the shopper disappears,</strong>{" "}a scheduled job handles expired holds that were never committed. It first asks the provider for the payment’s status. If the money is authorized or captured, it confirms the order. If not, it cancels the payment, so a forgotten tab cannot pay later, and releases the stock only once the provider confirms the cancellation. If the answer is unclear, it keeps the hold and tries again.</>,
                
                <><strong className={strong}>Release each hold once.</strong>{" "}Delete the hold and lower the reserved count in one transaction, and lower the count only if the delete removed a row. Otherwise two jobs can both give the same tent back.</>,
              ]}
            />
            <p className={prose}>
              Reserving when items go into the cart sounds safer, but abandoned carts then lock up stock. Some businesses accept
              backorders instead, which is a valid choice as long as the shopper sees the delay before paying. If you run flash
              sales, load-test a single popular item, because every buyer is competing for the same stock record.
            </p>
          </Section>

          {/* States */}
          <Section id="states">
            <Header
              id="states-heading"
              copy={{
                kicker: "Knowing where you are",
                title: "Order creation and payment state management",
                lead: "Give the order and the payment separate statuses. The payment status says what happened to the money. The order status says what the business has promised to do. One yes-or-no field called “paid” cannot hold both.",
              }}
            />
            <p className={prose}>Follow the three records through Maya&rsquo;s purchase:</p>
            <Rows caption="Payment, stock and order records at each moment of one purchase (invented example)" head={["Moment", "Payment", "Stock", "Order"]} rows={RECORDS} minWidth="md:min-w-[640px]" />
            <p className={prose}>
              The third row is the dangerous one. Nothing is broken yet, but a store that treats this moment as a failure will release the tent or charge Maya again.
            </p>
            <p className={prose}>
              Notice that the money is collected before the tent leaves. This store deducts stock at dispatch, removing the hold and lowering both counts together. Others deduct it as soon as payment succeeds. Statuses vary too, and yours may
              need different names. A common set looks like this:
            </p>
            <Rows caption="Common order statuses and the payment statuses that usually sit beside them" head={["Order status", "Meaning", "Payment status beside it"]} rows={STATES} minWidth="md:min-w-[600px]" />
            <p className={prose}>
              &ldquo;Payment authorized&rdquo; and &ldquo;refunded&rdquo; describe the money, not the order. A customer who returns one item of three has a fulfilled order and a partly refunded payment. Write down which changes are
              allowed, and refuse the rest. In the database, each change should name the status it expects, such as &ldquo;set to confirmed where the status is awaiting payment&rdquo;. A repeated message then changes nothing. One exception needs its own rule: money that arrives for a cancelled order must be returned.
            </p>
          </Section>

          {/* Failures */}
          <Section id="failures">
            <Header
              id="failures-heading"
              copy={{
                kicker: "When things go wrong",
                title: "What happens when checkout fails?",
                lead: "Plan for at least these eight failures. For each, decide in advance how the system recovers and what the customer reads. Never retry a payment as if it were new while its result is unknown.",
              }}
            />
            <ol className="mt-10 grid items-start gap-4 md:grid-cols-2">
              {FAILURES.map((x, i) => (
                <li key={x.t} className={`${s.cardBase} p-5`}>
                  <h3 className="font-medium text-white/90">{i + 1}. {x.t}</h3>
                  <dl className="mt-3 space-y-2.5 text-sm leading-relaxed text-white/65">
                    {[["What happened", x.what], ["Why it is dangerous", x.danger], ["How to recover", x.recover]].map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-white/85">{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                    <div className="rounded-lg border border-cyan-300/20 bg-cyan-400/[0.04] px-3 py-2">
                      <dt className="text-cyan-200">What the customer sees</dt>
                      <dd className="text-white/75">{x.see}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ol>
            <p className={prose}>
              Behind all eight sits <strong className={strong}>reconciliation</strong>. Every few minutes, a job looks for checkouts
              stuck in &ldquo;awaiting payment&rdquo; and asks the provider what happened. Once a day, a report compares the
              provider&rsquo;s payments with your orders. It should list payments without orders and orders without payments, and
              someone should own that list.
            </p>
          </Section>

          {/* Security */}
          <Section id="security">
            <Header
              id="security-heading"
              copy={{
                kicker: "Protection",
                title: "Security requirements for ecommerce checkout",
                lead: "Keep card details out of your systems, trust nothing the browser sends, and prove that every payment message really came from your provider.",
              }}
            />
            <List
              items={[
                <><strong className={strong}>HTTPS everywhere,</strong>{" "}not only on the payment page.</>,
                <><strong className={strong}>Sessions.</strong> Use cookies that scripts cannot read, and <X href="https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html">issue a new session ID</X>{" "}when a guest signs in.</>,
                <><strong className={strong}>Access.</strong> Check on every request that this order belongs to this shopper. Changing a number in the address bar must not show someone else&rsquo;s order.</>,
                <><strong className={strong}>Forged requests.</strong> Where the session is held in a cookie, add <X href="https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html">CSRF protection</X>, so another website cannot act for a signed-in customer.</>,
                <><strong className={strong}>Abuse.</strong> Limit payment attempts and discount guesses. Criminals use weak checkouts to test stolen cards.</>,
                <><strong className={strong}>Webhooks.</strong> Verify the signature, then check that the amount, currency and order match your record.</>,
                <><strong className={strong}>Keys.</strong> Keep provider keys in a secrets store, give each the fewest permissions it needs, and never put a secret key in frontend code.</>,
                <><strong className={strong}>Logs.</strong> Record references and results, not <X href="https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html">card data, tokens or session IDs</X>.</>,
              ]}
            />
            <h3 className={h3}>Does using a payment provider make you PCI compliant?</h3>
            <p className={prose}>
              No. PCI DSS is the card industry&rsquo;s security standard, and it still applies to a business that accepts cards
              through a provider. Hosted pages and embedded forms reduce how much of your system it covers. They do not remove your
              duty to confirm compliance, usually with a self-assessment.
            </p>
            <p className={prose}>
              Embedding has a condition that is easy to miss. To use the shortest questionnaire, SAQ A, a merchant with an embedded
              payment form must confirm that the page is{" "}
              <X href="https://blog.pcisecuritystandards.org/faq-clarifies-new-saq-a-eligibility-criteria-for-e-commerce-merchants">not susceptible to script attacks</X>.
              You can protect the page yourself, for example by controlling and monitoring its scripts, or get your provider&rsquo;s
              confirmation that its form covers this when installed as instructed. The condition does not apply when you redirect to the provider&rsquo;s page. Your acquiring bank or provider decides
              which form you need. Our{" "}
              <A href="/resources/security-compliance/pci-dss-applications-payments">PCI DSS guide for applications</A>{" "}explains how
              to reduce the scope.
            </p>
          </Section>

          {/* Guest */}
          <Section id="guest">
            <Header
              id="guest-heading"
              copy={{
                kicker: "Conversion",
                title: "Guest checkout vs registered checkout",
                lead: "Offer both in most consumer stores. Let people buy as guests, and invite them to create an account after the order is placed. Require an account only when the purchase needs one.",
              }}
            />
            <p className={prose}>
              In Baymard Institute&rsquo;s{" "}
              <X href="https://baymard.com/blog/cart-abandonment-rate">survey of US online shoppers</X>, 18% said they had abandoned
              a purchase because the site wanted them to create an account, and 17% because the site had errors or crashed. These
              figures leave out people who were only browsing.
            </p>
            <Rows caption="Guest and registered checkout compared" head={["", "Guest", "Registered"]} rows={GUEST} minWidth="md:min-w-[600px]" />
            <p className={prose}>
              The confirmation page is the best place to offer an account, because the shopper has already typed everything except a
              password. Verify the email address before attaching past orders. Otherwise anyone could register with someone
              else&rsquo;s address and read their order history.
            </p>
            <p className={prose}>
              Other gains come from the same architecture. In the same survey, extra costs were the most common reason for leaving, at
              40%, and 17% blamed a long or complicated checkout. So show delivery cost and tax as soon as you have a postal code.
              Ask only for what the order needs. Offer wallets such as Apple Pay, which fill in the card and address. Put each error
              beside its field, in plain words, and never clear the form. Keep the page light and stable on phones, which is mostly{" "}
              <A href={FRONTEND_PATH}>frontend development</A>{" "}work.
            </p>
          </Section>

          {/* Testing */}
          <Section id="testing">
            <Header
              id="testing-heading"
              copy={{
                kicker: "Before and after launch",
                title: "Testing and monitoring the checkout system",
                lead: "A successful test purchase proves only that checkout works when nothing goes wrong. The expensive faults appear when something is late, repeated or missing, so test those on purpose.",
              }}
            />
            <Rows caption="Checkout tests, what to do and what counts as a pass" head={["Test", "What to do", "Passes when"]} rows={TESTS} minWidth="md:min-w-[660px]" />
            <p className={prose}>
              Provider test environments simulate declines, but not sale-day volume. Stripe asks you{" "}
              <X href="https://docs.stripe.com/testing">not to load test there</X>. For a rehearsal, use a stand-in that replies at realistic speeds. Our{" "}
              <A href="/resources/checklists/ecommerce-peak-season-readiness">peak season checklist</A>{" "}covers the rest of that
              preparation.
            </p>
            <h3 className={h3}>What to watch in production</h3>
            <List
              items={[
                <><strong className={strong}>Completion by step.</strong> A sudden drop at one step points to the fault. Compare with the same hour last week.</>,
                <><strong className={strong}>Payment approval rate,</strong>{" "}by provider, method and device.</>,
                <><strong className={strong}>Age of the oldest order awaiting payment.</strong> Leave out slow methods such as bank debits. If it climbs, check your webhooks first.</>,
                <><strong className={strong}>Mismatches</strong>{" "}in the daily comparison. The target is zero, and every exception needs an explanation.</>,
              ]}
            />
            <p className={prose}>
              Put the checkout reference in every log line, in a fixed format. When a customer calls, support can then find the whole story with one search.
            </p>
          </Section>

          {/* Custom */}
          <Section id="custom">
            <Header
              id="custom-heading"
              copy={{
                kicker: "Decision",
                title: "When does a business need custom ecommerce checkout development?",
                lead: "When your rules cannot be expressed in a platform’s checkout and the workarounds cost more than owning the code. If a standard checkout fits, use it, because the vendor then maintains much of the payment and stock logic described here.",
              }}
            />
            <Rows caption="Platform-managed checkout compared with a custom checkout flow" head={["", "Platform-managed checkout", "Custom checkout flow"]} rows={CHOICES} minWidth="md:min-w-[640px]" />
            <p className={prose}>Custom development is usually worth discussing when several of these are true:</p>
            <List
              items={[
                "Prices depend on contracts, volumes or product configuration.",
                "You need several payment providers, or a mix of cards, invoices and purchase orders.",
                "Orders need approval, a deposit or a split into several deliveries.",
                "Stock lives in several locations, or in an ERP (the company’s main business system) that has the final word.",
                "Delivery has its own rules, such as freight, installation or cold storage.",
                "Consumers and trade customers share one catalog but buy in different ways.",
              ]}
            />
            <p className={prose}>
              Custom does not mean building everything. Card entry, tax and fraud checks are usually better bought. What you build is
              the part that is particular to you: the rules, the sequence and the recovery. A middle route is a platform for the catalog with custom services beside it. See{" "}
              <A href="/compare/shopify-vs-magento-vs-custom">Shopify vs Magento vs custom</A>{" "}for how those options differ.
            </p>
            <p className={prose}>
              Most of the work in this guide is <A href={BACKEND_PATH}>backend development</A>: stock holds, payment attempts, order
              states and reconciliation. Connecting the provider, carriers and ERP is{" "}
              <A href={API_PATH}>API development and integration</A>, where the timeout rules matter as much as the data.
            </p>
          </Section>

          {/* FAQ */}
          <Section id="faq">
            <Header id="faq-heading" copy={{ kicker: "FAQ", title: "Ecommerce checkout questions" }} />
            <div className="mt-10 max-w-3xl divide-y divide-white/5 overflow-hidden rounded-2xl border border-white/5">
              <FAQAccordion faqs={FAQS} />
            </div>
          </Section>

          {/* Final thoughts */}
          <Section id="next">
            <Header
              id="next-heading"
              copy={{
                kicker: "Final thoughts",
                title: "Start by asking what happens when the answer is late",
                lead: "Payment, stock and order will sometimes disagree. A good checkout is one where that is expected, visible and repaired before the customer notices.",
              }}
            />
            <p className={prose}>
              To judge the checkout you have now, try three things in a test environment. Press Pay twice quickly. Close the browser
              right after paying. Buy the last unit from two devices at once. Then look for exactly one charge, one order and correct
              stock. If any test fails, you know where to begin.
            </p>
            <p className={prose}>
              ClickMasters designs and builds online stores, including checkout, payment and stock integration. If you are planning a
              store or repairing a checkout, our <A href={ECOMMERCE_PATH}>ecommerce development</A>{" "}page explains how we work. If
              your platform&rsquo;s own checkout would serve you better, we will say so.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={s.ctaPrimary}>
                Discuss your checkout
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </Link>
              <Link href={ECOMMERCE_PATH} className={s.ctaSecondary}>
                Explore ecommerce development
              </Link>
            </div>
            <p className="mt-4 text-sm text-white/55">We aim to reply within {REPLY_TIME_HOURS} hours.</p>
            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              <LinkList title="Related articles and guides" items={RELATED_READING} />
              <LinkList title="Related services" items={RELATED_SERVICES} />
            </div>
          </Section>
        </article>
      </div>
    </main>
  );
}

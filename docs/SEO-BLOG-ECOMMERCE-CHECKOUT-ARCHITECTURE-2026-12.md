# Blog: Ecommerce Checkout Architecture (2026-12-29)

- URL: `/blogs/ecommerce-checkout-architecture`
- Component: `components/blog/CheckoutArchitectureArticle.tsx`
- Supports: `/web-development/ecommerce-development` (main), backend, frontend and API development

## Keyword decision

| Role | Phrase |
|---|---|
| Primary | ecommerce checkout architecture |
| Secondary | ecommerce checkout process; custom ecommerce checkout development; payment gateway integration; payment authorization vs capture; how to prevent overselling; inventory reservation; prevent duplicate orders |

Evidence: Google autocomplete and search results only. The primary phrase returned no autocomplete suggestions, so direct demand is probably low. "Ecommerce checkout process", "ecommerce checkout flow", "inventory reservation", "payment authorization vs capture" and "how to prevent overselling" do appear. No volume, difficulty, CPC or ranking data was available, so none is given.

Intent: informational. The results mix vendor documentation (commercetools, Wix, Sitecore), platform guides (Shopify, BigCommerce, Salesforce) and engineering posts.

### Overlap with existing pages

| Page | Keeps |
|---|---|
| `/web-development/ecommerce-development` | "e-commerce development services" (commercial) |
| `/resources/software-engineering/idempotency-in-apis` | Idempotency in APIs |
| `/resources/software-engineering/webhooks-done-right` | Building webhooks |
| `/resources/security-compliance/pci-dss-applications-payments` | PCI DSS for applications |
| `/compare/shopify-vs-magento-vs-custom` | Platform comparison |

## Competitors researched

TowardsCloud and the two commercetools pages were read in full. For Shopify Engineering and Encore, most of the text was read. For the BigCommerce and Shopify guides, only the headings were checked; for Webkul, headings and stock passages. The New Stack refused the request (403) and was not read.

| Page | Strength | Gap used here |
|---|---|---|
| TowardsCloud | State machine, quotes, outbox, compensation table, code | Written for cloud engineers. No customer messages, guest checkout, provider comparison or build-or-buy advice |
| commercetools (flow, best practices) | Clear frontend and backend roles | Tied to one product; failure handling is one line |
| Encore, Shopify Engineering | Stock reservation in depth | Inventory only |
| Shopify and BigCommerce guides | Business view | Little or nothing on failed or repeated payments |
| Webkul | WooCommerce stock handling | One platform |

## Original material

1. Payment, stock and order as three records that are expected to disagree for a while, followed through one invented purchase.
2. Eight failures, each with the cause, the danger, the recovery and the words the customer sees.
3. Stripe, Adyen and PayPal compared on capture and safe retries.
4. The same double click with and without an idempotency key.

Keep these consistent when editing: the reservation SQL, the hold rules below it, the record table and failure cards 1, 2, 4, 7 and 8.

## Sources

Stripe (webhooks, holds, error handling, idempotent requests, testing, fulfillment); Adyen (capture, idempotency, webhooks); PayPal (idempotency, authorize and capture); PCI SSC (SAQ A update, FAQ 1588); OWASP cheat sheets (payment gateways, sessions, CSRF, logging); PostgreSQL (transaction isolation); Shopify Engineering; Baymard Institute; Microsoft (saga); microservices.io (outbox). Read December 2026. Recheck the provider table and the PCI paragraph once a year.

## Inbound links (added 2026-12-29 after the owner approved)

- `/web-development/ecommerce-development`, checkout section: "ecommerce checkout architecture"
- `/web-development/backend-development`, architecture section: "how a reliable checkout handles payments, stock and orders"
- `/web-development/api-development`, "Retries that are safe to repeat": "how to prevent duplicate charges and orders"

## Audit history

1. First independent audit: 77/100. Main faults: the stock hold was not tied to a checkout, a new payment could start while the old one was still payable, a webhook saved but not processed could be lost, the state tables disagreed, and capture failure was missing. Fixed.
2. Second independent audit (new reviewer): 85/100. Main faults: a paid order's hold could still expire, and two jobs could release the same hold. Fixed.
3. Re-score by the second reviewer: 87/100. Main fault: the clean-up job could cancel a valid payment whose webhook was late. That and four smaller points were corrected afterwards; not rescored.

The reservation SQL was run in PostgreSQL (PGlite), one request after another: first request held, repeat request found the existing hold, second shopper sold out. Truly simultaneous requests were not tested; that behavior rests on the PostgreSQL documentation.

Length is above the 2,500 to 3,500 words requested, because fifteen sections and eight failure scenarios were required.

Open for the owner: a named author or technical reviewer; publishable project evidence.

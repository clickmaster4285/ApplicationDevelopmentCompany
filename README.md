This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## ERP CMS integration

The site can pull created pages, navigation, colors and DOM edits from the ERP's
public CMS API. It is fully optional: with the env vars unset, or the ERP down,
every page renders exactly as before.

| Env var | Purpose |
| --- | --- |
| `CMS_API_URL` | ERP public HTTPS base URL, e.g. `https://api.example-erp.com` |
| `CMS_SITE_DOMAIN` | `clickmastersapplicationdevelopment.com` |
| `CMS_ANTI_FLICKER=off` | Don't hide `<main>` (max 1.5s) while edits load |
| `CMS_ALLOW_CUSTOM_JS=true` | Allow a created page's `customCode.js` to execute |
| `CMS_DEBUG=1` | Log ERP fetch failures in production |

- `lib/cms/*` — server fetch client (60s cache, timeout, circuit breaker), sanitizers, SEO, edit algorithm.
- `app/[...slug]/page.tsx` — catch-all for created pages. Code-owned routes always win;
  existing dynamic routes (`/blogs/[slug]`, `/services/[slug]`, …) fall back to a created page
  before returning 404.
- `components/cms/CmsSectionRenderer.tsx` + `sections.tsx` — section types.
- `components/cms/ErpPageEdits.tsx` — applies edited-page DOM instructions (mounted in the root layout,
  before `{children}`); the browser loads them via `/api/cms/page-edits?path=…`.

In production, set `PUBLIC_CACHE_SECONDS=60` in the ERP backend's `.env`.

## Inquiries (ERP leads)

Every form posts to `/api/contact`, which sends the lead to the ERP from the server
(`lib/crm.ts`), so the website key never reaches the browser.

| Env var | Purpose |
| --- | --- |
| `Email_Configuration` | Website key from the ERP (`wl_…`). Required, or inquiries are not delivered. |
| `CRM_LEAD_ENDPOINT` | Optional. Overrides the ERP address, for example when testing. |
| `CONTACT_RECEIVER_EMAIL` | Optional. Also sends a copy by email. |

## Analytics (Google Tag Manager) and conversion events

GTM is loaded **once**, from `app/layout.tsx`. GA4 and Microsoft Clarity are
configured inside the GTM container, so do not add another `gtag.js` or GTM
snippet anywhere.

| Env var | Purpose |
| --- | --- |
| `NEXT_PUBLIC_GTM_ID` | GTM container ID. Inlined at build time; falls back to the current container (`GTM-5KDWQXP7`) when unset. |

GTM starts on the visitor's first interaction (scroll, tap, key press or mouse
move), or about 8 seconds after page load if there is none. This keeps its
script out of the page's startup work. Visits that leave within 8 seconds
without interacting are not recorded.

The site pushes these events to `dataLayer` (`lib/analytics.ts`,
`components/shared/ConversionTracking.tsx`). Events pushed before GTM has
loaded are queued and processed when it loads. In GTM, create a *Custom Event*
trigger per event name and connect it to a GA4 event tag.

| Event | Fired when | Extra parameters |
| --- | --- | --- |
| `generate_lead` | A contact form is submitted successfully (`/contact`, page hero forms) | `form_id` |
| `click_to_call` | A `tel:` link is clicked | `page_path`, `link_url`, `link_text` |
| `click_to_email` | A `mailto:` link is clicked | `page_path`, `link_url`, `link_text` |
| `whatsapp_click` | A `wa.me` / WhatsApp link is clicked | `page_path`, `link_url`, `link_text` |
| `calendar_booking` | A Calendly, Cal.com, Google or Outlook booking link is clicked | `page_path`, `link_url`, `link_text` |
| `chat_start` | An element with `data-track="chat_start"` is clicked | `page_path` |

The site currently has no WhatsApp link, chat widget or booking calendar, so
`whatsapp_click`, `chat_start` and `calendar_booking` fire only once one is
added. For a chat launcher, add `data-track="chat_start"` to its button. To
track another element, add `data-track="<event>"` using one of the event names
above.

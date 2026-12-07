/**
 * Google Tag Manager container and conversion events.
 *
 * GTM is loaded once, from the root layout (app/layout.tsx). GA4 and Microsoft
 * Clarity are configured inside the GTM container, not in this codebase, so
 * never add a second gtag.js / GTM snippet anywhere else.
 *
 * NEXT_PUBLIC_GTM_ID is inlined at build time. The fallback is the container
 * the site has always used, so a build without the env var keeps tracking.
 */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-5KDWQXP7";

/** Conversion events pushed to the dataLayer (create matching GTM triggers). */
export type ConversionEvent =
  | "generate_lead"
  | "click_to_call"
  | "click_to_email"
  | "whatsapp_click"
  | "chat_start"
  | "calendar_booking";

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

/**
 * Pushes an event to the dataLayer. Safe to call before GTM has loaded: GTM is
 * deferred to the first interaction, and it processes queued events on load.
 */
export function trackEvent(
  event: ConversionEvent,
  params: Record<string, string | number | undefined> = {},
): void {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}

/** Maps a clicked link to its conversion event, or null for ordinary links. */
export function conversionEventForHref(href: string): ConversionEvent | null {
  const value = href.trim().toLowerCase();
  if (value.startsWith("tel:")) return "click_to_call";
  if (value.startsWith("mailto:")) return "click_to_email";
  if (/^(https?:\/\/)?(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\b|^whatsapp:/.test(value)) {
    return "whatsapp_click";
  }
  if (/^(https?:\/\/)?([\w-]+\.)?(calendly\.com|cal\.com)\b|calendar\.app\.google|outlook\.office\.com\/bookwithme/.test(value)) {
    return "calendar_booking";
  }
  return null;
}

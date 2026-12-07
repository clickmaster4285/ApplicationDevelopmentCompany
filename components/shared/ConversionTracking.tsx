"use client";

import { useEffect } from "react";
import { conversionEventForHref, trackEvent, type ConversionEvent } from "@/lib/analytics";

/**
 * One delegated click listener for the whole site (mounted in the root layout):
 * - tel:, mailto:, WhatsApp and booking-calendar links fire their conversion event;
 * - any element with data-track="<event>" fires that event, e.g. a future chat
 *   launcher: <button data-track="chat_start">.
 * generate_lead is fired by the contact forms after a successful submission.
 */
const TRACKABLE = new Set<ConversionEvent>([
  "click_to_call",
  "click_to_email",
  "whatsapp_click",
  "chat_start",
  "calendar_booking",
]);

export function ConversionTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;

      const tagged = target.closest<HTMLElement>("[data-track]");
      const tag = tagged?.dataset.track as ConversionEvent | undefined;
      if (tag && TRACKABLE.has(tag)) {
        trackEvent(tag, { page_path: location.pathname });
        return;
      }

      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const event = conversionEventForHref(link.getAttribute("href") ?? "");
      if (event) {
        trackEvent(event, {
          page_path: location.pathname,
          link_url: link.href,
          link_text: link.textContent?.trim().slice(0, 100),
        });
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}

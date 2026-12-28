// Sends website inquiries to the ClickMasters ERP (server side only).
//
// The website key is read from the `Email_Configuration` env var and must never
// reach the browser: call this from a route handler, not a client component.
import "server-only";

const CRM_WEBSITE = "clickmastersapplicationdevelopment.com";
const CRM_ENDPOINT = process.env.CRM_LEAD_ENDPOINT || "https://apierp.clickmasters.pk/public/web-leads";
const TIMEOUT_MS = 10_000;

export type CrmLead = {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  service: string;
  landingPage: string;
  referrer: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
};

/** Returns true only when the ERP accepted the lead. Never throws. */
export async function sendLeadToCrm(lead: CrmLead, visitor: Headers): Promise<boolean> {
  const key = process.env.Email_Configuration?.trim();
  if (!key) {
    console.error("[crm] Email_Configuration (website key) is missing. Lead was not sent.");
    return false;
  }

  const headers: Record<string, string> = { "Content-Type": "application/json", "X-Website-Key": key };
  // Pass on the visitor's address and browser; otherwise the ERP only sees this server.
  const forwardedFor = visitor.get("x-forwarded-for");
  const userAgent = visitor.get("user-agent");
  if (forwardedFor) headers["X-Forwarded-For"] = forwardedFor;
  if (userAgent) headers["User-Agent"] = userAgent;

  try {
    const response = await fetch(CRM_ENDPOINT, {
      method: "POST",
      headers,
      body: JSON.stringify({ ...lead, website: CRM_WEBSITE }),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (response.ok) return true;
    console.error(`[crm] Lead rejected (${response.status}):`, (await response.text()).slice(0, 300));
  } catch (error) {
    console.error("[crm] Lead could not be sent:", error);
  }
  return false;
}

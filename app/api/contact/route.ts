import { sendMail } from "@/app/actions/sendMail";
import { sendLeadToCrm } from "@/lib/crm";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let payload: Record<string, unknown>;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const text = (key: string, max = 500) => {
    const value = payload?.[key];
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  };

  const contact = {
    name: text("name"),
    email: text("email"),
    phone: text("phone"),
    company: text("company"),
    message: text("message", 10_000),
  };

  if (!contact.name || !contact.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) {
    return Response.json({ error: "Name, valid email, and message are required." }, { status: 400 });
  }

  // The ERP is the main destination. Email is an extra copy, sent only when a
  // receiver is configured. The visitor sees success if either one accepted it.
  const [inCrm, emailed] = await Promise.all([
    sendLeadToCrm(
      {
        ...contact,
        service: text("service") || "Software Development",
        landingPage: text("landingPage", 2_000),
        referrer: text("referrer", 2_000),
        utm_source: text("utm_source"),
        utm_medium: text("utm_medium"),
        utm_campaign: text("utm_campaign"),
        utm_term: text("utm_term"),
        utm_content: text("utm_content"),
      },
      request.headers,
    ),
    process.env.CONTACT_RECEIVER_EMAIL ? sendMail(contact).then((result) => result.ok) : false,
  ]);

  if (!inCrm && !emailed) {
    return Response.json({ error: "Your message could not be sent." }, { status: 502 });
  }

  return Response.json({ ok: true });
}

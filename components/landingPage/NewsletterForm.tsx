"use client";

import { useId, useState, type FormEvent } from "react";
import { leadSource } from "@/lib/lead-source";

type Status = "idle" | "sending" | "success" | "error";

const FOOTER_STYLE = {
  form: "flex items-center gap-2 max-w-sm",
  input:
    "w-full min-w-0 flex-1 h-11 rounded-full bg-white/5 border border-white/10 px-5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/30",
  button: "h-11 px-5 rounded-full bg-chrome text-[#050505] text-sm font-medium disabled:opacity-60",
};

/**
 * Email signup (footer newsletter, blog digest, ebook early access). There is
 * no separate mailing-list service, so a signup is sent to the
 * ERP through the contact endpoint, like the contact forms. Previously these forms had no handler: the button did nothing or
 * reloaded the page, and the address was lost.
 */
export function NewsletterForm({
  list = "the ClickMasters newsletter",
  placeholder = "you@company.com",
  buttonLabel = "Join",
  formClassName = FOOTER_STYLE.form,
  inputClassName = FOOTER_STYLE.input,
  buttonClassName = FOOTER_STYLE.button,
}: {
  /** What the visitor is signing up for (used in the label and the email). */
  list?: string;
  placeholder?: string;
  buttonLabel?: string;
  formClassName?: string;
  inputClassName?: string;
  buttonClassName?: string;
}) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email") ?? "").trim();
    if (!email || !form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...leadSource(),
          name: "Newsletter subscriber",
          email,
          message: `Signup for ${list} from ${window.location.pathname}. Please add ${email}.`,
        }),
      });
      if (!response.ok) throw new Error("Request failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div>
      <form className={formClassName} onSubmit={handleSubmit} noValidate>
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address for {list}
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={placeholder}
          className={inputClassName}
        />
        <button type="submit" disabled={status === "sending"} className={buttonClassName}>
          {status === "sending" ? "Sending…" : buttonLabel}
        </button>
      </form>
      <p role="status" aria-live="polite" className="mt-2 empty:mt-0 text-xs text-white/50">
        {status === "success" && "Thanks — you're on the list."}
        {status === "error" &&
          "Sorry, that didn't go through. Please try again or email sales@clickmastersapplicationdevelopment.com."}
      </p>
    </div>
  );
}

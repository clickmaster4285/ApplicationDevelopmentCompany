// Enquiry form shown on the right of the hero on "What We Build" pages.
// Stacks under the intro on small screens. Server component; only the form is client-side.
import Link from "next/link";
import { ContactForm } from "@/app/contact/contact-form";
import { REPLY_TIME_HOURS } from "@/lib/company";

export function HeroFormCard({
  formId,
  title = "Tell us what you need",
  messageLabel,
  messagePlaceholder,
  submitLabel,
}: {
  /** GA4 `form_id`; keep it different from any other form on the same page. */
  formId: string;
  title?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  submitLabel?: string;
}) {
  return (
    <aside
      id="hero-form"
      aria-labelledby="hero-form-heading"
      className="relative min-w-0 scroll-mt-28 rounded-2xl border border-white/10 bg-[#0a0b0d]/85 p-6 shadow-[0_40px_120px_-50px_rgba(14,165,233,0.45)] before:absolute before:inset-x-8 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-cyan-300/60 before:to-transparent md:p-8"
    >
      <p id="hero-form-heading" className="text-2xl font-medium tracking-tight text-white">
        {title}
      </p>
      <p className="mb-6 mt-2 text-sm leading-relaxed text-white/65">
        Contact us for a free written quote. We aim to reply within {REPLY_TIME_HOURS} hours.
      </p>
      <ContactForm
        compact
        formId={formId}
        messageLabel={messageLabel}
        messagePlaceholder={messagePlaceholder}
        submitLabel={submitLabel}
      />
      <p className="mt-2 text-[11px] leading-5 text-white/60">
        See our{" "}
        <Link href="/privacy" className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 hover:text-white max-md:py-2">
          privacy policy
        </Link>
        .
      </p>
    </aside>
  );
}

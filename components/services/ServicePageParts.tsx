// Layout pieces shared by the long-form service pages under
// /software-development/* (enterprise, SaaS). Server components only.
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { A, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import type { TocItem } from "./OnThisPage";

export const th = "px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60";
export const td = "px-5 py-4 align-top text-sm leading-relaxed text-white/65";
export const rowHead = `${td} text-left font-medium text-white/85`;
/** One container for hero, body and CTA so every left edge lines up. */
export const wrap = "mx-auto w-full max-w-7xl px-6";
export const h2Class = "mt-4 text-3xl font-medium leading-[1.12] tracking-tight text-white md:text-4xl lg:text-[2.6rem]";

// Do not add content-visibility here, not even for phones only: section links then
// land in the wrong place, because skipped sections have estimated heights.
export function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 border-t border-white/[0.06] py-20 first:border-t-0">
      {children}
    </section>
  );
}

/** Section header with a running number that matches the "On this page" bar. */
export function Header({
  id,
  toc,
  copy,
}: {
  id: string;
  toc: TocItem[];
  copy: { kicker: string; title: string; lead?: ReactNode };
}) {
  const n = toc.findIndex((t) => `${t.id}-heading` === id);
  return (
    <header className="max-w-3xl">
      <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300/80">
        {n >= 0 && (
          <>
            <span className="font-mono tracking-normal text-white/60">{String(n + 1).padStart(2, "0")}</span>
            <span aria-hidden="true" className="h-px w-8 bg-cyan-300/40" />
          </>
        )}
        {copy.kicker}
      </p>
      <h2 id={id} className={h2Class}>
        {copy.title}
      </h2>
      {copy.lead && <div className="mt-5 text-lg leading-relaxed text-white/65">{copy.lead}</div>}
    </header>
  );
}

/** Scrollable data table with a screen-reader caption and column headers. */
export function Table({ caption, minWidth, head, children }: { caption: string; minWidth: string; head: string[]; children: ReactNode }) {
  return (
    // Focusable, labelled scroll region so keyboard users can scroll wide tables.
    // `relative` clips sr-only text in cells; without it the page itself overflows.
    <div className="relative mt-12 overflow-x-auto rounded-2xl border border-white/10" tabIndex={0} role="region" aria-label={caption}>
      <table className={`w-full ${minWidth} border-collapse`}>
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-white/[0.03]">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className={th}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.06]">{children}</tbody>
      </table>
    </div>
  );
}

export type Row = { key: string; cells: ReactNode[] };

/**
 * Comparison table that becomes a list of labelled cards below `lg`, so nobody has to
 * scroll sideways. The first cell is the row header. Roles are explicit because
 * `display: block` removes table semantics in some browsers.
 */
export function DataTable({ caption, head, rows }: { caption: string; head: string[]; rows: Row[] }) {
  return (
    <div className="relative mt-12 lg:overflow-hidden lg:rounded-2xl lg:border lg:border-white/10">
      <table role="table" className="block w-full border-collapse lg:table">
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="hidden bg-white/[0.03] lg:table-header-group">
          <tr role="row">
            {head.map((h) => (
              <th key={h} role="columnheader" scope="col" className={th}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block space-y-3 lg:table-row-group lg:space-y-0">
          {rows.map(({ key, cells: [first, ...rest] }) => (
            <tr
              key={key}
              role="row"
              className="block rounded-2xl border border-white/10 bg-white/[0.02] p-5 lg:table-row lg:rounded-none lg:border-x-0 lg:border-t-0 lg:bg-transparent lg:p-0 lg:last:border-b-0"
            >
              <th
                role="rowheader"
                scope="row"
                className="block text-left text-base font-medium leading-relaxed text-white/90 lg:table-cell lg:px-5 lg:py-4 lg:align-top lg:text-sm"
              >
                {first}
              </th>
              {rest.map((cell, i) => (
                <td
                  key={head[i + 1]}
                  role="cell"
                  data-label={head[i + 1]}
                  className="mt-3 block text-sm leading-relaxed text-white/65 before:block before:text-xs before:text-white/60 before:content-[attr(data-label)] lg:table-cell lg:px-5 lg:py-4 lg:align-top lg:before:hidden"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** External reference: official documentation and standards bodies only. */
export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 transition-colors hover:text-white hover:decoration-cyan-200"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Comma-separated internal links, for table cells. */
export function LinkedList({ items }: { items: LinkItem[] }) {
  return (
    <>
      {items.map((t, i) => (
        <span key={t.href}>
          {i > 0 && ", "}
          <A href={t.href}>{t.label}</A>
        </span>
      ))}
    </>
  );
}

/**
 * A single contextual call to action placed mid-page, after the section that
 * usually prompts the question. It links to the page's own enquiry form.
 */
export function InlineCta({ text, label, href = "#estimate" }: { text: ReactNode; label: string; href?: string }) {
  return (
    <aside aria-label={label} className="mt-12 flex flex-col gap-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-6 sm:flex-row sm:items-center sm:justify-between md:p-7">
      <p className="max-w-2xl text-base leading-relaxed text-white/75">{text}</p>
      <a href={href} className={`${s.ctaPrimary} shrink-0 justify-center`}>
        {label}
        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
      </a>
    </aside>
  );
}

/** The supporting pages of the Software Development pillar, in pillar order. */
export const SOFTWARE_DEVELOPMENT_SERVICES: { href: string; label: string; text: string }[] = [
  {
    href: "/software-development/custom-software-development",
    label: "Custom software development",
    text: "Business software built around your workflows, users and existing systems.",
  },
  {
    href: "/software-development/enterprise-software-development",
    label: "Enterprise software development",
    text: "Systems that run across departments, with integration, single sign-on and audit trails.",
  },
  {
    href: "/software-development/saas-development",
    label: "SaaS development",
    text: "Multi-tenant subscription products with billing, onboarding and room to scale.",
  },
  {
    href: "/software-development/mvp-development",
    label: "MVP development",
    text: "A focused first release that tests your riskiest assumption with real users.",
  },
  {
    href: "/software-development/desktop-application-development",
    label: "Desktop application development",
    text: "Windows, macOS and Linux apps with offline data, hardware integration and signed updates.",
  },
  {
    href: "/software-development/software-architecture-consulting",
    label: "Software architecture consulting",
    text: "Independent architecture reviews and documented decisions with their trade-offs.",
  },
  {
    href: "/software-development/software-maintenance-support",
    label: "Software maintenance and support",
    text: "Monitoring, fixes, security and dependency updates for software already in use.",
  },
];

/** Cards linking to the other Software Development services (excludes the current page). */
export function SoftwareDevelopmentSiblings({ current }: { current: string }) {
  const items = SOFTWARE_DEVELOPMENT_SERVICES.filter((x) => x.href !== current);
  return (
    <div className="mt-6">
      <h3 className="text-lg font-medium tracking-tight">More software development services</h3>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((x) => (
          <li key={x.href}>
            <Link href={x.href} className={`${s.cardBase} group flex h-full flex-col p-5`}>
              <span className="flex items-center justify-between gap-3 font-medium text-white/90 group-hover:text-cyan-100">
                {x.label}
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-300 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="mt-2 text-sm leading-relaxed text-white/55">{x.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

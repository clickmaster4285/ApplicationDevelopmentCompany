"use client";

// Sticky "On this page" content bar for long service pages. The links are
// plain in-page anchors, so they work (and are crawlable) without JS; the
// script only highlights the section currently in view and shows progress.
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

export type TocItem = { id: string; label: string };

export function OnThisPage({ items, cta }: { items: TocItem[]; cta?: { label: string; href: string } }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
          else visible.delete(entry.target.id);
        }
        // The topmost section that is in the reading band wins.
        const first = items.find((item) => visible.has(item.id));
        if (first) setActive(first.id);
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  const index = Math.max(0, items.findIndex((item) => item.id === active));
  const progress = Math.round(((index + 1) / items.length) * 100);

  return (
    <nav aria-label="On this page" className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">On this page</p>
      <div aria-hidden="true" className="mt-3 h-0.5 w-full overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-cyan-300/80 transition-[width] duration-300" style={{ width: `${progress}%` }} />
      </div>
      <ol className="mt-4 space-y-0.5 text-sm">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`block border-l-2 py-1.5 pl-3 leading-snug transition-colors ${
                  isActive
                    ? "border-cyan-300 text-white"
                    : "border-transparent text-white/60 hover:border-white/30 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
      {cta && (
        <a
          href={cta.href}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#2563eb_0%,#0e7490_100%)] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
        >
          {cta.label}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </a>
      )}
    </nav>
  );
}

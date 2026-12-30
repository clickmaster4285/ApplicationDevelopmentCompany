"use client";

// A <details> block that is open in the HTML, so its content is there for
// desktop readers, search engines and visitors without JavaScript. On phones
// it closes after load, which keeps long articles scannable, and opens again if
// the screen becomes wider (a phone or tablet that is turned).
import { useEffect, useRef, type ReactNode } from "react";

export function PhoneCollapsible({ summary, className, children }: { summary: ReactNode; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    // Skip when the page opened at a section link: closing would move it.
    const phone = window.matchMedia("(max-width: 767px)");
    if (ref.current && !window.location.hash && phone.matches) ref.current.open = false;
    const onChange = () => {
      if (!phone.matches && ref.current) ref.current.open = true;
    };
    phone.addEventListener("change", onChange);
    return () => phone.removeEventListener("change", onChange);
  }, []);

  return (
    <details ref={ref} open className={`group/fold ${className ?? ""}`}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
        {summary}
        <span aria-hidden="true" className="shrink-0 text-cyan-200 transition-transform group-open/fold:rotate-180">▾</span>
      </summary>
      {children}
    </details>
  );
}

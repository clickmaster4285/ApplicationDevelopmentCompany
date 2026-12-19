// Reciprocal link from each industry detail page (/industries/[slug]) back to
// the Industries We Empower pillar (/industries), styled like PillarBacklink.
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** The industries covered in depth on /industries. */
const FEATURED_INDUSTRIES = [
  { label: "Healthcare", href: "/industries/healthcare/" },
  { label: "Education", href: "/industries/education/" },
  { label: "Retail", href: "/industries/retail/" },
  { label: "Logistics", href: "/industries/logistics/" },
  { label: "Finance", href: "/industries/finance/" },
  { label: "Real Estate", href: "/industries/real-estate/" },
  { label: "Manufacturing", href: "/industries/manufacturing/" },
  { label: "Professional Services", href: "/industries/professional-services/" },
  { label: "Travel", href: "/industries/travel/" },
  { label: "Startups", href: "/industries/startups/" },
];

const chip =
  "inline-flex rounded-full border border-white/10 px-4 py-2 text-sm text-white/65 transition-colors hover:border-cyan-400/40 hover:text-white";

const norm = (u: string) => u.replace(/\/+$/, "");

export function IndustriesBacklink({ currentUrl }: { currentUrl: string }) {
  const others = FEATURED_INDUSTRIES.filter((i) => norm(i.href) !== norm(currentUrl));
  return (
    <section aria-labelledby="industries-backlink-heading" className="bg-[#050505] px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl rounded-2xl border border-white/10 bg-white/[0.02] p-8 md:p-10">
        <p className="text-xs uppercase tracking-[0.3em] text-white/40">Industries we empower</p>
        <h2 id="industries-backlink-heading" className="mt-3 text-2xl font-medium tracking-tight md:text-3xl">
          <Link href="/industries" className="inline-flex items-center gap-2 transition-colors hover:text-cyan-200">
            Software solutions by industry
            <ArrowRight aria-hidden="true" className="h-5 w-5 text-cyan-300" />
          </Link>
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/55">
          See how we approach software for other sectors, or browse every industry we serve.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {others.map((i) => (
            <li key={i.href}>
              <Link href={i.href} className={chip}>
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

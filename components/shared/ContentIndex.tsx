import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type ContentIndexItem = { href: string; title: string; description: string };

/** Turns content/*.ts pages into crawlable index links (server-rendered). */
export function toContentIndexItems(
  pages: { url: string; meta: { title: string; description: string } }[],
): ContentIndexItem[] {
  return pages.map((page) => ({
    href: `/${page.url.replace(/^\/+|\/+$/g, "")}`,
    title: page.meta.title.split(" | ")[0].trim(),
    description: page.meta.description,
  }));
}

/**
 * Server-rendered list of the real pages in a section. Hub pages are client
 * components with showcase cards; this list gives every published entry a
 * plain, crawlable link from its hub.
 */
export function ContentIndex({
  eyebrow,
  heading,
  items,
}: {
  eyebrow: string;
  heading: string;
  items: ContentIndexItem[];
}) {
  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="content-index-heading"
      className="relative w-full max-w-[85vw] mx-auto px-6 pt-8 pb-16"
    >
      <span className="text-[10px] uppercase tracking-[0.4em] text-white/30">{eyebrow}</span>
      <h2
        id="content-index-heading"
        className="mt-3 mb-8 text-3xl md:text-4xl font-medium tracking-[-0.03em] text-white"
      >
        {heading}
      </h2>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group flex h-full flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-colors hover:border-white/15 hover:bg-white/[0.04]"
            >
              <span className="flex items-start justify-between gap-3">
                <span className="text-lg font-medium leading-snug text-white/85 group-hover:text-white">
                  {item.title}
                </span>
                <ChevronRight className="mt-1 h-4 w-4 flex-shrink-0 text-white/30 transition-colors group-hover:text-primary" />
              </span>
              <span className="mt-3 text-sm leading-relaxed text-white/50">{item.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

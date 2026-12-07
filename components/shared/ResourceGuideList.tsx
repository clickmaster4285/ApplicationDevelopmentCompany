import Link from "next/link";
import { ChevronRight } from "lucide-react";
import resourcesData from "@/content/resources";
import { hasPlaceholder, markdownToPlainText, normalizePageMarkdown } from "@/lib/markdown";

export type ResourceGuide = { href: string; title: string; summary: string };

const trimSlashes = (url: string) => url.replace(/^\/+|\/+$/g, "");

/** The opening summary paragraph of a guide (the bold line under its H1). */
function guideSummary(content: string, fallback: string): string {
  const body = normalizePageMarkdown(content).replace(/^\s*#[^\n]*\n+/, "");
  const first = markdownToPlainText(body.split(/\n\s*\n/)[0] ?? "");
  const summary = first && !first.startsWith("#") ? first : fallback;
  return hasPlaceholder(summary) ? "" : summary;
}

/** Guides that sit directly under a /resources/<category>/ hub. */
export function resourceGuides(hubUrl: string): ResourceGuide[] {
  const hub = trimSlashes(hubUrl);
  return resourcesData.pages
    .filter((page) => {
      const url = trimSlashes(page.url);
      return url.startsWith(`${hub}/`) && url.split("/").length === hub.split("/").length + 1;
    })
    .map((page) => ({
      href: `/${trimSlashes(page.url)}`,
      title: page.meta.title.split(" | ")[0].trim(),
      summary: guideSummary(page.content, page.meta.description),
    }))
    .sort((a, b) => a.title.localeCompare(b.title));
}

/**
 * Removes the bare "- [Guide title](/resources/<hub>/<guide>/)" list from a hub
 * page body; <ResourceGuideList> renders the same links with their summaries.
 */
export function withoutGuideLinkList(content: string, hubUrl: string): string {
  const hub = trimSlashes(hubUrl).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const line = new RegExp(`^\\s*[-*]\\s+\\[[^\\]]+\\]\\(/${hub}/[^)]+\\)\\s*$\\n?`, "gm");
  return content.replace(line, "").replace(/\n{3,}/g, "\n\n");
}

/** Server-rendered list of the guides in a resources category. */
export function ResourceGuideList({ guides, topic }: { guides: ResourceGuide[]; topic: string }) {
  if (guides.length === 0) return null;

  return (
    <section
      aria-labelledby="resource-guides-heading"
      className="relative border-t border-white/[0.04] py-16 md:py-24"
    >
      <div className="mx-auto w-[85vw] px-4 md:px-6">
        <div className="mb-10 flex items-center gap-3 md:mb-12">
          <h2
            id="resource-guides-heading"
            className="text-chrome text-xl font-medium tracking-tight md:text-2xl lg:text-3xl"
          >
            {topic}: {guides.length === 1 ? "1 guide" : `${guides.length} guides`}
          </h2>
          <div className="h-px max-w-md flex-1 bg-gradient-to-r from-white/10 to-transparent" />
        </div>

        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {guides.map((guide) => (
            <li key={guide.href}>
              <Link
                href={guide.href}
                className="group flex h-full flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 transition-colors hover:border-white/15 hover:bg-white/[0.04] md:p-6"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="text-base font-medium leading-snug text-white/85 group-hover:text-white md:text-lg">
                    {guide.title}
                  </span>
                  <ChevronRight className="mt-1 h-4 w-4 flex-shrink-0 text-white/30 transition-colors group-hover:text-primary" />
                </span>
                {guide.summary && (
                  <span className="mt-3 text-sm leading-relaxed text-white/50">{guide.summary}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

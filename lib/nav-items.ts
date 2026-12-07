// Built-in header navigation, derived from content/*.ts.
//
// Server-only: call this from a Server Component (the root layout) and pass
// the result to <Nav>. Importing "@/content" from a client component ships the
// full Markdown of every page (~4.8 MB of JS) to the browser on every route.
import { allPages } from "@/content";
import type { NavGroup } from "@/lib/cms/navigation";

/** The dropdowns only ever show this many links per group. */
const ITEMS_PER_GROUP = 8;

// Helper to get clean label from title
const getCleanLabel = (title: string) => {
  // Remove "Company | Clickmasters" or similar suffixes
  let clean = title.split(" | ")[0];

  // Remove "Industry" from the end if present (for industry pages)
  clean = clean.replace(/\s+Industry$/i, "");

  // Remove common prefixes like "Top ", "Best ", "Professional " etc.
  clean = clean.replace(/^(Top|Best|Professional|Expert|Affordable|Leading)\s+/i, "");

  // Truncate if too long, but keep meaningful names
  if (clean.length > 35) {
    clean = clean.substring(0, 35) + "...";
  }

  return clean.trim();
};

const groupItems = (key: string) =>
  (allPages[key]?.pages || [])
    .slice(0, ITEMS_PER_GROUP)
    .map((page: { url: string; meta: { title: string } }) => ({
      label: getCleanLabel(page.meta.title),
      href: page.url,
    }));

export type MainNavItem = NavGroup & { seeAll?: string };

export function getMainNav(): MainNavItem[] {
  return [
    { label: "Services", href: "/services", items: groupItems("services"), seeAll: "/services" },
    { label: "About", href: "/about", items: groupItems("about"), seeAll: "/about" },
    { label: "Solutions", href: "/solutions", items: groupItems("solutions"), seeAll: "/solutions" },
    { label: "Industries", href: "/industries", items: groupItems("industries"), seeAll: "/industries" },
    { label: "Resources", href: "/resources", items: groupItems("resources"), seeAll: "/resources" },
    { label: "Blogs", href: "/blog", items: groupItems("blogs"), seeAll: "/blog" },
    { label: "Case Studies", href: "/case-studies", items: groupItems("caseStudies"), seeAll: "/case-studies" },
    { label: "Ebooks", href: "/ebooks", items: groupItems("ebooks"), seeAll: "/ebooks" },
    { label: "Locations", href: "/locations", items: groupItems("locations"), seeAll: "/locations" },
  ];
}

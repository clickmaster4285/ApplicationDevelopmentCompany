import { allPages } from "@/content";
import contentDates from "@/lib/content-dates.json";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { SITE_URL, canonicalUrl } from "@/lib/site";
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  breadcrumbJsonLd,
  serializeJsonLd,
  type Crumb,
} from "@/lib/structured-data";

/**
 * Server-rendered JSON-LD for content-driven pages: the page entity (Service,
 * Article, CollectionPage or WebPage) plus its BreadcrumbList. Replaces the old
 * client-side `StructuredData`, so no content data ships to the browser.
 */

type PageEntityType = "Service" | "Article" | "CollectionPage" | "WebPage";

type JsonLdPage = {
  url: string;
  meta: { title: string; description: string };
  metadata?: { primaryKeyword?: string };
  /** Blog posts carry a real publish date; they are marked up as BlogPosting. */
  blog?: { publishDate?: string };
};

/** Section hubs that exist as real pages (cost and frameworks redirect to theirs). */
const HUB_LABELS: Record<string, string> = {
  about: "About",
  blogs: "Blog",
  "case-studies": "Case Studies",
  compare: "Comparisons",
  contact: "Contact",
  ebooks: "Ebooks",
  industries: "Industries",
  locations: "Locations",
  platforms: "Platforms",
  privacy: "Privacy Policy",
  process: "Process",
  resources: "Insights & Resources",
  services: "Services",
  "software-development": "Software Development",
  "web-development": "Web Development",
  "mobile-app-development": "Mobile App Development",
  "ai-data-cloud-development": "AI, Data & Cloud Development",
  "software-engineering-teams-modernization": "Software Engineering Teams & Modernization",
  "business-solutions": "Business Solutions",
  solutions: "Solutions",
  technologies: "Technologies",
  terms: "Terms of Use",
};

const normalize = (url: string) => `/${url.replace(/^\/+|\/+$/g, "")}`;

/** Visible page name: the title without the "| ClickMasters" suffix. */
export function pageName(title: string): string {
  return title.split(" | ")[0].trim();
}

let titleIndex: Map<string, string> | null = null;
function titleFor(path: string): string | undefined {
  if (!titleIndex) {
    titleIndex = new Map();
    for (const section of Object.values(allPages)) {
      for (const page of section.pages as JsonLdPage[]) {
        titleIndex.set(normalize(page.url), pageName(page.meta.title));
      }
    }
  }
  return titleIndex.get(path);
}

/** Last git change of a content entry (see scripts/generate-content-dates.mjs). */
export function contentDate(url: string): string | undefined {
  return (contentDates as Record<string, string>)[normalize(url)];
}

/**
 * Breadcrumbs built from a route's segments: Home → section hub → intermediate
 * pages that exist → this page. `name` overrides the label of the last crumb.
 */
export function routeBreadcrumbs(path: string, name?: string): Crumb[] {
  const route = normalize(path);
  const segments = route.split("/").filter(Boolean);
  const crumbs: Crumb[] = [{ name: "Home", path: "/" }];
  segments.forEach((segment, i) => {
    const prefix = `/${segments.slice(0, i + 1).join("/")}`;
    const isLast = i === segments.length - 1;
    const label =
      (isLast ? name : undefined) ??
      (i === 0 ? HUB_LABELS[segment] : undefined) ??
      titleFor(prefix) ??
      (isLast ? segment.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) : undefined);
    if (label) crumbs.push({ name: label, path: prefix });
  });
  return crumbs;
}

/** Home → section hub → intermediate pages that exist → this page. */
export function pageBreadcrumbs(page: JsonLdPage): Crumb[] {
  const path = normalize(page.url);
  const segments = path.split("/").filter(Boolean);
  const crumbs: Crumb[] = [{ name: "Home", path: "/" }];

  for (let i = 1; i < segments.length; i++) {
    const prefix = `/${segments.slice(0, i).join("/")}`;
    const name = i === 1 ? HUB_LABELS[segments[0]] : titleFor(prefix);
    if (name) crumbs.push({ name, path: prefix });
  }
  crumbs.push({ name: pageName(page.meta.title), path });
  return crumbs;
}

export function PageJsonLd({
  pageData,
  type = "Service",
}: {
  pageData: JsonLdPage;
  type?: PageEntityType;
}) {
  const url = canonicalUrl(pageData.url);
  const name = pageName(pageData.meta.title);
  const description = pageData.meta.description;
  const dateModified = contentDate(pageData.url);

  let entity: Record<string, unknown>;
  switch (type) {
    case "Article":
      entity = {
        "@type": pageData.blog ? "BlogPosting" : "Article",
        "@id": `${url}#article`,
        headline: name.slice(0, 110),
        description,
        url,
        mainEntityOfPage: url,
        image: `${SITE_URL}${DEFAULT_OG_IMAGE.url}`,
        author: {
          "@type": "Organization",
          "@id": ORGANIZATION_ID,
          name: "ClickMasters",
          url: `${SITE_URL}/`,
        },
        publisher: { "@id": ORGANIZATION_ID },
        ...(pageData.blog?.publishDate ? { datePublished: pageData.blog.publishDate } : {}),
        ...(dateModified ? { dateModified } : {}),
      };
      break;
    case "Service":
      entity = {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        description,
        url,
        provider: { "@id": ORGANIZATION_ID },
        ...(pageData.metadata?.primaryKeyword
          ? { serviceType: pageData.metadata.primaryKeyword }
          : {}),
      };
      break;
    default:
      entity = {
        "@type": type,
        "@id": `${url}#webpage`,
        name,
        description,
        url,
        publisher: { "@id": ORGANIZATION_ID },
        ...(dateModified ? { dateModified } : {}),
      };
  }

  const data = {
    "@context": "https://schema.org",
    "@graph": [entity, breadcrumbJsonLd(pageBreadcrumbs(pageData))],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

type StaticPageType = "AboutPage" | "ContactPage" | "CollectionPage" | "WebPage";

/**
 * BreadcrumbList for static pages and hubs (Home → … → this page), built from
 * the route `path` (or explicit `crumbs`). With `pageType`, the page entity
 * (AboutPage, ContactPage, CollectionPage …) is emitted in the same graph.
 */
export function BreadcrumbJsonLd({
  crumbs,
  path,
  name,
  pageType,
  description,
}: {
  crumbs?: Crumb[];
  path?: string;
  name?: string;
  pageType?: StaticPageType;
  description?: string;
}) {
  const list = path
    ? routeBreadcrumbs(path, name)
    : [{ name: "Home", path: "/" }, ...(crumbs ?? [])];
  const breadcrumb = breadcrumbJsonLd(list);
  const last = list[list.length - 1];
  const data = pageType
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": pageType,
            "@id": `${canonicalUrl(last.path)}#webpage`,
            name: last.name,
            ...(description ? { description } : {}),
            url: canonicalUrl(last.path),
            isPartOf: { "@id": WEBSITE_ID },
            publisher: { "@id": ORGANIZATION_ID },
            ...(pageType === "AboutPage" || pageType === "ContactPage"
              ? { mainEntity: { "@id": ORGANIZATION_ID } }
              : {}),
          },
          breadcrumb,
        ],
      }
    : { "@context": "https://schema.org", ...breadcrumb };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

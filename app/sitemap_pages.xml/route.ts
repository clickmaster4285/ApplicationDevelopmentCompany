import { NextResponse } from "next/server";
import aboutData from "@/content/about";
import frameworksData from "@/content/frameworks";
import { indexableDirectoryPaths } from "@/lib/location-directory";
import { contentPagePaths } from "@/lib/sitemap";

export async function GET() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://clickmastersapplicationdevelopment.com";

  // Section hubs (/blogs, /solutions, /industries, …) are listed in their own
  // section sitemap, so they are not repeated here.
  const pages = [
    "",
    "about",
    "contact",
    "process",
    // Pillar pages for the software and web development service groups.
    "software-development",
    "web-development",
    "mobile-app-development",
    "ai-data-cloud-development",
    "software-engineering-teams-modernization",
    "business-solutions",
    "privacy",
    "terms",
    // Indexable pages not covered by a section sitemap.
    ...contentPagePaths(aboutData.pages).map((path) => path.slice(1)),
    ...contentPagePaths(frameworksData.pages).map((path) => path.slice(1)),
    // Directory pages are listed only once they link to indexable city pages.
    ...indexableDirectoryPaths(),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) => `  <url>
    <loc>${baseUrl}${page ? `/${page}` : ""}</loc>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
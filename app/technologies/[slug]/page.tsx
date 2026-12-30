// app/technologies/[slug]/page.tsx
import type { Metadata } from "next";
import techData from "@/content/technologies";
import { cmsMetadataOr, renderCmsPageOrNotFound } from "@/components/cms/CmsRoute";
import {
  TechnologyPage,
  findTechnology,
  technologyMetadata,
} from "@/components/shared/TechnologyPage";
import { withEditedSeo } from "@/lib/cms/metadata";

const PREFIX = "/technologies/";

// Entries that moved under a pillar (e.g. Flutter) have their own route.
export async function generateStaticParams() {
  return techData.pages
    .filter((page) => page.url.startsWith(PREFIX))
    .map((page) => ({ slug: page.url.slice(PREFIX.length).replace(/\/+$/, "") }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const path = `${PREFIX}${slug}`;
  const pageData = findTechnology(path);

  if (!pageData) {
    return cmsMetadataOr(path, {
      title: "Technology Not Found",
      description: "The requested technology page could not be found.",
    });
  }

  return withEditedSeo(path, technologyMetadata(pageData));
}

export default async function TechPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const path = `${PREFIX}${slug}`;
  const pageData = findTechnology(path);

  if (!pageData) return renderCmsPageOrNotFound(path);

  return <TechnologyPage pageData={pageData} />;
}

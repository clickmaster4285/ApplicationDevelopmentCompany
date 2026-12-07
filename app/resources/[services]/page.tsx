// app/resources/[services]/page.tsx
import resourcesData from "@/content/resources";
import { Metadata } from "next";
import { canonicalUrl } from "@/lib/site";
import { limitSeoText, limitSeoTitle, seoTopic, DEFAULT_OG_IMAGE } from "@/lib/seo";
import {
  FAQSection,
  CTASection,
  FAQSchema,
  MainContent,
} from "@/components/shared/IndustryServicePage";
import { PageJsonLd } from "@/components/shared/PageJsonLd";
import { extractFAQs } from "@/components/shared/IndustryServicePageUtils";
import { HeroHeader } from "@/components/shared/HeroHeader";
import { RelatedPages } from "@/components/shared/RelatedPages";
import {
  ResourceGuideList,
  resourceGuides,
  withoutGuideLinkList,
} from "@/components/shared/ResourceGuideList";
import { cmsMetadataOr, renderCmsPageOrNotFound } from "@/components/cms/CmsRoute";
import { withEditedSeo } from "@/lib/cms/metadata";

// Generate static params
export async function generateStaticParams() {
  // Only generate for single-segment resources
  return resourcesData.pages
    .filter((page: any) => {
      const pathWithoutResources = page.url
        .replace(/^\/+|\/+$/g, "")
        .replace("resources/", "");
      const segments = pathWithoutResources.split("/").filter(Boolean);
      return segments.length === 1; // Only single segment URLs
    })
    .map((page: any) => {
      const pathWithoutResources = page.url
        .replace(/^\/+|\/+$/g, "")
        .replace("resources/", "");
      return {
        services: pathWithoutResources,
      };
    });
}

// Generate metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ services: string }>;
}): Promise<Metadata> {
  const { services } = await params;
  const cmsPath = `/resources/${services}`;

  const pageData = resourcesData.pages.find((page: any) => {
    const cleanUrl = page.url
      .replace(/^\/+|\/+$/g, "")
      .replace("resources/", "");
    return cleanUrl === services;
  });

  if (!pageData) {
    return cmsMetadataOr(cmsPath, {
      title: "Resource Not Found",
      description: "The requested resource page could not be found.",
    });
  }

  return withEditedSeo(cmsPath, {
    title: limitSeoTitle(pageData.meta.title),
    description: limitSeoText(pageData.meta.description, 155),
    openGraph: {
      images: [DEFAULT_OG_IMAGE],
      title: limitSeoTitle(pageData.meta.title),
      description: limitSeoText(pageData.meta.description, 155),
      url: canonicalUrl(pageData.url),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: limitSeoTitle(pageData.meta.title),
      description: limitSeoText(pageData.meta.description, 155),
    },
    alternates: {
      canonical: canonicalUrl(pageData.url),
    },
  });
}

// Main page component
export default async function ResourcesPage({
  params,
}: {
  params: Promise<{ services: string }>;
}) {
  const { services } = await params;

  // services is a string like "ai-development"
  // Find the page data
  const pageData = resourcesData.pages.find((page: any) => {
    const cleanUrl = page.url
      .replace(/^\/+|\/+$/g, "")
      .replace("resources/", "");
    return cleanUrl === services;
  });

  if (!pageData) {
    return renderCmsPageOrNotFound(`/resources/${services}`);
  }

  const faqs = extractFAQs(pageData);

  // Category hubs: show each guide with its opening summary instead of a bare
  // list of titles, so the hub explains what every guide answers.
  const guides = resourceGuides(pageData.url);
  const topic = pageData.meta.title.split(" | ")[0].replace(/\s+Resources$/i, "").trim();
  const bodyData =
    guides.length > 0
      ? { ...pageData, content: withoutGuideLinkList(pageData.content, pageData.url) }
      : pageData;

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white/20">
      <HeroHeader pageData={pageData} type="Resource" />
      <MainContent pageData={bodyData} />
      <ResourceGuideList guides={guides} topic={topic} />
      <FAQSection pageData={pageData} />
      <CTASection pageData={pageData} />
      <RelatedPages url={pageData.url} topic={seoTopic(pageData.meta.title)} />
      <PageJsonLd pageData={pageData} type="CollectionPage" />
      <FAQSchema faqs={faqs} />
    </div>
  );
}

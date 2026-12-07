// app/locations/[slug]/page.tsx
import locationData from "@/content/locations";
import { Metadata } from "next";
import { canonicalUrl } from "@/lib/site";
import { limitSeoText, limitSeoTitle, DEFAULT_OG_IMAGE } from "@/lib/seo";
import { isLocationPageIndexable } from "@/lib/location-indexing";
import {
  FAQSection,
  CTASection,
  FAQSchema,
  MainContent,
  type PageData,
} from "@/components/shared/IndustryServicePage";
import { PageJsonLd } from "@/components/shared/PageJsonLd";
import { extractFAQs } from "@/components/shared/IndustryServicePageUtils";
import { HeroHeader } from "@/components/shared/HeroHeader";
import { cmsMetadataOr, renderCmsPageOrNotFound } from "@/components/cms/CmsRoute";
import { withEditedSeo } from "@/lib/cms/metadata";

// Generate static params
export async function generateStaticParams() {
  return locationData.pages.map((page: PageData) => ({
    slug: page.url
      .replace(/^\/+|\/+$/g, "") // Remove leading/trailing slashes
      .replace("locations/", ""), // Remove the locations/ prefix
  }));
}

// Generate metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cmsPath = `/locations/${slug}`;

  const pageData = locationData.pages.find((page: PageData) => {
    const cleanUrl = page.url
      .replace(/^\/+|\/+$/g, "")
      .replace("locations/", "");
    return cleanUrl === slug;
  });

  if (!pageData) {
    return cmsMetadataOr(cmsPath, {
      title: "Location Not Found",
      description: "The requested location page could not be found.",
    });
  }

  return withEditedSeo(cmsPath, {
    title: limitSeoTitle(pageData.meta.title),
    description: limitSeoText(pageData.meta.description, 155),
    robots: isLocationPageIndexable(pageData)
      ? { index: true, follow: true }
      : { index: false, follow: true },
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
export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const pageData = locationData.pages.find((page: PageData) => {
    const cleanUrl = page.url
      .replace(/^\/+|\/+$/g, "")
      .replace("locations/", "");
    return cleanUrl === slug;
  });

  if (!pageData) {
    return renderCmsPageOrNotFound(`/locations/${slug}`);
  }

  // Extract FAQs directly from pageData
  const faqs = extractFAQs(pageData);
  const isIndexable = isLocationPageIndexable(pageData);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white/20">
      <HeroHeader pageData={pageData} type="Location" />
      <MainContent pageData={pageData} />
      {isIndexable && <FAQSection pageData={pageData} />}
      <CTASection pageData={pageData} showFaqLink={isIndexable} />
      <PageJsonLd pageData={pageData} />
      {isIndexable && <FAQSchema faqs={faqs} />}
    </div>
  );
}

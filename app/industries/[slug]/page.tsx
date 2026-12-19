// app/industries/[slug]/page.tsx
import industriesData from "@/content/industries";
import { Metadata } from "next";
import { canonicalUrl } from "@/lib/site";
import { limitSeoText, limitSeoTitle, seoTopic, DEFAULT_OG_IMAGE } from "@/lib/seo";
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
import { RelatedPages } from "@/components/shared/RelatedPages";
import { IndustriesBacklink } from "@/components/shared/IndustriesBacklink";
import { cmsMetadataOr, renderCmsPageOrNotFound } from "@/components/cms/CmsRoute";
import { withEditedSeo } from "@/lib/cms/metadata";
// Generate static params
export async function generateStaticParams() {
  return industriesData.pages.map((page: PageData) => ({
    slug: page.url
      .replace(/^\/+|\/+$/g, "") // Remove leading/trailing slashes
      .replace("industries/", ""), // Remove the industries/ prefix
  }));
}

// Generate metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cmsPath = `/industries/${slug}`;

  const pageData = industriesData.pages.find((page: PageData) => {
    const cleanUrl = page.url
      .replace(/^\/+|\/+$/g, "")
      .replace("industries/", "");
    return cleanUrl === slug;
  });

  if (!pageData) {
    return cmsMetadataOr(cmsPath, {
      title: "Industry Not Found",
      description: "The requested industry page could not be found.",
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
export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const pageData = industriesData.pages.find((page: PageData) => {
    const cleanUrl = page.url
      .replace(/^\/+|\/+$/g, "")
      .replace("industries/", "");
    return cleanUrl === slug;
  });

  if (!pageData) {
    return renderCmsPageOrNotFound(`/industries/${slug}`);
  }

  // Extract FAQs directly from pageData
  const faqs = extractFAQs(pageData);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white/20">
      <HeroHeader pageData={pageData} type="Industry" />
      <MainContent pageData={pageData} />
      <FAQSection pageData={pageData} />
      <CTASection pageData={pageData} />
      <IndustriesBacklink currentUrl={pageData.url} />
      <RelatedPages url={pageData.url} topic={seoTopic(pageData.meta.title)} />
      <PageJsonLd pageData={pageData} />
      <FAQSchema faqs={faqs} />
    </div>
  );
}

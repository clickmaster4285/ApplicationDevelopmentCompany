// app/about/[slug]/page.tsx
import aboutData from "@/content/about";
import { Metadata } from "next";
import { canonicalUrl } from "@/lib/site";
import { limitSeoText, limitSeoTitle, DEFAULT_OG_IMAGE } from "@/lib/seo";
import {
  FAQSection,
  CTASection,
  FAQSchema,
  MainContent,
} from "@/components/shared/IndustryServicePage";
import { PageJsonLd } from "@/components/shared/PageJsonLd";
import { extractFAQs } from "@/components/shared/IndustryServicePageUtils";
import { HeroHeader } from "@/components/shared/HeroHeader";
import { cmsMetadataOr, renderCmsPageOrNotFound } from "@/components/cms/CmsRoute";
import { withEditedSeo } from "@/lib/cms/metadata";
// Generate static params
export async function generateStaticParams() {
  return aboutData.pages.map((page: any) => ({
    slug: page.url
      .replace(/^\/+|\/+$/g, "") // Remove leading/trailing slashes
      .replace("about/", ""), // Remove the about/ prefix
  }));
}

// Generate metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cmsPath = `/about/${slug}`;

  const pageData = aboutData.pages.find((page: any) => {
    const cleanUrl = page.url.replace(/^\/+|\/+$/g, "").replace("about/", "");
    return cleanUrl === slug;
  });

  if (!pageData) {
    return cmsMetadataOr(cmsPath, {
      title: "Page Not Found",
      description: "The requested page could not be found.",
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
export default async function AboutPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const pageData = aboutData.pages.find((page: any) => {
    const cleanUrl = page.url.replace(/^\/+|\/+$/g, "").replace("about/", "");
    return cleanUrl === slug;
  });

  if (!pageData) {
    return renderCmsPageOrNotFound(`/about/${slug}`);
  }

  // Extract FAQs directly from pageData
  const faqs = extractFAQs(pageData);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white/20">
      <HeroHeader pageData={pageData} type="About" />
      <MainContent pageData={pageData} />
      <FAQSection pageData={pageData} />
      <CTASection pageData={pageData} />
      <PageJsonLd pageData={pageData} type="WebPage" />
      <FAQSchema faqs={faqs} />
    </div>
  );
}

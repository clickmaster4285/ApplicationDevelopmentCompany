// app/solutions/[slug]/page.tsx
import { existsSync } from "node:fs";
import path from "node:path";
import solutionData from "@/content/solutions";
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
import { cmsMetadataOr, renderCmsPageOrNotFound } from "@/components/cms/CmsRoute";
import { withEditedSeo } from "@/lib/cms/metadata";
import { pillarForService } from "@/lib/pillars";
import { PillarBacklink } from "@/components/shared/PillarPage";

// Generate static params. Solutions with their own static route
// (app/solutions/<slug>/page.tsx) are skipped: that route is what gets served,
// so prerendering the generic template for it would only produce unused HTML.
export async function generateStaticParams() {
  return solutionData.pages
    .map((page: any) =>
      page.url
        .replace(/^\/+|\/+$/g, "") // Remove leading/trailing slashes
        .replace("solutions/", ""), // Remove the solutions/ prefix
    )
    .filter((slug: string) => !existsSync(path.join(process.cwd(), "app", "solutions", slug, "page.tsx")))
    .map((slug: string) => ({ slug }));
}

// Generate metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cmsPath = `/solutions/${slug}`;

  // Match by checking if the page URL ends with the slug (with or without trailing slash)
  const pageData = solutionData.pages.find((page: any) => {
    const cleanUrl = page.url
      .replace(/^\/+|\/+$/g, "")
      .replace("solutions/", "");
    return cleanUrl === slug;
  });

  if (!pageData) {
    return cmsMetadataOr(cmsPath, {
      title: "Solution Not Found",
      description: "The requested solution page could not be found.",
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
export default async function SolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Match by checking if the page URL ends with the slug (with or without trailing slash)
  const pageData = solutionData.pages.find((page: any) => {
    const cleanUrl = page.url
      .replace(/^\/+|\/+$/g, "")
      .replace("solutions/", "");
    return cleanUrl === slug;
  });

  if (!pageData) {
    return renderCmsPageOrNotFound(`/solutions/${slug}`);
  }

  // Extract FAQs from pageData
  const faqs = extractFAQs(pageData);
  // Solutions that support a pillar (e.g. AI automation -> /ai-data-cloud-development) link back up to it.
  const pillar = pillarForService(pageData.url);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white/20">
      <HeroHeader pageData={pageData} type="Solution" />
      <MainContent pageData={pageData} />
      <FAQSection pageData={pageData} />
      <CTASection pageData={pageData} />
      {pillar && <PillarBacklink pillar={pillar} currentUrl={pageData.url} />}
      <RelatedPages url={pageData.url} topic={seoTopic(pageData.meta.title)} />
      <PageJsonLd pageData={pageData} />
      <FAQSchema faqs={faqs} />
    </div>
  );
}

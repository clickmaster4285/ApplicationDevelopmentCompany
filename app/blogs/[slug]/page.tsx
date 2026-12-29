// app/blogs/[slug]/page.tsx
import { existsSync } from "node:fs";
import path from "node:path";
import blogsData from "@/content/blogs";
import { ContentIndex, toContentIndexItems } from "@/components/shared/ContentIndex";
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
import { cmsMetadataOr, renderCmsPageOrNotFound } from "@/components/cms/CmsRoute";
import { withEditedSeo } from "@/lib/cms/metadata";
// Generate static params. Posts with their own static route
// (app/blogs/<slug>/page.tsx, e.g. long-form articles with a dedicated
// component) are skipped: that route is what gets served, so prerendering the
// generic template for the same path would only produce unused HTML.
export async function generateStaticParams() {
  return blogsData.pages
    .map((page: any) =>
      page.url
        .replace(/^\/+|\/+$/g, "") // Remove leading/trailing slashes
        .replace("blogs/", ""), // Remove the blogs/ prefix
    )
    .filter((slug: string) => !existsSync(path.join(process.cwd(), "app", "blogs", slug, "page.tsx")))
    .map((slug: string) => ({ slug }));
}

// Generate metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cmsPath = `/blogs/${slug}`;

  const pageData = blogsData.pages.find((page: any) => {
    const cleanUrl = page.url.replace(/^\/+|\/+$/g, "").replace("blogs/", "");
    return cleanUrl === slug;
  });

  if (!pageData) {
    return cmsMetadataOr(cmsPath, {
      title: "Blog Post Not Found",
      description: "The requested blog post could not be found.",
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
      type: "article",
      publishedTime: pageData.blog.publishDate,
      authors: [pageData.blog.author],
      tags: pageData.blog.tags,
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
export default async function BlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const pageData = blogsData.pages.find((page: any) => {
    const cleanUrl = page.url.replace(/^\/+|\/+$/g, "").replace("blogs/", "");
    return cleanUrl === slug;
  });

  if (!pageData) {
    return renderCmsPageOrNotFound(`/blogs/${slug}`);
  }

  // Extract FAQs directly from pageData
  const faqs = extractFAQs(pageData);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white/20">
      <HeroHeader pageData={pageData} type="Blog" />
      <MainContent pageData={pageData} />
      <FAQSection pageData={pageData} />
      <CTASection pageData={pageData} />
      <ContentIndex
        eyebrow="— Keep reading"
        heading={`More Articles Like ${seoTopic(pageData.meta.title)}`}
        items={toContentIndexItems(
          blogsData.pages.filter((page) => page.url !== pageData.url),
        )}
      />
      <PageJsonLd pageData={pageData} type="Article" />
      <FAQSchema faqs={faqs} />
    </div>
  );
}

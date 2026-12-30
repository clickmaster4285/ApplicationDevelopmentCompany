import type { Metadata } from "next";
import technologiesData from "@/content/technologies";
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
import { pillarForService } from "@/lib/pillars";
import { PillarBacklink } from "@/components/shared/PillarPage";

// Renders a content/technologies.ts entry. Shared by /technologies/[slug] and
// by entries that live under a pillar (e.g. Flutter).
type TechnologyEntry = (typeof technologiesData.pages)[number];

const normalize = (url: string) => `/${url.replace(/^\/+|\/+$/g, "")}`;

export function findTechnology(path: string): TechnologyEntry | undefined {
  return technologiesData.pages.find((page) => normalize(page.url) === normalize(path));
}

export function technologyMetadata(pageData: TechnologyEntry): Metadata {
  const title = limitSeoTitle(pageData.meta.title);
  const description = limitSeoText(pageData.meta.description, 155);
  const url = canonicalUrl(pageData.url);
  return {
    title,
    description,
    openGraph: { images: [DEFAULT_OG_IMAGE], title, description, url, type: "website" },
    twitter: { card: "summary_large_image", title, description },
    alternates: { canonical: url },
  };
}

export function TechnologyPage({ pageData }: { pageData: TechnologyEntry }) {
  // Technologies that support a pillar (e.g. Flutter -> /mobile-app-development) link back up to it.
  const pillar = pillarForService(pageData.url);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white/20">
      <HeroHeader pageData={pageData} type="Technology" />
      <MainContent pageData={pageData} />
      <FAQSection pageData={pageData} />
      <CTASection pageData={pageData} />
      {pillar && <PillarBacklink pillar={pillar} currentUrl={pageData.url} />}
      <RelatedPages url={pageData.url} topic={seoTopic(pageData.meta.title)} />
      <PageJsonLd pageData={pageData} />
      <FAQSchema faqs={extractFAQs(pageData)} />
    </div>
  );
}

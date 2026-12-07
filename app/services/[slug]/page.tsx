// app/services/[slug]/page.tsx
import {
  servicesData,
  getServicesByUrl,
  type PageData as ServicePageData,
} from "../../../content/services";
import { Metadata } from "next";
import { canonicalUrl } from "@/lib/site";
import { limitSeoText, limitSeoTitle, seoTopic, DEFAULT_OG_IMAGE } from "@/lib/seo";
import {
  FAQSection,
  CTASection,
  RelatedServices,
  type RelatedServiceCard,
  FAQSchema,
  MainContent,
} from "@/components/shared/IndustryServicePage";
import {
  BreadcrumbJsonLd,
  PageJsonLd,
  pageBreadcrumbs,
} from "@/components/shared/PageJsonLd";
import { extractFAQs } from "@/components/shared/IndustryServicePageUtils";
import { HeroHeader } from "@/components/shared/HeroHeader";
import { RelatedPages } from "@/components/shared/RelatedPages";
import CustomApplicationDevelopment from "@/components/landingPage/CustomApplicationDevelopment";
import DesktopApplicationDevelopment from "@/components/landingPage/DesktopApplicationDevelopment";
import IoTDevelopment from "@/components/landingPage/IoTDevelopment";
import EmbeddedSoftwareDevelopment from "@/components/landingPage/EmbeddedSoftwareDevelopment";
import ARVRDevelopment from "@/components/landingPage/ARVRDevelopment";
import BlockchainDevelopment from "@/components/landingPage/BlockchainDevelopment";
import { cmsMetadataOr, renderCmsPageOrNotFound } from "@/components/cms/CmsRoute";
import { withEditedSeo } from "@/lib/cms/metadata";

// Server-side trim (IndustryServicePage is a client module, so this can't live there).
function toRelatedServiceCard(page: RelatedServiceCard): RelatedServiceCard {
  return {
    url: page.url,
    meta: { title: page.meta.title, description: page.meta.description },
    metadata: { primaryKeyword: page.metadata.primaryKeyword },
  };
}

export async function generateStaticParams() {
  return servicesData.pages.map((page) => ({
    slug: page.url.replace(/^\/+|\/+$/g, "").replace(/^services\//, ""),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cmsPath = `/services/${slug}`;
  const pageData = getServicesByUrl(`/services/${slug}/`);

  if (!pageData) {
    return cmsMetadataOr(cmsPath, {
      title: "Service Not Found",
      description: "The requested service page could not be found.",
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

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pageData = getServicesByUrl(`/services/${slug}/`);

  if (!pageData) {
    return renderCmsPageOrNotFound(`/services/${slug}`);
  }

  const siblingServices = pageData.related.siblings
    .map((url) => getServicesByUrl(url))
    .filter(
      (data): data is ServicePageData => data !== undefined && data !== null,
    );

  // Fix: Handle undefined by converting to null
  const parentService = pageData.related.parent
    ? getServicesByUrl(pageData.related.parent) || null
    : null;

  const faqs = extractFAQs(pageData);
  // Custom landing pages below carry their own Service schema; add only the trail.
  const breadcrumbs = <BreadcrumbJsonLd crumbs={pageBreadcrumbs(pageData).slice(1)} />;

  if (slug === "custom-application-development") {
    return (
      <>
        {breadcrumbs}
        <CustomApplicationDevelopment />
      </>
    );
  }

  if (slug === "desktop-application-development") {
    return (
      <>
        {breadcrumbs}
        <DesktopApplicationDevelopment />
      </>
    );
  }

  if (slug === "iot-development") {
    return (
      <>
        {breadcrumbs}
        <IoTDevelopment />
      </>
    );
  }

  if (slug === "embedded-software-development") {
    return (
      <>
        {breadcrumbs}
        <EmbeddedSoftwareDevelopment />
      </>
    );
  }

  if (slug === "ar-vr-development") {
    return (
      <>
        {breadcrumbs}
        <ARVRDevelopment />
      </>
    );
  }

  if (slug === "blockchain-development") {
    return (
      <>
        {breadcrumbs}
        <BlockchainDevelopment />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white/20">
      <HeroHeader
        pageData={pageData}
        type="Service"
        useContactForm={slug === "web-application-development"}
      />
      <MainContent pageData={pageData} />
      <FAQSection pageData={pageData} />
      <CTASection pageData={pageData} />
      {/* Pass only what the cards show; full sibling pages (with their
          article text) would be serialized into this page's HTML. */}
      <RelatedServices
        siblingServices={siblingServices.map(toRelatedServiceCard)}
        parentService={parentService && toRelatedServiceCard(parentService)}
      />
      <RelatedPages url={pageData.url} topic={seoTopic(pageData.meta.title)} />
      <PageJsonLd pageData={pageData} />
      <FAQSchema faqs={faqs} />
    </div>
  );
}

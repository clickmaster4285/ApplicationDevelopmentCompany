import { SITE_URL, canonicalUrl } from "@/lib/site";

/**
 * Site-wide schema.org entities.
 *
 * Only facts that are already published on the site are used here (name,
 * site URL, logo, the sales email and the phone numbers shown in
 * the footer and on /contact). No street address, ratings, reviews or social
 * profiles are included because none are published or verified.
 *
 * The Organization is emitted once per page from the root layout; every other
 * entity references it as `{ "@id": ORGANIZATION_ID }`. No `sameAs` is set
 * because no verified social profiles are published.
 */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const SALES_EMAIL = "sales@clickmastersapplicationdevelopment.com";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "ClickMasters",
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/logo-app.webp`,
      width: 736,
      height: 755,
    },
    description:
      "ClickMasters is an application development company in the USA building custom web, mobile and business applications for startups, growing businesses and enterprises.",
    email: SALES_EMAIL,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: SALES_EMAIL,
        telephone: "+1-325-202-4074",
        availableLanguage: "English",
      },
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: SALES_EMAIL,
        telephone: "+44-7988-576086",
        availableLanguage: "English",
      },
    ],
  };
}

export type FaqItem = { question: string; answer: string };

/** The WebSite node, so pages that reference WEBSITE_ID can include it in their own graph. */
export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "ClickMasters Application Development",
    url: `${SITE_URL}/`,
    inLanguage: "en",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

/** WebSite + the homepage FAQ (the questions rendered by components/landingPage/FAQ). */
export function homepageJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteJsonLd(),
      faqPageJsonLd(faqs, `${SITE_URL}/`),
    ],
  };
}

export function faqPageJsonLd(faqs: FaqItem[], pageUrl: string) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: canonicalUrl(crumb.path),
    })),
  };
}


/** Serialise JSON-LD for a <script> tag, escaping "<" as Next.js recommends. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

import { SITE_URL } from "@/lib/site";

/**
 * Site-wide schema.org entities.
 *
 * Only facts that are already published on the site are used here (name,
 * site URL, logo, the sales email and the phone numbers shown in
 * the footer and on /contact). No street address, ratings, reviews or social
 * profiles are included because none are published or verified.
 *
 * Other pages (e.g. /services, service landing pages) already reference the
 * organization as `provider: { "@id": ORGANIZATION_ID }`; this is the single
 * place that entity is defined, so it must only be emitted once (homepage).
 */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const SALES_EMAIL = "sales@clickmastersapplicationdevelopment.com";

export function homepageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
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
          "ClickMasters is an application development company building custom web, mobile and business applications for startups, growing businesses and enterprises.",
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
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: "ClickMasters Application Development",
        url: `${SITE_URL}/`,
        inLanguage: "en",
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}

/** Serialise JSON-LD for a <script> tag, escaping "<" as Next.js recommends. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

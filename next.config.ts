import type { NextConfig } from "next";

// ERP CMS origin (optional) — allowed as a form target for CMS contact /
// newsletter sections. The browser never fetches the ERP directly (edits go
// through /api/cms/page-edits), so connect-src is unchanged.
const cmsOrigin = (() => {
  try {
    return process.env.CMS_API_URL ? new URL(process.env.CMS_API_URL).origin : "";
  } catch {
    return "";
  }
})();

const contentSecurityPolicy = [
  "default-src 'self'",
  // Microsoft Clarity is loaded through Google Tag Manager.
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://www.google.com https://www.gstatic.com https://www.clarity.ms https://*.clarity.ms",
  // Google Fonts may be loaded by tags injected through Google Tag Manager.
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com",
  // GTM tags: Clarity collection, Google consent/conversion pings (ccm/collect).
  "connect-src 'self' https://www.google-analytics.com https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://stats.g.doubleclick.net https://*.clarity.ms https://www.google.com https://*.doubleclick.net",
  // YouTube / Vimeo embeds are used by CMS video sections.
  "frame-src https://www.googletagmanager.com https://td.doubleclick.net https://www.youtube-nocookie.com https://www.youtube.com https://player.vimeo.com",
  "media-src 'self' https:",
  "object-src 'none'",
  "base-uri 'self'",
  `form-action 'self'${cmsOrigin ? ` ${cmsOrigin}` : ""}`,
  "frame-ancestors 'self'",
].join("; ");

const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    const headers =
      process.env.NODE_ENV === "production"
        ? securityHeaders
        : securityHeaders.filter(
            (header) => header.key !== "Strict-Transport-Security",
          );

    return [
      {
        source: "/:path*",
        headers,
      },
      {
        source: "/",
        headers,
      },
    ];
  },
  async redirects() {
    return [
      // Legacy JPEG/PNG images were converted to WebP. Redirect old URLs
      // (still referenced by cached HTML, crawlers and image search).
      {
        source:
          "/images/:name(api|application|atelier|fintech|health|mobile|p1|p2|p3|p4|p5|saas|sapien|ui-ux|web|whyUs1|whyUs2|whyUs3|whyUs4|whyUs5|whyUs6).jpeg",
        destination: "/images/:name.webp",
        permanent: true,
      },
      // The Insights & Resources hub lives at /resources (the URL already in
      // the menu and sitemap); /insights is a friendly alias for it.
      {
        source: "/insights",
        destination: "/resources",
        permanent: true,
      },
      // Duplicate of the /compare hub (same list of comparisons, thin on its
      // own). The hub is the canonical page.
      {
        source: "/compare/technology-comparisons",
        destination: "/compare",
        permanent: true,
      },
      // Section paths without an index page of their own: send them to the
      // page that serves as their hub instead of a 404.
      {
        source: "/cost",
        destination: "/resources/software-cost-guides",
        permanent: true,
      },
      {
        source: "/frameworks",
        destination: "/frameworks/build-vs-buy",
        permanent: true,
      },
      // Misspelled ebook URLs from an earlier release.
      {
        source: "/eboos",
        destination: "/ebooks",
        permanent: true,
      },
      {
        source: "/eboos/:slug*",
        destination: "/ebooks/:slug*",
        permanent: true,
      },
      {
        source: "/security",
        destination: "/about/security",
        permanent: true,
      },
      // Custom software development moved under the Software Development
      // pillar (Dec 2026). 301 as requested for the migration; query strings
      // pass through automatically. The www rule comes first so a www request
      // for the old URL reaches the final apex URL in one hop, not two.
      {
        source: "/services/custom-software-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/software-development/custom-software-development",
        statusCode: 301,
      },
      {
        source: "/services/custom-software-development",
        destination: "/software-development/custom-software-development",
        statusCode: 301,
      },
      // Enterprise software development moved under the same pillar (Dec 2026).
      // Same pattern: www rule first so www requests reach the apex in one hop.
      {
        source: "/services/enterprise-software-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/software-development/enterprise-software-development",
        statusCode: 301,
      },
      {
        source: "/services/enterprise-software-development",
        destination: "/software-development/enterprise-software-development",
        statusCode: 301,
      },
      // SaaS development moved under the same pillar (Dec 2026). Same pattern.
      {
        source: "/services/saas-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/software-development/saas-development",
        statusCode: 301,
      },
      {
        source: "/services/saas-development",
        destination: "/software-development/saas-development",
        statusCode: 301,
      },
      // MVP development moved under the same pillar (Dec 2026). Same pattern.
      {
        source: "/services/mvp-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/software-development/mvp-development",
        statusCode: 301,
      },
      {
        source: "/services/mvp-development",
        destination: "/software-development/mvp-development",
        statusCode: 301,
      },
      // Desktop application development moved under the same pillar (Dec 2026).
      {
        source: "/services/desktop-application-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/software-development/desktop-application-development",
        statusCode: 301,
      },
      {
        source: "/services/desktop-application-development",
        destination: "/software-development/desktop-application-development",
        statusCode: 301,
      },
      // Software architecture consulting moved under the same pillar (Dec 2026).
      {
        source: "/services/software-architecture-consulting",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/software-development/software-architecture-consulting",
        statusCode: 301,
      },
      {
        source: "/services/software-architecture-consulting",
        destination: "/software-development/software-architecture-consulting",
        statusCode: 301,
      },
      // Software maintenance and support moved under the same pillar (Dec 2026).
      {
        source: "/services/software-maintenance-support",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/software-development/software-maintenance-support",
        statusCode: 301,
      },
      {
        source: "/services/software-maintenance-support",
        destination: "/software-development/software-maintenance-support",
        statusCode: 301,
      },
      // Web application development moved under the Web Development pillar
      // (Dec 2026). Same pattern: www rule first, one hop to the apex URL.
      {
        source: "/services/web-application-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/web-development/web-application-development",
        statusCode: 301,
      },
      {
        source: "/services/web-application-development",
        destination: "/web-development/web-application-development",
        statusCode: 301,
      },
      // Frontend development moved under the Web Development pillar (Dec 2026).
      {
        source: "/services/frontend-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/web-development/frontend-development",
        statusCode: 301,
      },
      {
        source: "/services/frontend-development",
        destination: "/web-development/frontend-development",
        statusCode: 301,
      },
      // Backend development moved under the Web Development pillar (Dec 2026).
      {
        source: "/services/backend-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/web-development/backend-development",
        statusCode: 301,
      },
      {
        source: "/services/backend-development",
        destination: "/web-development/backend-development",
        statusCode: 301,
      },
      {
        source: "/services/full-stack-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/web-development/full-stack-development",
        statusCode: 301,
      },
      {
        source: "/services/full-stack-development",
        destination: "/web-development/full-stack-development",
        statusCode: 301,
      },
      // Enterprise application development became enterprise web development (Dec 2026).
      {
        source: "/services/enterprise-application-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/web-development/enterprise-web-development",
        statusCode: 301,
      },
      {
        source: "/services/enterprise-application-development",
        destination: "/web-development/enterprise-web-development",
        statusCode: 301,
      },
      // API development moved under the Web Development pillar (Dec 2026).
      {
        source: "/services/api-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/web-development/api-development",
        statusCode: 301,
      },
      {
        source: "/services/api-development",
        destination: "/web-development/api-development",
        statusCode: 301,
      },
      // The old "Web Development" service page became Custom Web Development
      // under the same pillar (Dec 2026). /web-development stays the overview.
      {
        source: "/services/web-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/web-development/custom-web-development",
        statusCode: 301,
      },
      {
        source: "/services/web-development",
        destination: "/web-development/custom-web-development",
        statusCode: 301,
      },
      // E-commerce development moved under the Web Development pillar (Dec 2026).
      {
        source: "/services/ecommerce-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/web-development/ecommerce-development",
        statusCode: 301,
      },
      {
        source: "/services/ecommerce-development",
        destination: "/web-development/ecommerce-development",
        statusCode: 301,
      },
      // Mobile app development moved under its pillar (Dec 2026).
      // /mobile-app-development stays the overview.
      {
        source: "/services/mobile-app-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/mobile-app-development/mobile-development",
        statusCode: 301,
      },
      {
        source: "/services/mobile-app-development",
        destination: "/mobile-app-development/mobile-development",
        statusCode: 301,
      },
      // iOS app development moved under the Mobile App Development pillar (Dec 2026).
      {
        source: "/services/ios-app-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/mobile-app-development/ios-development",
        statusCode: 301,
      },
      {
        source: "/services/ios-app-development",
        destination: "/mobile-app-development/ios-development",
        statusCode: 301,
      },
      // Short-lived earlier path of the iOS page (Dec 2026).
      {
        source: "/ios-app-development/ios-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/mobile-app-development/ios-development",
        statusCode: 301,
      },
      {
        source: "/ios-app-development/ios-development",
        destination: "/mobile-app-development/ios-development",
        statusCode: 301,
      },
      // Android app development moved under the Mobile App Development pillar (Dec 2026).
      {
        source: "/services/android-app-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/mobile-app-development/android-development",
        statusCode: 301,
      },
      {
        source: "/services/android-app-development",
        destination: "/mobile-app-development/android-development",
        statusCode: 301,
      },
      // Short-lived earlier path of the Android page (Dec 2026).
      {
        source: "/android-app-development/android-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/mobile-app-development/android-development",
        statusCode: 301,
      },
      {
        source: "/android-app-development/android-development",
        destination: "/mobile-app-development/android-development",
        statusCode: 301,
      },
      // Cross-platform app development moved under the Mobile App Development pillar (Dec 2026).
      {
        source: "/services/cross-platform-app-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/mobile-app-development/cross-platform-development",
        statusCode: 301,
      },
      {
        source: "/services/cross-platform-app-development",
        destination: "/mobile-app-development/cross-platform-development",
        statusCode: 301,
      },
      // Short-lived earlier path of the cross-platform page (Dec 2026).
      {
        source: "/cross-platform-app-development/cross-platform-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/mobile-app-development/cross-platform-development",
        statusCode: 301,
      },
      {
        source: "/cross-platform-app-development/cross-platform-development",
        destination: "/mobile-app-development/cross-platform-development",
        statusCode: 301,
      },
      // Flutter moved under the Mobile App Development pillar (Dec 2026).
      {
        source: "/technologies/flutter",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/mobile-app-development/flutter-app-development",
        statusCode: 301,
      },
      {
        source: "/technologies/flutter",
        destination: "/mobile-app-development/flutter-app-development",
        statusCode: 301,
      },
      // React Native moved under the Mobile App Development pillar (Dec 2026).
      {
        source: "/technologies/react-native",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/mobile-app-development/react-native",
        statusCode: 301,
      },
      {
        source: "/technologies/react-native",
        destination: "/mobile-app-development/react-native",
        statusCode: 301,
      },
      // IoT development moved under the Mobile App Development pillar (Dec 2026).
      {
        source: "/services/iot-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/mobile-app-development/iot-development",
        statusCode: 301,
      },
      {
        source: "/services/iot-development",
        destination: "/mobile-app-development/iot-development",
        statusCode: 301,
      },
      // Embedded software moved under the Mobile App Development pillar (Dec 2026).
      {
        source: "/services/embedded-software-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/mobile-app-development/embedded-software-development",
        statusCode: 301,
      },
      {
        source: "/services/embedded-software-development",
        destination: "/mobile-app-development/embedded-software-development",
        statusCode: 301,
      },
      // AR/VR moved under the Mobile App Development pillar (Dec 2026).
      {
        source: "/services/ar-vr-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/mobile-app-development/ar-vr-development",
        statusCode: 301,
      },
      {
        source: "/services/ar-vr-development",
        destination: "/mobile-app-development/ar-vr-development",
        statusCode: 301,
      },
      // AI agent development moved under the AI, Data & Cloud pillar (Jan 2027).
      {
        source: "/services/ai-agent-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/ai-data-cloud-development/ai-agent-development",
        statusCode: 301,
      },
      {
        source: "/services/ai-agent-development",
        destination: "/ai-data-cloud-development/ai-agent-development",
        statusCode: 301,
      },
      // Generative AI development moved under the AI, Data & Cloud pillar (Jan 2027).
      {
        source: "/services/generative-ai-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/ai-data-cloud-development/generative-ai-development",
        statusCode: 301,
      },
      {
        source: "/services/generative-ai-development",
        destination: "/ai-data-cloud-development/generative-ai-development",
        statusCode: 301,
      },
      // The blog moved from /blog to /blogs (Dec 2026). Same pattern.
      {
        source: "/blog",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination: "https://clickmastersapplicationdevelopment.com/blogs",
        statusCode: 301,
      },
      {
        source: "/blog",
        destination: "/blogs",
        statusCode: 301,
      },
      {
        source: "/blog/:path+",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination: "https://clickmastersapplicationdevelopment.com/blogs/:path+",
        statusCode: 301,
      },
      {
        source: "/blog/:path+",
        destination: "/blogs/:path+",
        statusCode: 301,
      },
      // Machine learning development moved under the AI, Data & Cloud pillar (Jan 2027).
      {
        source: "/services/machine-learning-development",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/ai-data-cloud-development/machine-learning-development",
        statusCode: 301,
      },
      {
        source: "/services/machine-learning-development",
        destination: "/ai-data-cloud-development/machine-learning-development",
        statusCode: 301,
      },
      // Data engineering moved under the AI, Data & Cloud pillar (Jan 2027).
      {
        source: "/services/data-engineering",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/ai-data-cloud-development/data-engineering",
        statusCode: 301,
      },
      {
        source: "/services/data-engineering",
        destination: "/ai-data-cloud-development/data-engineering",
        statusCode: 301,
      },
      // Business process automation was replaced by AI automation development
      // under the AI, Data & Cloud pillar (Jan 2027).
      {
        source: "/solutions/business-process-automation",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/ai-data-cloud-development/ai-automation-development",
        statusCode: 301,
      },
      {
        source: "/solutions/business-process-automation",
        destination: "/ai-data-cloud-development/ai-automation-development",
        statusCode: 301,
      },
      // Data analytics moved under the AI, Data & Cloud pillar (Jan 2027).
      {
        source: "/services/data-analytics",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/ai-data-cloud-development/data-analytics",
        statusCode: 301,
      },
      {
        source: "/services/data-analytics",
        destination: "/ai-data-cloud-development/data-analytics",
        statusCode: 301,
      },
      // Cloud migration moved under the AI, Data & Cloud pillar (Jan 2027).
      {
        source: "/services/cloud-migration",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/ai-data-cloud-development/cloud-migration",
        statusCode: 301,
      },
      {
        source: "/services/cloud-migration",
        destination: "/ai-data-cloud-development/cloud-migration",
        statusCode: 301,
      },
      // DevOps services moved under the AI, Data & Cloud pillar (Jan 2027).
      {
        source: "/services/devops-services",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination:
          "https://clickmastersapplicationdevelopment.com/ai-data-cloud-development/devops-services",
        statusCode: 301,
      },
      {
        source: "/services/devops-services",
        destination: "/ai-data-cloud-development/devops-services",
        statusCode: 301,
      },
      // Note: the old URLs with a trailing slash (e.g.
      // /services/custom-software-development/) first
      // gets Next's built-in slash-strip 308, which runs before these rules,
      // so it takes two hops. A one-hop rule for it has to live in nginx; see
      // docs/SEO-CUSTOM-SOFTWARE-DEVELOPMENT-2026-12.md.
      {
        source: "/images/logo-app.png",
        destination: "/images/logo-app.webp",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination: "https://clickmastersapplicationdevelopment.com/:path*",
        permanent: true,
      },
      {
        source: "/",
        has: [
          {
            type: "host",
            value: "www.clickmastersapplicationdevelopment.com",
          },
        ],
        destination: "https://clickmastersapplicationdevelopment.com/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

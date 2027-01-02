import { Metadata } from "next";
import { SingleH2Scope } from "@/components/landingPage/heading-level";
import { canonicalUrl } from "@/lib/site";

import { Hero } from "@/components/landingPage/Hero";
import { Marquee } from "@/components/landingPage/Marquee";
import { Services } from "@/components/landingPage/Services";
import { Projects } from "@/components/landingPage/Projects";
import { WhyUs } from "@/components/landingPage/WhyUs";
import { Stack } from "@/components/landingPage/Stack";
import { Stats } from "@/components/landingPage/Stats";
import { FAQ } from "@/components/landingPage/FAQ";
import { CTA } from "@/components/landingPage/CTA";
import { Cursor } from "@/components/landingPage/Cursor";
import { SmoothScroll } from "@/components/landingPage/SmoothScroll";
import { About } from "@/components/landingPage/AboutUs";
import SpiralGallery from "@/components/landingPage/SpiralGallery";
import { ShuffleCards } from "@/components/landingPage/Testimonial";
import { AudienceSection } from "@/components/landingPage/AudienceSection";
import { IndustrySection } from "@/components/landingPage/IndustrySection";
import { CostTimelineSection } from "@/components/landingPage/CostTimelineSection";
import { SecuritySection } from "@/components/landingPage/SecuritySection";
import { USALocationSection } from "@/components/landingPage/USALocationSection";
import { PostLaunchSection } from "@/components/landingPage/PostLaunchSection";
import { withEditedSeo } from "@/lib/cms/metadata";
import { homepageJsonLd, serializeJsonLd } from "@/lib/structured-data";
import { HOME_FAQS } from "@/lib/home-faqs";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

const baseMetadata: Metadata = {
  title: "Application development company USA - Clickmasters",
  description:
    "ClickMasters is a US application development company building digital products, improving business systems, and supporting growth.",

  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "Application development company USA - Clickmasters",
    description:
      "ClickMasters is a US application development company building digital products, improving business systems, and supporting growth.",
    type: "website",
    url: canonicalUrl("/"),
  },

  twitter: {
    card: "summary_large_image",
    title: "Application development company USA - Clickmasters",
    description:
      "ClickMasters is a US application development company building digital products, improving business systems, and supporting growth.",
  },
  alternates: {
    canonical: canonicalUrl("/"),
  },
};

// WebPage structured data for the homepage (name, description, URL and
// publisher are the facts already shown on this page).
const webPageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: "Application Development Company That Turns Ideas Into Results.",
      description:
        "ClickMasters is a US application development company building digital products, improving business systems, and supporting growth.",
      url: "https://clickmastersapplicationdevelopment.com/",
      publisher: {
        "@type": "Organization",
        name: "Clickmasters",
        url: "https://clickmastersapplicationdevelopment.com/",
      },
    },
  ],
};

export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo("/", baseMetadata);
}

export default function HomePage() {
  return (
    <main className="relative bg-[#050505] text-white antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            homepageJsonLd(HOME_FAQS.map((f) => ({ question: f.q, answer: f.a }))),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(webPageJsonLd) }}
      />
      <SingleH2Scope>
      <SmoothScroll />
      <Cursor />

      
      <Hero />

      <Marquee />
      <About />
      <Services />

      {/* Process — From Idea to Launch */}
      <SpiralGallery />

      <WhyUs />

      {/* Custom Applications for Startups, Businesses, and Enterprises */}
      <AudienceSection />

      <Stack />

      {/* Application Development for Your Industry */}
      <IndustrySection />

      {/* Our Application Development Work */}
      <Projects />

      {/* Cost & Timeline */}
      <CostTimelineSection />

      <Stats />

      {/* Secure, Scalable, and Integration-Ready Applications */}
      <SecuritySection />

      {/* Application Development Company in USA */}
      <USALocationSection />

      {/* Post-Launch Application Support */}
      <PostLaunchSection />

      {/* <Tunnel /> */}

      <ShuffleCards />

      <FAQ />
      <CTA />
      </SingleH2Scope>
    </main>
  );
}

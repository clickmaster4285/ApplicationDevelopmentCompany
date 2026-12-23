import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import { SAAS_PATH, SaasDevelopmentPage, saasDevelopmentMetadata } from "@/components/services/SaasDevelopmentPage";

// Moved from the old services URL (301 in next.config.ts).
// A static route, so it takes precedence over the CMS catch-all.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(SAAS_PATH, saasDevelopmentMetadata);
}

export default function Page() {
  return <SaasDevelopmentPage />;
}

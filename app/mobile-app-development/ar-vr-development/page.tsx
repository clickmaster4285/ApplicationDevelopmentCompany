import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import { AR_VR_DEVELOPMENT_PATH, ArVrDevelopmentPage, arVrDevelopmentMetadata } from "@/components/services/ArVrDevelopmentPage";

// Moved from /services/ar-vr-development (301 in next.config.ts).
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(AR_VR_DEVELOPMENT_PATH, arVrDevelopmentMetadata);
}

export default function Page() {
  return <ArVrDevelopmentPage />;
}

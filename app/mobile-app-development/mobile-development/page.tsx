import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  MOBILE_DEVELOPMENT_PATH,
  MobileDevelopmentPage,
  mobileDevelopmentMetadata,
} from "@/components/services/MobileDevelopmentPage";

// Moved from /services/mobile-app-development (301 in next.config.ts).
// A static route under the Mobile App Development pillar.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(MOBILE_DEVELOPMENT_PATH, mobileDevelopmentMetadata);
}

export default function Page() {
  return <MobileDevelopmentPage />;
}

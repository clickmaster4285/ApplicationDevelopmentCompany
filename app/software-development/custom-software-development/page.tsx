import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  CUSTOM_SOFTWARE_PATH,
  CustomSoftwareDevelopmentPage,
  customSoftwareDevelopmentMetadata,
} from "@/components/services/CustomSoftwareDevelopmentPage";

// Moved from /services/custom-software-development (301 in next.config.ts).
// A static route, so it takes precedence over the CMS catch-all.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(CUSTOM_SOFTWARE_PATH, customSoftwareDevelopmentMetadata);
}

export default function Page() {
  return <CustomSoftwareDevelopmentPage />;
}

import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  CROSS_PLATFORM_DEVELOPMENT_PATH,
  CrossPlatformDevelopmentPage,
  crossPlatformDevelopmentMetadata,
} from "@/components/services/CrossPlatformDevelopmentPage";

// Moved from /services/cross-platform-app-development (301 in next.config.ts).
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(CROSS_PLATFORM_DEVELOPMENT_PATH, crossPlatformDevelopmentMetadata);
}

export default function Page() {
  return <CrossPlatformDevelopmentPage />;
}

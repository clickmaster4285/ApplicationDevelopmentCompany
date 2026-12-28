import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  CUSTOM_WEB_PATH,
  CustomWebDevelopmentPage,
  customWebDevelopmentMetadata,
} from "@/components/services/CustomWebDevelopmentPage";

// Moved from /services/web-development (301 in next.config.ts).
// A static route under the Web Development pillar.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(CUSTOM_WEB_PATH, customWebDevelopmentMetadata);
}

export default function Page() {
  return <CustomWebDevelopmentPage />;
}

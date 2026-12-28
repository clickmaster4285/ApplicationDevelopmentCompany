import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  WEB_APPLICATION_PATH,
  WebApplicationDevelopmentPage,
  webApplicationDevelopmentMetadata,
} from "@/components/services/WebApplicationDevelopmentPage";

// Moved from /services/web-application-development (301 in next.config.ts).
// A static route under the Web Development pillar.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(WEB_APPLICATION_PATH, webApplicationDevelopmentMetadata);
}

export default function Page() {
  return <WebApplicationDevelopmentPage />;
}

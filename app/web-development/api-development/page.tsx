import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  API_DEVELOPMENT_PATH,
  ApiDevelopmentPage,
  apiDevelopmentMetadata,
} from "@/components/services/ApiDevelopmentPage";

// Moved from /services/api-development (301 in next.config.ts).
// A static route under the Web Development pillar.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(API_DEVELOPMENT_PATH, apiDevelopmentMetadata);
}

export default function Page() {
  return <ApiDevelopmentPage />;
}

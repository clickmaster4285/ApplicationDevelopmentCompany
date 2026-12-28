import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  FRONTEND_PATH,
  FrontendDevelopmentPage,
  frontendDevelopmentMetadata,
} from "@/components/services/FrontendDevelopmentPage";

// Moved from /services/frontend-development (301 in next.config.ts).
// A static route under the Web Development pillar.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(FRONTEND_PATH, frontendDevelopmentMetadata);
}

export default function Page() {
  return <FrontendDevelopmentPage />;
}

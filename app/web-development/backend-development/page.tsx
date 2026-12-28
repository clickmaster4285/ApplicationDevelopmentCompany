import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  BACKEND_PATH,
  BackendDevelopmentPage,
  backendDevelopmentMetadata,
} from "@/components/services/BackendDevelopmentPage";

// Moved from /services/backend-development (301 in next.config.ts).
// A static route under the Web Development pillar.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(BACKEND_PATH, backendDevelopmentMetadata);
}

export default function Page() {
  return <BackendDevelopmentPage />;
}

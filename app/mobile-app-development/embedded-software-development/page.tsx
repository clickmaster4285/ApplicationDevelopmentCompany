import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  EMBEDDED_SOFTWARE_DEVELOPMENT_PATH,
  EmbeddedSoftwareDevelopmentPage,
  embeddedSoftwareDevelopmentMetadata,
} from "@/components/services/EmbeddedSoftwareDevelopmentPage";

// Moved from /services/embedded-software-development (301 in next.config.ts).
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(EMBEDDED_SOFTWARE_DEVELOPMENT_PATH, embeddedSoftwareDevelopmentMetadata);
}

export default function Page() {
  return <EmbeddedSoftwareDevelopmentPage />;
}

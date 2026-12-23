import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  ENTERPRISE_SOFTWARE_PATH,
  EnterpriseSoftwareDevelopmentPage,
  enterpriseSoftwareDevelopmentMetadata,
} from "@/components/services/EnterpriseSoftwareDevelopmentPage";

// Moved from /services/enterprise-software-development (301 in next.config.ts).
// A static route, so it takes precedence over the CMS catch-all.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(ENTERPRISE_SOFTWARE_PATH, enterpriseSoftwareDevelopmentMetadata);
}

export default function Page() {
  return <EnterpriseSoftwareDevelopmentPage />;
}

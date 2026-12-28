import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  ENTERPRISE_WEB_PATH,
  EnterpriseWebDevelopmentPage,
  enterpriseWebDevelopmentMetadata,
} from "@/components/services/EnterpriseWebDevelopmentPage";

// Moved from /services/enterprise-application-development (301 in next.config.ts).
// A static route under the Web Development pillar.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(ENTERPRISE_WEB_PATH, enterpriseWebDevelopmentMetadata);
}

export default function Page() {
  return <EnterpriseWebDevelopmentPage />;
}

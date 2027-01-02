import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  DEVOPS_SERVICES_PATH,
  DevOpsServicesPage,
  devOpsServicesMetadata,
} from "@/components/services/DevOpsServicesPage";

// Moved from /services/devops-services (301 in next.config.ts).
// A static route under the AI, Data & Cloud pillar.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(DEVOPS_SERVICES_PATH, devOpsServicesMetadata);
}

export default function Page() {
  return <DevOpsServicesPage />;
}

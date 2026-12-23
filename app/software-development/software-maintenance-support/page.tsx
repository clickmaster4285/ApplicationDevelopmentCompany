import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  MAINTENANCE_PATH,
  SoftwareMaintenanceSupportPage,
  softwareMaintenanceSupportMetadata,
} from "@/components/services/SoftwareMaintenanceSupportPage";

// Moved from the old services URL (301 in next.config.ts).
// A static route, so it takes precedence over the CMS catch-all.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(MAINTENANCE_PATH, softwareMaintenanceSupportMetadata);
}

export default function Page() {
  return <SoftwareMaintenanceSupportPage />;
}

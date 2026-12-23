import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  ARCHITECTURE_PATH,
  SoftwareArchitectureConsultingPage,
  softwareArchitectureConsultingMetadata,
} from "@/components/services/SoftwareArchitectureConsultingPage";

// Moved from the old services URL (301 in next.config.ts).
// A static route, so it takes precedence over the CMS catch-all.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(ARCHITECTURE_PATH, softwareArchitectureConsultingMetadata);
}

export default function Page() {
  return <SoftwareArchitectureConsultingPage />;
}

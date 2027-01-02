import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  CYBERSECURITY_SERVICES_PATH,
  CybersecurityServicesPage,
  cybersecurityServicesMetadata,
} from "@/components/services/CybersecurityServicesPage";

// Static route for a dedicated page. app/services/[slug] skips this address.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(CYBERSECURITY_SERVICES_PATH, cybersecurityServicesMetadata);
}

export default function Page() {
  return <CybersecurityServicesPage />;
}

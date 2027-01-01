import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  BUSINESS_PROCESS_AUTOMATION_PATH,
  BusinessProcessAutomationPage,
  businessProcessAutomationMetadata,
} from "@/components/services/BusinessProcessAutomationPage";

// A static route, so it takes precedence over app/solutions/[slug]. The page is also listed
// in content/solutions.ts for the solutions index, the sitemap and "Related pages" lists.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(BUSINESS_PROCESS_AUTOMATION_PATH, businessProcessAutomationMetadata);
}

export default function Page() {
  return <BusinessProcessAutomationPage />;
}

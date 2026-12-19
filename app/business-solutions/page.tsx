import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  BusinessSolutionsPillar,
  businessSolutionsMetadata,
} from "@/components/pillars/BusinessSolutionsPillar";

// The Business Solutions pillar has its own long-form page. The mega-menu panel
// and "Part of our practice" backlinks still come from PILLARS["business-solutions"]
// in lib/pillars.ts.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo("/business-solutions", businessSolutionsMetadata);
}

export default function Page() {
  return <BusinessSolutionsPillar />;
}

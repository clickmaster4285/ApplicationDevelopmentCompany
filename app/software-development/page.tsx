import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  SoftwareDevelopmentPillar,
  softwareDevelopmentMetadata,
} from "@/components/pillars/SoftwareDevelopmentPillar";

// The Software Development pillar has its own long-form page. Nav columns and
// "Part of our practice" backlinks still come from PILLARS["software-development"]
// in lib/pillars.ts.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo("/software-development", softwareDevelopmentMetadata);
}

export default function Page() {
  return <SoftwareDevelopmentPillar />;
}

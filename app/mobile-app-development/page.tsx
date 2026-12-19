import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  MobileAppDevelopmentPillar,
  mobileAppDevelopmentMetadata,
} from "@/components/pillars/MobileAppDevelopmentPillar";

// The Mobile App Development pillar has its own long-form page. Nav columns and
// "Part of our practice" backlinks still come from PILLARS["mobile-app-development"]
// in lib/pillars.ts.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo("/mobile-app-development", mobileAppDevelopmentMetadata);
}

export default function Page() {
  return <MobileAppDevelopmentPillar />;
}

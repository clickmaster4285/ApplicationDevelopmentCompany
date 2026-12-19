import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import { AiDataCloudPillar, aiDataCloudMetadata } from "@/components/pillars/AiDataCloudPillar";

// The AI, Data & Cloud pillar has its own long-form page. Nav columns and
// "Part of our practice" backlinks still come from PILLARS["ai-data-cloud-development"]
// in lib/pillars.ts.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo("/ai-data-cloud-development", aiDataCloudMetadata);
}

export default function Page() {
  return <AiDataCloudPillar />;
}

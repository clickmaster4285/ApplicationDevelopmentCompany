import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import { InsightsPillar, insightsMetadata } from "@/components/pillars/InsightsPillar";

// Insights & Resources hub: long-form overview of our guides, articles and
// ebooks, plus the full guide library (/resources/<category>/).
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo("/resources", insightsMetadata);
}

export default function ResourcesPage() {
  return <InsightsPillar />;
}

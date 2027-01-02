import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  DATA_ANALYTICS_PATH,
  DataAnalyticsPage,
  dataAnalyticsMetadata,
} from "@/components/services/DataAnalyticsPage";

// Moved from /services/data-analytics (301 in next.config.ts).
// A static route under the AI, Data & Cloud pillar.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(DATA_ANALYTICS_PATH, dataAnalyticsMetadata);
}

export default function Page() {
  return <DataAnalyticsPage />;
}

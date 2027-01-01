import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  DATA_ENGINEERING_PATH,
  DataEngineeringPage,
  dataEngineeringMetadata,
} from "@/components/services/DataEngineeringPage";

// Moved from /services/data-engineering (301 in next.config.ts).
// A static route under the AI, Data & Cloud pillar.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(DATA_ENGINEERING_PATH, dataEngineeringMetadata);
}

export default function Page() {
  return <DataEngineeringPage />;
}

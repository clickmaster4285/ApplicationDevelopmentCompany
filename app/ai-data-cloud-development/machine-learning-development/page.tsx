import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  MACHINE_LEARNING_DEVELOPMENT_PATH,
  MachineLearningDevelopmentPage,
  machineLearningDevelopmentMetadata,
} from "@/components/services/MachineLearningDevelopmentPage";

// Moved from /services/machine-learning-development (301 in next.config.ts).
// A static route under the AI, Data & Cloud pillar.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(MACHINE_LEARNING_DEVELOPMENT_PATH, machineLearningDevelopmentMetadata);
}

export default function Page() {
  return <MachineLearningDevelopmentPage />;
}

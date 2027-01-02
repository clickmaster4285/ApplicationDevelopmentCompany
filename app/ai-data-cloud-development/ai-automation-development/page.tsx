import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  AI_AUTOMATION_DEVELOPMENT_PATH,
  AiAutomationDevelopmentPage,
  aiAutomationDevelopmentMetadata,
} from "@/components/services/AiAutomationDevelopmentPage";

// Replaces /solutions/business-process-automation (301 in next.config.ts).
// A static route under the AI, Data & Cloud pillar.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(AI_AUTOMATION_DEVELOPMENT_PATH, aiAutomationDevelopmentMetadata);
}

export default function Page() {
  return <AiAutomationDevelopmentPage />;
}

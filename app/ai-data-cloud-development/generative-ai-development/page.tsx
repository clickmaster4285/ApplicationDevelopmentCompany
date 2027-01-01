import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  GENERATIVE_AI_DEVELOPMENT_PATH,
  GenerativeAiDevelopmentPage,
  generativeAiDevelopmentMetadata,
} from "@/components/services/GenerativeAiDevelopmentPage";

// Moved from /services/generative-ai-development (301 in next.config.ts).
// A static route under the AI, Data & Cloud pillar.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(GENERATIVE_AI_DEVELOPMENT_PATH, generativeAiDevelopmentMetadata);
}

export default function Page() {
  return <GenerativeAiDevelopmentPage />;
}

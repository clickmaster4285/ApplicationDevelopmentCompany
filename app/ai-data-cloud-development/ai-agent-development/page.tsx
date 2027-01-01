import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  AI_AGENT_DEVELOPMENT_PATH,
  AiAgentDevelopmentPage,
  aiAgentDevelopmentMetadata,
} from "@/components/services/AiAgentDevelopmentPage";

// Moved from /services/ai-agent-development (301 in next.config.ts).
// A static route under the AI, Data & Cloud pillar.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(AI_AGENT_DEVELOPMENT_PATH, aiAgentDevelopmentMetadata);
}

export default function Page() {
  return <AiAgentDevelopmentPage />;
}

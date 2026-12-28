import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  FULL_STACK_PATH,
  FullStackDevelopmentPage,
  fullStackDevelopmentMetadata,
} from "@/components/services/FullStackDevelopmentPage";

// Moved from /services/full-stack-development (301 in next.config.ts).
// A static route under the Web Development pillar.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(FULL_STACK_PATH, fullStackDevelopmentMetadata);
}

export default function Page() {
  return <FullStackDevelopmentPage />;
}

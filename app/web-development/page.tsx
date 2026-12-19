import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import { WebDevelopmentPillar, webDevelopmentMetadata } from "@/components/pillars/WebDevelopmentPillar";

// The Web Development pillar has its own long-form page. Nav columns and
// "Part of our practice" backlinks still come from PILLARS["web-development"]
// in lib/pillars.ts.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo("/web-development", webDevelopmentMetadata);
}

export default function Page() {
  return <WebDevelopmentPillar />;
}

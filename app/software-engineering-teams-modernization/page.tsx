import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  TeamsModernizationPillar,
  teamsModernizationMetadata,
} from "@/components/pillars/TeamsModernizationPillar";

// The Teams & Modernization pillar has its own long-form page. Nav columns and
// "Part of our practice" backlinks still come from
// PILLARS["software-engineering-teams-modernization"] in lib/pillars.ts.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo("/software-engineering-teams-modernization", teamsModernizationMetadata);
}

export default function Page() {
  return <TeamsModernizationPillar />;
}

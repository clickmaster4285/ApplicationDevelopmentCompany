import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import { IndustriesPillar, industriesMetadata } from "@/components/pillars/IndustriesPillar";

// Industries We Empower pillar: long-form overview of the industries we serve,
// plus the full directory of /industries/[slug] pages.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo("/industries", industriesMetadata);
}

export default function IndustriesPage() {
  return <IndustriesPillar />;
}

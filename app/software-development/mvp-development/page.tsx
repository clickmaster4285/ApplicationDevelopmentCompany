import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import { MVP_PATH, MvpDevelopmentPage, mvpDevelopmentMetadata } from "@/components/services/MvpDevelopmentPage";

// Moved from the old services URL (301 in next.config.ts).
// A static route, so it takes precedence over the CMS catch-all.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(MVP_PATH, mvpDevelopmentMetadata);
}

export default function Page() {
  return <MvpDevelopmentPage />;
}

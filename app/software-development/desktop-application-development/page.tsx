import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  DESKTOP_PATH,
  DesktopApplicationDevelopmentPage,
  desktopApplicationDevelopmentMetadata,
} from "@/components/services/DesktopApplicationDevelopmentPage";

// Moved from the old services URL (301 in next.config.ts).
// A static route, so it takes precedence over the CMS catch-all.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(DESKTOP_PATH, desktopApplicationDevelopmentMetadata);
}

export default function Page() {
  return <DesktopApplicationDevelopmentPage />;
}

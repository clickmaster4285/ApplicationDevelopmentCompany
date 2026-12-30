import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import { FLUTTER_DEVELOPMENT_PATH, FlutterDevelopmentPage, flutterDevelopmentMetadata } from "@/components/services/FlutterDevelopmentPage";

// Moved from /technologies/flutter (301 in next.config.ts).
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(FLUTTER_DEVELOPMENT_PATH, flutterDevelopmentMetadata);
}

export default function Page() {
  return <FlutterDevelopmentPage />;
}

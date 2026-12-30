import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  ANDROID_DEVELOPMENT_PATH,
  AndroidDevelopmentPage,
  androidDevelopmentMetadata,
} from "@/components/services/AndroidDevelopmentPage";

// Moved from /services/android-app-development (301 in next.config.ts).
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(ANDROID_DEVELOPMENT_PATH, androidDevelopmentMetadata);
}

export default function Page() {
  return <AndroidDevelopmentPage />;
}

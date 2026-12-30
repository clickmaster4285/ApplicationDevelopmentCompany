import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  REACT_NATIVE_DEVELOPMENT_PATH,
  ReactNativeDevelopmentPage,
  reactNativeDevelopmentMetadata,
} from "@/components/services/ReactNativeDevelopmentPage";

// Moved from /technologies/react-native (301 in next.config.ts).
// A static route under the Mobile App Development pillar.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(REACT_NATIVE_DEVELOPMENT_PATH, reactNativeDevelopmentMetadata);
}

export default function Page() {
  return <ReactNativeDevelopmentPage />;
}

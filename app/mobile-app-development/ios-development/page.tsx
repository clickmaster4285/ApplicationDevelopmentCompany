import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  IOS_DEVELOPMENT_PATH,
  IosDevelopmentPage,
  iosDevelopmentMetadata,
} from "@/components/services/IosDevelopmentPage";

// Moved from /services/ios-app-development (301 in next.config.ts).
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(IOS_DEVELOPMENT_PATH, iosDevelopmentMetadata);
}

export default function Page() {
  return <IosDevelopmentPage />;
}

import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  IOT_DEVELOPMENT_PATH,
  IotDevelopmentPage,
  iotDevelopmentMetadata,
} from "@/components/services/IotDevelopmentPage";

// Moved from /services/iot-development (301 in next.config.ts).
// A static route under the Mobile App Development pillar.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(IOT_DEVELOPMENT_PATH, iotDevelopmentMetadata);
}

export default function Page() {
  return <IotDevelopmentPage />;
}

import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  ECOMMERCE_PATH,
  EcommerceDevelopmentPage,
  ecommerceDevelopmentMetadata,
} from "@/components/services/EcommerceDevelopmentPage";

// Moved from /services/ecommerce-development (301 in next.config.ts).
// A static route under the Web Development pillar.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(ECOMMERCE_PATH, ecommerceDevelopmentMetadata);
}

export default function Page() {
  return <EcommerceDevelopmentPage />;
}

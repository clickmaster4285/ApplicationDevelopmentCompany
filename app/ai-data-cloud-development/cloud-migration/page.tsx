import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  CLOUD_MIGRATION_PATH,
  CloudMigrationPage,
  cloudMigrationMetadata,
} from "@/components/services/CloudMigrationPage";

// Moved from /services/cloud-migration (301 in next.config.ts).
// A static route under the AI, Data & Cloud pillar.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(CLOUD_MIGRATION_PATH, cloudMigrationMetadata);
}

export default function Page() {
  return <CloudMigrationPage />;
}

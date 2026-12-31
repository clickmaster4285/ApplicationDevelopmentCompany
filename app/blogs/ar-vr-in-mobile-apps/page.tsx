import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import { ARTICLE, ArVrMobileAppsArticle, arVrMobileAppsMetadata } from "@/components/blog/ArVrMobileAppsArticle";

export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(ARTICLE.path, arVrMobileAppsMetadata);
}

export default function Page() {
  return <ArVrMobileAppsArticle />;
}

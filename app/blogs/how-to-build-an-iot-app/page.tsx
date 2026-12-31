import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import { ARTICLE, BuildIotAppArticle, buildIotAppMetadata } from "@/components/blog/BuildIotAppArticle";

export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(ARTICLE.path, buildIotAppMetadata);
}

export default function Page() {
  return <BuildIotAppArticle />;
}

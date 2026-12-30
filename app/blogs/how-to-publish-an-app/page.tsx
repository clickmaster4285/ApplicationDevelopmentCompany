import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import { ARTICLE_PATH, PublishAppArticle, publishAppMetadata } from "@/components/blog/PublishAppArticle";

export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(ARTICLE_PATH, publishAppMetadata);
}

export default function Page() {
  return <PublishAppArticle />;
}

import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import { ARTICLE, NativeOrCrossPlatformArticle, nativeOrCrossPlatformMetadata } from "@/components/blog/NativeOrCrossPlatformArticle";

export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(ARTICLE.path, nativeOrCrossPlatformMetadata);
}

export default function Page() {
  return <NativeOrCrossPlatformArticle />;
}

import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import { ARTICLE, FlutterVsReactNativeArchitectureArticle, flutterVsReactNativeArchitectureMetadata } from "@/components/blog/FlutterVsReactNativeArchitectureArticle";

export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(ARTICLE.path, flutterVsReactNativeArchitectureMetadata);
}

export default function Page() {
  return <FlutterVsReactNativeArchitectureArticle />;
}

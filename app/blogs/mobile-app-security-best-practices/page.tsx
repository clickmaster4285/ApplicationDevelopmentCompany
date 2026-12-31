import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import { ARTICLE, MobileAppSecurityArticle, mobileAppSecurityMetadata } from "@/components/blog/MobileAppSecurityArticle";

export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(ARTICLE.path, mobileAppSecurityMetadata);
}

export default function Page() {
  return <MobileAppSecurityArticle />;
}

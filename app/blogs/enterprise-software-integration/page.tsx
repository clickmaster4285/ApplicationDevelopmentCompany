import type { Metadata } from "next";
import { withEditedSeo } from "@/lib/cms/metadata";
import {
  ARTICLE_PATH,
  EnterpriseSoftwareIntegrationArticle,
  enterpriseIntegrationMetadata,
} from "@/components/blog/EnterpriseSoftwareIntegrationArticle";

// A static route, so it takes precedence over app/blogs/[slug] and the CMS
// catch-all. The post is also listed in content/blogs.ts for the blog index,
// the blog sitemap and "More articles" lists.
export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo(ARTICLE_PATH, enterpriseIntegrationMetadata);
}

export default function Page() {
  return <EnterpriseSoftwareIntegrationArticle />;
}

import data from "@/content/blogs";
import { BlogPage, type BlogIndexPost } from "./BlogPageClient";
import { BreadcrumbJsonLd } from "@/components/shared/PageJsonLd";
import { metadata as layoutMetadata } from "./layout";

// Blog index: every published post from content/blogs.ts, newest first, each
// a plain crawlable link in the server-rendered HTML.
const posts: BlogIndexPost[] = [...data.pages]
  .sort((a, b) => b.blog.publishDate.localeCompare(a.blog.publishDate))
  .map((page) => ({
    href: `/${page.url.replace(/^\/+|\/+$/g, "")}`,
    title: page.meta.title.split(" | ")[0].trim(),
    excerpt: page.blog.excerpt,
    category: page.blog.category,
    date: page.blog.publishDate,
    readTime: /read$/i.test(page.blog.readTime) ? page.blog.readTime : `${page.blog.readTime} read`,
    tags: page.blog.tags,
  }));

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd
        path="/blogs"
        name="Blog"
        pageType="CollectionPage"
        description={layoutMetadata.description ?? undefined}
      />
      <BlogPage posts={posts} />
    </>
  );
}

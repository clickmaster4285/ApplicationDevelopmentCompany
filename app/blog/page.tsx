import data from "@/content/blogs";
import { ContentIndex, toContentIndexItems } from "@/components/shared/ContentIndex";
import { BlogPage } from "./BlogPageClient";
import { BreadcrumbJsonLd } from "@/components/shared/PageJsonLd";

// Server wrapper: the showcase UI is a client component; the list of
// published pages is rendered on the server so every entry is linked from
// its hub in the initial HTML.
export default function Page() {
  return (
    <BlogPage>
      <BreadcrumbJsonLd crumbs={[{ name: "Blog", path: "/blog" }]} />
      <ContentIndex
        eyebrow="— Published articles"
        heading="Articles from our team"
        items={toContentIndexItems(data.pages)}
      />
    </BlogPage>
  );
}

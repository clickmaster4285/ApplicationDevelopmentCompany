import data from "@/content/ebooks";
import { ContentIndex, toContentIndexItems } from "@/components/shared/ContentIndex";
import { EbooksPage } from "./EbooksPageClient";
import { BreadcrumbJsonLd } from "@/components/shared/PageJsonLd";
import { metadata as layoutMetadata } from "./layout";

// Server wrapper: the showcase UI is a client component; the list of
// published pages is rendered on the server so every entry is linked from
// its hub in the initial HTML.
export default function Page() {
  return (
    <EbooksPage>
      <BreadcrumbJsonLd
        path="/ebooks"
        name="Ebooks"
        pageType="CollectionPage"
        description={layoutMetadata.description ?? undefined}
      />
      <ContentIndex
        eyebrow="— Free guides"
        heading="Ebooks you can read now"
        items={toContentIndexItems(data.pages)}
      />
    </EbooksPage>
  );
}

import data from "@/content/case-studies";
import { ContentIndex, toContentIndexItems } from "@/components/shared/ContentIndex";
import { CaseStudies } from "./CaseStudiesClient";
import { BreadcrumbJsonLd } from "@/components/shared/PageJsonLd";
import { metadata as layoutMetadata } from "./layout";

// Server wrapper: the showcase UI is a client component; the list of
// published pages is rendered on the server so every entry is linked from
// its hub in the initial HTML.
export default function Page() {
  return (
    <CaseStudies>
      <BreadcrumbJsonLd
        path="/case-studies"
        name="Case Studies"
        pageType="CollectionPage"
        description={layoutMetadata.description ?? undefined}
      />
      <ContentIndex
        eyebrow="— Client work"
        heading="Published case studies"
        items={toContentIndexItems(data.pages)}
      />
    </CaseStudies>
  );
}

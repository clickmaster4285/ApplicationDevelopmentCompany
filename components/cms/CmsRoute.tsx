import "server-only";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCmsPage, getCmsPages } from "@/lib/cms/client";
import { createdPageMetadata, withEditedSeo } from "@/lib/cms/metadata";
import { normalizeSlug, slugToPath } from "@/lib/cms/slug";
import { CmsPage } from "./CmsPage";

/**
 * The created page for `slug`, plus the slug it is stored under in the ERP.
 * The blog moved from /blog to /blogs (Dec 2026), but posts created before
 * that are still stored as "blog/<slug>", so those are looked up there too.
 */
async function findCmsPage(slug: string) {
  const candidates = slug.startsWith("blogs/") ? [slug, slug.replace("blogs/", "blog/")] : [slug];
  for (const storedSlug of candidates) {
    const page = await getCmsPage(storedSlug);
    if (page) return { page, storedSlug };
  }
  return null;
}

/**
 * A5 step 2/3: render the created page for `path`, or a normal 404.
 * Used by the root catch-all and as the fallback of code-owned dynamic
 * routes when they have no content of their own for a path.
 */
export async function renderCmsPageOrNotFound(path: string) {
  const slug = normalizeSlug(path);
  const found = await findCmsPage(slug);
  if (!found) notFound();
  return <CmsPage page={found.page} />;
}

/** Metadata for the created page at `path` (with edited SEO on top), or `fallback`. */
export async function cmsMetadataOr(path: string, fallback: Metadata): Promise<Metadata> {
  const slug = normalizeSlug(path);
  const found = await findCmsPage(slug);
  if (!found) return fallback;
  const { page, storedSlug } = found;

  const listed = (await getCmsPages()).find((p) => typeof p.slug === "string" && normalizeSlug(p.slug) === storedSlug);
  const withNoindex = listed?.noindex === true ? { ...page, noindex: true } : page;
  return withEditedSeo(slugToPath(slug), createdPageMetadata(withNoindex, slug));
}

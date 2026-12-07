import locationsData from "@/content/locations";
import { isLocationPageIndexable } from "@/lib/location-indexing";

export type CityLink = {
  href: string;
  label: string;
  letter: string;
  /** False while the city page ships noindex (unfilled local data module). */
  indexable: boolean;
};

export function cityLinks(): CityLink[] {
  return locationsData.pages
    .map((page) => {
      const slug = page.url.replace(/^\/locations\//, "").replace(/\/$/, "");
      const label = slug
        .split("-")
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
      const letter = /^[A-Za-z]/.test(label)
        ? label.charAt(0).toUpperCase()
        : "#";
      const href = page.url.replace(/\/+$/, "");
      return { href, label, letter, indexable: isLocationPageIndexable(page) };
    })
    .sort((a, b) => a.label.localeCompare(b.label));
}

export function directoryLetters(): string[] {
  return [...new Set(cityLinks().map((city) => city.letter))].sort();
}

/**
 * A directory page is only worth indexing when it links to at least one
 * indexable city page. Until then the directory pages are thin lists of links
 * to noindex pages, so they ship `noindex, follow` and stay out of the sitemap.
 * They become indexable automatically once city pages are completed.
 */
export function isDirectoryIndexable(letter?: string): boolean {
  const label = letter?.toUpperCase();
  return cityLinks().some(
    (city) => city.indexable && (!label || city.letter === label),
  );
}

export function indexableDirectoryPaths(): string[] {
  if (!isDirectoryIndexable()) return [];
  return [
    "locations/directory",
    ...directoryLetters()
      .filter((letter) => isDirectoryIndexable(letter))
      .map((letter) => `locations/directory/${letter.toLowerCase()}`),
  ];
}

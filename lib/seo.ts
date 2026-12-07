export function limitSeoText(value: string, maxLength: number): string {
  const text = value.replace(/\s+/g, " ").trim();
  if (text.length <= maxLength) {
    return text;
  }

  const brandSeparator = text.lastIndexOf(" | ");
  const brand = text.slice(brandSeparator);
  const preserveBrand =
    brandSeparator > 0 &&
    brand.toLowerCase().includes("clickmasters") &&
    brand.length < maxLength / 2;
  const availableLength = preserveBrand
    ? maxLength - brand.length - 1
    : maxLength - 1;
  const truncated = text.slice(0, availableLength);
  const lastSpace = truncated.lastIndexOf(" ");
  const body =
    lastSpace > availableLength * 0.6
      ? truncated.slice(0, lastSpace)
      : truncated;

  return `${body.trimEnd()}…${preserveBrand ? brand : ""}`;
}

// Approximate Arial advance widths (units per 1000 em) — what Google's desktop
// SERP and Screaming Frog use to decide whether a title gets cut off.
const ARIAL_WIDTHS: Record<string, number> = {
  " ": 278, "!": 278, '"': 355, "#": 556, $: 556, "%": 889, "&": 667, "'": 191,
  "(": 333, ")": 333, "*": 389, "+": 584, ",": 278, "-": 333, ".": 278, "/": 278,
  ":": 278, ";": 278, "?": 556, "@": 1015, "|": 260, "…": 1000, "–": 556, "—": 1000,
  "’": 222, A: 667, B: 667, C: 722, D: 722, E: 667, F: 611, G: 778, H: 722, I: 278,
  J: 500, K: 667, L: 556, M: 833, N: 722, O: 778, P: 667, Q: 778, R: 722, S: 667,
  T: 611, U: 722, V: 667, W: 944, X: 667, Y: 667, Z: 611, a: 556, b: 556, c: 500,
  d: 556, e: 556, f: 278, g: 556, h: 556, i: 222, j: 222, k: 500, l: 222, m: 833,
  n: 556, o: 556, p: 556, q: 556, r: 333, s: 500, t: 278, u: 556, v: 500, w: 722,
  x: 500, y: 500, z: 500,
};

/** Rendered width of `text` in 20px Arial, in pixels. */
function titlePixelWidth(text: string): number {
  let units = 0;
  for (const ch of text) units += ARIAL_WIDTHS[ch] ?? 556;
  return (units * 20) / 1000;
}

/**
 * Fit a page title within the ~561px Google shows on desktop. Rather than
 * cutting mid-phrase, it first drops trailing " | " segments (keeping the
 * brand), then the brand, then any ": subtitle"; only as a last resort does it
 * truncate at a word boundary with an ellipsis.
 */
export function limitSeoTitle(
  value: string,
  maxPx = 558,
  maxChars = 60,
): string {
  const text = value.replace(/\s+/g, " ").trim();
  const fits = (t: string) => t.length <= maxChars && titlePixelWidth(t) <= maxPx;
  if (fits(text)) return text;

  const segments = text.split(" | ");
  const last = segments[segments.length - 1];
  const brand =
    segments.length > 1 && last.toLowerCase().includes("clickmasters")
      ? last
      : null;
  const parts = brand ? segments.slice(0, -1) : segments;
  const head = parts[0];
  const headShort = head.split(/: | – | — /)[0];
  const headNoAside = head.replace(/\s*\([^)]*\)\s*$/, "");

  const candidates: string[] = [];
  for (let k = parts.length; k >= 1; k--) {
    if (brand) candidates.push([...parts.slice(0, k), brand].join(" | "));
  }
  for (let k = parts.length; k >= 1; k--) {
    candidates.push(parts.slice(0, k).join(" | "));
  }
  for (const short of [headNoAside, headShort]) {
    if (short === head) continue;
    if (brand) candidates.push(`${short} | ${brand}`);
    candidates.push(short);
  }

  // Titles under 30 characters are flagged as too short, so skip those.
  const fit = candidates.find((c) => c.length >= 30 && fits(c));
  if (fit) return fit;

  const words = head.split(" ");
  while (words.length > 1 && !fits(`${words.join(" ")}…`)) {
    words.pop();
  }
  return `${words.join(" ").replace(/[,:;–—-]$/, "")}…`;
}

/** Short page topic from a meta title: "Payroll Software Development | Clickmasters" -> "Payroll Software Development". */
export function seoTopic(title: string): string {
  let topic = title
    .split(" | ")[0]
    .split(/: | – | — /)[0]
    .replace(/\s*\(.*?\)\s*$/, "")
    .replace(/…$/, "")
    .replace(/ Case Study$/, "")
    .trim();
  // Keep headings built from it ("Related to …", "More Articles Like …")
  // within 70 characters: cut at the first connecting word.
  if (topic.length > 50) {
    const m = topic.slice(15).match(/ (That|Without|Which|When|Where|With|for|and|or|vs) /);
    if (m?.index !== undefined) topic = topic.slice(0, 15 + m.index);
  }
  return topic;
}

/**
 * Default social share image (1200×630). A child segment's `openGraph` object
 * replaces the parent's entirely, so every `openGraph` block includes it.
 */
export const DEFAULT_OG_IMAGE = {
  url: "/images/og-default.png",
  width: 1200,
  height: 630,
  alt: "ClickMasters – Application Development Company",
};

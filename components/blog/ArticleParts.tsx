// Shared layout for long-form blog articles under /blogs/<slug>.
//
// Earlier articles (PublishAppArticle and others) each carry their own copy of
// this layout. The Mobile & Devices cluster (December 31, 2026 onward) uses
// these shared pieces so each article file holds only its content, metadata and
// sources. The markup and classes match PublishAppArticle, so the posts look the
// same. Server components only, apart from PhoneCollapsible.
//
// Structured data: BlogPosting + BreadcrumbList + WebSite. No FAQPage or HowTo
// (Google limits FAQ results to government and health sites, and shows no
// HowTo results). The author is the organization: no named author is confirmed.
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { canonicalUrl, SITE_URL } from "@/lib/site";
import { REPLY_TIME_HOURS } from "@/lib/company";
import { ORGANIZATION_ID, WEBSITE_ID, breadcrumbJsonLd, serializeJsonLd, websiteJsonLd, type Crumb } from "@/lib/structured-data";
import { OnThisPage, type TocItem } from "@/components/services/OnThisPage";
import { Header as SectionHeader, Section, th, wrap } from "@/components/services/ServicePageParts";
import { A, LinkList, pillarStyles as s, type LinkItem } from "@/components/pillars/LongFormPillar";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";
import { PhoneCollapsible } from "@/components/blog/PhoneCollapsible";

export { A, Section };
export type { LinkItem, TocItem };

export const prose = "mt-5 max-w-3xl text-base leading-relaxed text-white/65";
export const strong = "font-medium text-white/85";
export const h3 = "mt-12 max-w-3xl text-xl font-medium tracking-tight text-white/90";

/** Everything that describes one article: drives metadata, schema and the hero. */
export type ArticleInfo = {
  path: string;
  /** SEO title (the <title> and og:title). */
  title: string;
  description: string;
  h1: string;
  /** Short name for the last breadcrumb. */
  crumb: string;
  published: string;
  modified: string;
  /** Visible date label, e.g. "December 31, 2026". */
  modifiedLabel: string;
  /** What the date means, e.g. "Sources checked". */
  modifiedPrefix?: string;
  readTime: string;
  section: string;
  tags: string[];
  keywords: string[];
  /** Hero eyebrow after "Blog ·". */
  eyebrow: string;
};

/** External link, opened in a new tab. */
export function X({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 hover:text-white" target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function articleMetadata(a: ArticleInfo): Metadata {
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: canonicalUrl(a.path) },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
    },
    authors: [{ name: "ClickMasters", url: `${SITE_URL}/` }],
    openGraph: {
      type: "article",
      url: canonicalUrl(a.path),
      siteName: "ClickMasters",
      locale: "en_US",
      title: a.title,
      description: a.description,
      publishedTime: a.published,
      modifiedTime: a.modified,
      authors: ["ClickMasters"],
      section: a.section,
      tags: a.tags,
    },
    twitter: { card: "summary_large_image", title: a.title, description: a.description },
  };
}

function crumbsFor(a: ArticleInfo): Crumb[] {
  return [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blogs" },
    { name: a.crumb, path: a.path },
  ];
}

function JsonLd({ a }: { a: ArticleInfo }) {
  const url = canonicalUrl(a.path);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      websiteJsonLd(),
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: a.h1,
        description: a.description,
        url,
        mainEntityOfPage: url,
        image: { "@type": "ImageObject", url: `${url}/opengraph-image`, width: 1200, height: 630 },
        datePublished: a.published,
        dateModified: a.modified,
        inLanguage: "en-US",
        author: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "ClickMasters", url: `${SITE_URL}/` },
        publisher: { "@id": ORGANIZATION_ID },
        isPartOf: { "@id": WEBSITE_ID },
        articleSection: a.section,
        keywords: a.keywords,
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      { ...breadcrumbJsonLd(crumbsFor(a)), "@id": `${url}#breadcrumb` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

/** Section header numbered from the table of contents. */
export function Header({ toc, ...props }: { toc: TocItem[]; id: string; copy: { kicker: string; title: string; lead?: ReactNode } }) {
  return <SectionHeader {...props} toc={toc} />;
}

export function List({ items, ordered = false }: { items: ReactNode[]; ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className="mt-5 max-w-3xl space-y-3 text-base leading-relaxed text-white/65">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          {ordered ? (
            <span aria-hidden="true" className="w-5 shrink-0 font-mono text-sm leading-[1.85] text-cyan-200">{i + 1}</span>
          ) : (
            <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/70" />
          )}
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </Tag>
  );
}

/**
 * A table whose first column is a row header. On phones, rows stack with each
 * value labelled, unless `plain` says two columns explain themselves.
 */
export function Rows({ caption, head, rows, minWidth = "md:min-w-[660px]", plain = false }: { caption: string; head: string[]; rows: ReactNode[][]; minWidth?: string; plain?: boolean }) {
  return (
    <div className="relative mt-10 rounded-2xl border border-white/10 md:overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
      <table role="table" className={`block w-full border-collapse md:table ${minWidth}`}>
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="sr-only bg-white/[0.03] md:not-sr-only md:table-header-group">
          <tr role="row">
            {head.map((h, i) => (
              <th key={i} role="columnheader" scope="col" className={th}>{h || <span className="sr-only">Item</span>}</th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block divide-y divide-white/[0.08] md:table-row-group">
          {rows.map((r, i) => (
            <tr key={i} role="row" className="block px-5 py-5 md:table-row md:p-0">
              <th role="rowheader" scope="row" className="block text-left text-base font-medium leading-snug text-white/90 md:table-cell md:px-5 md:py-4 md:align-top md:text-sm md:leading-relaxed md:text-white/85">{r[0]}</th>
              {r.slice(1).map((c, j) => (
                <td key={j} role="cell" className="mt-2.5 block text-sm leading-relaxed text-white/65 md:mt-0 md:table-cell md:px-5 md:py-4 md:align-top">
                  {!plain && <span aria-hidden="true" className="block text-xs text-cyan-200/80 md:hidden">{head[j + 1]}</span>}
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Code or text sample. Collapsed on phones after load, open in the HTML. */
export function CodeBlock({ title, code }: { title: string; code: string }) {
  return (
    <PhoneCollapsible className={`${s.cardBase} mt-6 min-w-0 max-w-3xl p-5`} summary={<span className="text-sm font-medium text-white/85">{title}</span>}>
      <pre tabIndex={0} role="region" aria-label={title} className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 font-mono text-[13px] leading-relaxed text-cyan-50/85">
        <code>{code}</code>
      </pre>
    </PhoneCollapsible>
  );
}

/** A labelled note, e.g. a version warning. */
export function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside aria-label={title} className="mt-8 max-w-3xl rounded-2xl border border-amber-300/20 bg-amber-300/[0.04] p-5 md:p-6">
      <p className="text-sm font-medium text-amber-100/90">{title}</p>
      <div className="mt-2 text-sm leading-relaxed text-white/65">{children}</div>
    </aside>
  );
}

export function Questions({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div className="mt-8 max-w-3xl divide-y divide-white/10 border-y border-white/10">
      {items.map((item) => (
        <div key={item.q} className="py-6">
          <h3 className="text-lg font-medium tracking-tight text-white/90">{item.q}</h3>
          <div className="mt-3 text-base leading-relaxed text-white/65">{item.a}</div>
        </div>
      ))}
    </div>
  );
}

/** Numbered list of the primary sources behind the article. */
export function Sources({ items }: { items: { label: string; href: string }[] }) {
  return (
    <ol className="mt-8 max-w-3xl space-y-2.5 text-sm leading-relaxed text-white/60">
      {items.map((item, i) => (
        <li key={item.href} className="flex gap-3">
          <span aria-hidden="true" className="w-5 shrink-0 font-mono text-cyan-200/80">{i + 1}</span>
          <X href={item.href}>{item.label}</X>
        </li>
      ))}
    </ol>
  );
}

/** Closing call to action and related reading. */
export function NextStep({ body, ctaLabel, related }: { body: ReactNode; ctaLabel: string; related: LinkItem[] }) {
  return (
    <>
      <div className={prose}>{body}</div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/contact" className={s.ctaPrimary}>
          {ctaLabel}
          <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
        </Link>
      </div>
      <p className="mt-4 text-sm text-white/55">We aim to reply within {REPLY_TIME_HOURS} hours.</p>
      <div className="mt-14 max-w-3xl">
        <LinkList title="Related reading" items={related} />
      </div>
    </>
  );
}

/**
 * Page frame: schema, hero with breadcrumb, sticky table of contents on wide
 * screens and a collapsible one on smaller screens, then the short answer box
 * and the sections passed as children.
 */
export function ArticleShell({
  a,
  intro,
  toc,
  shortAnswer,
  children,
}: {
  a: ArticleInfo;
  intro: ReactNode;
  toc: TocItem[];
  shortAnswer?: { title: string; body: ReactNode };
  children: ReactNode;
}) {
  const crumbs = crumbsFor(a);
  return (
    <main className="min-h-screen overflow-x-clip bg-[#050505] text-white">
      <JsonLd a={a} />
      <header className="relative overflow-hidden pb-16 pt-32 md:pt-36">
        <div aria-hidden="true" className="grid-pattern absolute inset-0 opacity-60" />
        <div aria-hidden="true" className="floating-orb -left-32 top-10 h-[420px] w-[420px] bg-sky-500/15" />
        <div className={`${wrap} relative`}>
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/60">
              {crumbs.map((crumb, i) => (
                <li key={crumb.path} className="flex items-center gap-1.5">
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page" className="text-white/75">{crumb.name}</span>
                  ) : (
                    <>
                      <HoverPrefetchLink href={crumb.path} className="transition-colors hover:text-white">{crumb.name}</HoverPrefetchLink>
                      <ChevronRight aria-hidden="true" className="h-3 w-3 text-white/25" />
                    </>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <p className={s.eyebrow}>Blog · {a.eyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight md:text-[3.2rem]">{a.h1}</h1>
          <div className="mt-7 max-w-3xl text-lg leading-relaxed text-white/65">{intro}</div>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/55">
            <span>By the ClickMasters team</span>
            <span aria-hidden="true">·</span>
            <span>{a.modifiedPrefix ?? "Updated"} <time dateTime={a.modified}>{a.modifiedLabel}</time></span>
            <span aria-hidden="true">·</span>
            <span>{a.readTime}</span>
          </p>
        </div>
      </header>

      <div className={`${wrap} xl:grid xl:grid-cols-[minmax(0,1fr)_17rem] xl:gap-12`}>
        <aside aria-label="Table of contents" className="hidden pt-20 xl:order-2 xl:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <OnThisPage items={toc} />
          </div>
        </aside>
        <article className="min-w-0 xl:order-1">
          <details className="mb-2 rounded-2xl border border-white/10 bg-white/[0.02] xl:hidden">
            <summary className="cursor-pointer list-none px-5 py-4 text-sm font-medium text-white/80 [&::-webkit-details-marker]:hidden">
              On this page <span aria-hidden="true" className="text-white/60">▾</span>
            </summary>
            <ol className="grid gap-1 px-5 pb-5 text-sm sm:grid-cols-2">
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="block py-1.5 text-white/65 transition-colors hover:text-white">{item.label}</a>
                </li>
              ))}
            </ol>
          </details>
          {shortAnswer && (
            <aside aria-labelledby="short-answer" className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-6 md:p-7">
              <h2 id="short-answer" className="text-lg font-medium text-white/90">{shortAnswer.title}</h2>
              <div className="text-base leading-relaxed text-white/65">{shortAnswer.body}</div>
            </aside>
          )}
          {children}
        </article>
      </div>
    </main>
  );
}

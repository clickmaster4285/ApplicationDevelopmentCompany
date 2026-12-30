// Shared layout for the long-form pillar pages (/software-development,
// /web-development). Each pillar supplies its own copy through LongFormPillarData;
// this file owns the design, metadata and structured data so the pages stay
// visually consistent while their content stays unique.
//
// Nav columns and "Part of our practice" backlinks are separate: they come from
// PILLARS in lib/pillars.ts.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, ChevronRight, ShieldCheck, type LucideIcon } from "lucide-react";
import { canonicalUrl, SITE_URL } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  breadcrumbJsonLd,
  serializeJsonLd,
  type Crumb,
} from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { HeroFormCard } from "@/components/shared/HeroFormCard";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type SectionCopy = { kicker: string; title: string; lead?: ReactNode };

export type PillarServiceSection = {
  id: string;
  icon: LucideIcon;
  title: string;
  href: string;
  body: ReactNode;
  useCases: string[];
  benefits: string[];
  linkText: string;
};

export type IconCard = { icon: LucideIcon; title: string; body: ReactNode };

export type IndustryCard = {
  icon: LucideIcon;
  name: string;
  text: string;
  links: { label: string; href: string }[];
};

export type LinkItem = { label: string; href: string };

/** A real published article (blog post, ebook or guide) shown as a card. */
export type ArticleCard = {
  title: string;
  href: string;
  category: string;
  excerpt: string;
  /** ISO date (YYYY-MM-DD) taken from the content data; never invented. */
  date: string;
  dateLabel?: string;
  meta?: string;
  icon: LucideIcon;
};

export type LongFormPillarData = {
  path: string;
  /** Breadcrumb label for this page. */
  crumb: string;
  /** Breadcrumb parent between Home and this page; defaults to Services, null for none. */
  crumbParent?: Crumb | null;
  title: string;
  description: string;
  h1: string;
  hero: {
    kicker: string;
    intro: ReactNode;
    points: string[];
    image: { src: string; width: number; height: number; alt: string; caption: string };
    /** Puts an enquiry form on the right of the hero; the image moves to the introduction. */
    form?: { formId: string; title: string };
    /** In-page anchor for the secondary CTA. */
    exploreLabel: string;
    /** Override the default hero CTAs (Start Your Project + #services anchor). */
    ctas?: { primary: LinkItem; secondary: LinkItem };
  };
  /** Service schema for service pillars; omit for hubs, which are marked up as a CollectionPage. */
  schema?: { serviceName: string; serviceType: string; catalogName: string };
  /** Hub pages: items listed in the CollectionPage's ItemList. */
  itemList?: { name: string; url: string }[];
  intro: SectionCopy & { cards: { title: string; body: ReactNode | string[] }[] };
  services: SectionCopy & {
    navLabel: string;
    items: PillarServiceSection[];
    /** Card list headings; default "Business use cases" / "Key benefits". */
    listLabels?: [string, string];
  };
  /**
   * Sections rendered after the services, e.g. outcomes or solution types:
   * `items` renders compact icon cards, `services` renders full service cards
   * (and adds them to the structured-data offer catalog).
   */
  featureSections: (SectionCopy & {
    id: string;
    items?: IconCard[];
    services?: PillarServiceSection[];
    /** A directory of links, e.g. every page in a section. */
    links?: (LinkItem & { text?: string })[];
    /** Article cards built from real published content. */
    articles?: ArticleCard[];
    /** Short note under the section, e.g. a link to the full archive. */
    footer?: ReactNode;
  })[];
  /** Omit on pages whose main sections already cover industries. */
  industries?: SectionCopy & { items: IndustryCard[] };
  /** Omit on pages that cover technology elsewhere. */
  technology?: SectionCopy & { items: IconCard[] };
  process?: SectionCopy & { steps: { title: string; text: string }[] };
  reasons: SectionCopy & { items: { icon: LucideIcon; title: string; text: string }[] };
  related: {
    title: string;
    services: LinkItem[];
    solutions: LinkItem[];
    /** Headings for the two link lists; default "Related services" / "Related solutions". */
    listTitles?: [string, string];
    /** Educational guides related to the page, shown as a third list. */
    guides?: LinkItem[];
    pillars: { title: string; href: string; text: string }[];
    caseStudies: { title: string; href: string }[];
    caseStudiesAnchor: string;
  };
  faq: { title: string; items: { question: string; answer: string }[] };
  finalCta: { title: string; text: ReactNode; secondary?: LinkItem };
};

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

/** Contextual in-paragraph link. */
export function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="text-cyan-200 underline decoration-cyan-300/30 underline-offset-4 transition-colors hover:text-white hover:decoration-cyan-200"
    >
      {children}
    </Link>
  );
}

const container = "mx-auto w-full max-w-6xl px-6";
const eyebrow = "text-xs font-medium uppercase tracking-[0.3em] text-cyan-300/70";
const h2 = "mt-3 text-3xl font-medium tracking-tight text-white md:text-5xl";
const lead = "mt-5 max-w-3xl text-lg leading-relaxed text-white/60";
const cardBase =
  "rounded-2xl border border-white/10 bg-white/[0.02] transition-colors duration-300 hover:border-cyan-400/30 hover:bg-white/[0.035]";
const sectionBase = "border-t border-white/[0.06] py-24";

const ctaPrimary =
  "group/cta inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#2563eb_0%,#0e7490_100%)] px-7 py-3.5 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_0_0_1px_rgba(34,211,238,0.35),0_10px_30px_-12px_rgba(14,165,233,0.7)] transition duration-300 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black motion-reduce:transition-none motion-reduce:hover:translate-y-0";
const ctaSecondary =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-medium text-white/85 transition-colors hover:border-cyan-300/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300";

export function SectionHeader({ id, copy }: { id: string; copy: SectionCopy }) {
  return (
    <header>
      <p className={eyebrow}>{copy.kicker}</p>
      <h2 id={id} className={h2}>
        {copy.title}
      </h2>
      {copy.lead && <div className={lead}>{copy.lead}</div>}
    </header>
  );
}

export function Bullets({ items, label, className = "" }: { items: ReactNode[]; label?: string; className?: string }) {
  return (
    <ul aria-label={label} className={`space-y-2 leading-relaxed ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5">
          <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/70" />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function IconCardGrid({ items }: { items: IconCard[] }) {
  return (
    <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((c) => {
        const Icon = c.icon;
        return (
          <article key={c.title} className={`${cardBase} p-7`}>
            <Icon aria-hidden="true" className="h-6 w-6 text-cyan-300" />
            <h3 className="mt-5 text-lg font-medium tracking-tight">{c.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-white/60">{c.body}</p>
          </article>
        );
      })}
    </div>
  );
}

function ServiceGrid({
  items,
  labels = ["Business use cases", "Key benefits"],
}: {
  items: PillarServiceSection[];
  labels?: [string, string];
}) {
  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-2">
      {items.map((s, i) => {
        const Icon = s.icon;
        return (
          <article key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className={`${cardBase} group flex scroll-mt-28 flex-col p-7 md:p-9`}>
            <div className="flex items-start justify-between gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-sky-500/20 to-cyan-400/5 text-cyan-300">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <span aria-hidden="true" className="font-mono text-xs text-white/60">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 id={`${s.id}-title`} className="mt-6 text-2xl font-medium tracking-tight">
              {s.title}
            </h3>
            <p className="mt-4 leading-relaxed text-white/60">{s.body}</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">{labels[0]}</p>
                <Bullets items={s.useCases} label={`${s.title} use cases`} className="mt-3 text-sm text-white/60" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">{labels[1]}</p>
                <Bullets items={s.benefits} label={`${s.title} benefits`} className="mt-3 text-sm text-white/60" />
              </div>
            </div>
            <div className="mt-auto pt-7">
              <Link href={s.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-100">
                {s.linkText}
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}

const dateFormat = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

function ArticleGrid({ items }: { items: ArticleCard[] }) {
  return (
    <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((a) => {
        const Icon = a.icon;
        return (
          <li key={a.href}>
            <article className={`${cardBase} group relative flex h-full flex-col overflow-hidden`}>
              <div
                aria-hidden="true"
                className="relative flex h-36 items-center justify-center overflow-hidden border-b border-white/10 bg-[radial-gradient(80%_120%_at_20%_0%,rgba(14,165,233,0.28),transparent_60%),linear-gradient(135deg,#0b1220_0%,#07090c_100%)]"
              >
                <div className="grid-pattern absolute inset-0 opacity-50" />
                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/25 bg-white/[0.04] text-cyan-300 transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-6 w-6" />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300/80">{a.category}</p>
                <h3 className="mt-3 text-lg font-medium leading-snug tracking-tight">
                  <Link href={a.href} className="after:absolute after:inset-0 after:content-[''] hover:text-cyan-100 focus-visible:outline-none">
                    {a.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{a.excerpt}</p>
                <p className="mt-auto flex flex-wrap items-center gap-x-2 pt-5 text-xs text-white/60">
                  <span>
                    {a.dateLabel ? `${a.dateLabel} ` : ""}
                    <time dateTime={a.date}>{dateFormat.format(new Date(`${a.date}T00:00:00Z`))}</time>
                  </span>
                  {a.meta && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{a.meta}</span>
                    </>
                  )}
                </p>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}

export function LinkList({ title, items }: { title: string; items: LinkItem[] }) {
  return (
    <div className={`${cardBase} p-7`}>
      <h3 className="text-lg font-medium tracking-tight">{title}</h3>
      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {items.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-white/70 transition-colors hover:bg-white/[0.04] hover:text-white"
            >
              {l.label}
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-white/30 group-hover:text-cyan-300" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function IndustriesSection({ industries }: { industries: NonNullable<LongFormPillarData["industries"]> }) {
  return (
    <section aria-labelledby="industries-heading" className={sectionBase}>
      <div className={container}>
        <SectionHeader id="industries-heading" copy={industries} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.items.map((ind) => {
            const Icon = ind.icon;
            return (
              <article key={ind.name} className={`${cardBase} flex flex-col p-6`}>
                <Icon aria-hidden="true" className="h-6 w-6 text-cyan-300" />
                <h3 className="mt-4 text-lg font-medium tracking-tight">{ind.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{ind.text}</p>
                <ul className="mt-auto space-y-1.5 pt-5">
                  {ind.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="inline-flex items-center gap-1 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-100">
                        {l.label}
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const crumbsOf = (d: LongFormPillarData): Crumb[] => {
  const parent = d.crumbParent === undefined ? { name: "Services", path: "/services" } : d.crumbParent;
  return [{ name: "Home", path: "/" }, ...(parent ? [parent] : []), { name: d.crumb, path: d.path }];
};

const stripMarkdownLinks = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export function longFormPillarMetadata(d: LongFormPillarData): Metadata {
  const url = canonicalUrl(d.path);
  return {
    title: d.title,
    description: d.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: "ClickMasters",
      title: d.title,
      description: d.description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: d.title, description: d.description },
  };
}

function JsonLd({ d }: { d: LongFormPillarData }) {
  const url = canonicalUrl(d.path);
  const img = d.hero.image;
  const offers = [...d.services.items, ...d.featureSections.flatMap((f) => f.services ?? [])]
    // Only offerings belong in the catalog, not guides or industry pages a card may link to.
    .filter((s) => /^\/(services|solutions|technologies|software-development|web-development)\//.test(s.href))
    .map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, url: canonicalUrl(s.href) },
    }));
  const schema = d.schema;
  const serviceLd = schema && {
    "@type": "Service",
    "@id": `${url}#service`,
    name: schema.serviceName,
    serviceType: schema.serviceType,
    description: d.description,
    url,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: { "@type": "Country", name: "United States" },
    ...(offers.length > 0 && {
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: schema.catalogName,
        itemListElement: offers,
      },
    }),
  };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": d.schema ? "WebPage" : "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: d.title,
        headline: d.h1,
        description: d.description,
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORGANIZATION_ID },
        ...(d.schema && { about: { "@id": `${url}#service` } }),
        ...(d.itemList && {
          mainEntity: {
            "@type": "ItemList",
            itemListElement: d.itemList.map((item, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: item.name,
              url: canonicalUrl(item.url),
            })),
          },
        }),
        breadcrumb: { "@id": `${url}#breadcrumb` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}${img.src}`,
          width: img.width,
          height: img.height,
          caption: img.alt,
        },
      },
      ...(serviceLd ? [serviceLd] : []),
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url,
        mainEntity: d.faq.items.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: stripMarkdownLinks(f.answer) },
        })),
      },
      { ...breadcrumbJsonLd(crumbsOf(d)), "@id": `${url}#breadcrumb` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function HeroFigure({ img, priority = false }: { img: LongFormPillarData["hero"]["image"]; priority?: boolean }) {
  return (
    <figure className={`${priority ? "reveal-scale stagger-2 " : ""}relative`}>
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[2rem] bg-[radial-gradient(60%_60%_at_50%_50%,rgba(34,211,238,0.18),transparent_70%)] blur-2xl"
      />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-2 shadow-[0_40px_120px_-40px_rgba(14,165,233,0.45)]">
        <Image
          src={img.src}
          alt={img.alt}
          width={img.width}
          height={img.height}
          priority={priority}
          sizes="(min-width: 1024px) 520px, 92vw"
          className="h-auto w-full rounded-[1.35rem]"
        />
      </div>
      <figcaption className="sr-only">{img.caption}</figcaption>
    </figure>
  );
}

export function LongFormPillar({ d }: { d: LongFormPillarData }) {
  const crumbs = crumbsOf(d);
  const img = d.hero.image;
  return (
    <main className="min-h-screen overflow-x-clip bg-[#050505] text-white">
      <JsonLd d={d} />

      {/* Hero */}
      <section aria-labelledby="hero-heading" className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-36">
        <div aria-hidden="true" className="grid-pattern absolute inset-0 opacity-60" />
        <div aria-hidden="true" className="floating-orb -left-32 top-10 h-[420px] w-[420px] bg-sky-500/15" />
        <div aria-hidden="true" className="floating-orb -right-24 bottom-0 h-[360px] w-[360px] bg-cyan-400/10 [animation-delay:-8s]" />

        <div className={`${container} relative`}>
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/60">
              {crumbs.map((crumb, i) => (
                <li key={crumb.path} className="flex items-center gap-1.5">
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page" className="text-white/75">
                      {crumb.name}
                    </span>
                  ) : (
                    <>
                      <HoverPrefetchLink href={crumb.path} className="transition-colors hover:text-white">
                        {crumb.name}
                      </HoverPrefetchLink>
                      <ChevronRight aria-hidden="true" className="h-3 w-3 text-white/25" />
                    </>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className={`${eyebrow} reveal-up`}>{d.hero.kicker}</p>
              <h1 id="hero-heading" className="reveal-up stagger-1 mt-5 text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
                {d.h1}
              </h1>
              <p className="reveal-up stagger-2 mt-7 max-w-xl text-lg leading-relaxed text-white/65">{d.hero.intro}</p>
              <ul className="reveal-up stagger-3 mt-7 grid max-w-xl gap-2.5 text-sm text-white/70 sm:grid-cols-2">
                {d.hero.points.map((v) => (
                  <li key={v} className="flex items-center gap-2.5">
                    <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-300" />
                    {v}
                  </li>
                ))}
              </ul>
              <div className="reveal-up stagger-4 mt-10 flex flex-wrap gap-3">
                <Link href={d.hero.ctas?.primary.href ?? "/contact"} className={ctaPrimary}>
                  {d.hero.ctas?.primary.label ?? "Start Your Project"}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                </Link>
                {d.hero.ctas ? (
                  <Link href={d.hero.ctas.secondary.href} className={ctaSecondary}>
                    {d.hero.ctas.secondary.label}
                  </Link>
                ) : (
                  <a href="#services" className={ctaSecondary}>
                    {d.hero.exploreLabel}
                  </a>
                )}
              </div>
            </div>

            {d.hero.form ? <HeroFormCard {...d.hero.form} /> : <HeroFigure img={img} priority />}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section aria-labelledby="intro-heading" className={sectionBase}>
        <div className={container}>
          {d.hero.form ? (
            <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
              <SectionHeader id="intro-heading" copy={d.intro} />
              <HeroFigure img={img} />
            </div>
          ) : (
            <SectionHeader id="intro-heading" copy={d.intro} />
          )}
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {d.intro.cards.map((card) => (
              <article key={card.title} className={`${cardBase} p-7 md:p-8`}>
                <h3 className="text-xl font-medium tracking-tight">{card.title}</h3>
                {Array.isArray(card.body) ? (
                  <Bullets items={card.body} className="mt-4 text-white/60" />
                ) : (
                  <p className="mt-3 leading-relaxed text-white/60">{card.body}</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Core services */}
      <section id="services" aria-labelledby="services-heading" className={`${sectionBase} scroll-mt-24`}>
        <div className={container}>
          <SectionHeader id="services-heading" copy={d.services} />

          <nav aria-label={d.services.navLabel} className="mt-10">
            <ul className="flex flex-wrap gap-2">
              {d.services.items.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="inline-flex rounded-full border border-white/10 px-4 py-2 text-sm text-white/65 transition-colors hover:border-cyan-400/40 hover:text-white"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ServiceGrid items={d.services.items} labels={d.services.listLabels} />
        </div>
      </section>

      {d.featureSections.map((f) => (
        <section key={f.id} aria-labelledby={`${f.id}-heading`} className={sectionBase}>
          <div className={container}>
            <SectionHeader id={`${f.id}-heading`} copy={f} />
            {f.services && <ServiceGrid items={f.services} />}
            {f.items && <IconCardGrid items={f.items} />}
            {f.articles && <ArticleGrid items={f.articles} />}
            {f.links && (
              <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {f.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={`${cardBase} group flex h-full flex-col p-5`}>
                      <span className="flex items-center justify-between gap-3 font-medium text-white/85 group-hover:text-white">
                        {l.label}
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-white/30 group-hover:text-cyan-300" />
                      </span>
                      {l.text && <span className="mt-2 text-sm leading-relaxed text-white/60">{l.text}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {f.footer && <div className="mt-8 text-sm text-white/55">{f.footer}</div>}
          </div>
        </section>
      ))}

      {/* Industries */}
      {d.industries && <IndustriesSection industries={d.industries} />}

      {/* Technology */}
      {d.technology && (
        <section aria-labelledby="tech-heading" className={sectionBase}>
          <div className={container}>
            <SectionHeader id="tech-heading" copy={d.technology} />
            <IconCardGrid items={d.technology.items} />
          </div>
        </section>
      )}

      {/* Process */}
      {d.process && (
        <section aria-labelledby="process-heading" className={sectionBase}>
          <div className={container}>
            <SectionHeader id="process-heading" copy={d.process} />
            <ol className="relative mt-14 space-y-5 before:absolute before:bottom-6 before:left-[23px] before:top-6 before:w-px before:bg-gradient-to-b before:from-cyan-400/50 before:via-white/10 before:to-transparent md:before:left-[27px]">
              {d.process.steps.map((step, i) => (
                <li key={step.title} className="relative flex gap-5 md:gap-7">
                  <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-[#0a0b0d] font-mono text-sm text-cyan-200 md:h-14 md:w-14">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className={`${cardBase} flex-1 p-6`}>
                    <h3 className="text-lg font-medium tracking-tight">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Why ClickMasters */}
      <section aria-labelledby="why-heading" className={sectionBase}>
        <div className={container}>
          <SectionHeader id="why-heading" copy={d.reasons} />
          <IconCardGrid items={d.reasons.items.map((r) => ({ icon: r.icon, title: r.title, body: r.text }))} />
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="related-heading" className={sectionBase}>
        <div className={container}>
          <SectionHeader id="related-heading" copy={{ kicker: "Keep exploring", title: d.related.title }} />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <LinkList title={d.related.listTitles?.[0] ?? "Related services"} items={d.related.services} />
            <LinkList title={d.related.listTitles?.[1] ?? "Related solutions"} items={d.related.solutions} />
            {d.related.guides && (
              <div className="lg:col-span-2">
                <LinkList title="Guides and insights" items={d.related.guides} />
              </div>
            )}
          </div>

          <h3 className="mt-14 text-lg font-medium tracking-tight">Related practices</h3>
          <ul className={`mt-5 grid gap-4 sm:grid-cols-2 ${d.related.pillars.length > 5 ? "lg:grid-cols-3" : "lg:grid-cols-5"}`}>
            {d.related.pillars.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className={`${cardBase} group flex h-full flex-col p-5`}>
                  <span className="flex items-center justify-between gap-2 font-medium">
                    {p.title}
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-white/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                  </span>
                  <span className="mt-2 text-xs leading-relaxed text-white/60">{p.text}</span>
                </Link>
              </li>
            ))}
          </ul>

          <h3 className="mt-14 text-lg font-medium tracking-tight">Case studies</h3>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {d.related.caseStudies.map((c) => (
              <li key={c.href}>
                <Link href={c.href} className={`${cardBase} group flex h-full items-center justify-between gap-4 p-5 text-sm text-white/75 hover:text-white`}>
                  {c.title}
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-white/35 group-hover:text-cyan-300" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-white/60">
            Browse all <A href="/case-studies">{d.related.caseStudiesAnchor}</A>.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className={sectionBase}>
        <div className={container}>
          <SectionHeader id="faq-heading" copy={{ kicker: "FAQ", title: d.faq.title }} />
          <div className="mt-12">
            <FAQAccordion faqs={d.faq.items} />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section aria-labelledby="final-cta-heading" className="px-6 pb-28 pt-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-[#08090b] px-8 py-16 text-center md:px-16 md:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_0%,rgba(14,165,233,0.22),transparent_70%)]" />
          <div aria-hidden="true" className="grid-pattern absolute inset-0 opacity-50" />
          <div className="relative">
            <h2 id="final-cta-heading" className="mx-auto max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
              {d.finalCta.title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">{d.finalCta.text}</p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className={ctaPrimary}>
                Start Your Project
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
              </Link>
              <Link
                href={d.finalCta.secondary?.href ?? "/contact"}
                className="text-sm font-medium text-white/75 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                {d.finalCta.secondary?.label ?? "Contact ClickMasters"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}


/** Shared class names so service pages built from these blocks match the pillars. */
export const pillarStyles = {
  container,
  eyebrow,
  h2,
  lead,
  cardBase,
  sectionBase,
  ctaPrimary,
  ctaSecondary,
} as const;

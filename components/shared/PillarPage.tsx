import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { canonicalUrl } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { PILLARS, pillarPhrase, type Pillar } from "@/lib/pillars";
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  breadcrumbJsonLd,
  serializeJsonLd,
  type Crumb,
} from "@/lib/structured-data";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { HoverPrefetchLink } from "@/components/shared/HoverPrefetchLink";

export function pillarMetadata(pillar: Pillar): Metadata {
  const url = canonicalUrl(pillar.path);
  return {
    title: pillar.metaTitle,
    description: pillar.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      images: [DEFAULT_OG_IMAGE],
      title: pillar.metaTitle,
      description: pillar.metaDescription,
      url,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: pillar.metaTitle,
      description: pillar.metaDescription,
    },
  };
}

const crumbsFor = (pillar: Pillar): Crumb[] => {
  const parent =
    pillar.breadcrumbParent === undefined
      ? { label: "Services", href: "/services" }
      : pillar.breadcrumbParent;
  return [
    { name: "Home", path: "/" },
    ...(parent ? [{ name: parent.label, path: parent.href.replace(/\/+$/, "") || "/" }] : []),
    { name: pillar.name, path: pillar.path },
  ];
};

function PillarJsonLd({ pillar }: { pillar: Pillar }) {
  const url = canonicalUrl(pillar.path);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        name: pillar.h1,
        description: pillar.metaDescription,
        url,
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORGANIZATION_ID },
        about: { "@id": `${url}#service` },
        hasPart: pillar.services.map((s) => ({
          "@type": "WebPage",
          name: s.label,
          url: canonicalUrl(s.href),
        })),
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `${pillar.name} Services`,
        serviceType: pillar.name,
        description: pillar.metaDescription,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "United States" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${pillar.name} Services`,
          itemListElement: pillar.services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.label, url: canonicalUrl(s.href) },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url,
        mainEntity: pillar.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      breadcrumbJsonLd(crumbsFor(pillar)),
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/45">
        {crumbs.map((crumb, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-1.5">
              {last ? (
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
          );
        })}
      </ol>
    </nav>
  );
}

const eyebrow = "text-xs uppercase tracking-[0.3em] text-white/40";
const h2 = "text-3xl font-medium tracking-tight md:text-4xl";
const card = "rounded-2xl border border-white/10 bg-white/[0.02]";
const chip =
  "inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/70 transition-colors hover:border-cyan-400/40 hover:text-white";

export function PillarPage({ pillar }: { pillar: Pillar }) {
  const sibling = PILLARS[pillar.sibling];

  return (
    <main className="min-h-screen bg-[#050505] px-6 pb-24 pt-32 text-white">
      <PillarJsonLd pillar={pillar} />
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs crumbs={crumbsFor(pillar)} />

        {/* Intro */}
        <header className="max-w-3xl">
          <p className={`mb-4 ${eyebrow}`}>{pillar.eyebrow}</p>
          <h1 className="text-4xl font-medium tracking-tight md:text-6xl">{pillar.h1}</h1>
          {pillar.intro.map((p) => (
            <p key={p} className="mt-6 text-lg leading-relaxed text-white/60">
              {p}
            </p>
          ))}
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-chrome px-7 py-3.5 text-sm font-medium text-[#050505] transition hover:-translate-y-0.5"
            >
              Discuss your project
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white"
            >
              Explore {pillarPhrase(pillar)} services
            </a>
          </div>
        </header>

        {/* Supporting services */}
        <section id="services" aria-labelledby="services-heading" className="mt-24 scroll-mt-28">
          <p className={eyebrow}>What we offer</p>
          <h2 id="services-heading" className={`mt-3 ${h2}`}>
            Our {pillarPhrase(pillar)} services
          </h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {pillar.services.map((service) =>
              service.useCases || service.more ? (
                <li key={service.href}>
                  <ServiceCard service={service} />
                </li>
              ) : (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className={`group flex h-full flex-col ${card} p-6 transition-colors hover:border-cyan-400/30 hover:bg-white/[0.04] md:p-7`}
                >
                  <h3 className="flex items-start justify-between gap-3 text-xl font-medium tracking-tight">
                    {service.label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300"
                    />
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{service.summary}</p>
                  <p className="mt-auto border-t border-white/[0.06] pt-4 text-xs text-white/45">
                    <span className="text-white/30">Best for: </span>
                    {service.bestFor}
                  </p>
                </Link>
              </li>
              ),
            )}
          </ul>
        </section>

        {/* Which service fits */}
        <section aria-labelledby="chooser-heading" className="mt-24">
          <p className={eyebrow}>Choosing the right service</p>
          <h2 id="chooser-heading" className={`mt-3 ${h2}`}>
            Which {pillarPhrase(pillar)} service do you need?
          </h2>
          <dl className={`mt-10 divide-y divide-white/[0.06] ${card}`}>
            {pillar.chooser.map((row) => (
              <div
                key={row.need}
                className="grid gap-2 px-6 py-5 md:grid-cols-[1fr_auto] md:items-center md:gap-8 md:px-8"
              >
                <dt className="text-white/75">&ldquo;{row.need}&rdquo;</dt>
                <dd>
                  <Link
                    href={row.service.href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                  >
                    {row.service.label}
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {pillar.midCta && (
          <section
            aria-labelledby="mid-cta-heading"
            className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-cyan-400/20 bg-[radial-gradient(120%_120%_at_0%_0%,rgba(14,165,233,0.14),transparent_60%)] p-8 md:flex-row md:items-center md:p-10"
          >
            <div className="max-w-2xl">
              <h2 id="mid-cta-heading" className="text-2xl font-medium tracking-tight md:text-3xl">
                {pillar.midCta.title}
              </h2>
              <p className="mt-3 text-white/60">{pillar.midCta.text}</p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-chrome px-7 py-3.5 text-sm font-medium text-[#050505] transition hover:-translate-y-0.5"
            >
              {pillar.midCta.label}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </section>
        )}

        {/* How we deliver */}
        <section aria-labelledby="approach-heading" className="mt-24">
          <p className={eyebrow}>How we work</p>
          <h2 id="approach-heading" className={`mt-3 ${h2}`}>
            How we deliver {pillarPhrase(pillar)} projects
          </h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {pillar.capabilities.map((cap, i) => (
              <li key={cap.title} className={`${card} p-6 md:p-7`}>
                <div className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-3 text-lg font-medium tracking-tight">{cap.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{cap.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-white/55">
            Every project follows the same{" "}
            <Link href="/process" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
              six-phase delivery process
            </Link>
            , with fixed milestones and regular demos.
          </p>
        </section>

        {/* Technologies & industries */}
        <section aria-labelledby="stack-heading" className="mt-24 grid gap-12 lg:grid-cols-2">
          <div>
            <p className={eyebrow}>Technology</p>
            <h2 id="stack-heading" className={`mt-3 ${h2}`}>
              Technologies we build with
            </h2>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {pillar.technologies.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} className={chip}>
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={eyebrow}>Industries</p>
            <h2 className={`mt-3 ${h2}`}>Industries we serve</h2>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {pillar.industries.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} className={chip}>
                    {t.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/industries" className={chip}>
                  All industries
                </Link>
              </li>
            </ul>
          </div>
        </section>

        {/* Further reading */}
        <section aria-labelledby="reading-heading" className="mt-24">
          <p className={eyebrow}>Plan and compare</p>
          <h2 id="reading-heading" className={`mt-3 ${h2}`}>
            Guides for planning your project
          </h2>
          <ul className="mt-10 grid gap-3 md:grid-cols-2">
            {pillar.reading.map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-white/[0.07] bg-white/[0.015] px-5 py-4 text-white/75 transition-colors hover:border-white/20 hover:text-white"
                >
                  {r.label}
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-white/35 transition-transform group-hover:translate-x-0.5 group-hover:text-cyan-300"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-heading" className="mt-24">
          <p className={eyebrow}>FAQ</p>
          <h2 id="faq-heading" className={`mt-3 mb-10 ${h2}`}>
            {pillar.name} questions, answered
          </h2>
          <FAQAccordion faqs={pillar.faqs} />
        </section>

        {/* Sibling pillar + CTA */}
        <section className="mt-24 grid gap-5 lg:grid-cols-[1fr_1.4fr]">
          <Link
            href={sibling.path}
            className={`group flex flex-col justify-between ${card} p-8 transition-colors hover:border-cyan-400/30 md:p-10`}
          >
            <span className={eyebrow}>Related practice</span>
            <span className="mt-6 flex items-center gap-2 text-2xl font-medium tracking-tight">
              {sibling.name} services
              <ArrowUpRight
                aria-hidden="true"
                className="h-5 w-5 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300"
              />
            </span>
            <span className="mt-3 text-sm leading-relaxed text-white/55">
              {sibling.services.slice(0, 4).map((s) => s.label).join(", ")} and more.
            </span>
          </Link>
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-12">
            <h2 className="text-2xl font-medium tracking-tight md:text-4xl">
              Ready to scope your {pillarPhrase(pillar)} project?
            </h2>
            <p className="mt-4 max-w-xl text-white/60">
              Tell us what you want to build. We will review it and reply with a
              recommended approach, then a written quote with milestones and an expected timeline.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-chrome px-7 py-3.5 text-sm font-medium text-[#050505] transition hover:-translate-y-0.5"
            >
              Start your project
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

/** Service card with use cases and related links (not one big link, so the related links stay valid HTML). */
function ServiceCard({ service }: { service: Pillar["services"][number] }) {
  return (
    <article className={`group flex h-full flex-col ${card} p-6 transition-colors hover:border-cyan-400/30 hover:bg-white/[0.04] md:p-7`}>
      <h3 className="text-xl font-medium tracking-tight">
        <Link href={service.href} className="flex items-start justify-between gap-3 hover:text-cyan-100">
          {service.label}
          <ArrowUpRight
            aria-hidden="true"
            className="mt-1 h-4 w-4 shrink-0 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300"
          />
        </Link>
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-white/60">{service.summary}</p>
      {service.useCases && (
        <ul className="mt-4 space-y-1.5 text-sm text-white/55" aria-label={`${service.label} use cases`}>
          {service.useCases.map((u) => (
            <li key={u} className="flex gap-2">
              <span aria-hidden="true" className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-cyan-300/70" />
              {u}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-auto pt-5">
        {service.more && (
          <ul className="mb-4 flex flex-wrap gap-2" aria-label={`Related to ${service.label}`}>
            {service.more.map((m) => (
              <li key={m.href}>
                <Link
                  href={m.href}
                  className="inline-flex rounded-full border border-white/10 px-3 py-1 text-xs text-white/65 transition-colors hover:border-cyan-400/40 hover:text-white"
                >
                  {m.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
        <p className="border-t border-white/[0.06] pt-4 text-xs text-white/45">
          <span className="text-white/30">Best for: </span>
          {service.bestFor}
        </p>
      </div>
    </article>
  );
}

/** "Part of …" block for supporting service pages: link up to the pillar and across to siblings. */
export function PillarBacklink({ pillar, currentUrl }: { pillar: Pillar; currentUrl: string }) {
  const current = currentUrl.replace(/\/+$/, "");
  const siblings = pillar.services.filter((s) => s.href.replace(/\/+$/, "") !== current);
  return (
    <section
      aria-labelledby="pillar-backlink-heading"
      className="bg-[#050505] px-6 py-16 text-white"
    >
      <div className="mx-auto max-w-6xl rounded-2xl border border-white/10 bg-white/[0.02] p-8 md:p-10">
        <p className="text-xs uppercase tracking-[0.3em] text-white/40">Part of our practice</p>
        <h2 id="pillar-backlink-heading" className="mt-3 text-2xl font-medium tracking-tight md:text-3xl">
          <Link
            href={pillar.path}
            className="inline-flex items-center gap-2 transition-colors hover:text-cyan-200"
          >
            {pillar.name} services
            <ArrowRight aria-hidden="true" className="h-5 w-5 text-cyan-300" />
          </Link>
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/55">
          This service is one of our {pillarPhrase(pillar)} capabilities. Explore the full
          overview, or see the related services below.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {siblings.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className={chip}>
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

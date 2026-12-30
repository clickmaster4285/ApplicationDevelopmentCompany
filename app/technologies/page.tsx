import { Metadata } from "next";
import Link from "next/link";
import technologiesData from "@/content/technologies";
import { canonicalUrl } from "@/lib/site";
import { withEditedSeo } from "@/lib/cms/metadata";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { normalizePageMarkdown } from "@/lib/markdown";
import { BreadcrumbJsonLd } from "@/components/shared/PageJsonLd";

// Hub for the /technologies/[slug] pages (mirrors /platforms). Content pages
// link to /technologies/, which previously returned 404.
// React Native has its own service page under Mobile App Development.
const MOVED_CARD = {
  href: "/mobile-app-development/react-native",
  heading: "React Native App Development",
  description:
    "iOS and Android apps with React Native: new apps, mobile versions of React products, takeovers and upgrades.",
};

const title = "Technologies We Build With | ClickMasters";
const description =
  "The languages, frameworks, cloud platforms and AI tools ClickMasters engineers use: React, Next.js, Node.js, Python, .NET, AWS, Kubernetes, OpenAI and more.";

const baseMetadata: Metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl("/technologies") },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title,
    description,
    url: canonicalUrl("/technologies"),
    type: "website",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo("/technologies", baseMetadata);
}

export default function Page() {
  return (
    <main className="min-h-screen bg-[#050505] px-6 pb-24 pt-32 text-white">
      <BreadcrumbJsonLd
        path="/technologies"
        name="Technologies"
        pageType="CollectionPage"
        description={description}
      />
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/40">
          Our technology stack
        </p>
        <h1 className="text-4xl font-medium tracking-tight md:text-6xl">
          Technologies We Build With
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/60">
          Proven languages, frameworks, databases, cloud platforms and AI tools, chosen for
          your requirements and the team that will maintain the software. For off-the-shelf
          systems we extend and integrate, see our{" "}
          <Link href="/platforms" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
            platform development services
          </Link>
          .
        </p>
        <h2 className="mt-12 text-xl font-medium tracking-tight text-white/80">
          Technologies we work with ({technologiesData.pages.length + 1})
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {technologiesData.pages.map((page) => {
            const heading =
              normalizePageMarkdown(page.content).match(/^#\s+(.+)$/m)?.[1] ??
              page.meta.title.split(" | ")[0];
            return (
              <li key={page.url}>
                <Link
                  href={page.url}
                  className="block h-full rounded-xl border border-white/10 p-5 text-white/80 transition-colors hover:border-white/30 hover:text-white"
                >
                  <span className="block">{heading}</span>
                  <span className="mt-3 block text-sm leading-relaxed text-white/50">
                    {page.meta.description}
                  </span>
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              href={MOVED_CARD.href}
              className="block h-full rounded-xl border border-white/10 p-5 text-white/80 transition-colors hover:border-white/30 hover:text-white"
            >
              <span className="block">{MOVED_CARD.heading}</span>
              <span className="mt-3 block text-sm leading-relaxed text-white/50">{MOVED_CARD.description}</span>
            </Link>
          </li>
        </ul>
      </div>
    </main>
  );
}

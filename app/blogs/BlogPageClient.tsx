// Blog index. Renders only the real posts from content/blogs.ts, each linking
// to its article. (Previously a client-side showcase of hardcoded demo posts
// with invented authors and claims; replaced 2026-12-23.) Server component:
// only the newsletter form hydrates.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NewsletterForm } from "@/components/landingPage/NewsletterForm";

export type BlogIndexPost = {
  href: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  tags: string[];
};

function formatDate(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

function Meta({ post }: { post: BlogIndexPost }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.15em] text-white/60">
      <span>{post.category}</span>
      <span aria-hidden="true" className="h-3 w-px bg-white/15" />
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden="true" className="h-3 w-px bg-white/15" />
      <span>{post.readTime}</span>
    </p>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Topics">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-white/60"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

export function BlogPage({ posts }: { posts: BlogIndexPost[] }) {
  const [featured, ...rest] = posts;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(34,211,238,0.06)_0%,_transparent_60%)]" />

      {/* Header */}
      <div className="relative mx-auto w-full max-w-6xl px-6 pb-12 pt-32">
        <p className="flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] text-white/60">
          <span>Insights</span>
          <span aria-hidden="true" className="h-px w-16 bg-white/15" />
          <span>
            {posts.length} {posts.length === 1 ? "article" : "articles"}
          </span>
        </p>
        <h1 className="mt-6 text-5xl font-medium leading-[0.98] tracking-[-0.03em] md:text-7xl">
          The ClickMasters <span className="text-white/40">Blog</span>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/60">
          Practical articles on planning, building and running business software, from the ClickMasters
          application development team.
        </p>
      </div>

      {/* Featured (newest) */}
      {featured && (
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-12">
          <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/[0.06] via-white/[0.02] to-transparent p-8 transition-colors hover:border-cyan-300/30 lg:p-12">
            <p className="text-[11px] uppercase tracking-[0.3em] text-cyan-300/80">Latest article</p>
            <div className="mt-4">
              <Meta post={featured} />
            </div>
            <h2 className="mt-4 max-w-3xl text-2xl font-medium leading-tight lg:text-4xl">
              <Link href={featured.href} className="after:absolute after:inset-0 group-hover:text-cyan-100">
                {featured.title}
              </Link>
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/60 lg:text-base">{featured.excerpt}</p>
            <div className="mt-6">
              <Tags tags={featured.tags} />
            </div>
            <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cyan-200">
              Read the article
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </p>
          </article>
        </div>
      )}

      {/* Other articles */}
      {rest.length > 0 && (
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-20">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/60">More articles</h2>
          <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <li key={post.href}>
                <article className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-cyan-300/30 hover:bg-white/[0.035] lg:p-7">
                  <Meta post={post} />
                  <h3 className="mt-4 text-xl font-medium leading-tight">
                    <Link href={post.href} className="after:absolute after:inset-0 group-hover:text-cyan-100">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/60">{post.excerpt}</p>
                  <div className="mt-auto pt-5">
                    <Tags tags={post.tags} />
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Newsletter */}
      <div className="relative mx-auto w-full max-w-6xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.02] to-transparent p-8 lg:p-12">
          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-white/60">Stay in the loop</p>
              <h2 className="mt-2 text-2xl font-medium lg:text-3xl">Get new articles by email</h2>
              <p className="mt-1 max-w-md text-sm text-white/60">We send an email when a new article is published.</p>
            </div>
            <div className="w-full md:w-auto">
              <NewsletterForm
                list="the ClickMasters blog digest"
                placeholder="Enter your email"
                buttonLabel="Subscribe"
                formClassName="flex flex-col sm:flex-row gap-3 w-full md:w-auto"
                inputClassName="flex-1 min-w-[200px] px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/50 text-sm focus:outline-none focus:border-white/30 transition-colors"
                buttonClassName="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-white text-sm font-medium transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default BlogPage;

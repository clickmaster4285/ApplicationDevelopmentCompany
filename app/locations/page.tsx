import Link from "next/link";
import { ArrowUpRight, Clock3, FileText, Globe, MapPin, Video } from "lucide-react";
import { cityLinks, directoryLetters } from "@/lib/location-directory";
import { PROCESS_STEPS } from "@/lib/process-steps";
import { BreadcrumbJsonLd } from "@/components/shared/PageJsonLd";
import { metadata as layoutMetadata } from "./layout";

// Service-area page. ClickMasters works with clients remotely; the only
// location the company publishes is "San Francisco · Remote" (see /contact and
// the footer). Do not add offices, addresses, team sizes or local statistics
// here unless they are verified by the business.

// Noise overlay background image (defined outside component to avoid template literal issues)
const noiseBackgroundImage = "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")";

const facts = [
  {
    icon: <MapPin className="h-6 w-6" />,
    value: "San Francisco",
    label: "Based in · working remotely",
  },
  {
    icon: <Globe className="h-6 w-6" />,
    value: "USA-wide",
    label: "Remote delivery",
  },
  {
    icon: <Clock3 className="h-6 w-6" />,
    value: "24 hours",
    label: "Target reply time",
  },
];

const remoteWorking = [
  {
    icon: <Video className="h-5 w-5" />,
    title: "Regular updates and demos",
    body: "Discovery, design reviews and progress demos take place remotely, so your team can take part from wherever it works. Work is delivered in milestones you can see and test, rather than only at the end.",
  },
  {
    icon: <FileText className="h-5 w-5" />,
    title: "Scope, milestones and quotes in writing",
    body: "Once we understand your requirements we prepare a free quote that sets out what is included, the milestones and the expected timeline. If your idea is confidential, we can sign an NDA before detailed discussions.",
  },
  {
    icon: <Clock3 className="h-5 w-5" />,
    title: "Tell us where you are based",
    body: "When you get in touch, let us know your location and time zone so we can agree meeting times that work for both sides from the start.",
  },
];

export default function LocationsPage() {
  const cities = cityLinks();
  const letters = directoryLetters();

  return (
    <main className="relative bg-[#050505] overflow-hidden min-h-screen text-white">
      <BreadcrumbJsonLd
        path="/locations"
        name="Locations"
        pageType="CollectionPage"
        description={layoutMetadata.description ?? undefined}
      />
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.015)_0%,_transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(59,130,246,0.03)_0%,_transparent_60%)] pointer-events-none" />

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:80px_80px] pointer-events-none" />

      {/* Noise overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{ backgroundImage: noiseBackgroundImage, mixBlendMode: "overlay" }}
      />

      {/* Header */}
      <div className="relative w-full max-w-[85vw] mx-auto px-6 pt-32 pb-12">
        <div className="flex items-center gap-4 mb-5">
          <span className="text-[10px] uppercase tracking-[0.4em] text-white/20">
            — Where We Work
          </span>
          <span className="h-px w-12 bg-white/10" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/20">
            Remote Delivery
          </span>
        </div>
        <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-0.03em] leading-[0.95] max-w-4xl">
          Application Development{" "}
          <span className="text-white/20">Across the USA</span>
        </h1>
        <div className="max-w-2xl mt-6 space-y-4 text-white/45 text-base leading-relaxed">
          <p>
            ClickMasters is an application development company based in San
            Francisco that works with clients remotely. We build custom web,
            mobile and business applications for startups, growing companies
            and enterprise teams across the United States.
          </p>
          <p>
            We do not run local offices in the cities listed on this site.
            Instead, every project follows the same remote process: clear
            planning, regular demos, written milestones and ongoing support
            after launch — so where your business is located does not change
            how we work with you.
          </p>
        </div>
      </div>

      {/* Facts */}
      <div className="relative w-full max-w-[85vw] mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="relative text-center p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-white/10 hover:bg-white/[0.04] transition-all group"
            >
              <div className="flex justify-center mb-3 text-primary/80 group-hover:text-primary transition-colors">
                {fact.icon}
              </div>
              <div className="text-2xl md:text-3xl font-light text-white leading-[1.1]">
                {fact.value}
              </div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-white/30 mt-2 font-medium">
                {fact.label}
              </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-primary transition-all duration-500 group-hover:w-1/2" />
            </div>
          ))}
        </div>
      </div>

      {/* How remote delivery works */}
      <section className="relative w-full max-w-[85vw] mx-auto px-6 pb-16">
        <h2 className="text-white text-3xl md:text-5xl font-medium tracking-[-0.03em] leading-[1.02] mb-4">
          How we work with clients remotely
        </h2>
        <p className="mb-8 max-w-2xl text-sm md:text-base leading-relaxed text-white/45">
          Working remotely does not mean working at a distance from your goals.
          These are the practical arrangements every client can expect,
          wherever they are based.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {remoteWorking.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 lg:p-8 hover:border-white/15 transition-colors"
            >
              <span className="mb-5 grid h-10 w-10 place-items-center rounded-full border border-primary/30 bg-primary/10 text-primary">
                {item.icon}
              </span>
              <h3 className="text-xl font-medium text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/50">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="relative w-full max-w-[85vw] mx-auto px-6 pb-16">
        <h2 className="text-white text-3xl md:text-5xl font-medium tracking-[-0.03em] leading-[1.02] mb-8">
          The same process in every city
        </h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROCESS_STEPS.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-white/5 bg-white/[0.02] p-6"
            >
              <span className="text-xs tracking-[0.3em] text-white/30">0{index + 1}</span>
              <h3 className="mt-3 text-lg font-medium text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/50">{step.desc}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-white/45">
          <Link href="/process" className="underline underline-offset-4 hover:text-white">
            Read more about our application development process
          </Link>
        </p>
      </section>

      {/* City directory */}
      <section className="relative w-full max-w-[85vw] mx-auto px-6 pb-16">
        <h2 className="text-white text-3xl md:text-5xl font-medium tracking-[-0.03em] leading-[1.02] mb-4">
          Cities and states we serve
        </h2>
        <p className="mb-6 max-w-2xl text-sm md:text-base leading-relaxed text-white/45">
          We have {cities.length} city and state pages describing how we work
          with businesses in each area. Browse them alphabetically, or{" "}
          <Link href="/locations/directory" className="underline underline-offset-4 hover:text-white">
            view the full city directory
          </Link>
          .
        </p>
        <nav aria-label="Cities by letter" className="flex flex-wrap gap-2">
          {letters.map((letter) => (
            <Link
              key={letter}
              href={`/locations/directory/${letter.toLowerCase()}`}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-sm text-white/60 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white"
            >
              {letter}
            </Link>
          ))}
        </nav>
      </section>

      {/* CTA Section */}
      <div className="relative w-full max-w-[85vw] mx-auto px-6 pb-24">
        <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent p-10 lg:p-14">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.03)_0%,_transparent_70%)] pointer-events-none" />
          <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl" />

          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl lg:text-3xl font-medium text-white">
                Tell us where your team is{" "}
                <span className="text-white/20">and what you need</span>
              </h2>
              <p className="text-white/30 text-sm max-w-lg mt-2">
                Share your idea, your location and your timeline. We aim to
                reply within 24 hours with questions or suggested next steps.
              </p>
            </div>

            <Link
              href="/contact"
              className="group px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-white text-sm font-medium transition-all whitespace-nowrap flex items-center gap-2 self-start md:self-auto"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

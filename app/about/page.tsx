import { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { About } from "@/components/landingPage/AboutUs";
import { canonicalUrl } from "@/lib/site";
import { withEditedSeo } from "@/lib/cms/metadata";
import { PROCESS_STEPS } from "@/lib/process-steps";
import { BreadcrumbJsonLd } from "@/components/shared/PageJsonLd";

const baseMetadata: Metadata = {
  title: "About ClickMasters | Application Development Company",
  description:
    "Learn about ClickMasters, an application development company that plans, designs, builds and supports custom web, mobile and business applications.",
  alternates: {
    canonical: canonicalUrl("/about"),
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return withEditedSeo("/about", baseMetadata);
}

// Only services that have a live page on this site are listed here.
const capabilities = [
  {
    title: "Mobile applications",
    body: "Native iOS and Android apps, or a single cross-platform codebase when that suits the budget and timeline better.",
    links: [
      { label: "Mobile app development", href: "/mobile-app-development/mobile-development" },
      { label: "iOS", href: "/mobile-app-development/ios-development" },
      { label: "Android", href: "/mobile-app-development/android-development" },
      { label: "Cross-platform", href: "/mobile-app-development/cross-platform-development" },
    ],
  },
  {
    title: "Web applications & SaaS",
    body: "Browser-based products, customer portals and subscription software, built to handle more users and features over time.",
    links: [
      { label: "Web applications", href: "/web-development/web-application-development" },
      { label: "SaaS development", href: "/software-development/saas-development" },
      { label: "Progressive web apps", href: "/services/progressive-web-app-development" },
    ],
  },
  {
    title: "Custom & enterprise software",
    body: "Internal systems for operations, workflows and reporting — including tools that replace spreadsheets and manual processes.",
    links: [
      { label: "Custom applications", href: "/services/custom-application-development" },
      { label: "Enterprise web development", href: "/web-development/enterprise-web-development" },
      { label: "ERP software", href: "/services/erp-software-development" },
    ],
  },
  {
    title: "AI applications",
    body: "Assistants, chatbots and AI features added to new or existing products, tested like any other part of the application before launch.",
    links: [
      { label: "AI applications", href: "/services/ai-application-development" },
      { label: "Chatbots", href: "/services/chatbot-development" },
      { label: "Generative AI", href: "/ai-data-cloud-development/generative-ai-development" },
    ],
  },
  {
    title: "Integration, cloud & modernization",
    body: "Connecting the tools you already use, moving applications to the cloud, and rebuilding aging systems without losing what works.",
    links: [
      { label: "API development", href: "/web-development/api-development" },
      { label: "Cloud applications", href: "/services/cloud-application-development" },
      { label: "Legacy modernization", href: "/services/legacy-software-modernization" },
    ],
  },
  {
    title: "Design, testing & support",
    body: "User experience design before development starts, quality assurance before launch, and maintenance once real users arrive.",
    links: [
      { label: "UI/UX design", href: "/services/ui-ux-design" },
      { label: "QA & testing", href: "/services/qa-software-testing" },
      { label: "Maintenance & support", href: "/software-development/software-maintenance-support" },
    ],
  },
];

const audiences = [
  {
    title: "Founders and startups",
    body: "If you are validating an idea, we help you decide what belongs in the first release, build a focused MVP, and leave room for the features that come after real user feedback.",
  },
  {
    title: "Growing businesses",
    body: "When teams outgrow spreadsheets or disconnected tools, we build or improve the systems behind daily operations so work moves faster with fewer manual steps.",
  },
  {
    title: "Enterprise teams",
    body: "For larger organizations we build applications for bigger workflows, complex integrations, higher user demand and stricter security requirements, planned for long-term scalability.",
  },
];

const commitments = [
  {
    title: "A reply within 24 hours",
    body: "We aim to answer every inquiry within 24 hours, either with questions about your project or with suggested next steps.",
  },
  {
    title: "An NDA when you need one",
    body: "If your idea is confidential, we are happy to sign a non-disclosure agreement before discussing detailed requirements.",
  },
  {
    title: "A free, written quote",
    body: "Once we understand your scope, you receive a quote that sets out what is included, the milestones and the expected timeline.",
  },
  {
    title: "Security from the start",
    body: "Data protection, access control and testing are planned into the build rather than added at the end.",
    link: { label: "How we approach security", href: "/about/security" },
  },
];

const sectionLabel = "text-[10px] uppercase tracking-[0.4em] text-white/40 mb-5";
const sectionHeading =
  "text-chrome text-4xl md:text-6xl font-medium leading-[1.02] tracking-[-0.03em] max-w-3xl";
const card =
  "relative overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-b from-[#161616] to-[#0a0a0a] p-8";

export default function AboutPage() {
  return (
    <main className="relative bg-[#050505] text-white">
      <BreadcrumbJsonLd
        path="/about"
        name="About"
        pageType="AboutPage"
        description={baseMetadata.description ?? undefined}
      />
      <About headingLevel="h1" />

      {/* Who we are */}
      <section className="relative border-t border-white/5 py-24 md:py-32">
        <div className="mx-auto grid w-[85vw] gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className={sectionLabel}>— Who We Are</div>
            <h2 className={sectionHeading}>One team from first idea to long-term support.</h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-white/55">
            <p>
              ClickMasters is an application development company. We plan,
              design, build and support custom software for businesses — mobile
              apps, web applications, SaaS products and the internal systems
              that keep a company running.
            </p>
            <p>
              Most of our projects begin with a business problem rather than a
              feature list: a manual process that no longer scales, an
              outdated system that is hard to maintain, or a new product that
              needs to reach its first users. Our job is to turn that problem
              into a clear plan, and the plan into a working application.
            </p>
            <p>
              Because we cover discovery, design, development, testing, launch
              and maintenance, you can work with one team from planning through
              post-launch support instead of coordinating several vendors.
            </p>
          </div>
        </div>
      </section>

      {/* What we build */}
      <section className="relative border-t border-white/5 py-24 md:py-32">
        <div className="mx-auto w-[85vw] px-6">
          <div className={sectionLabel}>— What We Build</div>
          <h2 className={sectionHeading}>Services built around real business needs.</h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item) => (
              <div key={item.title} className={card}>
                <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                <h3 className="text-xl font-medium tracking-tight text-white md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{item.body}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {item.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/65 transition-colors hover:border-white/25 hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link
            href="/services"
            className="group mt-10 inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-white/70 transition-colors hover:text-white"
          >
            See all application development services
            <ArrowUpRight className="h-4 w-4 text-chrome transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>

      {/* Who we work with */}
      <section className="relative border-t border-white/5 py-24 md:py-32">
        <div className="mx-auto w-[85vw] px-6">
          <div className={sectionLabel}>— Who We Work With</div>
          <h2 className={sectionHeading}>From first release to enterprise scale.</h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {audiences.map((item) => (
              <div key={item.title} className={card}>
                <h3 className="text-xl font-medium tracking-tight text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="relative border-t border-white/5 py-24 md:py-32">
        <div className="mx-auto grid w-[85vw] gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className={sectionLabel}>— How We Work</div>
            <h2 className={sectionHeading}>A six-stage process you can follow.</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/55">
              Every project moves through the same stages, with your feedback
              at each one. You always know what is being worked on, what comes
              next and what has already been approved.
            </p>
            <Link
              href="/process"
              className="group mt-8 inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-white/70 transition-colors hover:text-white"
            >
              Read about our process
              <ArrowUpRight className="h-4 w-4 text-chrome transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <ol className="space-y-3">
            {PROCESS_STEPS.map((step, index) => (
              <li
                key={step.title}
                className="flex items-center gap-5 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-6 py-4"
              >
                <span className="text-xs tracking-[0.3em] text-white/30">0{index + 1}</span>
                <span className="text-base font-medium text-white/85 md:text-lg">{step.title}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What to expect */}
      <section className="relative border-t border-white/5 py-24 md:py-32">
        <div className="mx-auto w-[85vw] px-6">
          <div className={sectionLabel}>— Working With Us</div>
          <h2 className={sectionHeading}>What you can expect.</h2>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map((item) => (
              <div key={item.title} className={card}>
                <h3 className="text-lg font-medium tracking-tight text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{item.body}</p>
                {item.link && (
                  <Link
                    href={item.link.href}
                    className="mt-4 inline-block text-xs uppercase tracking-[0.2em] text-white/60 underline-offset-4 hover:text-white hover:underline"
                  >
                    {item.link.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="relative border-t border-white/5 py-24 md:py-32">
        <div className="mx-auto grid w-[85vw] items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className={sectionLabel}>— Get In Touch</div>
            <h2 className={sectionHeading}>Based in San Francisco, working remotely.</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/55">
              We work with clients remotely and follow the same process
              wherever they are based, so your location does not limit who you
              can work with. Tell us about your application and we will help
              you work out the right next step.
            </p>
          </div>
          <div className={card}>
            <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.3em] text-white/40">Email</dt>
                <dd className="mt-1 break-all text-white/80">
                  <a href="mailto:sales@clickmastersapplicationdevelopment.com" className="hover:underline">
                    sales@clickmastersapplicationdevelopment.com
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.3em] text-white/40">Phone</dt>
                <dd className="mt-1 text-white/80">+1 325 202 4074 · +44 7988 576086</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.3em] text-white/40">Location</dt>
                <dd className="mt-1 text-white/80">San Francisco · Remote</dd>
              </div>
            </dl>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-chrome px-6 py-3 text-xs font-semibold uppercase tracking-[0.17em] text-[#050505]"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

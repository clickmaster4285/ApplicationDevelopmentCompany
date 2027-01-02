"use client";

import { Fragment, useEffect, useRef } from "react";
import { preload } from "react-dom";
import gsap from "gsap";
import { MagneticButton } from "./MagneticButton";

const heroVideo = "/images/hero.mp4";
// First frame of hero.mp4: paints immediately while the video loads later.
const heroPoster = "/images/hero-poster.webp";

// Headline lines. Each segment is split into words on the server so the
// browser can only wrap *between* words (never mid-word).
const HEADLINE: { text: string; className?: string }[][] = [
  [{ text: "Application Development" }],
  [
    { text: "Company That Turns Ideas Into" },
    {
      text: "Results.",
      className:
        "italic text-white drop-shadow-[0_0_18px_rgba(255,255,255,0.25)]",
    },
  ],
];

// Room around each word so the reveal mask never cuts descenders or the
// italic overhang; the negative margin keeps the visual layout unchanged.
// `align-top` matters: an inline-block with overflow:hidden switches its
// baseline to its bottom edge, which would make the lines taller while the
// mask is active and shift the content below (CLS).
const WORD_MASK =
  "inline-block align-top py-[0.18em] -my-[0.18em] pr-[0.1em] -mr-[0.1em]";

export function Hero() {
  // The poster is the largest above-the-fold element (LCP). A <video poster>
  // is fetched late and at low priority, so preload it with high priority:
  // this puts <link rel="preload" as="image" fetchpriority="high"> in <head>.
  preload(heroPoster, { as: "image", fetchPriority: "high" });

  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // The ~3 MB background video is attached only after the page has loaded, so
  // it doesn't compete with the HTML, CSS and JavaScript needed to render and
  // become interactive. It is skipped entirely with Data Saver or on 2G/3G.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
    ).connection;
    // Data Saver or a slow connection: keep the poster frame instead of ~5 MB of video.
    if (connection?.saveData || /(^|-)(2g|3g)$/.test(connection?.effectiveType ?? "")) return;

    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const attach = () => {
      video.src = heroVideo;
      video.play().catch(() => {});
    };
    const schedule = () => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(attach, { timeout: 2000 });
      } else {
        timeoutId = setTimeout(attach, 200);
      }
    };

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      window.removeEventListener("load", schedule);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    const el = headlineRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    // eyebrowRef is optional (no eyebrow element is rendered at the moment);
    // animating a null target makes GSAP log a console warning.
    if (eyebrowRef.current) {
      tl.to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.8 }, 0.1);
    }

    if (!reduceMotion) {
      // Words slide up inside their masks. Words are animated whole (not
      // split into letters) so their width and kerning never change, which
      // means the headline cannot re-wrap and shift the content below it.
      const masks = el.querySelectorAll<HTMLElement>("[data-word-mask]");
      const words = el.querySelectorAll<HTMLElement>("[data-word]");

      // The mask only exists while the words slide in, so nothing stays
      // clipped once the animation has finished.
      gsap.set(masks, { overflow: "hidden" });
      gsap.set(words, { yPercent: 120 });
      tl.to(words, { yPercent: 0, duration: 1.2, stagger: 0.07 }, 0.2).add(
        () => gsap.set(masks, { clearProps: "overflow" }),
      );
    }

    tl.to([subRef.current, moreRef.current], { opacity: 1, y: 0, duration: 1 }, 0.9)
      .to(ctaRef.current, { opacity: 1, y: 0, duration: 1 }, 1.1)
      .to(scrollRef.current, { opacity: 1, duration: 1 }, 1.3);
  }, []);

  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          poster={heroPoster}
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
        {/* Dark overlay for better text visibility */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Vignette + cinematic overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(5,5,5,0.55)_55%,#050505_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#050505_0%,transparent_18%,transparent_75%,#050505_100%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:repeating-linear-gradient(180deg,#fff_0_1px,transparent_1px_3px)]" />

      {/* Copy - Left aligned */}
      <div className="relative z-10 mx-auto flex w-[85vw] flex-col items-start justify-center px-6 pt-32 md:pt-44 pb-32 min-h-screen">
        <h1
          ref={headlineRef}
          className="mt-8 font-display text-[clamp(2.2rem,6.5vw,6.5rem)] leading-[0.95] tracking-[-0.04em] font-semibold font-['Fraunces'] italic text-white"
        >
          {HEADLINE.map((segments, lineIndex) => (
            <span
              key={lineIndex}
              className={lineIndex === 0 ? "block" : "block text-white/95"}
            >
              {segments.map((segment, segmentIndex) =>
                segment.text.split(" ").map((word, wordIndex) => (
                  <Fragment key={`${segmentIndex}-${wordIndex}`}>
                    {/* Leading space on later lines keeps the heading text
                        readable as one sentence ("Development Company"). */}
                    {(lineIndex > 0 || segmentIndex > 0 || wordIndex > 0) && " "}
                    <span
                      data-word-mask
                      className={`${WORD_MASK} ${segment.className ?? ""}`}
                    >
                      <span data-word className="inline-block">
                        {word}
                      </span>
                    </span>
                  </Fragment>
                )),
              )}
            </span>
          ))}
        </h1>

        <div ref={subRef} className="translate-y-4 mt-8 max-w-3xl">
          <p className="text-lg md:text-xl text-white/90 leading-relaxed">
            Turn your idea into a secure, scalable, and easy-to-use application
            with ClickMasters.
          </p>
        </div>

        {/* On mobile the CTA follows the short intro so it is visible in the
            first screen; from md up it moves back below the full copy. */}
        <div
          ref={ctaRef}
          className="translate-y-4 mt-8 md:mt-10 md:order-1 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton variant="chrome" href="/contact">
            Start Your Project
          </MagneticButton>
          <MagneticButton variant="ghost" href="/contact">
            Request a Proposal
          </MagneticButton>
        </div>

        <div ref={moreRef} className="translate-y-4 mt-8 md:mt-4 max-w-3xl">
          <p className="text-base md:text-lg text-white/70 leading-relaxed">
            We are an application development company for startups, growing
            businesses, and enterprises. We build digital products around real
            business needs. Our team supports the full product journey:
            planning, design, development, testing, launch, and ongoing
            improvement. You may want to launch a new application, improve an
            existing product, or replace an outdated system. We help you move
            forward with a clear development plan.
          </p>
        </div>

        <div
          ref={scrollRef}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-white/40"
        >
          Scroll
          <span className="relative block h-12 w-px bg-gradient-to-b from-white/40 to-transparent overflow-hidden">
            <span className="absolute left-0 top-0 h-1/3 w-full bg-white animate-[float-y_2s_ease-in-out_infinite]" />
          </span>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { ScopedHeading } from "@/components/landingPage/heading-level";

const techs = [
  {
    name: "React",
    angle: 0,
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
  },
  {
    name: "Next.js",
    angle: 30,
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg",
  },
  {
    name: "Node.js",
    angle: 60,
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "TypeScript",
    angle: 90,
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg",
  },
  {
    name: "Flutter",
    angle: 120,
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/flutter/flutter-original.svg",
  },
  {
    name: "Firebase",
    angle: 150,
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/firebase/firebase-original.svg",
  },
  {
    name: "Tailwind CSS",
    angle: 180,
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    name: "Prisma",
    angle: 210,
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/prisma/prisma-original.svg",
  },
  {
    name: "GraphQL",
    angle: 240,
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/graphql/graphql-plain.svg",
  },
  {
    name: "Docker",
    angle: 270,
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg",
  },
  {
    name: "PostgreSQL",
    angle: 300,
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "MongoDB",
    angle: 330,
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg",
  },
  {
    name: "Vue.js",
    angle: 360,
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/vuejs/vuejs-original.svg",
  },
  {
    name: "Angular",
    angle: 390,
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/angularjs/angularjs-original.svg",
  },
  {
    name: "Python",
    angle: 420,
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg",
  },
  {
    name: "Kubernetes",
    angle: 450,
    icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/kubernetes/kubernetes-plain.svg",
  },
];

function getOrbitPoint(angle: number) {
  const radians = (angle * Math.PI) / 180;
  return {
    x: Number((50 + 42 * Math.cos(radians)).toFixed(4)),
    y: Number((50 + 42 * Math.sin(radians)).toFixed(4)),
  };
}

export function Stack() {
  const ringRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    let a = 0;
    const loop = () => {
      a += 0.06;
      if (ringRef.current) ringRef.current.style.transform = `rotate(${a}deg)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section
      id="stack"
      className="relative py-32 md:py-44 overflow-hidden border-t border-white/5"
    >
      <div className="mx-auto w-[85vw] px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-5">
              — Technologies
            </div>
            <ScopedHeading className="text-chrome text-4xl sm:text-5xl md:text-7xl font-medium tracking-[-0.03em] leading-[1.02]">
              Technologies behind our app development services.
            </ScopedHeading>
            <p className="mt-8 text-white/55 max-w-md leading-relaxed">
              The right technology depends on what your application needs to
              do. Our development teams work across modern technologies for:
            </p>
            <div className="mt-8 flex flex-wrap gap-2.5 max-w-md">
              {[
                "Frontend Development",
                "Backend Development",
                "Mobile Technologies",
                "Databases",
                "Cloud Infrastructure",
                "APIs & Integrations",
                "Artificial Intelligence",
              ].map((cap) => (
                <span
                  key={cap}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-gradient-to-b from-[#161616] to-[#0a0a0a] px-4 py-2 text-xs text-white/70 transition-colors duration-300 hover:text-white hover:border-white/20"
                >
                  <span className="h-1.5 w-1.5 rotate-45 bg-chrome opacity-70" />
                  {cap}
                </span>
              ))}
            </div>
          </div>
          <div className="relative aspect-square w-full max-w-xl mx-auto">
            {/* Concentric rings */}
            <div className="absolute inset-0 rounded-full border border-white/5" />
            <div className="absolute inset-10 rounded-full border border-white/10" />
            <div className="absolute inset-24 rounded-full border border-white/15" />
            <div className="absolute inset-40 rounded-full border border-white/20" />
            {/* Center core - removed shadow */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-20 w-20 rounded-full bg-chrome grid place-items-center">
              <div className="h-3 w-3 rounded-full bg-[#050505]" />
            </div>
            {/* Nodes - removed backdrop-blur and gradient */}
            <div ref={ringRef} className="absolute inset-0">
              {techs.map((t) => {
                const { x, y } = getOrbitPoint(t.angle);
                return (
                  <div
                    key={t.name}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group"
                    style={{ left: `${x}%`, top: `${y}%` }}
                  >
                    <div className="relative h-16 w-16 rounded-full border border-white/15 bg-black/40 grid place-items-center transition-all duration-500 group-hover:scale-110">
                      <img
                        src={t.icon}
                        alt={t.name}
                        width={32}
                        height={32}
                        loading="lazy"
                        decoding="async"
                        className="w-8 h-8 object-contain"
                        style={{
                          filter: t.name === "Next.js" ? "invert(1)" : "none",
                        }}
                      />
                    </div>
                    {/* Tooltip */}
                    <div className="absolute left-1/2 -translate-x-1/2 -bottom-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <span className="text-[10px] tracking-[0.1em] uppercase text-white/70 whitespace-nowrap bg-black/60 px-2 py-1 rounded backdrop-blur">
                        {t.name}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
            {/* Connection SVG */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 100 100"
            >
              {techs.map((t) => {
                const { x, y } = getOrbitPoint(t.angle);
                return (
                  <line
                    key={t.name}
                    x1="50"
                    y1="50"
                    x2={x}
                    y2={y}
                    stroke="#c9cdd2"
                    strokeWidth="0.12"
                    opacity="0.25"
                  />
                );
              })}
            </svg>
          </div>
        </div>

        {/* Capability breakdown */}
        <div className="mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[
            {
              t: "Frontend Development",
              d: "Building clear, responsive, and interactive user interfaces.",
            },
            {
              t: "Backend Development",
              d: "Managing business logic, users, data, permissions, and application functions.",
            },
            {
              t: "Mobile Technologies",
              d: "Supporting native and cross-platform application requirements.",
            },
            {
              t: "Databases",
              d: "Organizing and managing application data securely and efficiently.",
            },
            {
              t: "Cloud Infrastructure",
              d: "Supporting deployment, performance, storage, availability, and future growth.",
            },
            {
              t: "APIs & Integrations",
              d: "Connecting applications with payment systems, CRM platforms, ERP systems, databases, and other business tools.",
            },
            {
              t: "Artificial Intelligence",
              d: "Adding AI-powered automation, analysis, assistants, and intelligent application features where they create real value.",
            },
          ].map((c, i) => (
            <div
              key={c.t}
              className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-b from-[#161616] to-[#0a0a0a] p-7 transition-colors duration-500 hover:border-white/20"
            >
              <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs tracking-[0.3em] text-white/30">
                  0{i + 1}
                </span>
                <span className="h-2 w-2 rotate-45 bg-chrome opacity-50 transition-opacity group-hover:opacity-100" />
              </div>
              <h3 className="text-lg md:text-xl font-medium tracking-tight text-white">
                {c.t}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">
                {c.d}
              </p>
            </div>
          ))}

          {/* Fill card to complete the 4-col grid on xl */}
          <div className="relative hidden xl:flex flex-col justify-between rounded-3xl border border-white/[0.07] bg-gradient-to-b from-[#161616] to-[#0a0a0a] p-7 overflow-hidden">
            <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">
              The right stack for
            </span>
            <span className="text-lg font-medium tracking-tight text-white/80">
              your application.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

// demo.tsx

import React from "react";
import { TravelRouteCard } from "@/components/ui/whyUsCard";
import { Zap, Layers, Cpu, Shield, Headphones, Gauge } from "lucide-react";
import { ScopedHeading } from "@/components/landingPage/heading-level";

const whyUs1 = "/images/whyUs1.webp";
const whyUs2 = "/images/whyUs2.webp";
const whyUs3 = "/images/whyUs3.webp";
const whyUs4 = "/images/whyUs4.webp";
const whyUs5 = "/images/whyUs5.webp";
const whyUs6 = "/images/whyUs6.webp";

const items = [
  {
    icon: Zap,
    title: "Business-Focused Development",
    desc: "We link every technical choice to your business needs, your users, and your project goals.",
    imageUrl: whyUs1,
  },
  {
    icon: Layers,
    title: "Custom Development",
    desc: "We build your app around your features, workflows, users, and integrations. We do not use a fixed template.",
    imageUrl: whyUs2,
  },
  {
    icon: Cpu,
    title: "Clear Development Process",
    desc: "You always know what stage your app is in and what work comes next.",
    imageUrl: whyUs3,
  },
  {
    icon: Gauge,
    title: "Scalable Architecture",
    desc: "We plan apps so they can support new users, features, integrations, and changing business needs.",
    imageUrl: whyUs4,
  },
  {
    icon: Shield,
    title: "Security in Development",
    desc: "We think about security at every step: planning, development, testing, deployment, and ongoing support.",
    imageUrl: whyUs5,
  },
  {
    icon: Headphones,
    title: "Long-Term Support",
    desc: "Our work does not need to end at launch. We can keep improving and maintaining your app as your business grows.",
    imageUrl: whyUs6,
  },
];

export function WhyUs() {
  return (
    <>
      <div className="flex min-h-[500px] w-full items-center justify-center bg-background p-4 mb-42">
        <div className="  w-[85vw] px-6 mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-20">
            <div>
              <div className="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-5">
                — WHY CHOOSE US AS YOUR APP DEVELOPMENT AGENCY
              </div>
              <ScopedHeading className="text-chrome text-4xl sm:text-5xl md:text-7xl font-medium leading-[1.02] tracking-[-0.03em] max-w-2xl">
                Why Choose
                <br />
                <span className="text-zinc-300"> ClickMasters?</span>
              </ScopedHeading>
            </div>
            <p className="max-w-md text-white/55 leading-relaxed">
              Choosing the right custom application development company is
              about more than code. You need a partner that understands your
              goals, communicates clearly, and builds with the future in mind.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <TravelRouteCard
                key={index}
                title={item.title}
                author={item.desc}
                imageUrl={item.imageUrl}
                className="w-full max-w-none" // Override the max-w-md
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

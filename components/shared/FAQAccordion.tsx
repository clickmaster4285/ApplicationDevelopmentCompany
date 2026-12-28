// app/components/shared/FAQAccordion.tsx
"use client";

// Same look and API as before, animated with CSS transitions instead of
// framer-motion (that dependency was ~136 KiB of JS on every page using it).
// Collapsed answers are `inert`, so their links are not focusable or read out
// until the question is opened.
import { useId, useState, type MouseEvent } from "react";
import { Plus } from "lucide-react";
import { MarkdownText } from "./MarkdownText";

export interface FAQ {
  question: string;
  answer: string;
}

export function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const idPrefix = useId();

  return (
    <div className="bg-white/[0.02] divide-y divide-white/5 border-y border-white/5 rounded-2xl overflow-hidden">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${idPrefix}-faq-q-${index}`;
        const panelId = `${idPrefix}-faq-a-${index}`;
        // The whole card toggles (as before). The header <button> provides
        // keyboard/screen-reader access; its click bubbles here. Links inside
        // the answer navigate without collapsing the item.
        const toggle = (event: MouseEvent<HTMLDivElement>) => {
          if ((event.target as HTMLElement).closest("a")) return;
          setOpenIndex(isOpen ? null : index);
        };

        return (
          <div
            key={index}
            onClick={toggle}
            className={`w-full text-left py-6 md:py-8 px-6 md:px-8 flex flex-col group relative overflow-hidden transition-colors duration-300 ${
              isOpen ? "bg-white/[0.04]" : "bg-transparent"
            }`}
          >
            <h3 className="w-full">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-start justify-between gap-6 text-left"
              >
                <span className="text-lg md:text-xl lg:text-2xl text-white font-medium tracking-tight leading-[1.2] pr-12">
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`flex-shrink-0 h-10 w-10 rounded-full border bg-gradient-to-b from-white/[0.06] to-transparent grid place-items-center transition-[transform,background-color,border-color] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? "rotate-45 border-transparent bg-primary" : "rotate-0 border-white/15 bg-white/[0.03]"
                  }`}
                >
                  <Plus className={`h-5 w-5 transition-colors ${isOpen ? "text-[#050505]" : "text-white/60"}`} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity,padding] duration-300 ease-out motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr] opacity-100 pt-6" : "grid-rows-[0fr] opacity-0 pt-0"
              }`}
            >
              <div className="overflow-hidden">
                <MarkdownText
                  text={faq.answer}
                  className="pr-16 text-white/55 leading-relaxed text-base md:text-lg"
                />
              </div>
            </div>
            <div
              aria-hidden="true"
              className={`absolute bottom-0 left-0 right-0 h-px transition-transform duration-300 motion-reduce:transition-none ${
                isOpen ? "scale-x-100" : "scale-x-0"
              }`}
            >
              <div className="w-full h-full bg-gradient-to-r from-primary via-primary/50 to-transparent" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import type { SiteContent } from "@/types/content";

export function Faq({ content: faq }: { content: SiteContent["contact"]["faq"] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-bg-0 py-[90px]">
      <Container>
        <SectionHeading
          eyebrow={faq.eyebrow}
          titlePrefix={faq.titlePrefix}
          accent={faq.titleAccent}
          sub={faq.sub}
          className="mb-12"
        />

        <div className="mx-auto max-w-[720px]">
          {faq.items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <Reveal key={item.question} delay={i + 1} className="border-b border-line py-1.5">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-3 py-[18px] text-left font-head text-[0.97rem] font-semibold text-t1 transition-colors hover:text-gold-lt"
                  >
                    {item.question}
                    <span
                      className={cn(
                        "flex h-[22px] w-[22px] flex-shrink-0 items-center justify-center rounded-md bg-bg-card text-[0.7rem] text-t2 transition-all duration-200",
                        isOpen && "rotate-180 bg-gold-dim text-gold",
                      )}
                    >
                      ▾
                    </span>
                  </button>
                </h3>
                <p
                  id={`faq-answer-${i}`}
                  hidden={!isOpen}
                  className="pb-5 text-[0.9rem] leading-[1.75] text-t2"
                >
                  {item.answer}
                </p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteContent } from "@/types/content";

export function Partners({ content: p }: { content: SiteContent["partners"] }) {
  // Дублюємо набір для безшовної нескінченної стрічки; префікс набору дає стабільні унікальні ключі.
  const chips = [
    ...p.chips.map((c) => ({ ...c, key: `a-${c.name}` })),
    ...p.chips.map((c) => ({ ...c, key: `b-${c.name}` })),
  ];

  return (
    <section id="partners" className="overflow-hidden bg-bg-0 py-[88px]">
      <Container className="mb-12">
        <SectionHeading
          eyebrow={p.eyebrow}
          titlePrefix={p.titlePrefix}
          accent={p.titleAccent}
          sub={p.sub}
        />
      </Container>

      <div className="marquee-mask relative mt-11 overflow-hidden">
        <div className="flex w-max animate-marquee gap-5 hover:[animation-play-state:paused]">
          {chips.map((chip) => (
            <div
              key={chip.key}
              className="flex flex-shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-line bg-bg-card px-5 py-[11px] transition-colors duration-200 hover:border-gold-border hover:bg-bg-card-h"
            >
              <div className="flex h-[22px] w-[22px] items-center justify-center rounded-[5px] bg-gold-dim text-[0.75rem]">
                {chip.emoji}
              </div>
              <span className="text-[0.845rem] font-semibold text-t2">{chip.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

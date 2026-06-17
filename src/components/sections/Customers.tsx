import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteContent } from "@/types/content";

export function Customers({ content: c }: { content: SiteContent["customers"] }) {
  // Дублюємо набір для безшовної нескінченної стрічки; префікс набору дає стабільні унікальні ключі.
  const logos = [
    ...c.logos.map((logo) => ({ ...logo, key: `a-${logo.name}` })),
    ...c.logos.map((logo) => ({ ...logo, key: `b-${logo.name}` })),
  ];

  return (
    <section id="customers" className="overflow-hidden bg-bg-0 py-[88px]">
      <Container className="mb-12">
        <SectionHeading
          eyebrow={c.eyebrow}
          titlePrefix={c.titlePrefix}
          accent={c.titleAccent}
          sub={c.sub}
        />
      </Container>

      <div className="marquee-mask relative mt-11 overflow-hidden">
        <div className="flex w-max animate-marquee gap-5 hover:[animation-play-state:paused]">
          {logos.map((logo) => (
            <div
              key={logo.key}
              className="flex flex-shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-line bg-bg-card px-5 py-[11px] transition-colors duration-200 hover:border-gold-border hover:bg-bg-card-h"
            >
              <div className="flex h-[22px] w-[22px] items-center justify-center rounded-[5px] bg-gold-dim text-[0.75rem]">
                {logo.emoji}
              </div>
              <span className="text-[0.845rem] font-semibold text-t2">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

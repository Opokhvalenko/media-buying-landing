import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteContent } from "@/types/content";

export function Integrations({ content: t }: { content: SiteContent["integrations"] }) {
  return (
    <section id="integrations" className="section bg-bg-1">
      <Container>
        <SectionHeading
          eyebrow={t.eyebrow}
          titlePrefix={t.titlePrefix}
          accent={t.titleAccent}
          accentColor="blue"
          sub={t.sub}
        />

        <div className="mt-[52px] grid grid-cols-4 gap-4 max-[768px]:grid-cols-2">
          {t.cards.map((card, i) => (
            <Reveal key={card.name} variant="scale" delay={(i % 4) + 1}>
              <div className="flex h-full flex-col items-center gap-[11px] rounded-[14px] border border-line bg-bg-card px-[18px] py-[26px] text-center transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[5px] hover:border-blue-lt hover:bg-bg-card-h hover:shadow-[0_14px_36px_rgba(62,114,236,0.14)]">
                <div className="flex h-[52px] w-[52px] flex-shrink-0 items-center justify-center rounded-[13px] bg-blue-dim text-[1.35rem]">
                  {card.emoji}
                </div>
                <div className="font-head text-[0.88rem] font-bold text-t1">{card.name}</div>
                <div className="text-[0.72rem] text-t3">{card.sub}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

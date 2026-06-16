import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteContent } from "@/types/content";

export function Verticals({ content: v }: { content: SiteContent["verticals"] }) {
  return (
    <section id="verticals" className="section bg-bg-0">
      <Container>
        <SectionHeading
          eyebrow={v.eyebrow}
          titlePrefix={v.titlePrefix}
          accent={v.titleAccent}
          sub={v.sub}
        />

        <div className="mt-[52px] grid grid-cols-4 gap-[18px] max-[960px]:grid-cols-2 max-[540px]:grid-cols-1">
          {v.cards.map((card, i) => (
            <Reveal key={card.name} delay={(i % 4) + 1}>
              <article className="group relative h-full overflow-hidden rounded-[20px] border border-line bg-bg-card px-6 py-[30px] transition-[transform,border-color,box-shadow,background] duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[7px] hover:border-gold-border hover:bg-bg-card-h hover:shadow-[0_22px_55px_rgba(0,0,0,0.32)]">
                <span className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[linear-gradient(90deg,#c9973b_0%,#e6b85c_100%)] transition-transform duration-[450ms] group-hover:scale-x-100" />
                <span className="mb-[14px] block text-[1.9rem]">{card.emoji}</span>
                <h3 className="mb-[9px] font-head text-[1.05rem] font-bold">{card.name}</h3>
                <p className="text-[0.83rem] leading-[1.62] text-t2">{card.desc}</p>
                <span className="mt-[14px] inline-block rounded-full bg-gold-dim px-2.5 py-[3px] text-[0.69rem] font-bold uppercase tracking-[0.07em] text-gold">
                  {card.pill}
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

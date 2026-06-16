import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { SiteContent } from "@/types/content";

export function WhyUs({ content: w }: { content: SiteContent["whyUs"] }) {
  return (
    <section id="why-us" className="section bg-bg-1">
      <Container>
        <div className="grid grid-cols-[1fr_1.15fr] items-center gap-20 max-[1100px]:grid-cols-1 max-[1100px]:gap-[52px]">
          {/* Ліворуч: текст + чек-лист */}
          <div>
            <Reveal variant="left">
              <Eyebrow>{w.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal variant="left" delay={1}>
              <h2 className="mt-[18px] text-[clamp(1.85rem,3.5vw,2.75rem)] font-extrabold tracking-[-0.025em]">
                {w.titleLine1}
                <br />
                <span className="text-gradient-gold">{w.titleAccent}</span>
              </h2>
            </Reveal>
            <Reveal variant="left" delay={2}>
              <p className="mt-[18px] max-w-[520px] text-base leading-[1.75] text-t2">{w.sub}</p>
            </Reveal>

            <div className="mt-9 flex flex-col gap-[22px]">
              {w.checks.map((item, i) => (
                <Reveal key={item.title} variant="left" delay={i + 2}>
                  <div className="flex items-start gap-[15px]">
                    <div className="mt-px flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg border border-gold-border bg-gold-dim text-[0.72rem] font-bold text-gold">
                      ✓
                    </div>
                    <div>
                      <h4 className="mb-[5px] font-head text-[0.97rem] font-bold text-t1">
                        {item.title}
                      </h4>
                      <p className="text-[0.845rem] leading-[1.65] text-t2">{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Праворуч: картки зі зміщенням */}
          <Reveal variant="right" delay={2}>
            <div className="grid grid-cols-2 gap-4 max-[540px]:grid-cols-1">
              {w.cards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-[20px] border border-line bg-bg-card px-6 py-7 transition-all duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[5px] hover:border-gold-border hover:shadow-[0_16px_40px_rgba(0,0,0,0.22)]"
                >
                  <div className="mb-[14px] text-[1.65rem]">{card.emoji}</div>
                  <h4 className="mb-[9px] font-head text-[0.97rem] font-bold">{card.title}</h4>
                  <p className="text-[0.82rem] leading-[1.65] text-t2">{card.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

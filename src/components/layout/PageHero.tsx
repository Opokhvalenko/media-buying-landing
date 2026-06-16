import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

interface PageHeroProps {
  eyebrow?: string;
  titlePrefix: string;
  accent?: string;
  sub?: string;
}

/** Шапка підсторінок (Контакти, Умови, Конфіденційність). */
export function PageHero({ eyebrow, titlePrefix, accent, sub }: PageHeroProps) {
  return (
    <header className="relative overflow-hidden border-b border-line bg-bg-1 pb-20 pt-[148px]">
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-[400px] w-[400px]"
        style={{
          background: "radial-gradient(circle, rgba(62,114,236,0.07) 0%, transparent 70%)",
        }}
      />
      <Container className="relative">
        {eyebrow && (
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
        )}
        <Reveal delay={1}>
          <h1 className="mt-3 text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.025em]">
            {titlePrefix}
            {accent && <span className="text-gradient-gold">{accent}</span>}
          </h1>
        </Reveal>
        {sub && (
          <Reveal delay={2}>
            <p className="mt-3 text-[0.97rem] text-t2">{sub}</p>
          </Reveal>
        )}
      </Container>
    </header>
  );
}

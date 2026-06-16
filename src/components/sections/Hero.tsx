import { ArrowIcon, Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import type { Locale } from "@/content";
import { withLocale } from "@/lib/locale";
import type { SiteContent } from "@/types/content";
import { HeroDecor } from "./HeroDecor";

export function Hero({ content: h, locale }: { content: SiteContent["hero"]; locale: Locale }) {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pb-[60px] pt-[90px]">
      {/* Сітка-фон */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Орби з parallax */}
      <HeroDecor />

      {/* Декоративні SVG-кільця (правий бік) */}
      <div
        className="pointer-events-none absolute bottom-0 right-0 top-0 w-[46%] overflow-hidden opacity-[0.12] max-[768px]:hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 600 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-hidden="true"
        >
          <circle cx="400" cy="400" r="320" stroke="rgba(201,151,59,0.6)" strokeWidth="1" />
          <circle cx="400" cy="400" r="220" stroke="rgba(62,114,236,0.5)" strokeWidth="0.8" />
          <circle cx="400" cy="400" r="120" stroke="rgba(201,151,59,0.4)" strokeWidth="0.6" />
          <line
            x1="80"
            y1="400"
            x2="720"
            y2="400"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="0.5"
          />
          <line
            x1="400"
            y1="80"
            x2="400"
            y2="720"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="0.5"
          />
          <circle cx="400" cy="80" r="5" fill="rgba(201,151,59,0.8)" />
          <circle cx="720" cy="400" r="5" fill="rgba(62,114,236,0.8)" />
          <circle cx="400" cy="720" r="5" fill="rgba(201,151,59,0.8)" />
          <circle cx="80" cy="400" r="5" fill="rgba(62,114,236,0.8)" />
        </svg>
      </div>

      <Container className="relative z-[2]">
        <div className="max-w-[780px]">
          {/* Бейдж */}
          <Reveal>
            <span className="mb-[30px] inline-flex items-center gap-[9px] rounded-full border border-gold-border bg-gold-dim px-4 py-[7px] text-[0.72rem] font-bold uppercase tracking-[0.1em] text-gold">
              <span className="h-[7px] w-[7px] animate-pulse-dot rounded-full bg-gold" />
              {h.badge}
            </span>
          </Reveal>

          {/* Заголовок */}
          <Reveal delay={1}>
            <h1 className="mb-[26px] text-[clamp(2.7rem,5.5vw,5rem)] font-extrabold leading-[1.08] tracking-[-0.032em]">
              <span className="block">{h.titleLine1}</span>
              <span className="block">
                {h.titleLine2Prefix}
                <span className="bg-[linear-gradient(120deg,#c9973b_0%,#ecc86a_45%,#c9973b_100%)] bg-clip-text text-transparent">
                  {h.titleAccent}
                </span>
              </span>
            </h1>
          </Reveal>

          {/* Підзаголовок */}
          <Reveal delay={2}>
            <p className="mb-[42px] max-w-[580px] text-[clamp(1rem,1.8vw,1.15rem)] leading-[1.75] text-t2">
              {h.subParts.map((part) =>
                part.strong ? (
                  <strong key={part.text} className="font-medium text-t1">
                    {part.text}
                  </strong>
                ) : (
                  <span key={part.text}>{part.text}</span>
                ),
              )}
            </p>
          </Reveal>

          {/* Кнопки */}
          <Reveal delay={3}>
            <div className="mb-[56px] flex flex-wrap gap-3">
              <Button href={withLocale(locale, h.ctaPrimary.href)}>
                {h.ctaPrimary.label}
                <ArrowIcon />
              </Button>
              <Button href={withLocale(locale, h.ctaGhost.href)} variant="ghost">
                {h.ctaGhost.label}
              </Button>
            </div>
          </Reveal>

          {/* KPI */}
          <Reveal delay={4}>
            <div className="flex flex-wrap gap-9 border-t border-line pt-9 max-[540px]:gap-[22px]">
              {h.kpis.map((kpi) => (
                <div key={kpi.label} className="flex flex-col gap-[3px]">
                  <span className="text-gradient-gold font-head text-[1.75rem] font-extrabold leading-none tracking-[-0.03em]">
                    {kpi.value}
                  </span>
                  <span className="text-[0.78rem] font-medium text-t3">{kpi.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

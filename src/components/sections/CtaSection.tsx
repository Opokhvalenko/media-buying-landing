import { ArrowIcon, Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { Locale } from "@/content";
import { withLocale } from "@/lib/locale";
import type { SiteContent } from "@/types/content";

export function CtaSection({
  content: c,
  locale,
}: {
  content: SiteContent["cta"];
  locale: Locale;
}) {
  return (
    <section className="bg-bg-0 py-[100px]">
      <Container>
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-[28px] border border-[rgba(201,151,59,0.14)] bg-[linear-gradient(145deg,#0d1630_0%,#09112a_100%)] px-[60px] py-[84px] text-center max-[960px]:px-9 max-[960px]:py-[60px] max-[540px]:px-[22px] max-[540px]:py-11">
            {/* Верхнє світіння */}
            <div
              className="pointer-events-none absolute -top-[120px] left-1/2 h-[500px] w-[500px] -translate-x-1/2"
              style={{
                background: "radial-gradient(circle, rgba(201,151,59,0.07) 0%, transparent 65%)",
              }}
            />
            <div className="relative">
              <Eyebrow center>{c.eyebrow}</Eyebrow>
              <h2 className="mb-4 mt-[18px] text-[clamp(1.9rem,3.5vw,2.85rem)] font-extrabold tracking-[-0.025em] text-[#edf0fa]">
                {c.titlePrefix}
                <span className="text-gradient-gold">{c.titleAccent}</span>
                {c.titleSuffix}
              </h2>
              <p className="mx-auto mb-10 max-w-[480px] text-[1.02rem] leading-[1.75] text-[#9aa3bd]">
                {c.sub}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <Button href={withLocale(locale, c.ctaPrimary.href)}>
                  {c.ctaPrimary.label}
                  <ArrowIcon />
                </Button>
                <Button href={withLocale(locale, c.ctaGhost.href)} variant="gold-outline">
                  {c.ctaGhost.label}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

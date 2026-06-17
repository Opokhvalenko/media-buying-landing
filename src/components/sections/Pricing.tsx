import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/content";
import { cn } from "@/lib/cn";
import { withLocale } from "@/lib/locale";
import type { SiteContent } from "@/types/content";

export function Pricing({
  content: p,
  locale,
}: {
  content: SiteContent["pricing"];
  locale: Locale;
}) {
  return (
    <section id="pricing" className="section bg-bg-1">
      <Container>
        <SectionHeading
          eyebrow={p.eyebrow}
          titlePrefix={p.titlePrefix}
          accent={p.titleAccent}
          sub={p.sub}
        />

        <div className="mt-[52px] grid grid-cols-3 gap-6 max-[960px]:grid-cols-1 max-[960px]:max-w-[440px] max-[960px]:mx-auto">
          {p.plans.map((plan, i) => (
            <Reveal key={plan.name} delay={(i % 3) + 1}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-[22px] border bg-bg-card p-8 transition-all duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                  plan.featured
                    ? "border-gold-border shadow-[0_22px_55px_rgba(201,151,59,0.12)] max-[960px]:order-first"
                    : "border-line hover:-translate-y-[5px] hover:border-gold-border",
                )}
              >
                {plan.badge && (
                  <span className="mb-4 inline-block self-start rounded-full bg-gold-dim px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-gold">
                    {plan.badge}
                  </span>
                )}
                <h3 className="font-head text-[1.15rem] font-bold text-t1">{plan.name}</h3>
                <p className="mb-5 mt-1.5 text-[0.84rem] leading-[1.6] text-t2">{plan.desc}</p>

                <div className="mb-6 flex items-baseline gap-1.5">
                  <span className="font-head text-[2.4rem] font-extrabold leading-none tracking-[-0.03em] text-t1">
                    {plan.price}
                  </span>
                  <span className="text-[0.82rem] text-t3">{plan.period}</span>
                </div>

                <ul className="mb-8 flex flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[0.86rem] text-t2">
                      <span className="mt-px flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded-full bg-gold-dim text-[0.62rem] font-bold text-gold">
                        ✓
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  href={withLocale(locale, "/contact")}
                  variant={plan.featured ? "primary" : "ghost"}
                  className="mt-auto w-full"
                >
                  {plan.cta}
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

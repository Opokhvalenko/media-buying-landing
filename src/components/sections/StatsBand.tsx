import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import type { SiteContent } from "@/types/content";

export function StatsBand({ content: stats }: { content: SiteContent["stats"] }) {
  return (
    <div className="border-y border-line bg-bg-1 py-[52px]">
      <Container>
        <div className="grid grid-cols-4 max-[960px]:grid-cols-2">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i + 1}
              className={cn(
                "border-r border-line px-7 py-2 text-center",
                i === 0 && "pl-0",
                i === 3 && "border-r-0 pr-0",
                // 2 колонки: прибрати праву межу в правому стовпці, додати нижню межу для верхнього ряду
                "max-[960px]:px-4",
                i === 1 && "max-[960px]:border-r-0",
                i < 2 &&
                  "max-[960px]:mb-1 max-[960px]:border-b max-[960px]:border-line max-[960px]:pb-[30px]",
              )}
            >
              <div className="text-gradient-gold mb-2 font-head text-[2.5rem] font-extrabold leading-[1.1] tracking-[-0.04em]">
                {stat.value}
              </div>
              <div className="text-[0.82rem] font-semibold text-t2">{stat.label}</div>
              <div className="mt-[3px] text-[0.72rem] text-t3">{stat.sub}</div>
            </Reveal>
          ))}
        </div>
      </Container>
    </div>
  );
}

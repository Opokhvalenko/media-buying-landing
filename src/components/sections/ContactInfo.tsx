import { Button } from "@/components/ui/Button";
import type { SiteContent } from "@/types/content";

export function ContactInfo({ content: c }: { content: SiteContent["contact"] }) {
  return (
    <div>
      <h3 className="mb-[14px] font-head text-[1.55rem] font-bold">
        {c.intro.titleLine1}
        <br />
        <span className="text-gradient-gold">{c.intro.titleAccent}</span>
      </h3>
      <p className="mb-10 text-[0.93rem] leading-[1.75] text-t2">{c.intro.text}</p>

      <div className="mb-10 flex flex-col gap-[22px]">
        {c.info.map((item) => (
          <div key={item.label} className="flex items-start gap-[14px]">
            <div className="flex h-[42px] w-[42px] flex-shrink-0 items-center justify-center rounded-[10px] border border-line bg-bg-card text-base">
              {item.emoji}
            </div>
            <div>
              <h4 className="mb-1 text-[0.75rem] font-bold uppercase tracking-[0.07em] text-t3">
                {item.label}
              </h4>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-[0.92rem] text-t1 transition-colors hover:text-gold"
                >
                  {item.value}
                </a>
              ) : (
                // Значення-абзаци (Робочі години / Час відповіді) мають додатковий нижній
                // відступ — це відтворює повітряність контактної колонки оригіналу.
                <p className="mb-9 text-[0.92rem] text-t1">{item.value}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <p className="mb-2 text-[0.83rem] font-semibold uppercase tracking-[0.05em] text-t3">
        {c.altChannelsLabel}
      </p>
      <div className="flex flex-wrap gap-2.5">
        {c.altChannels.map((channel) => (
          <Button key={channel} href="#" variant="ghost" className="px-[18px] py-2.5 text-[0.8rem]">
            {channel}
          </Button>
        ))}
      </div>

      {/* Заглушка карти */}
      <div className="relative mt-9 h-[220px] overflow-hidden rounded-[20px] border border-line bg-bg-card">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(62,114,236,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(62,114,236,0.05) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute inset-0 z-[1] flex flex-col items-center justify-center gap-1.5 text-[0.83rem] text-t3">
          <div className="relative mb-1 h-8 w-8 rotate-[-45deg] rounded-[50%_50%_50%_0] border border-gold-border bg-gold-dim after:absolute after:left-1/2 after:top-1/2 after:h-3 after:w-3 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:bg-gold after:content-['']" />
          <span>{c.mapLabel}</span>
        </div>
      </div>
    </div>
  );
}

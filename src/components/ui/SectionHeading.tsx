import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  titlePrefix: string;
  accent: string;
  titleSuffix?: string;
  sub?: string;
  accentColor?: "gold" | "blue";
  className?: string;
}

/** Стандартна (центрована) «шапка» секції: надзаголовок + заголовок із акцентом + підзаголовок. */
export function SectionHeading({
  eyebrow,
  titlePrefix,
  accent,
  titleSuffix,
  sub,
  accentColor = "gold",
  className,
}: SectionHeadingProps) {
  const accentClass = accentColor === "gold" ? "text-gradient-gold" : "text-gradient-blue";

  return (
    <div className={cn("text-center", className)}>
      <Reveal>
        <Eyebrow center>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={1}>
        <h2 className="mt-[18px] text-[clamp(1.85rem,3.5vw,2.75rem)] font-extrabold tracking-[-0.025em]">
          {titlePrefix}
          <span className={accentClass}>{accent}</span>
          {titleSuffix}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={2}>
          <p className="mx-auto mt-[18px] max-w-[520px] text-base leading-[1.75] text-t2">{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

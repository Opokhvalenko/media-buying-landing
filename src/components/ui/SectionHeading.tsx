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
  center?: boolean;
  /** Розрив рядка перед акцентним словом. */
  breakBeforeAccent?: boolean;
  className?: string;
}

/** Стандартна «шапка» секції: надзаголовок + заголовок із акцентом + підзаголовок. */
export function SectionHeading({
  eyebrow,
  titlePrefix,
  accent,
  titleSuffix,
  sub,
  accentColor = "gold",
  center = true,
  breakBeforeAccent = false,
  className,
}: SectionHeadingProps) {
  const accentClass = accentColor === "gold" ? "text-gradient-gold" : "text-gradient-blue";

  return (
    <div className={cn(center && "text-center", className)}>
      <Reveal>
        <Eyebrow center={center}>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={1}>
        <h2 className="mt-[18px] text-[clamp(1.85rem,3.5vw,2.75rem)] font-extrabold tracking-[-0.025em]">
          {titlePrefix}
          {breakBeforeAccent && <br />}
          <span className={accentClass}>{accent}</span>
          {titleSuffix}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={2}>
          <p
            className={cn(
              "mt-[18px] max-w-[520px] text-base leading-[1.75] text-t2",
              center && "mx-auto",
            )}
          >
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}

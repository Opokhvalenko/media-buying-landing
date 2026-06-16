import { cn } from "@/lib/cn";

interface EyebrowProps {
  children: string;
  className?: string;
  /** Центрувати маркер (для секцій по центру). */
  center?: boolean;
}

/** Маленький напис-«надзаголовок» із золотою рискою зліва. */
export function Eyebrow({ children, className, center }: EyebrowProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-[9px] text-[0.72rem] font-bold uppercase tracking-[0.14em] text-gold",
        "before:block before:h-0.5 before:w-[18px] before:flex-shrink-0 before:rounded-sm before:bg-[linear-gradient(90deg,#c9973b_0%,#e6b85c_100%)] before:content-['']",
        center && "justify-center",
        className,
      )}
    >
      {children}
    </span>
  );
}

import Link from "next/link";
import type { Locale } from "@/content";
import { cn } from "@/lib/cn";
import { withLocale } from "@/lib/locale";
import type { SiteContent } from "@/types/content";

interface LogoProps {
  brand: SiteContent["brand"];
  locale: Locale;
  className?: string;
  onClick?: () => void;
}

/** Лого + назва бренду. Використовується в navbar, мобільному меню та футері. */
export function Logo({ brand, locale, className, onClick }: LogoProps) {
  const { mark, namePrimary, nameAccent } = brand;
  return (
    <Link
      href={withLocale(locale, "/")}
      onClick={onClick}
      className={cn(
        "flex flex-shrink-0 items-center gap-2.5 font-head text-[1.15rem] font-extrabold tracking-[-0.02em]",
        className,
      )}
      aria-label={`${namePrimary} ${nameAccent}`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-[9px] bg-[linear-gradient(90deg,#c9973b_0%,#e6b85c_100%)] text-[13px] font-black tracking-[-0.02em] text-[#120d00]">
        {mark}
      </span>
      <span>
        {namePrimary} <span className="text-gold">{nameAccent}</span>
      </span>
    </Link>
  );
}

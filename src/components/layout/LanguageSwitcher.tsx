"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type Locale, locales } from "@/content";
import { cn } from "@/lib/cn";

/** Перемикач мови UA/EN — замінює префікс локалі в поточному шляху, зберігаючи решту. */
export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();

  const swap = (target: Locale) => {
    const segments = pathname.split("/");
    // segments[0] === "" (рядок починається з "/"), segments[1] — поточна локаль
    if (locales.includes(segments[1] as Locale)) {
      segments[1] = target;
    } else {
      return `/${target}`;
    }
    return segments.join("/") || `/${target}`;
  };

  return (
    <div className="flex items-center rounded-lg border border-line p-0.5 text-[0.72rem] font-bold uppercase">
      {locales.map((l) => {
        const active = l === locale;
        return (
          <Link
            key={l}
            href={swap(l)}
            aria-current={active ? "true" : undefined}
            className={cn(
              "rounded-md px-2 py-1 transition-colors",
              active ? "bg-gold-dim text-gold" : "text-t3 hover:text-t1",
            )}
          >
            {l}
          </Link>
        );
      })}
    </div>
  );
}

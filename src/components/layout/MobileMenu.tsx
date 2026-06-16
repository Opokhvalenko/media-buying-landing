"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import type { Locale } from "@/content";
import { cn } from "@/lib/cn";
import { withLocale } from "@/lib/locale";
import type { CtaLink, NavLink } from "@/types/content";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  links: NavLink[];
  ctaPrimary: CtaLink;
  ctaGhost: CtaLink;
  locale: Locale;
}

/** Повноекранне мобільне меню. Накриває навбар (z вище), блокує скрол body. */
export function MobileMenu({
  open,
  onClose,
  links,
  ctaPrimary,
  ctaGhost,
  locale,
}: MobileMenuProps) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Закриття по Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[950] flex-col items-center justify-center gap-[26px] bg-bg-0",
        open ? "flex" : "hidden",
      )}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close menu"
        className="absolute right-[22px] top-[22px] flex h-9 w-9 items-center justify-center rounded-lg border border-line text-[1.1rem] text-t2 transition-colors hover:border-gold-border hover:bg-gold-dim hover:text-gold"
      >
        ✕
      </button>

      {links.map((link) => (
        <Link
          key={link.href}
          href={withLocale(locale, link.href)}
          onClick={onClose}
          className="font-head text-[1.6rem] font-bold text-t1 transition-colors hover:text-gold"
        >
          {link.label}
        </Link>
      ))}

      <Button href={withLocale(locale, ctaPrimary.href)} className="mt-3.5">
        {ctaPrimary.label}
      </Button>
      <Button href={withLocale(locale, ctaGhost.href)} variant="ghost">
        {ctaGhost.label}
      </Button>

      {/* Перемикачі мови та теми доступні просто в меню */}
      <div className="mt-2 flex items-center gap-2.5">
        <LanguageSwitcher locale={locale} />
        <ThemeToggle />
      </div>
    </div>
  );
}

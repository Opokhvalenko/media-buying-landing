"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { Locale } from "@/content";
import { cn } from "@/lib/cn";
import { withLocale } from "@/lib/locale";
import type { SiteContent } from "@/types/content";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  content: SiteContent["nav"];
  brand: SiteContent["brand"];
  locale: Locale;
}

/** Фіксована навігація. Додає фон/блюр після скролу та керує мобільним меню. */
export function Navbar({ content, brand, locale }: NavbarProps) {
  const { links, ctaGhost, ctaPrimary } = content;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 55);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={cn(
          "fixed inset-x-0 top-0 z-[900] border-b border-transparent transition-all duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
          scrolled ? "border-line bg-[var(--navbar-bg)] py-3.5 backdrop-blur-[22px]" : "py-[22px]",
        )}
      >
        <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between px-6">
          <Logo brand={brand} locale={locale} />

          <ul className="flex shrink-0 items-center gap-[30px] whitespace-nowrap max-[1100px]:hidden">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={withLocale(locale, link.href)}
                  className="text-[0.85rem] font-medium tracking-[0.01em] text-t2 transition-colors hover:text-t1"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <LanguageSwitcher locale={locale} />
            <ThemeToggle />
            <Button
              href={withLocale(locale, ctaGhost.href)}
              variant="ghost"
              className="max-[1280px]:hidden"
            >
              {ctaGhost.label}
            </Button>
            <Button href={withLocale(locale, ctaPrimary.href)} className="max-[1100px]:hidden">
              {ctaPrimary.label}
            </Button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Menu"
              className="hidden flex-col gap-[5px] p-1.5 max-[1100px]:flex"
            >
              <span className="block h-0.5 w-[22px] rounded-sm bg-t1" />
              <span className="block h-0.5 w-[22px] rounded-sm bg-t1" />
              <span className="block h-0.5 w-[22px] rounded-sm bg-t1" />
            </button>
          </div>
        </div>
      </nav>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={links}
        ctaPrimary={ctaPrimary}
        ctaGhost={ctaGhost}
        locale={locale}
      />
    </>
  );
}

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/content";
import { withLocale } from "@/lib/locale";
import type { SiteContent } from "@/types/content";
import { Logo } from "./Logo";

interface FooterProps {
  content: SiteContent["footer"];
  brand: SiteContent["brand"];
  locale: Locale;
}

/** Футер: бренд + соцмережі, колонки посилань, нижній рядок із копірайтом. */
export function Footer({ content, brand, locale }: FooterProps) {
  const { desc, columns, social, copyright, legalLinks } = content;

  return (
    <footer className="border-t border-line bg-bg-0 pb-[34px] pt-[72px]">
      <Container>
        <div className="mb-[60px] grid grid-cols-[1.9fr_1fr_1fr_1fr] gap-12 max-[1100px]:grid-cols-2 max-[1100px]:gap-9 max-[768px]:grid-cols-1 max-[768px]:gap-7">
          {/* Бренд */}
          <div>
            <Logo brand={brand} locale={locale} />
            <p className="mt-[18px] max-w-[260px] text-sm leading-[1.72] text-t2">{desc}</p>
            <div className="mt-[26px] flex gap-[9px]">
              {social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-bg-card text-[0.85rem] text-t2 transition-colors hover:border-gold-border hover:bg-gold-dim hover:text-gold"
                >
                  {s.symbol}
                </a>
              ))}
            </div>
          </div>

          {/* Колонки посилань */}
          {columns.map((col) => (
            <div key={col.heading}>
              <h4 className="mb-5 font-head text-[0.78rem] font-bold uppercase tracking-[0.08em] text-t1">
                {col.heading}
              </h4>
              <ul className="flex flex-col gap-[11px]">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={withLocale(locale, link.href)}
                      className="text-[0.865rem] text-t2 transition-colors hover:text-gold-lt"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-7 max-[768px]:flex-col max-[768px]:items-start">
          <p className="text-[0.8rem] text-t3">{copyright}</p>
          <nav className="flex gap-[22px]" aria-label="Legal">
            {legalLinks.map((link) => (
              <Link
                key={link.href + link.label}
                href={withLocale(locale, link.href)}
                className="text-[0.8rem] text-t3 transition-colors hover:text-t2"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}

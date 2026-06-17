import type { Locale } from "@/content";
import { isExternal } from "@/lib/url";

/**
 * Префіксує внутрішнє посилання поточною локаллю.
 * Зовнішні (http/mailto/tel) та чисті якорі (#x) лишаються без змін.
 *  - "/"            → "/uk"
 *  - "/#verticals"  → "/uk#verticals"
 *  - "/contact"     → "/uk/contact"
 */
export function withLocale(locale: Locale, href: string): string {
  if (isExternal(href) || href.startsWith("#")) return href;
  if (href === "/") return `/${locale}`;
  if (href.startsWith("/#")) return `/${locale}${href.slice(1)}`;
  if (href.startsWith("/")) return `/${locale}${href}`;
  return href;
}

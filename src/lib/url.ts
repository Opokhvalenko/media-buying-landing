/** Зовнішнє посилання (http/https, mailto, tel) — рендериться як `<a>`, не через next/link. */
export function isExternal(href: string): boolean {
  return /^(https?:|mailto:|tel:)/.test(href);
}

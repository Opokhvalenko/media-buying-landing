# Northpeak Media — Performance Media Buying (demo landing)

**🔗 Live demo: https://media-buying-landing-rose.vercel.app**

A polished, bilingual marketing landing page for a **fictional** performance media-buying agency,
built on a modern, reusable stack. The layout is inspired by a publicly available reference design
and rebuilt from scratch to demonstrate front-end skills. Ukrainian-first, with a full English
locale and a light/dark theme.

## Tech stack

- **Next.js 16** (App Router) — static generation (SSG) for every locale, great SEO & fast loads
- **React 19** + **TypeScript** (strict, with `noUncheckedIndexedAccess` etc.)
- **Tailwind CSS v4** — design tokens via `@theme`, themeable CSS variables (light/dark)
- **i18n** — localized routes (`/uk`, `/en`), typed dictionaries, no heavy dependency
- **Theming** — light/dark via a tiny custom provider (no `next-themes`), anti-FOUC, persisted
- **React Hook Form** + **Zod** — typed, validated contact form
- **next/font** — self-hosted Manrope + Inter (Latin + Cyrillic), no render-blocking font requests
- **Biome** (format + lint + a11y) alongside `eslint-config-next`

## Pages (all SSG, both locales)

| Route                       | Content                                                             |
| --------------------------- | ------------------------------------------------------------------- |
| `/{locale}`                 | Hero, stats band, verticals, traffic sources, partners, why-us, CTA |
| `/{locale}/contact`         | Contact info + validated form, FAQ accordion                        |
| `/{locale}/terms`           | Terms of Service (legal)                                            |
| `/{locale}/privacy-policy`  | Privacy Policy (legal)                                              |

`locale` ∈ `uk` (default) \| `en`. `proxy.ts` redirects `/` → `/uk`. `robots.txt` is `disallow`
(demo is `noindex`); no sitemap is published.

## Architecture

```
src/
├── app/[locale]/        # localized routes: layout, page, contact, terms, privacy-policy
│   ├── layout.tsx        # html lang, fonts, metadata + hreflang, providers, Navbar/Footer
│   └── ...               # + app/globals.css (theme tokens), app/robots.ts
├── components/
│   ├── layout/          # Navbar, MobileMenu, Footer, Logo, PageHero, LanguageSwitcher, ThemeToggle
│   ├── providers/       # ThemeProvider (custom, context-based)
│   ├── sections/        # Hero, Verticals, Partners, ContactForm, Faq, LegalContent, …
│   └── ui/              # Button, Container, Eyebrow, SectionHeading, Reveal, FormField
├── content/             # uk.ts + en.ts (typed by SiteContent) + index.ts (getDictionary, Locale)
├── types/content.ts     # SiteContent — single source of truth for every string
├── lib/                 # cn.ts (clsx + tailwind-merge), locale.ts (withLocale helper)
├── proxy.ts             # locale redirect (Next 16 successor to middleware)
└── public/theme-init.js # blocking anti-FOUC theme script
```

**Key principles**

- **All text lives in the dictionaries** (`content/uk.ts` / `en.ts`), typed by `SiteContent`. No
  hardcoded or bilingual literals in components. Pages pass content slices down as props.
- **Server Components by default**; `"use client"` only where needed (Navbar, MobileMenu,
  ContactForm, Faq, scroll-reveal, theme/lang switchers).
- Reusable UI primitives drive every section; design tokens make the theme swappable.

## Accessibility & robustness

- Light / dark theme; respects `prefers-reduced-motion` (no animations / parallax).
- `<noscript>` fallback reveals all content when JS is unavailable; blocking theme script avoids FOUC.
- Semantic HTML, ARIA labels, `aria-invalid` / `role="alert"` on form errors, visible focus ring,
  keyboard-dismissible mobile menu, localized `hreflang`.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000  (redirects to /uk)
npm run build      # production build (SSG)
npm run start      # serve the production build
npm run verify     # biome → tsc → eslint → next build (full quality gate)
npm run check      # biome only   ·   npm run typecheck   ·   npm run lint
```

## Notes

- The contact form simulates submission (no backend); the structure is ready to wire to a real API.
- Brand, all copy and data are configurable in `src/content/uk.ts` and `src/content/en.ts`.
- On deploy, update `SITE_URL` in `src/app/[locale]/layout.tsx` and `src/app/robots.ts`.

## Disclaimer

This is an **educational portfolio project** built solely to demonstrate front-end skills
(Next.js, TypeScript, Tailwind, i18n, theming, accessibility, tooling). The layout is **inspired by
a publicly available reference design** and re-implemented from scratch.

- **"Northpeak Media" is a fictional brand** invented for this demo. It is **not affiliated with,
  endorsed by, or connected to any real company**, and the `.example` domain is an RFC 2606 reserved
  placeholder (resolves nowhere).
- **Not for commercial or production use.**
- All statistics, partner names and contact details are **placeholders for layout demonstration only**.
  Third-party platform names (Google Ads, Meta, TikTok, etc.) belong to their respective owners and
  imply no partnership.
- No real services are offered and no user data is collected or processed. The site is set to
  `noindex` so it won't appear in search engines.

Replace the brand, copy and assets in the dictionaries before using this codebase for any real project.

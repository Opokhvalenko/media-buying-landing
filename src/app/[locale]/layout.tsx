import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { defaultLocale, getDictionary, isLocale, type Locale, locales } from "@/content";
import "../globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = "https://media-buying-landing-rose.vercel.app";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isLocale(locale) ? locale : defaultLocale;
  const dict = getDictionary(loc);
  const meta = dict.meta;
  const siteName = `${dict.brand.namePrimary} ${dict.brand.nameAccent}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: meta.title, template: `%s | ${siteName}` },
    description: meta.description,
    alternates: {
      canonical: `/${loc}`,
      languages: { uk: "/uk", en: "/en" },
    },
    openGraph: {
      type: "website",
      locale: loc === "uk" ? "uk_UA" : "en_US",
      siteName,
      title: meta.title,
      description: meta.description,
    },
    // Навчальний демо-проєкт — не індексувати.
    robots: { index: false, follow: false },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <html
      lang={locale}
      className={`${manrope.variable} ${inter.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Анти-FOUC: зовнішній блокуючий скрипт виставляє тему до першого рендеру.
            Зовнішній (src), не інлайн — React 19 не лається. Sync — навмисно (має
            виконатись до першого paint, інакше світла тема блимне). */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts -- blocking anti-FOUC theme script */}
        <script src="/theme-init.js" />
        {/* Без JS scroll-reveal не спрацює — показуємо весь контент одразу. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider>
          <Navbar content={dict.nav} brand={dict.brand} locale={locale} />
          <main className="flex-1">{children}</main>
          <Footer content={dict.footer} brand={dict.brand} locale={locale} />
        </ThemeProvider>
      </body>
    </html>
  );
}

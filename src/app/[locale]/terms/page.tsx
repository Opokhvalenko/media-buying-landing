import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { LegalContent } from "@/components/sections/LegalContent";
import { defaultLocale, getDictionary, isLocale, type Locale } from "@/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isLocale(locale) ? locale : defaultLocale;
  const t = getDictionary(loc).legal.terms;
  return { title: t.title, description: t.metaDescription };
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const legal = getDictionary(locale).legal;
  return (
    <>
      <PageHero eyebrow={legal.eyebrow} titlePrefix={legal.terms.title} sub={legal.terms.updated} />
      <LegalContent sections={legal.terms.sections} />
    </>
  );
}

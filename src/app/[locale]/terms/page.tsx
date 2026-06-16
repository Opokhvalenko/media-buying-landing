import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { LegalContent } from "@/components/sections/LegalContent";
import { getDictionary, type Locale } from "@/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale).legal.terms;
  return { title: t.title, description: t.metaDescription };
}

export default async function TermsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const legal = getDictionary(locale).legal;
  return (
    <>
      <PageHero eyebrow={legal.eyebrow} titlePrefix={legal.terms.title} sub={legal.terms.updated} />
      <LegalContent sections={legal.terms.sections} />
    </>
  );
}

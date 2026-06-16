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
  const p = getDictionary(loc).legal.privacy;
  return { title: p.title, description: p.metaDescription };
}

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const legal = getDictionary(locale).legal;
  return (
    <>
      <PageHero
        eyebrow={legal.eyebrow}
        titlePrefix={legal.privacy.title}
        sub={legal.privacy.updated}
      />
      <LegalContent sections={legal.privacy.sections} />
    </>
  );
}

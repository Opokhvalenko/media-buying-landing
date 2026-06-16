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
  const p = getDictionary(locale).legal.privacy;
  return { title: p.title, description: p.metaDescription };
}

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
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

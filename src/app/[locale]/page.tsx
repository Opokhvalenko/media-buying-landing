import { notFound } from "next/navigation";
import { CtaSection } from "@/components/sections/CtaSection";
import { Customers } from "@/components/sections/Customers";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { Integrations } from "@/components/sections/Integrations";
import { Pricing } from "@/components/sections/Pricing";
import { StatsBand } from "@/components/sections/StatsBand";
import { WhyUs } from "@/components/sections/WhyUs";
import { getDictionary, isLocale } from "@/content";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <Hero content={t.hero} locale={locale} />
      <StatsBand content={t.stats} />
      <Features content={t.features} />
      <Integrations content={t.integrations} />
      <Customers content={t.customers} />
      <WhyUs content={t.whyUs} />
      <Pricing content={t.pricing} locale={locale} />
      <CtaSection content={t.cta} locale={locale} />
    </>
  );
}

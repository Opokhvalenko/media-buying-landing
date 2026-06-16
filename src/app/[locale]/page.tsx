import { notFound } from "next/navigation";
import { CtaSection } from "@/components/sections/CtaSection";
import { Hero } from "@/components/sections/Hero";
import { Partners } from "@/components/sections/Partners";
import { StatsBand } from "@/components/sections/StatsBand";
import { TrafficSources } from "@/components/sections/TrafficSources";
import { Verticals } from "@/components/sections/Verticals";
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
      <Verticals content={t.verticals} />
      <TrafficSources content={t.traffic} />
      <Partners content={t.partners} />
      <WhyUs content={t.whyUs} />
      <CtaSection content={t.cta} locale={locale} />
    </>
  );
}

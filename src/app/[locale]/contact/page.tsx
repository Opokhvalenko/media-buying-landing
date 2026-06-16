import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactInfo } from "@/components/sections/ContactInfo";
import { Faq } from "@/components/sections/Faq";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { getDictionary, type Locale } from "@/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const c = getDictionary(locale).contact;
  return { title: c.metaTitle, description: c.metaDescription };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const c = getDictionary(locale).contact;

  return (
    <>
      <PageHero
        eyebrow={c.hero.eyebrow}
        titlePrefix={c.hero.titlePrefix}
        accent={c.hero.titleAccent}
        sub={c.hero.sub}
      />

      <section className="py-20">
        <Container>
          <div className="grid grid-cols-[1fr_1.5fr] items-start gap-16 max-[960px]:grid-cols-1">
            <Reveal variant="left">
              <ContactInfo content={c} />
            </Reveal>
            <Reveal variant="right">
              <ContactForm content={c.form} locale={locale} />
            </Reveal>
          </div>
        </Container>
      </section>

      <Faq content={c.faq} />
    </>
  );
}

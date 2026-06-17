/**
 * Типи контенту сайту. Один інтерфейс — джерело правди для всіх локалей.
 * Щоб додати англійську: створити `content/en.ts` з тим самим типом `SiteContent`.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface CtaLink {
  label: string;
  href: string;
}

export interface Kpi {
  value: string;
  label: string;
}

export interface Stat {
  value: string;
  label: string;
  sub: string;
}

export interface FeatureItem {
  emoji: string;
  name: string;
  desc: string;
  pill: string;
}

export interface IntegrationItem {
  emoji: string;
  name: string;
  sub: string;
}

export interface CustomerLogo {
  emoji: string;
  name: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  desc: string;
  features: string[];
  cta: string;
  /** Виділений («популярний») тариф. */
  featured?: boolean;
  /** Підпис-бейдж для виділеного тарифу (напр. «Популярний»). */
  badge?: string;
}

export interface CheckItem {
  title: string;
  desc: string;
}

export interface FeatureCard {
  emoji: string;
  title: string;
  desc: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContactInfoItem {
  emoji: string;
  label: string;
  value: string;
  href?: string;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface LegalSection {
  heading: string;
  /** Абзаци та (опційно) марковані списки в порядку відображення. */
  paragraphs?: string[];
  bullets?: string[];
}

export interface SiteContent {
  /** SEO-метадані головної/сайту. */
  meta: {
    title: string;
    description: string;
  };
  brand: {
    /** Скорочення для лого-марки, напр. "RM". */
    mark: string;
    /** Перше слово назви (звичайний колір). */
    namePrimary: string;
    /** Друге слово назви (золотий акцент). */
    nameAccent: string;
    domain: string;
  };
  nav: {
    links: NavLink[];
    ctaGhost: CtaLink;
    ctaPrimary: CtaLink;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2Prefix: string;
    titleAccent: string;
    subParts: { text: string; strong?: boolean }[];
    ctaPrimary: CtaLink;
    ctaGhost: CtaLink;
    kpis: Kpi[];
  };
  stats: Stat[];
  features: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    sub: string;
    cards: FeatureItem[];
  };
  integrations: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    sub: string;
    cards: IntegrationItem[];
  };
  customers: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    sub: string;
    logos: CustomerLogo[];
  };
  whyUs: {
    eyebrow: string;
    titleLine1: string;
    titleAccent: string;
    sub: string;
    checks: CheckItem[];
    cards: FeatureCard[];
  };
  pricing: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    sub: string;
    plans: PricingPlan[];
  };
  cta: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    titleSuffix: string;
    sub: string;
    ctaPrimary: CtaLink;
    ctaGhost: CtaLink;
  };
  footer: {
    desc: string;
    columns: { heading: string; links: NavLink[] }[];
    social: { label: string; symbol: string; href: string }[];
    copyright: string;
    legalLinks: NavLink[];
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    hero: { eyebrow: string; titlePrefix: string; titleAccent: string; sub: string };
    intro: { titleLine1: string; titleAccent: string; text: string };
    info: ContactInfoItem[];
    altChannelsLabel: string;
    altChannels: string[];
    mapLabel: string;
    form: {
      heading: string;
      firstName: string;
      firstNamePlaceholder: string;
      lastName: string;
      lastNamePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      company: string;
      companyPlaceholder: string;
      messenger: string;
      messengerPlaceholder: string;
      vertical: string;
      verticalPlaceholder: string;
      verticalOptions: SelectOption[];
      budget: string;
      budgetPlaceholder: string;
      budgetOptions: SelectOption[];
      message: string;
      messagePlaceholder: string;
      consentPrefix: string;
      privacy: string;
      and: string;
      terms: string;
      consentSuffix: string;
      submit: string;
      submitting: string;
      success: string;
      error: string;
      required: string;
      invalidEmail: string;
      consentRequired: string;
    };
    faq: {
      eyebrow: string;
      titlePrefix: string;
      titleAccent: string;
      sub: string;
      items: FaqItem[];
    };
  };
  legal: {
    /** Надзаголовок legal-сторінок ("Юридична інформація" / "Legal"). */
    eyebrow: string;
    terms: { title: string; metaDescription: string; updated: string; sections: LegalSection[] };
    privacy: { title: string; metaDescription: string; updated: string; sections: LegalSection[] };
  };
}

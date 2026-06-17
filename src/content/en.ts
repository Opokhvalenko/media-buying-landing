import type { SiteContent } from "@/types/content";

/** All site text content (English). */
export const en: SiteContent = {
  meta: {
    title: "Sentio AI — Customer Feedback Analytics",
    description:
      "Sentio AI collects customer feedback from support, reviews and surveys, then uses AI to surface the themes, sentiment and trends that should shape your product roadmap.",
  },
  brand: {
    mark: "SN",
    namePrimary: "Sentio",
    nameAccent: "AI",
    domain: "sentio.example",
  },

  nav: {
    links: [
      { label: "Features", href: "/#features" },
      { label: "Integrations", href: "/#integrations" },
      { label: "Pricing", href: "/#pricing" },
      { label: "Why Us", href: "/#why-us" },
      { label: "Contact", href: "/contact" },
    ],
    ctaGhost: { label: "Get in Touch", href: "/contact" },
    ctaPrimary: { label: "Book a Demo", href: "/contact" },
  },

  hero: {
    badge: "AI-Powered Voice of Customer",
    titleLine1: "Turn customer feedback",
    titleLine2Prefix: "into ",
    titleAccent: "product decisions",
    subParts: [
      { text: "Sentio reads every " },
      { text: "ticket, review and survey", strong: true },
      {
        text: ", then shows your team the themes, sentiment and trends that should shape your roadmap.",
      },
    ],
    ctaPrimary: { label: "Book a Demo", href: "/contact" },
    ctaGhost: { label: "Get in Touch", href: "/contact" },
    kpis: [
      { value: "2M+", label: "Feedback items analyzed / month" },
      { value: "8 hrs", label: "Saved per week per PM" },
      { value: "94%", label: "Auto-tagging accuracy" },
      { value: "30+", label: "Languages supported" },
    ],
  },

  stats: [
    { value: "2M+", label: "Feedback items analyzed / month", sub: "Across all sources" },
    { value: "8 hrs", label: "Saved every week", sub: "Per product manager" },
    { value: "94%", label: "Tagging accuracy", sub: "Validated on real datasets" },
    { value: "20+", label: "Native integrations", sub: "Support, reviews, surveys" },
  ],

  features: {
    eyebrow: "Features",
    titlePrefix: "Everything to ",
    titleAccent: "hear your customers",
    sub: "Sentio automatically turns thousands of scattered messages into clear insights.",
    cards: [
      {
        emoji: "🎯",
        name: "Theme detection",
        desc: "Automatically groups thousands of messages into clear, recurring themes — no manual tagging.",
        pill: "Core",
      },
      {
        emoji: "💬",
        name: "Sentiment analysis",
        desc: "Understand how customers feel about each feature, release or topic — in real time.",
        pill: "Real-time",
      },
      {
        emoji: "📊",
        name: "Trend alerts",
        desc: "Get notified when a new issue spikes or sentiment shifts before it becomes a crisis.",
        pill: "Proactive",
      },
      {
        emoji: "✨",
        name: "Smart summaries",
        desc: "AI-written digests of what changed this week, ready to share with your team.",
        pill: "AI",
      },
      {
        emoji: "🔝",
        name: "Priority scoring",
        desc: "Rank requests by impact and frequency so you always build what matters most.",
        pill: "Impact",
      },
      {
        emoji: "🌍",
        name: "Multi-language",
        desc: "Analyze feedback in 30+ languages with the same accuracy as English.",
        pill: "Global",
      },
      {
        emoji: "📈",
        name: "Custom dashboards",
        desc: "Build views per product, segment or team — share a live link with stakeholders.",
        pill: "Flexible",
      },
      {
        emoji: "🔌",
        name: "Slack digests",
        desc: "Push weekly insights straight into the tools your team already uses.",
        pill: "Integrated",
      },
    ],
  },

  integrations: {
    eyebrow: "Integrations",
    titlePrefix: "Connect your ",
    titleAccent: "stack",
    sub: "Sentio pulls feedback from everywhere your customers already talk to you.",
    cards: [
      { emoji: "💬", name: "Zendesk", sub: "Support tickets" },
      { emoji: "🟣", name: "Intercom", sub: "Chats & inbox" },
      { emoji: "📝", name: "Typeform", sub: "Surveys" },
      { emoji: "⭐", name: "Trustpilot", sub: "Public reviews" },
      { emoji: "🔵", name: "Slack", sub: "Team digests" },
      { emoji: "📓", name: "Notion", sub: "Docs & wikis" },
      { emoji: "🎟️", name: "Jira", sub: "Issues & tickets" },
      { emoji: "📱", name: "App Store / Play", sub: "App reviews" },
    ],
  },

  customers: {
    eyebrow: "Trusted by",
    titlePrefix: "Teams already ",
    titleAccent: "listening to customers",
    sub: "Product teams around the world use Sentio to make decisions based on the real voice of the customer.",
    logos: [
      { emoji: "🟦", name: "Northwind" },
      { emoji: "🟧", name: "Brightloop" },
      { emoji: "🟩", name: "Cedar" },
      { emoji: "🟪", name: "Monova" },
      { emoji: "🔶", name: "Flowbase" },
      { emoji: "🔷", name: "Patchwork" },
      { emoji: "⬛", name: "Velora" },
      { emoji: "🟥", name: "Hearth" },
      { emoji: "🟫", name: "Juniper" },
      { emoji: "⬜", name: "Northbeam" },
      { emoji: "🔵", name: "Kessler" },
      { emoji: "🟢", name: "Tideline" },
    ],
  },

  whyUs: {
    eyebrow: "Why teams choose Sentio",
    titleLine1: "Clarity. Speed.",
    titleAccent: "Confidence.",
    sub: "Sentio isn't another dashboard you have to fill in. It reads every piece of feedback for you and tells you what to do next.",
    checks: [
      {
        title: "Zero manual tagging",
        desc: "AI categorizes feedback automatically — your team reads insights instead of sorting tickets.",
      },
      {
        title: "Connect your stack in minutes",
        desc: "Native integrations with support, surveys and reviews. No code, no heavy onboarding.",
      },
      {
        title: "Insights you can trust",
        desc: "Every theme links back to the exact customer quotes — you always see the source.",
      },
      {
        title: "Built for product teams",
        desc: "Designed around the questions PMs actually ask: what hurts, what to build, what to defer.",
      },
    ],
    cards: [
      {
        emoji: "🧠",
        title: "AI that explains itself",
        desc: "Every insight links to the exact customer quotes behind it. No black boxes.",
      },
      {
        emoji: "🔒",
        title: "Secure by design",
        desc: "Encryption, SSO and granular access controls that pass security review.",
      },
      {
        emoji: "⚡",
        title: "Live in a day",
        desc: "Connect a source and get your first report the same day. No long rollout.",
      },
      {
        emoji: "🤝",
        title: "Human support",
        desc: "A dedicated onboarding specialist, not a ticket queue. We help at every step.",
      },
    ],
  },

  pricing: {
    eyebrow: "Pricing",
    titlePrefix: "Simple, transparent ",
    titleAccent: "pricing",
    sub: "Start free and scale as your team grows. No hidden fees.",
    plans: [
      {
        name: "Starter",
        price: "$0",
        period: "/ month",
        desc: "To try Sentio on a single feedback source.",
        features: [
          "1 data source",
          "Up to 1,000 feedback items / month",
          "Theme detection and sentiment analysis",
          "Dashboard for 1 user",
        ],
        cta: "Start free",
      },
      {
        name: "Growth",
        price: "$149",
        period: "/ month",
        desc: "For product teams that make decisions from feedback.",
        features: [
          "Up to 10 data sources",
          "Up to 50,000 feedback items / month",
          "Trend alerts and smart summaries",
          "Unlimited users and dashboards",
          "Slack digests",
        ],
        cta: "Book a demo",
        featured: true,
        badge: "Most popular",
      },
      {
        name: "Enterprise",
        price: "Custom",
        period: "",
        desc: "For large teams with security and scale requirements.",
        features: [
          "Unlimited sources and volume",
          "SSO and granular access control",
          "Dedicated success manager",
          "SLA and priority support",
        ],
        cta: "Contact sales",
      },
    ],
  },

  cta: {
    eyebrow: "Start understanding your customers",
    titlePrefix: "Ready to turn feedback into your ",
    titleAccent: "roadmap",
    titleSuffix: "?",
    sub: "Join the teams that trust Sentio to hear the voice of the customer and build what's actually needed.",
    ctaPrimary: { label: "Book a Demo", href: "/contact" },
    ctaGhost: { label: "Get in Touch", href: "/contact" },
  },

  footer: {
    desc: "The AI platform that turns scattered customer feedback into clear product decisions. Built for product teams.",
    columns: [
      {
        heading: "Features",
        links: [
          { label: "Theme detection", href: "/#features" },
          { label: "Sentiment analysis", href: "/#features" },
          { label: "Trend alerts", href: "/#features" },
          { label: "Priority scoring", href: "/#features" },
          { label: "Custom dashboards", href: "/#features" },
          { label: "Multi-language", href: "/#features" },
        ],
      },
      {
        heading: "Integrations",
        links: [
          { label: "Zendesk", href: "/#integrations" },
          { label: "Intercom", href: "/#integrations" },
          { label: "Slack", href: "/#integrations" },
          { label: "Notion", href: "/#integrations" },
          { label: "Jira", href: "/#integrations" },
          { label: "App Store / Play", href: "/#integrations" },
        ],
      },
      {
        heading: "Company",
        links: [
          { label: "About Sentio", href: "/#why-us" },
          { label: "Customers", href: "/#customers" },
          { label: "Contact", href: "/contact" },
          { label: "Terms of Service", href: "/terms" },
          { label: "Privacy Policy", href: "/privacy-policy" },
        ],
      },
    ],
    social: [
      { label: "LinkedIn", symbol: "in", href: "#" },
      { label: "X / Twitter", symbol: "𝕏", href: "#" },
      { label: "GitHub", symbol: "⌥", href: "#" },
      { label: "Slack", symbol: "#", href: "#" },
    ],
    copyright: "© 2026 Sentio AI. All rights reserved.",
    legalLinks: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy-policy" },
      { label: "Contact", href: "/contact" },
    ],
  },

  contact: {
    metaTitle: "Contact",
    metaDescription:
      "Get in touch with the Sentio AI team. Ready to show you the platform on your own data — we reply within 24 hours.",
    hero: {
      eyebrow: "Get in touch",
      titlePrefix: "Let's talk about ",
      titleAccent: "your feedback",
      sub: "Ready to see Sentio on your own data? Our team replies within 24 hours.",
    },
    intro: {
      titleLine1: "See Sentio on",
      titleAccent: "your data",
      text: "Whether you're a product manager drowning in feedback, a support team or a founder — we'll show you how Sentio turns noise into decisions.",
    },
    info: [
      {
        emoji: "📅",
        label: "Demo",
        value: "Book 30 minutes",
        href: "#",
      },
      {
        emoji: "✉️",
        label: "Email",
        value: "hello@sentio.example",
        href: "mailto:hello@sentio.example",
      },
      { emoji: "💼", label: "Office hours", value: "Mon – Fri · 09:00 – 18:00 CET" },
      { emoji: "⚡", label: "Response time", value: "Usually within 2–4 business hours" },
    ],
    altChannelsLabel: "Also on",
    altChannels: ["LinkedIn", "X / Twitter", "GitHub"],
    mapLabel: "Sentio AI · Remote-first team",
    form: {
      heading: "Send us a message",
      firstName: "First name",
      firstNamePlaceholder: "Jane",
      lastName: "Last name",
      lastNamePlaceholder: "Doe",
      email: "Work email",
      emailPlaceholder: "you@company.com",
      company: "Company",
      companyPlaceholder: "Your company name",
      messenger: "Role",
      messengerPlaceholder: "Head of Product",
      vertical: "Primary use case",
      verticalPlaceholder: "Select a use case…",
      verticalOptions: [
        { value: "support", label: "Support tickets" },
        { value: "reviews", label: "Product reviews" },
        { value: "surveys", label: "Surveys (NPS / CSAT)" },
        { value: "sales", label: "Sales calls" },
        { value: "all", label: "All of the above" },
      ],
      budget: "Team size",
      budgetPlaceholder: "Select team size…",
      budgetOptions: [
        { value: "1-10", label: "1–10" },
        { value: "11-50", label: "11–50" },
        { value: "51-200", label: "51–200" },
        { value: "200+", label: "200+" },
      ],
      message: "Message",
      messagePlaceholder:
        "Tell us about your product, your feedback sources and what you'd like to understand…",
      consentPrefix: "I agree to the ",
      privacy: "Privacy Policy",
      and: " and ",
      terms: "Terms of Service",
      consentSuffix: ". I consent to Sentio AI processing my data to respond to this enquiry.",
      submit: "Send message",
      submitting: "Sending…",
      success: "✅  Thank you! We'll get back to you within 2–4 business hours.",
      error: "Could not send your message. Please try again or email us directly.",
      required: "This field is required",
      invalidEmail: "Invalid email address",
      consentRequired: "Consent is required",
    },
    faq: {
      eyebrow: "FAQ",
      titlePrefix: "Frequently asked ",
      titleAccent: "questions",
      sub: "Everything worth knowing about Sentio.",
      items: [
        {
          question: "How does Sentio analyze our feedback?",
          answer:
            "Sentio connects to your sources (support, reviews, surveys), and our AI models automatically group messages into themes, detect sentiment and surface trends. Every insight links back to the original quotes, so you always see the source.",
        },
        {
          question: "Which sources can I connect?",
          answer:
            "20+ native integrations: Zendesk, Intercom, Typeform, Trustpilot, Slack, Notion, Jira, the App Store and Google Play. There's also an API and CSV import for any other source.",
        },
        {
          question: "Is my data secure?",
          answer:
            "Yes. Data is encrypted in transit and at rest, we support SSO and granular access control, and we run regular security reviews. We never use your data to train public models.",
        },
        {
          question: "How accurate is the AI tagging?",
          answer:
            "On real-world datasets, theme-tagging accuracy is around 94%. You can correct and fine-tune tags for your product — the model adapts to your terminology.",
        },
        {
          question: "Do you support languages other than English?",
          answer:
            "Yes, Sentio analyzes feedback in 30+ languages with the same accuracy, including Ukrainian, with no need for pre-translation.",
        },
        {
          question: "How long does setup take?",
          answer:
            "Usually less than a day. Connect a source and get your first report the same day. A dedicated onboarding specialist helps you get started.",
        },
      ],
    },
  },

  legal: {
    eyebrow: "Legal",
    terms: {
      title: "Terms of Service",
      metaDescription: "Sentio AI Terms of Service — the customer feedback analytics platform.",
      updated: "Last updated: March 1, 2026 — effective immediately",
      sections: [
        {
          heading: "",
          paragraphs: [
            'These Terms of Service ("Terms") govern your access to the website and software platform provided by Sentio AI ("Company", "we", "us", "our"), available at sentio.example. By using our services, you agree to be bound by these Terms. If you do not agree, please stop using the services.',
          ],
        },
        {
          heading: "1. Acceptance of terms",
          paragraphs: [
            "By accessing the Sentio AI platform, registering an account or entering into any subscription agreement, you confirm that you have read, understood and fully agree to these Terms. They apply to all visitors, users and customers of the service.",
            "We reserve the right to modify these Terms. Changes take effect once posted on this page. Continued use of the services after changes constitutes acceptance of the updated Terms.",
          ],
        },
        {
          heading: "2. Description of services",
          paragraphs: [
            "Sentio AI is a SaaS platform for customer feedback analytics. Our services include, among others:",
          ],
          bullets: [
            "Collecting feedback from connected sources (support desks, review platforms, survey tools);",
            "Automatic categorization, sentiment analysis and trend detection using AI models;",
            "Dashboards, summaries and alerts for product and customer teams;",
            "Integrations with third-party services, an API and data import;",
            "Technical support and onboarding assistance.",
          ],
        },
        {
          heading: "3. Account registration",
          paragraphs: [
            "To use the platform, you must be at least 18 years old and have authority to enter into binding agreements. You are responsible for keeping your credentials confidential and for all activity under your account.",
            "If you accept these Terms on behalf of a company, you represent that you have authority to bind that entity to these Terms.",
          ],
        },
        {
          heading: "4. Acceptable use",
          paragraphs: ["When using Sentio AI, you agree not to:"],
          bullets: [
            "Upload data you have no legal basis or consent to process;",
            "Attempt to gain unauthorized access to the platform, other accounts or infrastructure;",
            "Reverse-engineer, copy or resell the service without written permission;",
            "Overload or disrupt the service with automated requests beyond API limits;",
            "Use the platform for any unlawful, fraudulent or harmful activity.",
          ],
        },
        {
          heading: "5. Customer data",
          paragraphs: [
            'You retain all rights to the data you upload or connect to Sentio AI ("Customer Data"). You grant us a limited license to process Customer Data solely to provide and improve the services in line with our Privacy Policy.',
            "We do not sell Customer Data and do not use it to train publicly available models. You can export or delete your data at any time.",
          ],
        },
        {
          heading: "6. Subscription and payments",
          paragraphs: [
            "Access to paid plans is provided on a subscription basis. Unless agreed otherwise:",
          ],
          bullets: [
            "Subscription fees are billed in advance and are non-refundable for the current period;",
            "We may change pricing with prior notice before the next billing period;",
            "Non-payment may result in suspension or termination of access;",
            "You are responsible for any applicable taxes related to the subscription.",
          ],
        },
        {
          heading: "7. Intellectual property",
          paragraphs: [
            "The platform, its software, design, brand and all related intellectual property belong to Sentio AI. These Terms grant you no rights to our product other than the limited right to use the service during your subscription.",
          ],
        },
        {
          heading: "8. Service availability",
          paragraphs: [
            "We strive for high service availability but do not guarantee uninterrupted or error-free operation. We may perform scheduled maintenance and temporarily limit access, with prior notice where possible.",
          ],
        },
        {
          heading: "9. Limitation of liability",
          paragraphs: [
            "To the maximum extent permitted by law, Sentio AI is not liable for indirect, incidental or punitive damages, including loss of profit, data or business opportunities. Our aggregate liability will not exceed the amount you paid in the three (3) months preceding the claim.",
            "AI insights are provided to assist decision-making and are not a guarantee of specific business outcomes. Final decisions remain yours.",
          ],
        },
        {
          heading: "10. Termination",
          paragraphs: [
            "You may cancel your subscription at any time. We may suspend or terminate access in case of a material breach of these Terms, fraud or non-payment. After termination, you may export your data within 30 days, after which we delete it.",
          ],
        },
        {
          heading: "11. Changes and contact",
          paragraphs: [
            "We may update these Terms; we'll give advance notice of material changes. If you have questions about these Terms, contact us via the contact page or email our team.",
          ],
        },
      ],
    },
    privacy: {
      title: "Privacy Policy",
      metaDescription: "How Sentio AI collects, uses and protects your personal data.",
      updated: "Last updated: March 1, 2026 — effective immediately",
      sections: [
        {
          heading: "",
          paragraphs: [
            'This Privacy Policy describes how Sentio AI ("we", "us", "our"), available at sentio.example, collects, uses, stores and protects information about you when you visit our website or use the platform. We are committed to protecting your privacy in line with applicable data protection law.',
          ],
        },
        {
          heading: "1. Information we collect",
          paragraphs: ["We may collect and process the following categories of data:"],
          bullets: [
            "Account data: name, work email, company name and role — when you register or contact us;",
            "Customer Data: feedback, tickets, surveys and other content you connect or upload for analysis;",
            "Usage data: how you interact with the platform (features, frequency, performance);",
            "Technical data: IP address, browser type, OS, referrer — collected automatically via cookies;",
            "Payment data: details to process your subscription (we do not store full card numbers).",
          ],
        },
        {
          heading: "2. How we use your information",
          paragraphs: ["We use the collected data to:"],
          bullets: [
            "Provide, maintain and improve the platform and AI models;",
            "Process Customer Data solely to generate your insights;",
            "Communicate about your account, support and product updates;",
            "Process subscriptions and manage billing;",
            "Detect and prevent fraud and security issues;",
            "Comply with legal obligations.",
          ],
        },
        {
          heading: "3. Legal basis for processing",
          paragraphs: ["Where the law requires a legal basis, we rely on:"],
          bullets: [
            "Contract: processing necessary to provide the services under your subscription;",
            "Legitimate interests: product improvement and security, where not overridden by your rights;",
            "Legal obligation: compliance with applicable laws;",
            "Consent: where you have given it, with the right to withdraw at any time.",
          ],
        },
        {
          heading: "4. AI and Customer Data processing",
          paragraphs: [
            "Customer Data is processed by our AI models solely to generate insights for your account. We do not use your Customer Data to train public or shared models, and we do not share it with other customers. Data is isolated at the account level.",
          ],
        },
        {
          heading: "5. Cookies and analytics",
          paragraphs: ["Our website may use cookies and similar technologies:"],
          bullets: [
            "Essential cookies: required for the site to work and for authentication;",
            "Analytics cookies: help us understand product usage, set with your consent;",
            "Preference cookies: remember your settings (e.g. language and theme).",
          ],
        },
        {
          heading: "6. Sharing with third parties",
          paragraphs: ["We may share data with carefully selected service providers:"],
          bullets: [
            "Cloud hosting and infrastructure (data storage and processing);",
            "Analytics and communication providers bound by confidentiality;",
            "Payment providers to process subscriptions;",
            "Authorities — where required by law or court order.",
          ],
        },
        {
          heading: "7. Data retention",
          paragraphs: [
            "We retain data only as long as needed to provide the services and meet legal requirements. Customer Data is kept for the duration of your subscription; after termination you may export it within 30 days, after which it is deleted. Account and billing data is retained as required by law.",
          ],
        },
        {
          heading: "8. Data security",
          paragraphs: [
            "We implement technical and organizational security measures: encryption in transit and at rest, access controls, SSO, secure servers and regular reviews. Despite this, no method of transmission over the internet is 100% secure.",
          ],
        },
        {
          heading: "9. Your rights",
          paragraphs: ["Depending on your jurisdiction, you may have the following rights:"],
          bullets: [
            "Access the personal data we hold;",
            "Correct inaccurate or incomplete data;",
            "Delete data under certain circumstances;",
            "Restrict or object to processing;",
            "Port your data in a structured format;",
            "Withdraw consent where processing is based on it.",
          ],
        },
        {
          heading: "10. International data transfers",
          paragraphs: [
            "As a remote-first company, we may transfer data to countries outside your jurisdiction. In such cases we apply appropriate safeguards, including Standard Contractual Clauses.",
          ],
        },
        {
          heading: "11. Changes and contact",
          paragraphs: [
            "We may update this Policy; we'll notify you of material changes and update the date at the top. If you have questions about this Policy or a request to exercise your rights, contact us via the contact page or email.",
          ],
        },
      ],
    },
  },
};

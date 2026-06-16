import type { SiteContent } from "@/types/content";

/**
 * Full English content. Same shape as `uk` (SiteContent).
 * Wording adapted from the reference design; brand is the fictional "Northpeak Media".
 */
export const en: SiteContent = {
  meta: {
    title: "Northpeak Media — Performance Media Buying Agency",
    description:
      "Northpeak Media is a premium performance media buying agency. We buy traffic for Dating, Nutra, Gambling, Sweepstakes, iGaming and more — globally, at scale.",
  },
  brand: {
    mark: "NM",
    namePrimary: "Northpeak",
    nameAccent: "Media",
    domain: "northpeak-media.example",
  },

  nav: {
    links: [
      { label: "Verticals", href: "/#verticals" },
      { label: "Traffic Sources", href: "/#traffic" },
      { label: "Partners", href: "/#partners" },
      { label: "Why Us", href: "/#why-us" },
      { label: "Contact", href: "/contact" },
    ],
    ctaGhost: { label: "Get in Touch", href: "/contact" },
    ctaPrimary: { label: "Start Cooperation", href: "/contact" },
  },

  hero: {
    badge: "Performance Media Buying Team",
    titleLine1: "Performance Media",
    titleLine2Prefix: "Buying Team | ",
    titleAccent: "Northpeak Media",
    subParts: [
      { text: "We buy traffic for " },
      { text: "Dating, Nutra, Gambling, Sweepstakes, iGaming", strong: true },
      { text: " and more — across all major channels, in every major GEO, at premium scale." },
    ],
    ctaPrimary: { label: "Start Cooperation", href: "/contact" },
    ctaGhost: { label: "Get in Touch", href: "/contact" },
    kpis: [
      { value: "$12M+", label: "Monthly Ad Spend" },
      { value: "340%", label: "Average Campaign ROI" },
      { value: "8+", label: "Traffic Channels" },
      { value: "60+", label: "GEOs Worldwide" },
    ],
  },

  stats: [
    { value: "4.2B+", label: "Ad Impressions / Month", sub: "Across all traffic sources" },
    { value: "340%", label: "Average ROI", sub: "Verified by partners" },
    { value: "7", label: "Verticals Mastered", sub: "Dating, Nutra, Gambling & more" },
    { value: "60+", label: "Global GEOs", sub: "Tier-1 & emerging markets" },
  ],

  verticals: {
    eyebrow: "Our Verticals",
    titlePrefix: "Niches We ",
    titleAccent: "Dominate",
    sub: "Deep expertise across the highest-performing verticals in performance marketing.",
    cards: [
      {
        emoji: "💘",
        name: "Dating",
        desc: "Mainstream & adult dating campaigns. SOI, DOI and trial offers across tier-1 GEOs with proven funnels.",
        pill: "High Volume",
      },
      {
        emoji: "💊",
        name: "Nutra",
        desc: "Weight loss, supplements, skincare. Native & push traffic specialization with compliant creatives.",
        pill: "Premium GEOs",
      },
      {
        emoji: "🎰",
        name: "Gambling",
        desc: "Online casino, sports betting, poker. FTD-focused funnels with high player LTV and retention.",
        pill: "Top ROI",
      },
      {
        emoji: "🔞",
        name: "Adult",
        desc: "Adult content & services. Compliant campaigns via premium adult traffic networks at scale.",
        pill: "Specialized",
      },
      {
        emoji: "🎁",
        name: "Sweepstakes",
        desc: "CC-submit & SOI sweeps. Push, pop and display traffic with high conversion rates globally.",
        pill: "Mass Scale",
      },
      {
        emoji: "₿",
        name: "Crypto Offers",
        desc: "Crypto trading platforms, wallets and exchange offers. FTD & CPA models in regulated GEOs.",
        pill: "Emerging",
      },
      {
        emoji: "📱",
        name: "Mainstream",
        desc: "App installs, e-commerce, utilities. Google, Meta and TikTok performance campaigns at scale.",
        pill: "Versatile",
      },
      {
        emoji: "🎮",
        name: "iGaming",
        desc: "Fantasy sports, esports betting and skill-based gaming platforms. Fast-growing vertical expertise.",
        pill: "Fast Growth",
      },
    ],
  },

  traffic: {
    eyebrow: "Traffic Sources We Master",
    titlePrefix: "Every Major ",
    titleAccent: "Channel",
    sub: "Full-stack traffic expertise across paid, native, push and programmatic channels worldwide.",
    cards: [
      { emoji: "🚀", name: "PropellerAds", sub: "Push / Pop / OnClick" },
      { emoji: "🔍", name: "Google Ads", sub: "Search / Display / YouTube" },
      { emoji: "🍎", name: "Apple Search Ads", sub: "iOS App Install" },
      { emoji: "📘", name: "Meta Ads", sub: "Facebook / Instagram" },
      { emoji: "🎵", name: "TikTok Ads", sub: "In-Feed / TopView / Spark" },
      { emoji: "📰", name: "Native Ads", sub: "Taboola / Outbrain" },
      { emoji: "🔔", name: "Push Notifications", sub: "Web & In-App Push" },
      { emoji: "💥", name: "Pop Traffic", sub: "Popunder / Interstitial" },
    ],
  },

  partners: {
    eyebrow: "Trusted Partners & Networks",
    titlePrefix: "Working with the ",
    titleAccent: "Best in Class",
    sub: "We maintain direct relationships with premium ad networks, affiliate networks and CPA platforms worldwide.",
    chips: [
      { emoji: "🌐", name: "Ads.com" },
      { emoji: "⚡", name: "Tonic" },
      { emoji: "🔭", name: "Visymo" },
      { emoji: "💼", name: "ClickDealer" },
      { emoji: "🏅", name: "VortexHub" },
      { emoji: "🎯", name: "AdVance Pro" },
      { emoji: "💎", name: "PeakNet CPA" },
      { emoji: "🔗", name: "LynkAffiliates" },
      { emoji: "🚀", name: "FluxMedia" },
      { emoji: "🌟", name: "NorthStar Network" },
      { emoji: "📊", name: "Affiliate Networks" },
      { emoji: "🤝", name: "CPA Networks" },
    ],
  },

  whyUs: {
    eyebrow: "Why Choose Northpeak Media",
    titleLine1: "Precision. Scale.",
    titleAccent: "Performance.",
    sub: "We're not a media network — we're your in-house buying team. Deep expertise, real accountability and transparent reporting on every dollar spent.",
    checks: [
      {
        title: "Full Funnel Optimization",
        desc: "From creative A/B testing to post-click landing page optimization. Every touchpoint tracked and improved continuously.",
      },
      {
        title: "Direct Publisher Relationships",
        desc: "We maintain direct deals with top publishers and ad networks — cutting costs and boosting campaign performance.",
      },
      {
        title: "Real-Time Reporting Dashboards",
        desc: "Live dashboards with full transparency on spend, impressions, conversions and revenue attribution — 24/7.",
      },
      {
        title: "Dedicated Account Manager",
        desc: "Every partner gets a dedicated team member. No ticket queues, no delays — direct Telegram/Skype communication.",
      },
    ],
    cards: [
      {
        emoji: "📈",
        title: "Data-Driven Buying",
        desc: "Bidding strategies informed by real conversion data. No guesswork — pure performance logic at scale.",
      },
      {
        emoji: "🛡️",
        title: "Brand-Safe Traffic",
        desc: "Custom placement lists and negative keyword exclusions to protect your brand at all times.",
      },
      {
        emoji: "🌍",
        title: "Global GEO Coverage",
        desc: "Tier-1, LATAM, APAC and MENA — we have the infrastructure to scale to any region instantly.",
      },
      {
        emoji: "⚡",
        title: "48h Campaign Launch",
        desc: "From brief to live in under 48 hours. Streamlined onboarding means you never miss a traffic window.",
      },
    ],
  },

  cta: {
    eyebrow: "Let's Scale Together",
    titlePrefix: "Ready to ",
    titleAccent: "Maximize",
    titleSuffix: " Your ROI?",
    sub: "Join the brands and affiliate partners who trust Northpeak Media to deliver performance at scale, in every major GEO.",
    ctaPrimary: { label: "Start Cooperation", href: "/contact" },
    ctaGhost: { label: "Get in Touch", href: "/contact" },
  },

  footer: {
    desc: "Premium performance media buying for the world's most ambitious advertisers and affiliate partners. Built for scale. Optimised for ROI.",
    columns: [
      {
        heading: "Verticals",
        links: [
          { label: "Dating Traffic", href: "/#verticals" },
          { label: "Nutra Campaigns", href: "/#verticals" },
          { label: "Gambling / iGaming", href: "/#verticals" },
          { label: "Sweepstakes", href: "/#verticals" },
          { label: "Crypto Offers", href: "/#verticals" },
          { label: "Adult", href: "/#verticals" },
        ],
      },
      {
        heading: "Traffic Sources",
        links: [
          { label: "Google Ads", href: "/#traffic" },
          { label: "Meta Ads", href: "/#traffic" },
          { label: "TikTok Ads", href: "/#traffic" },
          { label: "PropellerAds", href: "/#traffic" },
          { label: "Native Ads", href: "/#traffic" },
          { label: "Push & Pop", href: "/#traffic" },
        ],
      },
      {
        heading: "Company",
        links: [
          { label: "About Northpeak Media", href: "/#why-us" },
          { label: "Contact", href: "/contact" },
          { label: "Partners", href: "/#partners" },
          { label: "Terms of Service", href: "/terms" },
          { label: "Privacy Policy", href: "/privacy-policy" },
        ],
      },
    ],
    social: [
      { label: "Telegram", symbol: "✈", href: "#" },
      { label: "LinkedIn", symbol: "in", href: "#" },
      { label: "Twitter / X", symbol: "𝕏", href: "#" },
      { label: "Skype", symbol: "☁", href: "#" },
    ],
    copyright: "© 2026 Northpeak Media. All rights reserved.",
    legalLinks: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy-policy" },
      { label: "Contact", href: "/contact" },
    ],
  },

  contact: {
    metaTitle: "Contact",
    metaDescription:
      "Get in touch with the Northpeak Media team. Ready to scale your offers — we respond within 24 hours.",
    hero: {
      eyebrow: "Get in Touch",
      titlePrefix: "Contact ",
      titleAccent: "Northpeak Media",
      sub: "Ready to start? Have a question? Our team responds within 24 hours.",
    },
    intro: {
      titleLine1: "Let's Build Something",
      titleAccent: "Profitable Together",
      text: "Whether you're an advertiser looking to scale your offers, an affiliate network seeking a reliable buying team, or a brand ready to expand globally — we want to hear from you.",
    },
    info: [
      {
        emoji: "✈",
        label: "Telegram",
        value: "@northpeakmedia",
        href: "https://t.me/northpeakmedia",
      },
      {
        emoji: "✉️",
        label: "Email",
        value: "hello@northpeak-media.example",
        href: "mailto:hello@northpeak-media.example",
      },
      { emoji: "💼", label: "Business Hours", value: "Mon – Fri · 09:00 – 20:00 CET" },
      { emoji: "⚡", label: "Response Time", value: "Typically within 2–4 business hours" },
    ],
    altChannelsLabel: "Also available on",
    altChannels: ["Skype", "WhatsApp", "LinkedIn"],
    mapLabel: "Northpeak Media · Global Operations",
    form: {
      heading: "Send Us a Message",
      firstName: "First Name",
      firstNamePlaceholder: "John",
      lastName: "Last Name",
      lastNamePlaceholder: "Smith",
      email: "Email Address",
      emailPlaceholder: "you@company.com",
      company: "Company / Brand",
      companyPlaceholder: "Your company name",
      messenger: "Telegram / Skype Handle",
      messengerPlaceholder: "@yourusername",
      vertical: "Vertical / Niche",
      verticalPlaceholder: "Select a vertical…",
      verticalOptions: [
        { value: "dating", label: "Dating" },
        { value: "nutra", label: "Nutra / Health & Beauty" },
        { value: "gambling", label: "Gambling / Casino" },
        { value: "igaming", label: "iGaming / Betting" },
        { value: "sweepstakes", label: "Sweepstakes" },
        { value: "adult", label: "Adult" },
        { value: "crypto", label: "Crypto Offers" },
        { value: "mainstream", label: "Mainstream / Other" },
      ],
      budget: "Monthly Budget (USD)",
      budgetPlaceholder: "Select budget range…",
      budgetOptions: [
        { value: "under5k", label: "Under $5,000" },
        { value: "5k-20k", label: "$5,000 – $20,000" },
        { value: "20k-50k", label: "$20,000 – $50,000" },
        { value: "50k-100k", label: "$50,000 – $100,000" },
        { value: "100k+", label: "$100,000+" },
      ],
      message: "Message",
      messagePlaceholder:
        "Tell us about your offer, goals, GEOs and any other details that will help us understand your needs…",
      consentPrefix: "I agree to the ",
      privacy: "Privacy Policy",
      and: " and ",
      terms: "Terms of Service",
      consentSuffix:
        ". I consent to Northpeak Media processing my data to respond to this enquiry.",
      submit: "Send Message",
      submitting: "Sending…",
      success: "✅  Your message has been sent! We'll get back to you within 2–4 business hours.",
      error: "Could not send your message. Please try again or reach us on Telegram.",
      required: "This field is required",
      invalidEmail: "Invalid email address",
      consentRequired: "Consent is required",
    },
    faq: {
      eyebrow: "FAQ",
      titlePrefix: "Common ",
      titleAccent: "Questions",
      sub: "Everything you need to know before starting a cooperation with Northpeak Media.",
      items: [
        {
          question: "What verticals does Northpeak Media specialise in?",
          answer:
            "We specialise in Dating, Nutra, Gambling, iGaming, Sweepstakes, Adult, Crypto Offers and Mainstream verticals. Our team has deep domain expertise in each of these niches and maintains direct relationships with top publishers and affiliate networks across all major GEOs.",
        },
        {
          question: "What is the minimum monthly budget to work with you?",
          answer:
            "We typically work with partners investing a minimum of $5,000/month in media spend. For certain verticals or exclusive deal structures, higher minimums may apply. Contact us to discuss your specific situation — we're flexible for the right partnerships.",
        },
        {
          question: "How quickly can you launch a campaign?",
          answer:
            "Once we have all required materials (creatives, landing pages, offer details, tracking setup), we can typically launch campaigns within 24–48 hours. Our streamlined onboarding process ensures you're never waiting long to get traffic flowing.",
        },
        {
          question: "Do you work on a CPA, CPL or revenue share basis?",
          answer:
            "We work across multiple pricing models including managed spend (flat fee + performance bonus), CPA, CPL, RevShare and hybrid structures. The right model depends on your vertical, volume and offer type. We'll recommend the most suitable approach during our initial consultation.",
        },
        {
          question: "Which GEOs do you cover?",
          answer:
            "We have active campaigns running in 60+ GEOs worldwide, including all Tier-1 markets (US, UK, DE, AU, CA, FR), LATAM (BR, MX, CO), APAC (IN, PH, TH, JP), and MENA (AE, SA, EG). If you need a specific GEO, let us know and we'll confirm our capabilities.",
        },
        {
          question: "What reporting and tracking do you provide?",
          answer:
            "All clients receive access to real-time performance dashboards with full transparency on impressions, clicks, conversions, spend and revenue. We integrate with all major tracking platforms including Voluum, Binom, RedTrack, and custom S2S postback setups. Weekly summary reports are provided as standard.",
        },
      ],
    },
  },

  legal: {
    eyebrow: "Legal",
    terms: {
      title: "Terms of Service",
      metaDescription: "Terms of Service of Northpeak Media — a performance media buying agency.",
      updated: "Last updated: 1 March 2026 — effective immediately",
      sections: [
        {
          heading: "",
          paragraphs: [
            'These Terms of Service ("Terms") govern your access to and use of the website and services provided by Northpeak Media ("Company", "we", "our", or "us"), operating at northpeak-media.example. By accessing or using our services, you agree to be bound by these Terms. If you do not agree, please discontinue use immediately.',
          ],
        },
        {
          heading: "1. Acceptance of Terms",
          paragraphs: [
            "By accessing the Northpeak Media website, engaging with our team, or entering into any cooperation agreement, you confirm that you have read, understood and agree to these Terms in their entirety. These Terms apply to all visitors, clients, affiliate partners and any other users of our services.",
            "We reserve the right to modify these Terms at any time. Changes become effective upon posting to this page. Continued use of our services following any modification constitutes acceptance of the revised Terms.",
          ],
        },
        {
          heading: "2. Description of Services",
          paragraphs: [
            "Northpeak Media is a performance media buying agency. Our services include, but are not limited to:",
          ],
          bullets: [
            "Planning, execution and optimisation of paid advertising campaigns across multiple traffic sources;",
            "Media buying on platforms including Google Ads, Meta Ads, TikTok Ads, PropellerAds, Taboola, Outbrain, and others;",
            "Traffic acquisition for verticals including Dating, Nutra, Gambling, Sweepstakes, iGaming, Adult, Crypto Offers and Mainstream;",
            "Campaign analytics, performance reporting and strategic recommendations;",
            "Affiliate network and partner relationship management.",
          ],
        },
        {
          heading: "3. Eligibility and Account Registration",
          paragraphs: [
            "To engage our services, you must be at least 18 years of age and have full legal capacity to enter into binding agreements in your jurisdiction. By using our services, you represent and warrant that you meet these eligibility requirements.",
            "If you are entering into these Terms on behalf of a company or other legal entity, you represent that you have authority to bind that entity to these Terms.",
          ],
        },
        {
          heading: "4. Client Obligations",
          paragraphs: ["By working with Northpeak Media, you agree to:"],
          bullets: [
            "Provide accurate, complete and up-to-date information as required for campaign setup;",
            "Ensure that all materials, offers, landing pages and content comply with applicable laws and advertising platform policies;",
            "Not misrepresent the nature, quality or terms of any offer being promoted;",
            "Maintain sufficient funds or credit lines to cover agreed campaign spend;",
            "Notify us immediately of any changes to offers, products or compliance requirements;",
            "Not engage in fraudulent, misleading or unlawful advertising practices.",
          ],
        },
        {
          heading: "5. Prohibited Activities",
          paragraphs: ["You agree not to use our services for any of the following:"],
          bullets: [
            "Promoting offers or content that violates any applicable law or regulation;",
            "Advertising products or services prohibited by applicable ad platforms' policies;",
            "Engaging in click fraud, bot traffic, or any form of traffic manipulation;",
            "Promoting illegal products, services, or activities of any kind;",
            "Infringing upon the intellectual property rights of any third party;",
            "Collecting personal data without appropriate legal basis or user consent.",
          ],
        },
        {
          heading: "6. Fees, Payments and Billing",
          paragraphs: [
            "All fees, payment schedules and billing arrangements are set out in the specific service agreement or cooperation contract executed between Northpeak Media and the client. Unless otherwise agreed:",
          ],
          bullets: [
            "Invoices are due and payable within the timeframe specified in the applicable agreement;",
            "All payments are non-refundable unless otherwise expressly stated;",
            "Northpeak Media reserves the right to suspend or terminate services for non-payment;",
            "Clients are responsible for all applicable taxes arising from their use of our services;",
            "Wire transfers, cryptocurrency and other payment methods may be subject to additional terms.",
          ],
        },
        {
          heading: "7. Intellectual Property",
          paragraphs: [
            "All content on the Northpeak Media website, including text, graphics, logos, images and software, is the property of Northpeak Media or its content suppliers and is protected by applicable intellectual property laws. You may not reproduce, distribute or create derivative works from any content without express written permission.",
            "You retain ownership of all materials you provide to Northpeak Media. By providing such materials, you grant Northpeak Media a non-exclusive, worldwide, royalty-free licence to use them solely for the purpose of delivering the agreed services.",
          ],
        },
        {
          heading: "8. Confidentiality",
          paragraphs: [
            "Both parties agree to keep confidential all proprietary or non-public information disclosed during the business relationship, including campaign strategies, bid data, conversion rates, financial terms and technical methods. This obligation shall survive termination for a period of two (2) years.",
          ],
        },
        {
          heading: "9. Limitation of Liability",
          paragraphs: [
            "To the fullest extent permitted by applicable law, Northpeak Media shall not be liable for any indirect, incidental, special, consequential or punitive damages, including loss of profits, revenue, data or business opportunities, arising out of or in connection with your use of our services.",
            "Our total aggregate liability for any claims shall not exceed the total fees paid by you to Northpeak Media in the three (3) months preceding the claim.",
          ],
        },
        {
          heading: "10. Indemnification",
          paragraphs: [
            "You agree to indemnify, defend and hold harmless Northpeak Media, its officers, directors, employees, agents and partners from and against any claims, damages, losses, costs and expenses (including reasonable legal fees) arising out of or relating to:",
          ],
          bullets: [
            "Your use of our services;",
            "Your breach of these Terms;",
            "Any content or materials you provide to us;",
            "Your violation of any law or the rights of any third party.",
          ],
        },
        {
          heading: "11. Disclaimer of Warranties",
          paragraphs: [
            'Our services are provided on an "as is" and "as available" basis without warranties of any kind, whether express or implied, including implied warranties of merchantability, fitness for a particular purpose, or non-infringement.',
            "Northpeak Media does not guarantee specific campaign performance, conversion rates, revenue outcomes or return on ad spend. All performance metrics provided are estimates or historical figures and are not guarantees of future results.",
          ],
        },
        {
          heading: "12. Termination",
          paragraphs: [
            "Either party may terminate a service engagement by providing written notice in accordance with the applicable cooperation agreement. Northpeak Media may terminate immediately and without notice in cases of material breach, fraudulent activity, or non-payment.",
            "Upon termination, all outstanding invoices become immediately due and payable. Sections relating to Intellectual Property, Confidentiality, Limitation of Liability and Indemnification shall survive any termination.",
          ],
        },
        {
          heading: "13. Governing Law and Dispute Resolution",
          paragraphs: [
            "These Terms shall be governed by and construed in accordance with applicable law. Any disputes shall be resolved through good-faith negotiation in the first instance. If negotiation fails, disputes shall be referred to binding arbitration in accordance with the rules of a mutually agreed arbitration body.",
          ],
        },
        {
          heading: "14. Severability",
          paragraphs: [
            "If any provision of these Terms is found to be invalid, illegal or unenforceable, the remaining provisions shall continue in full force and effect. The invalid provision shall be modified to the minimum extent necessary to make it enforceable.",
          ],
        },
        {
          heading: "15. Entire Agreement",
          paragraphs: [
            "These Terms, together with any applicable cooperation agreement or service contract, constitute the entire agreement between you and Northpeak Media with respect to the subject matter hereof, and supersede all prior agreements, understandings or communications.",
          ],
        },
        {
          heading: "16. Contact",
          paragraphs: [
            "If you have any questions about these Terms, please contact us via our Contact page or reach out to our team directly via Telegram or email. We aim to respond to all legal enquiries within 5 business days.",
          ],
        },
      ],
    },
    privacy: {
      title: "Privacy Policy",
      metaDescription: "How Northpeak Media collects, uses and protects your personal data.",
      updated: "Last updated: 1 March 2026 — effective immediately",
      sections: [
        {
          heading: "",
          paragraphs: [
            'This Privacy Policy describes how Northpeak Media ("we", "our", "us"), operating at northpeak-media.example, collects, uses, stores and discloses information about you when you visit our website or engage with our services. We are committed to protecting your privacy in accordance with applicable data protection legislation.',
          ],
        },
        {
          heading: "1. Information We Collect",
          paragraphs: ["We may collect and process the following categories of personal data:"],
          bullets: [
            "Contact information: name, email, phone number, company name and role — collected when you submit our contact form or initiate a cooperation enquiry;",
            "Communication data: messages, emails and chat records exchanged with our team for service delivery;",
            "Technical data: IP address, browser type and version, OS, referral source, pages viewed — collected automatically via cookies and analytics tools;",
            "Business data: information about your offers, verticals, campaign objectives and budgets;",
            "Financial data: billing details necessary to process invoices (we do not store full card data).",
          ],
        },
        {
          heading: "2. How We Use Your Information",
          paragraphs: ["We use the data we collect to:"],
          bullets: [
            "Respond to enquiries and communicate with potential and existing clients;",
            "Set up, manage, optimise and report on advertising campaigns;",
            "Fulfil contractual obligations and deliver agreed services;",
            "Process invoices and manage billing;",
            "Improve our website, services and user experience;",
            "Detect, prevent and address fraud, security issues and technical problems;",
            "Comply with applicable legal obligations.",
          ],
        },
        {
          heading: "3. Legal Basis for Processing",
          paragraphs: ["Where applicable law requires a legal basis for processing, we rely on:"],
          bullets: [
            "Contract: processing necessary to perform a contract with you, or to take steps at your request before entering a contract;",
            "Legitimate interests: processing necessary for our legitimate business interests, where not overridden by your rights;",
            "Legal obligation: processing required to comply with applicable laws;",
            "Consent: where you have given specific, informed consent, which you may withdraw at any time.",
          ],
        },
        {
          heading: "4. Cookies and Tracking Technologies",
          paragraphs: ["Our website may use cookies and similar technologies. We may use:"],
          bullets: [
            "Essential cookies: required for the website to function properly; these cannot be disabled;",
            "Analytics cookies: help us understand how visitors interact with the site (e.g. Google Analytics), set only with your consent;",
            "Preference cookies: remember your settings for future visits.",
          ],
        },
        {
          heading: "5. Data Sharing and Third Parties",
          paragraphs: ["We may share your information with carefully selected third parties:"],
          bullets: [
            "Service providers: trusted vendors (hosting, analytics, communication tools) bound by confidentiality;",
            "Advertising platforms: networks and platforms (e.g. Google, Meta, TikTok) through which we run campaigns;",
            "Professional advisors: lawyers, accountants and auditors under confidentiality obligations;",
            "Legal authorities: where required by law, regulation, court order or government request;",
            "Business transfers: in connection with a merger, acquisition or sale of assets.",
          ],
        },
        {
          heading: "6. International Data Transfers",
          paragraphs: [
            "As a global agency, we may transfer your personal data to countries outside your home jurisdiction. Where such transfers occur, we take appropriate steps to ensure an adequate level of protection, including Standard Contractual Clauses.",
          ],
        },
        {
          heading: "7. Data Retention",
          paragraphs: [
            "We retain personal data only for as long as necessary to fulfil the purposes for which it was collected, including legal, accounting and reporting requirements. In general we retain:",
          ],
          bullets: [
            "Client contact and business data for the duration of the relationship plus 5 years;",
            "Financial and billing records as required by applicable law (typically 7 years);",
            "Website analytics data for up to 26 months;",
            "Correspondence and communications for up to 3 years from last contact.",
          ],
        },
        {
          heading: "8. Data Security",
          paragraphs: [
            "We implement appropriate technical and organisational security measures to protect your personal data against unauthorised access, accidental loss, destruction or disclosure, including encryption, access controls, secure servers and regular security reviews.",
            "While we strive to protect your data, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security and encourage you to protect your own information.",
          ],
        },
        {
          heading: "9. Your Rights",
          paragraphs: [
            "Depending on your location and applicable law, you may have the following rights:",
          ],
          bullets: [
            "Right of access: to request a copy of the personal data we hold about you;",
            "Right to rectification: to request correction of inaccurate or incomplete data;",
            "Right to erasure: to request deletion of your data in certain circumstances;",
            "Right to restriction: to request that we limit processing of your data;",
            "Right to portability: to receive your data in a structured, machine-readable format;",
            "Right to object: to object to processing based on legitimate interests;",
            "Right to withdraw consent: where processing is based on consent.",
          ],
        },
        {
          heading: "10. Third-Party Websites",
          paragraphs: [
            "Our website may contain links to third-party websites. This Privacy Policy does not apply to them, and we are not responsible for their privacy practices. We encourage you to review the privacy policies of any sites you visit.",
          ],
        },
        {
          heading: "11. Changes to This Policy",
          paragraphs: [
            'We may update this Privacy Policy from time to time to reflect changes in our practices, technology or applicable laws. When we make material changes, we will update the "Last updated" date at the top of this page.',
          ],
        },
        {
          heading: "12. Contact Us",
          paragraphs: [
            "If you have any questions or requests relating to this Privacy Policy or our data processing practices, please contact our team via our Contact page or directly via email.",
            "If you are located in the European Economic Area and believe your data protection rights have been violated, you have the right to lodge a complaint with the supervisory authority in your country of residence.",
          ],
        },
      ],
    },
  },
};

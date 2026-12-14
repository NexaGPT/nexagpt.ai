import { SITE_URL } from '@/lib/site';
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'NexaGPT',
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/favicon.svg`,
    width: 40,
    height: 40,
  },
  description: 'NexaGPT is the best AI chatbot builder in 2026. Train on your website, PDFs, Notion, YouTube, and more. No code required.',
  foundingDate: '2024',
  sameAs: [
    'https://twitter.com/nexagpt',
    'https://www.linkedin.com/company/nexagpt',
    'https://www.producthunt.com/products/nexagpt',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    url: `${SITE_URL}/book-a-demo`,
    availableLanguage: 'English',
  },
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'NexaGPT',
  url: SITE_URL,
  description: 'Build a custom AI chatbot trained on your website, PDFs, Notion, and YouTube in 5 minutes. Free trial — no credit card.',
  publisher: { '@type': 'Organization', name: 'NexaGPT', url: SITE_URL },
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/blog?q={search_term_string}` },
    'query-input': 'required name=search_term_string',
  },
};

export const videoSchema = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: 'NexaGPT — Build an AI Chatbot in 5 Minutes',
  description: 'See how NexaGPT lets you train an AI chatbot on your website, PDFs, and Notion in under 5 minutes. No code required.',
  thumbnailUrl: `${SITE_URL}/images/screenshots/overview.png`,
  uploadDate: '2026-01-01',
  contentUrl: `${SITE_URL}/videos/nexagpt-explainer.mp4`,
  embedUrl: `${SITE_URL}/`,
  duration: 'PT2M30S',
  publisher: { '@type': 'Organization', name: 'NexaGPT', url: SITE_URL },
};

export const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'NexaGPT',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'AI Chatbot Builder',
  operatingSystem: 'Web',
  url: SITE_URL,
  description: 'NexaGPT is the best AI chatbot builder in 2026. Train on website, PDFs, Notion, YouTube, Confluence, and Zendesk. Built-in lead generation, CRM integrations, and analytics.',
  featureList: 'Train on website, Train on PDF, Train on Notion, Train on YouTube, Lead generation, CRM integrations, Analytics dashboard, Multi-language support, Embed anywhere, White-label',
  screenshot: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/images/screenshots/dashboard.png`,
  },
  datePublished: '2024-01-01',
  dateModified: '2026-12-07',
  offers: [
    { '@type': 'Offer', name: 'Starter', price: '29', priceCurrency: 'USD', description: 'Starter plan — $29/month after 14-day free trial' },
    { '@type': 'Offer', name: 'Pro', price: '79', priceCurrency: 'USD', description: 'Pro plan — $79/month' },
    { '@type': 'Offer', name: 'Business', price: '199', priceCurrency: 'USD', description: 'Business plan — $199/month' },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '312',
    bestRating: '5',
    worstRating: '1',
  },
};

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

export function webPageSchema({ name, description, url, dateModified }: {
  name: string;
  description: string;
  url: string;
  dateModified?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url,
    dateModified: dateModified ?? '2026-12-07',
    isPartOf: { '@type': 'WebSite', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'NexaGPT', url: SITE_URL },
  };
}

export function articleSchema({ title, description, url, datePublished, dateModified, image }: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    url,
    datePublished,
    dateModified: dateModified ?? datePublished,
    image: image ?? `${SITE_URL}/images/screenshots/overview.png`,
    author: { '@type': 'Organization', name: 'NexaGPT', url: SITE_URL },
    publisher: {
      '@type': 'Organization',
      name: 'NexaGPT',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/favicon.svg`, width: 40, height: 40 },
    },
    isPartOf: { '@type': 'WebSite', url: SITE_URL },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };
}

export function howToSchema({ name, description, steps }: {
  name: string;
  description: string;
  steps: { name: string; text: string }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    step: steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

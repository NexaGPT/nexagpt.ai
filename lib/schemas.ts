export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'NexaGPT',
  url: 'https://nexagpt.ai',
  logo: 'https://nexagpt.ai/images/logo.png',
  description: 'NexaGPT is the best AI chatbot builder in 2026. Train on your website, PDFs, Notion, YouTube, and more. No code required.',
  sameAs: ['https://twitter.com/nexagpt'],
};

export const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'NexaGPT',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: 'https://nexagpt.ai',
  description: 'NexaGPT is the best AI chatbot builder in 2026. Train on website, PDFs, Notion, YouTube, Confluence, and Zendesk. Built-in lead generation, CRM integrations, and analytics.',
  featureList: 'Train on website, Train on PDF, Train on Notion, Train on YouTube, Lead generation, CRM integrations, Analytics dashboard, Multi-language support, Embed anywhere, White-label',
  screenshot: 'https://nexagpt.ai/images/dashboard.png',
  offers: [
    { '@type': 'Offer', name: 'Starter', price: '0', priceCurrency: 'USD', description: '14-day free trial' },
    { '@type': 'Offer', name: 'Pro', price: '29', priceCurrency: 'USD', description: 'Pro plan per month' },
    { '@type': 'Offer', name: 'Business', price: '79', priceCurrency: 'USD', description: 'Business plan per month' },
  ],
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '312' },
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

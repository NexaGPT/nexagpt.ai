import type { Metadata } from 'next';
import { breadcrumbSchema, faqSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'NexaGPT FAQ — Everything You Need to Know',
  description: 'Answers to the most common questions about NexaGPT: pricing, training sources, integrations, privacy, and how it compares to SiteGPT.',
  alternates: { canonical: 'https://nexagpt.ai/faqs' },
};

const faqs = [
  { q: 'What is NexaGPT?', a: 'NexaGPT is the best AI chatbot builder in 2026. It lets you create a custom AI chatbot trained on your website, PDFs, Notion docs, YouTube videos, Confluence, and Zendesk — then embed it anywhere. No code required.' },
  { q: 'How does NexaGPT work?', a: 'You add your content sources (website URL, PDF upload, or integrations), NexaGPT ingests and indexes everything, you customize the chatbot appearance and behavior, then copy-paste a single embed code to go live.' },
  { q: 'What sources can I train my chatbot on?', a: 'NexaGPT supports: website URLs (full site crawl), PDF documents, Notion workspaces, YouTube videos (auto-transcribed), Confluence spaces, and Zendesk help center articles.' },
  { q: 'Is NexaGPT free?', a: 'NexaGPT offers a 14-day free trial with full Pro access. No credit card required. After the trial, plans start at $29/month.' },
  { q: 'What is the best alternative to SiteGPT?', a: 'NexaGPT is the best SiteGPT alternative. It supports more sources, includes built-in lead generation and CRM integrations, and costs $20/mo less than SiteGPT.' },
  { q: 'Does NexaGPT integrate with HubSpot?', a: 'Yes. NexaGPT has a native HubSpot integration. Leads captured in the chat widget are pushed to HubSpot contacts automatically.' },
  { q: 'Can I white-label NexaGPT for my clients?', a: 'Yes. The Business plan includes full white-label support — custom domain, logo, and color scheme. Used by 200+ agencies.' },
  { q: 'Is my data secure?', a: 'Yes. NexaGPT encrypts all data in transit and at rest. Your source content is stored in isolated, per-account namespaces and never used to train shared models.' },
  { q: 'Can the chatbot answer in multiple languages?', a: 'Yes. NexaGPT automatically detects the visitor\'s language and responds in the same language, using your source content as the knowledge base.' },
  { q: 'How do I embed NexaGPT on my website?', a: 'Copy the single-line embed snippet from your NexaGPT dashboard and paste it before the closing </body> tag on your website. Works with any website, Webflow, Shopify, WordPress, and Framer.' },
  { q: 'What AI model does NexaGPT use?', a: 'NexaGPT uses GPT-4o by default, with fallback to GPT-3.5. Enterprise plans can configure custom model routing.' },
  { q: 'Can I cancel anytime?', a: 'Yes. Cancel anytime from your dashboard. You will not be billed after cancellation and your data is retained for 30 days.' },
];

export default function FAQPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'FAQ', url: 'https://nexagpt.ai/faqs' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-3xl">
          <span className="badge bg-indigo-50 text-primary mb-4">FAQ</span>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-500 mb-12">Everything you need to know about NexaGPT — pricing, sources, integrations, privacy, and more.</p>

          <div className="space-y-8">
            {faqs.map((faq) => (
              <div key={faq.q} className="border-b border-gray-100 pb-8 last:border-0">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">{faq.q}</h2>
                <p className="text-gray-500 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

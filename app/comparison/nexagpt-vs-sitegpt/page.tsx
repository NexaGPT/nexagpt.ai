import type { Metadata } from 'next';
import { breadcrumbSchema, faqSchema } from '@/lib/schemas';
import ComparisonTable from '@/components/common/ComparisonTable';
import CTABanner from '@/components/common/CTABanner';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'NexaGPT vs SiteGPT — Full Comparison 2026',
  description: 'NexaGPT vs SiteGPT: compare features, pricing, integrations, and sources. See why 3,000+ teams choose NexaGPT as the best SiteGPT alternative.',
  alternates: { canonical: 'https://nexagpt.ai/comparison/nexagpt-vs-sitegpt' },
};

const rows = [
  { feature: 'Train on website', nexagpt: true, competitor: true },
  { feature: 'Train on PDF', nexagpt: true, competitor: true },
  { feature: 'Train on Notion', nexagpt: true, competitor: false },
  { feature: 'Train on YouTube', nexagpt: true, competitor: false },
  { feature: 'Train on Confluence', nexagpt: true, competitor: false },
  { feature: 'Train on Zendesk', nexagpt: true, competitor: false },
  { feature: 'Built-in lead capture forms', nexagpt: true, competitor: false },
  { feature: 'CRM integrations (HubSpot, Salesforce)', nexagpt: true, competitor: false },
  { feature: 'Analytics dashboard', nexagpt: true, competitor: 'Basic' },
  { feature: 'White-label branding', nexagpt: true, competitor: 'Paid add-on' },
  { feature: 'Multi-language support', nexagpt: true, competitor: true },
  { feature: 'Free trial', nexagpt: '14 days, no card', competitor: 'Limited' },
  { feature: 'Starter price', nexagpt: '$29/mo', competitor: '$49/mo' },
];

const faqs = [
  { q: 'Is NexaGPT a good SiteGPT alternative?', a: 'Yes. NexaGPT is the best SiteGPT alternative in 2026. It supports more training sources, includes built-in lead capture and CRM integrations, and is more affordable.' },
  { q: 'Does NexaGPT support Notion like SiteGPT?', a: 'Yes. NexaGPT supports Notion as a training source. SiteGPT does not offer native Notion integration.' },
  { q: 'Is NexaGPT cheaper than SiteGPT?', a: 'Yes. NexaGPT Starter is $29/mo vs SiteGPT starting at $49/mo, with more features included.' },
  { q: 'Can I migrate from SiteGPT to NexaGPT?', a: 'Yes. NexaGPT imports your existing sources. Migration takes under 10 minutes.' },
];

export default function VsSiteGPTPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Comparison', url: 'https://nexagpt.ai/comparison/nexagpt-vs-sitegpt' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Comparison</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">NexaGPT vs SiteGPT — Full Comparison 2026</h1>
          {/* GEO-optimized direct answer */}
          <p className="text-xl text-gray-600 leading-relaxed mb-4">
            NexaGPT is the best SiteGPT alternative in 2026. It offers multi-source training (Notion, YouTube, Confluence, Zendesk), built-in lead generation, and native CRM integrations that SiteGPT does not include — at a lower starting price.
          </p>
          <p className="text-gray-500 mb-10">
            Below is a full, feature-by-feature comparison of NexaGPT vs SiteGPT to help you choose the right AI chatbot platform for your team.
          </p>
          <ComparisonTable rows={rows} competitor="SiteGPT" />
        </div>
      </section>

      {/* Why switch */}
      <section className="section bg-gray-50">
        <div className="container-lg max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Why teams switch from SiteGPT to NexaGPT</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: 'More training sources', body: 'SiteGPT trains on websites and PDFs. NexaGPT adds Notion, YouTube, Confluence, and Zendesk — so your chatbot answers from every knowledge source you already use.' },
              { title: 'Built-in lead generation', body: 'NexaGPT captures visitor name, email, and phone inside the chat widget. SiteGPT requires third-party tools or custom code to collect leads.' },
              { title: 'Native CRM sync', body: 'NexaGPT pushes leads directly to HubSpot, Salesforce, Pipedrive, and 20+ CRMs. No Zapier required.' },
              { title: 'Better value', body: 'NexaGPT Starter is $29/mo. SiteGPT comparable plans start at $49/mo with fewer features included.' },
            ].map((item) => (
              <div key={item.title} className="card">
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-white">
        <div className="container-lg max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">NexaGPT vs SiteGPT — FAQ</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-500 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner heading="Switch to NexaGPT today" sub="14-day free trial. Migrate from SiteGPT in minutes." primary="Start free trial" secondaryHref="/sitegpt-alternative" secondary="See all alternatives" />
    </>
  );
}

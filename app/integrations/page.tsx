import type { Metadata } from 'next';
import { breadcrumbSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'NexaGPT Integrations — Notion, Zendesk, HubSpot, Salesforce & More',
  description: 'NexaGPT integrates with 30+ tools: Notion, Confluence, Zendesk, HubSpot, Salesforce, Pipedrive, Slack, YouTube, and more. No Zapier required.',
  alternates: { canonical: 'https://nexagpt.ai/integrations' },
};
const integrations = [
  { cat: 'Knowledge Sources', items: ['Website', 'PDF / Documents', 'Notion', 'YouTube', 'Confluence', 'Zendesk Help Center', 'Intercom Articles', 'Sitemap XML'] },
  { cat: 'CRM', items: ['HubSpot', 'Salesforce', 'Pipedrive', 'Zoho CRM', 'ActiveCampaign', 'Monday.com CRM'] },
  { cat: 'Communication', items: ['Slack', 'Microsoft Teams', 'Email (SMTP)', 'Zapier', 'Make (Integromat)', 'Webhooks'] },
  { cat: 'Website Platforms', items: ['Any website (embed code)', 'Webflow', 'Shopify', 'WordPress', 'Framer', 'Squarespace', 'Wix'] },
];
export default function IntegrationsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Integrations', url: 'https://nexagpt.ai/integrations' }])) }} />
      <section className="section bg-white">
        <div className="container-lg">
          <div className="text-center mb-14">
            <span className="badge bg-indigo-50 text-primary mb-4">Integrations</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">NexaGPT Integrations</h1>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">NexaGPT connects to 30+ tools — knowledge sources, CRMs, communication platforms, and website builders. Most integrations are native; no Zapier required.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {integrations.map((group) => (
              <div key={group.cat} className="card">
                <h2 className="text-lg font-bold text-gray-900 mb-4">{group.cat}</h2>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (<span key={item} className="badge bg-gray-100 text-gray-700 text-sm px-3 py-1.5">{item}</span>))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTABanner heading="Connect NexaGPT to your existing stack" sub="30+ native integrations. Free trial — no credit card." />
    </>
  );
}

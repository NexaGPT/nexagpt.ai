import { SITE_URL } from '@/lib/site';
﻿import type { Metadata } from 'next';
import Image from 'next/image';
import { breadcrumbSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'NexaGPT Integrations — Notion, Zendesk, HubSpot, Salesforce & More',
  description: 'NexaGPT integrates with 30+ tools: Notion, Confluence, Zendesk, HubSpot, Salesforce, Pipedrive, Slack, YouTube, and more. No Zapier required.',
  alternates: { canonical: `${SITE_URL}/integrations` },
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'Integrations', url: `${SITE_URL}/integrations` }])) }} />
      <section className="section bg-white">
        <div className="container-lg">
          <div className="text-center mb-14">
            <p className="eyebrow mb-4">Integrations</p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">NexaGPT Integrations</h1>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">NexaGPT connects to 30+ tools — knowledge sources, CRMs, communication platforms, and website builders. Most integrations are native; no Zapier required.</p>
          </div>
          {/* Screenshot */}
          <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 mb-12">
            <div className="bg-gray-100 px-4 py-2.5 flex items-center gap-2 border-b border-gray-200">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <div className="flex-1 mx-3 bg-white rounded px-3 py-0.5 text-xs text-gray-400 text-center">app.nexagpt.ai — Integrations</div>
            </div>
            <img src="/images/screenshots/integrations-new.png" alt="NexaGPT integrations dashboard" width="1280" height="800" loading="lazy" className="w-full h-auto block" />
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

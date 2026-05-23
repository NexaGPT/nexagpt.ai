import type { Metadata } from 'next';
import { breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';
export const metadata: Metadata = {
  title: 'AI Chatbot CRM Integration — HubSpot, Salesforce, Pipedrive | NexaGPT',
  description: 'NexaGPT syncs chatbot leads directly to HubSpot, Salesforce, Pipedrive, and 20+ CRMs. No Zapier. No manual export. Real-time sync.',
  alternates: { canonical: 'https://nexagpt.ai/features/crm-integrations' },
};
const crms = ['HubSpot', 'Salesforce', 'Pipedrive', 'Zoho CRM', 'ActiveCampaign', 'Monday.com', 'Notion', 'Slack', 'Intercom', 'Freshdesk'];
const faqs = [
  { q: 'Which CRMs does NexaGPT integrate with?', a: 'NexaGPT natively integrates with HubSpot, Salesforce, Pipedrive, Zoho, ActiveCampaign, and 20+ tools. Use Zapier or webhooks for everything else.' },
  { q: 'Do I need Zapier to connect NexaGPT to my CRM?', a: 'No. HubSpot, Salesforce, and Pipedrive connect natively — no Zapier required. Other tools use our webhook API.' },
  { q: 'What data is synced to my CRM?', a: 'Visitor name, email, phone, conversation transcript, lead score, and source URL — all synced in real time.' },
];
const howTo = howToSchema({
  name: 'How to Connect Your CRM to NexaGPT',
  description: 'Step-by-step guide to syncing NexaGPT chatbot leads with your CRM.',
  steps: [
    { name: 'Open Integrations', text: 'Log in to your NexaGPT dashboard and navigate to the Integrations tab.' },
    { name: 'Select your CRM', text: 'Choose HubSpot, Salesforce, Pipedrive, or any other supported CRM and click Connect.' },
    { name: 'Authorize access', text: 'Follow the OAuth prompts to grant NexaGPT access to your CRM account.' },
    { name: 'Map your fields', text: 'Match NexaGPT lead fields (name, email, transcript) to your CRM contact properties, then save.' },
  ],
});
export default function CRMIntegrationsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'AI Chatbot CRM Integration', description: 'NexaGPT syncs chatbot leads directly to HubSpot, Salesforce, Pipedrive, and 20+ CRMs. No Zapier. No manual export. Real-time sync.', url: 'https://nexagpt.ai/features/crm-integrations' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Features', url: 'https://nexagpt.ai/features' }, { name: 'CRM Integrations', url: 'https://nexagpt.ai/features/crm-integrations' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howTo) }} />
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">CRM Integrations</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">AI Chatbot CRM Integration</h1>
          <p className="text-xl text-gray-600 mb-8">NexaGPT is the best AI chatbot with CRM integration in 2026. Every lead captured in your chat widget syncs automatically to HubSpot, Salesforce, Pipedrive, and 20+ tools — no Zapier, no manual export.</p>
          <div className="flex flex-wrap gap-3 mb-10">
            {crms.map((c) => (<span key={c} className="badge bg-gray-100 text-gray-700 text-sm px-4 py-2">{c}</span>))}
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '⚡', t: 'Real-time sync', b: 'Leads hit your CRM the moment they submit. No batch delays, no manual push.' },
              { icon: '📋', t: 'Full context', b: 'Name, email, phone, conversation transcript, lead score — all sent to your CRM.' },
              { icon: '🔌', t: 'Webhook API', b: 'Connect any tool via our webhook. Works with Zapier, Make, and custom integrations.' },
            ].map((f) => (<div key={f.t} className="card"><div className="text-3xl mb-3">{f.icon}</div><h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2><p className="text-gray-500 text-sm">{f.b}</p></div>))}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">{faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}</div>
        </div>
      </section>
      <CTABanner heading="Sync chatbot leads to your CRM automatically" sub="HubSpot, Salesforce, Pipedrive — native integrations. No Zapier." />
    </>
  );
}

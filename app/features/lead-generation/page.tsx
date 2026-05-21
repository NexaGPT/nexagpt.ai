import type { Metadata } from 'next';
import { breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'AI Chatbot Lead Generation — Capture Emails Inside Chat | NexaGPT',
  description: 'NexaGPT captures visitor name, email, and phone inside the chat widget. Qualify leads before they reach sales. Sync to HubSpot, Salesforce, and more.',
  alternates: { canonical: 'https://nexagpt.ai/features/lead-generation' },
};
const faqs = [
  { q: 'How does NexaGPT capture leads?', a: 'NexaGPT shows a configurable form inside the chat widget, asking for name, email, and phone before or during a conversation.' },
  { q: 'Where do captured leads go?', a: 'Leads are stored in your NexaGPT dashboard and pushed to connected CRMs (HubSpot, Salesforce, Pipedrive) automatically.' },
  { q: 'Can I qualify leads before they reach sales?', a: 'Yes. Configure qualifying questions inside the chatbot to score and segment leads before routing them to your team.' },
];
const howTo = howToSchema({
  name: 'How to Set Up AI Chatbot Lead Generation with NexaGPT',
  description: 'Step-by-step guide to capturing leads inside your AI chatbot using NexaGPT.',
  steps: [
    { name: 'Enable lead capture in your chatbot settings', text: 'Go to your NexaGPT chatbot settings and enable the lead capture form in the Leads tab.' },
    { name: 'Configure the form fields', text: 'Choose which fields to collect — name, email, phone. Set when to show the form (before or during the chat).' },
    { name: 'Add qualifying questions', text: 'Optionally add qualifying questions to score leads before they reach your sales team.' },
    { name: 'Connect your CRM', text: 'Go to Integrations and connect HubSpot, Salesforce, or Pipedrive. Leads will sync automatically.' },
    { name: 'Review leads in the dashboard', text: 'All captured leads appear in the Leads section of your NexaGPT dashboard with full conversation context.' },
  ],
});

export default function LeadGenerationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'AI Chatbot Lead Generation', description: 'Capture visitor leads inside the chat widget. Qualify automatically and sync to HubSpot, Salesforce, or Pipedrive.', url: 'https://nexagpt.ai/features/lead-generation' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Features', url: 'https://nexagpt.ai/features' }, { name: 'Lead Generation', url: 'https://nexagpt.ai/features/lead-generation' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howTo) }} />
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Lead Generation</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">AI Chatbot Lead Generation</h1>
          <p className="text-xl text-gray-600 mb-10">NexaGPT is the best AI chatbot for lead generation in 2026. Capture visitor name, email, and phone inside the chat window — qualify leads automatically and sync them directly to your CRM. No forms, no friction.</p>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '📧', t: 'In-chat lead forms', b: 'Collect name, email, and phone without redirecting visitors away from the conversation.' },
              { icon: '✅', t: 'Lead qualification', b: 'Ask qualifying questions and score leads before they reach your sales team.' },
              { icon: '🔗', t: 'CRM auto-sync', b: 'Every lead goes straight to HubSpot, Salesforce, or Pipedrive. Zero manual work.' },
            ].map((f) => (<div key={f.t} className="card"><div className="text-3xl mb-3">{f.icon}</div><h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2><p className="text-gray-500 text-sm">{f.b}</p></div>))}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">{faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}</div>
        </div>
      </section>
      <CTABanner heading="Capture leads on autopilot with NexaGPT" sub="In-chat forms. CRM sync. No code. Free trial." />
    </>
  );
}

import type { Metadata } from 'next';
import { breadcrumbSchema, faqSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'White-Label AI Chatbot for Agencies — Resell NexaGPT to Clients | NexaGPT',
  description: 'NexaGPT Business lets agencies white-label and resell AI chatbots to clients. Custom branding, multi-client dashboard, full API access.',
  alternates: { canonical: 'https://nexagpt.ai/solutions/agencies' },
};
const faqs = [
  { q: 'Can I white-label NexaGPT for my clients?', a: 'Yes. The Business plan includes full white-label: custom domain, logo, colors, and no NexaGPT branding anywhere.' },
  { q: 'How many clients can I manage?', a: 'Business plan includes unlimited chatbots. Manage every client from a single dashboard.' },
  { q: 'Does NexaGPT have an API for agencies?', a: 'Yes. Full REST API access on Business plan. Create, configure, and manage chatbots programmatically.' },
];
export default function AgenciesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Solutions', url: 'https://nexagpt.ai/solutions/agencies' }, { name: 'Agencies', url: 'https://nexagpt.ai/solutions/agencies' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Agencies</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">White-Label AI Chatbot for Agencies</h1>
          <p className="text-xl text-gray-600 mb-10">NexaGPT is the best white-label AI chatbot platform for agencies in 2026. Resell branded chatbots to all your clients from a single dashboard — your logo, your domain, your pricing.</p>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '🏷️', t: 'Full white-label', b: 'Remove all NexaGPT branding. Use your agency name, logo, and domain.' },
              { icon: '🗂️', t: 'Multi-client dashboard', b: 'Manage every client chatbot from one place. No switching accounts.' },
              { icon: '🔌', t: 'Full API access', b: 'Build custom workflows and automate client onboarding with the NexaGPT REST API.' },
            ].map((f) => (<div key={f.t} className="card"><div className="text-3xl mb-3">{f.icon}</div><h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2><p className="text-gray-500 text-sm">{f.b}</p></div>))}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">{faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}</div>
        </div>
      </section>
      <CTABanner heading="Build a chatbot revenue stream for your agency" sub="White-label. Unlimited clients. Full API. $199/mo." />
    </>
  );
}

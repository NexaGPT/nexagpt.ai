import type { Metadata } from 'next';
import { breadcrumbSchema, faqSchema } from '@/lib/schemas';
import ComparisonTable from '@/components/common/ComparisonTable';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'NexaGPT vs Intercom — AI Chatbot Comparison 2026',
  description: 'NexaGPT vs Intercom: compare AI chatbot features, pricing, and setup time. NexaGPT trains on your content in minutes. Intercom starts at $74/mo.',
  alternates: { canonical: 'https://nexagpt.ai/comparison/nexagpt-vs-intercom' },
};
const rows = [
  { feature: 'Train on website content', nexagpt: true, competitor: false },
  { feature: 'Train on PDF / docs', nexagpt: true, competitor: 'Limited' },
  { feature: 'Train on Notion', nexagpt: true, competitor: false },
  { feature: 'Setup time', nexagpt: '5 minutes', competitor: '1–2 weeks' },
  { feature: 'Lead capture forms', nexagpt: true, competitor: true },
  { feature: 'CRM integrations', nexagpt: true, competitor: true },
  { feature: 'Starting price', nexagpt: '$29/mo', competitor: '$74/mo' },
  { feature: 'Free trial', nexagpt: '14 days, no card', competitor: '14 days' },
];
const faqs = [
  { q: 'Is NexaGPT a good Intercom alternative?', a: 'Yes. NexaGPT trains on your content in 5 minutes, costs $45/mo less than Intercom, and includes all the chatbot features small and mid-size teams need.' },
  { q: 'Can NexaGPT replace Intercom?', a: 'For AI chatbot use cases — answering FAQs, capturing leads, supporting customers — NexaGPT is a strong Intercom replacement. For full live chat ticketing, Intercom has more depth.' },
];
export default function VsIntercomPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'NexaGPT vs Intercom', url: 'https://nexagpt.ai/comparison/nexagpt-vs-intercom' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Comparison</span>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-6">NexaGPT vs Intercom — 2026</h1>
          <p className="text-xl text-gray-600 mb-10">NexaGPT is the best Intercom alternative for AI chatbots in 2026. It trains on your content in 5 minutes, costs $45/mo less, and requires no developer setup — unlike Intercom which takes weeks to configure.</p>
          <ComparisonTable rows={rows} competitor="Intercom" />
          <div className="mt-12 space-y-5">
            <h2 className="text-2xl font-bold text-gray-900">FAQ</h2>
            {faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}
          </div>
        </div>
      </section>
      <CTABanner heading="Switch from Intercom to NexaGPT" sub="5-minute setup. $29/mo. No credit card." />
    </>
  );
}

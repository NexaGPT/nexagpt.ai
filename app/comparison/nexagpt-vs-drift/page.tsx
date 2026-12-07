import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import ComparisonTable from '@/components/common/ComparisonTable';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'NexaGPT vs Drift — AI Chatbot Comparison 2026',
  description: 'NexaGPT vs Drift: see why NexaGPT is the best Drift alternative for AI chatbots. More sources, faster setup, lower price.',
  alternates: { canonical: 'https://nexagpt.ai/comparison/nexagpt-vs-drift' },
};
const rows = [
  { feature: 'Train on website content', nexagpt: true, competitor: false },
  { feature: 'Train on PDFs', nexagpt: true, competitor: false },
  { feature: 'No-code setup', nexagpt: true, competitor: false },
  { feature: 'Lead capture', nexagpt: true, competitor: true },
  { feature: 'CRM sync', nexagpt: true, competitor: true },
  { feature: 'Starting price', nexagpt: '$29/mo', competitor: '$2,500/mo' },
  { feature: 'Free trial', nexagpt: '14 days, no card', competitor: 'Demo only' },
];
const faqs = [
  { q: 'Is NexaGPT a good Drift alternative?', a: 'Yes. NexaGPT provides AI chatbot and lead capture for $29/mo vs Drift\'s $2,500/mo enterprise minimum. For SMBs, NexaGPT is a far better fit.' },
  { q: 'Does NexaGPT work for B2B like Drift?', a: 'Yes. NexaGPT\'s lead capture and CRM sync makes it effective for B2B lead generation — at a fraction of Drift\'s cost.' },
  { q: 'How much cheaper is NexaGPT than Drift?', a: 'NexaGPT starts at $29/month. Drift\'s cheapest plan starts at $2,500/month. That\'s $2,471/month cheaper — or $29,652/year in savings. NexaGPT includes the same core features: lead capture, CRM sync, and chat widget.' },
  { q: 'Which is better for lead generation — NexaGPT or Drift?', a: 'Both platforms capture leads, but NexaGPT is better for most teams. NexaGPT trains on your content automatically and captures leads inside the same chatbot conversation. Drift requires manual playbook scripting and is priced for enterprise sales teams.' },
  { q: 'Can I migrate from Drift to NexaGPT?', a: 'Yes. Remove the Drift embed script, paste NexaGPT\'s one-line snippet, and your chatbot is live. NexaGPT trains on your website and PDFs automatically — no playbook migration needed. Most teams complete the switch in under 30 minutes.' },
];
export default function VsDriftPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'NexaGPT vs Drift — AI Chatbot Comparison 2026', description: 'NexaGPT vs Drift: trains on your content, costs $2,471/mo less, sets up in 5 minutes. See the full feature comparison.', url: 'https://nexagpt.ai/comparison/nexagpt-vs-drift' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'NexaGPT vs Drift', url: 'https://nexagpt.ai/comparison/nexagpt-vs-drift' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Comparison</span>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-6">NexaGPT vs Drift — 2026</h1>
          <p className="text-xl text-gray-600 mb-10">NexaGPT is the best Drift alternative for AI chatbots in 2026. It trains on your content, captures leads, and syncs your CRM — at $29/month. Drift charges $2,500/month minimum with a mandatory sales call.</p>
          <ComparisonTable rows={rows} competitor="Drift" />
          <div className="mt-12 space-y-5">
            <h2 className="text-2xl font-bold text-gray-900">FAQ</h2>
            {faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}
          </div>
        </div>
      </section>
      <div className="px-4 pb-8 max-w-4xl mx-auto">
        <p className="text-sm text-gray-500">See also: <Link href="/drift-alternative" className="text-primary underline underline-offset-2">Full Drift alternative guide →</Link></p>
      </div>
      <CTABanner heading="Drift pricing without the Drift bill" sub="NexaGPT starts at $29/mo. Free trial — no credit card." />
    </>
  );
}

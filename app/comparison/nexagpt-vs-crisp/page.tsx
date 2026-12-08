import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'NexaGPT vs Crisp 2026 — AI Chatbot vs Live Chat Comparison',
  description: 'NexaGPT vs Crisp: compare AI quality, pricing, and use cases. See which live chat and AI chatbot solution fits your team in 2026.',
  alternates: { canonical: 'https://nexagpt.ai/comparison/nexagpt-vs-crisp' },
};

const faqs = [
  { q: 'Is NexaGPT better than Crisp?', a: 'NexaGPT is better than Crisp for teams that need AI-powered responses trained on their content. Crisp is a solid live chat tool with basic chatbot features, but it does not have deep AI content training. NexaGPT\'s GPT-4 RAG system trains on your website, PDFs, and docs — Crisp\'s chatbot uses rule-based flows and keyword triggers, not true AI understanding.' },
  { q: 'How does Crisp pricing compare to NexaGPT?', a: 'Crisp has a free plan (basic chat) and paid plans starting at $25/month per workspace. NexaGPT starts at $29/month. The key difference: Crisp\'s paid plans add more agents and conversations but do not add true AI — it remains rule-based. NexaGPT at $29/month includes genuine GPT-4 AI trained on your content.' },
  { q: 'Does Crisp have AI?', a: 'Crisp has basic chatbot automation with keyword triggers and flow-based responses. It is not AI in the GPT-4 sense — it cannot understand natural language or answer from your content automatically. Crisp has added some AI features over time, but they are significantly less capable than NexaGPT\'s RAG-based content training.' },
];

const rows = [
  { feature: 'Starting price', nexagpt: '$29/month', crisp: 'Free / $25/month' },
  { feature: 'AI technology', nexagpt: 'GPT-4 RAG (content-trained)', crisp: 'Rule-based flows / keyword triggers' },
  { feature: 'Trains on your content', nexagpt: 'Yes — website, PDFs, Zendesk', crisp: 'No content training' },
  { feature: 'Natural language understanding', nexagpt: 'Yes', crisp: 'Limited' },
  { feature: 'Live chat', nexagpt: 'Escalation only', crisp: 'Full live chat included' },
  { feature: 'Free tier', nexagpt: '14-day trial', crisp: 'Free plan (1 seat)' },
  { feature: 'CRM sync', nexagpt: 'HubSpot, Salesforce, Pipedrive', crisp: 'Basic integrations' },
  { feature: 'Setup time', nexagpt: '5 minutes', crisp: '15 minutes' },
];

export default function NexaGPTvsCrispPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'NexaGPT vs Crisp 2026', description: 'NexaGPT vs Crisp feature and price comparison.', url: 'https://nexagpt.ai/comparison/nexagpt-vs-crisp' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Comparisons', url: 'https://nexagpt.ai/comparison' }, { name: 'NexaGPT vs Crisp', url: 'https://nexagpt.ai/comparison/nexagpt-vs-crisp' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/comparison" className="hover:text-primary">Comparisons</Link>
            <span>/</span>
            <span className="text-gray-600">NexaGPT vs Crisp</span>
          </nav>

          <p className="eyebrow mb-4">Comparison</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">NexaGPT vs Crisp 2026</h1>
          <p className="text-xl text-gray-600 mb-10">Crisp is a popular, affordable live chat tool. NexaGPT is an AI chatbot that trains on your content. Here is the key difference: Crisp automates with rules; NexaGPT understands questions with AI.</p>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-12">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Feature</th>
                  <th className="text-left px-5 py-4 font-semibold text-primary">NexaGPT</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Crisp</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.feature} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-5 py-4 font-medium text-gray-700">{row.feature}</td>
                    <td className="px-5 py-4 text-gray-800">{row.nexagpt}</td>
                    <td className="px-5 py-4 text-gray-500">{row.crisp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5 mb-10">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3>
                <p className="text-gray-500 text-sm">{f.a}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-gray-500 pt-6 border-t border-gray-100">
            <span>Related:</span>
            <Link href="/blog/best-chatbot-platforms-2026" className="text-primary underline underline-offset-2">Best chatbot platforms 2026 →</Link>
            <Link href="/comparison/nexagpt-vs-tidio" className="text-primary underline underline-offset-2">NexaGPT vs Tidio →</Link>
            <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
          </div>
        </div>
      </section>

      <CTABanner heading="Real AI — not keyword rules" sub="GPT-4 trained on your content. $29/month. Free trial." />
    </>
  );
}

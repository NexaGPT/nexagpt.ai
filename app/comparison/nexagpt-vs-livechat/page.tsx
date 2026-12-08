import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'NexaGPT vs LiveChat 2026 — AI Chatbot vs Live Chat Platform',
  description: 'NexaGPT vs LiveChat: compare AI quality, pricing, and use cases. See which is right for your team in 2026.',
  alternates: { canonical: 'https://nexagpt.ai/comparison/nexagpt-vs-livechat' },
};

const faqs = [
  { q: 'Is NexaGPT better than LiveChat?', a: 'NexaGPT is better than LiveChat for teams that want AI-powered automated responses trained on their content. LiveChat is better for teams that need a polished human agent interface with real-time chat management. NexaGPT deflects questions automatically; LiveChat routes them to human agents. Many teams use both: NexaGPT for deflection, LiveChat for escalated conversations.' },
  { q: 'How does LiveChat pricing compare to NexaGPT?', a: 'LiveChat starts at $20/agent/month (Starter, billed annually). For a 3-agent team, that is $60/month — with no AI included. AI features (ChatBot by LiveChat) cost an additional $65/month minimum. NexaGPT is $29/month flat with AI included. For AI-powered automation, NexaGPT is significantly cheaper.' },
  { q: 'Can NexaGPT replace LiveChat?', a: 'NexaGPT can replace LiveChat if your primary need is automated AI responses to common questions. It cannot replace LiveChat\'s real-time agent chat interface for managing live conversations. For businesses where 80%+ of queries are repetitive FAQs, NexaGPT alone may suffice. For businesses with complex, real-time customer conversations needing human agents, keeping LiveChat (or using NexaGPT for deflection first) makes sense.' },
];

const rows = [
  { feature: 'Starting price', nexagpt: '$29/month flat', livechat: '$20/agent/month' },
  { feature: 'AI included', nexagpt: 'Yes — GPT-4 RAG', livechat: 'Separate product (+$65/month)' },
  { feature: 'Trains on your content', nexagpt: 'Yes — website, PDFs, Zendesk', livechat: 'ChatBot product (extra)' },
  { feature: 'Human agent interface', nexagpt: 'Escalation only (no inbox)', livechat: 'Full agent chat interface' },
  { feature: 'Real-time typing preview', nexagpt: 'No', livechat: 'Yes' },
  { feature: 'Chat routing & queues', nexagpt: 'No', livechat: 'Yes' },
  { feature: 'CRM sync', nexagpt: 'HubSpot, Salesforce, Pipedrive', livechat: 'HubSpot, Salesforce (integrations)' },
  { feature: 'Setup time', nexagpt: '5 minutes', livechat: '30–60 minutes' },
  { feature: 'Free trial', nexagpt: '14 days', livechat: '14 days' },
];

export default function NexaGPTvsLiveChatPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'NexaGPT vs LiveChat 2026', description: 'NexaGPT vs LiveChat feature and price comparison.', url: 'https://nexagpt.ai/comparison/nexagpt-vs-livechat' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Comparisons', url: 'https://nexagpt.ai/comparison' }, { name: 'NexaGPT vs LiveChat', url: 'https://nexagpt.ai/comparison/nexagpt-vs-livechat' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/comparison" className="hover:text-primary">Comparisons</Link>
            <span>/</span>
            <span className="text-gray-600">NexaGPT vs LiveChat</span>
          </nav>

          <p className="eyebrow mb-4">Comparison</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">NexaGPT vs LiveChat 2026</h1>
          <p className="text-xl text-gray-600 mb-10">LiveChat is a polished human agent chat platform. NexaGPT is an AI chatbot that answers automatically without agents. Here is how to decide which you need.</p>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-12">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Feature</th>
                  <th className="text-left px-5 py-4 font-semibold text-primary">NexaGPT</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">LiveChat</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.feature} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-5 py-4 font-medium text-gray-700">{row.feature}</td>
                    <td className="px-5 py-4 text-gray-800">{row.nexagpt}</td>
                    <td className="px-5 py-4 text-gray-500">{row.livechat}</td>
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
            <Link href="/blog/ai-chatbot-pricing-guide" className="text-primary underline underline-offset-2">AI chatbot pricing guide →</Link>
            <Link href="/comparison/nexagpt-vs-tidio" className="text-primary underline underline-offset-2">NexaGPT vs Tidio →</Link>
            <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
          </div>
        </div>
      </section>

      <CTABanner heading="AI-powered chat without the per-agent cost" sub="$29/month flat. Trains on your content. 14-day free trial." />
    </>
  );
}

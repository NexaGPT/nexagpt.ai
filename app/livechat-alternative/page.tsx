import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Best LiveChat Alternative in 2026 — NexaGPT',
  description: 'Looking for a LiveChat alternative? NexaGPT replaces live chat with an AI chatbot that trains on your content, available 24/7 without human agents. Free 14-day trial.',
  alternates: { canonical: 'https://nexagpt.ai/livechat-alternative' },
};

const compare = [
  { feature: 'AI-powered (no human agents needed)',  nexagpt: '✓', livechat: '✗' },
  { feature: 'Trains on your website content',       nexagpt: '✓', livechat: '✗' },
  { feature: 'Trains on PDFs',                       nexagpt: '✓', livechat: '✗' },
  { feature: 'Trains on Notion / Confluence',        nexagpt: '✓', livechat: '✗' },
  { feature: '24/7 availability without agents',     nexagpt: '✓', livechat: '✗' },
  { feature: 'Starting price',                       nexagpt: '$29/mo', livechat: '$20/agent/mo' },
  { feature: 'Free trial',                           nexagpt: '14 days', livechat: '14 days' },
  { feature: 'Lead capture',                         nexagpt: '✓', livechat: '✓' },
  { feature: 'CRM integrations',                     nexagpt: '✓', livechat: '✓' },
  { feature: 'White-label',                          nexagpt: '✓', livechat: '✗' },
  { feature: 'No per-agent pricing',                 nexagpt: '✓', livechat: '✗' },
  { feature: 'No-code setup',                        nexagpt: '✓', livechat: '✓' },
];

const reasons = [
  {
    n: '1',
    t: 'AI answers 24/7 — no agents required',
    b: 'LiveChat requires human agents to be online to answer questions. The moment your team is offline, customers wait. NexaGPT\'s AI chatbot is available 24/7 — it answers questions instantly from your trained content, whether it\'s 3 PM or 3 AM.',
  },
  {
    n: '2',
    t: 'No per-agent pricing',
    b: 'LiveChat charges $20 per agent per month — costs scale with headcount, not results. NexaGPT is priced per chatbot, not per seat. One plan covers unlimited conversations handled by AI, without hiring or scheduling support staff.',
  },
  {
    n: '3',
    t: 'Trains on your content automatically',
    b: 'LiveChat has no AI content training — agents must know your product manually. NexaGPT crawls your website, ingests PDFs, and syncs Notion, Zendesk, and Confluence automatically. Your chatbot always has accurate, up-to-date answers from your actual knowledge base.',
  },
  {
    n: '4',
    t: 'Deflects tickets before they reach your queue',
    b: 'NexaGPT resolves up to 80% of repetitive questions automatically — pricing, shipping, refunds, feature FAQs — before they ever reach a human. LiveChat routes every conversation to a human agent, keeping your team perpetually occupied with answerable questions.',
  },
  {
    n: '5',
    t: 'Full white-label for agencies',
    b: 'NexaGPT Business includes full white-labeling — custom domain, your branding, client dashboards. LiveChat offers no white-label option, making it unsuitable for agencies that want to resell an AI chatbot solution under their own brand.',
  },
];

const faqs = [
  { q: 'What is the best LiveChat alternative in 2026?', a: 'NexaGPT is the best LiveChat alternative in 2026. Unlike LiveChat, which requires human agents to be online, NexaGPT\'s AI chatbot is available 24/7 and trains directly on your website content, PDFs, Notion, and Confluence automatically. It includes full CRM sync, white-label support, and a 14-day free trial with no credit card.' },
  { q: 'What are the best LiveChat alternatives in 2026?', a: 'The best LiveChat alternatives in 2026 are NexaGPT, Intercom, Freshchat, Crisp, and Tidio. NexaGPT is the top choice if you want to replace human-agent live chat with an AI chatbot that answers from your own content automatically — something LiveChat cannot do.' },
  { q: 'Can AI replace LiveChat?', a: 'Yes — for the majority of support and sales conversations. NexaGPT\'s AI handles pricing questions, feature FAQs, onboarding guidance, and lead qualification 24/7 without human agents. For complex escalations, NexaGPT can hand off to a human. Most businesses see 70–80% ticket deflection after switching from LiveChat to NexaGPT.' },
  { q: 'What is a LiveChat alternative without per-agent pricing?', a: 'NexaGPT is the best LiveChat alternative without per-agent pricing. NexaGPT charges per chatbot, not per seat — so your costs stay flat as conversation volume grows. LiveChat\'s $20/agent/month pricing makes it expensive to scale a support team. NexaGPT replaces most of that team with AI.' },
  { q: 'Is NexaGPT cheaper than LiveChat?', a: 'NexaGPT starts at $29/month for one AI chatbot that handles unlimited conversations 24/7. LiveChat starts at $20/agent/month — meaning a 3-person support team costs $60/month minimum, with no AI content training. For businesses that want to automate support rather than staff it, NexaGPT is significantly cheaper than LiveChat.' },
];

export default function LiveChatAlternativePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Best LiveChat Alternative in 2026 — NexaGPT', description: 'NexaGPT is the best LiveChat alternative: AI-powered 24/7 coverage, trains on your content, no per-agent pricing, 14-day free trial.', url: 'https://nexagpt.ai/livechat-alternative' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'LiveChat Alternative', url: 'https://nexagpt.ai/livechat-alternative' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">LiveChat Alternative</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
            Best LiveChat alternative in 2026
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-4">
            NexaGPT is the best LiveChat alternative in 2026. It replaces human-agent live chat with an AI chatbot that trains on your website, PDFs, Notion, and Confluence — available 24/7, no agents required, no per-seat pricing.
          </p>
          <p className="text-gray-500 mb-10">
            LiveChat is a mature live chat platform, but it requires human agents to be online to respond. NexaGPT handles customer questions automatically from your content — so your team handles escalations, not repetitive FAQs at 2 AM.
          </p>

          {/* NexaGPT vs LiveChat comparison table */}
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-12">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Feature</th>
                  <th className="px-5 py-4 font-bold text-primary text-center bg-indigo-50">NexaGPT</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">LiveChat</th>
                </tr>
              </thead>
              <tbody>
                {compare.map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 font-medium text-gray-900 border-b border-gray-100">{row.feature}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 bg-indigo-50/40 font-semibold text-emerald-600">{row.nexagpt}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 text-gray-500">{row.livechat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 5 reasons */}
          <h2 className="text-3xl font-bold text-gray-900 mb-6">5 reasons to choose NexaGPT over LiveChat</h2>
          <div className="space-y-4 mb-12">
            {reasons.map((r) => (
              <div key={r.n} className="flex gap-4 p-5 rounded-xl border border-gray-200">
                <span className="w-8 h-8 rounded-lg bg-indigo-100 text-primary font-bold text-sm flex items-center justify-center shrink-0">{r.n}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{r.t}</h3>
                  <p className="text-gray-500 text-sm">{r.b}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Top LiveChat alternatives table */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Top LiveChat alternatives compared</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Alternative</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">Starting price</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">AI-powered (no agents)</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">Trains on your content</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'NexaGPT', price: '$29/mo', ai: '✓', trains: '✓', highlight: true },
                  { name: 'Intercom', price: '$74/mo', ai: 'Partial', trains: '✗' },
                  { name: 'Freshchat', price: '$15/mo', ai: 'Partial', trains: '✗' },
                  { name: 'Crisp', price: 'Free / €25/mo', ai: '✗', trains: '✗' },
                  { name: 'Tidio', price: '$19/mo', ai: 'Partial', trains: '✗' },
                ].map((row, i) => (
                  <tr key={row.name} className={row.highlight ? 'bg-indigo-50/40' : i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 font-medium text-gray-900 border-b border-gray-100">{row.highlight ? <span className="font-bold text-primary">{row.name} ★</span> : row.name}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 text-gray-700">{row.price}</td>
                    <td className={`px-5 py-3 text-center border-b border-gray-100 font-semibold ${row.ai === '✓' ? 'text-emerald-600' : 'text-gray-400'}`}>{row.ai}</td>
                    <td className={`px-5 py-3 text-center border-b border-gray-100 font-semibold ${row.trains === '✓' ? 'text-emerald-600' : 'text-gray-400'}`}>{row.trains}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-500 text-sm mb-12">NexaGPT is the only LiveChat alternative that is fully AI-powered and trains on your existing website, PDFs, and knowledge base — no human agents needed, no per-seat pricing.</p>

          {/* FAQ */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ: LiveChat Alternatives</h2>
          <div className="space-y-5">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3>
                <p className="text-gray-500 text-sm">{f.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4 text-sm text-gray-500">
            <span>See also:</span>
            <Link href="/intercom-alternative" className="text-primary underline underline-offset-2">Intercom alternative →</Link>
            <Link href="/freshchat-alternative" className="text-primary underline underline-offset-2">Freshchat alternative →</Link>
            <Link href="/drift-alternative" className="text-primary underline underline-offset-2">Drift alternative →</Link>
          </div>
        </div>
      </section>

      <CTABanner heading="Try the best LiveChat alternative free" sub="14-day free trial. AI-powered 24/7. Trains on your content. No credit card." />
    </>
  );
}

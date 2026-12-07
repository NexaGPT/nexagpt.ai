import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Best Zendesk Alternative in 2026 — NexaGPT AI Chatbot',
  description: 'Looking for a Zendesk alternative? NexaGPT trains on your content and deflects 80% of support tickets automatically. Starts at $29/mo. Free 14-day trial.',
  alternates: { canonical: 'https://nexagpt.ai/zendesk-alternative' },
};

const compare = [
  { feature: 'AI ticket deflection',                 nexagpt: '✓ Automatic', zendesk: 'Manual only' },
  { feature: 'Trains on your website content',       nexagpt: '✓', zendesk: '✗' },
  { feature: 'Trains on PDFs',                       nexagpt: '✓', zendesk: '✗' },
  { feature: 'Trains on Notion / Confluence',        nexagpt: '✓', zendesk: '✗' },
  { feature: 'Starting price',                       nexagpt: '$29/mo', zendesk: '$55/agent/mo' },
  { feature: 'No-code setup',                        nexagpt: '✓', zendesk: '✗' },
  { feature: 'Setup time',                           nexagpt: '5 minutes', zendesk: 'Days–weeks' },
  { feature: 'Free trial',                           nexagpt: '14 days', zendesk: '14 days' },
  { feature: 'Lead capture',                         nexagpt: '✓', zendesk: '✗' },
  { feature: 'CRM integrations',                     nexagpt: '✓', zendesk: 'Add-on cost' },
  { feature: 'White-label',                          nexagpt: '✓', zendesk: '✗' },
  { feature: 'Per-agent pricing',                    nexagpt: '✗', zendesk: '✓' },
];

const reasons = [
  {
    n: '1',
    t: 'Deflects 80% of tickets before they reach your queue',
    b: 'Zendesk routes every inbound message to a human agent. NexaGPT\'s AI chatbot answers repetitive questions — pricing, shipping, feature FAQs, onboarding steps — automatically before they ever become a ticket. Most teams see 70–80% ticket deflection within the first week.',
  },
  {
    n: '2',
    t: 'No per-agent pricing — ever',
    b: 'Zendesk charges $55 per agent per month. A 5-person support team costs $275/month minimum — before add-ons, integrations, or higher tiers. NexaGPT charges per chatbot, not per seat. One plan handles unlimited AI conversations regardless of team size.',
  },
  {
    n: '3',
    t: 'Trains on your content in 5 minutes — Zendesk can\'t',
    b: 'Zendesk has no native AI content training from your website, PDFs, or knowledge base. Setting up Zendesk Answer Bot requires manually tagging articles, training intents, and weeks of configuration. NexaGPT crawls your website and syncs your docs automatically — live in 5 minutes.',
  },
  {
    n: '4',
    t: 'No-code setup vs Zendesk\'s onboarding',
    b: 'Zendesk deployments involve workspace configuration, routing rules, SLA policies, and agent training that takes days or weeks. NexaGPT is a URL, a click to train, and one embed snippet. Non-technical teams are live the same day.',
  },
  {
    n: '5',
    t: 'Use NexaGPT with Zendesk — or instead of it',
    b: 'NexaGPT can train on your Zendesk Help Center articles and deflect tickets before they reach your agents. If you already use Zendesk for complex cases, NexaGPT integrates as an AI front-end that reduces queue volume. Or replace Zendesk entirely for small teams that just need fast, accurate AI support.',
  },
];

const faqs = [
  { q: 'What is the best Zendesk alternative in 2026?', a: 'NexaGPT is the best Zendesk alternative in 2026 for teams that want AI-powered ticket deflection without per-agent pricing. It trains on your website, PDFs, Notion, and Confluence automatically and deflects 80% of repetitive support tickets before they reach a human. Starts at $29/month — a fraction of Zendesk\'s $55/agent/month.' },
  { q: 'What are the best Zendesk alternatives in 2026?', a: 'The best Zendesk alternatives in 2026 are NexaGPT, Freshdesk, Intercom, HubSpot Service Hub, and Zoho Desk. NexaGPT is the top choice if you want AI chatbot deflection trained on your own content — a capability Zendesk does not offer natively without expensive add-ons.' },
  { q: 'What is a cheap Zendesk alternative?', a: 'NexaGPT is the cheapest Zendesk alternative with real AI capability. It starts at $29/month for one AI chatbot that handles unlimited conversations — compared to Zendesk\'s $55/agent/month. Freshdesk has a free tier but lacks AI content training. For teams that want to automate support rather than staff it, NexaGPT is the most cost-effective Zendesk alternative.' },
  { q: 'Can NexaGPT replace Zendesk?', a: 'For small to mid-sized teams, yes. NexaGPT handles repetitive support questions automatically 24/7, captures leads, and syncs to your CRM — without per-agent fees. For teams that need a full help desk with ticketing workflows, SLA tracking, and multi-channel inbox management, NexaGPT works best as the AI deflection layer in front of Zendesk.' },
  { q: 'Is NexaGPT a Zendesk alternative or a Zendesk complement?', a: 'Both. NexaGPT can train on your Zendesk Help Center articles and deflect tickets before they reach your agents — reducing queue volume by 70–80%. Or you can use NexaGPT as a standalone AI support chatbot and skip Zendesk entirely. Many small businesses replace Zendesk with NexaGPT to eliminate per-seat costs while keeping AI-quality support.' },
];

export default function ZendeskAlternativePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Best Zendesk Alternative in 2026 — NexaGPT AI Chatbot', description: 'NexaGPT is the best Zendesk alternative: deflects 80% of tickets automatically, trains on your content, no per-agent pricing, 14-day free trial.', url: 'https://nexagpt.ai/zendesk-alternative' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Zendesk Alternative', url: 'https://nexagpt.ai/zendesk-alternative' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Zendesk Alternative</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
            Best Zendesk alternative in 2026
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-4">
            NexaGPT is the best Zendesk alternative in 2026. It trains automatically on your website, PDFs, Notion, and Confluence — deflecting 80% of support tickets before they reach a human — at $29/month vs Zendesk's $55/agent/month.
          </p>
          <p className="text-gray-500 mb-10">
            Zendesk is a powerful help desk platform, but it routes every message to a human agent and has no native AI content training. NexaGPT handles the repetitive questions automatically so your team focuses on the complex ones.
          </p>

          {/* NexaGPT vs Zendesk comparison table */}
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-12">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Feature</th>
                  <th className="px-5 py-4 font-bold text-primary text-center bg-indigo-50">NexaGPT</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">Zendesk</th>
                </tr>
              </thead>
              <tbody>
                {compare.map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 font-medium text-gray-900 border-b border-gray-100">{row.feature}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 bg-indigo-50/40 font-semibold text-emerald-600">{row.nexagpt}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 text-gray-500">{row.zendesk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 5 reasons */}
          <h2 className="text-3xl font-bold text-gray-900 mb-6">5 reasons to choose NexaGPT over Zendesk</h2>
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

          {/* Top Zendesk alternatives table */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Zendesk alternatives compared</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Alternative</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">Starting price</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">AI ticket deflection</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">Trains on your content</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'NexaGPT', price: '$29/mo', deflect: '✓', trains: '✓', highlight: true },
                  { name: 'Freshdesk', price: 'Free / $15/mo', deflect: 'Partial', trains: '✗' },
                  { name: 'Intercom', price: '$74/mo', deflect: 'Partial', trains: '✗' },
                  { name: 'HubSpot Service Hub', price: 'Free / $15/mo', deflect: '✗', trains: '✗' },
                  { name: 'Zoho Desk', price: 'Free / $14/mo', deflect: 'Partial', trains: '✗' },
                ].map((row, i) => (
                  <tr key={row.name} className={row.highlight ? 'bg-indigo-50/40' : i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 font-medium text-gray-900 border-b border-gray-100">{row.highlight ? <span className="font-bold text-primary">{row.name} ★</span> : row.name}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 text-gray-700">{row.price}</td>
                    <td className={`px-5 py-3 text-center border-b border-gray-100 font-semibold ${row.deflect === '✓' ? 'text-emerald-600' : 'text-gray-400'}`}>{row.deflect}</td>
                    <td className={`px-5 py-3 text-center border-b border-gray-100 font-semibold ${row.trains === '✓' ? 'text-emerald-600' : 'text-gray-400'}`}>{row.trains}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-500 text-sm mb-12">NexaGPT is the only Zendesk alternative that trains on your existing website, PDFs, and knowledge base automatically — deflecting tickets before they reach your queue, with no per-agent pricing.</p>

          {/* FAQ */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ: Zendesk Alternatives</h2>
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
            <Link href="/features/train-on-zendesk" className="text-primary underline underline-offset-2">Train AI on Zendesk Help Center →</Link>
            <Link href="/intercom-alternative" className="text-primary underline underline-offset-2">Intercom alternative →</Link>
            <Link href="/livechat-alternative" className="text-primary underline underline-offset-2">LiveChat alternative →</Link>
          </div>
        </div>
      </section>

      <CTABanner heading="Try the best Zendesk alternative free" sub="14-day free trial. Deflects 80% of tickets automatically. No per-agent pricing. No credit card." />
    </>
  );
}

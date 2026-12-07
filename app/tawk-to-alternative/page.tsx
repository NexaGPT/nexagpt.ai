import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Best Tawk.to Alternative in 2026 — NexaGPT',
  description: 'Looking for a Tawk.to alternative? NexaGPT replaces manual live chat with an AI chatbot that trains on your content, available 24/7. Free 14-day trial — no credit card.',
  alternates: { canonical: 'https://nexagpt.ai/tawk-to-alternative' },
};

const compare = [
  { feature: 'AI-powered (no human agents needed)', nexagpt: '✓', tawkto: '✗' },
  { feature: 'Trains on your website content',      nexagpt: '✓', tawkto: '✗' },
  { feature: 'Trains on PDFs',                      nexagpt: '✓', tawkto: '✗' },
  { feature: 'Trains on Notion / Confluence',       nexagpt: '✓', tawkto: '✗' },
  { feature: 'No human agents needed',              nexagpt: '✓', tawkto: '✗' },
  { feature: 'Starting price',                      nexagpt: '$29/mo', tawkto: 'Free (no AI)' },
  { feature: 'Free trial',                          nexagpt: '14 days', tawkto: 'Free plan' },
  { feature: 'Lead capture',                        nexagpt: '✓', tawkto: 'Basic' },
  { feature: 'CRM integrations',                    nexagpt: '✓', tawkto: '✗' },
  { feature: 'White-label',                         nexagpt: '✓', tawkto: 'Paid add-on' },
  { feature: 'Analytics & reporting',               nexagpt: '✓', tawkto: 'Basic' },
  { feature: 'No-code setup',                       nexagpt: '✓', tawkto: '✓' },
];

const reasons = [
  {
    n: '1',
    t: 'AI answers instantly — Tawk.to needs humans online',
    b: 'Tawk.to is free live chat software — but "live" means a human must be watching to respond. The moment your team is offline or busy, visitors wait. NexaGPT\'s AI chatbot answers questions instantly from your trained content, 24 hours a day, 7 days a week.',
  },
  {
    n: '2',
    t: 'Trains on your content — Tawk.to cannot',
    b: 'Tawk.to has no AI content training. Your agents answer from memory or look up answers manually. NexaGPT crawls your website, ingests PDFs, and syncs Notion, Zendesk, and Confluence automatically — so every answer comes from your actual knowledge base.',
  },
  {
    n: '3',
    t: 'No staffing costs',
    b: 'Tawk.to is free software, but the real cost is staffing — paying people to sit at a chat window. NexaGPT at $29/month replaces the need for dedicated chat agents for most support volume. One AI chatbot handles hundreds of conversations simultaneously without overtime.',
  },
  {
    n: '4',
    t: 'Full CRM sync included',
    b: 'NexaGPT syncs captured leads directly to HubSpot, Salesforce, Pipedrive, Zoho, and ActiveCampaign. Tawk.to has no native CRM integrations — leads collected via chat require manual export or Zapier workarounds.',
  },
  {
    n: '5',
    t: 'White-label without extra fees',
    b: 'NexaGPT Business includes full white-labeling — custom domain, your logo, branded client dashboards. Tawk.to charges extra for white-label (removing the Tawk.to branding), making it an ongoing cost on top of your staffing expenses.',
  },
];

const faqs = [
  { q: 'What is the best Tawk.to alternative in 2026?', a: 'NexaGPT is the best Tawk.to alternative in 2026. Unlike Tawk.to, which requires human agents to respond to chats, NexaGPT\'s AI chatbot is available 24/7 and trains on your website content, PDFs, Notion, and Confluence automatically. It includes full CRM sync, white-label support, and a 14-day free trial with no credit card.' },
  { q: 'What are the best free Tawk.to alternatives?', a: 'The best Tawk.to alternatives in 2026 are NexaGPT, Crisp, HubSpot Chat, Freshchat, and Tidio. NexaGPT offers a 14-day free trial with full Pro access — the best way to test an AI-powered alternative to Tawk.to without committing to a paid plan.' },
  { q: 'Is NexaGPT better than Tawk.to?', a: 'For AI-powered customer support, yes. Tawk.to is free live chat that requires human agents. NexaGPT\'s AI handles questions automatically from your content — no agents needed, no staffing costs, no offline hours. If your goal is to automate support rather than staff it, NexaGPT is significantly better than Tawk.to.' },
  { q: 'Can I replace Tawk.to with an AI chatbot?', a: 'Yes. NexaGPT is designed to replace live chat tools like Tawk.to with AI automation. It trains on your website, PDFs, and knowledge base, then handles pricing questions, feature FAQs, onboarding guidance, and lead qualification — all without a human agent. Most businesses deflect 70–80% of chat volume automatically after switching.' },
  { q: 'What is a Tawk.to alternative with AI features?', a: 'NexaGPT is the best Tawk.to alternative with AI features. It adds everything Tawk.to lacks: AI content training from your website and docs, 24/7 automated responses without agents, CRM lead sync, and white-label branding — starting at $29/month with a free 14-day trial.' },
];

export default function TawkToAlternativePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Best Tawk.to Alternative in 2026 — NexaGPT', description: 'NexaGPT is the best Tawk.to alternative: AI-powered 24/7 coverage, trains on your content, no human agents needed, 14-day free trial.', url: 'https://nexagpt.ai/tawk-to-alternative' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Tawk.to Alternative', url: 'https://nexagpt.ai/tawk-to-alternative' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Tawk.to Alternative</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
            Best Tawk.to alternative in 2026
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-4">
            NexaGPT is the best Tawk.to alternative in 2026. It replaces human-staffed live chat with an AI chatbot that trains on your website, PDFs, Notion, and Confluence — answering questions 24/7 without agents, without overtime, without anyone watching a chat window.
          </p>
          <p className="text-gray-500 mb-10">
            Tawk.to is free live chat software — but it requires humans online to respond. NexaGPT removes that dependency entirely: your AI chatbot handles questions automatically from your content, the moment a visitor asks.
          </p>

          {/* NexaGPT vs Tawk.to comparison table */}
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-12">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Feature</th>
                  <th className="px-5 py-4 font-bold text-primary text-center bg-indigo-50">NexaGPT</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">Tawk.to</th>
                </tr>
              </thead>
              <tbody>
                {compare.map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 font-medium text-gray-900 border-b border-gray-100">{row.feature}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 bg-indigo-50/40 font-semibold text-emerald-600">{row.nexagpt}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 text-gray-500">{row.tawkto}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 5 reasons */}
          <h2 className="text-3xl font-bold text-gray-900 mb-6">5 reasons to choose NexaGPT over Tawk.to</h2>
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

          {/* Top Tawk.to alternatives table */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Tawk.to alternatives compared</h2>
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
                  { name: 'Crisp', price: 'Free / €25/mo', ai: '✗', trains: '✗' },
                  { name: 'HubSpot Chat', price: 'Free tier', ai: 'Partial', trains: '✗' },
                  { name: 'Freshchat', price: '$15/mo', ai: 'Partial', trains: '✗' },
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
          <p className="text-gray-500 text-sm mb-12">NexaGPT is the only Tawk.to alternative that is fully AI-powered and trains on your existing website, PDFs, and knowledge base — no human agents required, no staffing costs.</p>

          {/* FAQ */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ: Tawk.to Alternatives</h2>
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
            <Link href="/livechat-alternative" className="text-primary underline underline-offset-2">LiveChat alternative →</Link>
            <Link href="/crisp-alternative" className="text-primary underline underline-offset-2">Crisp alternative →</Link>
            <Link href="/freshchat-alternative" className="text-primary underline underline-offset-2">Freshchat alternative →</Link>
          </div>
        </div>
      </section>

      <CTABanner heading="Try the best Tawk.to alternative free" sub="14-day free trial. AI-powered 24/7. No agents needed. No credit card." />
    </>
  );
}

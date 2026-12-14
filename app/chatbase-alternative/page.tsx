import { SITE_URL } from '@/lib/site';
﻿import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Best Chatbase Alternatives in 2026 — NexaGPT vs Chatbase',
  description: 'Looking for a Chatbase alternative? NexaGPT adds CRM integrations, WhatsApp, real-time monitoring, and more training sources. Free trial — no credit card.',
  alternates: { canonical: `${SITE_URL}/chatbase-alternative` },
};

const compare = [
  { feature: 'Train on website (full crawl)', nexagpt: '✓', chatbase: 'Partial' },
  { feature: 'Train on PDFs',                nexagpt: '✓', chatbase: '✓' },
  { feature: 'Train on Notion',              nexagpt: '✓', chatbase: '✓' },
  { feature: 'Train on YouTube',             nexagpt: '✓', chatbase: '✗' },
  { feature: 'Train on Zendesk',             nexagpt: '✓', chatbase: '✗' },
  { feature: 'Train on Confluence',          nexagpt: '✓', chatbase: '✗' },
  { feature: 'Built-in lead capture',        nexagpt: '✓', chatbase: 'Basic' },
  { feature: 'CRM integrations',             nexagpt: '✓', chatbase: '✗' },
  { feature: 'Real-time monitoring',         nexagpt: '✓', chatbase: '✗' },
  { feature: 'Analytics dashboard',          nexagpt: '✓', chatbase: 'Basic' },
  { feature: 'WhatsApp integration',         nexagpt: '✓', chatbase: '✗' },
  { feature: 'White-label',                  nexagpt: '✓', chatbase: 'Limited' },
  { feature: 'Team management & roles',      nexagpt: '✓', chatbase: 'Basic' },
  { feature: 'Webhooks & API',               nexagpt: '✓', chatbase: 'Limited' },
];

const reasons = [
  {
    n: '1',
    t: 'More training sources',
    b: 'NexaGPT supports YouTube, Zendesk, Confluence, and Sitemap XML — sources Chatbase doesn\'t offer. Train one chatbot on all your content without stitching together multiple tools.',
  },
  {
    n: '2',
    t: 'Built-in CRM sync — Chatbase has none',
    b: 'NexaGPT syncs leads directly to HubSpot, Salesforce, Pipedrive, Zoho, and ActiveCampaign. Chatbase has no native CRM integrations — you\'d need Zapier workarounds that break.',
  },
  {
    n: '3',
    t: 'Real-time monitoring to watch live sessions',
    b: 'NexaGPT lets you see every active visitor session in real-time and jump into conversations live. Chatbase offers no real-time monitoring — you only see historical logs.',
  },
  {
    n: '4',
    t: 'WhatsApp integration out of the box',
    b: 'Connect your chatbot to WhatsApp Business and answer customer questions via WhatsApp automatically. Chatbase does not offer WhatsApp integration at any plan level.',
  },
  {
    n: '5',
    t: 'Full white-label for agencies',
    b: 'NexaGPT Business includes full white-label with custom domain, custom branding, and child-org management for resellers. Chatbase\'s white-label is limited to widget branding only.',
  },
];

const faqs = [
  { q: 'What is the best Chatbase alternative in 2026?', a: 'NexaGPT is the best Chatbase alternative in 2026. It supports more training sources (YouTube, Zendesk, Confluence), includes native CRM integrations that Chatbase lacks, offers real-time monitoring, WhatsApp integration, and full white-label for agencies.' },
  { q: 'How does NexaGPT compare to Chatbase on pricing?', a: 'NexaGPT Starter is $29/mo and Pro is $79/mo — comparable to Chatbase\'s pricing, but NexaGPT includes far more features at each tier: CRM sync, real-time monitoring, and more source types.' },
  { q: 'Can I migrate my Chatbase chatbot to NexaGPT?', a: 'Yes. Re-add your training sources (website URL, PDFs, Notion) in NexaGPT. The migration takes under 15 minutes for most chatbots.' },
  { q: 'Does NexaGPT support Chatbase\'s embed options?', a: 'Yes. NexaGPT supports the same embed options as Chatbase — floating widget, inline iframe, and API — plus a React/Next.js SDK and Webflow-specific integration.' },
  { q: 'What are the best Chatbase alternatives in 2026?', a: 'The best Chatbase alternatives in 2026 are NexaGPT, SiteGPT, Tidio, Freshchat, and Crisp. NexaGPT is the top Chatbase alternative because it adds CRM integrations, WhatsApp, real-time monitoring, and more training sources — features Chatbase lacks entirely.' },
  { q: 'What is the best Chatbase alternative with WhatsApp integration?', a: 'NexaGPT is the best Chatbase alternative with WhatsApp integration. It connects your AI chatbot directly to WhatsApp Business, so customers can ask questions and get instant answers from your trained content — a feature Chatbase does not offer at any plan level.' },
  { q: 'Is there a free Chatbase alternative?', a: 'NexaGPT offers a 14-day free trial with full Pro access and no credit card — making it the best free Chatbase alternative. During the trial you can train on your content, embed the chatbot, and test CRM sync before committing to a plan.' },
];

export default function ChatbaseAlternativePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Best Chatbase Alternative in 2026 — NexaGPT', description: 'NexaGPT vs Chatbase: more sources, CRM integrations, real-time monitoring, WhatsApp, and white-label.', url: `${SITE_URL}/chatbase-alternative` })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'Chatbase Alternative', url: `${SITE_URL}/chatbase-alternative` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <p className="eyebrow mb-4">Chatbase Alternative</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
            Best Chatbase Alternative in 2026
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-4">
            NexaGPT is the best Chatbase alternative in 2026. More training sources, native CRM integrations, real-time session monitoring, WhatsApp support, and full white-label — all features Chatbase either lacks or only half-implements.
          </p>
          <p className="text-gray-500 mb-10">
            Both tools let you train an AI chatbot on your content. But NexaGPT goes further: it turns every chatbot into a complete lead generation and customer engagement platform — not just a Q&amp;A widget.
          </p>

          {/* Comparison table */}
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-12">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Feature</th>
                  <th className="px-5 py-4 font-bold text-primary text-center bg-indigo-50">NexaGPT</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">Chatbase</th>
                </tr>
              </thead>
              <tbody>
                {compare.map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 font-medium text-gray-900 border-b border-gray-100">{row.feature}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 bg-indigo-50/40 font-semibold text-emerald-600">{row.nexagpt}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 text-gray-500">{row.chatbase}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Reasons */}
          <h2 className="text-3xl font-bold text-gray-900 mb-6">5 reasons to choose NexaGPT over Chatbase</h2>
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

          {/* Chatbase alternatives comparison table */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Chatbase alternatives compared</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Alternative</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">Starting price</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">CRM integrations</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">WhatsApp</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">Free trial</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'NexaGPT', price: '$29/mo', crm: '✓', whatsapp: '✓', trial: '14 days', highlight: true },
                  { name: 'SiteGPT', price: '$19/mo', crm: '✗', whatsapp: '✗', trial: '7 days' },
                  { name: 'Tidio', price: '$19/mo', crm: 'Limited', whatsapp: '✓', trial: 'Yes' },
                  { name: 'Freshchat', price: '$15/mo', crm: '✓', whatsapp: '✓', trial: '21 days' },
                  { name: 'Crisp', price: 'Free tier', crm: '✗', whatsapp: '✗', trial: 'Yes' },
                ].map((row, i) => (
                  <tr key={row.name} className={row.highlight ? 'bg-indigo-50/40' : i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 font-medium text-gray-900 border-b border-gray-100">{row.highlight ? <span className="font-bold text-primary">{row.name} ★</span> : row.name}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 text-gray-700">{row.price}</td>
                    <td className={`px-5 py-3 text-center border-b border-gray-100 font-semibold ${row.crm === '✓' ? 'text-emerald-600' : 'text-gray-400'}`}>{row.crm}</td>
                    <td className={`px-5 py-3 text-center border-b border-gray-100 font-semibold ${row.whatsapp === '✓' ? 'text-emerald-600' : 'text-gray-400'}`}>{row.whatsapp}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 text-gray-700">{row.trial}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-500 text-sm mb-12">NexaGPT is the only Chatbase alternative with native CRM sync, WhatsApp integration, and real-time session monitoring — all in one platform.</p>

          {/* FAQ */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ: Chatbase Alternatives</h2>
          <div className="space-y-5">
            {faqs.map((f) => (
              <div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>
            ))}
          </div>
        </div>
      </section>

      <div className="container-lg max-w-4xl pb-4">
        <p className="text-sm text-gray-500">Want the full breakdown? <Link href="/comparison/nexagpt-vs-chatbase" className="text-primary underline underline-offset-2 font-medium">See the NexaGPT vs Chatbase feature comparison →</Link></p>
      </div>
      <CTABanner heading="Try the best Chatbase alternative free" sub="More sources. CRM sync. Real-time monitoring. 14-day free trial." />
    </>
  );
}

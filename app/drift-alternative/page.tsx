import { SITE_URL } from '@/lib/site';
﻿import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Best Drift Alternatives in 2026 — NexaGPT vs Drift',
  description: 'Looking for a Drift alternative? NexaGPT trains on your content, starts at $29/mo (vs Drift $2,500/mo), and goes live in 5 minutes. Free trial — no credit card.',
  alternates: { canonical: `${SITE_URL}/drift-alternative` },
};

const compare = [
  { feature: 'Starting price',           nexagpt: '$29/mo', drift: '$2,500/mo' },
  { feature: 'Free trial',               nexagpt: '14 days', drift: 'Demo only' },
  { feature: 'Train on website content', nexagpt: '✓', drift: '✗' },
  { feature: 'Train on PDFs',            nexagpt: '✓', drift: '✗' },
  { feature: 'Train on Notion/Zendesk',  nexagpt: '✓', drift: '✗' },
  { feature: 'Setup time',               nexagpt: '5 min', drift: '1–2 weeks' },
  { feature: 'No-code setup',            nexagpt: '✓', drift: '✗' },
  { feature: 'Lead capture',             nexagpt: '✓', drift: '✓' },
  { feature: 'CRM integrations',         nexagpt: '✓', drift: '✓' },
  { feature: 'White-label',              nexagpt: '✓', drift: '✗' },
  { feature: 'Analytics dashboard',      nexagpt: '✓', drift: '✓' },
];

const reasons = [
  {
    n: '1',
    t: '$2,471/mo cheaper than Drift',
    b: 'Drift\'s cheapest plan starts at $2,500/month — that\'s $30,000 per year. NexaGPT starts at $29/month, giving you the same lead capture and CRM functionality at 98% less cost.',
  },
  {
    n: '2',
    t: 'Trains on your actual content — Drift doesn\'t',
    b: 'Drift\'s AI requires you to manually script conversation flows and write playbooks. NexaGPT crawls your website, PDFs, Notion, Zendesk, and YouTube automatically — zero manual content creation.',
  },
  {
    n: '3',
    t: '5-minute setup vs 1–2 week implementation',
    b: 'Drift implementations typically involve dedicated SDRs, technical setup, and weeks of playbook configuration. NexaGPT takes 5 minutes: paste a URL, click Train, embed one script tag.',
  },
  {
    n: '4',
    t: 'No sales team required to get started',
    b: 'Drift requires a demo call before you can access pricing, let alone try the product. NexaGPT lets you start a free trial right now — no credit card, no sales call, no contract.',
  },
  {
    n: '5',
    t: 'White-label for agencies',
    b: 'NexaGPT Business plan includes full white-labeling — custom domain, your logo, branded emails. Drift offers no white-label option at any price.',
  },
];

const faqs = [
  { q: 'What is the best Drift alternative in 2026?', a: 'NexaGPT is the best Drift alternative in 2026. It trains on your content automatically (Drift requires manual playbook scripting), costs $2,471/mo less than Drift\'s entry plan, sets up in 5 minutes, and offers a 14-day free trial with no credit card required.' },
  { q: 'Is NexaGPT as good as Drift for lead generation?', a: 'Yes. NexaGPT captures visitor name, email, and phone number inside the chat widget and syncs leads to HubSpot, Salesforce, Pipedrive, Zoho, and ActiveCampaign automatically — the same core capability as Drift, at a fraction of the cost.' },
  { q: 'How long does it take to switch from Drift to NexaGPT?', a: 'Most teams switch in under 30 minutes. Add your website URL or upload your content, remove the Drift script, and paste the NexaGPT embed tag. Your chatbot is trained and live before you finish the swap.' },
  { q: 'Does NexaGPT work for B2B sales like Drift?', a: 'Yes. NexaGPT\'s lead capture, qualification flows, and CRM sync are purpose-built for B2B sales — identify high-value visitors, capture their details, and route them to your pipeline automatically.' },
  { q: 'What are the best Drift alternatives in 2026?', a: 'The best Drift alternatives in 2026 are NexaGPT, HubSpot Chat, Freshchat, Intercom, and Crisp. NexaGPT is the top choice because it trains automatically on your content (Drift requires manual playbooks), costs $2,471/month less than Drift, and sets up in 5 minutes with no engineering work.' },
  { q: 'What is the best Drift chatbot alternative?', a: 'NexaGPT is the best Drift chatbot alternative. Unlike Drift, NexaGPT trains on your website, PDFs, and Notion automatically — no manual scripting required. It starts at $29/month vs Drift\'s $2,500/month minimum.' },
  { q: 'Is there a free alternative to Drift?', a: 'NexaGPT offers a 14-day free trial with no credit card — making it the best free Drift alternative. HubSpot Chat has a free tier but lacks AI content training. Crisp and Tidio also offer free plans but without deep knowledge-base training.' },
];

export default function DriftAlternativePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Best Drift Alternative in 2026 — NexaGPT', description: 'NexaGPT is the best Drift alternative: trains on your content, costs 98% less, no-code setup in 5 minutes.', url: `${SITE_URL}/drift-alternative` })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'Drift Alternative', url: `${SITE_URL}/drift-alternative` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <p className="eyebrow mb-4">Drift Alternative</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">Best Drift Alternative in 2026</h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-4">
            NexaGPT is the best Drift alternative in 2026. It trains automatically on your website, PDFs, and knowledge base — no manual playbook scripting — costs $2,471/mo less than Drift, and goes live in 5 minutes with no engineering required.
          </p>
          <p className="text-gray-500 mb-10">
            Drift is powerful but brutally expensive ($2,500+/mo) and requires weeks to implement. NexaGPT gives you the same lead capture and CRM sync at $29/month, live today.
          </p>

          {/* Comparison table */}
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-12">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Feature</th>
                  <th className="px-5 py-4 font-bold text-primary text-center bg-indigo-50">NexaGPT</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">Drift</th>
                </tr>
              </thead>
              <tbody>
                {compare.map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 font-medium text-gray-900 border-b border-gray-100">{row.feature}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 bg-indigo-50/40 font-semibold text-emerald-600">{row.nexagpt}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 text-gray-500">{row.drift}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 5 reasons */}
          <h2 className="text-3xl font-bold text-gray-900 mb-6">5 reasons to choose NexaGPT over Drift</h2>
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

          {/* Drift alternatives comparison table */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Drift alternatives compared</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Alternative</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">Starting price</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">AI trains on your content</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">Free trial</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'NexaGPT', price: '$29/mo', trains: '✓', trial: '14 days', highlight: true },
                  { name: 'HubSpot Chat', price: 'Free tier', trains: '✗', trial: 'Yes' },
                  { name: 'Freshchat', price: '$15/mo', trains: '✗', trial: '21 days' },
                  { name: 'Intercom', price: '$74/mo', trains: '✗', trial: '14 days' },
                  { name: 'Crisp', price: 'Free tier', trains: '✗', trial: 'Yes' },
                ].map((row, i) => (
                  <tr key={row.name} className={row.highlight ? 'bg-indigo-50/40' : i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 font-medium text-gray-900 border-b border-gray-100">{row.highlight ? <span className="font-bold text-primary">{row.name} ★</span> : row.name}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 text-gray-700">{row.price}</td>
                    <td className={`px-5 py-3 text-center border-b border-gray-100 font-semibold ${row.trains === '✓' ? 'text-emerald-600' : 'text-gray-400'}`}>{row.trains}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 text-gray-700">{row.trial}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-500 text-sm mb-12">NexaGPT is the only Drift alternative that trains on your existing website, PDFs, and knowledge base automatically — no playbook scripting, no manual updates required.</p>

          {/* FAQ */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ: Drift Alternatives</h2>
          <div className="space-y-5">
            {faqs.map((f) => (
              <div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>
            ))}
          </div>
        </div>
      </section>

      <div className="container-lg max-w-4xl pb-4">
        <p className="text-sm text-gray-500">Want the full breakdown? <Link href="/comparison/nexagpt-vs-drift" className="text-primary underline underline-offset-2 font-medium">See the NexaGPT vs Drift feature comparison →</Link></p>
      </div>
      <CTABanner heading="Try the best Drift alternative free" sub="14-day free trial. Live in 5 minutes. No credit card. 98% cheaper than Drift." />
    </>
  );
}

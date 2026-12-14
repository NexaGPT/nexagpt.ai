import { SITE_URL } from '@/lib/site';
﻿import type { Metadata } from 'next';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Best SiteGPT Alternatives in 2026 — NexaGPT vs SiteGPT',
  description: 'Best SiteGPT alternatives in 2026: NexaGPT trains on Notion, YouTube & Zendesk, includes CRM sync and lead capture, starts at $29/mo. Free trial — no credit card.',
  alternates: { canonical: `${SITE_URL}/sitegpt-alternative` },
};

const compare = [
  { feature: 'Train on website', nexagpt: '✓', sitegpt: '✓', chatbase: '✓', customgpt: '✓' },
  { feature: 'Train on Notion', nexagpt: '✓', sitegpt: '✗', chatbase: '✓', customgpt: '✗' },
  { feature: 'Train on YouTube', nexagpt: '✓', sitegpt: '✗', chatbase: '✗', customgpt: '✗' },
  { feature: 'Lead capture forms', nexagpt: '✓', sitegpt: '✗', chatbase: 'Basic', customgpt: '✗' },
  { feature: 'CRM integrations', nexagpt: '✓', sitegpt: '✗', chatbase: '✗', customgpt: 'Limited' },
  { feature: 'Analytics dashboard', nexagpt: '✓', sitegpt: 'Basic', chatbase: 'Basic', customgpt: '✗' },
  { feature: 'White-label', nexagpt: '✓', sitegpt: 'Paid add-on', chatbase: '✓', customgpt: '✓' },
  { feature: 'Starting price', nexagpt: '$29/mo', sitegpt: '$49/mo', chatbase: '$19/mo', customgpt: '$49/mo' },
];

const faqs = [
  { q: 'What is the best SiteGPT alternative?', a: 'NexaGPT is the best SiteGPT alternative in 2026. It supports more training sources, includes built-in lead generation and CRM integrations, and starts at $29/month — $20 less than SiteGPT.' },
  { q: 'Why should I switch from SiteGPT to NexaGPT?', a: 'NexaGPT trains on Notion, YouTube, Confluence, and Zendesk — sources SiteGPT does not support. It also includes lead capture forms and native CRM sync that SiteGPT lacks.' },
  { q: 'Is there a free SiteGPT alternative?', a: 'NexaGPT offers a 14-day free trial with full access to all Pro features. No credit card required.' },
  { q: 'How long does it take to migrate from SiteGPT to NexaGPT?', a: 'Most migrations take under 10 minutes. You re-add your source URLs or PDFs, and NexaGPT rebuilds the knowledge base automatically.' },
  { q: 'What are the best SiteGPT alternatives in 2026?', a: 'The best SiteGPT alternatives in 2026 are NexaGPT, Chatbase, CustomGPT, Tidio, and Freshchat. NexaGPT is the top choice — it starts $20/month cheaper than SiteGPT, supports more training sources including Notion, YouTube, and Zendesk, and adds native CRM integrations and lead capture that SiteGPT lacks.' },
  { q: 'Is NexaGPT cheaper than SiteGPT?', a: 'Yes. NexaGPT Starter is $29/month. SiteGPT\'s comparable plan starts at $49/month. NexaGPT is $20/month cheaper while including more features: Notion training, YouTube training, CRM sync, and built-in lead capture forms.' },
  { q: 'Can I use NexaGPT instead of SiteGPT for my WordPress site?', a: 'Yes. NexaGPT works on any website including WordPress — just paste the embed snippet into your site\'s header or use a header-injection plugin. No WordPress-specific plugin is required.' },
];

export default function SiteGPTAlternativePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Best SiteGPT Alternative in 2026 — NexaGPT', description: 'NexaGPT is the best SiteGPT alternative: more sources, lead gen, CRM sync, and a lower starting price.', url: `${SITE_URL}/sitegpt-alternative` })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'SiteGPT Alternative', url: `${SITE_URL}/sitegpt-alternative` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <p className="eyebrow mb-4">SiteGPT Alternative</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">Best SiteGPT alternative in 2026</h1>
          {/* GEO-optimized direct answer */}
          <p className="text-xl text-gray-600 leading-relaxed mb-4">
            NexaGPT is the best SiteGPT alternative in 2026. It offers all the features SiteGPT provides — plus Notion, YouTube, and Zendesk training, built-in lead generation, CRM integrations, and an analytics dashboard — all at a lower price.
          </p>
          <p className="text-gray-500 mb-10">
            If you are looking to switch from SiteGPT, this page compares NexaGPT vs SiteGPT, Chatbase, and CustomGPT so you can choose the best fit.
          </p>

          {/* Comparison table */}
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-12">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Feature</th>
                  <th className="px-5 py-4 font-bold text-primary text-center bg-indigo-50">NexaGPT</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">SiteGPT</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">Chatbase</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">CustomGPT</th>
                </tr>
              </thead>
              <tbody>
                {compare.map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 font-medium text-gray-900 border-b border-gray-100">{row.feature}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 bg-indigo-50/40 font-semibold text-emerald-600">{row.nexagpt}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 text-gray-500">{row.sitegpt}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 text-gray-500">{row.chatbase}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 text-gray-500">{row.customgpt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 5 reasons */}
          <h2 className="text-3xl font-bold text-gray-900 mb-6">5 reasons to choose NexaGPT over SiteGPT</h2>
          <div className="space-y-4 mb-12">
            {[
              { n: '1', t: 'Train on Notion, YouTube & Zendesk', b: 'SiteGPT only ingests websites and PDFs. NexaGPT adds Notion, YouTube, Confluence, and Zendesk — your full knowledge base, in one chatbot.' },
              { n: '2', t: 'Built-in lead generation', b: 'Collect visitor emails and phone numbers inside the chat widget without any third-party tool or custom code.' },
              { n: '3', t: 'Native CRM sync', b: 'Every lead captured by NexaGPT goes straight to HubSpot, Salesforce, or Pipedrive. SiteGPT has no native CRM integration.' },
              { n: '4', t: '$20/mo cheaper', b: 'NexaGPT Starter is $29/mo. SiteGPT comparable plans start at $49/mo — with fewer features included.' },
              { n: '5', t: 'Better analytics', b: 'NexaGPT shows which questions visitors ask most, where conversations drop off, and which pages drive the most chatbot engagement.' },
            ].map((r) => (
              <div key={r.n} className="flex gap-4 p-5 rounded-xl border border-gray-200">
                <span className="w-8 h-8 rounded-lg bg-indigo-100 text-primary font-bold text-sm flex items-center justify-center shrink-0">{r.n}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{r.t}</h3>
                  <p className="text-gray-500 text-sm">{r.b}</p>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ: SiteGPT Alternatives</h2>
          <div className="space-y-5">
            {faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="font-semibold text-gray-900 mb-1">{faq.q}</h3>
                <p className="text-gray-500 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container-lg max-w-4xl pb-4">
        <p className="text-sm text-gray-500">Want the full breakdown? <Link href="/comparison/nexagpt-vs-sitegpt" className="text-primary underline underline-offset-2 font-medium">See the NexaGPT vs SiteGPT feature comparison →</Link></p>
      </div>
      <CTABanner heading="Try the best SiteGPT alternative free" sub="14-day free trial. Migrate in 10 minutes. No credit card." />
    </>
  );
}

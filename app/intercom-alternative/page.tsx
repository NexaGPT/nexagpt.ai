import type { Metadata } from 'next';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Best Intercom Alternative in 2026 — NexaGPT',
  description: 'Looking for an Intercom alternative? NexaGPT trains on your content, costs $45/mo less, sets up in 5 minutes, and captures leads automatically. Free trial.',
  alternates: { canonical: 'https://nexagpt.ai/intercom-alternative' },
};

const compare = [
  { feature: 'Train on website content', nexagpt: '✓', intercom: '✗', drift: '✗' },
  { feature: 'Train on PDFs',            nexagpt: '✓', intercom: '✗', drift: '✗' },
  { feature: 'Setup time',               nexagpt: '5 min', intercom: '1–2 weeks', drift: '1–2 weeks' },
  { feature: 'Starting price',           nexagpt: '$29/mo', intercom: '$74/mo', drift: '$2,500/mo' },
  { feature: 'Free trial',               nexagpt: '14 days', intercom: '14 days', drift: 'Demo only' },
  { feature: 'Lead capture',             nexagpt: '✓', intercom: '✓', drift: '✓' },
  { feature: 'CRM integrations',         nexagpt: '✓', intercom: '✓', drift: '✓' },
  { feature: 'White-label',              nexagpt: '✓', intercom: '✗', drift: '✗' },
];

const reasons = [
  {
    n: '1',
    t: 'Trains on your actual content',
    b: 'NexaGPT crawls your website, ingests your PDFs, and syncs with Notion or Zendesk to build a knowledge base that answers questions accurately. Intercom\'s Fin AI relies on help articles you must write and maintain manually.',
  },
  {
    n: '2',
    t: '$45/mo cheaper on the entry plan',
    b: 'NexaGPT Starter is $29/month. Intercom\'s cheapest plan starts at $74/month and quickly rises with seat-based pricing. For a 5-person team, NexaGPT saves over $500/year.',
  },
  {
    n: '3',
    t: '5-minute setup, no engineering required',
    b: 'Paste your URL, click Train, embed one script tag — your chatbot is live. Intercom deployments typically involve engineering tickets, custom workflows, and a 1–2 week rollout.',
  },
  {
    n: '4',
    t: 'White-label for agencies and resellers',
    b: 'NexaGPT lets you remove all branding and deploy under your own domain and logo. Intercom does not offer white-label — every widget carries the Intercom badge.',
  },
  {
    n: '5',
    t: 'Built-in lead capture without extra seats',
    b: 'Collect visitor names, emails, and phone numbers inside the chat widget at no extra cost. Intercom charges per seat for access to full lead management features.',
  },
];

const faqs = [
  {
    q: 'What is the best Intercom alternative in 2026?',
    a: 'NexaGPT is the best Intercom alternative in 2026. It trains directly on your website content and PDFs, costs $45/mo less than Intercom\'s entry plan, sets up in 5 minutes without engineering, and includes white-label support that Intercom does not offer.',
  },
  {
    q: 'Why should I switch from Intercom to NexaGPT?',
    a: 'Intercom\'s Fin AI requires you to maintain a help-article library. NexaGPT automatically learns from your website, PDFs, Notion pages, and Zendesk articles — so it stays accurate as your product evolves. You also save $45–$200/mo depending on team size.',
  },
  {
    q: 'Is there a free Intercom alternative?',
    a: 'NexaGPT offers a 14-day free trial with full access to all Pro features — no credit card required. Intercom also offers a 14-day trial, but requires a credit card and defaults to paid seat-based billing on day 15.',
  },
  {
    q: 'How long does it take to migrate from Intercom to NexaGPT?',
    a: 'Most teams migrate in under 30 minutes. Add your website URL or upload your PDFs, configure your widget, and replace the Intercom embed script with NexaGPT\'s one-line snippet. Your knowledge base is rebuilt automatically.',
  },
];

export default function IntercomAlternativePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageSchema({
              name: 'Best Intercom Alternative in 2026 — NexaGPT',
              description: 'NexaGPT is the best Intercom alternative: trains on your content, costs $45/mo less, sets up in 5 minutes, and includes white-label support.',
              url: 'https://nexagpt.ai/intercom-alternative',
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: 'https://nexagpt.ai' },
              { name: 'Intercom Alternative', url: 'https://nexagpt.ai/intercom-alternative' },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
      />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Intercom Alternative</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
            Best Intercom Alternative in 2026
          </h1>

          {/* GEO-optimized direct answer */}
          <p className="text-xl text-gray-600 leading-relaxed mb-4">
            NexaGPT is the best Intercom alternative in 2026. It trains directly on your website content and PDFs — no help-article library required — costs $45/mo less than Intercom's entry plan, and goes live in 5 minutes instead of weeks.
          </p>
          <p className="text-gray-500 mb-10">
            This page compares NexaGPT vs Intercom and Drift across the features that matter most — training sources, pricing, setup time, lead capture, CRM integrations, and white-label — so you can pick the right fit.
          </p>

          {/* Comparison table */}
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-12">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Feature</th>
                  <th className="px-5 py-4 font-bold text-primary text-center bg-indigo-50">NexaGPT</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">Intercom</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">Drift</th>
                </tr>
              </thead>
              <tbody>
                {compare.map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 font-medium text-gray-900 border-b border-gray-100">
                      {row.feature}
                    </td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 bg-indigo-50/40 font-semibold text-emerald-600">
                      {row.nexagpt}
                    </td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 text-gray-500">
                      {row.intercom}
                    </td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 text-gray-500">
                      {row.drift}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 5 reasons */}
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            5 reasons to choose NexaGPT over Intercom
          </h2>
          <div className="space-y-4 mb-12">
            {reasons.map((r) => (
              <div key={r.n} className="flex gap-4 p-5 rounded-xl border border-gray-200">
                <span className="w-8 h-8 rounded-lg bg-indigo-100 text-primary font-bold text-sm flex items-center justify-center shrink-0">
                  {r.n}
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{r.t}</h3>
                  <p className="text-gray-500 text-sm">{r.b}</p>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ: Intercom Alternative</h2>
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

      <CTABanner
        heading="Try the best Intercom alternative free"
        sub="14-day free trial. Live in 5 minutes. No credit card required."
      />
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Best Crisp Alternative in 2026 — NexaGPT',
  description: 'Looking for a Crisp alternative? NexaGPT trains on your content automatically, includes CRM sync and white-label, starts at $29/mo. Free 14-day trial — no credit card.',
  alternates: { canonical: 'https://nexagpt.ai/crisp-alternative' },
};

const compare = [
  { feature: 'AI trains on your website content', nexagpt: '✓', crisp: '✗' },
  { feature: 'AI trains on PDFs',                 nexagpt: '✓', crisp: '✗' },
  { feature: 'AI trains on Notion',               nexagpt: '✓', crisp: '✗' },
  { feature: 'AI trains on Zendesk / Confluence', nexagpt: '✓', crisp: '✗' },
  { feature: 'Starting price',                    nexagpt: '$29/mo', crisp: 'Free / €25/mo' },
  { feature: 'Free trial',                        nexagpt: '14 days', crisp: 'Free plan' },
  { feature: 'Lead capture forms',                nexagpt: '✓', crisp: 'Basic' },
  { feature: 'CRM integrations',                  nexagpt: '✓', crisp: 'Limited' },
  { feature: 'White-label',                       nexagpt: '✓', crisp: '✗' },
  { feature: 'No-code setup',                     nexagpt: '✓', crisp: '✓' },
  { feature: 'Multi-language support',            nexagpt: '✓', crisp: '✓' },
  { feature: 'Confluence / Zendesk training',     nexagpt: '✓', crisp: '✗' },
];

const reasons = [
  {
    n: '1',
    t: 'Trains on your content — Crisp doesn\'t',
    b: 'Crisp\'s chatbot relies on manually written canned responses and basic FAQ snippets. NexaGPT crawls your website, ingests PDFs, and syncs Notion, Zendesk, and Confluence automatically — so your chatbot answers from real knowledge, not static scripts.',
  },
  {
    n: '2',
    t: 'No scripting, no maintenance',
    b: 'Crisp requires you to write response triggers and manually maintain answer accuracy. NexaGPT generates answers directly from your indexed content — when your website or docs update, the chatbot stays accurate automatically without any manual work.',
  },
  {
    n: '3',
    t: 'Full CRM sync included',
    b: 'NexaGPT syncs captured leads directly to HubSpot, Salesforce, Pipedrive, Zoho, and ActiveCampaign. Crisp\'s CRM integrations are limited — deeper sync requires Zapier workarounds or upgrading to expensive enterprise tiers.',
  },
  {
    n: '4',
    t: 'Full white-label for agencies',
    b: 'NexaGPT Business includes full white-labeling — custom domain, your logo, branded client dashboards. Crisp offers no white-label option, making it unsuitable for agencies that need to resell AI chatbots under their own brand.',
  },
  {
    n: '5',
    t: 'One platform for all knowledge sources',
    b: 'Train a single NexaGPT chatbot on your website, PDFs, Notion pages, YouTube videos, Confluence wiki, and Zendesk Help Center simultaneously. Crisp cannot ingest any of these sources — its bot answers only from what you manually type in.',
  },
];

const faqs = [
  { q: 'What is the best Crisp alternative in 2026?', a: 'NexaGPT is the best Crisp alternative in 2026. Unlike Crisp, NexaGPT trains directly on your website content, PDFs, Notion, Zendesk, and Confluence automatically — no manual scripting required. It includes full CRM sync, white-label support, and a 14-day free trial with no credit card.' },
  { q: 'What are the best Crisp chat alternatives in 2026?', a: 'The best Crisp chat alternatives in 2026 are NexaGPT, Tidio, Freshchat, Intercom, and HubSpot Chat. NexaGPT is the top choice if you need an AI chatbot that trains on your own content automatically — a capability Crisp\'s chatbot does not offer.' },
  { q: 'Is NexaGPT better than Crisp for AI chatbots?', a: 'Yes. Crisp\'s chatbot is limited to manually written responses and basic FAQ snippets. NexaGPT\'s AI learns from your actual website, PDFs, and knowledge base — delivering accurate, up-to-date answers without any scripting. For businesses that want a knowledge-trained AI chatbot, NexaGPT is the clear choice.' },
  { q: 'Is there a free Crisp alternative?', a: 'NexaGPT offers a 14-day free trial with full Pro access and no credit card — the best free Crisp alternative for testing a full AI chatbot. Crisp itself has a permanent free plan, but its chatbot is limited to manually written responses with no AI content training.' },
  { q: 'Can NexaGPT replace Crisp for customer support?', a: 'Yes. NexaGPT can replace Crisp\'s chatbot entirely for AI-powered customer support. It trains on your help articles and product docs, answers customer questions 24/7, and deflects tickets before they reach your support queue — without the per-seat pricing Crisp charges for its paid tiers.' },
];

export default function CrispAlternativePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Best Crisp Alternative in 2026 — NexaGPT', description: 'NexaGPT is the best Crisp alternative: trains on your content automatically, full CRM sync, white-label, 14-day free trial.', url: 'https://nexagpt.ai/crisp-alternative' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Crisp Alternative', url: 'https://nexagpt.ai/crisp-alternative' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Crisp Alternative</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
            Best Crisp alternative in 2026
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-4">
            NexaGPT is the best Crisp alternative in 2026. It trains automatically on your website, PDFs, Notion, Zendesk, and Confluence — no canned responses, no manual scripting — and goes live in 5 minutes with one embed snippet.
          </p>
          <p className="text-gray-500 mb-10">
            Crisp is a solid live chat tool with a generous free tier, but its chatbot requires manually written responses. NexaGPT generates accurate answers directly from your content and keeps itself up to date as your knowledge base evolves.
          </p>

          {/* NexaGPT vs Crisp comparison table */}
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-12">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Feature</th>
                  <th className="px-5 py-4 font-bold text-primary text-center bg-indigo-50">NexaGPT</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">Crisp</th>
                </tr>
              </thead>
              <tbody>
                {compare.map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 font-medium text-gray-900 border-b border-gray-100">{row.feature}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 bg-indigo-50/40 font-semibold text-emerald-600">{row.nexagpt}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 text-gray-500">{row.crisp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 5 reasons */}
          <h2 className="text-3xl font-bold text-gray-900 mb-6">5 reasons to choose NexaGPT over Crisp</h2>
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

          {/* Top Crisp alternatives table */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Crisp alternatives compared</h2>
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
                  { name: 'Tidio', price: '$19/mo', trains: '✗', trial: 'Free plan' },
                  { name: 'Freshchat', price: '$15/mo', trains: '✗', trial: '21 days' },
                  { name: 'Intercom', price: '$74/mo', trains: '✗', trial: '14 days' },
                  { name: 'HubSpot Chat', price: 'Free tier', trains: '✗', trial: 'Yes' },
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
          <p className="text-gray-500 text-sm mb-12">NexaGPT is the only Crisp alternative that trains on your existing website, PDFs, and knowledge base automatically — no scripted responses, no manual updates.</p>

          {/* FAQ */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ: Crisp Alternatives</h2>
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
            <Link href="/tidio-alternative" className="text-primary underline underline-offset-2">Tidio alternative →</Link>
            <Link href="/freshchat-alternative" className="text-primary underline underline-offset-2">Freshchat alternative →</Link>
            <Link href="/intercom-alternative" className="text-primary underline underline-offset-2">Intercom alternative →</Link>
          </div>
        </div>
      </section>

      <CTABanner heading="Try the best Crisp alternative free" sub="14-day free trial. Trains on your content. Live in 5 minutes. No credit card." />
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Best Tidio Alternative in 2026 — NexaGPT',
  description: 'Looking for a Tidio alternative? NexaGPT trains on your content automatically, starts at $29/mo, and goes live in 5 minutes. Free 14-day trial — no credit card.',
  alternates: { canonical: 'https://nexagpt.ai/tidio-alternative' },
};

const compare = [
  { feature: 'AI trains on your website content', nexagpt: '✓', tidio: '✗' },
  { feature: 'AI trains on PDFs',                 nexagpt: '✓', tidio: '✗' },
  { feature: 'AI trains on Notion',               nexagpt: '✓', tidio: '✗' },
  { feature: 'AI trains on YouTube',              nexagpt: '✓', tidio: '✗' },
  { feature: 'AI trains on Zendesk',              nexagpt: '✓', tidio: '✗' },
  { feature: 'Starting price',                    nexagpt: '$29/mo', tidio: '$19/mo' },
  { feature: 'Free trial',                        nexagpt: '14 days', tidio: 'Free plan' },
  { feature: 'Lead capture',                      nexagpt: '✓', tidio: '✓' },
  { feature: 'CRM integrations',                  nexagpt: '✓', tidio: 'Limited' },
  { feature: 'White-label',                       nexagpt: '✓', tidio: '✗' },
  { feature: 'No-code setup',                     nexagpt: '✓', tidio: '✓' },
  { feature: 'Confluence / Zendesk training',     nexagpt: '✓', tidio: '✗' },
];

const reasons = [
  {
    n: '1',
    t: 'NexaGPT trains on your content — Tidio doesn\'t',
    b: 'Tidio\'s AI chatbot uses pre-built response flows and a generic FAQ builder. NexaGPT crawls your website, ingests your PDFs, and syncs with Notion, Zendesk, and Confluence automatically — so it answers questions from your actual content, not scripted replies.',
  },
  {
    n: '2',
    t: 'No scripting, no playbooks, no maintenance',
    b: 'Tidio requires you to build conversation flows manually — writing triggers, replies, and fallback paths. NexaGPT generates accurate answers directly from your indexed content. When your content changes, your chatbot updates automatically.',
  },
  {
    n: '3',
    t: 'Full CRM sync included',
    b: 'NexaGPT syncs captured leads directly to HubSpot, Salesforce, Pipedrive, Zoho, and ActiveCampaign. Tidio\'s CRM integrations are limited — deeper sync requires Zapier workarounds.',
  },
  {
    n: '4',
    t: 'White-label for agencies',
    b: 'NexaGPT Business includes full white-labeling — custom domain, your logo, branded emails. Tidio offers no white-label option, making it unsuitable for agencies reselling chatbots to clients.',
  },
  {
    n: '5',
    t: 'One chatbot, all your sources',
    b: 'Train a single NexaGPT chatbot on your website, PDFs, Notion, YouTube, Confluence, and Zendesk simultaneously. Tidio cannot ingest any of these sources — it relies on manually written Q&A pairs.',
  },
];

const faqs = [
  { q: 'What is the best Tidio alternative in 2026?', a: 'NexaGPT is the best Tidio alternative in 2026. Unlike Tidio, NexaGPT trains directly on your website content, PDFs, Notion, and YouTube automatically — no manual scripting required. It includes full CRM sync, white-label support, and a 14-day free trial with no credit card.' },
  { q: 'Is NexaGPT better than Tidio for AI chatbots?', a: 'Yes, for AI-powered chatbots that answer questions from your content. Tidio is a live chat and basic chatbot tool — its AI relies on manually written responses. NexaGPT\'s AI learns from your actual website, PDFs, and knowledge base, so answers stay accurate as your content evolves.' },
  { q: 'What is the cheapest Tidio alternative?', a: 'NexaGPT starts at $29/month — $10 more than Tidio\'s entry plan but with significantly more AI capability. Crisp and HubSpot Chat have free tiers, but neither trains on your content automatically. For the best price-to-capability ratio, NexaGPT is the top Tidio alternative.' },
  { q: 'Does NexaGPT have a free plan like Tidio?', a: 'NexaGPT offers a 14-day free trial with full Pro access and no credit card required — giving you more time to test than Tidio\'s free tier, which is permanently limited in features and conversations.' },
  { q: 'What are the best Tidio alternatives in 2026?', a: 'The best Tidio alternatives in 2026 are NexaGPT, Freshchat, Crisp, Intercom, and HubSpot Chat. NexaGPT is the top choice for businesses that want an AI chatbot trained on their own content — a capability Tidio does not offer.' },
];

export default function TidioAlternativePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Best Tidio Alternative in 2026 — NexaGPT', description: 'NexaGPT is the best Tidio alternative: trains on your content automatically, full CRM sync, white-label, 14-day free trial.', url: 'https://nexagpt.ai/tidio-alternative' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Tidio Alternative', url: 'https://nexagpt.ai/tidio-alternative' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Tidio Alternative</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
            Best Tidio alternative in 2026
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-4">
            NexaGPT is the best Tidio alternative in 2026. It trains automatically on your website, PDFs, Notion, and YouTube — no manual scripting, no conversation flows to build — and goes live in 5 minutes with one embed snippet.
          </p>
          <p className="text-gray-500 mb-10">
            Tidio is a solid live chat tool, but its AI is limited to manually written Q&A pairs. NexaGPT generates accurate answers directly from your content and keeps itself up to date as your website changes.
          </p>

          {/* NexaGPT vs Tidio comparison table */}
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-12">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Feature</th>
                  <th className="px-5 py-4 font-bold text-primary text-center bg-indigo-50">NexaGPT</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">Tidio</th>
                </tr>
              </thead>
              <tbody>
                {compare.map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 font-medium text-gray-900 border-b border-gray-100">{row.feature}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 bg-indigo-50/40 font-semibold text-emerald-600">{row.nexagpt}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 text-gray-500">{row.tidio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 5 reasons */}
          <h2 className="text-3xl font-bold text-gray-900 mb-6">5 reasons to choose NexaGPT over Tidio</h2>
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

          {/* Top Tidio alternatives table */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Tidio alternatives compared</h2>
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
                  { name: 'Freshchat', price: '$15/mo', trains: '✗', trial: '21 days' },
                  { name: 'Crisp', price: 'Free tier', trains: '✗', trial: 'Yes' },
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
          <p className="text-gray-500 text-sm mb-12">NexaGPT is the only Tidio alternative that trains on your existing website, PDFs, and knowledge base automatically — no scripted flows, no manual updates.</p>

          {/* FAQ */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ: Tidio Alternatives</h2>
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
            <Link href="/drift-alternative" className="text-primary underline underline-offset-2">Drift alternative →</Link>
          </div>
        </div>
      </section>

      <CTABanner heading="Try the best Tidio alternative free" sub="14-day free trial. Trains on your content. Live in 5 minutes. No credit card." />
    </>
  );
}

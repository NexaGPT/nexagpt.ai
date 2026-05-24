import type { Metadata } from 'next';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'NexaGPT vs Chatbase — Full Comparison 2026',
  description: 'NexaGPT vs Chatbase: compare sources, CRM integrations, real-time monitoring, WhatsApp, white-label, pricing, and team features side-by-side.',
  alternates: { canonical: 'https://nexagpt.ai/comparison/nexagpt-vs-chatbase' },
};

const compare = [
  { category: 'Training Sources', rows: [
    { feature: 'Website (full crawl)',    nexagpt: '✓ Unlimited pages', chatbase: 'Partial' },
    { feature: 'PDFs / Documents',        nexagpt: '✓',                chatbase: '✓' },
    { feature: 'Notion',                  nexagpt: '✓',                chatbase: '✓' },
    { feature: 'YouTube',                 nexagpt: '✓',                chatbase: '✗' },
    { feature: 'Zendesk Help Center',     nexagpt: '✓',                chatbase: '✗' },
    { feature: 'Confluence',              nexagpt: '✓',                chatbase: '✗' },
    { feature: 'Raw text',                nexagpt: '✓',                chatbase: '✓' },
    { feature: 'Sitemap XML',             nexagpt: '✓',                chatbase: '✗' },
  ]},
  { category: 'Lead Generation', rows: [
    { feature: 'Built-in lead capture forms', nexagpt: '✓',       chatbase: 'Basic' },
    { feature: 'Lead status management',      nexagpt: '✓',       chatbase: '✗' },
    { feature: 'CRM integrations',            nexagpt: 'HubSpot, Salesforce, Pipedrive, Zoho, ActiveCampaign', chatbase: '✗' },
  ]},
  { category: 'Channels', rows: [
    { feature: 'Website widget',   nexagpt: '✓', chatbase: '✓' },
    { feature: 'WhatsApp',         nexagpt: '✓', chatbase: '✗' },
    { feature: 'Slack',            nexagpt: '✓', chatbase: '✗' },
    { feature: 'API',              nexagpt: '✓', chatbase: '✓' },
  ]},
  { category: 'Analytics & Monitoring', rows: [
    { feature: 'Conversation analytics',   nexagpt: '✓ Full dashboard', chatbase: 'Basic' },
    { feature: 'Real-time monitoring',     nexagpt: '✓ Live sessions',  chatbase: '✗' },
    { feature: 'Topics analysis',          nexagpt: '✓',               chatbase: '✗' },
    { feature: 'Message volume trends',    nexagpt: '✓',               chatbase: '✓' },
  ]},
  { category: 'Team & White-Label', rows: [
    { feature: 'Team roles & permissions', nexagpt: '✓ OWNER/ADMIN/MEMBER', chatbase: 'Basic' },
    { feature: 'White-label branding',     nexagpt: '✓ Full (Business)',    chatbase: 'Limited' },
    { feature: 'Custom domain',            nexagpt: '✓',                    chatbase: '✗' },
    { feature: 'Reseller / child orgs',   nexagpt: '✓',                    chatbase: '✗' },
  ]},
  { category: 'Developer Tools', rows: [
    { feature: 'API access',         nexagpt: '✓ Scoped API keys', chatbase: 'Limited' },
    { feature: 'Webhooks',           nexagpt: '✓ 11 event types',  chatbase: '✗' },
    { feature: 'Zapier integration', nexagpt: '✓',                  chatbase: '✓' },
  ]},
];

const faqs = [
  { q: 'NexaGPT vs Chatbase: which is better for agencies?', a: 'NexaGPT is better for agencies. It offers full white-label with custom domain, reseller/child-org management, and team roles — features Chatbase doesn\'t offer.' },
  { q: 'Does NexaGPT support more sources than Chatbase?', a: 'Yes. NexaGPT supports YouTube, Zendesk, Confluence, and Sitemap XML — sources Chatbase does not support. Both support website, PDF, Notion, and raw text.' },
  { q: 'Does NexaGPT have CRM integrations that Chatbase lacks?', a: 'Yes. NexaGPT integrates natively with HubSpot, Salesforce, Pipedrive, Zoho CRM, and ActiveCampaign. Chatbase has no native CRM integrations.' },
  { q: 'Is NexaGPT more expensive than Chatbase?', a: 'NexaGPT pricing is comparable to Chatbase — $29/mo Starter and $79/mo Pro. But NexaGPT includes significantly more features at each tier, especially CRM sync, real-time monitoring, and WhatsApp.' },
];

export default function NexaGPTVsChatbasePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'NexaGPT vs Chatbase 2026 — Full Comparison', description: 'Side-by-side comparison of NexaGPT and Chatbase across sources, CRM, monitoring, white-label, and pricing.', url: 'https://nexagpt.ai/comparison/nexagpt-vs-chatbase' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Comparison', url: 'https://nexagpt.ai/comparison/nexagpt-vs-chatbase' }, { name: 'NexaGPT vs Chatbase', url: 'https://nexagpt.ai/comparison/nexagpt-vs-chatbase' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Comparison</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
            NexaGPT vs Chatbase — 2026 Comparison
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-4">
            Both NexaGPT and Chatbase let you train AI chatbots on your content. But NexaGPT supports more sources, includes native CRM integrations, real-time session monitoring, WhatsApp, and full white-label — features Chatbase either doesn&apos;t offer or only partially implements.
          </p>
          <p className="text-gray-500 mb-10">
            This comparison covers training sources, lead generation, channel integrations, analytics, team management, white-label, and developer tools — so you can pick the right tool for your needs.
          </p>

          {/* Comparison tables by category */}
          <div className="space-y-8 mb-12">
            {compare.map((section) => (
              <div key={section.category}>
                <h2 className="text-lg font-bold text-gray-900 mb-3">{section.category}</h2>
                <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="text-left px-5 py-3 font-semibold text-gray-600">Feature</th>
                        <th className="px-5 py-3 font-bold text-primary text-center bg-indigo-50 w-36">NexaGPT</th>
                        <th className="px-5 py-3 font-semibold text-gray-600 text-center w-36">Chatbase</th>
                      </tr>
                    </thead>
                    <tbody>
                      {section.rows.map((row, i) => (
                        <tr key={row.feature} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="px-5 py-2.5 font-medium text-gray-900 border-b border-gray-100">{row.feature}</td>
                          <td className="px-5 py-2.5 text-center border-b border-gray-100 bg-indigo-50/40 text-emerald-600 font-medium">{row.nexagpt}</td>
                          <td className="px-5 py-2.5 text-center border-b border-gray-100 text-gray-500">{row.chatbase}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>

          {/* Verdict */}
          <div className="bg-indigo-50 rounded-2xl p-8 mb-12 border border-indigo-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">The verdict</h2>
            <p className="text-gray-600 mb-3">
              <strong>Choose NexaGPT</strong> if you need YouTube/Zendesk/Confluence training, native CRM sync, real-time monitoring, WhatsApp, full white-label, or reseller capabilities.
            </p>
            <p className="text-gray-600">
              <strong>Chatbase</strong> is fine for basic PDF and website Q&A chatbots — but as soon as you need leads flowing to your CRM, multiple source types, or agency-grade white-labeling, NexaGPT is the clear choice.
            </p>
          </div>

          {/* FAQ */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">NexaGPT vs Chatbase FAQ</h2>
          <div className="space-y-5">
            {faqs.map((f) => (
              <div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner heading="See why teams switch from Chatbase to NexaGPT" sub="More sources. Native CRM. Real-time monitoring. 14-day free trial." />
    </>
  );
}

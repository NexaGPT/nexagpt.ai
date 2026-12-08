import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'NexaGPT vs Zendesk 2026 — AI Chatbot vs Full Support Suite',
  description: 'NexaGPT vs Zendesk: compare pricing, AI features, setup time, and use cases. See which is right for your support team in 2026.',
  alternates: { canonical: 'https://nexagpt.ai/comparison/nexagpt-vs-zendesk' },
};

const faqs = [
  { q: 'Is NexaGPT a Zendesk alternative?', a: 'NexaGPT is a Zendesk alternative for ticket deflection — the AI layer that answers repetitive questions before they reach your agents. NexaGPT is NOT a full ticketing system replacement. If you need Zendesk\'s full ticketing workflows (SLAs, routing, agent inboxes, macros), you still need Zendesk. But if you are paying $55–$165/agent/month primarily to answer the same 20 questions, NexaGPT deflects those at $29/month flat.' },
  { q: 'How does NexaGPT compare to Zendesk AI?', a: 'Zendesk AI is an add-on ($50/agent/month) built on top of Zendesk\'s ticketing system. It answers questions from your Zendesk Help Center. NexaGPT also trains on your Zendesk Help Center articles (via URL import) but costs $29/month flat regardless of agent count — not $50 per agent. For a 5-agent team, Zendesk AI costs $250/month extra; NexaGPT costs $29/month.' },
  { q: 'Can NexaGPT train on my Zendesk Help Center?', a: 'Yes. NexaGPT imports your Zendesk Help Center articles automatically — paste your Help Center URL and NexaGPT crawls every article, keeping in sync as you update. This turns your existing Zendesk knowledge base into an AI chatbot on your website without additional Zendesk AI add-on costs.' },
  { q: 'What does Zendesk have that NexaGPT does not?', a: 'Zendesk is a full customer service platform: ticket management, SLA tracking, agent routing, omnichannel (email, phone, social), detailed CRM-like customer history, and enterprise compliance features. NexaGPT is focused on AI-powered ticket deflection and lead capture. If your team has 10+ agents managing complex support operations, Zendesk\'s full suite is worth the cost. If you are mainly trying to deflect tier-1 questions, NexaGPT costs 90% less.' },
  { q: 'How much can I save by adding NexaGPT to Zendesk?', a: 'Teams that deploy NexaGPT alongside Zendesk typically deflect 60–80% of tier-1 tickets. If those deflected tickets would have required additional Zendesk agents, you can avoid adding new agent seats. At $55–$115/agent/month, avoiding 2 additional Zendesk agents saves $110–$230/month — paying for NexaGPT ($29/month) many times over.' },
];

const rows = [
  { feature: 'Primary purpose', nexagpt: 'AI ticket deflection + lead capture', zendesk: 'Full customer service platform' },
  { feature: 'Starting price', nexagpt: '$29/month flat', zendesk: '$55/agent/month (Suite Team)' },
  { feature: 'AI included', nexagpt: 'Yes — GPT-4 RAG, $29/month', zendesk: 'Add-on: +$50/agent/month' },
  { feature: '5-agent team AI cost', nexagpt: '$29/month', zendesk: '$275 base + $250 AI = $525/month' },
  { feature: 'Ticket management', nexagpt: 'No (deflects tickets before creation)', zendesk: 'Full ticketing system' },
  { feature: 'Trains on Zendesk Help Center', nexagpt: 'Yes — imports automatically', zendesk: 'Yes (Zendesk AI add-on)' },
  { feature: 'SLA management', nexagpt: 'No', zendesk: 'Yes (Professional+)' },
  { feature: 'Omnichannel (phone, email, social)', nexagpt: 'No', zendesk: 'Yes (all Suite plans)' },
  { feature: 'Human escalation', nexagpt: 'Yes — to email or Zendesk', zendesk: 'Yes (native)' },
  { feature: 'CRM sync', nexagpt: 'HubSpot, Salesforce, Pipedrive', zendesk: 'Salesforce, HubSpot (integrations)' },
  { feature: 'Setup time', nexagpt: '5 minutes', zendesk: 'Days to weeks' },
  { feature: 'Deployment', nexagpt: 'One script tag on any website', zendesk: 'Full platform setup required' },
];

export default function NexaGPTvsZendeskPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'NexaGPT vs Zendesk 2026 — Full Comparison', description: 'NexaGPT vs Zendesk feature and price comparison.', url: 'https://nexagpt.ai/comparison/nexagpt-vs-zendesk' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Comparisons', url: 'https://nexagpt.ai/comparison' }, { name: 'NexaGPT vs Zendesk', url: 'https://nexagpt.ai/comparison/nexagpt-vs-zendesk' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/comparison" className="hover:text-primary">Comparisons</Link>
            <span>/</span>
            <span className="text-gray-600">NexaGPT vs Zendesk</span>
          </nav>

          <p className="eyebrow mb-4">Comparison</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
            NexaGPT vs Zendesk 2026 — When to Use Which
          </h1>
          <p className="text-xl text-gray-600 mb-10">
            Zendesk is the gold standard for enterprise customer service. NexaGPT is an AI-powered ticket deflection layer that costs 90% less. Here is exactly when each tool makes sense.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-14">
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-7">
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-4">NexaGPT</p>
              <ul className="space-y-3 text-sm text-gray-700">
                {[
                  '$29/month flat — no per-agent pricing',
                  'AI trained on your content (Zendesk Help Center, website)',
                  'Deflects 60–80% of tickets automatically',
                  'Live in 5 minutes on any website',
                  'No ticketing system — pure AI deflection',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-primary mt-0.5 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-7">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Zendesk</p>
              <ul className="space-y-3 text-sm text-gray-700">
                {[
                  '$55–$115/agent/month base',
                  '+$50/agent/month for AI (add-on)',
                  'Full ticketing, routing, SLAs',
                  'Omnichannel: email, phone, social, chat',
                  'Days to weeks to fully configure',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-gray-400 mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6 mb-12">
            <p className="font-semibold text-gray-900 mb-2">The cost difference for a 5-agent team</p>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500 mb-1">Zendesk Suite Professional + AI:</p>
                <p className="text-2xl font-bold text-orange-600">$825/month</p>
                <p className="text-gray-400 text-xs">5 agents × $115 + 5 agents × $50</p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">NexaGPT (deflection layer):</p>
                <p className="text-2xl font-bold text-primary">$29/month</p>
                <p className="text-gray-400 text-xs">Flat rate, unlimited AI conversations</p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-5">Feature comparison</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-14">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Feature</th>
                  <th className="text-left px-5 py-4 font-semibold text-primary">NexaGPT</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Zendesk</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.feature} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-5 py-4 font-medium text-gray-700">{row.feature}</td>
                    <td className="px-5 py-4 text-gray-800 font-medium">{row.nexagpt}</td>
                    <td className="px-5 py-4 text-gray-500">{row.zendesk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Use NexaGPT if</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-500 text-sm mb-10">
            <li>You need to deflect tier-1 questions before they reach agents</li>
            <li>Your team already has Zendesk and wants AI on top at low cost</li>
            <li>You have a Zendesk Help Center you want to turn into a live chatbot</li>
            <li>Budget is under $100/month</li>
            <li>You need to deploy in days, not weeks</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Use Zendesk if</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-500 text-sm mb-12">
            <li>You have 5+ agents managing tickets across email, chat, and phone</li>
            <li>You need SLA tracking, ticket routing, and agent performance reporting</li>
            <li>Compliance requires a full audit trail of customer interactions</li>
            <li>You serve enterprise clients who expect Zendesk-level process maturity</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5 mb-10">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3>
                <p className="text-gray-500 text-sm">{f.a}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-gray-500 pt-6 border-t border-gray-100">
            <span>Related:</span>
            <Link href="/zendesk-alternative" className="text-primary underline underline-offset-2">Zendesk alternatives →</Link>
            <Link href="/blog/zendesk-pricing" className="text-primary underline underline-offset-2">Zendesk pricing breakdown →</Link>
            <Link href="/features/train-on-zendesk" className="text-primary underline underline-offset-2">Train on Zendesk Help Center →</Link>
            <Link href="/comparison/nexagpt-vs-sitegpt" className="text-primary underline underline-offset-2">NexaGPT vs SiteGPT →</Link>
          </div>
        </div>
      </section>

      <CTABanner heading="Deflect 80% of Zendesk tickets at $29/month" sub="Trains on your Zendesk Help Center. Live in 5 minutes. Free trial." />
    </>
  );
}

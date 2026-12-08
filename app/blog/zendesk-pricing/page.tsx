import type { Metadata } from 'next';
import Link from 'next/link';
import { articleSchema, breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'Zendesk Pricing 2026 — How Much Does Zendesk Really Cost?',
  description: 'Zendesk pricing breakdown 2026: Suite Team ($55/agent/mo), Suite Growth ($89), Suite Professional ($115), Suite Enterprise (custom). Plus cheaper alternatives.',
  alternates: { canonical: 'https://nexagpt.ai/blog/zendesk-pricing' },
};

const faqs = [
  { q: 'How much does Zendesk cost per month in 2026?', a: 'Zendesk pricing in 2026 starts at $55/agent/month for Suite Team (billed annually). Suite Growth is $89/agent/month, Suite Professional is $115/agent/month, and Suite Enterprise is custom-priced. For a 5-agent team, that\'s $275–$575/month at minimum — before add-ons. Zendesk also charges extra for Zendesk AI ($50/agent/month), advanced analytics, and certain integrations.' },
  { q: 'Is Zendesk free?', a: 'Zendesk does not have a permanent free plan. It offers a 14-day free trial. After the trial, you must pay — starting at $55/agent/month. For small teams looking for a free or very affordable alternative, NexaGPT starts at $29/month flat (not per agent) and trains directly on your Zendesk Help Center articles.' },
  { q: 'What is included in Zendesk Suite Team?', a: 'Zendesk Suite Team ($55/agent/month) includes email, chat, voice, social messaging, and a help center. It does NOT include Zendesk AI (that costs extra), advanced analytics, or custom roles and permissions. Most teams that need AI-powered responses or deeper reporting will need Suite Professional ($115/agent/month) or higher.' },
  { q: 'What is the cheapest Zendesk alternative?', a: 'NexaGPT is one of the most cost-effective Zendesk alternatives for AI-powered customer support. It starts at $29/month (flat, not per agent), trains on your existing Zendesk Help Center articles automatically, and deflects up to 80% of tickets before they reach a human agent. For teams that primarily need ticket deflection and AI-powered FAQ handling rather than full ticketing workflows, NexaGPT costs 90%+ less than Zendesk.' },
  { q: 'Does Zendesk charge per conversation or per agent?', a: 'Zendesk charges per agent per month on its Suite plans. Zendesk AI (the Fin-equivalent resolution bot) charges an additional $50/agent/month on Suite Professional and above. There are no per-conversation fees on standard plans, but overage fees apply if you exceed your plan\'s limits on certain add-ons.' },
];

export default function ZendeskPricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: 'Zendesk Pricing 2026 — How Much Does Zendesk Really Cost?', description: 'Zendesk pricing breakdown 2026 plus cheaper alternatives starting at $29/mo.', url: 'https://nexagpt.ai/blog/zendesk-pricing', datePublished: '2026-12-01' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Zendesk Pricing 2026', description: 'Zendesk pricing breakdown 2026 plus cheaper alternatives.', url: 'https://nexagpt.ai/blog/zendesk-pricing' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Blog', url: 'https://nexagpt.ai/blog' }, { name: 'Zendesk Pricing 2026', url: 'https://nexagpt.ai/blog/zendesk-pricing' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">
          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-gray-600">Zendesk pricing 2026</span>
          </nav>

          <p className="eyebrow mb-4">Pricing</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            Zendesk Pricing 2026 — How Much Does It Really Cost?
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 · 7 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Zendesk is the most established customer service platform on the market — but its pricing is complex, with per-agent costs, AI add-ons, and enterprise tiers that can quickly add up. Here is exactly what Zendesk costs in 2026 and what you get at each tier.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-5">Zendesk pricing plans 2026</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Plan</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Price (per agent/mo)</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Best for</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { plan: 'Suite Team', price: '$55/agent/mo', best: 'Small teams, basic ticketing' },
                  { plan: 'Suite Growth', price: '$89/agent/mo', best: 'Growing support teams' },
                  { plan: 'Suite Professional', price: '$115/agent/mo', best: 'Teams needing SLAs and reporting' },
                  { plan: 'Suite Enterprise', price: 'Custom', best: 'Large enterprises' },
                  { plan: 'Zendesk AI (add-on)', price: '+$50/agent/mo', best: 'AI-powered ticket deflection' },
                ].map((row) => (
                  <tr key={row.plan} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-5 py-4 font-medium text-gray-800">{row.plan}</td>
                    <td className="px-5 py-4 text-gray-700">{row.price}</td>
                    <td className="px-5 py-4 text-gray-500">{row.best}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Hidden costs to know</h2>
          <div className="space-y-4 mb-10">
            {[
              { cost: 'Zendesk AI: +$50/agent/month', detail: 'The AI-powered ticket deflection bot (similar to Intercom\'s Fin) is not included in base plans — it\'s an add-on. A 5-agent team adding Zendesk AI pays $250/month extra on top of their plan cost.' },
              { cost: 'Advanced analytics: included only from Professional', detail: 'Explore reporting (Zendesk\'s analytics product) is limited on Team and Growth plans. Full custom reporting requires Suite Professional or higher.' },
              { cost: 'Per-agent pricing scales steeply', detail: 'At Suite Professional ($115/agent/month), a 10-agent team pays $1,150/month before any add-ons. As your support team grows, Zendesk costs grow in direct proportion.' },
              { cost: 'Implementation and onboarding', detail: 'Zendesk\'s full setup (custom workflows, macros, triggers, integrations) often requires days of configuration or a paid implementation partner for teams without dedicated IT.' },
            ].map((item) => (
              <div key={item.cost} className="border border-orange-100 bg-orange-50 rounded-xl p-5">
                <p className="font-semibold text-gray-800 mb-1">{item.cost}</p>
                <p className="text-gray-500 text-sm">{item.detail}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Who Zendesk is right for</h2>
          <p className="text-gray-500 mb-3">Zendesk is the right choice for teams that need:</p>
          <ul className="list-disc list-inside space-y-2 text-gray-500 text-sm mb-10">
            <li>Full omnichannel ticketing — email, chat, voice, social in one place</li>
            <li>Complex ticket routing, SLAs, and enterprise workflows</li>
            <li>Dedicated support operations teams (5+ agents)</li>
            <li>Deep CRM-like customer history and reporting</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Cheaper alternatives to Zendesk</h2>
          <p className="text-gray-500 mb-6">
            If your primary goal is deflecting repetitive support questions rather than managing a full ticketing operation, NexaGPT costs significantly less. It trains directly on your Zendesk Help Center articles — turning your existing knowledge base into a 24/7 AI chatbot.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Tool</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Starting price</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">AI ticket deflection</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { tool: 'Zendesk Suite', price: '$55/agent/mo', ai: 'Add-on (+$50/agent/mo)' },
                  { tool: 'NexaGPT', price: '$29/mo flat', ai: 'Included — trains on your Help Center' },
                  { tool: 'Freshdesk', price: '$15/agent/mo', ai: 'Add-on (Freddy AI)' },
                  { tool: 'Crisp', price: '$25/mo', ai: 'Basic rules, no content training' },
                ].map((row) => (
                  <tr key={row.tool} className={`border-b border-gray-100 hover:bg-gray-50 ${row.tool === 'NexaGPT' ? 'bg-indigo-50' : ''}`}>
                    <td className="px-5 py-4 font-medium text-gray-800">{row.tool}</td>
                    <td className="px-5 py-4 text-gray-700">{row.price}</td>
                    <td className="px-5 py-4 text-gray-500">{row.ai}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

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
            <Link href="/zendesk-alternative" className="text-primary underline underline-offset-2">Best Zendesk alternatives →</Link>
            <Link href="/features/train-on-zendesk" className="text-primary underline underline-offset-2">Train NexaGPT on Zendesk →</Link>
            <Link href="/blog/ai-chatbot-pricing-guide" className="text-primary underline underline-offset-2">AI chatbot pricing guide →</Link>
            <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
          </div>
        </div>
      </article>
    </>
  );
}

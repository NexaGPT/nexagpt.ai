import type { Metadata } from 'next';
import Link from 'next/link';
import { articleSchema, breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'AI Chatbot Pricing Guide 2026 � How Much Does a Chatbot Cost?',
  description: 'Compare AI chatbot pricing in 2026: NexaGPT ($29/mo), Intercom ($74/mo), Drift ($2,500/mo), Tidio ($19/mo), Freshchat ($15/mo). Find the best value.',
  alternates: { canonical: 'https://nexagpt.ai/blog/ai-chatbot-pricing-guide' },
};

const faqs = [
  { q: 'How much does an AI chatbot cost in 2026?', a: 'AI chatbot pricing in 2026 ranges from free (Crisp basic, HubSpot Chat) to $2,500+/month (Drift enterprise). The most common range for SMB-focused AI chatbots is $19�$74/month. NexaGPT starts at $29/month for a fully trained AI chatbot with unlimited conversations, lead capture, and CRM sync � no per-agent fees.' },
  { q: 'What is the cheapest AI chatbot with real AI features?', a: 'NexaGPT at $29/month is the cheapest AI chatbot that trains on your own content automatically. Tidio starts at $19/month but its AI relies on manually written responses, not live content training. Chatbase starts at $19/month but lacks lead capture, CRM integrations, and multi-source training. For genuine AI content training, NexaGPT is the best value.' },
  { q: 'Is there a free AI chatbot?', a: 'Several tools offer free tiers: Crisp (unlimited conversations, basic bot), HubSpot Chat (basic flow bot with CRM), and Tidio (limited conversations). None of these train on your website content automatically. NexaGPT offers a 14-day free trial with full Pro access � the best way to test a fully trained AI chatbot for free.' },
  { q: 'Why is Drift so expensive compared to other chatbots?', a: 'Drift targets enterprise B2B companies and prices accordingly � plans start around $2,500/month. Its value proposition is pipeline acceleration: routing high-intent accounts to sales reps and booking demo calls automatically. For most SMBs and mid-market companies, Drift is significant overkill. NexaGPT provides comparable lead capture and qualification at $29/month.' },
  { q: 'What hidden costs should I watch for in chatbot pricing?', a: 'Watch for: (1) per-agent/seat fees that scale with headcount (Intercom, LiveChat, Freshchat), (2) per-conversation or per-message overages, (3) add-on fees for CRM integrations or white-label, (4) onboarding fees for enterprise plans (Drift, Intercom). NexaGPT charges a flat monthly fee with no per-agent pricing and CRM integrations included.' },
];

export default function AIChatbotPricingGuidePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: 'AI Chatbot Pricing Guide 2026', description: 'Compare AI chatbot pricing in 2026: NexaGPT, Intercom, Drift, Tidio, Freshchat. Find the best value.', url: 'https://nexagpt.ai/blog/ai-chatbot-pricing-guide', datePublished: '2026-12-01' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'AI Chatbot Pricing Guide 2026 � How Much Does a Chatbot Cost?', description: 'Compare AI chatbot pricing in 2026: NexaGPT, Intercom, Drift, Tidio, Freshchat, Crisp, and Chatbase.', url: 'https://nexagpt.ai/blog/ai-chatbot-pricing-guide' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Blog', url: 'https://nexagpt.ai/blog' }, { name: 'AI Chatbot Pricing Guide', url: 'https://nexagpt.ai/blog/ai-chatbot-pricing-guide' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">

          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-gray-600">AI chatbot pricing guide 2026</span>
          </nav>

          <p className="eyebrow mb-4">Pricing</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            AI chatbot pricing guide 2026
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 � 7 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            AI chatbot pricing in 2026 ranges from free to $2,500+/month. The difference isn't just dollars � it's pricing model (per-seat vs flat), what's included (CRM sync, white-label, content training), and who each tool is built for. Here is a complete breakdown.
          </p>

          {/* What drives pricing */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3">What drives AI chatbot pricing</h2>
          <p className="text-gray-500 mb-4">Three factors determine how much you'll actually pay:</p>
          <ul className="list-disc pl-6 text-gray-500 text-sm mb-10 space-y-2">
            <li><strong className="text-gray-700">Pricing model</strong> � per-seat (scales with headcount), per-conversation (scales with volume), or flat rate (predictable)</li>
            <li><strong className="text-gray-700">AI capability</strong> � manually scripted flows are cheap; content-trained AI that learns from your website and docs costs more but delivers far higher accuracy</li>
            <li><strong className="text-gray-700">Included features</strong> � CRM sync, white-label, analytics, and multi-source training are often paid add-ons on cheaper plans</li>
          </ul>

          {/* Pricing comparison table */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">AI chatbot pricing comparison 2026</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Tool</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">Starting price</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">Pricing model</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">Trains on content</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">CRM included</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { tool: 'NexaGPT ?', price: '$29/mo', model: 'Flat rate', trains: '?', crm: '?', highlight: true },
                  { tool: 'Tidio', price: '$19/mo', model: 'Per seat', trains: '?', crm: 'Limited' },
                  { tool: 'Freshchat', price: '$15/agent/mo', model: 'Per agent', trains: '?', crm: '?' },
                  { tool: 'Crisp', price: 'Free / �25/mo', model: 'Per seat', trains: '?', crm: '?' },
                  { tool: 'Chatbase', price: '$19/mo', model: 'Flat rate', trains: 'Docs only', crm: '?' },
                  { tool: 'Intercom', price: '$74/mo', model: 'Per seat', trains: 'Partial', crm: '?' },
                  { tool: 'Drift', price: '~$2,500/mo', model: 'Per seat', trains: '?', crm: '?' },
                ].map((row, i) => (
                  <tr key={row.tool} className={row.highlight ? 'bg-indigo-50/40' : i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className={`px-5 py-3 font-medium border-b border-gray-100 ${row.highlight ? 'text-primary font-bold' : 'text-gray-900'}`}>{row.tool}</td>
                    <td className="px-4 py-3 text-center border-b border-gray-100 text-gray-700">{row.price}</td>
                    <td className="px-4 py-3 text-center border-b border-gray-100 text-gray-500 text-xs">{row.model}</td>
                    <td className={`px-4 py-3 text-center border-b border-gray-100 font-semibold ${row.trains === '?' ? 'text-emerald-600' : 'text-gray-400'}`}>{row.trains}</td>
                    <td className={`px-4 py-3 text-center border-b border-gray-100 font-semibold ${row.crm === '?' ? 'text-emerald-600' : 'text-gray-400'}`}>{row.crm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-400 text-xs mb-10">Prices as of December 2026. Per-agent tools shown at minimum single-seat pricing.</p>

          {/* Hidden costs */}
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Hidden costs to watch for</h2>
          <div className="space-y-4 mb-10">
            {[
              { title: 'Per-agent fees', desc: 'Intercom, LiveChat, and Freshchat all charge per agent per month. A 5-agent support team on Intercom costs $370+/month minimum � before add-ons. The costs compound fast as you grow. NexaGPT charges per chatbot, not per human.' },
              { title: 'CRM integration add-ons', desc: 'Some tools charge extra to connect to HubSpot or Salesforce, or restrict CRM sync to higher-tier plans. NexaGPT includes all CRM integrations (HubSpot, Salesforce, Pipedrive, Zoho, ActiveCampaign) in every paid plan.' },
              { title: 'White-label fees', desc: 'Most tools charge significantly more for white-label � removing their branding and using your own domain. NexaGPT Business ($199/mo) includes full white-label. Intercom and Drift charge enterprise rates for the same feature.' },
              { title: 'Onboarding and setup fees', desc: 'Enterprise plans from Drift and Intercom often include mandatory onboarding packages ($500�$2,000) billed on top of monthly fees. NexaGPT has no onboarding fee � setup takes 5 minutes without assistance.' },
            ].map((item) => (
              <div key={item.title} className="p-5 rounded-xl border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Free tier comparison */}
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Free chatbot options in 2026</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Tool</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">Free type</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">AI content training</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">Limitation</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { tool: 'NexaGPT', type: '14-day trial', ai: '? Full Pro', limit: 'Requires paid plan after trial', highlight: true },
                  { tool: 'Crisp', type: 'Permanent free', ai: '?', limit: 'Manual responses only' },
                  { tool: 'HubSpot Chat', type: 'Permanent free', ai: '?', limit: 'Basic flow bot, no AI training' },
                  { tool: 'Tidio', type: 'Permanent free', ai: '?', limit: '50 conversations/month' },
                  { tool: 'Chatbase', type: 'Permanent free', ai: 'Docs only', limit: '1 chatbot, 30 messages/month' },
                ].map((row, i) => (
                  <tr key={row.tool} className={row.highlight ? 'bg-indigo-50/40' : i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className={`px-5 py-3 font-medium border-b border-gray-100 ${row.highlight ? 'text-primary font-bold' : 'text-gray-900'}`}>{row.tool}</td>
                    <td className="px-4 py-3 text-center border-b border-gray-100 text-gray-700">{row.type}</td>
                    <td className={`px-4 py-3 text-center border-b border-gray-100 font-semibold ${row.ai.startsWith('?') ? 'text-emerald-600' : 'text-gray-400'}`}>{row.ai}</td>
                    <td className="px-4 py-3 text-center border-b border-gray-100 text-gray-500 text-xs">{row.limit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* CTA */}
          <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-8 mb-12 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Start with the best value AI chatbot</h3>
            <p className="text-gray-500 mb-5">$29/mo flat � no per-agent fees, no hidden costs. 14-day free trial, no credit card.</p>
            <Link href="/pricing" className="btn-primary px-6 py-3 rounded-xl font-semibold text-white bg-primary hover:bg-indigo-700 transition inline-block">
              See NexaGPT pricing ?
            </Link>
          </div>

          {/* FAQ */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently asked questions</h2>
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
            <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing ?</Link>
            <Link href="/free-ai-chatbot" className="text-primary underline underline-offset-2">Free AI chatbot trial ?</Link>
            <Link href="/intercom-alternative" className="text-primary underline underline-offset-2">Intercom alternative ?</Link>
            <Link href="/drift-alternative" className="text-primary underline underline-offset-2">Drift alternative ?</Link>
          </div>

        </div>
      </article>
    </>
  );
}

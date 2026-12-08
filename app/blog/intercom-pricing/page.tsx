import type { Metadata } from 'next';
import Link from 'next/link';
import { articleSchema, breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'Intercom Pricing 2026 � How Much Does Intercom Cost? (+ Cheaper Alternatives)',
  description: 'Intercom pricing breakdown for 2026: Essential ($74/mo), Advanced ($210/mo+), Expert ($custom). Plus cheaper alternatives starting at $29/mo.',
  alternates: { canonical: 'https://nexagpt.ai/blog/intercom-pricing' },
};

const faqs = [
  { q: 'How much does Intercom cost per month in 2026?', a: 'Intercom pricing in 2026 starts at $74/month for the Essential plan (1 seat). The Advanced plan starts at around $210/month, and the Expert/Enterprise tier is custom-priced. These are base rates � actual costs grow quickly with additional seats ($19/seat/mo on Essential), Fin AI resolution fees ($0.99 per resolved conversation), and add-on packages for phone support and advanced reporting.' },
  { q: 'What is Intercom\'s cheapest plan?', a: 'Intercom\'s cheapest plan is Essential at $74/month for 1 seat. However, most real deployments require multiple seats plus the Fin AI add-on, pushing monthly costs to $150�$300+ for small teams. There is no permanent free tier � only a 14-day trial.' },
  { q: 'Is Intercom free?', a: 'Intercom is not free. It offers a 14-day free trial, after which you must pay. The cheapest plan starts at $74/month. For businesses that need a free starting point, Crisp and HubSpot Chat have permanent free tiers � but neither offers AI content training. NexaGPT offers a 14-day free trial with full AI capabilities at $29/month after.' },
  { q: 'What is the best cheaper alternative to Intercom?', a: 'NexaGPT is the best cheaper alternative to Intercom in 2026. It starts at $29/month (vs. Intercom\'s $74/month minimum), trains on your website content, PDFs, Notion, and Zendesk automatically, includes lead capture and CRM sync, and delivers 70�80% ticket deflection. For most SMBs and growth-stage companies, NexaGPT provides 80% of Intercom\'s value at 40% of the price.' },
  { q: 'Does Intercom charge per conversation or per seat?', a: 'Intercom uses both models. The base plans charge per seat (agent). On top of that, Intercom\'s Fin AI charges $0.99 per resolved conversation � so heavy AI usage adds up fast. A team resolving 500 conversations per month with Fin pays an extra $495/month in AI fees, on top of seat costs. NexaGPT charges a flat monthly rate with no per-conversation fees.' },
];

export default function IntercomPricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: 'Intercom Pricing 2026 — How Much Does Intercom Cost? (+ Cheaper Alternatives)', description: 'Intercom pricing breakdown for 2026: Essential ($74/mo), Advanced ($210/mo+), Expert ($custom). Plus cheaper alternatives starting at $29/mo.', url: 'https://nexagpt.ai/blog/intercom-pricing', datePublished: '2026-12-01' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Intercom Pricing 2026 � How Much Does Intercom Cost?', description: 'Intercom pricing breakdown for 2026 plus cheaper alternatives starting at $29/mo.', url: 'https://nexagpt.ai/blog/intercom-pricing' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Blog', url: 'https://nexagpt.ai/blog' }, { name: 'Intercom Pricing 2026', url: 'https://nexagpt.ai/blog/intercom-pricing' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">

          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-gray-600">Intercom pricing 2026</span>
          </nav>

          <p className="eyebrow mb-4">Pricing</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            Intercom pricing 2026: is it worth it?
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 � 7 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Intercom is powerful � but its pricing surprises most buyers. What looks like $74/month quickly becomes $300�$500/month once you add seats, Fin AI usage, and essential add-ons. Here is what Intercom actually costs in 2026, and what you can get for less.
          </p>

          {/* Plans breakdown */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Intercom pricing plans in 2026</h2>
          <div className="space-y-4 mb-10">
            {[
              { plan: 'Essential', price: '$74/mo', seats: '1 seat included (+$19/seat/mo)', ai: 'Fin AI: $0.99/resolved conversation', includes: 'Live chat, shared inbox, basic automation, Help Center, 1 chatbot', best: 'Solopreneurs or tiny teams wanting Intercom\'s brand' },
              { plan: 'Advanced', price: '~$210/mo', seats: '1 seat included (+$19/seat/mo)', ai: 'Fin AI: $0.99/resolved conversation', includes: 'Everything in Essential + multiple inboxes, advanced workflows, A/B testing, custom reports', best: 'Growing support teams needing workflow automation' },
              { plan: 'Expert', price: 'Custom', seats: 'Custom', ai: 'Fin AI: $0.99/resolved conversation', includes: 'Everything in Advanced + SSO, HIPAA compliance, Workload Management, priority support', best: 'Enterprise teams with compliance requirements' },
            ].map((p) => (
              <div key={p.plan} className="p-5 rounded-xl border border-gray-200">
                <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                  <h3 className="font-bold text-gray-900">{p.plan}</h3>
                  <span className="text-primary font-bold">{p.price}</span>
                </div>
                <div className="text-xs text-gray-500 space-y-1">
                  <p><span className="font-medium text-gray-700">Seats:</span> {p.seats}</p>
                  <p><span className="font-medium text-gray-700">AI usage:</span> {p.ai}</p>
                  <p><span className="font-medium text-gray-700">Includes:</span> {p.includes}</p>
                  <p><span className="font-medium text-gray-700">Best for:</span> {p.best}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Hidden costs */}
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Hidden costs that inflate your Intercom bill</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Cost item</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">Rate</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">Monthly impact (3-agent team)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { item: 'Base plan (Essential)', rate: '$74/mo', impact: '$74' },
                  { item: 'Extra seats (2 more agents)', rate: '$19/seat/mo', impact: '+$38' },
                  { item: 'Fin AI resolutions (500/mo)', rate: '$0.99/resolution', impact: '+$495' },
                  { item: 'SMS add-on', rate: '$9/mo + usage', impact: '+$9+' },
                  { item: 'Advanced reporting', rate: '$99/mo', impact: '+$99' },
                  { item: 'Total (typical 3-agent team)', rate: '', impact: '$715+/mo' },
                ].map((row, i) => (
                  <tr key={row.item} className={i === 5 ? 'bg-orange-50 font-semibold' : i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 border-b border-gray-100 text-gray-900">{row.item}</td>
                    <td className="px-4 py-3 text-center border-b border-gray-100 text-gray-600">{row.rate}</td>
                    <td className={`px-4 py-3 text-center border-b border-gray-100 font-medium ${i === 5 ? 'text-orange-700' : 'text-gray-700'}`}>{row.impact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Is it worth it */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Is Intercom worth the price?</h2>
          <p className="text-gray-500 mb-4">
            Intercom is worth the price for growth-stage and enterprise SaaS companies with large support operations, existing Intercom workflows, and teams that need product tours, in-app messaging, and customer success tooling. The platform's depth justifies the cost when you're using most of it.
          </p>
          <p className="text-gray-500 mb-10">
            For most SMBs, startups, and businesses whose primary need is AI-powered support deflection and lead capture � not full enterprise messaging � Intercom is significant overkill. The Fin AI per-resolution pricing alone can exceed NexaGPT's entire annual cost in a single month.
          </p>

          {/* Cheaper alternatives */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">3 cheaper Intercom alternatives for 2026</h2>
          <div className="space-y-4 mb-10">
            {[
              { rank: '1', name: 'NexaGPT', price: '$29/mo flat', highlight: true, desc: 'Best overall Intercom alternative. Trains on your website, PDFs, Notion, Confluence, and Zendesk automatically. Lead capture + CRM sync included. No per-conversation AI fees, no per-seat pricing. 14-day free trial.' },
              { rank: '2', name: 'Freshchat', price: 'From $15/agent/mo', highlight: false, desc: 'Best for teams already on Freshworks. Similar live chat + AI bot capabilities to Intercom at a lower per-seat rate. AI relies on scripted intents, not content training. Per-agent pricing still adds up for larger teams.' },
              { rank: '3', name: 'Crisp', price: 'Free / from �25/mo', highlight: false, desc: 'Best free Intercom alternative for early-stage companies. No AI content training, but the shared inbox and live chat work well for low-volume support. Upgrade when you need automation.' },
            ].map((alt) => (
              <div key={alt.name} className={`p-5 rounded-xl border ${alt.highlight ? 'border-indigo-200 bg-indigo-50/40' : 'border-gray-200'}`}>
                <div className="flex items-center gap-3 mb-2">
                  <span className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${alt.highlight ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600'}`}>{alt.rank}</span>
                  <span className={`font-bold ${alt.highlight ? 'text-primary' : 'text-gray-900'}`}>{alt.name}</span>
                  <span className="text-sm text-gray-500 ml-auto">{alt.price}</span>
                </div>
                <p className="text-gray-500 text-sm">{alt.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-8 mb-12 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Get Intercom-quality AI at 40% of the cost</h3>
            <p className="text-gray-500 mb-5">NexaGPT starts at $29/mo. No per-conversation fees. 14-day free trial � no credit card.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/sign-up" className="btn-primary px-6 py-3 rounded-xl font-semibold text-white bg-primary hover:bg-indigo-700 transition inline-block">
                Try NexaGPT free ?
              </Link>
              <Link href="/intercom-alternative" className="px-6 py-3 rounded-xl font-semibold text-primary bg-white border border-indigo-200 hover:bg-indigo-50 transition inline-block">
                Full Intercom comparison ?
              </Link>
            </div>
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
            <Link href="/intercom-alternative" className="text-primary underline underline-offset-2">NexaGPT vs Intercom ?</Link>
            <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing ?</Link>
            <Link href="/blog/ai-chatbot-pricing-guide" className="text-primary underline underline-offset-2">AI chatbot pricing guide ?</Link>
          </div>

        </div>
      </article>
    </>
  );
}

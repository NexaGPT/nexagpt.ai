import type { Metadata } from 'next';
import Link from 'next/link';
import { articleSchema, breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'Tidio Pricing 2026 — How Much Does Tidio Really Cost?',
  description: 'Tidio pricing breakdown 2026: Free, Starter ($29/mo), Growth ($59/mo), Tidio+ ($749/mo). Full cost breakdown plus cheaper alternatives.',
  alternates: { canonical: 'https://nexagpt.ai/blog/tidio-pricing' },
};

const faqs = [
  { q: 'How much does Tidio cost per month in 2026?', a: 'Tidio pricing in 2026 starts free (limited to 50 conversations/month). The Starter plan is $29/month, Growth is $59/month, and Tidio+ is $749/month. The free plan is very limited — most businesses need at least the Growth plan at $59/month to get useful automation and AI features. For comparison, NexaGPT starts at $29/month with full AI trained on your content included.' },
  { q: 'Is Tidio free?', a: 'Tidio has a free plan, but it is capped at 50 live chat conversations per month and 100 chatbot triggers. For any real business volume, the free plan is insufficient. The paid Starter plan ($29/month) allows 100 live chat conversations. If you need unlimited AI-powered conversations trained on your content, NexaGPT at $29/month offers more AI value than Tidio\'s free tier.' },
  { q: 'What is included in Tidio Growth plan?', a: 'Tidio Growth ($59/month) includes unlimited live chat conversations, 2,000 chatbot triggers per month, basic analytics, and email marketing features. It does NOT include Tidio AI (Lyro) responses — those are sold separately starting at $39/month for 50 AI conversations. To get real AI-powered responses in Tidio, you need to pay $59 + $39 = $98/month minimum.' },
  { q: 'How much does Tidio AI (Lyro) cost?', a: 'Tidio Lyro AI is an add-on priced separately from Tidio plans. Lyro starts at $39/month for 50 AI conversations, $99/month for 200 AI conversations, and $249/month for 1,000 AI conversations. This is in addition to your base Tidio plan. Total cost with AI: Growth ($59) + Lyro 200 conversations ($99) = $158/month. NexaGPT includes unlimited AI conversations trained on your content for $29/month flat.' },
  { q: 'What is the cheapest Tidio alternative?', a: 'NexaGPT is one of the most cost-effective Tidio alternatives for AI-powered chat. It starts at $29/month flat (not per-conversation), includes AI trained on your website content, and handles unlimited conversations. Unlike Tidio where AI costs extra, NexaGPT\'s AI is core to the product — not an expensive add-on.' },
];

export default function TidioPricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: 'Tidio Pricing 2026 — How Much Does Tidio Really Cost?', description: 'Tidio pricing breakdown 2026 plus cheaper alternatives starting at $29/mo.', url: 'https://nexagpt.ai/blog/tidio-pricing', datePublished: '2026-12-01' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Tidio Pricing 2026', description: 'Tidio pricing breakdown 2026 plus cheaper alternatives.', url: 'https://nexagpt.ai/blog/tidio-pricing' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Blog', url: 'https://nexagpt.ai/blog' }, { name: 'Tidio Pricing 2026', url: 'https://nexagpt.ai/blog/tidio-pricing' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">
          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-gray-600">Tidio pricing 2026</span>
          </nav>

          <p className="eyebrow mb-4">Pricing</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            Tidio Pricing 2026 — How Much Does It Really Cost?
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 · 6 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Tidio is a popular live chat and chatbot platform — but its AI features are sold as a separate add-on, making the real cost much higher than the headline price suggests. Here is exactly what Tidio costs in 2026.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-5">Tidio pricing plans 2026</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Plan</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Price</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Live chat conversations</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">AI (Lyro)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { plan: 'Free', price: '$0/mo', chats: '50/month', ai: 'Not included' },
                  { plan: 'Starter', price: '$29/mo', chats: '100/month', ai: 'Not included' },
                  { plan: 'Growth', price: '$59/mo', chats: 'Unlimited', ai: 'Add-on only' },
                  { plan: 'Tidio+', price: '$749/mo', chats: 'Unlimited', ai: 'Included (50 AI convs)' },
                  { plan: 'Lyro AI (add-on)', price: '+$39–$249/mo', chats: '—', ai: '50–1,000 AI conversations' },
                ].map((row) => (
                  <tr key={row.plan} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-5 py-4 font-medium text-gray-800">{row.plan}</td>
                    <td className="px-5 py-4 text-gray-700">{row.price}</td>
                    <td className="px-5 py-4 text-gray-500">{row.chats}</td>
                    <td className="px-5 py-4 text-gray-500">{row.ai}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">The real cost of Tidio with AI</h2>
          <p className="text-gray-500 mb-6">Tidio advertises a $59/month Growth plan, but to actually get AI-powered responses (Lyro), you pay extra on top. Here is what real deployments cost:</p>
          <div className="space-y-4 mb-10">
            {[
              { scenario: 'Small business, 200 AI conversations/month', cost: 'Growth ($59) + Lyro 200 ($99) = $158/month', note: 'Most small businesses exceed 50 AI conversations within days.' },
              { scenario: 'Medium business, 1,000 AI conversations/month', cost: 'Growth ($59) + Lyro 1,000 ($249) = $308/month', note: 'E-commerce stores with product questions can reach 1,000 AI conversations easily.' },
              { scenario: 'Enterprise with Tidio+', cost: '$749/month baseline', note: 'Includes 50 Lyro conversations — still limited for high-volume support.' },
            ].map((item) => (
              <div key={item.scenario} className="border border-orange-100 bg-orange-50 rounded-xl p-5">
                <p className="font-semibold text-gray-800 mb-1">{item.scenario}</p>
                <p className="text-primary font-semibold text-sm mb-1">{item.cost}</p>
                <p className="text-gray-500 text-sm">{item.note}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Who Tidio is right for</h2>
          <p className="text-gray-500 mb-3">Tidio works well for:</p>
          <ul className="list-disc list-inside space-y-2 text-gray-500 text-sm mb-10">
            <li>Small e-commerce stores that need basic live chat with order tracking integrations</li>
            <li>Teams with dedicated human agents who need a simple chat widget</li>
            <li>Businesses with low chat volume (under 50 conversations/month)</li>
            <li>Shopify stores using Tidio's native Shopify integration</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Cheaper Tidio alternatives for AI-powered chat</h2>
          <p className="text-gray-500 mb-6">
            If your primary goal is AI-powered responses trained on your content — not live agent management — NexaGPT costs far less. AI is core to NexaGPT, not a $99/month add-on.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Tool</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Starting price</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">AI included?</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">AI trains on your content?</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { tool: 'Tidio', price: '$59/mo + $39–$249 AI add-on', ai: 'Add-on only', trains: 'Limited' },
                  { tool: 'NexaGPT', price: '$29/mo flat', ai: 'Included', trains: 'Yes — your website, PDFs, Zendesk' },
                  { tool: 'Crisp', price: '$25/mo', ai: 'Basic rules only', trains: 'No' },
                  { tool: 'Intercom', price: '$74/seat/mo + AI add-on', ai: 'Add-on (Fin)', trains: 'Yes (expensive)' },
                ].map((row) => (
                  <tr key={row.tool} className={`border-b border-gray-100 hover:bg-gray-50 ${row.tool === 'NexaGPT' ? 'bg-indigo-50' : ''}`}>
                    <td className="px-5 py-4 font-medium text-gray-800">{row.tool}</td>
                    <td className="px-5 py-4 text-gray-700">{row.price}</td>
                    <td className="px-5 py-4 text-gray-500">{row.ai}</td>
                    <td className="px-5 py-4 text-gray-500">{row.trains}</td>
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
            <Link href="/tidio-alternative" className="text-primary underline underline-offset-2">Best Tidio alternatives →</Link>
            <Link href="/comparison/nexagpt-vs-tidio" className="text-primary underline underline-offset-2">NexaGPT vs Tidio →</Link>
            <Link href="/blog/ai-chatbot-pricing-guide" className="text-primary underline underline-offset-2">AI chatbot pricing guide →</Link>
            <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
          </div>
        </div>
      </article>
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'NexaGPT vs Tidio 2026 — Full Feature & Price Comparison',
  description: 'NexaGPT vs Tidio: detailed comparison of features, pricing, AI quality, and ease of setup. See which AI chatbot is right for your business.',
  alternates: { canonical: 'https://nexagpt.ai/comparison/nexagpt-vs-tidio' },
};

const faqs = [
  { q: 'Is NexaGPT better than Tidio?', a: 'NexaGPT is better than Tidio for businesses that need AI-powered responses trained on their content. Tidio is better for teams that need live agent chat management with a simple chatbot layer. NexaGPT\'s AI (GPT-4 RAG) is core to the product — not an expensive add-on like Tidio\'s Lyro. At $29/month vs Tidio\'s effective $98–$158/month (Growth + Lyro), NexaGPT is more affordable for AI-focused use cases.' },
  { q: 'Does Tidio have better AI than NexaGPT?', a: 'Tidio\'s AI product (Lyro) is a solid AI assistant, but it costs extra on top of Tidio\'s base plan and is limited by conversation caps. NexaGPT\'s AI trains on your specific content (website, PDFs, Zendesk, Notion) using GPT-4 RAG, which means it answers from your actual business knowledge with zero hallucinations. NexaGPT includes unlimited AI conversations in its flat $29/month price.' },
  { q: 'What does Tidio have that NexaGPT does not?', a: 'Tidio has a more mature live chat agent interface with agent-to-agent chat transfers, email marketing automation (newsletters, campaigns), and native Shopify order tracking integrations. If your team has human agents managing real-time chat conversations and you also want email marketing from one tool, Tidio has more all-in-one features. NexaGPT is focused on AI-first chatbot automation rather than human agent management.' },
  { q: 'Which is easier to set up — NexaGPT or Tidio?', a: 'Both tools are no-code and take under 10 minutes to set up. NexaGPT\'s setup is simpler for the AI component: paste your URL, click Train, embed the script. With Tidio, getting the AI (Lyro) working requires setting up a separate add-on and configuring it independently from the main chat product — slightly more steps than NexaGPT\'s unified setup.' },
];

const rows = [
  { feature: 'Starting price', nexagpt: '$29/month flat', tidio: '$0 (50 convs) / $59/month Growth' },
  { feature: 'AI pricing', nexagpt: 'Included in $29/month', tidio: '+$39–$249/month add-on (Lyro)' },
  { feature: 'AI technology', nexagpt: 'GPT-4 RAG', tidio: 'Lyro (custom LLM)' },
  { feature: 'AI trains on your content', nexagpt: 'Yes — website, PDFs, Zendesk, Notion', tidio: 'Limited — help center articles only' },
  { feature: 'AI conversation cap', nexagpt: 'Unlimited', tidio: '50–1,000 (depends on add-on tier)' },
  { feature: 'Live agent chat', nexagpt: 'Human escalation (no agent inbox)', tidio: 'Full live agent inbox included' },
  { feature: 'Email marketing', nexagpt: 'No', tidio: 'Yes (Growth plan+)' },
  { feature: 'Shopify integration', nexagpt: 'Script embed', tidio: 'Native Shopify app' },
  { feature: 'CRM sync', nexagpt: 'HubSpot, Salesforce, Pipedrive', tidio: 'HubSpot, Salesforce' },
  { feature: 'Setup time', nexagpt: '5 minutes', tidio: '10–20 minutes' },
  { feature: 'Free trial', nexagpt: '14 days, full access', tidio: 'Free plan (50 convs/month)' },
];

export default function NexaGPTvsTidioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'NexaGPT vs Tidio 2026 — Full Comparison', description: 'NexaGPT vs Tidio feature and price comparison.', url: 'https://nexagpt.ai/comparison/nexagpt-vs-tidio' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Comparisons', url: 'https://nexagpt.ai/comparison' }, { name: 'NexaGPT vs Tidio', url: 'https://nexagpt.ai/comparison/nexagpt-vs-tidio' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/comparison" className="hover:text-primary">Comparisons</Link>
            <span>/</span>
            <span className="text-gray-600">NexaGPT vs Tidio</span>
          </nav>

          <p className="eyebrow mb-4">Comparison</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
            NexaGPT vs Tidio 2026 — Which AI Chatbot Is Right for You?
          </h1>
          <p className="text-xl text-gray-600 mb-10">
            NexaGPT and Tidio both put chat widgets on websites — but they serve different needs. NexaGPT is an AI-first chatbot that trains on your content. Tidio is a live chat platform with AI as an expensive add-on.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-14">
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-7">
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-4">NexaGPT</p>
              <ul className="space-y-3 text-sm text-gray-700">
                {[
                  'GPT-4 AI included at $29/month flat',
                  'Trains on your website, PDFs, Zendesk, Notion',
                  'Unlimited AI conversations',
                  'Live in 5 minutes on any website',
                  'CRM sync out of the box',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-primary mt-0.5 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-7">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Tidio</p>
              <ul className="space-y-3 text-sm text-gray-700">
                {[
                  'AI (Lyro) costs $39–$249/month extra',
                  'AI capped by conversation tier',
                  'Full live agent management platform',
                  'Native Shopify order tracking',
                  'Email marketing included (Growth+)',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-gray-400 mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-5">Feature comparison</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-14">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Feature</th>
                  <th className="text-left px-5 py-4 font-semibold text-primary">NexaGPT</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Tidio</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.feature} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-5 py-4 font-medium text-gray-700">{row.feature}</td>
                    <td className="px-5 py-4 text-gray-800 font-medium">{row.nexagpt}</td>
                    <td className="px-5 py-4 text-gray-500">{row.tidio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">When to choose NexaGPT</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-500 text-sm mb-10">
            <li>Your primary goal is AI-powered FAQ deflection from your content</li>
            <li>You want AI included at a flat rate — not per-conversation billing</li>
            <li>You have a website, docs, or Zendesk articles ready to train on</li>
            <li>You need lead capture synced to your CRM automatically</li>
            <li>Budget is under $100/month</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">When to choose Tidio</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-500 text-sm mb-12">
            <li>You need a full live agent inbox with routing and transfers</li>
            <li>You run a Shopify store and need native order tracking in chat</li>
            <li>You want email marketing and chat in one platform</li>
            <li>AI volume is under 200 conversations/month (Lyro add-on is affordable)</li>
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
            <Link href="/tidio-alternative" className="text-primary underline underline-offset-2">Tidio alternatives →</Link>
            <Link href="/blog/tidio-pricing" className="text-primary underline underline-offset-2">Tidio pricing breakdown →</Link>
            <Link href="/comparison/nexagpt-vs-sitegpt" className="text-primary underline underline-offset-2">NexaGPT vs SiteGPT →</Link>
            <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
          </div>
        </div>
      </section>

      <CTABanner heading="See why teams switch from Tidio to NexaGPT" sub="AI included. Trains on your content. $29/month flat. 14-day free trial." />
    </>
  );
}

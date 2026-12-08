import type { Metadata } from 'next';
import Link from 'next/link';
import { articleSchema, breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Best Open Source Chatbot Alternatives 2026 — Free & Paid Options',
  description: 'Best open source chatbot alternatives in 2026: Rasa, Botpress, Flowise, and more. Plus when to use a managed AI chatbot instead of self-hosting.',
  alternates: { canonical: 'https://nexagpt.ai/blog/open-source-chatbot-alternatives' },
};

const faqs = [
  { q: 'What is the best open source chatbot in 2026?', a: 'The best open source chatbots in 2026 are Rasa (most mature, enterprise-grade NLU), Botpress (best no-code flow builder with open source tier), and Flowise (best for RAG-based AI chatbots built on LangChain). Each requires self-hosting, infrastructure management, and ongoing developer maintenance. For teams without dedicated DevOps, a managed solution like NexaGPT at $29/month avoids all the infrastructure overhead.' },
  { q: 'Is open source chatbot software free?', a: 'Open source chatbot software is free to use, but not free to run. You need servers (typically $50–$200/month on AWS or GCP), a developer to set up and maintain the infrastructure, and an LLM API (like OpenAI) for AI responses ($20–$200/month depending on volume). Real total cost of ownership for a self-hosted open source chatbot is typically $200–$800/month once you factor in developer time.' },
  { q: 'Can I build a ChatGPT-like chatbot with open source tools?', a: 'Yes. Flowise and Langchain let you build RAG-based chatbots that train on your documents and answer questions using GPT-4. The setup requires: a vector database (Pinecone, Chroma, or Weaviate), an embedding model, OpenAI or Anthropic API keys, and a frontend interface. This setup takes 1–3 days for an experienced developer. NexaGPT provides the same RAG-powered capability as a managed product that takes 5 minutes to deploy.' },
  { q: 'What are the best free chatbot alternatives?', a: 'The best free or low-cost chatbot options in 2026 are: (1) NexaGPT — 14-day free trial, then $29/month for AI-powered chatbot; (2) Botpress — open source with free self-hosted tier; (3) Flowise — free open source RAG chatbot builder; (4) HubSpot chatbot — free basic chatbot for HubSpot CRM users; (5) Tidio — free plan capped at 50 conversations/month.' },
  { q: 'Should I self-host a chatbot or use a managed service?', a: 'Self-host if: you have dedicated DevOps resources, need to keep data fully on-premise for compliance, or have highly custom requirements that no commercial product meets. Use a managed service if: you need to deploy quickly, lack infrastructure expertise, want reliability without uptime management, or the total cost of self-hosting exceeds the managed service price. For most businesses, the developer time cost of self-hosting exceeds $29–$99/month easily.' },
];

const tools = [
  { name: 'Rasa', type: 'Open source', price: 'Free (self-hosted)', ai: 'NLU + custom models', pros: 'Most mature, enterprise NLU, full control', cons: 'Steep learning curve, requires Python expertise' },
  { name: 'Botpress', type: 'Open source / Cloud', price: 'Free (self-hosted) / $89/mo cloud', ai: 'GPT integration available', pros: 'Good flow builder, active community', cons: 'Self-hosted version lags cloud features' },
  { name: 'Flowise', type: 'Open source', price: 'Free (self-hosted)', ai: 'LangChain / RAG-based', pros: 'Best for RAG pipelines, visual LLM builder', cons: 'Requires DevOps + API keys management' },
  { name: 'Typebot', type: 'Open source', price: 'Free (self-hosted) / $39/mo cloud', ai: 'Basic integrations', pros: 'Easy visual flow builder, clean UI', cons: 'Not AI-first, primarily rule-based flows' },
  { name: 'NexaGPT', type: 'Managed SaaS', price: '$29/mo flat', ai: 'GPT-4 RAG, trains on your content', pros: 'Live in 5 min, no DevOps, full AI out of the box', cons: 'Not self-hosted (data stored on NexaGPT servers)' },
];

export default function OpenSourceChatbotAlternativesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: 'Best Open Source Chatbot Alternatives 2026', description: 'Best open source chatbot alternatives and when to use a managed AI chatbot instead.', url: 'https://nexagpt.ai/blog/open-source-chatbot-alternatives', datePublished: '2026-12-01' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Open Source Chatbot Alternatives 2026', description: 'Best open source chatbot alternatives in 2026.', url: 'https://nexagpt.ai/blog/open-source-chatbot-alternatives' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Blog', url: 'https://nexagpt.ai/blog' }, { name: 'Open Source Chatbot Alternatives', url: 'https://nexagpt.ai/blog/open-source-chatbot-alternatives' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">
          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-gray-600">Open source chatbot alternatives</span>
          </nav>

          <p className="eyebrow mb-4">Chatbot Comparison</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            Best Open Source Chatbot Alternatives in 2026
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 · 7 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Open source chatbots offer full control and zero software licensing costs — but come with real infrastructure and developer costs. Here are the best open source chatbot options in 2026 and when a managed alternative makes more sense.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-5">Open source chatbots compared</h2>
          <div className="space-y-4 mb-12">
            {tools.map((t) => (
              <div key={t.name} className={`rounded-2xl border p-5 ${t.name === 'NexaGPT' ? 'border-indigo-200 bg-indigo-50' : 'border-gray-200 bg-white'}`}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <span className="font-bold text-gray-900">{t.name}</span>
                    <span className="ml-2 text-xs bg-gray-100 text-gray-500 rounded-full px-2 py-0.5">{t.type}</span>
                  </div>
                  <span className="text-sm font-semibold text-primary">{t.price}</span>
                </div>
                <p className="text-xs text-gray-500 mb-3">AI: {t.ai}</p>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-xs font-semibold text-emerald-600 mb-1">Pros</p>
                    <p className="text-gray-500">{t.pros}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-red-500 mb-1">Cons</p>
                    <p className="text-gray-500">{t.cons}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">The real cost of self-hosting a chatbot</h2>
          <p className="text-gray-500 mb-6">Open source is "free" — but infrastructure and developer time cost real money. Here is a realistic cost breakdown for a self-hosted Flowise or Rasa deployment:</p>
          <div className="space-y-3 mb-10">
            {[
              { item: 'Server (AWS t3.medium)', cost: '$30–$60/month' },
              { item: 'Vector database (Pinecone Starter)', cost: '$70/month' },
              { item: 'OpenAI API calls (moderate volume)', cost: '$50–$150/month' },
              { item: 'Developer setup (one-time, 2–5 days)', cost: '$1,000–$3,000 one-time' },
              { item: 'Ongoing maintenance (1–2 hours/month)', cost: '$100–$200/month' },
            ].map((item) => (
              <div key={item.item} className="flex items-center justify-between border border-gray-100 rounded-xl px-5 py-3 bg-gray-50">
                <span className="text-sm text-gray-600">{item.item}</span>
                <span className="text-sm font-semibold text-gray-800">{item.cost}</span>
              </div>
            ))}
            <div className="flex items-center justify-between border border-orange-200 rounded-xl px-5 py-3 bg-orange-50">
              <span className="text-sm font-semibold text-gray-800">Total monthly (ongoing)</span>
              <span className="text-sm font-bold text-orange-600">$250–$480/month</span>
            </div>
          </div>

          <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-6 mb-10">
            <p className="font-semibold text-gray-900 mb-2">When to choose managed vs self-hosted</p>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-semibold text-emerald-700 mb-2">Choose self-hosted if:</p>
                <ul className="space-y-1 text-gray-600">
                  <li>• Data must stay on-premise (healthcare, finance)</li>
                  <li>• You have dedicated DevOps engineers</li>
                  <li>• Volume is so high that API costs dominate</li>
                  <li>• You need full model customization</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-primary mb-2">Choose managed (NexaGPT) if:</p>
                <ul className="space-y-1 text-gray-600">
                  <li>• You need to deploy in days, not weeks</li>
                  <li>• No dedicated infrastructure team</li>
                  <li>• Budget is under $500/month</li>
                  <li>• Content changes frequently</li>
                </ul>
              </div>
            </div>
          </div>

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
            <Link href="/best-ai-chatbot-builder" className="text-primary underline underline-offset-2">Best AI chatbot builder →</Link>
            <Link href="/free-ai-chatbot" className="text-primary underline underline-offset-2">Free AI chatbot trial →</Link>
            <Link href="/blog/ai-chatbot-pricing-guide" className="text-primary underline underline-offset-2">AI chatbot pricing guide →</Link>
            <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
          </div>
        </div>
      </article>

      <CTABanner heading="Skip the DevOps — get AI-powered chatbot in 5 minutes" sub="Managed, trained on your content. No servers to manage. Free trial." />
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { articleSchema, breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Best No-Code Chatbot Builder 2026 — Build AI Chatbots Without Code',
  description: 'Best no-code chatbot builders in 2026: NexaGPT, Tidio, ManyChat, Botpress. Build AI chatbots without coding in minutes. Comparison + free trial.',
  alternates: { canonical: 'https://nexagpt.ai/blog/no-code-chatbot-builder' },
};

const steps = [
  { name: 'Choose your chatbot platform', text: 'Select a no-code chatbot builder based on your use case — customer support deflection (NexaGPT), live agent chat (Tidio), or social media automation (ManyChat). NexaGPT is best if you want AI trained on your content.' },
  { name: 'Connect your content sources', text: 'Add your website URL, upload PDFs, or link Notion/Confluence. No-code AI builders crawl and index your content automatically — no manual Q&A writing required.' },
  { name: 'Customize your chatbot', text: 'Set your brand name, colors, welcome message, and tone. No-code builders provide visual customization panels — no CSS or design skills needed.' },
  { name: 'Configure your automation rules', text: 'Set up lead capture forms, CRM sync destinations, and human escalation triggers. Each workflow takes under 2 minutes to configure in a visual builder.' },
  { name: 'Embed and go live', text: 'Copy the embed script and paste it into your website. Works on any platform that accepts custom HTML — WordPress, Shopify, Webflow, Wix, Squarespace.' },
];

const faqs = [
  { q: 'What is a no-code chatbot builder?', a: 'A no-code chatbot builder is a platform that lets non-developers create, train, and deploy AI chatbots through a visual interface — without writing any code. Modern no-code builders like NexaGPT use AI to understand natural language questions and answer from your content automatically, rather than requiring you to write explicit if/then rules for every question.' },
  { q: 'What is the best no-code chatbot builder in 2026?', a: 'NexaGPT is the best no-code chatbot builder in 2026 for businesses that want AI trained on their content. It requires zero coding: add your URL, click Train, copy the embed script. The chatbot goes live in under 5 minutes answering from your website, PDFs, or docs. For social media chatbots, ManyChat is better. For live agent chat, Tidio is better.' },
  { q: 'Can I build a chatbot without coding?', a: 'Yes. No-code chatbot builders like NexaGPT eliminate all coding requirements. You paste your website URL, the platform crawls your content, and the chatbot is ready to embed. The entire process takes under 5 minutes with no developer involvement. The embed script is a single line of HTML you paste before the </body> tag.' },
  { q: 'How much does a no-code chatbot cost?', a: 'No-code chatbot prices in 2026 range from free (limited) to enterprise. NexaGPT starts at $29/month for full AI functionality. Tidio has a free plan (50 conversations) and paid plans from $59/month. ManyChat starts at $15/month for social media chatbots. Intercom starts at $74/seat/month. For the best combination of AI quality and affordability, NexaGPT at $29/month is the leading option.' },
  { q: 'Do no-code chatbots actually work for customer support?', a: 'Yes. Modern no-code AI chatbots trained on your help content can deflect 60–80% of repetitive support tickets. The key is content quality — if your help docs are comprehensive, the chatbot answers accurately. NexaGPT customers typically see 70%+ deflection within 30 days. The remaining 20–30% of queries (complex, sensitive, or truly novel issues) escalate to human agents.' },
];

const builders = [
  { name: 'NexaGPT', price: '$29/mo', best: 'AI trained on your content', ai: 'GPT-4 RAG', code: 'None', setup: '5 min' },
  { name: 'Tidio', price: '$59/mo + AI add-on', best: 'Live agent + basic chatbot', ai: 'Lyro (extra)', code: 'None', setup: '15 min' },
  { name: 'ManyChat', price: '$15/mo', best: 'Instagram, Facebook, WhatsApp', ai: 'Basic AI flows', code: 'None', setup: '20 min' },
  { name: 'Botpress', price: 'Free (self-hosted) / $89/mo', best: 'Custom flows, open source', ai: 'GPT integrations', code: 'Visual + some JSON', setup: '1–2 hours' },
  { name: 'Typebot', price: '$39/mo cloud', best: 'Form-like conversational flows', ai: 'OpenAI integration', code: 'None', setup: '30 min' },
];

export default function NoCodeChatbotBuilderPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: 'Best No-Code Chatbot Builder 2026', description: 'Best no-code chatbot builders to build AI chatbots without coding.', url: 'https://nexagpt.ai/blog/no-code-chatbot-builder', datePublished: '2026-12-01' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'No-Code Chatbot Builder 2026', description: 'Best no-code chatbot builders in 2026.', url: 'https://nexagpt.ai/blog/no-code-chatbot-builder' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Blog', url: 'https://nexagpt.ai/blog' }, { name: 'No-Code Chatbot Builder', url: 'https://nexagpt.ai/blog/no-code-chatbot-builder' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Build a Chatbot Without Code in 5 Steps', description: 'Build an AI chatbot without coding using a no-code chatbot builder.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">
          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-gray-600">No-code chatbot builder</span>
          </nav>

          <p className="eyebrow mb-4">Chatbot Builders</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            Best No-Code Chatbot Builders in 2026
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 · 7 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Building an AI chatbot no longer requires a developer. The best no-code chatbot builders let you train on your content, customize your brand, and deploy in under 10 minutes — no coding required.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-5">Best no-code chatbot builders compared</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-12">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Tool</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Price</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Best for</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Setup time</th>
                </tr>
              </thead>
              <tbody>
                {builders.map((b) => (
                  <tr key={b.name} className={`border-b border-gray-100 hover:bg-gray-50 ${b.name === 'NexaGPT' ? 'bg-indigo-50' : ''}`}>
                    <td className="px-5 py-4 font-medium text-gray-800">{b.name}</td>
                    <td className="px-5 py-4 text-gray-700">{b.price}</td>
                    <td className="px-5 py-4 text-gray-500">{b.best}</td>
                    <td className="px-5 py-4 text-gray-500">{b.setup}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to build a chatbot without code in 5 steps</h2>
          <div className="space-y-5 mb-12">
            {steps.map((s, i) => (
              <div key={s.name} className="flex gap-5">
                <div className="flex-shrink-0 w-9 h-9 rounded-full bg-indigo-100 text-primary font-bold flex items-center justify-center text-sm">{i + 1}</div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{s.name}</h3>
                  <p className="text-gray-500 text-sm">{s.text}</p>
                </div>
              </div>
            ))}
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
            <Link href="/chatgpt-for-website" className="text-primary underline underline-offset-2">Add ChatGPT to your website →</Link>
            <Link href="/blog/how-to-add-chatbot-to-website" className="text-primary underline underline-offset-2">How to add a chatbot to any website →</Link>
            <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
          </div>
        </div>
      </article>

      <CTABanner heading="Build your AI chatbot without code in 5 minutes" sub="Trains on your content. Works on any website. Free trial." />
    </>
  );
}

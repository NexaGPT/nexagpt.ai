import type { Metadata } from 'next';
import Link from 'next/link';
import { articleSchema, breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'WhatsApp Chatbot Builder 2026 — Build a WhatsApp AI Bot (No Code)',
  description: 'Build a WhatsApp chatbot with no code in 2026. Train on your website or docs, deploy on WhatsApp Business API, capture leads automatically. Free trial.',
  alternates: { canonical: 'https://nexagpt.ai/blog/whatsapp-chatbot-builder' },
};

const steps = [
  { name: 'Connect your WhatsApp Business account', text: 'Link your WhatsApp Business API account to NexaGPT via OAuth. If you do not have a WhatsApp Business API account, NexaGPT\'s onboarding guide walks you through the approval process (typically 1–2 business days).' },
  { name: 'Train the chatbot on your content', text: 'Add your website URL, upload PDFs, or link your Notion/Confluence docs. NexaGPT indexes your content so the WhatsApp bot answers questions from your actual business knowledge.' },
  { name: 'Configure your WhatsApp flows', text: 'Set up conversation flows: welcome messages, quick-reply buttons, lead capture forms, and human handoff triggers. WhatsApp chatbots use structured message templates — NexaGPT\'s builder handles the formatting automatically.' },
  { name: 'Test on WhatsApp', text: 'Send test messages to your WhatsApp Business number. Verify that the bot answers correctly, escalates when needed, and captures lead information.' },
  { name: 'Go live', text: 'Your WhatsApp AI chatbot is live and answering customer questions 24/7. Monitor conversation quality from your NexaGPT analytics dashboard.' },
];

const faqs = [
  { q: 'How do I build a WhatsApp chatbot without coding?', a: 'You can build a WhatsApp chatbot without code using NexaGPT. Connect your WhatsApp Business API account, train the bot on your content (website, PDFs, or docs), configure your welcome message and flows, and go live — all from a no-code dashboard. The bot answers questions from your trained content automatically, without writing any rules or if/then logic.' },
  { q: 'What is a WhatsApp chatbot builder?', a: 'A WhatsApp chatbot builder is a platform that lets you create automated bots that run inside WhatsApp conversations. Modern AI-powered builders like NexaGPT train the bot on your business content so it answers customer questions naturally — not just rule-based menus. The bot connects via the WhatsApp Business API and can handle FAQs, lead capture, and human escalation.' },
  { q: 'How much does a WhatsApp chatbot cost?', a: 'WhatsApp chatbot costs in 2026 vary widely. DIY builds using the WhatsApp Cloud API are free for the API itself but require developer time. No-code platforms like NexaGPT start at $29/month and include AI training, unlimited conversations, and lead capture. Enterprise platforms (ManyChat Business, Intercom) can cost $200–$1,000+/month for WhatsApp-specific features.' },
  { q: 'Does WhatsApp allow chatbots?', a: 'Yes. WhatsApp officially supports chatbots through the WhatsApp Business API (now called WhatsApp Cloud API). Businesses must apply for API access, agree to WhatsApp\'s Commerce and Business policies, and use approved message templates for outbound messages. Inbound messages (customers initiating conversation) can be handled with any approved message format.' },
  { q: 'Can a WhatsApp chatbot capture leads?', a: 'Yes. NexaGPT\'s WhatsApp chatbot can collect visitor names, email addresses, phone numbers, and custom fields during the conversation, then push them to HubSpot, Salesforce, or Pipedrive automatically. Lead capture can be triggered at any point — when a user asks about pricing, requests a demo, or completes a support conversation.' },
  { q: 'What is the best WhatsApp chatbot builder in 2026?', a: 'NexaGPT is one of the best WhatsApp chatbot builders in 2026 because it combines AI training on your content with WhatsApp\'s messaging channel. Unlike ManyChat or Tidio, NexaGPT uses GPT-4 to actually understand questions and answer from your trained content — not just match keywords to pre-set responses. It starts at $29/month with no per-conversation fees.' },
];

export default function WhatsAppChatbotBuilderPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: 'WhatsApp Chatbot Builder 2026 — Build a WhatsApp AI Bot (No Code)', description: 'Build a WhatsApp chatbot with no code. Train on your content, deploy on WhatsApp Business API.', url: 'https://nexagpt.ai/blog/whatsapp-chatbot-builder', datePublished: '2026-12-01' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'WhatsApp Chatbot Builder 2026', description: 'How to build a WhatsApp chatbot without code in 2026.', url: 'https://nexagpt.ai/blog/whatsapp-chatbot-builder' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Blog', url: 'https://nexagpt.ai/blog' }, { name: 'WhatsApp Chatbot Builder', url: 'https://nexagpt.ai/blog/whatsapp-chatbot-builder' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Build a WhatsApp Chatbot (No Code)', description: 'Build a WhatsApp AI chatbot trained on your content in 5 steps using NexaGPT.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">
          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-gray-600">WhatsApp chatbot builder</span>
          </nav>

          <p className="eyebrow mb-4">WhatsApp</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            WhatsApp Chatbot Builder 2026 — Build a WhatsApp AI Bot Without Code
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 · 8 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            WhatsApp has 2 billion+ active users and a 98% message open rate — making it the highest-engagement channel for customer communication. Here is how to build an AI-powered WhatsApp chatbot in 2026 without writing a single line of code.
          </p>

          <div className="grid md:grid-cols-3 gap-5 mb-12">
            {[
              { icon: '📱', title: '98% open rate', desc: 'WhatsApp messages are opened within 3 minutes on average — far higher than email (20%) or SMS (45%).' },
              { icon: '🧠', title: 'Trained on your content', desc: 'NexaGPT\'s WhatsApp bot answers from your website, docs, and PDFs — not generic AI responses.' },
              { icon: '🎯', title: 'Captures leads 24/7', desc: 'Collects names, emails, and intent signals. Pushes to your CRM automatically.' },
            ].map((f) => (
              <div key={f.title} className="card">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to build a WhatsApp chatbot in 5 steps</h2>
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

          <h2 className="text-2xl font-bold text-gray-900 mb-5">WhatsApp chatbot use cases</h2>
          <div className="grid md:grid-cols-2 gap-5 mb-12">
            {[
              { icon: '🎫', title: 'Customer support', desc: 'Answer product questions, check order status, and troubleshoot issues — all within WhatsApp without redirecting customers to a website.' },
              { icon: '🎯', title: 'Lead qualification', desc: 'Engage inbound leads on WhatsApp, ask qualifying questions, score intent, and push hot leads to your sales team immediately.' },
              { icon: '🛒', title: 'E-commerce', desc: 'Share product recommendations, track orders, handle returns, and answer delivery questions within the WhatsApp conversation.' },
              { icon: '📅', title: 'Appointment booking', desc: 'Let customers book appointments, receive reminders, and reschedule — all within WhatsApp without visiting an external booking tool.' },
              { icon: '📚', title: 'Education', desc: 'Answer student questions about courses, assignments, and deadlines. Send lesson reminders and collect homework submissions.' },
              { icon: '🏠', title: 'Real estate', desc: 'Qualify buyer and renter inquiries, schedule property viewings, and answer questions about listings — 24/7 on WhatsApp.' },
            ].map((u) => (
              <div key={u.title} className="flex gap-4">
                <div className="text-2xl">{u.icon}</div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{u.title}</h3>
                  <p className="text-gray-500 text-sm">{u.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-5">Best WhatsApp chatbot builders compared</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Tool</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Price</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">AI quality</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">No-code setup</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { tool: 'NexaGPT', price: '$29/mo', ai: 'GPT-4, trained on your content', nc: 'Yes — 5 min setup' },
                  { tool: 'ManyChat', price: '$15/mo+', ai: 'Rule-based flows', nc: 'Yes' },
                  { tool: 'Tidio', price: '$59/mo + AI add-on', ai: 'Lyro AI (extra cost)', nc: 'Yes' },
                  { tool: 'Intercom', price: '$74/seat/mo+', ai: 'Fin AI (extra cost)', nc: 'Partial' },
                  { tool: 'Custom (WhatsApp API)', price: 'Free API + dev time', ai: 'Build it yourself', nc: 'No' },
                ].map((row) => (
                  <tr key={row.tool} className={`border-b border-gray-100 hover:bg-gray-50 ${row.tool === 'NexaGPT' ? 'bg-indigo-50' : ''}`}>
                    <td className="px-5 py-4 font-medium text-gray-800">{row.tool}</td>
                    <td className="px-5 py-4 text-gray-700">{row.price}</td>
                    <td className="px-5 py-4 text-gray-500">{row.ai}</td>
                    <td className="px-5 py-4 text-gray-500">{row.nc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
            <Link href="/chatgpt-for-business" className="text-primary underline underline-offset-2">ChatGPT for business →</Link>
            <Link href="/blog/best-chatbot-for-ecommerce" className="text-primary underline underline-offset-2">Best chatbot for e-commerce →</Link>
            <Link href="/blog/chatbot-for-lead-generation" className="text-primary underline underline-offset-2">Chatbot for lead generation →</Link>
            <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
          </div>
        </div>
      </article>

      <CTABanner heading="Build a WhatsApp AI chatbot in 5 minutes" sub="Train on your content. No code. 14-day free trial." />
    </>
  );
}

import { SITE_URL } from '@/lib/site';
﻿import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'AI Chatbot for Customer Support — Deflect Tickets Automatically | NexaGPT',
  description: 'NexaGPT deflects up to 80% of support tickets automatically. Train on your help docs, FAQs, and Zendesk articles. Free trial — no credit card.',
  alternates: { canonical: `${SITE_URL}/solutions/customer-support` },
};
const faqs = [
  { q: 'How does NexaGPT reduce support tickets?', a: 'NexaGPT answers common questions automatically using your help docs, FAQs, and Zendesk articles — before a visitor creates a ticket.' },
  { q: 'Can NexaGPT escalate to a human agent?', a: 'Yes. You can configure handoff triggers that pass the conversation to a live agent when the chatbot cannot answer.' },
  { q: 'What sources can I use for customer support training?', a: 'Zendesk, Confluence, website, PDF manuals, and Notion — all ingested and indexed automatically.' },
];
export default function CustomerSupportPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'Solutions', url: `${SITE_URL}/solutions` }, { name: 'Customer Support', url: `${SITE_URL}/solutions/customer-support` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <p className="eyebrow mb-4">Customer Support</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">AI Chatbot for Customer Support</h1>
          <p className="text-xl text-gray-600 mb-10">NexaGPT is the best AI chatbot for customer support in 2026. Train it on your Zendesk articles, help docs, and FAQs — and deflect up to 80% of inbound support tickets automatically, 24/7.</p>
          {/* Screenshot */}
          <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 mb-12">
            <div className="bg-gray-100 px-4 py-2.5 flex items-center gap-2 border-b border-gray-200">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <div className="flex-1 mx-3 bg-white rounded px-3 py-0.5 text-xs text-gray-400 text-center">app.nexagpt.ai — Inbox</div>
            </div>
            <img src="/images/screenshots/inbox.png" alt="NexaGPT customer support inbox" width="1280" height="800" loading="lazy" className="w-full h-auto block" />
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '🎫', t: 'Deflect 80% of tickets', b: 'Answers repetitive questions instantly, before visitors submit a ticket.' },
              { icon: '⏰', t: '24/7 availability', b: 'Your chatbot never sleeps. Support every timezone without hiring more agents.' },
              { icon: '🔗', t: 'Human escalation', b: 'When the bot cannot answer, it smoothly hands off to your live support team.' },
            ].map((f) => (
              <div key={f.t} className="card">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2>
                <p className="text-gray-500 text-sm">{f.b}</p>
              </div>
            ))}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">
            {faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}
          </div>
        </div>
      </section>
      <div className="container-lg max-w-4xl pb-4 flex flex-wrap gap-4 text-sm text-gray-500">
        <span>Related:</span>
        <Link href="/features/train-on-zendesk" className="text-primary underline underline-offset-2">Train on Zendesk →</Link>
        <Link href="/blog/how-to-reduce-support-tickets-ai" className="text-primary underline underline-offset-2">How to reduce support tickets →</Link>
        <Link href="/blog/chatbot-for-customer-service" className="text-primary underline underline-offset-2">AI chatbot for customer service →</Link>
      </div>
      <CTABanner heading="Cut support tickets by 80% with NexaGPT" sub="Train on Zendesk, help docs, or any source. Live in 5 minutes." />
    </>
  );
}

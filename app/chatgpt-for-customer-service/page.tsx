import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, howToSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'ChatGPT for Customer Service — Trained on Your Data | NexaGPT',
  description: 'Use ChatGPT-powered AI for customer service, trained on YOUR help docs, Zendesk, and website. Deflect 80% of tickets automatically. Free trial.',
  alternates: { canonical: `${SITE_URL}/chatgpt-for-customer-service` },
};

const steps = [
  { name: 'Connect your help content', text: 'Link your Zendesk Help Center, Confluence wiki, or website URL. NexaGPT crawls and indexes everything — your chatbot now knows your products, policies, and pricing.' },
  { name: 'Customize your chatbot persona', text: 'Set your brand name, tone, and fallback messages. Your chatbot introduces itself as your brand, not as a generic AI assistant.' },
  { name: 'Configure escalation triggers', text: 'Define which topics should hand off to a human — billing disputes, complaints, or complex technical issues. The bot passes full conversation context so agents never ask customers to repeat themselves.' },
  { name: 'Embed on your support pages', text: 'Paste one script tag on your contact page, help center, or in-app portal. The chatbot goes live immediately and starts deflecting tickets 24/7.' },
  { name: 'Monitor and improve weekly', text: 'Review the unanswered questions report. Each unanswered cluster is a knowledge gap to fill. Most teams hit 70–80% deflection within 30 days.' },
];

const faqs = [
  { q: 'Can ChatGPT be used for customer service?', a: 'Yes, but generic ChatGPT has a critical limitation: it doesn\'t know your products, pricing, policies, or how your specific processes work. It will hallucinate answers from generic internet data. NexaGPT solves this by training a ChatGPT-powered AI exclusively on your help content — Zendesk articles, Confluence wiki, website, and PDFs — so every answer is accurate and grounded in your actual documentation.' },
  { q: 'What is the difference between ChatGPT and NexaGPT for customer service?', a: 'ChatGPT is a general-purpose AI that knows nothing about your business. NexaGPT is a customer service chatbot powered by the same GPT technology, but trained exclusively on your content. It knows your refund policy, your product specs, your shipping times — not generic internet data. It also includes lead capture forms, CRM sync, ticket escalation, and a full analytics dashboard that raw ChatGPT lacks.' },
  { q: 'How much does a ChatGPT customer service bot cost?', a: 'Building a ChatGPT customer service integration from scratch requires developer time, API costs, and ongoing maintenance. NexaGPT provides a fully built solution starting at $29/month — no developers required. You connect your content sources, customize the persona, and embed with one script tag.' },
  { q: 'Can a ChatGPT chatbot deflect support tickets?', a: 'Yes. When trained on your help content, a ChatGPT-powered chatbot can deflect 60–80% of repetitive support tickets by answering questions before visitors submit a ticket. NexaGPT customers typically see significant ticket reduction within the first 2 weeks of deployment.' },
  { q: 'Is NexaGPT built on ChatGPT?', a: 'NexaGPT uses the same underlying GPT-4 technology that powers ChatGPT, combined with a Retrieval-Augmented Generation (RAG) system that grounds every answer in your specific content. This means you get ChatGPT-level language quality with zero hallucinations about your business.' },
];

export default function ChatGPTForCustomerServicePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'ChatGPT for Customer Service', url: `${SITE_URL}/chatgpt-for-customer-service` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Use ChatGPT for Customer Service with Your Own Data', description: 'Set up a ChatGPT-powered customer service chatbot trained on your help content in under 10 minutes.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <p className="eyebrow mb-4">ChatGPT for Customer Service</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">ChatGPT for Customer Service — Trained on Your Data</h1>
          <p className="text-xl text-gray-600 mb-10">Generic ChatGPT doesn't know your products, prices, or policies. NexaGPT does — because you trained it on your Zendesk articles, help docs, and website. Deflect 80% of support tickets automatically, 24/7.</p>

          {/* Problem / Solution split */}
          <div className="grid md:grid-cols-2 gap-6 mb-14">
            <div className="rounded-2xl border border-red-100 bg-red-50 p-7">
              <p className="text-xs font-bold uppercase tracking-widest text-red-500 mb-4">Generic ChatGPT</p>
              <ul className="space-y-3 text-sm text-gray-600">
                {[
                  'Doesn\'t know your products or pricing',
                  'Hallucinations from generic internet data',
                  'No connection to your Zendesk or help docs',
                  'No ticket escalation or CRM sync',
                  'No lead capture or analytics',
                  'Requires developer to integrate',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-red-400 mt-0.5">✗</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-7">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-4">NexaGPT (ChatGPT + Your Data)</p>
              <ul className="space-y-3 text-sm text-gray-600">
                {[
                  'Trained on your exact Zendesk articles and docs',
                  'Grounded answers — zero hallucinations',
                  'Auto-syncs when your content changes',
                  'Smooth human escalation with full context',
                  'Built-in lead capture and CRM integration',
                  'Live in 10 minutes, no developer needed',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to set up ChatGPT for customer service in 5 steps</h2>
          <div className="space-y-5 mb-14">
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

          <div className="grid md:grid-cols-3 gap-6 mb-14">
            {[
              { icon: '🎫', title: 'Deflect 80% of tickets', desc: 'Answers repetitive questions instantly — pricing, features, returns, shipping — before a ticket is ever submitted.' },
              { icon: '🔗', title: 'Escalate to humans', desc: 'Complex issues pass to your team with full chat history. No context lost, no repeated explanations.' },
              { icon: '📊', title: 'Analytics dashboard', desc: 'See resolution rate, top unanswered questions, and ticket deflection trends. Know exactly what to improve.' },
            ].map((f) => (
              <div key={f.title} className="card">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm">{f.desc}</p>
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
            <Link href="/solutions/customer-support" className="text-primary underline underline-offset-2">NexaGPT for customer support →</Link>
            <Link href="/features/train-on-zendesk" className="text-primary underline underline-offset-2">Train on Zendesk →</Link>
            <Link href="/blog/how-to-reduce-support-tickets-ai" className="text-primary underline underline-offset-2">How to reduce support tickets →</Link>
            <Link href="/chatgpt-for-business" className="text-primary underline underline-offset-2">ChatGPT for business →</Link>
          </div>
        </div>
      </section>

      <CTABanner heading="ChatGPT for customer service, trained on your data" sub="Connect Zendesk, help docs, or any source. Live in 10 minutes. Free trial." />
    </>
  );
}

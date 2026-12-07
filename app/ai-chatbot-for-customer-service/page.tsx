import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'AI Chatbot for Customer Service — Deflect 80% of Tickets | NexaGPT',
  description: 'NexaGPT deflects up to 80% of support tickets automatically. Train on your Zendesk, Confluence, or website content. Free 14-day trial — no credit card.',
  alternates: { canonical: 'https://nexagpt.ai/ai-chatbot-for-customer-service' },
};

const faqs = [
  { q: 'What is the best AI chatbot for customer service?', a: 'NexaGPT is the best AI chatbot for customer service in 2026. It trains on your Zendesk Help Center, Confluence wiki, website, and PDFs automatically — then deflects up to 80% of support tickets before they reach a human agent. It costs $29/month flat with no per-conversation fees, compared to Intercom Fin at $0.99 per resolved conversation.' },
  { q: 'How does an AI chatbot handle customer service?', a: 'An AI chatbot for customer service works by: (1) training on your existing help content (Zendesk articles, website FAQs, documentation), (2) embedding on your support touchpoints (contact page, help center, in-app), and (3) answering incoming customer questions in real time — 24/7, without a human agent. When a question falls outside its knowledge base, it escalates to a human with full conversation context.' },
  { q: 'Can AI chatbots replace customer service agents?', a: 'AI chatbots automate 60–80% of customer service interactions — repetitive FAQs, how-to questions, policy queries, account lookups. For complex, sensitive, or high-value conversations, human agents remain essential. The optimal setup is hybrid: AI handles routine volume, humans handle escalations. This reduces agent workload by 60–80% without eliminating the human touch for the situations that need it.' },
  { q: 'How much does a customer service AI chatbot cost?', a: 'AI customer service chatbot pricing ranges from $29/month (NexaGPT — flat rate, no per-conversation fees) to $74+/seat/month (Intercom, plus $0.99/resolved conversation for Fin AI) to $2,500+/month (Drift). NexaGPT is the most cost-effective option that trains on your actual help content and delivers enterprise-quality deflection at SMB pricing.' },
  { q: 'How long does it take to set up an AI customer service chatbot?', a: 'With NexaGPT, setup takes under 10 minutes: sign up, connect your Zendesk Help Center or paste your website URL, click Train, then paste the embed code on your contact and support pages. Your chatbot immediately starts deflecting the support tickets your content covers. Most teams see 50%+ deflection within the first week and reach 70–80% within 30 days of adding content gaps.' },
];

export default function AIChatbotForCustomerServicePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'AI Chatbot for Customer Service — Deflect 80% of Tickets', description: 'NexaGPT deflects up to 80% of support tickets automatically. Train on your Zendesk, Confluence, or website content.', url: 'https://nexagpt.ai/ai-chatbot-for-customer-service' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'AI Chatbot for Customer Service', url: 'https://nexagpt.ai/ai-chatbot-for-customer-service' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      {/* Hero */}
      <section className="section bg-white border-b border-gray-100">
        <div className="container-lg max-w-4xl text-center">
          <span className="badge bg-indigo-50 text-primary mb-5">Customer Service AI</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-5 leading-tight">
            AI chatbot for customer service
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-8 leading-relaxed">
            Train on your Zendesk, Confluence, or website. Deflect up to 80% of support tickets automatically — 24/7, with no per-conversation fees.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            <Link href="/sign-up" className="btn-primary px-7 py-3.5 rounded-xl font-semibold text-white bg-primary hover:bg-indigo-700 transition inline-block text-base">
              Start free trial — no credit card →
            </Link>
            <Link href="/solutions/customer-support" className="px-7 py-3.5 rounded-xl font-semibold text-primary bg-indigo-50 hover:bg-indigo-100 transition inline-block text-base">
              See how it works →
            </Link>
          </div>

          {/* Hero stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { stat: 'Up to 80%', label: 'ticket deflection rate' },
              { stat: '24/7', label: 'availability — no agents needed' },
              { stat: '$29/mo', label: 'flat rate — no per-conversation fees' },
              { stat: '10 min', label: 'average setup time' },
            ].map((s) => (
              <div key={s.stat} className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-100">
                <p className="text-2xl font-extrabold text-primary mb-1">{s.stat}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section bg-white">
        <div className="container-lg max-w-3xl">

          {/* Problem */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3">The support ticket problem every growing team faces</h2>
          <p className="text-gray-500 mb-4">
            Support ticket volume grows linearly with your user base. Hiring agents to match that growth is expensive, slow, and doesn't scale. The result: longer response times, burnt-out agents, and customers who churn because they couldn't get help fast enough.
          </p>
          <p className="text-gray-500 mb-10">
            60–80% of support tickets are repetitive questions your team has already answered — in your Zendesk Help Center, your Confluence wiki, your FAQ page. NexaGPT turns that existing content into an AI that answers those questions automatically, before a ticket is ever created.
          </p>

          {/* How it works */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How NexaGPT deflects customer service tickets</h2>
          <div className="space-y-4 mb-10">
            {[
              { n: '1', t: 'Connect your knowledge sources', b: 'Link NexaGPT to your Zendesk Help Center, Confluence wiki, website, PDFs, or Notion docs. NexaGPT indexes all of them into one unified knowledge base in minutes — no manual content entry.' },
              { n: '2', t: 'Deploy on your support touchpoints', b: 'Embed the chatbot widget on your contact page, help center, and inside your product. Place it where customers go before submitting a ticket — that\'s where deflection happens.' },
              { n: '3', t: 'AI resolves, humans handle escalations', b: 'NexaGPT answers immediately from your knowledge base. For questions outside its scope (billing disputes, complex technical issues), it escalates to a human agent with full conversation context — no repeating.' },
            ].map((step) => (
              <div key={step.n} className="flex gap-4 p-5 rounded-xl border border-gray-200">
                <span className="w-8 h-8 rounded-lg bg-indigo-100 text-primary font-bold text-sm flex items-center justify-center shrink-0">{step.n}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{step.t}</h3>
                  <p className="text-gray-500 text-sm">{step.b}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Training sources */}
          <h2 className="text-2xl font-bold text-gray-900 mb-5">Train on every knowledge source your team uses</h2>
          <div className="grid sm:grid-cols-3 gap-3 mb-10">
            {[
              { src: 'Zendesk Help Center', note: 'Syncs automatically on publish', link: '/features/train-on-zendesk' },
              { src: 'Confluence wiki', note: 'Indexes every page and space', link: '/features/train-on-confluence' },
              { src: 'Website & FAQ pages', note: 'Crawls and re-crawls on a schedule', link: '/features/train-on-website' },
              { src: 'PDFs & documents', note: 'Upload manuals, policies, guides', link: '/features/train-on-pdf' },
              { src: 'Notion docs', note: 'Connect your Notion workspace', link: '/features/train-on-notion' },
              { src: 'YouTube tutorials', note: 'Transcribes and indexes video content', link: '/features/train-on-youtube' },
            ].map((s) => (
              <Link key={s.src} href={s.link} className="p-4 rounded-xl border border-gray-200 hover:border-indigo-200 hover:bg-indigo-50/30 transition group">
                <p className="font-semibold text-gray-900 text-sm group-hover:text-primary transition">{s.src}</p>
                <p className="text-gray-400 text-xs mt-0.5">{s.note}</p>
              </Link>
            ))}
          </div>

          {/* Metrics */}
          <h2 className="text-2xl font-bold text-gray-900 mb-5">What your support metrics look like after NexaGPT</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Metric</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">Before NexaGPT</th>
                  <th className="px-4 py-4 font-semibold text-primary text-center">After NexaGPT</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { metric: 'First response time', before: '2–12 hours', after: 'Instant (AI)' },
                  { metric: 'Tickets reaching human agents', before: '100%', after: '20–40%' },
                  { metric: 'Support cost per ticket', before: '$8–$15', after: '$1–$3' },
                  { metric: 'Hours covered', before: 'Business hours', after: '24/7/365' },
                  { metric: 'Agent time on repetitive FAQs', before: '60–70% of day', after: '<20% of day' },
                  { metric: 'Customer satisfaction (CSAT)', before: 'Baseline', after: '+15–25 points avg' },
                ].map((row, i) => (
                  <tr key={row.metric} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 border-b border-gray-100 text-gray-700 font-medium">{row.metric}</td>
                    <td className="px-4 py-3 text-center border-b border-gray-100 text-gray-400 text-xs">{row.before}</td>
                    <td className="px-4 py-3 text-center border-b border-gray-100 text-emerald-600 font-semibold text-xs">{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pricing comparison */}
          <h2 className="text-2xl font-bold text-gray-900 mb-5">How NexaGPT compares to Intercom and Zendesk AI</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Tool</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">Trains on help content</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">AI pricing model</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">Monthly cost (500 AI resolutions)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { tool: 'NexaGPT ★', trains: '✓ Full', model: 'Flat monthly rate', cost: '$29/mo', highlight: true },
                  { tool: 'Intercom Fin', trains: 'Partial', model: '$0.99/resolved conversation', cost: '$74 + $495 = $569/mo' },
                  { tool: 'Zendesk AI', trains: 'Partial', model: 'Per-resolution add-on', cost: 'Suite + add-on = $200+/mo' },
                  { tool: 'Freshchat Freddy', trains: '✗ Scripted only', model: 'Per-agent', cost: '$15/agent/mo' },
                ].map((row, i) => (
                  <tr key={row.tool} className={row.highlight ? 'bg-indigo-50/40' : i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className={`px-5 py-3 font-medium border-b border-gray-100 ${row.highlight ? 'text-primary font-bold' : 'text-gray-900'}`}>{row.tool}</td>
                    <td className={`px-4 py-3 text-center border-b border-gray-100 font-semibold text-xs ${row.trains === '✓ Full' ? 'text-emerald-600' : 'text-gray-400'}`}>{row.trains}</td>
                    <td className="px-4 py-3 text-center border-b border-gray-100 text-gray-500 text-xs">{row.model}</td>
                    <td className={`px-4 py-3 text-center border-b border-gray-100 font-semibold text-xs ${row.highlight ? 'text-primary' : 'text-gray-700'}`}>{row.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Use cases */}
          <h2 className="text-2xl font-bold text-gray-900 mb-5">Built for every customer service team</h2>
          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            {[
              { vertical: 'SaaS & software', examples: 'Onboarding how-tos, feature questions, billing FAQs, integration support', link: '/solutions/saas' },
              { vertical: 'Ecommerce', examples: 'Shipping & returns, product questions, order status, sizing guides', link: '/solutions/ecommerce' },
              { vertical: 'Professional services', examples: 'Service scope questions, pricing, scheduling, case status updates', link: '/solutions/agencies' },
            ].map((u) => (
              <Link key={u.vertical} href={u.link} className="p-5 rounded-xl border border-gray-200 hover:border-indigo-200 hover:bg-indigo-50/20 transition group">
                <p className="font-semibold text-gray-900 text-sm mb-1.5 group-hover:text-primary transition">{u.vertical}</p>
                <p className="text-gray-400 text-xs">{u.examples}</p>
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-8 mb-12 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Start deflecting support tickets today</h3>
            <p className="text-gray-500 mb-5">Trains on your Zendesk and Confluence. No per-conversation fees. 14-day free trial — no credit card.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/sign-up" className="btn-primary px-6 py-3 rounded-xl font-semibold text-white bg-primary hover:bg-indigo-700 transition inline-block">
                Start free trial →
              </Link>
              <Link href="/solutions/customer-support" className="px-6 py-3 rounded-xl font-semibold text-primary bg-white border border-indigo-200 hover:bg-indigo-50 transition inline-block">
                See customer support features →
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
            <Link href="/solutions/customer-support" className="text-primary underline underline-offset-2">NexaGPT for customer support →</Link>
            <Link href="/features/train-on-zendesk" className="text-primary underline underline-offset-2">Train on Zendesk →</Link>
            <Link href="/features/train-on-confluence" className="text-primary underline underline-offset-2">Train on Confluence →</Link>
            <Link href="/blog/chatbot-for-customer-service" className="text-primary underline underline-offset-2">Customer service chatbot guide →</Link>
            <Link href="/intercom-alternative" className="text-primary underline underline-offset-2">NexaGPT vs Intercom →</Link>
          </div>

        </div>
      </div>
    </>
  );
}

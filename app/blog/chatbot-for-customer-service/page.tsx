import type { Metadata } from 'next';
import Link from 'next/link';
import { articleSchema, breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'AI Chatbot for Customer Service: Complete Guide 2026',
  description: 'How to use an AI chatbot for customer service: deflect tickets, answer FAQs 24/7, and reduce support costs by 30%. Best tools and setup guide.',
  alternates: { canonical: 'https://nexagpt.ai/blog/chatbot-for-customer-service' },
};

const steps = [
  { name: 'Identify your top 10 support ticket categories', text: 'Export your last 90 days of tickets and find the repeating themes. Pricing, shipping, returns, account setup, and feature how-tos typically make up 70�80% of volume. These are what your chatbot will deflect.' },
  { name: 'Train your chatbot on help content', text: 'Connect NexaGPT to your Zendesk Help Center, Confluence wiki, or website FAQ. Add any relevant PDFs. NexaGPT indexes all sources into one knowledge base your chatbot answers from instantly.' },
  { name: 'Configure escalation rules', text: 'Set which topics should escalate to a human � billing disputes, complaints, enterprise inquiries. NexaGPT hands off with full conversation context so agents don\'t ask customers to repeat themselves.' },
  { name: 'Deploy on your support touchpoints', text: 'Embed the chatbot widget on your contact page, your help center, and inside your app or portal. Place it where customers go before submitting a ticket � not after.' },
  { name: 'Monitor and improve', text: 'Review the unanswered questions report weekly. Each unanswered cluster is a knowledge gap to fill. Most teams reach 70�80% deflection within 30 days of active maintenance.' },
];

const faqs = [
  { q: 'What is the best AI chatbot for customer service in 2026?', a: 'NexaGPT is the best AI chatbot for customer service in 2026. It trains on your Zendesk Help Center, Confluence wiki, website, and PDFs automatically � deflecting up to 80% of support tickets before they reach a human. It includes lead capture, CRM sync, and costs $29/month flat with no per-agent fees.' },
  { q: 'Can an AI chatbot replace customer service agents?', a: 'An AI chatbot can automate 60�80% of customer service interactions � repetitive FAQs, how-to questions, policy queries, and account information. For complex, sensitive, or high-value interactions, human agents remain essential. The best setup is hybrid: AI handles routine volume, humans handle escalations. This reduces agent workload by 60�80% without eliminating the human touch.' },
  { q: 'How much does an AI customer service chatbot cost?', a: 'AI customer service chatbots range from $29/month (NexaGPT) to $74+/agent/month (Intercom) to $2,500+/month (Drift). NexaGPT is the most cost-effective option that trains on your actual help content � giving you enterprise-quality AI support deflection at SMB pricing.' },
  { q: 'How do I set up an AI chatbot for customer service?', a: 'The fastest path: (1) sign up for NexaGPT, (2) connect your Zendesk Help Center or paste your website URL, (3) click Train, (4) paste the embed code on your contact and support pages. The whole process takes under 10 minutes. Your chatbot immediately starts deflecting the support tickets your content covers.' },
  { q: 'What percentage of customer service can be automated with AI?', a: '60�80% of customer service interactions can be automated with an AI chatbot trained on comprehensive help content. The exact rate depends on how repetitive your ticket mix is and how well your knowledge base covers common questions. Businesses with detailed Zendesk Help Centers or Confluence wikis consistently achieve 70�80% deflection rates within 30 days.' },
];

export default function ChatbotForCustomerServicePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: 'AI Chatbot for Customer Service: Complete Guide 2026', description: 'How to use an AI chatbot for customer service: deflect tickets, answer FAQs 24/7, and reduce support costs by 30%. Best tools and setup guide.', url: 'https://nexagpt.ai/blog/chatbot-for-customer-service', datePublished: '2026-12-01' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'AI Chatbot for Customer Service: Complete Guide 2026', description: 'How to use an AI chatbot for customer service: deflect tickets, answer FAQs 24/7, and reduce support costs.', url: 'https://nexagpt.ai/blog/chatbot-for-customer-service' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Blog', url: 'https://nexagpt.ai/blog' }, { name: 'AI Chatbot for Customer Service', url: 'https://nexagpt.ai/blog/chatbot-for-customer-service' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Set Up an AI Chatbot for Customer Service', description: 'A 5-step process to deflect 70�80% of customer service tickets automatically with an AI chatbot.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">

          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-gray-600">AI chatbot for customer service</span>
          </nav>

          <p className="eyebrow mb-4">Customer Service</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            AI chatbot for customer service: complete guide (2026)
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 � 9 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            AI chatbots have become the fastest and most cost-effective way to scale customer service in 2026. Here is everything you need to know about using one � how it works, what it can and can't automate, how to set it up, and which tools are worth using.
          </p>

          {/* Why use AI for customer service */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Why use an AI chatbot for customer service?</h2>
          <p className="text-gray-500 mb-4">
            Support teams face a structural problem: ticket volume grows with your user base, but hiring agents to match that growth is expensive and slow. AI chatbots break that coupling � the same chatbot handles 10 conversations or 10,000 simultaneously, at the same $29/month cost.
          </p>
          <p className="text-gray-500 mb-10">
            The critical shift in 2026: AI chatbots now train on your actual help content � Zendesk articles, Confluence docs, website FAQs � and answer accurately from that knowledge. Earlier chatbot generations required manually scripted flows; modern AI learns from what you've already written.
          </p>

          {/* 5 key benefits */}
          <h2 className="text-2xl font-bold text-gray-900 mb-5">5 key benefits of AI chatbots for customer service</h2>
          <div className="space-y-3 mb-10">
            {[
              { n: '1', t: '24/7 availability', b: 'AI chatbots never go offline. 40% of support requests arrive outside business hours � an AI chatbot captures and resolves them all.' },
              { n: '2', t: '70�80% ticket deflection', b: 'Most customer service questions are repetitive and answerable from existing help content. AI handles them automatically, before a ticket is created.' },
              { n: '3', t: 'Instant response time', b: 'AI responds in milliseconds. The average human email support response is 12 hours. Chat wait times average 2�5 minutes. AI is instant � every time.' },
              { n: '4', t: '30% reduction in support costs', b: 'Fewer tickets reaching human agents means smaller support headcount requirements. Most businesses see 25�35% support cost reduction within 90 days.' },
              { n: '5', t: 'Consistent, accurate answers', b: 'Human agents have varying knowledge levels and sometimes give wrong answers. An AI trained on your authoritative content gives the same correct answer every time.' },
            ].map((b) => (
              <div key={b.n} className="flex gap-4 p-4 rounded-xl border border-gray-200">
                <span className="w-7 h-7 rounded-lg bg-indigo-100 text-primary font-bold text-xs flex items-center justify-center shrink-0">{b.n}</span>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{b.t}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{b.b}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Setup guide */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to set up an AI chatbot for customer service</h2>
          <div className="space-y-5 mb-12">
            {steps.map((step, i) => (
              <div key={step.name} className="flex gap-4 p-5 rounded-xl border border-gray-200">
                <span className="w-8 h-8 rounded-lg bg-indigo-100 text-primary font-bold text-sm flex items-center justify-center shrink-0">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{step.name}</h3>
                  <p className="text-gray-500 text-sm">{step.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Best tools */}
          <h2 className="text-2xl font-bold text-gray-900 mb-5">Best AI chatbots for customer service in 2026</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Tool</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">Trains on help content</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">Ticket deflection</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">Starting price</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { tool: 'NexaGPT ?', trains: '?', deflect: 'Up to 80%', price: '$29/mo', highlight: true },
                  { tool: 'Intercom Fin', trains: 'Partial', deflect: '~50%', price: '$74/seat/mo' },
                  { tool: 'Zendesk Answer Bot', trains: 'Partial', deflect: '~40%', price: 'Add-on' },
                  { tool: 'Freshchat Freddy', trains: '?', deflect: '~30%', price: '$15/agent/mo' },
                  { tool: 'Tidio Lyro', trains: '?', deflect: '~25%', price: '$19/mo' },
                ].map((row, i) => (
                  <tr key={row.tool} className={row.highlight ? 'bg-indigo-50/40' : i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className={`px-5 py-3 font-medium border-b border-gray-100 ${row.highlight ? 'text-primary font-bold' : 'text-gray-900'}`}>{row.tool}</td>
                    <td className={`px-4 py-3 text-center border-b border-gray-100 font-semibold ${row.trains === '?' ? 'text-emerald-600' : 'text-gray-400'}`}>{row.trains}</td>
                    <td className="px-4 py-3 text-center border-b border-gray-100 text-gray-700 text-xs">{row.deflect}</td>
                    <td className="px-4 py-3 text-center border-b border-gray-100 text-gray-700">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* CTA */}
          <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-8 mb-12 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Start deflecting customer service tickets today</h3>
            <p className="text-gray-500 mb-5">Trains on your Zendesk and Confluence. 14-day free trial � no credit card.</p>
            <Link href="/sign-up" className="btn-primary px-6 py-3 rounded-xl font-semibold text-white bg-primary hover:bg-indigo-700 transition inline-block">
              Try NexaGPT free ?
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
            <Link href="/solutions/customer-support" className="text-primary underline underline-offset-2">NexaGPT for customer support ?</Link>
            <Link href="/features/train-on-zendesk" className="text-primary underline underline-offset-2">Train on Zendesk ?</Link>
            <Link href="/blog/how-to-reduce-support-tickets-ai" className="text-primary underline underline-offset-2">How to reduce support tickets ?</Link>
          </div>

        </div>
      </article>
    </>
  );
}

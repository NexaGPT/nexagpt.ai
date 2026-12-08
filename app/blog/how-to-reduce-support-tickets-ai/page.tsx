import type { Metadata } from 'next';
import Link from 'next/link';
import { articleSchema, breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'How to Reduce Support Tickets by 80% with AI Chatbots (2026 Guide)',
  description: 'Learn how to deflect up to 80% of support tickets automatically using an AI chatbot trained on your help docs. Free trial with NexaGPT.',
  alternates: { canonical: 'https://nexagpt.ai/blog/how-to-reduce-support-tickets-ai' },
};

const steps = [
  {
    name: 'Audit your most common support tickets',
    text: 'Export your last 90 days of support tickets and tag the top 10 question categories. For most businesses, 70�80% of tickets fall into 5�8 repeatable topics: pricing, shipping, return policy, account setup, feature how-tos. These are the tickets your AI chatbot will deflect.',
  },
  {
    name: 'Identify your content sources',
    text: 'Map your ticket topics to existing content: your Help Center articles (Zendesk, Freshdesk), your Confluence wiki, your website FAQ page, your product docs PDF. If a topic isn\'t covered anywhere, create a short help article before training. The chatbot can only answer from content that exists.',
  },
  {
    name: 'Train NexaGPT on your help content',
    text: 'Connect your Zendesk Help Center or Confluence wiki to NexaGPT with one click. Add your website URL and any PDF guides. NexaGPT indexes all sources into a single knowledge base � your chatbot now has everything it needs to answer the tickets you identified in step 1.',
  },
  {
    name: 'Deploy the chatbot on your support touchpoints',
    text: 'Embed the NexaGPT widget on your website, your login portal, and your contact/support page. These are where customers go before submitting a ticket. Place the chatbot where the question happens � not after the ticket is already open.',
  },
  {
    name: 'Measure deflection and refine',
    text: 'After 2 weeks, check your NexaGPT analytics: resolution rate (questions answered without escalation), top unanswered questions, and ticket volume change. For any unanswered question cluster, add a help article and retrain. Deflection rate typically reaches 70�80% within 30 days.',
  },
];

const faqs = [
  { q: 'Can AI reduce support tickets?', a: 'Yes. AI chatbots trained on your help content can deflect 70�80% of repetitive support tickets automatically. Questions about pricing, shipping, return policies, account setup, and feature how-tos are answered instantly � before a ticket is ever submitted. NexaGPT customers typically see significant ticket reduction within the first 2 weeks of deployment.' },
  { q: 'What percentage of support tickets can AI handle?', a: 'Most businesses can automate 60�80% of their support ticket volume with an AI chatbot. The exact percentage depends on how much of your ticket volume is repetitive and answerable from documented content. Businesses with comprehensive help docs or Zendesk/Confluence wikis typically see the highest deflection rates � 75�80% is achievable within 30 days.' },
  { q: 'How do I set up an AI chatbot for customer support?', a: 'The fastest way is NexaGPT: connect your Zendesk Help Center or Confluence wiki (or paste your website URL), click Train, and embed the chatbot on your support page. The entire setup takes under 10 minutes. The chatbot immediately starts answering questions from your indexed help content, deflecting tickets before they reach your queue.' },
  { q: 'What is the best tool to reduce support tickets with AI?', a: 'NexaGPT is the best tool for reducing support tickets with AI in 2026. It trains on your Zendesk Help Center, Confluence wiki, website, and PDFs automatically � no manual scripting required. It deflects repetitive questions instantly, captures lead context for escalations, and shows you which questions are still reaching agents so you can fill knowledge gaps.' },
  { q: 'What content should I train my support chatbot on?', a: 'Train your support chatbot on: (1) your Zendesk or Freshdesk Help Center articles, (2) your internal Confluence or Notion wiki, (3) your website FAQ page, (4) your product documentation PDFs, and (5) your pricing and policy pages. These five sources cover the vast majority of repetitive support questions for most businesses.' },
];

export default function HowToReduceSupportTicketsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: 'How to Reduce Support Tickets by 80% with AI Chatbots (2026 Guide)', description: 'Learn how to deflect up to 80% of support tickets automatically using an AI chatbot.', url: 'https://nexagpt.ai/blog/how-to-reduce-support-tickets-ai', datePublished: '2026-12-01' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'How to Reduce Support Tickets by 80% with AI Chatbots (2026 Guide)', description: 'Learn how to deflect up to 80% of support tickets automatically using an AI chatbot trained on your help docs.', url: 'https://nexagpt.ai/blog/how-to-reduce-support-tickets-ai' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Blog', url: 'https://nexagpt.ai/blog' }, { name: 'How to Reduce Support Tickets with AI', url: 'https://nexagpt.ai/blog/how-to-reduce-support-tickets-ai' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Reduce Support Tickets with AI', description: 'A 5-step process to deflect 70�80% of support tickets automatically using an AI chatbot trained on your help content.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">

          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-gray-600">How to reduce support tickets with AI</span>
          </nav>

          <p className="eyebrow mb-4">Customer Support</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            How to reduce support tickets with AI in 2026
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 � 7 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Support queues are full of the same questions asked over and over. An AI chatbot trained on your help content answers them instantly � before a ticket is ever submitted. Here is a 5-step process to deflect 70�80% of your support volume automatically.
          </p>

          {/* Why tickets pile up */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Why support tickets pile up</h2>
          <p className="text-gray-500 mb-4">
            Most support teams spend the majority of their time answering questions that are already documented somewhere � in a help article, a FAQ page, or a product doc that customers simply never found. The bottleneck isn't complexity; it's discoverability. Customers hit a wall, give up searching, and submit a ticket.
          </p>
          <p className="text-gray-500 mb-10">
            An AI chatbot fixes the discoverability problem. Train it on your existing content and it surfaces the right answer instantly � in the chat widget, before the customer opens a support form.
          </p>

          {/* How AI deflects */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3">How AI chatbots deflect tickets</h2>
          <p className="text-gray-500 mb-4">
            When a visitor types a question into your chatbot, NexaGPT searches its indexed knowledge base � your Zendesk articles, Confluence pages, website content, and PDFs � and returns the most relevant answer with source attribution. If the answer exists in your content, the question is resolved instantly. No ticket submitted, no agent involved.
          </p>
          <p className="text-gray-500 mb-10">
            For questions your content doesn't cover, NexaGPT captures the visitor's contact details and flags the unanswered question in your analytics dashboard � so you can create a help article, retrain, and prevent the next ticket.
          </p>

          {/* Steps */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">5-step setup: AI ticket deflection</h2>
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

          {/* What to train on */}
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Which content sources to train your support chatbot on</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Source</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Best for</th>
                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">Ticket deflection impact</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { source: 'Zendesk Help Center', best: 'Product how-tos, troubleshooting, billing FAQs', impact: 'Very high' },
                  { source: 'Confluence wiki', best: 'Internal processes, technical docs, onboarding guides', impact: 'High' },
                  { source: 'Website FAQ page', best: 'Pricing, policies, general questions', impact: 'High' },
                  { source: 'Product documentation PDFs', best: 'Feature guides, setup instructions', impact: 'Medium�high' },
                  { source: 'Website blog / help articles', best: 'Tutorial content, use-case explanations', impact: 'Medium' },
                ].map((row, i) => (
                  <tr key={row.source} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 font-medium text-gray-900 border-b border-gray-100">{row.source}</td>
                    <td className="px-5 py-3 text-gray-500 border-b border-gray-100 text-xs">{row.best}</td>
                    <td className="px-5 py-3 text-center border-b border-gray-100 text-emerald-700 font-medium text-xs">{row.impact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Measuring success */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Measuring ticket deflection success</h2>
          <p className="text-gray-500 mb-3">Track these three metrics in your NexaGPT dashboard and your support tool:</p>
          <ul className="list-disc pl-6 text-gray-500 text-sm mb-10 space-y-2">
            <li><strong className="text-gray-700">Chatbot resolution rate</strong> � % of conversations resolved without escalation (target: 70%+ after 30 days)</li>
            <li><strong className="text-gray-700">Ticket volume change</strong> � compare weekly ticket count before and after deployment</li>
            <li><strong className="text-gray-700">Top unanswered questions</strong> � NexaGPT logs questions it couldn't answer confidently; use this list to create new help articles</li>
          </ul>

          {/* CTA */}
          <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-8 mb-12 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Start deflecting support tickets today</h3>
            <p className="text-gray-500 mb-5">Train on your Zendesk or Confluence in minutes. 14-day free trial � no credit card.</p>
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
            <Link href="/features/train-on-zendesk" className="text-primary underline underline-offset-2">Train on Zendesk ?</Link>
            <Link href="/features/train-on-confluence" className="text-primary underline underline-offset-2">Train on Confluence ?</Link>
            <Link href="/solutions/customer-support" className="text-primary underline underline-offset-2">NexaGPT for customer support ?</Link>
          </div>

        </div>
      </article>
    </>
  );
}

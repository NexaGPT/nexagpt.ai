import type { Metadata } from 'next';
import { breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';
export const metadata: Metadata = {
  title: 'Chatbot Analytics Dashboard — Top Questions, Drop-off & Engagement | NexaGPT',
  description: 'NexaGPT analytics shows your top visitor questions, conversation drop-off points, and page-level engagement. Improve your chatbot with real data.',
  alternates: { canonical: 'https://nexagpt.ai/features/analytics' },
};
const faqs = [
  { q: 'What does the NexaGPT analytics dashboard show?', a: 'Top visitor questions, unanswered queries, conversation volume over time, drop-off points, lead conversion rate, and page-level engagement.' },
  { q: 'How do I use analytics to improve my chatbot?', a: 'Review the "unanswered questions" report to find gaps in your knowledge base, then add those topics to your sources.' },
  { q: 'Is analytics available on the free trial?', a: 'Yes. Full analytics dashboard is available on all plans including the 14-day free trial.' },
];
const howTo = howToSchema({
  name: 'How to Track AI Chatbot Analytics with NexaGPT',
  description: 'Step-by-step guide to using the NexaGPT analytics dashboard to improve your chatbot.',
  steps: [
    { name: 'Open the analytics dashboard', text: 'Log in to your NexaGPT account and navigate to the Analytics tab in your chatbot dashboard.' },
    { name: 'View the top questions report', text: 'Review the most frequently asked visitor questions to understand what your audience needs most.' },
    { name: 'Check drop-off points', text: 'Identify conversations where visitors abandoned the chat and use those insights to improve your knowledge base.' },
    { name: 'Export data', text: 'Export conversation analytics as CSV to share with your team or integrate with your reporting tools.' },
  ],
});

export default function AnalyticsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Chatbot Analytics Dashboard', description: 'NexaGPT analytics shows your top visitor questions, conversation drop-off points, and page-level engagement. Improve your chatbot with real data.', url: 'https://nexagpt.ai/features/analytics' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Features', url: 'https://nexagpt.ai/features' }, { name: 'Analytics', url: 'https://nexagpt.ai/features/analytics' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howTo) }} />
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Analytics</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">Chatbot Analytics Dashboard</h1>
          <p className="text-xl text-gray-600 mb-10">NexaGPT's analytics dashboard shows exactly what your visitors are asking, where conversations drop off, and which pages drive the most chatbot engagement — so you can continuously improve your chatbot's accuracy and coverage.</p>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '❓', t: 'Top questions report', b: 'See the most-asked questions across all your chatbot conversations. Find knowledge gaps instantly.' },
              { icon: '📉', t: 'Drop-off analysis', b: 'Identify where visitors abandon conversations to fix friction points and improve completion rates.' },
              { icon: '📊', t: 'Lead conversion rate', b: 'Track how many chatbot conversations result in a captured lead, segmented by page and source.' },
            ].map((f) => (<div key={f.t} className="card"><div className="text-3xl mb-3">{f.icon}</div><h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2><p className="text-gray-500 text-sm">{f.b}</p></div>))}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">{faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}</div>
        </div>
      </section>
      <CTABanner heading="Know exactly what your visitors are asking" sub="Analytics dashboard included on all plans. Free trial." />
    </>
  );
}

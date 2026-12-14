import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'AI Chatbot for HR — Employee Q&A and Onboarding Automation | NexaGPT',
  description: 'NexaGPT for HR: answer employee policy questions, automate onboarding, reduce HR ticket volume — trained on your employee handbook and HR docs. Free trial.',
  alternates: { canonical: `${SITE_URL}/solutions/hr` },
};

const faqs = [
  { q: 'How can a chatbot help an HR team?', a: 'HR chatbots answer the high volume of repetitive employee questions that consume HR team time: "How many vacation days do I have?", "What is the parental leave policy?", "How do I submit an expense?" — trained on your employee handbook, NexaGPT answers these instantly so HR teams focus on strategic work.' },
  { q: 'Can NexaGPT train on our employee handbook?', a: 'Yes. Upload your employee handbook, HR policy documents, and onboarding guides as PDFs. NexaGPT indexes them and answers employee questions from your specific policies — not generic HR advice.' },
  { q: 'Is employee data kept private with NexaGPT?', a: 'Yes. NexaGPT stores your content in encrypted databases. Your HR documents are used only to power your internal chatbot. For enterprise compliance, NexaGPT offers dedicated infrastructure on paid plans.' },
];

export default function HRSolutionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'Solutions', url: `${SITE_URL}/solutions` }, { name: 'HR', url: `${SITE_URL}/solutions/hr` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <p className="eyebrow mb-4">HR & People Ops</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">AI Chatbot for HR Teams</h1>
          <p className="text-xl text-gray-600 mb-10">HR teams answer the same 30 employee questions every week. NexaGPT answers them automatically — trained on your employee handbook, benefits guides, and HR policies — giving HR teams back hours every week.</p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '📖', t: 'Policy Q&A', b: 'Answers leave, benefits, and expense questions from your employee handbook instantly.' },
              { icon: '🚀', t: 'Automates onboarding', b: 'Guides new hires through Day 1 checklists, IT setup, and company policies conversationally.' },
              { icon: '⏰', t: 'Saves HR hours', b: 'Deflects 70%+ of repetitive HR queries. HR teams focus on strategic work, not repeating policy answers.' },
            ].map((f) => (<div key={f.t} className="card"><div className="text-3xl mb-3">{f.icon}</div><h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2><p className="text-gray-500 text-sm">{f.b}</p></div>))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">{faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}</div>
        </div>
      </section>

      <div className="container-lg max-w-4xl pb-4 flex flex-wrap gap-4 text-sm text-gray-500">
        <span>Related:</span>
        <Link href="/features/train-on-notion" className="text-primary underline underline-offset-2">Train on Notion HR docs →</Link>
        <Link href="/blog/how-to-train-chatbot-on-pdf" className="text-primary underline underline-offset-2">Train on PDF handbooks →</Link>
        <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
      </div>

      <CTABanner heading="Answer employee questions automatically 24/7" sub="Trains on your HR handbook. Reduces HR tickets. Free trial." />
    </>
  );
}

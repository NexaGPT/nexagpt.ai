import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'AI Chatbot for Financial Services — Answer Client Questions 24/7 | NexaGPT',
  description: 'NexaGPT for financial services: answer client FAQs, guide product inquiries, reduce call volume — trained on your financial product documentation. Free trial.',
  alternates: { canonical: `${SITE_URL}/solutions/finance` },
};

const faqs = [
  { q: 'How can a chatbot help financial services businesses?', a: 'A financial services chatbot answers the high volume of product and account questions clients ask repeatedly: "What is the minimum deposit?", "What fees does this account charge?", "How do I transfer funds?" — trained on your product documentation, NexaGPT answers these accurately 24/7, reducing call center volume and improving client experience.' },
  { q: 'Is a chatbot compliant for use in financial services?', a: 'NexaGPT provides accurate information from your documentation and clearly identifies itself as an AI assistant, not a licensed financial advisor. For regulated financial advice, the chatbot escalates to a licensed professional. It is designed to inform and qualify, not to replace licensed advisory roles or make regulated financial recommendations.' },
  { q: 'Can NexaGPT train on financial product documents?', a: 'Yes. Upload your product disclosure statements, fee schedules, account terms, and FAQ documents as PDFs. NexaGPT indexes them and answers client questions from your specific product documentation.' },
];

export default function FinanceSolutionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'Solutions', url: `${SITE_URL}/solutions` }, { name: 'Financial Services', url: `${SITE_URL}/solutions/finance` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <p className="eyebrow mb-4">Financial Services</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">AI Chatbot for Financial Services</h1>
          <p className="text-xl text-gray-600 mb-10">Financial clients ask the same product questions repeatedly. NexaGPT answers from your product documentation — fees, minimums, terms, and account features — 24/7, reducing call volume and onboarding friction.</p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '💼', t: 'Product FAQ automation', b: 'Answers account fees, minimums, transfer processes, and eligibility from your product docs instantly.' },
              { icon: '📞', t: 'Reduces call volume', b: 'Deflects 60–80% of repetitive client inquiries before they reach your contact center.' },
              { icon: '🎯', t: 'Qualifies prospects', b: 'Captures intent signals and routes high-value prospects to advisors at the right moment.' },
            ].map((f) => (<div key={f.t} className="card"><div className="text-3xl mb-3">{f.icon}</div><h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2><p className="text-gray-500 text-sm">{f.b}</p></div>))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">{faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}</div>
        </div>
      </section>

      <div className="container-lg max-w-4xl pb-4 flex flex-wrap gap-4 text-sm text-gray-500">
        <span>Related:</span>
        <Link href="/blog/how-to-train-chatbot-on-pdf" className="text-primary underline underline-offset-2">Train on financial product PDFs →</Link>
        <Link href="/solutions/customer-support" className="text-primary underline underline-offset-2">Customer support solution →</Link>
        <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
      </div>

      <CTABanner heading="Reduce financial services call volume with AI" sub="Trains on your product docs. Compliant escalation. Free trial." />
    </>
  );
}

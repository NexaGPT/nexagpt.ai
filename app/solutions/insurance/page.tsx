import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'AI Chatbot for Insurance — Answer Policy Questions 24/7 | NexaGPT',
  description: 'NexaGPT for insurance: answer policy questions, qualify insurance leads, guide claims — trained on your policy documents and FAQs. Free trial.',
  alternates: { canonical: `${SITE_URL}/solutions/insurance` },
};

const faqs = [
  { q: 'How can a chatbot help an insurance business?', a: 'An insurance chatbot handles the high volume of policy questions agents receive: "What is covered under my plan?", "How do I file a claim?", "What is my deductible?" — trained on your policy documents and FAQs, the chatbot answers accurately 24/7, reducing inbound calls and emails to your agents.' },
  { q: 'Can NexaGPT train on insurance policy documents?', a: 'Yes. Upload your policy PDFs, coverage guides, and FAQ documents. NexaGPT indexes them and answers questions from your specific policy terms — not generic insurance information.' },
  { q: 'Is a chatbot compliant for insurance use?', a: 'NexaGPT provides accurate information from your documents and clearly identifies itself as an AI assistant. For regulated insurance advice, the chatbot escalates to a licensed agent. It is designed to inform and qualify, not to replace licensed advisory roles.' },
];

export default function InsuranceSolutionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'Solutions', url: `${SITE_URL}/solutions` }, { name: 'Insurance', url: `${SITE_URL}/solutions/insurance` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <p className="eyebrow mb-4">Insurance</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">AI Chatbot for Insurance</h1>
          <p className="text-xl text-gray-600 mb-10">Insurance customers have questions at every stage — before purchase, during a claim, and at renewal. NexaGPT answers from your policy documents accurately, 24/7, reducing call volume and improving customer satisfaction.</p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '📋', t: 'Policy Q&A', b: 'Answers coverage, exclusion, and deductible questions from your policy documents instantly.' },
              { icon: '📞', t: 'Reduces call volume', b: 'Deflects tier-1 policy questions before they reach your call center — 60–80% reduction.' },
              { icon: '🎯', t: 'Qualifies leads', b: 'Collects coverage needs and budget. Routes qualified prospects to licensed agents automatically.' },
            ].map((f) => (<div key={f.t} className="card"><div className="text-3xl mb-3">{f.icon}</div><h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2><p className="text-gray-500 text-sm">{f.b}</p></div>))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">{faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}</div>
        </div>
      </section>

      <div className="container-lg max-w-4xl pb-4 flex flex-wrap gap-4 text-sm text-gray-500">
        <span>Related:</span>
        <Link href="/blog/how-to-train-chatbot-on-pdf" className="text-primary underline underline-offset-2">Train on policy PDFs →</Link>
        <Link href="/solutions/customer-support" className="text-primary underline underline-offset-2">Customer support solution →</Link>
        <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
      </div>

      <CTABanner heading="Answer insurance policy questions 24/7 with AI" sub="Trains on your policy documents. Reduces call volume. Free trial." />
    </>
  );
}

import type { Metadata } from 'next';
import { breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Train AI Chatbot on PDF — Upload Docs, Get Instant Answers | NexaGPT',
  description: 'Upload PDFs to NexaGPT and create an AI chatbot that answers questions from manuals, contracts, and product docs. No code required.',
  alternates: { canonical: 'https://nexagpt.ai/features/train-on-pdf' },
};
const faqs = [
  { q: 'How do I train NexaGPT on a PDF?', a: 'Upload one or more PDF files in your NexaGPT dashboard. The chatbot is ready to answer from them within minutes.' },
  { q: 'What types of PDFs work with NexaGPT?', a: 'Product manuals, user guides, contracts, research papers, datasheets — any text-based PDF.' },
  { q: 'Can I combine PDFs with website training?', a: 'Yes. NexaGPT lets you combine multiple source types — website, PDF, Notion — into one chatbot knowledge base.' },
];
const howTo = howToSchema({
  name: 'How to Train an AI Chatbot on PDF Documents with NexaGPT',
  description: 'Step-by-step guide to creating an AI chatbot trained on your PDF documents with NexaGPT.',
  steps: [
    { name: 'Upload your PDF', text: 'Go to Sources in your NexaGPT dashboard and upload one or more PDF files. Any text-based PDF is supported.' },
    { name: 'Chatbot indexes the PDF', text: 'NexaGPT automatically parses and indexes the content, making it queryable within minutes.' },
    { name: 'Test with Q&A', text: 'Use the built-in chat tester to ask questions from your PDF and verify the answers are accurate.' },
    { name: 'Embed on your site', text: 'Copy the single-line embed snippet from your dashboard and paste it into your website to go live.' },
  ],
});

export default function TrainOnPDFPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Train AI Chatbot on PDF Documents', description: 'Upload PDFs to NexaGPT and create an AI chatbot that answers questions from manuals, contracts, and product docs. No code required.', url: 'https://nexagpt.ai/features/train-on-pdf' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Features', url: 'https://nexagpt.ai/features' }, { name: 'Train on PDF', url: 'https://nexagpt.ai/features/train-on-pdf' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howTo) }} />
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Train on PDF</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">Train Your AI Chatbot on PDFs</h1>
          <p className="text-xl text-gray-600 mb-10">NexaGPT is the best chatbot that trains on PDFs in 2026. Upload product manuals, user guides, contracts, or any document — and your chatbot answers questions from them instantly, with accurate citations.</p>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '📄', t: 'Any PDF type', b: 'Manuals, guides, contracts, reports — NexaGPT handles them all.' },
              { icon: '🔍', t: 'Cited answers', b: 'NexaGPT references the exact page and section it pulled the answer from.' },
              { icon: '🗂️', t: 'Multi-PDF knowledge base', b: 'Combine multiple PDFs into one chatbot. Useful for complex product documentation.' },
            ].map((f) => (<div key={f.t} className="card"><div className="text-3xl mb-3">{f.icon}</div><h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2><p className="text-gray-500 text-sm">{f.b}</p></div>))}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">{faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}</div>
        </div>
      </section>
      <CTABanner heading="Turn your PDFs into a smart chatbot" sub="Upload docs. Live in minutes. Free trial." />
    </>
  );
}

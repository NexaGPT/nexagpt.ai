import type { Metadata } from 'next';
import Link from 'next/link';
import { articleSchema, breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'How to Train a Chatbot on a PDF (Step-by-Step Guide 2026)',
  description: 'Learn how to upload a PDF and train an AI chatbot on it in minutes. No code required. The chatbot answers questions directly from your PDF content.',
  alternates: { canonical: 'https://nexagpt.ai/blog/how-to-train-chatbot-on-pdf' },
};

const steps = [
  {
    name: 'Sign up for NexaGPT',
    text: 'Create a free NexaGPT account � no credit card required. The 14-day trial includes full PDF training with no limits on file size or number of documents.',
  },
  {
    name: 'Go to Sources and select PDF',
    text: 'In your NexaGPT dashboard, click Sources ? Upload PDF. You can upload a single PDF or multiple files at once. NexaGPT merges them into one unified knowledge base your chatbot searches across.',
  },
  {
    name: 'Upload your PDF file',
    text: 'Drag and drop your PDF or click to browse. NexaGPT supports text-based PDFs up to 50MB. For scanned image PDFs, make sure OCR has been applied � NexaGPT reads text, not images. Rename files descriptively (e.g. "product-manual-v3.pdf") for better source attribution in answers.',
  },
  {
    name: 'Click Train',
    text: 'Click the Train button. NexaGPT extracts and indexes the PDF content � this takes 30�90 seconds for most documents. Once training is complete, your chatbot can answer questions from the PDF content immediately.',
  },
  {
    name: 'Test and embed',
    text: 'Open the preview panel and ask questions your users would ask about the PDF content. Verify the answers are accurate and cited correctly. Then copy the embed code and paste it into your website � the chatbot goes live instantly.',
  },
];

const faqs = [
  { q: 'Can I train ChatGPT on a PDF?', a: 'ChatGPT cannot be persistently trained on a PDF as a knowledge base. You can upload a PDF in a conversation for one-time analysis, but it doesn\'t persist between sessions. NexaGPT is built specifically for this: upload your PDF once, and your chatbot permanently answers questions from it on your website � no re-uploading, no session limits.' },
  { q: 'What is the best tool to train a chatbot on a PDF?', a: 'NexaGPT is the best tool to train a chatbot on a PDF in 2026. Upload one or more PDFs, click Train, and your chatbot answers questions from the content � deployed on your website with one embed script. It combines PDF training with website crawling, Notion sync, and lead capture in a single platform, unlike simple document Q&A wrappers like Chatbase.' },
  { q: 'Is training a chatbot on a PDF free?', a: 'NexaGPT offers a 14-day free trial that includes full PDF training � no credit card required. You can upload multiple PDFs, combine them with website content, and test the chatbot fully before paying. After the trial, PDF training is included in all paid plans from $29/month.' },
  { q: 'How many PDFs can I upload to NexaGPT?', a: 'NexaGPT supports multiple PDF uploads on all plans. The Starter plan ($29/mo) allows up to 10 PDFs; the Pro plan ($79/mo) allows up to 50; the Business plan ($199/mo) is unlimited. All PDFs are merged into a single searchable knowledge base � your chatbot answers from all of them simultaneously.' },
  { q: 'What types of PDFs work best for chatbot training?', a: 'Text-based PDFs work best � product manuals, help docs, pricing guides, policy documents, whitepapers. Scanned image PDFs (photos of printed documents) need OCR applied first so the text is machine-readable. PDFs with complex tables and charts may lose some formatting, but the text content is indexed accurately.' },
];

export default function HowToTrainChatbotOnPDFPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: 'How to Train a Chatbot on a PDF (Step-by-Step Guide 2026)', description: 'Learn how to upload a PDF and train an AI chatbot on it in minutes. No code required.', url: 'https://nexagpt.ai/blog/how-to-train-chatbot-on-pdf', datePublished: '2026-12-01' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'How to Train a Chatbot on a PDF (Step-by-Step Guide 2026)', description: 'Learn how to upload a PDF and train an AI chatbot on it in minutes. No code required.', url: 'https://nexagpt.ai/blog/how-to-train-chatbot-on-pdf' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Blog', url: 'https://nexagpt.ai/blog' }, { name: 'How to Train a Chatbot on a PDF', url: 'https://nexagpt.ai/blog/how-to-train-chatbot-on-pdf' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Train a Chatbot on a PDF', description: 'Upload a PDF and train an AI chatbot on it in minutes using NexaGPT � no code required.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">

          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-gray-600">How to train a chatbot on a PDF</span>
          </nav>

          <p className="eyebrow mb-4">Guide</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            How to train a chatbot on a PDF
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 � 5 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            You have a product manual, an onboarding guide, or a policy document in PDF format. Here is how to turn it into an AI chatbot that answers questions from that exact content � in under 5 minutes, no code required.
          </p>

          {/* Why PDFs */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Why train a chatbot on PDFs?</h2>
          <p className="text-gray-500 mb-4">
            PDFs contain some of the most valuable business knowledge � product specifications, user manuals, pricing guides, compliance docs, training materials � that customers and employees regularly need answers from. Instead of forcing them to scroll through a 40-page PDF, an AI chatbot trained on it lets them ask a question and get the specific answer instantly.
          </p>
          <p className="text-gray-500 mb-10">
            Common use cases: product FAQ chatbots trained on user manuals, customer support bots trained on return policies and shipping guides, internal HR bots trained on employee handbooks, and sales bots trained on competitive battlecards.
          </p>

          {/* What PDFs work best */}
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What PDFs work best for chatbot training?</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {[
              { label: 'Works great', items: ['Product manuals and user guides', 'Help docs and FAQ documents', 'Pricing and feature comparison sheets', 'Policy and compliance documents', 'Onboarding and training materials', 'Whitepapers and technical specs'] },
              { label: 'May need prep', items: ['Scanned PDFs (need OCR first)', 'Image-heavy design documents', 'PDFs with complex tables/charts', 'Password-protected PDFs (remove first)', 'Handwritten notes (not supported)', 'Slideshow decks saved as PDF'] },
            ].map((col) => (
              <div key={col.label} className={`p-5 rounded-xl border ${col.label === 'Works great' ? 'border-emerald-100 bg-emerald-50/40' : 'border-orange-100 bg-orange-50/30'}`}>
                <p className={`font-semibold text-sm mb-3 ${col.label === 'Works great' ? 'text-emerald-700' : 'text-orange-700'}`}>{col.label}</p>
                <ul className="space-y-1">
                  {col.items.map((item) => (
                    <li key={item} className="text-gray-600 text-xs flex gap-2">
                      <span>{col.label === 'Works great' ? '?' : '?'}</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Steps */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Step-by-step: train a chatbot on a PDF</h2>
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

          {/* Best practices */}
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Best practices for PDF chatbot training</h2>
          <ul className="list-disc pl-6 text-gray-500 text-sm mb-10 space-y-2">
            <li><strong className="text-gray-700">Name files clearly</strong> � "return-policy-2026.pdf" is better than "doc1.pdf" for source attribution</li>
            <li><strong className="text-gray-700">Combine with website</strong> � train on both your website and PDFs for the most complete knowledge base</li>
            <li><strong className="text-gray-700">Version control</strong> � when you update a document, delete the old PDF from NexaGPT and upload the new version, then retrain</li>
            <li><strong className="text-gray-700">Test edge cases</strong> � ask questions from the beginning, middle, and end of the PDF to verify full coverage</li>
            <li><strong className="text-gray-700">Fill gaps</strong> � if the chatbot can't answer something that should be in the PDF, check if that section has readable text</li>
          </ul>

          {/* CTA */}
          <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-8 mb-12 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Train your chatbot on a PDF � free for 14 days</h3>
            <p className="text-gray-500 mb-5">Upload your PDFs, click Train, embed on your site. No code, no credit card.</p>
            <Link href="/sign-up" className="btn-primary px-6 py-3 rounded-xl font-semibold text-white bg-primary hover:bg-indigo-700 transition inline-block">
              Start for free ?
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
            <Link href="/features/train-on-pdf" className="text-primary underline underline-offset-2">PDF training feature ?</Link>
            <Link href="/free-ai-chatbot" className="text-primary underline underline-offset-2">Free AI chatbot trial ?</Link>
            <Link href="/blog/how-to-train-chatbot-on-your-data" className="text-primary underline underline-offset-2">Train on all your data sources ?</Link>
          </div>

        </div>
      </article>
    </>
  );
}

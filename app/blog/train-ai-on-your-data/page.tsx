import type { Metadata } from 'next';
import Link from 'next/link';
import { articleSchema, breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'How to Train AI on Your Own Data 2026 — Complete Guide',
  description: 'Train AI on your own data in 2026: website, PDFs, Notion, Zendesk, Confluence. Build a custom AI chatbot that answers from your content. Free trial.',
  alternates: { canonical: 'https://nexagpt.ai/blog/train-ai-on-your-data' },
};

const steps = [
  { name: 'Collect your data sources', text: 'Identify what data the AI should learn from: your website pages, help documentation PDFs, Notion workspace, Confluence wiki, or Zendesk Help Center articles. The more comprehensive your content, the more accurately the AI answers.' },
  { name: 'Choose your training method', text: 'URL crawl: paste your website URL and the AI crawls every page. PDF upload: drag-and-drop documents. API integration: connect Notion, Confluence, or Zendesk via OAuth for automatic sync. No manual Q&A writing required.' },
  { name: 'Index and vectorize your content', text: 'The platform converts your content into vector embeddings — a mathematical representation that lets the AI find semantically relevant passages when users ask questions. NexaGPT handles this automatically with no configuration.' },
  { name: 'Test with real questions', text: 'Ask questions your users would ask. Verify accuracy. If the AI answers incorrectly, the gap is usually a missing piece of content in your knowledge base — add it, re-train, and test again.' },
  { name: 'Deploy and monitor', text: 'Embed the trained AI on your website. Monitor the "unanswered questions" report weekly. Each cluster of unanswered questions is a knowledge gap to fill. Most teams hit 70%+ accuracy within 2 weeks of active monitoring.' },
];

const faqs = [
  { q: 'Can I train an AI on my own data?', a: 'Yes. You can train an AI on your own data using a technique called Retrieval-Augmented Generation (RAG). The process: (1) index your content (website, PDFs, docs) into a vector database, (2) when a user asks a question, the system retrieves the most relevant passages from your content, (3) a language model (like GPT-4) generates an answer grounded in those passages. NexaGPT provides this as a fully managed service starting at $29/month.' },
  { q: 'What data can I train an AI on?', a: 'You can train an AI on any text-based content: website pages (via URL crawl), PDF documents, Word/Google Docs, Notion pages, Confluence wikis, Zendesk Help Center articles, plain text files, and CSV data. NexaGPT supports all of these formats. The AI learns from your content and answers questions based on what you trained it on.' },
  { q: 'How long does it take to train AI on my data?', a: 'With NexaGPT, training takes 2–10 minutes depending on content volume. A 50-page website trains in about 3 minutes. A 200-article Zendesk Help Center trains in about 8 minutes. The process is automatic — you paste the URL or upload files, and NexaGPT handles crawling, chunking, embedding, and indexing.' },
  { q: 'Is training AI on my data safe?', a: 'NexaGPT stores your content in encrypted vector databases. Your data is used only to train your specific chatbot — it is not shared with other users or used to improve NexaGPT\'s base models. You can delete your training data at any time. For enterprise compliance requirements (SOC 2, GDPR, HIPAA), NexaGPT offers dedicated infrastructure on paid plans.' },
  { q: 'What is RAG (Retrieval-Augmented Generation)?', a: 'RAG is the technique that makes AI answer accurately from your content instead of hallucinating. When a user asks a question, the RAG system searches your indexed content for relevant passages, then feeds those passages to GPT-4 as context. The model generates an answer using only your provided content — not generic internet knowledge. This eliminates hallucinations about your business and keeps answers accurate as your content changes.' },
  { q: 'How does training AI on custom data compare to fine-tuning?', a: 'RAG (used by NexaGPT) and fine-tuning are different approaches. Fine-tuning retrains the model weights on your data — expensive, slow to update, and requires ML expertise. RAG retrieves relevant content at query time — fast to set up, updates instantly when content changes, and works out of the box. For business knowledge bases, RAG outperforms fine-tuning in most scenarios because it stays current with your content.' },
];

export default function TrainAIOnYourDataPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: 'How to Train AI on Your Own Data 2026', description: 'Complete guide to training AI on your own data: website, PDFs, Notion, Zendesk.', url: 'https://nexagpt.ai/blog/train-ai-on-your-data', datePublished: '2026-12-01' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'How to Train AI on Your Data', description: 'How to train AI on your own data in 2026.', url: 'https://nexagpt.ai/blog/train-ai-on-your-data' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Blog', url: 'https://nexagpt.ai/blog' }, { name: 'Train AI on Your Data', url: 'https://nexagpt.ai/blog/train-ai-on-your-data' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Train AI on Your Own Data', description: 'Train an AI chatbot on your website, PDFs, and docs using RAG.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">
          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-gray-600">Train AI on your data</span>
          </nav>

          <p className="eyebrow mb-4">AI Training</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            How to Train AI on Your Own Data in 2026
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 · 8 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Generic AI knows everything about the internet but nothing about your business. Training AI on your own data gives you an AI that answers from your website, PDFs, and documentation — accurately, with no hallucinations about your products or policies.
          </p>

          <div className="grid md:grid-cols-3 gap-5 mb-12">
            {[
              { icon: '🌐', title: 'Website', desc: 'Crawl every page automatically. Stays in sync when content changes.' },
              { icon: '📄', title: 'PDFs & Docs', desc: 'Upload manuals, guides, whitepapers. Any text-based document.' },
              { icon: '🔗', title: 'Integrations', desc: 'Connect Notion, Confluence, Zendesk, or Google Docs via OAuth.' },
            ].map((s) => (
              <div key={s.title} className="card text-center">
                <div className="text-3xl mb-3">{s.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to train AI on your data in 5 steps</h2>
          <div className="space-y-5 mb-12">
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

          <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-6 mb-12">
            <h2 className="text-xl font-bold text-gray-900 mb-4">How RAG works (simple explanation)</h2>
            <div className="space-y-3">
              {[
                { step: '1. Index', desc: 'Your content is split into chunks and converted into vector embeddings (numbers that represent meaning).' },
                { step: '2. Retrieve', desc: 'When a user asks a question, the system finds the most semantically relevant chunks from your indexed content.' },
                { step: '3. Generate', desc: 'GPT-4 reads the retrieved chunks and writes a natural-language answer — grounded in your content, not generic knowledge.' },
              ].map((item) => (
                <div key={item.step} className="flex gap-3">
                  <span className="text-primary font-bold text-sm w-20 flex-shrink-0">{item.step}</span>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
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
            <Link href="/blog/how-to-train-chatbot-on-your-data" className="text-primary underline underline-offset-2">Train chatbot on your data →</Link>
            <Link href="/blog/how-to-train-chatbot-on-pdf" className="text-primary underline underline-offset-2">Train on PDFs →</Link>
            <Link href="/blog/how-to-build-ai-knowledge-base" className="text-primary underline underline-offset-2">Build an AI knowledge base →</Link>
            <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
          </div>
        </div>
      </article>

      <CTABanner heading="Train AI on your website, PDFs, and docs today" sub="GPT-4 RAG. No hallucinations. Live in 5 minutes. Free trial." />
    </>
  );
}

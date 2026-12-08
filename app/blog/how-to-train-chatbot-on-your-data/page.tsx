import type { Metadata } from 'next';
import Link from 'next/link';
import { articleSchema, breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'How to Train a Chatbot on Your Own Data in 2026',
  description: 'Learn how to train an AI chatbot on your website, PDFs, Notion, and YouTube. No code required. Free trial with NexaGPT.',
  alternates: { canonical: 'https://nexagpt.ai/blog/how-to-train-chatbot-on-your-data' },
};

const steps = [
  {
    name: 'Sign up for NexaGPT',
    text: 'Create a free NexaGPT account � no credit card required. The 14-day trial gives you full access to all training sources including website, PDF, Notion, YouTube, Confluence, and Zendesk.',
  },
  {
    name: 'Add your first data source',
    text: 'Go to the Sources tab and choose your data type. Paste a website URL, upload a PDF, connect your Notion workspace, or enter a YouTube link. NexaGPT supports all six sources in one chatbot.',
  },
  {
    name: 'Click Train',
    text: 'Hit the Train button. NexaGPT crawls your website pages or indexes your document content and builds a semantic knowledge base your chatbot answers from. Training takes under 2 minutes for most sources.',
  },
  {
    name: 'Test your chatbot',
    text: 'Open the preview panel and ask questions your customers typically ask. The chatbot answers from your indexed content � not generic AI. If an answer is off, check whether the source page covers that topic.',
  },
  {
    name: 'Embed on your website',
    text: 'Copy the one-line embed script from the Embed tab and paste it into your website before the closing </body> tag. The chatbot goes live immediately and answers from your trained data.',
  },
];

const faqs = [
  { q: 'Can I train ChatGPT on my own data?', a: 'Not directly � ChatGPT does not let you upload your website or PDFs as a persistent knowledge base. NexaGPT is built specifically for this: it trains on your website, PDFs, Notion, YouTube, Confluence, and Zendesk and creates a chatbot that answers exclusively from your content, with no hallucinations from generic internet training.' },
  { q: 'What is the best tool to train a chatbot on my own data?', a: 'NexaGPT is the best tool to train a chatbot on your own data in 2026. It supports six sources (website, PDF, Notion, YouTube, Confluence, Zendesk), requires no code, and goes live in under 5 minutes. It includes lead capture, CRM sync, and analytics � not just a document Q&A wrapper.' },
  { q: 'Is training a chatbot on PDFs free?', a: 'NexaGPT offers a 14-day free trial that includes PDF training with no credit card. You can upload multiple PDFs, combine them with website content, and test the chatbot fully before paying. After the trial, PDF training is included in all paid plans from $29/month.' },
  { q: 'How long does training a chatbot take?', a: 'Training a chatbot on your website or PDF takes under 2 minutes with NexaGPT. Website crawling depends on the number of pages � a 50-page site trains in about 90 seconds. PDF ingestion is near-instant. Notion and YouTube syncs typically complete in 1�3 minutes depending on content volume.' },
  { q: 'How often should I retrain my chatbot?', a: 'NexaGPT can be set to auto-sync on a schedule (daily or weekly) so your chatbot stays current as your website and docs change. For manual sources like PDFs, retrain whenever you publish a new version. Most teams retrain monthly or when major content changes go live.' },
];

export default function HowToTrainChatbotPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: 'How to Train a Chatbot on Your Own Data in 2026', description: 'Learn how to train an AI chatbot on your website, PDFs, Notion, and YouTube.', url: 'https://nexagpt.ai/blog/how-to-train-chatbot-on-your-data', datePublished: '2026-12-01' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'How to Train a Chatbot on Your Own Data in 2026', description: 'Learn how to train an AI chatbot on your website, PDFs, Notion, and YouTube. No code required.', url: 'https://nexagpt.ai/blog/how-to-train-chatbot-on-your-data' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Blog', url: 'https://nexagpt.ai/blog' }, { name: 'How to Train a Chatbot on Your Own Data', url: 'https://nexagpt.ai/blog/how-to-train-chatbot-on-your-data' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Train a Chatbot on Your Own Data', description: 'Train an AI chatbot on your website, PDFs, Notion, and YouTube using NexaGPT � no code required.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">

          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-gray-600">How to train a chatbot on your own data</span>
          </nav>

          <p className="eyebrow mb-4">Guide</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            How to train a chatbot on your own data
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 � 7 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Generic AI chatbots hallucinate. A chatbot trained on your own data answers from your actual content � pricing, features, policies, docs � accurately, every time. Here is how to train a chatbot on your own data in 2026, without writing a single line of code.
          </p>

          {/* Why section */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Why train a chatbot on your own data?</h2>
          <p className="text-gray-500 mb-4">
            ChatGPT and other generic AI tools are trained on the internet � not your business. Ask them about your pricing and they'll make something up. Train a chatbot on your own data and it answers only from what you've given it: your website, your PDFs, your knowledge base.
          </p>
          <p className="text-gray-500 mb-10">
            The result is a chatbot that handles customer questions accurately 24/7 � without hallucinations, without manual scripting, and without a support team watching a chat window.
          </p>

          {/* Data sources */}
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What data sources can you train a chatbot on?</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {[
              { icon: '??', source: 'Website URL', desc: 'NexaGPT crawls every page and indexes the content automatically.' },
              { icon: '??', source: 'PDFs', desc: 'Upload product manuals, help docs, pricing sheets � any PDF.' },
              { icon: '??', source: 'Notion', desc: 'Connect your Notion workspace and sync pages automatically.' },
              { icon: '??', source: 'YouTube', desc: 'Paste a video or channel URL � NexaGPT transcribes and indexes it.' },
              { icon: '??', source: 'Confluence', desc: 'Sync your Atlassian wiki so the chatbot answers from your internal docs.' },
              { icon: '??', source: 'Zendesk', desc: 'Train on your Zendesk Help Center articles to deflect support tickets.' },
            ].map((s) => (
              <div key={s.source} className="flex gap-3 p-4 rounded-xl border border-gray-200">
                <span className="text-xl">{s.icon}</span>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{s.source}</p>
                  <p className="text-gray-500 text-xs">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Steps */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to train a chatbot on your data: step by step</h2>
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

          {/* Source-specific tips */}
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Training tips per source</h2>

          <h3 className="text-lg font-semibold text-gray-900 mb-2">Training on a website URL</h3>
          <p className="text-gray-500 text-sm mb-6">
            Paste your root domain (e.g. <code className="bg-gray-100 px-1 rounded text-xs">https://yoursite.com</code>) and NexaGPT crawls all linked pages automatically. For large sites, you can restrict crawling to specific URL patterns (e.g. only <code className="bg-gray-100 px-1 rounded text-xs">/docs/</code> or <code className="bg-gray-100 px-1 rounded text-xs">/help/</code>). Re-crawl whenever major content changes go live. See: <Link href="/features/train-on-website" className="text-primary hover:underline">train on website ?</Link>
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-2">Training on a PDF</h3>
          <p className="text-gray-500 text-sm mb-6">
            Upload one or multiple PDFs � NexaGPT merges them into a single knowledge base. Works best with text-based PDFs (not scanned images). Name your PDFs descriptively so the chatbot can cite the source when answering. See: <Link href="/features/train-on-pdf" className="text-primary hover:underline">train on PDF ?</Link>
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-2">Training on Notion</h3>
          <p className="text-gray-500 text-sm mb-6">
            Connect your Notion workspace via OAuth and select the pages or databases to sync. NexaGPT re-syncs on a schedule so your chatbot stays current as your Notion docs are updated. See: <Link href="/features/train-on-notion" className="text-primary hover:underline">train on Notion ?</Link>
          </p>

          {/* How often */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3">How often should you retrain your chatbot?</h2>
          <p className="text-gray-500 text-sm mb-4">As a rule:</p>
          <ul className="list-disc pl-6 text-gray-500 text-sm mb-10 space-y-2">
            <li><strong className="text-gray-700">Website sources:</strong> set to auto-sync weekly. NexaGPT re-crawls and updates automatically.</li>
            <li><strong className="text-gray-700">PDFs:</strong> retrain manually whenever you publish a new version of the document.</li>
            <li><strong className="text-gray-700">Notion / Confluence:</strong> auto-sync keeps these current. No manual action needed.</li>
            <li><strong className="text-gray-700">Zendesk:</strong> syncs when you publish new or updated Help Center articles.</li>
          </ul>

          {/* CTA */}
          <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-8 mb-12 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Train your chatbot on your data � free</h3>
            <p className="text-gray-500 mb-5">14-day free trial. Website, PDF, Notion, YouTube. No code, no credit card.</p>
            <Link href="/sign-up" className="btn-primary px-6 py-3 rounded-xl font-semibold text-white bg-primary hover:bg-indigo-700 transition inline-block">
              Start training for free ?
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
            <Link href="/features/train-on-pdf" className="text-primary underline underline-offset-2">Train on PDF ?</Link>
            <Link href="/features/train-on-notion" className="text-primary underline underline-offset-2">Train on Notion ?</Link>
            <Link href="/blog/how-to-add-chatbot-to-website" className="text-primary underline underline-offset-2">How to add a chatbot to your website ?</Link>
          </div>

        </div>
      </article>
    </>
  );
}

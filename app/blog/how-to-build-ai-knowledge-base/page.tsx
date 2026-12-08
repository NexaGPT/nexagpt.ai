import type { Metadata } from 'next';
import Link from 'next/link';
import { articleSchema, breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'How to Build an AI Knowledge Base for Your Chatbot (2026 Guide)',
  description: 'Learn how to build an AI knowledge base from your website, PDFs, Notion, Confluence, and Zendesk � and use it to power a chatbot. Free trial with NexaGPT.',
  alternates: { canonical: 'https://nexagpt.ai/blog/how-to-build-ai-knowledge-base' },
};

const steps = [
  {
    name: 'Audit your existing knowledge sources',
    text: 'List every place your business knowledge lives: your website, help docs, internal wikis, PDFs, YouTube tutorials, Zendesk articles, Confluence pages, Notion workspaces. These are your raw inputs. The goal is to consolidate them into a single AI-searchable knowledge base � not rewrite them.',
  },
  {
    name: 'Choose the right AI knowledge base tool',
    text: 'NexaGPT indexes all major knowledge sources in one place: website URLs, PDFs, Notion, Confluence, Zendesk, and YouTube. It builds a semantic knowledge base that your AI chatbot searches with every query. No manual tagging, no copy-pasting content � connect a source and train.',
  },
  {
    name: 'Connect and index each source',
    text: 'In NexaGPT, add each source one by one: paste your website URL (crawls all pages), upload PDFs, connect Notion via OAuth, link your Confluence workspace, or enter a YouTube URL for transcript indexing. Each source is indexed into a unified knowledge graph your chatbot searches holistically.',
  },
  {
    name: 'Test your knowledge base with real questions',
    text: 'Open the preview panel and ask 10�15 questions your customers or team typically ask. For each answer, verify the source it cited. If a question isn\'t answered well, check whether the relevant content is in your sources � if not, add it and retrain. Repeat until coverage is comprehensive.',
  },
  {
    name: 'Set up auto-sync to keep it current',
    text: 'Enable auto-sync for website and Notion/Confluence sources so your knowledge base updates automatically when content changes. For PDFs, upload new versions manually. Set a reminder to audit unanswered questions monthly � these are gaps in your knowledge base, not failures of the AI.',
  },
];

const faqs = [
  { q: 'What is an AI knowledge base?', a: 'An AI knowledge base is a collection of your business content � website pages, PDFs, help articles, internal wikis � indexed and made searchable by an AI. Unlike a traditional knowledge base that humans browse manually, an AI knowledge base is queried conversationally: users ask questions in natural language and get specific, cited answers from the indexed content.' },
  { q: 'How do I build an AI knowledge base without coding?', a: 'NexaGPT lets you build an AI knowledge base without any coding. Add your website URL, upload PDFs, connect Notion or Confluence via OAuth, or paste a YouTube link. NexaGPT indexes everything automatically and builds a semantic knowledge base your AI chatbot answers from. The entire setup takes under 10 minutes.' },
  { q: 'What is the best tool to build an AI knowledge base?', a: 'NexaGPT is the best tool to build an AI knowledge base in 2026. It supports six source types (website, PDF, Notion, YouTube, Confluence, Zendesk), requires no coding, auto-syncs when your content changes, and immediately deploys as a chatbot on your website. Competing tools like Chatbase support documents only � NexaGPT handles live website crawling and integration-based sync.' },
  { q: 'Can I build an AI knowledge base from a PDF?', a: 'Yes. NexaGPT can build an AI knowledge base from one or multiple PDFs. Upload your documents, click Train, and your chatbot can instantly answer questions from the PDF content. For best results, use text-based PDFs (not scanned images) and name files descriptively. Multiple PDFs are merged into a single searchable knowledge base.' },
  { q: 'How do I keep my AI knowledge base up to date?', a: 'NexaGPT auto-syncs website, Notion, and Confluence sources on a schedule so your knowledge base stays current as content changes. For PDFs, upload new versions when documents are updated. Review the "unanswered questions" report monthly � these are knowledge gaps to fill. Most businesses find their knowledge base reaches 90%+ coverage within 2�3 weeks of active maintenance.' },
];

export default function HowToBuildAIKnowledgeBasePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: 'How to Build an AI Knowledge Base for Your Chatbot (2026 Guide)', description: 'Learn how to build an AI knowledge base from your website, PDFs, Notion, Confluence, and Zendesk.', url: 'https://nexagpt.ai/blog/how-to-build-ai-knowledge-base', datePublished: '2026-12-01' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'How to Build an AI Knowledge Base for Your Chatbot (2026 Guide)', description: 'Learn how to build an AI knowledge base from your website, PDFs, Notion, Confluence, and Zendesk.', url: 'https://nexagpt.ai/blog/how-to-build-ai-knowledge-base' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Blog', url: 'https://nexagpt.ai/blog' }, { name: 'How to Build an AI Knowledge Base', url: 'https://nexagpt.ai/blog/how-to-build-ai-knowledge-base' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Build an AI Knowledge Base', description: 'A 5-step guide to building an AI knowledge base from your website, PDFs, Notion, Confluence, and Zendesk using NexaGPT.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">

          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-gray-600">How to build an AI knowledge base</span>
          </nav>

          <p className="eyebrow mb-4">Guide</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            How to build an AI knowledge base in 2026
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 � 7 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            An AI knowledge base turns your existing content � website, PDFs, Notion pages, help docs � into a conversational resource that answers questions instantly and accurately. Here is how to build one from scratch in under 30 minutes, without writing any code.
          </p>

          {/* What is an AI knowledge base */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3">What is an AI knowledge base?</h2>
          <p className="text-gray-500 mb-4">
            A traditional knowledge base is a website of help articles your customers browse manually. An AI knowledge base is different: it's the same content, but indexed semantically so an AI chatbot can search it conversationally. Instead of a customer clicking through five articles, they ask one question and get the specific answer pulled from your content.
          </p>
          <p className="text-gray-500 mb-10">
            The key distinction: an AI knowledge base is <em>queried</em>, not browsed. It surfaces the right answer from anywhere in your indexed content, cites the source, and handles follow-up questions in context � all in a chat interface on your website.
          </p>

          {/* Sources */}
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What sources can go into an AI knowledge base?</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {[
              { icon: '??', source: 'Website', desc: 'All public pages crawled automatically � product pages, pricing, blog, FAQs.', link: '/features/train-on-website', linkText: 'Train on website ?' },
              { icon: '??', source: 'PDFs', desc: 'Product manuals, pricing sheets, onboarding guides, policy documents.', link: '/features/train-on-pdf', linkText: 'Train on PDF ?' },
              { icon: '??', source: 'Notion', desc: 'Internal wikis, SOPs, product specs, meeting notes � synced automatically.', link: '/features/train-on-notion', linkText: 'Train on Notion ?' },
              { icon: '??', source: 'Confluence', desc: 'Atlassian wikis for engineering docs, onboarding, and product knowledge.', link: '/features/train-on-confluence', linkText: 'Train on Confluence ?' },
              { icon: '??', source: 'Zendesk', desc: 'Help Center articles indexed to deflect support tickets automatically.', link: '/features/train-on-zendesk', linkText: 'Train on Zendesk ?' },
              { icon: '??', source: 'YouTube', desc: 'Tutorial videos and webinars transcribed and indexed automatically.', link: null, linkText: null },
            ].map((s) => (
              <div key={s.source} className="flex gap-3 p-4 rounded-xl border border-gray-200">
                <span className="text-xl">{s.icon}</span>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{s.source}</p>
                  <p className="text-gray-500 text-xs mb-1">{s.desc}</p>
                  {s.link && <Link href={s.link} className="text-primary text-xs hover:underline">{s.linkText}</Link>}
                </div>
              </div>
            ))}
          </div>

          {/* Steps */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to build your AI knowledge base: step by step</h2>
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

          {/* Keeping it current */}
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Keeping your AI knowledge base up to date</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Source type</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">Update method</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">Recommended frequency</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { type: 'Website', method: 'Auto-sync (scheduled crawl)', freq: 'Weekly' },
                  { type: 'Notion / Confluence', method: 'Auto-sync via OAuth', freq: 'Daily' },
                  { type: 'Zendesk Help Center', method: 'Auto-sync when articles publish', freq: 'On publish' },
                  { type: 'PDFs', method: 'Manual upload of new version', freq: 'When updated' },
                  { type: 'YouTube', method: 'Manual re-add for new videos', freq: 'When new videos published' },
                ].map((row, i) => (
                  <tr key={row.type} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 font-medium text-gray-900 border-b border-gray-100">{row.type}</td>
                    <td className="px-4 py-3 text-center border-b border-gray-100 text-gray-500 text-xs">{row.method}</td>
                    <td className="px-4 py-3 text-center border-b border-gray-100 text-emerald-700 font-medium text-xs">{row.freq}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* CTA */}
          <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-8 mb-12 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Build your AI knowledge base today � free</h3>
            <p className="text-gray-500 mb-5">14-day trial. Website, PDF, Notion, Confluence, Zendesk. No code, no credit card.</p>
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
            <Link href="/features/train-on-confluence" className="text-primary underline underline-offset-2">Train on Confluence ?</Link>
            <Link href="/features/train-on-zendesk" className="text-primary underline underline-offset-2">Train on Zendesk ?</Link>
            <Link href="/blog/how-to-train-chatbot-on-your-data" className="text-primary underline underline-offset-2">How to train a chatbot on your data ?</Link>
          </div>

        </div>
      </article>
    </>
  );
}

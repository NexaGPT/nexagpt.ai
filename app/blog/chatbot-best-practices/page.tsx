import type { Metadata } from 'next';
import Link from 'next/link';
import { articleSchema, breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Chatbot Best Practices 2026 — 12 Tips for Higher Deflection Rates',
  description: 'Chatbot best practices in 2026: 12 proven tips to increase deflection rates, improve user satisfaction, and get more leads from your AI chatbot.',
  alternates: { canonical: 'https://nexagpt.ai/blog/chatbot-best-practices' },
};

const practices = [
  { n: '1', title: 'Train on comprehensive content', desc: 'The most common reason chatbots fail: insufficient training content. If the answer is not in your knowledge base, the bot cannot answer. Audit your most common support questions and ensure each has a corresponding article, page, or document in your training sources.' },
  { n: '2', title: 'Set clear escalation triggers', desc: 'Define which topics should escalate to a human immediately: billing disputes, complaints, sensitive personal data requests, and high-value opportunities. Configure escalation to pass full conversation context so agents never ask the customer to repeat themselves.' },
  { n: '3', title: 'Write a specific, helpful welcome message', desc: 'Generic welcome messages ("Hi! How can I help you?") underperform. Specific messages work better: "Hi! Ask me anything about [Product] — pricing, features, or getting started." Sets expectations and primes users to ask real questions.' },
  { n: '4', title: 'Review unanswered questions weekly', desc: 'Every chatbot platform shows you questions the bot could not answer. This is your most valuable content roadmap. Each cluster of unanswered questions is a knowledge gap. Fix them weekly and watch deflection rates climb steadily.' },
  { n: '5', title: 'Use quick-reply buttons strategically', desc: 'Offer 2–3 quick-reply options at the start of conversations to reduce friction for common use cases: "Check pricing", "Book a demo", "Talk to support". This guides users who are unsure what to ask without restricting open-ended questions.' },
  { n: '6', title: 'Personalize by page context', desc: 'Show different welcome messages on different pages. A pricing page chatbot should lead with pricing guidance. A support page should lead with ticket status. This contextual relevance dramatically increases engagement rates.' },
  { n: '7', title: 'Capture leads at the right moment', desc: 'Ask for contact information only after demonstrating value — after the bot has answered 2–3 useful questions, not immediately on first message. Users who have received value are far more likely to share their email.' },
  { n: '8', title: 'Keep answers concise', desc: 'Chatbot responses should be 2–4 sentences. Long responses are scrolled past. If more detail is needed, end with a link to the full article: "Here\'s the full breakdown: [link]". Concise answers increase comprehension and satisfaction.' },
  { n: '9', title: 'Test with real customer questions', desc: 'Before launching, test with 20–30 questions from your actual support tickets. Ask every question you have received in the last month. If the bot fails on common questions, fix the content before going live.' },
  { n: '10', title: 'Enable auto-sync for content updates', desc: 'If your pricing changes, your chatbot should know immediately. Enable automatic content sync so the bot stays current with your website and documentation. A bot with outdated information actively damages trust.' },
  { n: '11', title: 'Monitor conversation quality, not just deflection rate', desc: 'Deflection rate alone can be gamed by a bot that says "I don\'t know" to everything. Track customer satisfaction scores (CSAT) and conversation quality alongside deflection to ensure you are actually helping users, not just avoiding escalations.' },
  { n: '12', title: 'Treat the chatbot as a product, not a one-time setup', desc: 'The best chatbots improve continuously. Schedule a monthly 30-minute review: check unanswered questions, review satisfaction ratings, and add new content. Teams that treat chatbot improvement as an ongoing process see deflection rates reach 80%+ within 90 days.' },
];

const faqs = [
  { q: 'What is the most important chatbot best practice?', a: 'The single most important chatbot best practice is comprehensive content training. The bot can only answer what is in its knowledge base. Weekly review of unanswered questions and systematic content improvement has more impact on deflection rate than any configuration or design change.' },
  { q: 'What deflection rate should I target for my chatbot?', a: 'A well-trained AI chatbot should deflect 60–80% of tier-1 support tickets within 90 days of active optimization. 60% is achievable within the first month with good initial content. Reaching 80%+ requires ongoing unanswered question review and content improvement. Teams below 50% deflection typically have incomplete training content.' },
  { q: 'How often should I update my chatbot?', a: 'Review your chatbot\'s unanswered questions report weekly and add new content to address knowledge gaps. If your website content changes (pricing, features, policies), re-train the chatbot immediately — most AI chatbots support automatic sync to avoid stale answers.' },
];

export default function ChatbotBestPracticesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: 'Chatbot Best Practices 2026 — 12 Tips for Higher Deflection Rates', description: '12 proven chatbot best practices for higher deflection rates in 2026.', url: 'https://nexagpt.ai/blog/chatbot-best-practices', datePublished: '2026-12-01' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Chatbot Best Practices 2026', description: 'Chatbot best practices for higher deflection rates.', url: 'https://nexagpt.ai/blog/chatbot-best-practices' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Blog', url: 'https://nexagpt.ai/blog' }, { name: 'Chatbot Best Practices', url: 'https://nexagpt.ai/blog/chatbot-best-practices' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">
          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-gray-600">Chatbot best practices</span>
          </nav>

          <p className="eyebrow mb-4">Strategy</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            12 Chatbot Best Practices for Higher Deflection Rates in 2026
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 · 8 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Deploying a chatbot is easy. Getting it to deflect 70–80% of real customer queries takes deliberate optimization. Here are the 12 practices that separate high-performing chatbot deployments from ones that sit unused.
          </p>

          <div className="space-y-4 mb-12">
            {practices.map((p) => (
              <div key={p.n} className="border border-gray-200 rounded-2xl p-5">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 text-primary font-bold flex items-center justify-center text-sm">{p.n}</div>
                  <div>
                    <h2 className="font-bold text-gray-900 mb-1">{p.title}</h2>
                    <p className="text-gray-500 text-sm">{p.desc}</p>
                  </div>
                </div>
              </div>
            ))}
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
            <Link href="/blog/how-to-reduce-support-tickets-ai" className="text-primary underline underline-offset-2">Reduce support tickets with AI →</Link>
            <Link href="/blog/chatbot-roi-statistics" className="text-primary underline underline-offset-2">Chatbot ROI statistics →</Link>
            <Link href="/blog/ai-chatbot-benefits" className="text-primary underline underline-offset-2">AI chatbot benefits →</Link>
            <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
          </div>
        </div>
      </article>

      <CTABanner heading="Apply all 12 best practices with NexaGPT" sub="Built-in unanswered questions report. Auto-sync. $29/month. Free trial." />
    </>
  );
}

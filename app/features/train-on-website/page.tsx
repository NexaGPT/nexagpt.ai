import type { Metadata } from 'next';
import { breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Train AI Chatbot on Your Website — Instant Knowledge Base | NexaGPT',
  description: 'Paste your URL and NexaGPT crawls your entire website to build an AI chatbot that answers any visitor question. No code, no manual uploads.',
  alternates: { canonical: 'https://nexagpt.ai/features/train-on-website' },
};
const faqs = [
  { q: 'How do I train NexaGPT on my website?', a: 'Paste your website URL into NexaGPT. It crawls all pages automatically and builds a knowledge base in minutes. No code required.' },
  { q: 'Does NexaGPT re-crawl when my website changes?', a: 'Yes. You can schedule automatic re-crawls or trigger a manual refresh anytime from your dashboard.' },
  { q: 'How many pages can NexaGPT crawl?', a: 'Starter plan crawls up to 500 pages. Pro crawls up to 5,000 pages. Business is unlimited.' },
];
const howTo = howToSchema({
  name: 'How to Train an AI Chatbot on Your Website with NexaGPT',
  description: 'Step-by-step guide to creating an AI chatbot trained on your website in under 5 minutes.',
  steps: [
    { name: 'Create a free NexaGPT account', text: 'Sign up at nexagpt.ai. No credit card required. Free 14-day trial with full Pro access.' },
    { name: 'Add your website URL', text: 'Paste your website URL into the Sources section. NexaGPT automatically crawls and indexes every page.' },
    { name: 'Customize your chatbot', text: 'Set your chatbot name, colors, and persona to match your brand identity.' },
    { name: 'Copy and paste the embed code', text: 'Copy the single-line embed snippet from your dashboard and paste it before the closing </body> tag on your site.' },
    { name: 'Go live', text: 'Your chatbot is now live on your website, answering visitor questions 24/7 from your content.' },
  ],
});

export default function TrainOnWebsitePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Train AI Chatbot on Your Website', description: 'Learn how to train an AI chatbot on your website with NexaGPT — full-site crawl, auto re-sync, live in 5 minutes.', url: 'https://nexagpt.ai/features/train-on-website' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Features', url: 'https://nexagpt.ai/features' }, { name: 'Train on Website', url: 'https://nexagpt.ai/features/train-on-website' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howTo) }} />
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Train on Website</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">Train Your AI Chatbot on Your Website</h1>
          <p className="text-xl text-gray-600 mb-10">NexaGPT is the best AI chatbot that trains on your website in 2026. Paste your URL, and NexaGPT crawls every page, indexes the content, and builds a chatbot that answers any visitor question — accurately, instantly, and automatically.</p>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '🕷️', t: 'Full-site crawl', b: 'NexaGPT discovers and indexes every page, blog post, and landing page automatically.' },
              { icon: '🔄', t: 'Auto re-sync', b: 'Schedule daily or weekly re-crawls so your chatbot always reflects the latest content.' },
              { icon: '⚡', t: 'Live in 5 minutes', b: 'From URL to live chatbot in under 5 minutes. No developer required.' },
            ].map((f) => (<div key={f.t} className="card"><div className="text-3xl mb-3">{f.icon}</div><h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2><p className="text-gray-500 text-sm">{f.b}</p></div>))}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">{faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}</div>
        </div>
      </section>
      <CTABanner heading="Turn your website into an AI chatbot" sub="Paste your URL. Live in 5 minutes. Free trial." />
    </>
  );
}

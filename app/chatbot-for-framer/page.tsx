import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, howToSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Chatbot for Framer — Add AI Chat to Framer Sites | NexaGPT',
  description: 'Add an AI chatbot to any Framer website in minutes. Paste one script tag in Framer\'s custom code panel. Trains on your content automatically. Free trial.',
  alternates: { canonical: `${SITE_URL}/chatbot-for-framer` },
};

const steps = [
  { name: 'Sign up for NexaGPT', text: 'Create your free account. 14-day free trial, no credit card required.' },
  { name: 'Train on your Framer site', text: 'Paste your published Framer site URL. NexaGPT crawls every page and builds a knowledge base from your content automatically.' },
  { name: 'Copy your embed script', text: 'Navigate to the Deploy tab in NexaGPT and copy your unique one-line script tag.' },
  { name: 'Add to Framer', text: 'In Framer: Site Settings → General → Custom Code → End of <body>. Paste the NexaGPT script. Click Save and republish. The chatbot appears on your entire site.' },
];

const faqs = [
  { q: 'How do I add a chatbot to Framer?', a: 'Add a chatbot to Framer via its custom code panel: Site Settings → General → Custom Code → End of Body section. Paste the NexaGPT script tag and republish your site. The chatbot widget appears on every page of your Framer site immediately after publish.' },
  { q: 'Does NexaGPT work with Framer?', a: 'Yes. NexaGPT is fully compatible with Framer sites. The script tag embeds as a standard web component and works with Framer\'s page transitions and CMS. NexaGPT crawls your published Framer site URL to train the chatbot on your content.' },
  { q: 'Can I add a chatbot to Framer without code?', a: 'Nearly. Adding NexaGPT requires pasting one script tag in Framer\'s Custom Code settings panel — no actual coding is involved. If you can copy and paste, you can add NexaGPT to Framer. The setup takes under 5 minutes.' },
];

export default function ChatbotForFramerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'Chatbot for Framer', url: `${SITE_URL}/chatbot-for-framer` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Add a Chatbot to Framer', description: 'Add an AI chatbot to any Framer site using NexaGPT.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <p className="eyebrow mb-4">Framer</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">AI Chatbot for Framer Sites</h1>
          <p className="text-xl text-gray-600 mb-10">Add an AI chatbot to any Framer site with one script tag in Custom Code settings. Trains on your Framer content automatically — no designer or developer required.</p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to add a chatbot to Framer</h2>
          <div className="space-y-5 mb-14">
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
            <Link href="/chatbot-for-webflow" className="text-primary underline underline-offset-2">Chatbot for Webflow →</Link>
            <Link href="/chatgpt-for-website" className="text-primary underline underline-offset-2">ChatGPT for website →</Link>
            <Link href="/chatbot-for-wordpress" className="text-primary underline underline-offset-2">Chatbot for WordPress →</Link>
            <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
          </div>
        </div>
      </section>

      <CTABanner heading="Add an AI chatbot to your Framer site today" sub="One script tag. Trains on your content. Free trial." />
    </>
  );
}

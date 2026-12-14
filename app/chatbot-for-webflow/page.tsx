import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, howToSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Chatbot for Webflow — Add AI Chat to Webflow in 5 Minutes | NexaGPT',
  description: 'Add an AI chatbot to any Webflow site in 5 minutes. Trains on your Webflow content automatically. One script tag, no Webflow Designer required. Free trial.',
  alternates: { canonical: `${SITE_URL}/chatbot-for-webflow` },
};

const steps = [
  { name: 'Sign up for NexaGPT', text: 'Create your free NexaGPT account. 14-day free trial, no credit card required.' },
  { name: 'Train on your Webflow site', text: 'Paste your Webflow site URL. NexaGPT crawls every published page — CMS collection items, static pages, blog posts, and landing pages.' },
  { name: 'Customize the chat widget', text: 'Match the widget to your Webflow design — set colors using your brand\'s hex codes, font style, and welcome message in the customization panel.' },
  { name: 'Add to Webflow', text: 'In Webflow Designer, go to Project Settings → Custom Code → Footer Code. Paste the NexaGPT script tag. Click Publish. The chatbot is live on your entire Webflow site.' },
];

const faqs = [
  { q: 'How do I add a chatbot to Webflow?', a: 'Add a chatbot to Webflow by pasting a custom script in Project Settings → Custom Code → Footer Code. NexaGPT provides a one-line script tag that deploys across your entire Webflow site after clicking Publish. Total setup: under 5 minutes.' },
  { q: 'Does NexaGPT work with Webflow CMS?', a: 'Yes. NexaGPT crawls Webflow CMS collection pages automatically — blog posts, product pages, team pages, and any other CMS collection. The chatbot learns from your published CMS content and can answer questions from it.' },
  { q: 'Can I add a chatbot to Webflow without code?', a: 'Yes. Adding NexaGPT to Webflow requires no coding — only copy-pasting a script tag into Project Settings → Custom Code. No Webflow Designer customizations, no custom interactions, and no JavaScript knowledge required.' },
];

export default function ChatbotForWebflowPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'Chatbot for Webflow', url: `${SITE_URL}/chatbot-for-webflow` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Add a Chatbot to Webflow', description: 'Add an AI chatbot to any Webflow site in 5 minutes using NexaGPT.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <p className="eyebrow mb-4">Webflow</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">AI Chatbot for Webflow — Live in 5 Minutes</h1>
          <p className="text-xl text-gray-600 mb-10">Add a ChatGPT-powered chatbot to any Webflow site with one script tag. Trains on your Webflow content automatically — static pages, CMS collections, and blog posts.</p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to add a chatbot to Webflow</h2>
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

          <div className="bg-gray-50 rounded-2xl p-7 mb-14">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Where to add the script in Webflow</h2>
            <p className="text-sm text-gray-500 mb-3">In Webflow Designer: <strong>Project Settings → Custom Code → Footer Code</strong></p>
            <p className="text-sm text-gray-500">Paste the NexaGPT script tag in the Footer Code section. Click <strong>Save Changes</strong> then <strong>Publish</strong> your site. The chatbot appears on all pages immediately.</p>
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
            <Link href="/chatgpt-for-website" className="text-primary underline underline-offset-2">ChatGPT for website →</Link>
            <Link href="/chatbot-for-wordpress" className="text-primary underline underline-offset-2">Chatbot for WordPress →</Link>
            <Link href="/chatbot-for-shopify" className="text-primary underline underline-offset-2">Chatbot for Shopify →</Link>
            <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
          </div>
        </div>
      </section>

      <CTABanner heading="Add an AI chatbot to Webflow in 5 minutes" sub="Trains on your Webflow content. One script tag. Free trial." />
    </>
  );
}

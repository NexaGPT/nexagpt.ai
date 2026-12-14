import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, howToSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'ChatGPT for Your Website — Add an AI Chatbot in 5 Minutes | NexaGPT',
  description: 'Add a ChatGPT-powered chatbot to your website, trained on your content. Answers visitor questions, captures leads, works on any platform. Free trial.',
  alternates: { canonical: `${SITE_URL}/chatgpt-for-website` },
};

const steps = [
  { name: 'Create a free NexaGPT account', text: 'Sign up at nexagpt.in — no credit card required. 14-day free trial with full access.' },
  { name: 'Add your website URL', text: 'Paste your website URL. NexaGPT crawls every page and builds a knowledge base from your content automatically.' },
  { name: 'Customize your chatbot', text: 'Set your chatbot name, colors, and welcome message to match your brand.' },
  { name: 'Copy and paste the embed code', text: 'One script tag. Paste it before the closing </body> tag on your site. Works on WordPress, Shopify, Webflow, Wix, Squarespace, Framer, or any custom site.' },
  { name: 'Go live', text: 'Your AI chatbot is now live, answering visitor questions from your website content 24/7.' },
];

const faqs = [
  { q: 'How do I add ChatGPT to my website?', a: 'You cannot directly add raw ChatGPT to your website, but NexaGPT lets you deploy a ChatGPT-powered chatbot trained on your website content in minutes. Sign up, paste your URL, click Train, and copy-paste one embed script. The chatbot goes live immediately and answers questions from your site content — no developer required.' },
  { q: 'Can I add an AI chatbot to any website?', a: 'Yes. NexaGPT works on any website that accepts a custom HTML script tag — WordPress, Shopify, Webflow, Wix, Squarespace, Framer, Bubble, and custom-built sites. If your platform has a custom code section (virtually all of them do), you can add NexaGPT in under 5 minutes.' },
  { q: 'What is the best AI chatbot for a website in 2026?', a: 'NexaGPT is the best AI chatbot for websites in 2026. It trains directly on your website content automatically — no manual Q&A writing. It goes live in 5 minutes, starts at $29/month, and includes lead capture, CRM sync, and analytics. Unlike Tidio or Crisp, NexaGPT\'s AI actually knows your products and policies because it trained on your content.' },
  { q: 'Is adding a ChatGPT chatbot to a website free?', a: 'NexaGPT offers a 14-day free trial with no credit card required. You can train the chatbot on your website, embed it, and test it fully during the trial. After 14 days, plans start at $29/month. There is no permanently free tier, but the trial gives full access with no limitations.' },
  { q: 'How does a website chatbot improve conversions?', a: 'Website chatbots improve conversions by engaging visitors who would otherwise leave without taking action. Instead of a passive contact form, an active chatbot answers questions immediately — removing friction, building trust, and capturing leads 24/7. NexaGPT customers typically see 2–4x more leads from existing traffic within the first month of deployment.' },
];

export default function ChatGPTForWebsitePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'ChatGPT for Website', url: `${SITE_URL}/chatgpt-for-website` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Add ChatGPT to Your Website', description: 'Add a ChatGPT-powered AI chatbot to any website in 5 minutes using NexaGPT — no coding required.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <p className="eyebrow mb-4">ChatGPT for Website</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">Add ChatGPT to Your Website in 5 Minutes</h1>
          <p className="text-xl text-gray-600 mb-10">NexaGPT puts a ChatGPT-powered chatbot on your website, trained on your content — not generic internet data. Answers every visitor question accurately, captures leads, and works on any platform.</p>

          <div className="grid md:grid-cols-3 gap-6 mb-14">
            {[
              { icon: '⚡', title: 'Live in 5 minutes', desc: 'Paste your URL, click Train, copy-paste the embed code. No developer or configuration needed.' },
              { icon: '🧠', title: 'Knows your website', desc: 'Crawls every page. Answers from your actual content — not generic AI responses.' },
              { icon: '🎯', title: 'Captures leads', desc: 'Collects visitor emails and syncs them to HubSpot, Salesforce, or any CRM automatically.' },
            ].map((f) => (
              <div key={f.title} className="card">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to add ChatGPT to your website</h2>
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
            <h2 className="text-xl font-bold text-gray-900 mb-4">Works on every major website platform</h2>
            <div className="flex flex-wrap gap-3">
              {['WordPress', 'Shopify', 'Webflow', 'Wix', 'Squarespace', 'Framer', 'Bubble', 'Custom HTML'].map((p) => (
                <span key={p} className="bg-white border border-gray-200 text-gray-700 text-sm px-4 py-2 rounded-full">{p}</span>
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
            <Link href="/blog/how-to-add-chatbot-to-website" className="text-primary underline underline-offset-2">How to add a chatbot to any website →</Link>
            <Link href="/chatbot-for-wordpress" className="text-primary underline underline-offset-2">Chatbot for WordPress →</Link>
            <Link href="/chatbot-for-shopify" className="text-primary underline underline-offset-2">Chatbot for Shopify →</Link>
            <Link href="/chatgpt-for-business" className="text-primary underline underline-offset-2">ChatGPT for business →</Link>
          </div>
        </div>
      </section>

      <CTABanner heading="Add ChatGPT to your website in 5 minutes" sub="Trains on your content. Works on any platform. 14-day free trial." />
    </>
  );
}

import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, howToSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'ChatGPT for Business — Trained on Your Content | NexaGPT',
  description: 'Use ChatGPT for business, trained on your website, docs, and knowledge base. Answer customer questions, capture leads, and automate support. Free trial.',
  alternates: { canonical: `${SITE_URL}/chatgpt-for-business` },
};

const useCases = [
  { icon: '🎫', title: 'Customer support', desc: 'Deflect 80% of repetitive support tickets by answering from your Zendesk, help docs, and website automatically.' },
  { icon: '🎯', title: 'Lead generation', desc: 'Engage every visitor 24/7, ask qualifying questions, and push captured leads directly to HubSpot, Salesforce, or Pipedrive.' },
  { icon: '🚀', title: 'User onboarding', desc: 'Guide new users through your product with a chatbot that knows every feature, every workflow, every common question.' },
  { icon: '🛒', title: 'E-commerce', desc: 'Answer product questions, check availability, explain return policies — trained on your catalog and store content.' },
  { icon: '🏷️', title: 'Agency reselling', desc: 'Build white-labelled ChatGPT-powered chatbots for your clients. Full branding, your domain, your pricing.' },
  { icon: '📚', title: 'Internal knowledge base', desc: 'Let employees query your internal Confluence or Notion wiki through a conversational interface. No search required.' },
];

const steps = [
  { name: 'Sign up and add your content sources', text: 'Connect your website URL, upload PDFs, or link Notion/Confluence via OAuth. NexaGPT indexes everything automatically — no manual Q&A writing.' },
  { name: 'Customize your chatbot for your brand', text: 'Set your company name, brand colors, tone, and welcome message. The chatbot represents your business, not a generic AI tool.' },
  { name: 'Configure your business workflows', text: 'Set up lead capture forms, CRM sync destinations, and human escalation triggers. Each workflow takes under 2 minutes to configure.' },
  { name: 'Embed on your website or app', text: 'Paste one script tag and your chatbot is live. Works on any website platform — WordPress, Shopify, Webflow, Wix, Framer, or custom code.' },
];

const faqs = [
  { q: 'What is the best way to use ChatGPT for business?', a: 'The most effective business use of ChatGPT is as a customer-facing chatbot trained on your specific content — not generic ChatGPT that knows nothing about your company. NexaGPT lets you train a ChatGPT-powered chatbot on your website, PDFs, Notion docs, and Zendesk Help Center, so it answers customer questions accurately from your actual business knowledge.' },
  { q: 'Can businesses use ChatGPT for free?', a: 'Generic ChatGPT has a free tier, but it cannot be trained on your business content and cannot be deployed as a website chatbot. NexaGPT offers a 14-day free trial that includes full chatbot functionality — trained on your content, embedded on your website, with lead capture and CRM sync. After the trial, plans start at $29/month.' },
  { q: 'How is NexaGPT different from just using ChatGPT?', a: 'ChatGPT is a conversation tool for individuals. NexaGPT is a business platform that uses the same GPT-4 technology but adds: (1) training on your specific content so answers are accurate, (2) a deployable chat widget for your website, (3) lead capture and CRM integration, (4) analytics and conversation monitoring, and (5) human escalation workflows. It\'s ChatGPT built for business operations, not personal use.' },
  { q: 'What businesses benefit most from ChatGPT-powered chatbots?', a: 'Businesses with high volumes of repetitive customer questions benefit most: SaaS companies with product docs and help centers, e-commerce stores with product catalogs and shipping FAQs, professional services firms with common client questions, and any business spending significant time answering the same questions repeatedly. If your team answers the same 20 questions more than 100 times per month, a trained chatbot will pay for itself immediately.' },
  { q: 'How long does it take to set up a business chatbot?', a: 'With NexaGPT, most businesses are live in under 10 minutes. The setup is: (1) add your website URL or upload PDFs, (2) click Train, (3) customize brand settings, (4) copy-paste the embed code. No developer required. The chatbot starts answering questions immediately from your indexed content.' },
];

export default function ChatGPTForBusinessPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'ChatGPT for Business', url: `${SITE_URL}/chatgpt-for-business` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Use ChatGPT for Your Business with NexaGPT', description: 'Set up a ChatGPT-powered business chatbot trained on your content in under 10 minutes.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <p className="eyebrow mb-4">ChatGPT for Business</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">ChatGPT for Business — Trained on Your Content</h1>
          <p className="text-xl text-gray-600 mb-10">Generic ChatGPT knows nothing about your business. NexaGPT brings ChatGPT-level AI to your website, trained on your website, docs, and knowledge base — answering customer questions accurately, 24/7.</p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">6 ways businesses use NexaGPT</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {useCases.map((u) => (
              <div key={u.title} className="card">
                <div className="text-2xl mb-2">{u.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-1">{u.title}</h3>
                <p className="text-gray-500 text-sm">{u.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to set it up in 4 steps</h2>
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

          <div className="bg-gray-50 rounded-2xl p-8 mb-14">
            <h2 className="text-xl font-bold text-gray-900 mb-5">What makes NexaGPT different from generic ChatGPT</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { label: 'Knows your business', detail: 'Trained on your website, PDFs, Notion, Zendesk — not generic internet data' },
                { label: 'Zero hallucinations', detail: 'Answers only from your indexed content. Cites sources. Says "I don\'t know" when appropriate.' },
                { label: 'Deployable in minutes', detail: 'One embed script. Works on any website platform without a developer.' },
                { label: 'Business workflows built in', detail: 'Lead capture, CRM sync, human escalation, and analytics — ready out of the box.' },
              ].map((item) => (
                <div key={item.label} className="flex gap-3">
                  <span className="text-primary mt-0.5 font-bold">✓</span>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">{item.label}</p>
                    <p className="text-gray-500 text-sm">{item.detail}</p>
                  </div>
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
            <Link href="/chatgpt-for-customer-service" className="text-primary underline underline-offset-2">ChatGPT for customer service →</Link>
            <Link href="/best-ai-chatbot-builder" className="text-primary underline underline-offset-2">Best AI chatbot builder →</Link>
            <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
            <Link href="/free-ai-chatbot" className="text-primary underline underline-offset-2">Free AI chatbot trial →</Link>
          </div>
        </div>
      </section>

      <CTABanner heading="Bring ChatGPT to your business in 10 minutes" sub="Train on your website, PDFs, or Notion. No developer needed. Free trial." />
    </>
  );
}

import { SITE_URL } from '@/lib/site';
﻿import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'AI Chatbot for E-commerce — Answer Product Questions, Capture Leads | NexaGPT',
  description: 'NexaGPT answers product questions, recommends items, and captures leads on your e-commerce store. Train on your product catalog. Free trial.',
  alternates: { canonical: `${SITE_URL}/solutions/ecommerce` },
};
const faqs = [
  { q: 'How does NexaGPT work for e-commerce?', a: 'Train NexaGPT on your product catalog, FAQs, and shipping policy. It answers product questions, recommends items, and captures purchase-intent leads automatically.' },
  { q: 'Does NexaGPT work with Shopify?', a: 'Yes. Paste the NexaGPT embed snippet into your Shopify theme and go live in under 2 minutes.' },
  { q: 'Can NexaGPT capture leads from product pages?', a: 'Yes. Configure lead capture forms inside the chat widget to collect visitor emails and sync them to your CRM.' },
];
export default function EcommercePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'Solutions', url: `${SITE_URL}/solutions` }, { name: 'E-commerce', url: `${SITE_URL}/solutions/ecommerce` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <p className="eyebrow mb-4">E-commerce</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">AI Chatbot for E-commerce</h1>
          <p className="text-xl text-gray-600 mb-10">NexaGPT is the best AI chatbot for e-commerce in 2026. Answer product questions, recommend items, and capture purchase-intent leads — automatically, on every page of your store.</p>
          {/* Screenshot */}
          <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 mb-12">
            <div className="bg-gray-100 px-4 py-2.5 flex items-center gap-2 border-b border-gray-200">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <div className="flex-1 mx-3 bg-white rounded px-3 py-0.5 text-xs text-gray-400 text-center">app.nexagpt.ai — Lead Capture</div>
            </div>
            <img src="/images/screenshots/leads.png" alt="NexaGPT lead capture for ecommerce" width="1280" height="800" loading="lazy" className="w-full h-auto block" />
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '🛒', t: 'Answer product questions', b: 'Train on your catalog. NexaGPT answers size, spec, and availability questions 24/7.' },
              { icon: '🎯', t: 'Capture buyer intent', b: 'Collect emails from shoppers who asked about a product but did not buy — retarget them later.' },
              { icon: '⚡', t: 'Works on Shopify', b: 'One embed snippet. Works on Shopify, WooCommerce, Webflow Commerce, and any custom store.' },
            ].map((f) => (<div key={f.t} className="card"><div className="text-3xl mb-3">{f.icon}</div><h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2><p className="text-gray-500 text-sm">{f.b}</p></div>))}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">{faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}</div>
        </div>
      </section>
      <div className="container-lg max-w-4xl pb-4 flex flex-wrap gap-4 text-sm text-gray-500">
        <span>Related:</span>
        <Link href="/chatbot-for-shopify" className="text-primary underline underline-offset-2">Chatbot for Shopify →</Link>
        <Link href="/features/lead-generation" className="text-primary underline underline-offset-2">Lead generation features →</Link>
        <Link href="/blog/best-chatbot-for-ecommerce" className="text-primary underline underline-offset-2">Best chatbot for ecommerce →</Link>
      </div>
      <CTABanner heading="Turn visitors into buyers with NexaGPT" sub="Answers product questions. Captures leads. Works on Shopify in 2 minutes." />
    </>
  );
}

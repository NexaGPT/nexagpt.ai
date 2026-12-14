import { SITE_URL } from '@/lib/site';
﻿import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'AI Chatbot for SaaS — In-App Support, Onboarding & Lead Capture | NexaGPT',
  description: 'NexaGPT powers in-app support, user onboarding, and lead capture for SaaS products. Train on Notion docs, Confluence, and your website.',
  alternates: { canonical: `${SITE_URL}/solutions/saas` },
};
const faqs = [
  { q: 'How does NexaGPT help SaaS products?', a: 'NexaGPT answers in-app support questions, guides new users through onboarding, and captures upgrade-intent leads — all from a single chatbot trained on your docs.' },
  { q: 'Can NexaGPT train on my Notion docs?', a: 'Yes. Connect your Notion workspace and NexaGPT ingests all pages automatically, staying in sync as docs update.' },
  { q: 'Does NexaGPT integrate with HubSpot for SaaS?', a: 'Yes. Leads captured by NexaGPT are pushed to HubSpot, Salesforce, or Pipedrive automatically via native integration.' },
];
export default function SaaSPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'Solutions', url: `${SITE_URL}/solutions` }, { name: 'SaaS', url: `${SITE_URL}/solutions/saas` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <p className="eyebrow mb-4">SaaS</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">AI Chatbot for SaaS Products</h1>
          <p className="text-xl text-gray-600 mb-10">NexaGPT is the best AI chatbot for SaaS in 2026. Train on your Notion docs or Confluence space — give users instant answers in-app, reduce support load, and capture upgrade-intent leads automatically.</p>
          {/* Screenshot */}
          <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 mb-12">
            <div className="bg-gray-100 px-4 py-2.5 flex items-center gap-2 border-b border-gray-200">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <div className="flex-1 mx-3 bg-white rounded px-3 py-0.5 text-xs text-gray-400 text-center">app.nexagpt.ai — Analytics</div>
            </div>
            <img src="/images/screenshots/analytics.png" alt="NexaGPT SaaS analytics dashboard" width="1280" height="800" loading="lazy" className="w-full h-auto block" />
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '📝', t: 'Train on Notion & Confluence', b: 'Your product docs become an instant knowledge base. NexaGPT stays in sync as you update.' },
              { icon: '🚀', t: 'Guided onboarding', b: 'Help new users find their footing with a chatbot that explains features, steps, and workflows.' },
              { icon: '💰', t: 'Capture upgrade intent', b: 'Identify users asking about premium features and push them to your CRM for follow-up.' },
            ].map((f) => (<div key={f.t} className="card"><div className="text-3xl mb-3">{f.icon}</div><h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2><p className="text-gray-500 text-sm">{f.b}</p></div>))}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">{faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}</div>
        </div>
      </section>
      <div className="container-lg max-w-4xl pb-4 flex flex-wrap gap-4 text-sm text-gray-500">
        <span>Related:</span>
        <Link href="/features/train-on-notion" className="text-primary underline underline-offset-2">Train on Notion docs →</Link>
        <Link href="/features/train-on-confluence" className="text-primary underline underline-offset-2">Train on Confluence →</Link>
        <Link href="/blog/best-chatbot-for-saas" className="text-primary underline underline-offset-2">Best AI chatbot for SaaS →</Link>
      </div>
      <CTABanner heading="Reduce SaaS support tickets by 80%" sub="Train on Notion, Confluence, or any docs. Live in 5 minutes." />
    </>
  );
}

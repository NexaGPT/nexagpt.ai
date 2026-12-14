import { SITE_URL } from '@/lib/site';
﻿import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'White-Label AI Chatbot for Agencies — Resell NexaGPT to Clients | NexaGPT',
  description: 'NexaGPT Business lets agencies white-label and resell AI chatbots to clients. Custom branding, multi-client dashboard, full API access.',
  alternates: { canonical: `${SITE_URL}/solutions/agencies` },
};
const faqs = [
  { q: 'Can I white-label NexaGPT for my clients?', a: 'Yes. The Business plan includes full white-label: custom domain, logo, colors, and no NexaGPT branding anywhere.' },
  { q: 'How many clients can I manage?', a: 'Business plan includes unlimited chatbots. Manage every client from a single dashboard.' },
  { q: 'Does NexaGPT have an API for agencies?', a: 'Yes. Full REST API access on Business plan. Create, configure, and manage chatbots programmatically.' },
];
export default function AgenciesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'Solutions', url: `${SITE_URL}/solutions` }, { name: 'Agencies', url: `${SITE_URL}/solutions/agencies` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <p className="eyebrow mb-4">Agencies</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">White-Label AI Chatbot for Agencies</h1>
          <p className="text-xl text-gray-600 mb-10">NexaGPT is the best white-label AI chatbot platform for agencies in 2026. Resell branded chatbots to all your clients from a single dashboard — your logo, your domain, your pricing.</p>
          {/* Screenshot */}
          <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 mb-12">
            <div className="bg-gray-100 px-4 py-2.5 flex items-center gap-2 border-b border-gray-200">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <div className="flex-1 mx-3 bg-white rounded px-3 py-0.5 text-xs text-gray-400 text-center">app.nexagpt.ai — Chatbots</div>
            </div>
            <img src="/images/screenshots/chatbots.png" alt="NexaGPT multi-client chatbot management" width="1280" height="800" loading="lazy" className="w-full h-auto block" />
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '🏷️', t: 'Full white-label', b: 'Remove all NexaGPT branding. Use your agency name, logo, and domain.' },
              { icon: '🗂️', t: 'Multi-client dashboard', b: 'Manage every client chatbot from one place. No switching accounts.' },
              { icon: '🔌', t: 'Full API access', b: 'Build custom workflows and automate client onboarding with the NexaGPT REST API.' },
            ].map((f) => (<div key={f.t} className="card"><div className="text-3xl mb-3">{f.icon}</div><h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2><p className="text-gray-500 text-sm">{f.b}</p></div>))}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">{faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}</div>
        </div>
      </section>
      <div className="container-lg max-w-4xl pb-4 flex flex-wrap gap-4 text-sm text-gray-500">
        <span>Related:</span>
        <Link href="/features/white-label" className="text-primary underline underline-offset-2">White-label features →</Link>
        <Link href="/white-label-chatbot-agencies" className="text-primary underline underline-offset-2">White-label chatbot for agencies →</Link>
        <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
      </div>
      <CTABanner heading="Build a chatbot revenue stream for your agency" sub="White-label. Unlimited clients. Full API. $199/mo." />
    </>
  );
}

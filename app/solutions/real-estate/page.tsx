import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'AI Chatbot for Real Estate — Qualify Leads & Book Viewings 24/7 | NexaGPT',
  description: 'NexaGPT for real estate: qualify buyer and renter leads, answer listing questions, book property viewings automatically — trained on your listings. Free trial.',
  alternates: { canonical: `${SITE_URL}/solutions/real-estate` },
};

const faqs = [
  { q: 'How does NexaGPT help real estate agencies?', a: 'NexaGPT trains on your property listings, neighborhood guides, and FAQ pages — giving buyers and renters instant answers about availability, pricing, and requirements 24/7, while capturing qualified lead data for your agents.' },
  { q: 'Can NexaGPT train on my property listings?', a: 'Yes. NexaGPT crawls your listing pages automatically. It learns property details, pricing, availability, and amenities from your actual website content.' },
  { q: 'Does NexaGPT integrate with real estate CRMs?', a: 'Yes. NexaGPT syncs captured leads to HubSpot, Salesforce, and Pipedrive automatically. Contact details and conversation context are pushed when a lead provides their information.' },
];

export default function RealEstateSolutionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'Solutions', url: `${SITE_URL}/solutions` }, { name: 'Real Estate', url: `${SITE_URL}/solutions/real-estate` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <p className="eyebrow mb-4">Real Estate</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">AI Chatbot for Real Estate</h1>
          <p className="text-xl text-gray-600 mb-10">Buyers and renters contact you at all hours. NexaGPT answers their listing questions, qualifies their intent, and books property viewings — trained on your listings, available 24/7.</p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '🏠', t: 'Answers listing questions', b: 'Trained on your property pages. Answers about availability, price, bedrooms, amenities, and policies instantly.' },
              { icon: '🎯', t: 'Qualifies buyer intent', b: 'Asks about budget, timeline, and requirements. Routes high-intent buyers to agents immediately.' },
              { icon: '📅', t: 'Books viewings', b: 'Collects viewer details and books property viewing appointments automatically, 24/7.' },
            ].map((f) => (<div key={f.t} className="card"><div className="text-3xl mb-3">{f.icon}</div><h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2><p className="text-gray-500 text-sm">{f.b}</p></div>))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">{faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}</div>
        </div>
      </section>

      <div className="container-lg max-w-4xl pb-4 flex flex-wrap gap-4 text-sm text-gray-500">
        <span>Related:</span>
        <Link href="/blog/chatbot-for-real-estate" className="text-primary underline underline-offset-2">AI chatbot for real estate guide →</Link>
        <Link href="/blog/chatbot-for-lead-generation" className="text-primary underline underline-offset-2">Chatbot for lead generation →</Link>
        <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
      </div>

      <CTABanner heading="Qualify real estate leads 24/7 with AI" sub="Trains on your listings. Books viewings automatically. Free trial." />
    </>
  );
}

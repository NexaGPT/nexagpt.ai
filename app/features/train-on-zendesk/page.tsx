import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Train AI Chatbot on Zendesk — Auto-Answer Support Tickets | NexaGPT',
  description: 'Connect NexaGPT to your Zendesk Help Center. Train your AI chatbot on every article automatically and deflect up to 80% of support tickets.',
  alternates: { canonical: 'https://nexagpt.ai/features/train-on-zendesk' },
};

const faqs = [
  { q: 'How does NexaGPT connect to Zendesk?', a: 'Enter your Zendesk subdomain and API key in NexaGPT\'s Zendesk source panel. NexaGPT fetches all published Help Center articles and indexes them automatically — no manual copy-paste.' },
  { q: 'Does the chatbot update when I update Zendesk articles?', a: 'Yes. You can configure a refresh schedule (daily, weekly) so NexaGPT re-crawls your Zendesk Help Center and keeps the chatbot\'s knowledge current.' },
  { q: 'Which Zendesk plans are supported?', a: 'Any Zendesk plan with Help Center (Guide) enabled. This includes Suite Team, Suite Growth, Suite Professional, and Suite Enterprise.' },
  { q: 'Can I train on both Zendesk and my website?', a: 'Yes. NexaGPT supports multiple sources simultaneously — Zendesk, website, PDFs, Notion, YouTube, and Confluence can all be active at once for one chatbot.' },
];

const steps = [
  { name: 'Connect Zendesk', text: 'Enter your Zendesk subdomain and generate an API key from your Zendesk admin panel. Paste both into NexaGPT\'s Zendesk source settings.' },
  { name: 'Select categories', text: 'Choose which Help Center categories and sections to include. NexaGPT fetches all published articles in your selection.' },
  { name: 'Train & go live', text: 'Click Train. NexaGPT indexes all articles in minutes. Your chatbot immediately answers visitor questions from your Zendesk knowledge base.' },
];

export default function TrainOnZendeskPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Train AI Chatbot on Zendesk — NexaGPT', description: 'Connect Zendesk Help Center to NexaGPT and auto-answer support tickets 24/7.', url: 'https://nexagpt.ai/features/train-on-zendesk' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Features', url: 'https://nexagpt.ai/features' }, { name: 'Train on Zendesk', url: 'https://nexagpt.ai/features/train-on-zendesk' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to train an AI chatbot on Zendesk with NexaGPT', description: 'Connect your Zendesk Help Center to NexaGPT in 3 steps and auto-answer support questions.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Train on Zendesk</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
            Train your AI chatbot on your Zendesk Help Center
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-4">
            Connect NexaGPT to Zendesk in 60 seconds. Your chatbot automatically learns from every Help Center article — no copy-paste, no manual updates — and answers visitor questions 24/7.
          </p>
          <p className="text-gray-500 mb-10">
            When your Zendesk articles update, NexaGPT re-crawls and refreshes the chatbot's knowledge automatically. Deflect up to 80% of inbound support tickets without hiring more agents.
          </p>
          <div className="flex gap-4 mb-12">
            <Link href="/sign-up" className="btn-primary text-base px-8 py-3.5">Try free — connect Zendesk in 60s</Link>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 ring-1 ring-black/5">
            <div className="bg-gray-100 px-4 py-2.5 flex items-center gap-2 border-b border-gray-200">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" /><span className="w-2.5 h-2.5 rounded-full bg-yellow-400" /><span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <div className="flex-1 mx-3 bg-white rounded px-3 py-0.5 text-xs text-gray-400 text-center">app.nexagpt.ai — Sources › Zendesk</div>
            </div>
            <Image src="/images/screenshots/sources-zendesk.png" alt="NexaGPT Zendesk source — connect Help Center articles" width={1440} height={900} className="w-full h-auto" />
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="section bg-gray-50">
        <div className="container-lg max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">3 steps to connect Zendesk</h2>
          <div className="space-y-4">
            {steps.map((s, i) => (
              <div key={s.name} className="flex gap-4 p-5 rounded-xl border border-gray-200 bg-white">
                <span className="w-8 h-8 rounded-lg bg-indigo-100 text-primary font-bold text-sm flex items-center justify-center shrink-0">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{s.name}</h3>
                  <p className="text-gray-500 text-sm">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Why connect Zendesk to your AI chatbot?</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: '🎫', t: 'Deflect 80% of tickets', b: 'Most support questions are answered by existing Zendesk articles. Your chatbot answers them instantly — without a human.' },
              { icon: '🔄', t: 'Always up to date', b: 'Refresh on a schedule. When you publish a new article or update an existing one, the chatbot learns it automatically.' },
              { icon: '🌍', t: 'Multi-language support', b: 'If your Zendesk has articles in multiple languages, NexaGPT indexes them all and responds in the visitor\'s language.' },
            ].map((b) => (
              <div key={b.t} className="card">
                <div className="text-3xl mb-3">{b.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{b.t}</h3>
                <p className="text-gray-500 text-sm">{b.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-gray-50">
        <div className="container-lg max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">FAQ: Train on Zendesk</h2>
          <div className="space-y-5">
            {faqs.map((f) => (
              <div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner heading="Connect your Zendesk Help Center in 60 seconds" sub="14-day free trial. Deflect support tickets automatically. No credit card." />
    </>
  );
}

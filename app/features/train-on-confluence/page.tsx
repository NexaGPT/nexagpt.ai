import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Confluence Chatbot — Train AI on Your Atlassian Wiki | NexaGPT',
  description: 'Build a Confluence chatbot with NexaGPT. Connect your Atlassian wiki and get instant AI answers from your knowledge base — no code, free trial.',
  alternates: { canonical: 'https://nexagpt.ai/features/train-on-confluence' },
};

const faqs = [
  { q: 'What is the best Confluence chatbot?', a: 'NexaGPT is the best Confluence chatbot in 2026. It connects directly to Confluence Cloud, ingests all pages and child pages automatically, and answers customer or team questions instantly. No manual copy-paste — NexaGPT refreshes your chatbot from Confluence on a schedule you control.' },
  { q: 'Does NexaGPT support Confluence Cloud and Data Center?', a: 'NexaGPT currently supports Confluence Cloud. Confluence Data Center / Server support is on the roadmap — contact us if this is a blocker for your team.' },
  { q: 'How do I connect Confluence to NexaGPT?', a: 'Go to Sources › Confluence in your NexaGPT dashboard. Enter your Confluence Cloud domain and generate an API token from your Atlassian account. NexaGPT fetches and indexes your spaces automatically.' },
  { q: 'Can I choose which Confluence spaces to train on?', a: 'Yes. You can select specific spaces, or include all spaces. Individual pages and nested child pages are all indexed automatically.' },
  { q: 'How often does NexaGPT refresh Confluence content?', a: 'You configure the refresh interval — daily or weekly. NexaGPT re-crawls your selected Confluence spaces and updates the chatbot\'s knowledge base on schedule.' },
];

const steps = [
  { name: 'Enter your Confluence domain', text: 'Go to Sources › Confluence. Enter your Confluence Cloud domain (e.g., yourcompany.atlassian.net) and generate an API token from atlassian.com/manage-profile.' },
  { name: 'Select spaces', text: 'Choose which Confluence spaces to include. NexaGPT fetches all pages within your selected spaces, including nested child pages.' },
  { name: 'Train & deploy', text: 'Click Train. Your chatbot is ready in minutes — answering questions from your Confluence knowledge base instantly.' },
];

export default function TrainOnConfluencePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Train AI Chatbot on Confluence — NexaGPT', description: 'Connect Confluence Cloud to NexaGPT and answer questions from your wiki automatically.', url: 'https://nexagpt.ai/features/train-on-confluence' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Features', url: 'https://nexagpt.ai/features' }, { name: 'Train on Confluence', url: 'https://nexagpt.ai/features/train-on-confluence' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to train an AI chatbot on Confluence with NexaGPT', description: 'Connect your Confluence Cloud knowledge base to NexaGPT in 3 steps.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-blue-50 text-blue-600 mb-4">Train on Confluence</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
            Confluence chatbot: answer questions from your Atlassian wiki
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-4">
            Connect NexaGPT to Confluence Cloud and your chatbot instantly learns from your entire knowledge base. Internal wikis, product docs, runbooks — all indexed and searchable through natural conversation.
          </p>
          <p className="text-gray-500 mb-10">
            Perfect for customer-facing support bots that need deep product knowledge, or internal bots that help your team find information fast — without digging through Confluence manually.
          </p>
          <div className="flex gap-4 mb-12">
            <Link href="/sign-up" className="btn-primary text-base px-8 py-3.5">Start free — connect Confluence today</Link>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 ring-1 ring-black/5">
            <div className="bg-gray-100 px-4 py-2.5 flex items-center gap-2 border-b border-gray-200">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" /><span className="w-2.5 h-2.5 rounded-full bg-yellow-400" /><span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <div className="flex-1 mx-3 bg-white rounded px-3 py-0.5 text-xs text-gray-400 text-center">app.nexagpt.ai — Sources › Confluence</div>
            </div>
            <Image src="/images/screenshots/sources-confluence.png" alt="NexaGPT Confluence source — connect knowledge base" width={1440} height={900} className="w-full h-auto" />
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="section bg-gray-50">
        <div className="container-lg max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">3 steps to connect Confluence</h2>
          <div className="space-y-4">
            {steps.map((s, i) => (
              <div key={s.name} className="flex gap-4 p-5 rounded-xl border border-gray-200 bg-white">
                <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 font-bold text-sm flex items-center justify-center shrink-0">{i + 1}</span>
                <div><h3 className="font-semibold text-gray-900 mb-1">{s.name}</h3><p className="text-gray-500 text-sm">{s.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Use cases</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { t: 'Customer support bot', b: 'Train on your Confluence product docs so customers get instant answers without opening a support ticket.' },
              { t: 'Internal knowledge bot', b: 'Embed on your intranet so employees can ask questions and find information from your Confluence wiki instantly.' },
              { t: 'Onboarding assistant', b: 'Point new hires to the onboarding chatbot. It answers questions from your Confluence runbooks and SOPs automatically.' },
              { t: 'Developer docs bot', b: 'Train on your Confluence API docs and let developers self-serve answers to technical questions 24/7.' },
            ].map((u) => (
              <div key={u.t} className="card">
                <h3 className="font-semibold text-gray-900 mb-2">{u.t}</h3>
                <p className="text-gray-500 text-sm">{u.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-gray-50">
        <div className="container-lg max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">FAQ: Train on Confluence</h2>
          <div className="space-y-5">
            {faqs.map((f) => (
              <div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner heading="Connect your Confluence knowledge base today" sub="14-day free trial. Indexed in minutes. No credit card required." />
    </>
  );
}

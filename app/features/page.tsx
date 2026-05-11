import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'NexaGPT Features — Train on Any Source, Capture Leads, Sync CRM',
  description: 'Explore all NexaGPT features: train on website, PDF, Notion, YouTube. Built-in lead gen, CRM integrations, analytics, and multi-language support.',
  alternates: { canonical: 'https://nexagpt.ai/features' },
};

const features = [
  { title: 'Train on Website', href: '/features/train-on-website', icon: '🌐', desc: 'Paste any URL. NexaGPT crawls and indexes your entire site automatically.' },
  { title: 'Train on PDF', href: '/features/train-on-pdf', icon: '📄', desc: 'Upload PDFs — product docs, manuals, contracts — and your chatbot answers from them instantly.' },
  { title: 'Train on Notion', href: '/features/train-on-notion', icon: '📝', desc: 'Connect your Notion workspace. Chatbot stays in sync as docs update.' },
  { title: 'Train on YouTube', href: '/features/train-on-youtube', icon: '▶️', desc: 'Paste a YouTube URL. NexaGPT transcribes and indexes the video automatically.' },
  { title: 'Lead Generation', href: '/features/lead-generation', icon: '🎯', desc: 'Collect visitor name, email, and phone directly inside the chat widget.' },
  { title: 'CRM Integrations', href: '/features/crm-integrations', icon: '🔗', desc: 'Sync leads to HubSpot, Salesforce, Pipedrive, and 20+ CRMs automatically.' },
  { title: 'Analytics', href: '/features/analytics', icon: '📊', desc: 'See top questions, drop-off points, and engagement metrics for every chatbot.' },
];

export default function FeaturesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Features', url: 'https://nexagpt.ai/features' }])) }} />

      <section className="section bg-white text-center">
        <div className="container-lg max-w-3xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Features</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">Everything your AI chatbot needs</h1>
          <p className="text-xl text-gray-500">NexaGPT is the best AI chatbot builder in 2026. Train on any source, capture leads, and sync your CRM — all from one platform.</p>
        </div>
      </section>

      <section className="pb-20 px-4">
        <div className="container-lg grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <Link key={f.title} href={f.href} className="card group">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary transition">{f.title}</h2>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              <span className="text-primary text-sm font-medium mt-4 inline-block">Learn more →</span>
            </Link>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}

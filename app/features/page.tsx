import { SITE_URL } from '@/lib/site';
﻿import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { breadcrumbSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'NexaGPT Features — Train on Any Source, Capture Leads, Sync CRM',
  description: 'Explore all NexaGPT features: train on website, PDF, Notion, YouTube. Built-in lead gen, CRM integrations, analytics, and multi-language support.',
  alternates: { canonical: `${SITE_URL}/features` },
};

const features = [
  {
    title: 'Train on Website',
    href: '/features/train-on-website',
    desc: 'Paste any URL. NexaGPT crawls and indexes your entire site automatically.',
    img: '/images/screenshots/sources-website.png',
    gradient: 'from-indigo-500 to-blue-600',
  },
  {
    title: 'Train on PDF',
    href: '/features/train-on-pdf',
    desc: 'Upload PDFs — product docs, manuals, contracts — and your chatbot answers from them instantly.',
    img: '/images/screenshots/sources-files.png',
    gradient: 'from-blue-500 to-cyan-600',
  },
  {
    title: 'Train on Notion',
    href: '/features/train-on-notion',
    desc: 'Connect your Notion workspace. Chatbot stays in sync as docs update.',
    img: '/images/screenshots/sources-notion.png',
    gradient: 'from-slate-500 to-gray-700',
  },
  {
    title: 'Train on YouTube',
    href: '/features/train-on-youtube',
    desc: 'Paste a YouTube URL. NexaGPT transcribes and indexes the video automatically.',
    img: '/images/screenshots/sources-youtube.png',
    gradient: 'from-red-500 to-rose-600',
  },
  {
    title: 'Lead Generation',
    href: '/features/lead-generation',
    desc: 'Collect visitor name, email, and phone directly inside the chat widget.',
    img: '/images/screenshots/leads.png',
    gradient: 'from-orange-500 to-amber-600',
  },
  {
    title: 'CRM Integrations',
    href: '/features/crm-integrations',
    desc: 'Sync leads to HubSpot, Salesforce, Pipedrive, and 20+ CRMs automatically.',
    img: '/images/screenshots/integrations.png',
    gradient: 'from-cyan-500 to-teal-600',
  },
  {
    title: 'Analytics',
    href: '/features/analytics',
    desc: 'See top questions, drop-off points, and engagement metrics for every chatbot.',
    img: '/images/screenshots/analytics.png',
    gradient: 'from-emerald-500 to-green-700',
  },
];

export default function FeaturesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'Features', url: `${SITE_URL}/features` }])) }} />

      {/* Hero with product overview */}
      <section className="section bg-white">
        <div className="container-lg max-w-4xl text-center mb-14">
          <p className="eyebrow mb-4">Features</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">Everything your AI chatbot needs</h1>
          <p className="text-xl text-gray-500 mb-10">Train on any source, capture leads, and sync your CRM — all from one platform.</p>

          {/* Overview screenshot */}
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 ring-1 ring-black/5 text-left">
            <div className="bg-gray-100 px-4 py-2.5 flex items-center gap-2 border-b border-gray-200">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <div className="flex-1 mx-3 bg-white rounded px-3 py-0.5 text-xs text-gray-400 text-center">app.nexagpt.ai</div>
            </div>
            <img src="/images/screenshots/overview.png" alt="NexaGPT feature overview dashboard" width="1280" height="800" loading="lazy" className="w-full h-auto block" />
          </div>
        </div>
      </section>

      {/* Feature cards with screenshot thumbnails */}
      <section className="pb-20 px-4">
        <div className="container-lg grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <Link
              key={f.title}
              href={f.href}
              className="group rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition overflow-hidden flex flex-col"
            >
              {/* Screenshot thumbnail */}
              <div className={`h-40 bg-gradient-to-br ${f.gradient} overflow-hidden relative`}>
                <Image
                  src={f.img}
                  alt={f.title}
                  width={800}
                  height={500}
                  className="w-full h-full object-cover object-top opacity-80 group-hover:opacity-95 transition scale-105"
                />
              </div>
              <div className="p-5">
                <h2 className="text-base font-semibold text-gray-900 mb-2 group-hover:text-primary transition">{f.title}</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-3">{f.desc}</p>
                <span className="text-primary text-sm font-medium">Learn more →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}

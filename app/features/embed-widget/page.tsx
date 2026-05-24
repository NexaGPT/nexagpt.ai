import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Embed AI Chatbot on Any Website — One Line of Code | NexaGPT',
  description: 'Embed your NexaGPT chatbot on any website with one script tag. Works on Webflow, WordPress, Shopify, Framer, Squarespace, and any custom HTML site.',
  alternates: { canonical: 'https://nexagpt.ai/features/embed-widget' },
};

const platforms = [
  { name: 'Webflow', icon: '🔷' },
  { name: 'WordPress', icon: '🔵' },
  { name: 'Shopify', icon: '🛍️' },
  { name: 'Framer', icon: '⬛' },
  { name: 'Squarespace', icon: '⬜' },
  { name: 'Wix', icon: '🔲' },
  { name: 'Custom HTML', icon: '💻' },
  { name: 'React / Next.js', icon: '⚛️' },
];

const faqs = [
  { q: 'How do I embed NexaGPT on my website?', a: 'Copy the one-line script tag from your NexaGPT dashboard and paste it just before the </body> tag on your website. That\'s it — the chatbot widget appears immediately.' },
  { q: 'Does the embed work on Webflow?', a: 'Yes. In Webflow, go to Project Settings → Custom Code → Footer Code and paste the NexaGPT script tag. The widget appears on all pages automatically.' },
  { q: 'Can I customize how the widget looks?', a: 'Yes. The widget inherits the colors, avatar, name, and welcome message you configure in NexaGPT\'s Appearance settings. You can also add Custom CSS for deeper styling.' },
  { q: 'Can I show the widget only on certain pages?', a: 'Yes. You can use the NexaGPT JavaScript API to show or hide the widget conditionally, or embed it only on specific pages by placing the script only on those templates.' },
  { q: 'Is there a React or Next.js integration?', a: 'Yes. You can drop the script tag into your _document.tsx or layout.tsx file, or use the NexaGPT npm package for programmatic widget control in React apps.' },
];

const steps = [
  { name: 'Create your chatbot', text: 'Add your training sources (website, PDF, Notion, YouTube, Zendesk) and customize the widget appearance.' },
  { name: 'Copy the embed script', text: 'From your dashboard, click "Embed" and copy the one-line <script> tag for your chatbot.' },
  { name: 'Paste before </body>', text: 'Paste the script tag on your website just before </body>. Works on any platform — Webflow, WordPress, Shopify, or raw HTML.' },
  { name: 'Go live instantly', text: 'Reload your website. The chat widget appears in the bottom-right corner, ready to answer visitor questions.' },
];

export default function EmbedWidgetPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Embed AI Chatbot Widget — NexaGPT', description: 'Embed NexaGPT on any website with one script tag. Works on Webflow, WordPress, Shopify, Framer.', url: 'https://nexagpt.ai/features/embed-widget' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Features', url: 'https://nexagpt.ai/features' }, { name: 'Embed Widget', url: 'https://nexagpt.ai/features/embed-widget' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to embed NexaGPT on your website', description: 'Add an AI chatbot to any website in 4 steps using NexaGPT\'s one-line embed code.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Embed Widget</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
            One line of code. Live on any website.
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-4">
            Embed your NexaGPT AI chatbot on any website with a single script tag. No developer required. Works on Webflow, WordPress, Shopify, Framer, Squarespace, and any custom site.
          </p>
          <p className="text-gray-500 mb-8">
            Customize colors, avatar, and welcome message from your dashboard. The widget updates instantly — no need to change your website code again.
          </p>

          {/* Code snippet */}
          <div className="bg-gray-900 rounded-xl p-5 mb-8 font-mono text-sm overflow-x-auto">
            <p className="text-gray-400 mb-2 text-xs">Paste this before &lt;/body&gt; on your website:</p>
            <code className="text-emerald-400">
              {'<script src="https://cdn.nexagpt.ai/widget.js" data-chatbot-id="YOUR_CHATBOT_ID" async></script>'}
            </code>
          </div>

          <div className="flex gap-4 mb-12">
            <Link href="/sign-up" className="btn-primary text-base px-8 py-3.5">Get your embed code free</Link>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 ring-1 ring-black/5">
            <div className="bg-gray-100 px-4 py-2.5 flex items-center gap-2 border-b border-gray-200">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" /><span className="w-2.5 h-2.5 rounded-full bg-yellow-400" /><span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <div className="flex-1 mx-3 bg-white rounded px-3 py-0.5 text-xs text-gray-400 text-center">app.nexagpt.ai — Appearance & Widget Preview</div>
            </div>
            <Image src="/images/screenshots/appearance-full.png" alt="NexaGPT widget customization and embed preview" width={1440} height={900} className="w-full h-auto" />
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="section bg-gray-50">
        <div className="container-lg max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">4 steps to go live</h2>
          <div className="space-y-4">
            {steps.map((s, i) => (
              <div key={s.name} className="flex gap-4 p-5 rounded-xl border border-gray-200 bg-white">
                <span className="w-8 h-8 rounded-lg bg-indigo-100 text-primary font-bold text-sm flex items-center justify-center shrink-0">{i + 1}</span>
                <div><h3 className="font-semibold text-gray-900 mb-1">{s.name}</h3><p className="text-gray-500 text-sm">{s.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="section bg-white">
        <div className="container-lg max-w-3xl text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Works on every platform</h2>
          <div className="grid grid-cols-4 gap-4">
            {platforms.map((p) => (
              <div key={p.name} className="card text-center py-5">
                <div className="text-2xl mb-2">{p.icon}</div>
                <p className="text-sm font-medium text-gray-700">{p.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-gray-50">
        <div className="container-lg max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Embed widget FAQ</h2>
          <div className="space-y-5">
            {faqs.map((f) => (
              <div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner heading="Get your embed code in 5 minutes" sub="Works on any website. One script tag. No developer needed." />
    </>
  );
}

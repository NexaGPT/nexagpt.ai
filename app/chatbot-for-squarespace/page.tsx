import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, howToSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Chatbot for Squarespace — Add AI Chat in 5 Minutes | NexaGPT',
  description: 'Add an AI chatbot to any Squarespace website in 5 minutes. No plugin required — one code inject. Trains on your Squarespace content. Free trial.',
  alternates: { canonical: `${SITE_URL}/chatbot-for-squarespace` },
};

const steps = [
  { name: 'Sign up for NexaGPT', text: 'Create your free account. 14-day free trial, no credit card required.' },
  { name: 'Train on your Squarespace site', text: 'Paste your Squarespace site URL. NexaGPT crawls your pages, blog posts, and product pages automatically.' },
  { name: 'Customize the chat widget', text: 'Set colors, name, and welcome message to match your Squarespace site style.' },
  { name: 'Inject into Squarespace', text: 'In Squarespace: Settings → Advanced → Code Injection → Footer. Paste the NexaGPT script tag. Click Save. The chatbot is live on your entire site immediately.' },
];

const faqs = [
  { q: 'How do I add a chatbot to Squarespace?', a: 'Add a chatbot to Squarespace via code injection: Settings → Advanced → Code Injection → Footer. Paste the NexaGPT script tag in the Footer section and click Save. The chatbot appears on all pages of your Squarespace site immediately. This works on any Squarespace plan that includes code injection (Business plan and above).' },
  { q: 'Does Squarespace allow chatbots?', a: 'Yes. Squarespace allows third-party chatbots via its Code Injection feature (available on Business plans and above). You paste a script tag in the Footer code injection area, and the chatbot widget appears on all pages. NexaGPT is fully compatible with all Squarespace templates and versions.' },
  { q: 'Which Squarespace plan is needed for a chatbot?', a: 'Squarespace\'s code injection feature (required to add NexaGPT) is available on the Business plan and above. The Personal plan does not support code injection. If you are on a Personal plan, upgrading to Business is required to add any third-party chatbot or custom scripts.' },
];

export default function ChatbotForSquarespacePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'Chatbot for Squarespace', url: `${SITE_URL}/chatbot-for-squarespace` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Add a Chatbot to Squarespace', description: 'Add an AI chatbot to Squarespace in 5 minutes using NexaGPT.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <p className="eyebrow mb-4">Squarespace</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">AI Chatbot for Squarespace — Live in 5 Minutes</h1>
          <p className="text-xl text-gray-600 mb-10">Add a ChatGPT-powered chatbot to any Squarespace site with one code injection. Trains on your Squarespace pages and blog posts automatically — no developer required.</p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to add a chatbot to Squarespace</h2>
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

          <div className="bg-gray-50 rounded-2xl p-7 mb-14">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Where to add the script in Squarespace</h2>
            <p className="text-sm text-gray-500"><strong>Settings → Advanced → Code Injection → Footer</strong></p>
            <p className="text-sm text-gray-500 mt-2">Paste the NexaGPT script tag in the Footer code injection field. Click Save. No republishing required — the chatbot appears immediately.</p>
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
            <Link href="/chatgpt-for-website" className="text-primary underline underline-offset-2">ChatGPT for website →</Link>
            <Link href="/chatbot-for-webflow" className="text-primary underline underline-offset-2">Chatbot for Webflow →</Link>
            <Link href="/chatbot-for-wordpress" className="text-primary underline underline-offset-2">Chatbot for WordPress →</Link>
            <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
          </div>
        </div>
      </section>

      <CTABanner heading="Add an AI chatbot to Squarespace today" sub="Trains on your content. One code inject. Free trial." />
    </>
  );
}

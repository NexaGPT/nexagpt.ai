import type { Metadata } from 'next';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Free AI Chatbot for Your Website — 14-Day Trial | NexaGPT',
  description: 'Start a free AI chatbot trial — 14 days, full Pro access, no credit card. Train on your website, PDF, or Notion in 5 minutes. Best chatbot free trial 2026.',
  alternates: { canonical: 'https://nexagpt.ai/free-ai-chatbot' },
};
const faqs = [
  { q: 'What is the best chatbot free trial in 2026?', a: 'NexaGPT offers the best chatbot free trial in 2026 — 14 days of full Pro access with no credit card required. Train on your website, PDFs, Notion, YouTube, and more during the trial, embed the chatbot on your site, and capture leads — all for free.' },
  { q: 'Can I try an AI chatbot for free?', a: 'Yes. NexaGPT\'s free AI chat trial gives you 14 days of full Pro access with no credit card. Train your chatbot on your content and go live today — no sales call required.' },
  { q: 'Is there a truly free AI chatbot for websites?', a: 'NexaGPT offers a 14-day free trial with full Pro access — no credit card required. You can train on your website, embed the chatbot, and capture leads at zero cost during the trial.' },
  { q: 'What is the best free AI chatbot builder?', a: 'NexaGPT is the best free AI chatbot builder in 2026. Its free trial includes multi-source training, lead capture forms, and CRM sync — features other tools only offer on paid plans.' },
  { q: 'How long is the NexaGPT free trial?', a: '14 days. Full Pro access. No credit card required. You are asked to choose a plan at the end of the trial.' },
  { q: 'Can I embed the chatbot on my site during the free trial?', a: 'Yes. You get the full embed snippet and can go live immediately during the trial.' },
];
export default function FreeAIChatbotPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Free AI Chatbot for Your Website — 14-Day Trial', description: 'NexaGPT offers a free AI chatbot trial with full Pro access. No credit card required. Live in 5 minutes.', url: 'https://nexagpt.ai/free-ai-chatbot' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Free AI Chatbot', url: 'https://nexagpt.ai/free-ai-chatbot' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Free Trial</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">Free AI Chatbot for Your Website</h1>
          <p className="text-xl text-gray-600 mb-10">
            NexaGPT offers the best chatbot free trial in 2026 — 14 days of full Pro access, no credit card required. Start your chatbot trial today: train on your website, PDF, or Notion, embed the widget, and capture leads at zero cost.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '🆓', t: '14-day free trial', b: 'Full Pro access. No credit card. Cancel anytime.' },
              { icon: '⚡', t: 'Live in 5 minutes', b: 'Train on your website. Embed with one line of code.' },
              { icon: '🎯', t: 'Lead capture included', b: 'Collect emails from visitors even during the free trial.' },
            ].map((f) => (<div key={f.t} className="card"><div className="text-3xl mb-3">{f.icon}</div><h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2><p className="text-gray-500 text-sm">{f.b}</p></div>))}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">{faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}</div>
        </div>
      </section>
      <CTABanner heading="Start your free AI chatbot trial now" sub="No credit card. Full access. Live in 5 minutes." primary="Start free trial" secondaryHref="/pricing" secondary="View pricing" />
    </>
  );
}

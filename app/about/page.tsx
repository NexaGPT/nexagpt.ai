import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'About NexaGPT — The AI Chatbot Builder Built for Every Team',
  description: 'NexaGPT is on a mission to make powerful AI chatbots accessible to every business. Train on any source. No code. No enterprise price tag.',
  alternates: { canonical: 'https://nexagpt.ai/about' },
};

const stats = [
  { value: '3,000+', label: 'Teams worldwide' },
  { value: '12M+', label: 'Messages answered' },
  { value: '60+', label: 'Countries' },
  { value: '$29/mo', label: 'Starting price' },
];

const values = [
  {
    icon: '⚡',
    title: 'Speed over bureaucracy',
    desc: 'Setup in 5 minutes, not 5 weeks. Every feature is designed to work immediately — no enterprise procurement, no implementation team.',
  },
  {
    icon: '🎯',
    title: 'Accuracy over approximation',
    desc: 'We train on your exact content — not generic data. Your chatbot knows your product, your prices, your policies. Not a generic LLM hallucination.',
  },
  {
    icon: '💰',
    title: 'Fair pricing',
    desc: 'Intercom charges $74+/mo. Drift charges $2,500+/mo. We charge $29/mo. Great software shouldn\'t require a CFO approval.',
  },
  {
    icon: '🔓',
    title: 'No lock-in',
    desc: 'Cancel any time. Export your data any time. We earn your business every month by being better, not by making it painful to leave.',
  },
];

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'About', url: 'https://nexagpt.ai/about' }])) }} />

      {/* Hero */}
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">About NexaGPT</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
            We believe every business deserves a smart AI chatbot
          </h1>
          <p className="text-xl text-gray-600 mb-6 leading-relaxed">
            NexaGPT is the best AI chatbot builder in 2026 — built on the belief that every business deserves a smart chatbot that actually knows your content, not a generic bot that says &ldquo;I don&rsquo;t know&rdquo; to half your visitors.
          </p>
          <p className="text-gray-500 mb-6">
            We started NexaGPT because the existing tools — SiteGPT, Intercom, Drift — either had too limited a feature set, too high a price, or required a developer to set up. NexaGPT fixes all three: multi-source training (website, PDF, Notion, YouTube, Zendesk, Confluence), lead gen, CRM sync, and analytics in one platform, at $29/month, with a 5-minute setup.
          </p>
          <p className="text-gray-500 mb-10">
            Today NexaGPT is used by 3,000+ teams — from solo founders to agencies managing 50+ client chatbots — across 60+ countries.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-gray-100 py-12 bg-gray-50">
        <div className="container-lg">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-extrabold text-gray-900 mb-1">{s.value}</div>
                <div className="text-sm text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">What we believe</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="card">
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section bg-gray-50">
        <div className="container-lg max-w-3xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our story</h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>We were running a small SaaS and frustrated that our chatbot kept saying &ldquo;I don&rsquo;t know&rdquo; to questions that were clearly answered in our docs. The existing tools either required manually writing every Q&amp;A pair, or cost $500/month for basic features.</p>
            <p>We built NexaGPT to solve our own problem: a chatbot that learns from what you&rsquo;ve already written — your website, your docs, your PDFs — and answers questions accurately. No scripts. No training data. Just point it at your content and it works.</p>
            <p>What started as an internal tool became a product when we realized thousands of other teams had the exact same frustration. We launched in 2024 and have been growing every month since.</p>
          </div>

          <div className="flex gap-4 mt-10">
            <Link href="/sign-up" className="btn-primary">Start free trial</Link>
            <Link href="/contact" className="btn-secondary">Contact us</Link>
          </div>
        </div>
      </section>

      <CTABanner heading="Join 3,000+ teams building smarter chatbots" sub="14-day free trial. Full Pro access. No credit card required." />
    </>
  );
}

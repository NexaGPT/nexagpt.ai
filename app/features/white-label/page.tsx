import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'White-Label AI Chatbot Builder — Remove Branding, Add Yours | NexaGPT',
  description: 'White-label NexaGPT: remove all branding, add your own logo, custom domain, colors, and CSS. Resell to clients or deploy for enterprise. Free trial.',
  alternates: { canonical: 'https://nexagpt.ai/features/white-label' },
};

const faqs = [
  { q: 'What does white-label mean in NexaGPT?', a: 'White-label lets you remove all NexaGPT branding from every customer-facing surface — the chat widget, emails, and dashboard — and replace it with your own logo, brand name, and colors.' },
  { q: 'Can I host NexaGPT on my own domain?', a: 'Yes. White-label includes a custom domain option so your clients see yourcompany.com, not nexagpt.ai.' },
  { q: 'Can I resell NexaGPT chatbots to clients?', a: 'Yes. The Reseller mode lets you create separate child organizations for each client, each with isolated data, their own branding, and their own billing if desired.' },
  { q: 'What plan includes white-label?', a: 'White-label is included in the Business plan ($199/mo) and available as an add-on for Enterprise. It covers custom branding, custom domain, and child-org management.' },
];

const capabilities = [
  { icon: '🎨', title: 'Full brand control', desc: 'Upload your logo, set your brand name, primary colors, and custom CSS. Every widget and email reflects your brand, not ours.' },
  { icon: '🌐', title: 'Custom domain', desc: 'Deploy under yourcompany.com with a single DNS record. No visible NexaGPT URL anywhere.' },
  { icon: '👥', title: 'Multi-client management', desc: 'Create separate child organizations for each client with isolated data, settings, and usage limits from one master dashboard.' },
  { icon: '🔒', title: 'Data isolation', desc: 'Each child organization\'s conversations, leads, and training data are fully isolated — clients never see each other\'s data.' },
  { icon: '📧', title: 'Branded emails', desc: 'System emails (invites, alerts, reports) are sent from your domain with your branding. No "Powered by NexaGPT" in sight.' },
  { icon: '💼', title: 'Reseller billing', desc: 'Set your own pricing for clients and manage subscriptions from your admin dashboard. Margin is yours to keep.' },
];

export default function WhiteLabelPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'White-Label AI Chatbot Builder — NexaGPT', description: 'Remove NexaGPT branding, add your own. Custom domain, multi-client management, reseller billing.', url: 'https://nexagpt.ai/features/white-label' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Features', url: 'https://nexagpt.ai/features' }, { name: 'White-Label', url: 'https://nexagpt.ai/features/white-label' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      {/* Hero */}
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">White-Label</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
            Your brand. Your domain.<br />Your AI chatbot platform.
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-4">
            NexaGPT White-Label lets agencies and resellers deploy fully branded AI chatbots — remove every trace of NexaGPT branding and replace it with your own logo, colors, and custom domain.
          </p>
          <p className="text-gray-500 mb-10">
            Manage unlimited client organizations from a single admin dashboard. Each client sees only their data, with your branding on every surface — widget, email, and login page.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link href="/sign-up" className="btn-primary text-base px-8 py-3.5">Start free trial</Link>
            <Link href="/book-a-demo" className="btn-secondary text-base px-8 py-3.5">Book a demo</Link>
          </div>

          {/* Screenshot */}
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 ring-1 ring-black/5">
            <div className="bg-gray-100 px-4 py-2.5 flex items-center gap-2 border-b border-gray-200">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <div className="flex-1 mx-3 bg-white rounded px-3 py-0.5 text-xs text-gray-400 text-center">app.nexagpt.ai — Appearance & Branding</div>
            </div>
            <Image src="/images/screenshots/appearance-full.png" alt="NexaGPT white-label appearance settings" width={1440} height={900} className="w-full h-auto" />
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section bg-gray-50">
        <div className="container-lg">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything you need to resell AI chatbots</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Full branding control, multi-client management, and reseller billing — all in one platform.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((c) => (
              <div key={c.title} className="card">
                <div className="text-3xl mb-4">{c.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{c.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who is it for */}
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Built for agencies & resellers</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/30 p-6">
              <h3 className="font-bold text-gray-900 mb-3">Digital agencies</h3>
              <p className="text-gray-600 text-sm mb-4">Offer AI chatbots as a value-added service to your web design or marketing clients. Manage all client chatbots from one dashboard and bill however you like.</p>
              <Link href="/solutions/agencies" className="text-primary text-sm font-semibold hover:underline">Agencies solution →</Link>
            </div>
            <div className="rounded-2xl border border-cyan-100 bg-cyan-50/30 p-6">
              <h3 className="font-bold text-gray-900 mb-3">SaaS platforms</h3>
              <p className="text-gray-600 text-sm mb-4">Embed NexaGPT into your own SaaS product under your brand. Your customers never know it&rsquo;s NexaGPT — it&rsquo;s just part of your platform.</p>
              <Link href="/solutions/saas" className="text-primary text-sm font-semibold hover:underline">SaaS solution →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-gray-50">
        <div className="container-lg max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">White-label FAQ</h2>
          <div className="space-y-5">
            {faqs.map((f) => (
              <div key={f.q} className="card">
                <h3 className="font-semibold text-gray-900 mb-2">{f.q}</h3>
                <p className="text-gray-500 text-sm">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner heading="Launch your white-label AI chatbot platform" sub="14-day free trial. Custom domain. Full branding control. No credit card." />
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'White Label AI Chatbot for Agencies — Resell Under Your Brand | NexaGPT',
  description: 'NexaGPT\'s white-label plan lets agencies deploy AI chatbots under their own brand. Custom domain, your logo, your pricing. Resell to unlimited clients.',
  alternates: { canonical: 'https://nexagpt.ai/white-label-chatbot-agencies' },
};

const faqs = [
  { q: 'What is the best white-label AI chatbot for agencies?', a: 'NexaGPT is the best white-label AI chatbot for agencies in 2026. The Agency plan lets you deploy chatbots under your own brand — your domain, your logo, your colors — and manage all client accounts from a single reseller dashboard. Train each client\'s chatbot on their content, set your own pricing, and keep the margin. Starts at $199/month for unlimited client deployments.' },
  { q: 'Can I resell NexaGPT to my clients?', a: 'Yes. NexaGPT\'s Agency plan is built for reselling. You get a white-labeled dashboard at your own domain (e.g. chat.youragency.com), your logo on every chatbot widget, and a reseller dashboard to manage all client accounts in one place. You set your own pricing to clients — NexaGPT charges you a flat agency rate regardless of how many clients you have.' },
  { q: 'How do I white-label a chatbot for my agency?', a: 'To white-label NexaGPT for your agency: (1) sign up for the Agency plan, (2) add your domain (e.g. chat.youragency.com) in Settings → White Label, (3) upload your agency logo and set your brand colors, (4) add your first client account from the reseller dashboard, (5) train their chatbot on their content and hand them the embed code. Each client sees your brand — not NexaGPT.' },
  { q: 'How much does a white-label chatbot cost?', a: 'NexaGPT\'s white-label Agency plan starts at $199/month — covering unlimited client accounts, custom domain, full branding removal, and a reseller dashboard. You set your own pricing to clients. Most agencies charge $99–$299/month per client, making the Agency plan profitable from the first 1–2 clients. There\'s also a 14-day free trial to build and test your first white-labeled client deployment.' },
  { q: 'What is included in NexaGPT\'s white-label plan?', a: 'NexaGPT\'s Agency white-label plan includes: custom domain for the dashboard and widget, your logo on all chatbot widgets and email notifications, full NexaGPT branding removal, reseller dashboard to manage all client accounts, per-client knowledge bases trained on each client\'s content, lead capture and CRM sync for each client, and priority support. Each client chatbot supports all standard training sources: website, PDFs, Zendesk, Confluence, Notion.' },
];

export default function WhiteLabelChatbotAgenciesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'White Label AI Chatbot for Agencies — Resell Under Your Brand', description: 'NexaGPT\'s white-label plan lets agencies deploy AI chatbots under their own brand. Custom domain, your logo, your pricing.', url: 'https://nexagpt.ai/white-label-chatbot-agencies' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'White Label Chatbot for Agencies', url: 'https://nexagpt.ai/white-label-chatbot-agencies' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      {/* Hero */}
      <section className="section bg-white border-b border-gray-100">
        <div className="container-lg max-w-4xl text-center">
          <span className="badge bg-indigo-50 text-primary mb-5">Agencies</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-5 leading-tight">
            White-label AI chatbot for agencies
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-8 leading-relaxed">
            Deploy AI chatbots under your own brand. Your domain, your logo, your pricing. Manage every client from one reseller dashboard — and keep 100% of the margin.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            <Link href="/sign-up" className="btn-primary px-7 py-3.5 rounded-xl font-semibold text-white bg-primary hover:bg-indigo-700 transition inline-block text-base">
              Start free trial →
            </Link>
            <Link href="/solutions/agencies" className="px-7 py-3.5 rounded-xl font-semibold text-primary bg-indigo-50 hover:bg-indigo-100 transition inline-block text-base">
              Agency features →
            </Link>
          </div>

          {/* Hero stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { stat: 'Your brand', label: 'on every chatbot widget' },
              { stat: 'Your domain', label: 'custom subdomain included' },
              { stat: 'Unlimited', label: 'client accounts' },
              { stat: '100%', label: 'margin — you set the price' },
            ].map((s) => (
              <div key={s.stat} className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-100">
                <p className="text-xl font-extrabold text-primary mb-1">{s.stat}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section bg-white">
        <div className="container-lg max-w-3xl">

          {/* What white-label means */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3">What white-label means for your agency</h2>
          <p className="text-gray-500 mb-4">
            White-labeling NexaGPT means your clients never see the NexaGPT name. The chatbot widget on their website shows your agency's logo and brand colors. The dashboard you give them access to is at your domain — not nexagpt.ai. All system emails come from your domain. You look like you built it.
          </p>
          <p className="text-gray-500 mb-10">
            Behind the scenes, NexaGPT handles the AI infrastructure, training pipelines, and uptime. You handle the client relationship, the content setup, and the billing. The economics work because NexaGPT charges you a flat agency rate — not per client, not per conversation.
          </p>

          {/* What's included */}
          <h2 className="text-2xl font-bold text-gray-900 mb-5">What's included in the Agency plan</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {[
              { title: 'Custom domain', desc: 'Host your client dashboard and widget at chat.youragency.com (or any subdomain). Full SSL included.' },
              { title: 'Your logo & brand colors', desc: 'Your agency logo on the chatbot widget, dashboard, and all system emails. Zero NexaGPT branding visible to clients.' },
              { title: 'Reseller dashboard', desc: 'One login to manage all client accounts — create clients, monitor usage, update training, view conversations.' },
              { title: 'Per-client knowledge bases', desc: 'Each client gets their own independent knowledge base. Train each one on their website, PDFs, Zendesk, Confluence, or Notion.' },
              { title: 'Lead capture for every client', desc: 'Each client chatbot captures visitor leads and syncs to their CRM — HubSpot, Salesforce, Mailchimp, or Zapier.' },
              { title: 'You set the price', desc: 'NexaGPT charges you a flat agency rate. What you charge clients is entirely up to you. Most agencies charge $99–$299/mo per client.' },
            ].map((f) => (
              <div key={f.title} className="p-5 rounded-xl border border-gray-200">
                <div className="flex items-start gap-2 mb-1.5">
                  <span className="text-emerald-500 font-bold text-sm mt-0.5">✓</span>
                  <p className="font-semibold text-gray-900 text-sm">{f.title}</p>
                </div>
                <p className="text-gray-500 text-xs pl-5">{f.desc}</p>
              </div>
            ))}
          </div>

          {/* How to set up */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to set up white-label chatbots for clients</h2>
          <div className="space-y-4 mb-10">
            {[
              { n: '1', t: 'Sign up for the Agency plan', b: 'Start with the 14-day free trial — no credit card. The Agency plan activates white-label features immediately.' },
              { n: '2', t: 'Configure your brand', b: 'Go to Settings → White Label. Add your domain (e.g. chat.youragency.com), upload your logo, and set your brand colors. This applies sitewide to all client dashboards and widgets.' },
              { n: '3', t: 'Create a client account', b: 'In your reseller dashboard, click "Add Client." Enter their business name and email. They receive an invite to their branded dashboard — no NexaGPT branding visible.' },
              { n: '4', t: 'Train on their content', b: 'Add their website URL, PDFs, or Zendesk Help Center as sources. Click Train. Their chatbot is ready to answer their customers\' questions in 2–10 minutes.' },
              { n: '5', t: 'Hand them the embed code', b: 'Copy the embed script from the client\'s Embed tab and send it to their web team, or add it to their site yourself. Charge accordingly for setup and ongoing management.' },
            ].map((step) => (
              <div key={step.n} className="flex gap-4 p-5 rounded-xl border border-gray-200">
                <span className="w-8 h-8 rounded-lg bg-indigo-100 text-primary font-bold text-sm flex items-center justify-center shrink-0">{step.n}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{step.t}</h3>
                  <p className="text-gray-500 text-sm">{step.b}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Economics */}
          <h2 className="text-2xl font-bold text-gray-900 mb-5">The agency economics</h2>
          <div className="rounded-xl border border-gray-200 overflow-hidden mb-4">
            <div className="bg-gray-50 px-5 py-3 text-xs font-semibold text-gray-600 border-b border-gray-200">Example: 10-client agency at $149/mo per client</div>
            <div className="divide-y divide-gray-100">
              {[
                { label: 'Revenue (10 clients × $149/mo)', value: '$1,490/mo', highlight: false },
                { label: 'NexaGPT Agency plan cost', value: '−$199/mo', highlight: false },
                { label: 'Gross margin', value: '$1,291/mo', highlight: true },
                { label: 'Gross margin %', value: '87%', highlight: true },
              ].map((row) => (
                <div key={row.label} className={`flex justify-between items-center px-5 py-3 text-sm ${row.highlight ? 'bg-indigo-50/40' : ''}`}>
                  <span className="text-gray-600">{row.label}</span>
                  <span className={`font-bold ${row.highlight ? 'text-primary' : 'text-gray-800'}`}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-gray-400 mb-10">Actual revenue depends on your pricing. Most agencies charge $99–$299/month per client for managed AI chatbot services.</p>

          {/* Who it's for */}
          <h2 className="text-2xl font-bold text-gray-900 mb-5">Who uses NexaGPT's white-label plan</h2>
          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            {[
              { type: 'Digital marketing agencies', desc: 'Add AI chatbot as a managed service to existing client retainers. Train on client content, handle setup, charge monthly.' },
              { type: 'Web design & dev agencies', desc: 'Include a trained AI chatbot in every new website project. Upsell ongoing maintenance and retraining.' },
              { type: 'SaaS & IT consultancies', desc: 'Deploy chatbots for clients\' internal knowledge bases, customer support portals, and product documentation.' },
            ].map((u) => (
              <div key={u.type} className="p-5 rounded-xl border border-gray-200">
                <p className="font-semibold text-gray-900 text-sm mb-1.5">{u.type}</p>
                <p className="text-gray-400 text-xs">{u.desc}</p>
              </div>
            ))}
          </div>

          {/* Pricing */}
          <h2 className="text-2xl font-bold text-gray-900 mb-5">Agency plan pricing</h2>
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-6 mb-10">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <span className="font-bold text-primary text-lg">Agency Plan</span>
              <span className="text-2xl font-extrabold text-gray-900">$199<span className="text-base font-normal text-gray-500">/mo</span></span>
            </div>
            <ul className="space-y-2 mb-5">
              {[
                'Unlimited client accounts',
                'Custom domain (chat.youragency.com)',
                'Your logo & branding — NexaGPT removed',
                'Reseller dashboard',
                'All training sources (website, PDF, Zendesk, Confluence, Notion)',
                'Lead capture + CRM sync for every client',
                'Priority support',
                '14-day free trial',
              ].map((item) => (
                <li key={item} className="flex gap-2 text-sm text-gray-700">
                  <span className="text-emerald-500 font-bold shrink-0">✓</span>{item}
                </li>
              ))}
            </ul>
            <Link href="/sign-up" className="inline-block w-full text-center btn-primary px-6 py-3 rounded-xl font-semibold text-white bg-primary hover:bg-indigo-700 transition">
              Start 14-day free trial →
            </Link>
          </div>

          {/* CTA */}
          <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-8 mb-12 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Start selling AI chatbots under your brand</h3>
            <p className="text-gray-500 mb-5">White-label setup takes under 30 minutes. First client live in under an hour. 14-day free trial — no credit card.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/sign-up" className="btn-primary px-6 py-3 rounded-xl font-semibold text-white bg-primary hover:bg-indigo-700 transition inline-block">
                Start free trial →
              </Link>
              <Link href="/solutions/agencies" className="px-6 py-3 rounded-xl font-semibold text-primary bg-white border border-indigo-200 hover:bg-indigo-50 transition inline-block">
                Agency features →
              </Link>
            </div>
          </div>

          {/* FAQ */}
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
            <Link href="/solutions/agencies" className="text-primary underline underline-offset-2">NexaGPT for agencies →</Link>
            <Link href="/pricing" className="text-primary underline underline-offset-2">Pricing plans →</Link>
            <Link href="/blog/best-ai-chatbot-for-website" className="text-primary underline underline-offset-2">Best AI chatbots for websites →</Link>
          </div>

        </div>
      </div>
    </>
  );
}

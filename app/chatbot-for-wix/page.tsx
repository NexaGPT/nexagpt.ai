import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'AI Chatbot for Wix — Add in 5 Minutes | NexaGPT',
  description: 'Add an AI chatbot to your Wix website in 5 minutes. Use Wix\'s HTML embed widget to add NexaGPT\'s script. Trains on your content. Free 14-day trial.',
  alternates: { canonical: 'https://nexagpt.ai/chatbot-for-wix' },
};

const steps = [
  {
    name: 'Sign up for NexaGPT and add your Wix site URL',
    text: 'Create a NexaGPT account (free 14-day trial, no credit card). In the Sources tab, enter your Wix site URL. NexaGPT crawls your Wix pages, blog posts, and any public content automatically.',
  },
  {
    name: 'Train your chatbot on your site content',
    text: 'Click Train. NexaGPT indexes your Wix pages into one searchable knowledge base. Training takes 2–5 minutes. Add PDFs (product guides, FAQs) in the Sources tab if needed.',
  },
  {
    name: 'Copy the embed script from your NexaGPT dashboard',
    text: 'Go to the Embed tab in your NexaGPT dashboard and copy the one-line script tag: <script src="https://app.nexagpt.ai/widget.js" data-id="YOUR_ID"></script>',
  },
  {
    name: 'Open the Wix Editor and add an HTML embed element',
    text: 'In your Wix Editor, click the + (Add Elements) button. Go to Embed Code → Embed HTML. A blank HTML embed block appears on your page. Drag it to a fixed position (bottom-right corner works best, or add it to your footer).',
  },
  {
    name: 'Paste the NexaGPT script and publish',
    text: 'Click the HTML embed block, then click "Enter Code." Paste the NexaGPT script tag into the box and click Apply. The chatbot widget preview appears. To add it to every page sitewide, place the embed in a section that exists in your site\'s master layout (footer or header). Click Publish — your chatbot is live immediately.',
  },
];

const faqs = [
  { q: 'What is the best AI chatbot for Wix?', a: 'NexaGPT is the best AI chatbot for Wix websites in 2026. It trains on your Wix pages automatically, answers visitor questions from your actual content, and installs in under 10 minutes via Wix\'s HTML embed element. It includes lead capture, CRM sync, and costs $29/month flat — no per-agent pricing. Wix\'s built-in chat feature (Wix Chat) requires human agents; NexaGPT handles conversations automatically 24/7.' },
  { q: 'How do I add a chatbot to a Wix site?', a: 'To add an AI chatbot to Wix: (1) sign up for NexaGPT and train it on your Wix URL, (2) copy the embed script from your NexaGPT dashboard, (3) in Wix Editor, go to Add Elements → Embed Code → Embed HTML, (4) paste the NexaGPT script into the HTML embed block and click Apply, (5) publish your site. The chatbot appears on the pages where you placed the embed element — add it to a footer section to show sitewide.' },
  { q: 'Does Wix have a built-in AI chatbot?', a: 'Wix offers "Wix Chat" — a live chat widget that requires a human operator to respond. It\'s not an AI chatbot. Wix also has basic automation triggers, but nothing that trains on your website content and answers questions automatically. For a true AI chatbot that works 24/7 without agents, you need a third-party tool like NexaGPT added via Wix\'s HTML embed feature.' },
  { q: 'Is there a free chatbot for Wix?', a: 'NexaGPT offers a 14-day free trial — full AI chatbot functionality on your Wix site, no credit card required. After the trial, plans start at $29/month. Wix\'s built-in chat is free but requires human agents online. Tidio and Crisp have free tiers but use scripted flows, not AI content training. NexaGPT is the only option that learns from your specific Wix pages.' },
  { q: 'Can I add NexaGPT to a Wix ecommerce store?', a: 'Yes. NexaGPT works on Wix Stores (Wix\'s ecommerce product). It crawls your Wix product pages, shipping policy, and FAQ page, then answers questions about products, pricing, and delivery automatically — the same way it works on Shopify and WooCommerce. Add it via the HTML embed element in your Wix Store layout.' },
];

export default function ChatbotForWixPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'AI Chatbot for Wix — Add in 5 Minutes', description: 'Add an AI chatbot to your Wix website in 5 minutes using the HTML embed element. Trains on your content. Free trial.', url: 'https://nexagpt.ai/chatbot-for-wix' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Chatbot for Wix', url: 'https://nexagpt.ai/chatbot-for-wix' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Add an AI Chatbot to Wix', description: 'Install NexaGPT on a Wix site in 5 minutes using the HTML embed element — no Wix app required.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">

          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <span className="text-gray-600">AI chatbot for Wix</span>
          </nav>

          <span className="badge bg-indigo-50 text-primary mb-4">Wix</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            AI chatbot for Wix websites
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 · 6 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Wix's built-in chat requires a human to respond. NexaGPT is the AI alternative — it trains on your Wix pages, answers visitor questions automatically 24/7, and installs in under 10 minutes using Wix's HTML embed element. No app marketplace, no coding.
          </p>

          {/* NexaGPT vs Wix Chat */}
          <h2 className="text-2xl font-bold text-gray-900 mb-5">NexaGPT vs Wix Chat</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Feature</th>
                  <th className="px-4 py-4 font-semibold text-primary text-center">NexaGPT</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">Wix Chat</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Answers questions automatically', nexagpt: '✓ AI-powered', wix: '✗ Requires human agent' },
                  { feature: 'Trains on your Wix content', nexagpt: '✓ Yes', wix: '✗ No' },
                  { feature: '24/7 availability', nexagpt: '✓ Always on', wix: '✗ Only when you\'re online' },
                  { feature: 'Lead capture + CRM sync', nexagpt: '✓ Built-in', wix: 'Basic (Wix CRM only)' },
                  { feature: 'Works on Wix Stores', nexagpt: '✓ Yes', wix: '✓ Yes' },
                  { feature: 'No human operator needed', nexagpt: '✓ Yes', wix: '✗ Agent required' },
                  { feature: 'Price', nexagpt: 'From $29/mo', wix: 'Free (but requires your time)' },
                ].map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 border-b border-gray-100 text-gray-700 font-medium">{row.feature}</td>
                    <td className="px-4 py-3 text-center border-b border-gray-100 text-primary font-semibold text-xs">{row.nexagpt}</td>
                    <td className="px-4 py-3 text-center border-b border-gray-100 text-gray-500 text-xs">{row.wix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* How to install */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to add an AI chatbot to your Wix site</h2>
          <div className="space-y-5 mb-8">
            {steps.map((step, i) => (
              <div key={step.name} className="flex gap-4 p-5 rounded-xl border border-gray-200">
                <span className="w-8 h-8 rounded-lg bg-indigo-100 text-primary font-bold text-sm flex items-center justify-center shrink-0">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{step.name}</h3>
                  <p className="text-gray-500 text-sm">{step.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Wix path callout */}
          <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-5 mb-10">
            <p className="text-xs font-semibold text-primary mb-3">Wix Editor path</p>
            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-700">
              {['+ (Add Elements)', 'Embed Code', 'Embed HTML', 'Enter Code', 'Paste script', 'Apply', 'Publish'].map((step, i, arr) => (
                <span key={step} className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-white border border-indigo-100 text-xs font-medium">{step}</span>
                  {i < arr.length - 1 && <span className="text-gray-400">→</span>}
                </span>
              ))}
            </div>
          </div>

          {/* Sitewide tip */}
          <div className="rounded-xl border border-amber-100 bg-amber-50/40 p-5 mb-10">
            <p className="text-sm font-semibold text-amber-800 mb-1">Tip: show on every page</p>
            <p className="text-sm text-gray-600">To show your chatbot sitewide (not just one page), place the HTML embed element inside a section that appears in your Wix site's footer or header layout. Changes to that section apply across all pages automatically.</p>
          </div>

          {/* Benefits */}
          <h2 className="text-2xl font-bold text-gray-900 mb-5">What NexaGPT does for Wix sites</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {[
              { title: 'Answers from your pages', desc: 'NexaGPT reads your Wix content and answers questions from it — your services, pricing, policies, and blog posts.' },
              { title: 'Captures leads automatically', desc: 'Collects visitor email and name during chat. Syncs to HubSpot, Mailchimp, or Wix CRM without manual work.' },
              { title: '24/7 without you online', desc: 'Wix Chat only works when you\'re available. NexaGPT handles every question on a Sunday night or during a holiday.' },
              { title: 'Works on Wix Stores', desc: 'Crawls your Wix product pages and answers questions about products, shipping, and returns automatically.' },
              { title: 'Escalates when needed', desc: 'Set rules for escalation — for sensitive inquiries, NexaGPT hands off to your email or CRM with full context.' },
              { title: 'No Wix app required', desc: 'No Wix App Market installation, no approval, no recurring Wix app fee. Just an HTML embed and a NexaGPT subscription.' },
            ].map((b) => (
              <div key={b.title} className="p-4 rounded-xl border border-gray-200">
                <p className="font-semibold text-gray-900 text-sm mb-1">{b.title}</p>
                <p className="text-gray-500 text-xs">{b.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-8 mb-12 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Add an AI chatbot to your Wix site today</h3>
            <p className="text-gray-500 mb-5">Trains on your Wix pages. Live in 10 minutes. 14-day free trial — no credit card, no Wix app.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/sign-up" className="btn-primary px-6 py-3 rounded-xl font-semibold text-white bg-primary hover:bg-indigo-700 transition inline-block">
                Start free trial →
              </Link>
              <Link href="/free-ai-chatbot" className="px-6 py-3 rounded-xl font-semibold text-primary bg-white border border-indigo-200 hover:bg-indigo-50 transition inline-block">
                Free AI chatbot →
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
            <Link href="/chatbot-for-shopify" className="text-primary underline underline-offset-2">Chatbot for Shopify →</Link>
            <Link href="/chatbot-for-wordpress" className="text-primary underline underline-offset-2">Chatbot for WordPress →</Link>
            <Link href="/blog/how-to-add-chatbot-to-website" className="text-primary underline underline-offset-2">How to add a chatbot to any website →</Link>
            <Link href="/free-ai-chatbot" className="text-primary underline underline-offset-2">Free AI chatbot →</Link>
          </div>

        </div>
      </article>
    </>
  );
}

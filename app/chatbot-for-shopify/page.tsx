import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'AI Chatbot for Shopify — Answer Product Questions 24/7 | NexaGPT',
  description: 'Add an AI chatbot to your Shopify store in 5 minutes. Train on your product pages, FAQs, and return policy. Free 14-day trial — no credit card.',
  alternates: { canonical: 'https://nexagpt.ai/chatbot-for-shopify' },
};

const steps = [
  {
    name: 'Sign up for NexaGPT and connect your store URL',
    text: 'Create a NexaGPT account (free 14-day trial, no credit card). In the Sources tab, enter your Shopify store URL. NexaGPT crawls your product pages, collection pages, FAQ page, and return policy automatically.',
  },
  {
    name: 'Train your chatbot on your store content',
    text: 'Click Train. NexaGPT indexes your product descriptions, pricing, shipping information, and store policies into one knowledge base. Training takes 2–5 minutes for most Shopify stores. Add any additional PDFs (e.g. sizing charts, care guides) if needed.',
  },
  {
    name: 'Customize your chatbot widget',
    text: 'Set your chatbot name, brand color, and welcome message in the Customize tab. Add a greeting like "Hi! Ask me anything about our products, shipping, or returns." Set fallback escalation to your support email for questions outside the chatbot\'s scope.',
  },
  {
    name: 'Copy the embed script',
    text: 'Go to the Embed tab in your NexaGPT dashboard and copy the one-line script tag. It looks like: <script src="https://app.nexagpt.ai/widget.js" data-id="YOUR_ID"></script>',
  },
  {
    name: 'Paste the script into your Shopify theme',
    text: 'In Shopify Admin, go to Online Store → Themes → Edit code. Open the theme.liquid file and paste the NexaGPT script just before the closing </body> tag. Click Save. Your chatbot is live on every page of your store immediately.',
  },
];

const faqs = [
  { q: 'What is the best AI chatbot for Shopify?', a: 'NexaGPT is the best AI chatbot for Shopify stores in 2026. It automatically crawls and trains on your product pages, collection descriptions, shipping policy, return policy, and FAQ page — then answers customer questions instantly. It captures lead emails, integrates with HubSpot and Klaviyo, and costs $29/month flat with no per-conversation fees.' },
  { q: 'How do I add a chatbot to Shopify?', a: 'The fastest way to add an AI chatbot to Shopify: (1) sign up for NexaGPT and enter your store URL, (2) click Train to index your product and policy content, (3) copy the one-line embed script, (4) paste it before the closing </body> tag in your theme.liquid file. The whole process takes under 10 minutes. No app installation, no Shopify App Store — just a script tag.' },
  { q: 'Can a chatbot increase Shopify sales?', a: 'Yes. AI chatbots increase Shopify sales in three ways: (1) product discovery — customers ask "do you have X in size Y?" and the chatbot answers instantly, keeping them in the purchase flow instead of bouncing; (2) objection handling — chatbots answer shipping, return, and payment questions that cause cart abandonment; (3) lead capture — the chatbot collects emails from browsing visitors who aren\'t ready to buy, adding them to your Klaviyo or Mailchimp flows.' },
  { q: 'Is there a free chatbot for Shopify?', a: 'NexaGPT offers a 14-day free trial — no credit card required — with full AI chatbot functionality on your Shopify store. After the trial, plans start at $29/month. Some Shopify apps (like Tidio\'s free plan) offer basic scripted chatbots, but they don\'t train on your actual product content. NexaGPT is the only option that learns from your specific store pages.' },
  { q: 'Does NexaGPT work with Shopify 2.0 themes?', a: 'Yes. NexaGPT works with all Shopify themes including Dawn and other Shopify 2.0 themes. The script tag approach (pasting before </body> in theme.liquid) is theme-agnostic and doesn\'t interfere with any Shopify theme customizations. It also works with Headless Shopify setups — paste the script into your frontend framework\'s HTML shell instead.' },
];

export default function ChatbotForShopifyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'AI Chatbot for Shopify — Answer Product Questions 24/7', description: 'Add an AI chatbot to your Shopify store in 5 minutes. Train on your product pages, FAQs, and return policy.', url: 'https://nexagpt.ai/chatbot-for-shopify' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Chatbot for Shopify', url: 'https://nexagpt.ai/chatbot-for-shopify' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Add an AI Chatbot to Your Shopify Store', description: 'Install NexaGPT on Shopify in 5 minutes — train on your product pages and go live with one script tag.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">

          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <span className="text-gray-600">AI chatbot for Shopify</span>
          </nav>

          <span className="badge bg-indigo-50 text-primary mb-4">Shopify</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            AI chatbot for Shopify stores
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 · 7 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Your Shopify store gets questions all day — shipping times, return policies, sizing, product availability. An AI chatbot trained on your actual store content answers them instantly, 24/7, without hiring support agents. Here is how to set it up in under 10 minutes.
          </p>

          {/* Why Shopify stores need AI chatbots */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Why Shopify stores need an AI chatbot in 2026</h2>
          <p className="text-gray-500 mb-4">
            70% of shopping cart abandonment happens because customers have an unanswered question — about shipping costs, return windows, or whether a product fits their use case. If that question goes unanswered, the sale is lost. Live chat requires agents online; email support is too slow. An AI chatbot answers immediately at any hour.
          </p>
          <p className="text-gray-500 mb-10">
            The difference between a generic chatbot and NexaGPT: NexaGPT trains on your specific store content. It knows your shipping zones, your exact return policy, and what your best-selling products are. Generic chatbots give generic answers that frustrate customers more than help them.
          </p>

          {/* Key benefits */}
          <h2 className="text-2xl font-bold text-gray-900 mb-5">What NexaGPT does for Shopify stores</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {[
              { icon: '🛍', title: 'Product question deflection', desc: 'Answers sizing, compatibility, and feature questions from your product pages — reducing pre-purchase support emails by 60–80%.' },
              { icon: '📦', title: 'Shipping & returns on autopilot', desc: 'Knows your exact shipping zones, delivery windows, and return window from your policy pages. Answers these instantly every time.' },
              { icon: '📧', title: 'Email capture for abandoned shoppers', desc: 'Collects emails from visitors who aren\'t ready to buy. Syncs to Klaviyo, Mailchimp, or HubSpot to trigger recovery flows.' },
              { icon: '🌐', title: '24/7 coverage, no agents needed', desc: 'No staffing costs. No time zones. The AI handles customer questions at 2am on a Sunday with the same quality as 9am Monday.' },
              { icon: '🔗', title: 'Links to product pages', desc: 'When a customer asks about a product, NexaGPT links directly to the product page — keeping the customer in the purchase flow.' },
              { icon: '⚡', title: 'Live in 10 minutes', desc: 'No Shopify app to configure, no approval process. Paste one script tag into theme.liquid and your chatbot is live across the entire store.' },
            ].map((b) => (
              <div key={b.title} className="p-4 rounded-xl border border-gray-200">
                <p className="font-semibold text-gray-900 text-sm mb-1">{b.title}</p>
                <p className="text-gray-500 text-xs">{b.desc}</p>
              </div>
            ))}
          </div>

          {/* How to install */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to add an AI chatbot to your Shopify store</h2>
          <div className="space-y-5 mb-10">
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

          {/* Theme.liquid callout */}
          <div className="rounded-xl bg-gray-900 text-gray-100 p-5 mb-10">
            <p className="text-xs text-gray-400 mb-2 font-mono">theme.liquid — paste before &lt;/body&gt;</p>
            <code className="text-sm font-mono text-emerald-400 break-all">
              {'<script src="https://app.nexagpt.ai/widget.js" data-id="YOUR_CHATBOT_ID"></script>'}
            </code>
            <p className="text-xs text-gray-500 mt-3">Replace YOUR_CHATBOT_ID with the ID from your NexaGPT Embed tab. Works on all Shopify themes including Dawn and OS 2.0.</p>
          </div>

          {/* What it trains on */}
          <h2 className="text-2xl font-bold text-gray-900 mb-5">What NexaGPT learns from your Shopify store</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Content source</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">Auto-crawled</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-left">What the chatbot can answer</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { source: 'Product pages', auto: '✓', answers: 'Features, specs, materials, variants, pricing' },
                  { source: 'Collection pages', auto: '✓', answers: 'What products are in which category' },
                  { source: 'Shipping policy page', auto: '✓', answers: 'Delivery times, zones, free shipping threshold' },
                  { source: 'Return & refund policy', auto: '✓', answers: 'Return window, conditions, process' },
                  { source: 'FAQ page', auto: '✓', answers: 'Any question you\'ve already answered for customers' },
                  { source: 'Blog posts', auto: '✓', answers: 'How-to guides, buying guides, use case content' },
                  { source: 'PDFs (sizing charts, etc.)', auto: 'Manual upload', answers: 'Size guides, care instructions, technical specs' },
                ].map((row, i) => (
                  <tr key={row.source} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 border-b border-gray-100 text-gray-900 font-medium">{row.source}</td>
                    <td className={`px-4 py-3 text-center border-b border-gray-100 font-semibold ${row.auto === '✓' ? 'text-emerald-600' : 'text-gray-500'}`}>{row.auto}</td>
                    <td className="px-4 py-3 border-b border-gray-100 text-gray-500 text-xs">{row.answers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Use cases */}
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Common Shopify chatbot use cases</h2>
          <div className="space-y-3 mb-10">
            {[
              { scenario: 'Customer: "Do you ship to Canada?"', response: 'Yes, we ship to Canada via USPS International. Delivery takes 7–14 business days. Orders over $75 ship free.' },
              { scenario: 'Customer: "What\'s your return policy?"', response: 'We accept returns within 30 days of delivery. Items must be unworn with original tags. Start your return at [link to returns page].' },
              { scenario: 'Customer: "Does the Medium fit a size 10?"', response: 'Based on our sizing chart, a Medium fits sizes 8–10. For a looser fit, we recommend going up to a Large. [Link to sizing guide]' },
              { scenario: 'Customer: "Is the blue version back in stock?"', response: 'The Navy Blue is currently sold out. I can capture your email and notify you when it\'s restocked — want me to add you to the waitlist?' },
            ].map((c) => (
              <div key={c.scenario} className="rounded-xl border border-gray-200 overflow-hidden">
                <div className="bg-gray-50 px-5 py-3 text-xs font-semibold text-gray-600">{c.scenario}</div>
                <div className="px-5 py-3 text-sm text-gray-700 border-t border-gray-100">
                  <span className="text-primary font-semibold text-xs mr-2">NexaGPT →</span>{c.response}
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-8 mb-12 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Add an AI chatbot to your Shopify store today</h3>
            <p className="text-gray-500 mb-5">Trains on your product pages and policies. Live in 10 minutes. 14-day free trial — no credit card, no Shopify app.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/sign-up" className="btn-primary px-6 py-3 rounded-xl font-semibold text-white bg-primary hover:bg-indigo-700 transition inline-block">
                Start free trial →
              </Link>
              <Link href="/solutions/ecommerce" className="px-6 py-3 rounded-xl font-semibold text-primary bg-white border border-indigo-200 hover:bg-indigo-50 transition inline-block">
                NexaGPT for ecommerce →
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
            <Link href="/solutions/ecommerce" className="text-primary underline underline-offset-2">NexaGPT for ecommerce →</Link>
            <Link href="/chatbot-for-wordpress" className="text-primary underline underline-offset-2">Chatbot for WordPress →</Link>
            <Link href="/blog/best-chatbot-for-ecommerce" className="text-primary underline underline-offset-2">Best AI chatbots for ecommerce →</Link>
            <Link href="/features/train-on-website" className="text-primary underline underline-offset-2">Train on website →</Link>
          </div>

        </div>
      </article>
    </>
  );
}

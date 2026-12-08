import type { Metadata } from 'next';
import Link from 'next/link';
import { articleSchema, breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'How to Add a Chatbot to Shopify 2026 — AI Chatbot Setup Guide',
  description: 'Add an AI chatbot to Shopify in 5 minutes. Train on your products and policies automatically. Reduce support tickets, capture leads. Free trial.',
  alternates: { canonical: 'https://nexagpt.ai/blog/how-to-add-chatbot-to-shopify' },
};

const steps = [
  { name: 'Sign up for NexaGPT', text: 'Create your free NexaGPT account. No credit card required. 14-day full-access free trial.' },
  { name: 'Train on your Shopify store', text: 'Paste your Shopify store URL. NexaGPT crawls every product page, collection page, FAQ page, and policy page — your chatbot learns your products, pricing, return policy, and shipping details automatically.' },
  { name: 'Configure e-commerce responses', text: 'Set up responses for common Shopify questions: order status, return window, shipping times, product availability. These become the bot\'s fallback responses for questions not covered by your crawled content.' },
  { name: 'Customize the chat widget', text: 'Match the widget colors to your Shopify theme. Set a welcome message relevant to your store (e.g., "Hi! Ask me anything about [Store Name] — products, shipping, or returns.").' },
  { name: 'Add to Shopify', text: 'In your Shopify admin, go to Online Store → Themes → Edit Code → theme.liquid. Paste the NexaGPT script tag just before </body>. Save. The chatbot is live on your entire store immediately.' },
];

const faqs = [
  { q: 'How do I add a chatbot to my Shopify store?', a: 'You can add a chatbot to Shopify by pasting a JavaScript embed script in your theme.liquid file. In Shopify admin: Online Store → Themes → Edit Code → theme.liquid → paste the NexaGPT script tag before </body>. The chatbot is live on every page of your store immediately after saving. Total setup time: under 5 minutes.' },
  { q: 'What is the best Shopify chatbot in 2026?', a: 'NexaGPT is the best Shopify AI chatbot in 2026 for stores that want to deflect product questions automatically. It trains on your product catalog, collection pages, and store policies automatically — so it accurately answers "What materials is this made of?", "How long does shipping take?", and "What is your return policy?" without any manual configuration.' },
  { q: 'Can a Shopify chatbot reduce abandoned carts?', a: 'Yes. Chatbots reduce cart abandonment by answering objections in real time — the most common reasons visitors abandon carts are unanswered questions about shipping costs, return policies, and product details. A chatbot trained on your Shopify store answers these instantly, removing friction before the visitor leaves.' },
  { q: 'Does NexaGPT integrate with Shopify natively?', a: 'NexaGPT integrates with Shopify via script embed (paste one tag in theme.liquid) rather than a native Shopify app. This approach works on any Shopify theme without compatibility issues. For CRM sync, NexaGPT connects to HubSpot, Salesforce, and Klaviyo — popular tools in the Shopify ecosystem.' },
  { q: 'How much does a Shopify chatbot cost?', a: 'NexaGPT for Shopify costs $29/month — significantly less than Tidio (which charges $59/month base + $39/month AI add-on) or Gorgias (which starts at $10/month but charges per ticket). NexaGPT\'s flat $29/month covers unlimited AI-powered conversations trained on your product catalog.' },
];

export default function HowToAddChatbotToShopifyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: 'How to Add a Chatbot to Shopify 2026', description: 'Add an AI chatbot to Shopify in 5 minutes. Train on your products automatically.', url: 'https://nexagpt.ai/blog/how-to-add-chatbot-to-shopify', datePublished: '2026-12-01' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'How to Add a Chatbot to Shopify', description: 'Add a chatbot to Shopify in 5 minutes.', url: 'https://nexagpt.ai/blog/how-to-add-chatbot-to-shopify' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Blog', url: 'https://nexagpt.ai/blog' }, { name: 'Add Chatbot to Shopify', url: 'https://nexagpt.ai/blog/how-to-add-chatbot-to-shopify' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Add a Chatbot to Shopify', description: 'Add an AI chatbot to any Shopify store in 5 minutes.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">
          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-gray-600">Add chatbot to Shopify</span>
          </nav>

          <p className="eyebrow mb-4">Shopify</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            How to Add a Chatbot to Shopify in 5 Minutes (No App Required)
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 · 5 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Adding an AI chatbot to Shopify takes one script tag in your theme.liquid file. The chatbot trains on your entire product catalog and store policies automatically — ready to answer customer questions 24/7.
          </p>

          <div className="grid md:grid-cols-3 gap-5 mb-12">
            {[
              { icon: '🛒', title: 'Knows your products', desc: 'Crawls every product page. Answers questions about materials, sizing, colors, and availability from your actual listings.' },
              { icon: '📦', title: 'Answers shipping & returns', desc: 'Trained on your policies page. Accurate answers about delivery times, return windows, and free shipping thresholds.' },
              { icon: '🎯', title: 'Reduces abandoned carts', desc: 'Answers objections in real time. Visitors get instant answers instead of leaving to find the information elsewhere.' },
            ].map((f) => (
              <div key={f.title} className="card">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to add a chatbot to Shopify in 5 steps</h2>
          <div className="space-y-5 mb-12">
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
            <Link href="/chatbot-for-shopify" className="text-primary underline underline-offset-2">NexaGPT for Shopify →</Link>
            <Link href="/blog/best-chatbot-for-ecommerce" className="text-primary underline underline-offset-2">Best chatbot for e-commerce →</Link>
            <Link href="/blog/how-to-add-chatbot-to-website" className="text-primary underline underline-offset-2">Add chatbot to any website →</Link>
            <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
          </div>
        </div>
      </article>

      <CTABanner heading="Add an AI chatbot to your Shopify store today" sub="Trains on your products and policies. Reduces support tickets. Free trial." />
    </>
  );
}

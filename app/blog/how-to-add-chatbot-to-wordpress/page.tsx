import type { Metadata } from 'next';
import Link from 'next/link';
import { articleSchema, breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'How to Add a Chatbot to WordPress 2026 — Step-by-Step Guide',
  description: 'Add an AI chatbot to WordPress in 5 minutes. No plugin required — just one script tag. Trains on your WordPress content automatically. Free trial.',
  alternates: { canonical: 'https://nexagpt.ai/blog/how-to-add-chatbot-to-wordpress' },
};

const steps = [
  { name: 'Sign up for NexaGPT', text: 'Create a free account at nexagpt.ai. No credit card required. 14-day free trial with full access to all features.' },
  { name: 'Train the chatbot on your WordPress site', text: 'Paste your WordPress site URL in the Sources panel. NexaGPT crawls every page — your blog posts, product pages, FAQ pages, and documentation — and builds a knowledge base automatically.' },
  { name: 'Customize the chatbot', text: 'Set your chatbot name, brand colors (matching your WordPress theme), and welcome message. The customization panel takes 2 minutes to configure.' },
  { name: 'Copy the embed script', text: 'Navigate to the Deploy tab and copy your unique script tag. It looks like: <script src="https://cdn.nexagpt.ai/widget.js" data-id="your-id"></script>' },
  { name: 'Paste into WordPress', text: 'In your WordPress admin, go to Appearance → Theme Editor (or use a plugin like WPCode) and paste the script before the </body> tag. Alternatively, paste it directly in Appearance → Customize → Additional CSS/Scripts if your theme supports it.' },
  { name: 'Test and go live', text: 'Visit your WordPress site and test the chatbot by asking questions from your content. It should answer accurately from your indexed pages. No further configuration needed.' },
];

const faqs = [
  { q: 'How do I add a chatbot to WordPress without a plugin?', a: 'You can add a chatbot to WordPress without a plugin by pasting a JavaScript embed script into your theme\'s footer template (before the </body> tag). In WordPress, go to Appearance → Theme Editor → footer.php and paste the NexaGPT script tag. Alternatively, use a lightweight snippet manager like WPCode to add the script globally without editing theme files directly.' },
  { q: 'What is the best WordPress chatbot plugin in 2026?', a: 'NexaGPT is the best WordPress AI chatbot in 2026 — not because of a WordPress plugin, but because it installs via a single script tag that works on any WordPress theme or page builder. It trains on your WordPress content automatically, answers from your blog posts and pages, and captures leads to your CRM. No plugin installation, updates, or compatibility issues.' },
  { q: 'Does adding a chatbot slow down WordPress?', a: 'NexaGPT loads asynchronously — the chatbot script does not block page rendering or affect Core Web Vitals scores. The widget script is loaded after the page is fully rendered (non-render-blocking). Your WordPress Lighthouse performance score should not change measurably after adding NexaGPT.' },
  { q: 'Can a WordPress chatbot capture leads?', a: 'Yes. NexaGPT\'s WordPress chatbot captures visitor names, email addresses, and custom fields during conversation, then syncs them to HubSpot, Salesforce, or Pipedrive automatically. Lead capture can be triggered at any point — when a visitor asks about pricing, requests a demo, or completes a support conversation.' },
  { q: 'Does NexaGPT work with WooCommerce?', a: 'Yes. NexaGPT crawls WooCommerce product pages and trains on your product descriptions, pricing, and FAQs automatically. It can answer visitor questions about products, return policies, and shipping — trained from your actual WooCommerce store content.' },
];

export default function HowToAddChatbotToWordPressPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: 'How to Add a Chatbot to WordPress 2026', description: 'Step-by-step guide to adding an AI chatbot to WordPress.', url: 'https://nexagpt.ai/blog/how-to-add-chatbot-to-wordpress', datePublished: '2026-12-01' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'How to Add a Chatbot to WordPress', description: 'Add a chatbot to WordPress in 5 minutes.', url: 'https://nexagpt.ai/blog/how-to-add-chatbot-to-wordpress' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Blog', url: 'https://nexagpt.ai/blog' }, { name: 'Add Chatbot to WordPress', url: 'https://nexagpt.ai/blog/how-to-add-chatbot-to-wordpress' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Add a Chatbot to WordPress', description: 'Add an AI chatbot to any WordPress site in 5 minutes without a plugin.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">
          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-gray-600">Add chatbot to WordPress</span>
          </nav>

          <p className="eyebrow mb-4">WordPress</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            How to Add a Chatbot to WordPress in 5 Minutes (No Plugin)
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 · 6 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Adding an AI chatbot to WordPress is simpler than installing a plugin. One script tag in your theme footer and your chatbot is live — trained on your WordPress pages, posts, and documentation automatically.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to add a chatbot to WordPress in 6 steps</h2>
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

          <div className="bg-gray-50 rounded-2xl p-7 mb-12">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Where to paste the script in WordPress</h2>
            <div className="space-y-3 text-sm">
              {[
                { method: 'Theme Editor (classic themes)', path: 'Appearance → Theme Editor → footer.php — before </body>' },
                { method: 'WPCode (recommended)', path: 'Plugins → WPCode → Add Snippet → "Add your custom code"' },
                { method: 'Elementor Pro', path: 'Settings → Custom Code → Body End' },
                { method: 'Divi Theme', path: 'Theme Options → Integration → Add code to the < body > section' },
                { method: 'GeneratePress', path: 'Appearance → Elements → Create new Script element → Footer' },
              ].map((item) => (
                <div key={item.method} className="flex gap-3">
                  <span className="text-primary font-bold mt-0.5">→</span>
                  <div>
                    <span className="font-semibold text-gray-800">{item.method}: </span>
                    <span className="text-gray-500">{item.path}</span>
                  </div>
                </div>
              ))}
            </div>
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
            <Link href="/chatbot-for-wordpress" className="text-primary underline underline-offset-2">NexaGPT for WordPress →</Link>
            <Link href="/chatgpt-for-website" className="text-primary underline underline-offset-2">Add ChatGPT to your website →</Link>
            <Link href="/blog/how-to-add-chatbot-to-website" className="text-primary underline underline-offset-2">Add chatbot to any website →</Link>
            <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
          </div>
        </div>
      </article>

      <CTABanner heading="Add an AI chatbot to your WordPress site today" sub="One script tag. Trains on your content. No plugin needed. Free trial." />
    </>
  );
}

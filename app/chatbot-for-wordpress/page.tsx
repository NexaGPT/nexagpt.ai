import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'AI Chatbot for WordPress — Add in 5 Minutes | NexaGPT',
  description: 'Add an AI chatbot to your WordPress site in 5 minutes. No plugin needed — just paste one script tag. Trains on your pages and blog. Free trial.',
  alternates: { canonical: 'https://nexagpt.ai/chatbot-for-wordpress' },
};

const steps = [
  {
    name: 'Sign up for NexaGPT and add your website URL',
    text: 'Create a NexaGPT account (free 14-day trial, no credit card). In the Sources tab, enter your WordPress site URL. NexaGPT crawls your pages, posts, and any public content automatically.',
  },
  {
    name: 'Train on your content',
    text: 'Click Train. NexaGPT indexes your WordPress pages and blog posts into one searchable knowledge base. For most sites this takes 2–5 minutes. Add PDFs (documentation, guides) in the Sources tab if needed.',
  },
  {
    name: 'Copy the embed script from your dashboard',
    text: 'Go to the Embed tab in your NexaGPT dashboard and copy the one-line script tag. It looks like: <script src="https://app.nexagpt.ai/widget.js" data-id="YOUR_ID"></script>',
  },
  {
    name: 'Install using Insert Headers and Footers plugin (recommended)',
    text: 'Install the free "Insert Headers and Footers" plugin (by WPBeginner). Go to Settings → Insert Headers and Footers. Paste the NexaGPT script into the Footer Scripts box and click Save. The chatbot appears on every page sitewide instantly — no theme editing required.',
  },
  {
    name: 'Alternative: paste directly into header.php',
    text: 'If you prefer not to use a plugin, go to Appearance → Theme File Editor → header.php (or footer.php). Paste the NexaGPT script just before the closing </body> tag. Click Update File. Works with any WordPress theme including Astra, Divi, GeneratePress, and block themes.',
  },
];

const faqs = [
  { q: 'What is the best AI chatbot for WordPress?', a: 'NexaGPT is the best AI chatbot for WordPress in 2026. It trains on your WordPress pages and blog posts automatically, answers visitor questions from your actual content, captures leads, and costs $29/month flat — no per-agent pricing. Unlike WordPress chatbot plugins (Tidio, LiveChat, WP-Chatbot), NexaGPT uses your site\'s content as the knowledge base instead of scripted flows.' },
  { q: 'Do I need a plugin to add a chatbot to WordPress?', a: 'No. NexaGPT doesn\'t require a WordPress plugin. You add it by pasting one JavaScript script tag — either using the free "Insert Headers and Footers" plugin (easiest) or directly into your theme\'s header.php or footer.php file. No plugin approval, no WordPress.org review, no conflicts with other plugins.' },
  { q: 'How do I add a chatbot to a WordPress website?', a: 'The fastest method: (1) sign up for NexaGPT, (2) enter your WordPress URL and click Train, (3) copy the embed script from your NexaGPT dashboard, (4) install the Insert Headers and Footers plugin, (5) paste the script in the Footer Scripts box, save. Total time: under 10 minutes. Your chatbot goes live across your entire WordPress site immediately.' },
  { q: 'Is there a free WordPress chatbot?', a: 'NexaGPT offers a 14-day free trial — full AI chatbot functionality on your WordPress site, no credit card required. After the trial, plans start at $29/month. Some WordPress chatbot plugins have free tiers (Tidio, Crisp), but they don\'t train on your website content — they use scripted decision trees. NexaGPT is the only option that learns from your specific pages and posts.' },
  { q: 'Does NexaGPT work with WooCommerce?', a: 'Yes. NexaGPT crawls WooCommerce product pages, category pages, and your shop policies. It answers questions about products, pricing, shipping, and returns — the same as the Shopify integration. Paste the script tag once and it works across your entire WooCommerce store alongside your WordPress content.' },
];

export default function ChatbotForWordPressPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'AI Chatbot for WordPress — Add in 5 Minutes', description: 'Add an AI chatbot to your WordPress site in 5 minutes. No plugin needed — just paste one script tag.', url: 'https://nexagpt.ai/chatbot-for-wordpress' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Chatbot for WordPress', url: 'https://nexagpt.ai/chatbot-for-wordpress' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Add an AI Chatbot to WordPress', description: 'Install NexaGPT on WordPress in 5 minutes — no plugin required, just one script tag.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">

          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <span className="text-gray-600">AI chatbot for WordPress</span>
          </nav>

          <span className="badge bg-indigo-50 text-primary mb-4">WordPress</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            AI chatbot for WordPress
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 · 7 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Adding an AI chatbot to WordPress used to mean installing a bulky plugin, configuring scripted flows, and hoping it answered your visitors' questions correctly. NexaGPT skips all of that — paste one script tag, train on your pages and posts, and your chatbot is live in under 10 minutes.
          </p>

          {/* NexaGPT vs WordPress chatbot plugins */}
          <h2 className="text-2xl font-bold text-gray-900 mb-5">NexaGPT vs WordPress chatbot plugins</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Feature</th>
                  <th className="px-4 py-4 font-semibold text-primary text-center">NexaGPT</th>
                  <th className="px-4 py-4 font-semibold text-gray-600 text-center">WP Chatbot Plugins</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Trains on your WordPress content', nexagpt: '✓ Automatic', plugin: '✗ Manual scripting' },
                  { feature: 'Installation method', nexagpt: '1 script tag', plugin: 'Plugin install + config' },
                  { feature: 'Plugin conflicts', nexagpt: 'None (no plugin)', plugin: 'Common with caching/security plugins' },
                  { feature: 'Answers from your pages & posts', nexagpt: '✓ Yes', plugin: '✗ Scripted flows only' },
                  { feature: 'Lead capture + CRM sync', nexagpt: '✓ Built-in', plugin: 'Add-on / paid tier' },
                  { feature: 'Works on WooCommerce', nexagpt: '✓ Yes', plugin: 'Varies by plugin' },
                  { feature: 'Starting price', nexagpt: '$29/mo flat', plugin: 'Free–$39/mo (per agent)' },
                ].map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 border-b border-gray-100 text-gray-700 font-medium">{row.feature}</td>
                    <td className="px-4 py-3 text-center border-b border-gray-100 text-primary font-semibold text-xs">{row.nexagpt}</td>
                    <td className="px-4 py-3 text-center border-b border-gray-100 text-gray-500 text-xs">{row.plugin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* How to install */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to add an AI chatbot to WordPress</h2>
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

          {/* Two install paths */}
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <div className="rounded-xl bg-gray-900 p-5">
              <p className="text-xs text-gray-400 font-semibold mb-3">Method A — Insert Headers and Footers plugin</p>
              <p className="text-xs text-gray-400 mb-2">Settings → Insert Headers and Footers → Footer Scripts</p>
              <code className="text-xs font-mono text-emerald-400 break-all">
                {'<script src="https://app.nexagpt.ai/widget.js" data-id="YOUR_ID"></script>'}
              </code>
            </div>
            <div className="rounded-xl bg-gray-900 p-5">
              <p className="text-xs text-gray-400 font-semibold mb-3">Method B — header.php / footer.php</p>
              <p className="text-xs text-gray-400 mb-2">Appearance → Theme File Editor → footer.php</p>
              <code className="text-xs font-mono text-emerald-400 break-all">
                {'// paste before </body>'}
                <br />
                {'<script src="https://app.nexagpt.ai/widget.js" data-id="YOUR_ID"></script>'}
              </code>
            </div>
          </div>

          {/* Theme compatibility */}
          <h2 className="text-2xl font-bold text-gray-900 mb-5">Compatible with all major WordPress themes</h2>
          <div className="flex flex-wrap gap-2 mb-10">
            {['Astra', 'Divi', 'GeneratePress', 'OceanWP', 'Avada', 'Kadence', 'Hello Elementor', 'Neve', 'Block themes (FSE)', 'WooCommerce'].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-700 text-xs font-medium">{t}</span>
            ))}
          </div>

          {/* Key benefits */}
          <h2 className="text-2xl font-bold text-gray-900 mb-5">What NexaGPT does for your WordPress site</h2>
          <div className="space-y-3 mb-10">
            {[
              { n: '1', t: 'Answers questions from your content', b: 'Trains on your pages, posts, and docs automatically — answers visitors from what you\'ve already written, not generic AI responses.' },
              { n: '2', t: 'Captures leads 24/7', b: 'Collects visitor name and email during chat and syncs to HubSpot, Mailchimp, or your CRM. Turns anonymous traffic into qualified contacts.' },
              { n: '3', t: 'No plugin conflicts', b: 'Because NexaGPT is a script tag and not a WordPress plugin, it doesn\'t conflict with caching plugins, security plugins, or page builders.' },
              { n: '4', t: 'Updates automatically', b: 'When you publish new pages or update existing content, NexaGPT re-crawls and retrains on a schedule. No manual updates needed.' },
              { n: '5', t: 'Escalates to humans when needed', b: 'Set escalation rules for sensitive topics (billing, complaints, enterprise inquiries). NexaGPT hands off with full context — visitors never have to repeat themselves.' },
            ].map((b) => (
              <div key={b.n} className="flex gap-4 p-4 rounded-xl border border-gray-200">
                <span className="w-7 h-7 rounded-lg bg-indigo-100 text-primary font-bold text-xs flex items-center justify-center shrink-0">{b.n}</span>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{b.t}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{b.b}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-8 mb-12 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Add an AI chatbot to WordPress in 5 minutes</h3>
            <p className="text-gray-500 mb-5">Trains on your pages and posts. No plugin required. 14-day free trial — no credit card.</p>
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
            <Link href="/chatbot-for-wix" className="text-primary underline underline-offset-2">Chatbot for Wix →</Link>
            <Link href="/features/train-on-website" className="text-primary underline underline-offset-2">Train on website →</Link>
            <Link href="/free-ai-chatbot" className="text-primary underline underline-offset-2">Free AI chatbot →</Link>
          </div>

        </div>
      </article>
    </>
  );
}

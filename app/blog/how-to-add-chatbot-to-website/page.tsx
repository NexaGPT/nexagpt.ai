import type { Metadata } from 'next';
import Link from 'next/link';
import { articleSchema, breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'How to Add a Chatbot to Your Website in 5 Minutes (2026 Guide)',
  description: 'Step-by-step guide to adding an AI chatbot to any website in 5 minutes. Train it on your content, embed with one line of code. Free trial included.',
  alternates: { canonical: 'https://nexagpt.ai/blog/how-to-add-chatbot-to-website' },
};

const steps = [
  {
    name: 'Choose an AI chatbot builder',
    text: 'Sign up for NexaGPT � the fastest way to add an AI chatbot to any website. It trains on your content automatically and embeds with one script tag. The 14-day free trial requires no credit card.',
  },
  {
    name: 'Train on your website content',
    text: 'Paste your website URL and click Train. NexaGPT crawls your pages and indexes your content automatically � pricing pages, product docs, FAQs, blog posts. Training takes under 2 minutes for most sites.',
  },
  {
    name: 'Customize the chatbot widget',
    text: 'Set your chatbot\'s name, greeting message, brand color, and avatar. You can restrict what topics it answers, set a fallback message for out-of-scope questions, and configure lead capture fields.',
  },
  {
    name: 'Copy the embed code',
    text: 'Go to the Embed tab in your NexaGPT dashboard and copy the one-line script tag. It looks like: <script src="https://app.nexagpt.ai/widget.js" data-id="YOUR_ID"></script>',
  },
  {
    name: 'Paste the script into your website',
    text: 'Paste the script tag before the closing </body> tag on your website. For WordPress, use a header/footer plugin. For Shopify, add it to theme.liquid. For Webflow or Wix, use the custom code section. The chatbot goes live instantly.',
  },
];

const faqs = [
  { q: 'How long does it take to add a chatbot to a website?', a: 'With NexaGPT, you can add an AI chatbot to your website in under 5 minutes. Sign up, paste your URL, click Train, copy the embed code, and paste it into your site. The chatbot is live immediately � no waiting for approval, no manual configuration.' },
  { q: 'Do I need coding skills to add a chatbot to my website?', a: 'No. Adding a chatbot to your website with NexaGPT requires no coding. You paste one script tag into your site\'s HTML � most website platforms (WordPress, Shopify, Webflow, Wix, Squarespace) have a built-in custom code section where you can do this without touching any code files.' },
  { q: 'What is the best free chatbot for websites?', a: 'NexaGPT offers the best free chatbot trial for websites � 14 days of full Pro access with no credit card required. It trains on your website content automatically, which free-tier tools like Crisp and HubSpot Chat do not offer. For a permanent free tier, Crisp and HubSpot Chat have basic options but lack AI content training.' },
  { q: 'Can I add a chatbot to any website?', a: 'Yes. NexaGPT works on any website that lets you add a custom script tag � WordPress, Shopify, Webflow, Wix, Squarespace, Framer, custom HTML sites, and more. If your platform supports custom code (virtually all of them do), you can add a NexaGPT chatbot in minutes.' },
];

export default function HowToAddChatbotPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: 'How to Add a Chatbot to Your Website in 5 Minutes (2026 Guide)', description: 'Step-by-step guide to adding an AI chatbot to any website in 5 minutes.', url: 'https://nexagpt.ai/blog/how-to-add-chatbot-to-website', datePublished: '2026-12-01' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'How to Add a Chatbot to Your Website in 5 Minutes (2026 Guide)', description: 'Step-by-step guide to adding an AI chatbot to any website in 5 minutes. Train on your content, embed with one line of code.', url: 'https://nexagpt.ai/blog/how-to-add-chatbot-to-website' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Blog', url: 'https://nexagpt.ai/blog' }, { name: 'How to Add a Chatbot to Your Website', url: 'https://nexagpt.ai/blog/how-to-add-chatbot-to-website' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Add a Chatbot to Your Website', description: 'Add an AI chatbot to any website in 5 minutes using NexaGPT � no coding required.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">

          {/* Breadcrumb */}
          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-gray-600">How to add a chatbot to your website</span>
          </nav>

          <p className="eyebrow mb-4">Guide</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            How to add a chatbot to your website (2026)
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 � 6 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Adding an AI chatbot to your website used to take days. With the right tool, it now takes 5 minutes � no developer, no integrations, no scripted flows. Here is the fastest way to get a chatbot live on any website in 2026.
          </p>

          {/* What you need */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3">What you need before you start</h2>
          <p className="text-gray-500 mb-8">
            You need a website (any platform), access to add a custom script tag, and a NexaGPT account. That's it. No API keys, no developer hand-off, no long onboarding. If you can paste a Google Analytics tag, you can add a chatbot.
          </p>

          {/* Steps */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Step-by-step: add a chatbot to your website</h2>
          <div className="space-y-6 mb-12">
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

          {/* Platform-specific tips */}
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to add a chatbot on specific platforms</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Platform</th>
                  <th className="text-left px-5 py-4 font-semibold text-gray-600">Where to paste the script</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { platform: 'WordPress', where: 'Appearance ? Theme Editor ? footer.php, or use "Insert Headers and Footers" plugin' },
                  { platform: 'Shopify', where: 'Online Store ? Themes ? Edit Code ? theme.liquid (before </body>)' },
                  { platform: 'Webflow', where: 'Project Settings ? Custom Code ? Footer Code' },
                  { platform: 'Wix', where: 'Settings ? Advanced ? Custom Code ? Body � End' },
                  { platform: 'Squarespace', where: 'Settings ? Advanced ? Code Injection ? Footer' },
                  { platform: 'Framer', where: 'Site Settings ? General ? Custom Code ? End of <body>' },
                  { platform: 'HTML / Custom', where: 'Paste before </body> in your HTML template' },
                ].map((row, i) => (
                  <tr key={row.platform} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 font-medium text-gray-900 border-b border-gray-100">{row.platform}</td>
                    <td className="px-5 py-3 text-gray-500 border-b border-gray-100">{row.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* CTA inline */}
          <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-8 mb-12 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to add a chatbot to your website?</h3>
            <p className="text-gray-500 mb-5">Start your free 14-day trial � no credit card, no code, live in 5 minutes.</p>
            <Link href="/sign-up" className="btn-primary px-6 py-3 rounded-xl font-semibold text-white bg-primary hover:bg-indigo-700 transition inline-block">
              Start free trial ?
            </Link>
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

          {/* Related */}
          <div className="flex flex-wrap gap-4 text-sm text-gray-500 pt-6 border-t border-gray-100">
            <span>Related:</span>
            <Link href="/free-ai-chatbot" className="text-primary underline underline-offset-2">Free AI chatbot trial ?</Link>
            <Link href="/features/train-on-website" className="text-primary underline underline-offset-2">Train on your website ?</Link>
            <Link href="/blog/best-ai-chatbot-for-website" className="text-primary underline underline-offset-2">Best AI chatbot for websites ?</Link>
          </div>

        </div>
      </article>
    </>
  );
}

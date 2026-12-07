import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'NexaGPT Blog — AI Chatbot Guides, Comparisons & Resources',
  description: 'Guides, comparisons, and tutorials on AI chatbots for customer service, lead generation, and support automation. Updated for 2026.',
  alternates: { canonical: 'https://nexagpt.ai/blog' },
};

const posts = [
  {
    category: 'Customer Service',
    categoryColor: 'bg-indigo-50 text-indigo-600',
    title: 'AI Chatbot for Customer Service: Complete Guide (2026)',
    excerpt: 'How to use an AI chatbot to deflect 70–80% of support tickets automatically. 5-step setup guide, best tools comparison, and ROI breakdown.',
    date: 'December 2026',
    readTime: '9 min read',
    slug: '/blog/chatbot-for-customer-service',
  },
  {
    category: 'Pricing',
    categoryColor: 'bg-orange-50 text-orange-600',
    title: 'Intercom Pricing 2026 — How Much Does It Cost? (+ Alternatives)',
    excerpt: 'Intercom pricing breakdown: Essential ($74/mo), Advanced ($210/mo+), and hidden costs. Plus cheaper alternatives starting at $29/mo.',
    date: 'December 2026',
    readTime: '7 min read',
    slug: '/blog/intercom-pricing',
  },
  {
    category: 'Guide',
    categoryColor: 'bg-indigo-50 text-indigo-600',
    title: 'How to Train a Chatbot on a PDF (Step-by-Step Guide 2026)',
    excerpt: 'Upload a PDF and train an AI chatbot on it in under 5 minutes. No code required. Works with product manuals, policies, and help docs.',
    date: 'December 2026',
    readTime: '5 min read',
    slug: '/blog/how-to-train-chatbot-on-pdf',
  },
  {
    category: 'SaaS',
    categoryColor: 'bg-purple-50 text-purple-600',
    title: 'Best AI Chatbot for SaaS Companies in 2026 — Top 5 Picks',
    excerpt: 'Compare the best AI chatbots for SaaS: NexaGPT, Intercom, Drift, Freshchat, and Crisp. Train on docs, capture trial leads, reduce churn.',
    date: 'December 2026',
    readTime: '8 min read',
    slug: '/blog/best-chatbot-for-saas',
  },
  {
    category: 'Statistics',
    categoryColor: 'bg-emerald-50 text-emerald-600',
    title: 'AI Chatbot ROI Statistics 2026 — What the Data Actually Shows',
    excerpt: '25 cited statistics on AI chatbot deflection rates, cost savings, lead generation, and customer satisfaction. Sources included.',
    date: 'December 2026',
    readTime: '8 min read',
    slug: '/blog/chatbot-roi-statistics',
  },
  {
    category: 'Guide',
    categoryColor: 'bg-indigo-50 text-indigo-600',
    title: 'How to Build an AI Knowledge Base for Your Business',
    excerpt: 'Step-by-step guide to building a knowledge base your AI chatbot can answer from — website, PDFs, Notion, Confluence, Zendesk, and YouTube.',
    date: 'December 2026',
    readTime: '8 min read',
    slug: '/blog/how-to-build-ai-knowledge-base',
  },
  {
    category: 'Pricing',
    categoryColor: 'bg-orange-50 text-orange-600',
    title: 'AI Chatbot Pricing Guide 2026 — What Does a Chatbot Cost?',
    excerpt: 'Full pricing comparison across 7 AI chatbot platforms — from free tiers to enterprise. Hidden costs, per-seat vs flat rate, and what you actually need.',
    date: 'December 2026',
    readTime: '8 min read',
    slug: '/blog/ai-chatbot-pricing-guide',
  },
  {
    category: 'Lead Generation',
    categoryColor: 'bg-blue-50 text-blue-600',
    title: 'AI Chatbot for Lead Generation: Capture and Qualify Leads 24/7',
    excerpt: 'How to use a chatbot to generate, qualify, and route leads automatically. Includes the 6-question capture sequence and CRM sync setup.',
    date: 'December 2026',
    readTime: '8 min read',
    slug: '/blog/chatbot-for-lead-generation',
  },
  {
    category: 'Support',
    categoryColor: 'bg-teal-50 text-teal-600',
    title: 'How to Reduce Support Tickets with AI — 5-Step Playbook',
    excerpt: 'The exact playbook for cutting support ticket volume by 60–80% with an AI chatbot. Audit, train, deploy, measure, improve.',
    date: 'December 2026',
    readTime: '7 min read',
    slug: '/blog/how-to-reduce-support-tickets-ai',
  },
  {
    category: 'Small Business',
    categoryColor: 'bg-yellow-50 text-yellow-700',
    title: 'Best AI Chatbot for Small Business in 2026 — Top 5 Picks',
    excerpt: 'No-code chatbots for small businesses with flat pricing, easy setup, and no IT team required. NexaGPT, Tidio, Crisp, Freshchat, and HubSpot compared.',
    date: 'December 2026',
    readTime: '7 min read',
    slug: '/blog/best-chatbot-for-small-business',
  },
  {
    category: 'Ecommerce',
    categoryColor: 'bg-pink-50 text-pink-600',
    title: 'Best AI Chatbot for Ecommerce & Shopify in 2026',
    excerpt: 'The best chatbots for ecommerce: answer product questions, reduce cart abandonment, and capture emails 24/7. 6-tool roundup with pricing.',
    date: 'December 2026',
    readTime: '7 min read',
    slug: '/blog/best-chatbot-for-ecommerce',
  },
  {
    category: 'Comparison',
    categoryColor: 'bg-blue-50 text-blue-600',
    title: 'AI Chatbot vs Live Chat — Which Is Right for Your Business?',
    excerpt: 'Side-by-side comparison of AI chatbots and live chat across 9 dimensions. When to use each — and how the hybrid approach beats both alone.',
    date: 'December 2026',
    readTime: '7 min read',
    slug: '/blog/chatbot-vs-live-chat',
  },
  {
    category: 'Guide',
    categoryColor: 'bg-indigo-50 text-indigo-600',
    title: 'How to Train a Chatbot on Your Own Data (All Sources)',
    excerpt: 'Train an AI chatbot on your website, PDFs, Notion, Confluence, Zendesk, and YouTube. Step-by-step guide with per-source tips.',
    date: 'December 2026',
    readTime: '8 min read',
    slug: '/blog/how-to-train-chatbot-on-your-data',
  },
  {
    category: 'Roundup',
    categoryColor: 'bg-violet-50 text-violet-600',
    title: 'Best AI Chatbot for Website in 2026 — Top 7 Picks',
    excerpt: 'The 7 best AI chatbots for websites ranked: NexaGPT, Tidio, Intercom, Drift, Freshchat, Crisp, and Chatbase. Pricing, features, and what to pick.',
    date: 'December 2026',
    readTime: '9 min read',
    slug: '/blog/best-ai-chatbot-for-website',
  },
  {
    category: 'Guide',
    categoryColor: 'bg-indigo-50 text-indigo-600',
    title: 'How to Add a Chatbot to Your Website (Any Platform)',
    excerpt: 'Step-by-step guide to adding an AI chatbot to WordPress, Shopify, Webflow, Wix, Squarespace, or any website. No code required.',
    date: 'November 2026',
    readTime: '6 min read',
    slug: '/blog/how-to-add-chatbot-to-website',
  },
];

const categories = ['All', 'Guide', 'Comparison', 'Pricing', 'Customer Service', 'Ecommerce', 'SaaS', 'Lead Generation'];

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: 'https://nexagpt.ai' },
              { name: 'Blog', url: 'https://nexagpt.ai/blog' },
            ])
          ),
        }}
      />

      <section className="section bg-white text-center border-b border-gray-100">
        <div className="container-lg max-w-3xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Blog</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            AI chatbot guides &amp; resources
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Practical guides on AI chatbots for customer service, lead generation, and support automation — updated for 2026.
          </p>
        </div>
      </section>

      <section className="pb-20 px-4 pt-10">
        <div className="container-lg max-w-5xl">

          {/* Featured post */}
          <div className="card mb-10 p-8 border-2 border-primary/20 bg-indigo-50/30">
            <div className="flex items-center gap-3 mb-3">
              <span className="badge bg-indigo-100 text-primary">Featured</span>
              <span className="badge bg-indigo-50 text-indigo-600">{posts[0].category}</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              <Link href={posts[0].slug} className="hover:text-primary transition">
                {posts[0].title}
              </Link>
            </h2>
            <p className="text-gray-500 mb-4">{posts[0].excerpt}</p>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span>{posts[0].date}</span>
              <span>·</span>
              <span>{posts[0].readTime}</span>
              <Link href={posts[0].slug} className="ml-auto text-primary font-semibold text-sm hover:underline">
                Read article →
              </Link>
            </div>
          </div>

          {/* All posts grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.slice(1).map((post) => (
              <Link key={post.slug} href={post.slug} className="card group flex flex-col hover:border-indigo-200 transition">
                <span className={`badge text-xs mb-3 w-fit ${post.categoryColor}`}>{post.category}</span>
                <h2 className="text-base font-semibold text-gray-900 mb-2 group-hover:text-primary transition leading-snug flex-1">
                  {post.title}
                </h2>
                <p className="text-gray-500 text-xs mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
              </Link>
            ))}
          </div>

          {/* Topic clusters */}
          <div className="mt-16 pt-10 border-t border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">Browse by topic</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  topic: 'Installation guides',
                  links: [
                    { label: 'Add chatbot to any website', href: '/blog/how-to-add-chatbot-to-website' },
                    { label: 'Chatbot for Shopify', href: '/chatbot-for-shopify' },
                    { label: 'Chatbot for WordPress', href: '/chatbot-for-wordpress' },
                    { label: 'Chatbot for Wix', href: '/chatbot-for-wix' },
                  ],
                },
                {
                  topic: 'Training your chatbot',
                  links: [
                    { label: 'Train on your data (all sources)', href: '/blog/how-to-train-chatbot-on-your-data' },
                    { label: 'Train on a PDF', href: '/blog/how-to-train-chatbot-on-pdf' },
                    { label: 'Build an AI knowledge base', href: '/blog/how-to-build-ai-knowledge-base' },
                    { label: 'Train on Zendesk', href: '/features/train-on-zendesk' },
                  ],
                },
                {
                  topic: 'Comparisons & pricing',
                  links: [
                    { label: 'AI chatbot pricing guide', href: '/blog/ai-chatbot-pricing-guide' },
                    { label: 'Intercom pricing 2026', href: '/blog/intercom-pricing' },
                    { label: 'Chatbot vs live chat', href: '/blog/chatbot-vs-live-chat' },
                    { label: 'Best chatbot for websites', href: '/blog/best-ai-chatbot-for-website' },
                  ],
                },
                {
                  topic: 'Use cases',
                  links: [
                    { label: 'Chatbot for customer service', href: '/blog/chatbot-for-customer-service' },
                    { label: 'Chatbot for lead generation', href: '/blog/chatbot-for-lead-generation' },
                    { label: 'Reduce support tickets with AI', href: '/blog/how-to-reduce-support-tickets-ai' },
                    { label: 'Chatbot ROI statistics', href: '/blog/chatbot-roi-statistics' },
                  ],
                },
              ].map((cluster) => (
                <div key={cluster.topic} className="p-5 rounded-xl border border-gray-200">
                  <p className="font-semibold text-gray-900 text-sm mb-3">{cluster.topic}</p>
                  <ul className="space-y-2">
                    {cluster.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="text-xs text-primary hover:underline underline-offset-2">
                          {link.label} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

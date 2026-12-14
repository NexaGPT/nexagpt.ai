import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'NexaGPT Blog — AI Chatbot Guides, Comparisons & Resources',
  description: 'Guides, comparisons, and tutorials on AI chatbots for customer service, lead generation, and support automation. Updated for 2026.',
  alternates: { canonical: `${SITE_URL}/blog` },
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

// Category → gradient + SVG icon path
const categoryCovers: Record<string, { gradient: string; d: string }> = {
  'Customer Service': {
    gradient: 'from-indigo-500 to-violet-600',
    d: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
  },
  'Pricing': {
    gradient: 'from-amber-500 to-orange-600',
    d: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  'Guide': {
    gradient: 'from-blue-500 to-cyan-600',
    d: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
  },
  'SaaS': {
    gradient: 'from-violet-500 to-purple-700',
    d: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
  },
  'Statistics': {
    gradient: 'from-emerald-500 to-green-700',
    d: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
  },
  'Lead Generation': {
    gradient: 'from-orange-500 to-red-600',
    d: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
  },
  'Support': {
    gradient: 'from-teal-500 to-cyan-700',
    d: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  },
  'Small Business': {
    gradient: 'from-yellow-500 to-amber-600',
    d: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
  },
  'Ecommerce': {
    gradient: 'from-pink-500 to-rose-600',
    d: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z',
  },
  'Comparison': {
    gradient: 'from-slate-500 to-blue-700',
    d: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01',
  },
  'Roundup': {
    gradient: 'from-purple-500 to-indigo-700',
    d: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z',
  },
};

const defaultCover = { gradient: 'from-indigo-500 to-primary', d: 'M13 10V3L4 14h7v7l9-11h-7z' };

function PostCover({ category }: { category: string }) {
  const cover = categoryCovers[category] ?? defaultCover;
  return (
    <div className={`h-44 bg-gradient-to-br ${cover.gradient} flex items-center justify-center`}>
      <svg className="w-16 h-16 text-white/25" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.3}>
        <path strokeLinecap="round" strokeLinejoin="round" d={cover.d} />
      </svg>
    </div>
  );
}

export default function BlogPage() {
  const [featured, ...rest] = posts;
  const featuredCover = categoryCovers[featured.category] ?? defaultCover;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: SITE_URL },
              { name: 'Blog', url: `${SITE_URL}/blog` },
            ])
          ),
        }}
      />

      <section className="section bg-white text-center border-b border-gray-100">
        <div className="container-lg max-w-3xl">
          <p className="eyebrow mb-4">Blog</p>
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

          {/* Featured post — horizontal layout with cover */}
          <Link
            href={featured.slug}
            className="group mb-12 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition overflow-hidden flex flex-col sm:flex-row"
          >
            <div className={`sm:w-72 shrink-0 bg-gradient-to-br ${featuredCover.gradient} flex items-center justify-center min-h-[180px]`}>
              <svg className="w-20 h-20 text-white/25" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d={featuredCover.d} />
              </svg>
            </div>
            <div className="p-7 flex flex-col justify-center flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="badge bg-indigo-100 text-primary text-xs">Featured</span>
                <span className={`badge text-xs ${featured.categoryColor}`}>{featured.category}</span>
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition leading-snug">
                {featured.title}
              </h2>
              <p className="text-gray-500 text-sm mb-4 leading-relaxed">{featured.excerpt}</p>
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <span>{featured.date}</span>
                <span>·</span>
                <span>{featured.readTime}</span>
                <span className="ml-auto text-primary font-semibold group-hover:underline">Read article →</span>
              </div>
            </div>
          </Link>

          {/* Posts grid with covers */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={post.slug}
                className="group rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition overflow-hidden flex flex-col"
              >
                <PostCover category={post.category} />
                <div className="p-5 flex flex-col flex-1">
                  <span className={`badge text-xs mb-3 w-fit ${post.categoryColor}`}>{post.category}</span>
                  <h2 className="text-sm font-semibold text-gray-900 mb-2 group-hover:text-primary transition leading-snug flex-1">
                    {post.title}
                  </h2>
                  <p className="text-gray-400 text-xs mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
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

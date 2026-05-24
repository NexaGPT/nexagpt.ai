import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'NexaGPT Blog — AI Chatbot Tips, Guides & Updates',
  description: 'Guides, tutorials, and product updates from the NexaGPT team. Learn how to build better AI chatbots, capture more leads, and automate your support.',
  alternates: { canonical: 'https://nexagpt.ai/blog' },
};

const posts = [
  {
    category: 'Guide',
    categoryColor: 'bg-indigo-50 text-indigo-600',
    title: 'How to Train an AI Chatbot on Your Website in 5 Minutes',
    excerpt: 'A step-by-step walkthrough for getting your first NexaGPT chatbot live — from crawling your site to customizing the widget.',
    date: 'May 20, 2026',
    readTime: '6 min read',
    slug: '#',
  },
  {
    category: 'Product',
    categoryColor: 'bg-emerald-50 text-emerald-600',
    title: 'New: WhatsApp Integration — Bring Your AI Chatbot to WhatsApp',
    excerpt: 'NexaGPT now supports WhatsApp. Connect your chatbot to your WhatsApp Business number and answer customer questions 24/7.',
    date: 'May 15, 2026',
    readTime: '4 min read',
    slug: '#',
  },
  {
    category: 'Tips',
    categoryColor: 'bg-orange-50 text-orange-600',
    title: '7 Lead Capture Tactics That Convert Website Visitors Into Customers',
    excerpt: 'How to configure NexaGPT\'s lead capture forms, trigger timing, and CRM sync to maximize qualified pipeline from your chatbot.',
    date: 'May 10, 2026',
    readTime: '8 min read',
    slug: '#',
  },
  {
    category: 'Comparison',
    categoryColor: 'bg-blue-50 text-blue-600',
    title: 'NexaGPT vs Chatbase vs SiteGPT — The Honest 2026 Comparison',
    excerpt: 'We compared pricing, features, sources, and setup time across the top AI chatbot builders so you don\'t have to.',
    date: 'May 5, 2026',
    readTime: '12 min read',
    slug: '#',
  },
  {
    category: 'Guide',
    categoryColor: 'bg-indigo-50 text-indigo-600',
    title: 'How to Connect NexaGPT to HubSpot CRM (Step-by-Step)',
    excerpt: 'Walk through the exact steps to sync chatbot leads directly into HubSpot contacts, deals, and pipelines automatically.',
    date: 'April 28, 2026',
    readTime: '7 min read',
    slug: '#',
  },
  {
    category: 'Product',
    categoryColor: 'bg-emerald-50 text-emerald-600',
    title: 'Introducing Real-Time Monitoring: Watch Live Visitor Sessions',
    excerpt: 'Jump into active chatbot conversations, see live session data, and engage with high-value prospects at exactly the right moment.',
    date: 'April 20, 2026',
    readTime: '5 min read',
    slug: '#',
  },
];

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

      <section className="section bg-white text-center">
        <div className="container-lg max-w-3xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Blog</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Guides &amp; insights
          </h1>
          <p className="text-xl text-gray-500">
            Tips, tutorials, and product updates from the NexaGPT team.
          </p>
        </div>
      </section>

      <section className="pb-20 px-4">
        <div className="container-lg max-w-4xl">
          {/* Featured post */}
          <div className="card mb-8 p-8 border-2 border-primary/20 bg-indigo-50/30">
            <span className="badge bg-indigo-50 text-primary mb-3">Featured</span>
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
            </div>
          </div>

          {/* Post grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {posts.slice(1).map((post) => (
              <Link key={post.title} href={post.slug} className="card group flex flex-col">
                <span className={`badge text-xs mb-3 w-fit ${post.categoryColor}`}>{post.category}</span>
                <h2 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary transition leading-snug flex-1">
                  {post.title}
                </h2>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-400 text-sm">More posts coming soon — follow us on{' '}
              <a href="https://twitter.com/nexagpt" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                Twitter
              </a>{' '}for updates.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

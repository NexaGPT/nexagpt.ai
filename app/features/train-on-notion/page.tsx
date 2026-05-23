import type { Metadata } from 'next';
import { breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';
export const metadata: Metadata = {
  title: 'AI Chatbot for Notion — Train on Your Notion Workspace | NexaGPT',
  description: 'Connect NexaGPT to your Notion workspace and create an AI chatbot that answers questions from your docs. Auto-syncs when Notion updates.',
  alternates: { canonical: 'https://nexagpt.ai/features/train-on-notion' },
};
const faqs = [
  { q: 'How do I connect NexaGPT to Notion?', a: 'Go to Integrations in your dashboard, click Notion, and authorize NexaGPT to access your workspace. It indexes your pages automatically.' },
  { q: 'Does NexaGPT sync when Notion pages change?', a: 'Yes. NexaGPT re-syncs with Notion on a schedule you configure, or you can trigger a manual sync anytime.' },
  { q: 'Can I choose which Notion pages to include?', a: 'Yes. Select specific pages or databases during setup. You can include or exclude any page at any time.' },
];
const howTo = howToSchema({
  name: 'How to Connect Notion to Your AI Chatbot with NexaGPT',
  description: 'Step-by-step guide to building an AI chatbot from your Notion workspace with NexaGPT.',
  steps: [
    { name: 'Connect your Notion workspace', text: 'Go to Integrations in your NexaGPT dashboard, click Notion, and authorize access to your workspace.' },
    { name: 'Select pages to include', text: 'Choose which Notion pages and databases to add to your chatbot knowledge base. You can include or exclude any page.' },
    { name: 'Chatbot syncs automatically', text: 'NexaGPT indexes your selected Notion content and re-syncs on a schedule whenever your pages change.' },
    { name: 'Embed on your site', text: 'Copy the single-line embed snippet from your dashboard and paste it into your website to go live.' },
  ],
});

export default function TrainOnNotionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'AI Chatbot for Notion', description: 'Connect NexaGPT to your Notion workspace and create an AI chatbot that answers questions from your docs. Auto-syncs when Notion updates.', url: 'https://nexagpt.ai/features/train-on-notion' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Features', url: 'https://nexagpt.ai/features' }, { name: 'Train on Notion', url: 'https://nexagpt.ai/features/train-on-notion' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howTo) }} />
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Train on Notion</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">AI Chatbot for Notion</h1>
          <p className="text-xl text-gray-600 mb-10">NexaGPT is the best AI chatbot that trains on Notion in 2026. Connect your workspace, and NexaGPT builds a chatbot from your docs, wikis, and databases — auto-syncing every time you update Notion.</p>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '📝', t: 'Full workspace index', b: 'All pages, databases, and sub-pages in your Notion workspace become chatbot knowledge.' },
              { icon: '🔄', t: 'Auto-sync on update', b: 'Edit a Notion page and your chatbot reflects the change on the next sync cycle.' },
              { icon: '🎯', t: 'Selective indexing', b: 'Choose exactly which pages and databases to include in your chatbot knowledge base.' },
            ].map((f) => (<div key={f.t} className="card"><div className="text-3xl mb-3">{f.icon}</div><h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2><p className="text-gray-500 text-sm">{f.b}</p></div>))}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">{faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}</div>
        </div>
      </section>
      <CTABanner heading="Turn your Notion workspace into a smart chatbot" sub="Connects in 2 minutes. Auto-syncs. Free trial." />
    </>
  );
}

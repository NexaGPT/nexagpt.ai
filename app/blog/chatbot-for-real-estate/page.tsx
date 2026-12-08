import type { Metadata } from 'next';
import Link from 'next/link';
import { articleSchema, breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'AI Chatbot for Real Estate 2026 — Qualify Leads & Answer Listings 24/7',
  description: 'Best AI chatbot for real estate in 2026. Qualify buyer and renter leads, answer listing questions, book viewings — trained on your property listings. Free trial.',
  alternates: { canonical: 'https://nexagpt.ai/blog/chatbot-for-real-estate' },
};

const faqs = [
  { q: 'How can a chatbot help a real estate business?', a: 'A real estate chatbot handles the high volume of repetitive inquiries that agents receive at all hours: "Is this property still available?", "What is the minimum deposit?", "Can I schedule a viewing?", "What are the HOA fees?" — trained on your listings and policies, the chatbot answers these 24/7 and captures qualified lead information before passing to an agent.' },
  { q: 'What is the best AI chatbot for real estate in 2026?', a: 'NexaGPT is one of the best AI chatbots for real estate in 2026 because it trains directly on your property listings, neighborhood guides, and FAQ pages. Unlike generic chatbots, NexaGPT knows your specific listings, pricing, availability, and policies — giving buyers and renters accurate answers without calling an agent.' },
  { q: 'Can a real estate chatbot book property viewings?', a: 'Yes. NexaGPT can collect viewer information (name, contact details, preferred viewing time) and sync it to your CRM for agent follow-up. For fully automated booking, it integrates with Calendly or HubSpot Meetings so viewers can book directly in the conversation without waiting for an agent response.' },
  { q: 'How does a chatbot improve real estate lead conversion?', a: 'Real estate leads go cold fast — studies show response time under 5 minutes dramatically improves conversion. A chatbot responds instantly at 2am, 3am, or over weekends when agents are unavailable. NexaGPT customers in real estate typically see 2–3x more qualified leads captured from the same website traffic by engaging visitors immediately instead of relying on contact forms.' },
  { q: 'Can a chatbot train on my property listings?', a: 'Yes. NexaGPT crawls your property listing pages and trains on the content automatically. For large listing portals, you can also upload a CSV or PDF of property data. The chatbot can answer questions about specific listings by address, price range, number of bedrooms, neighborhood, and any other attributes in your listing content.' },
];

export default function ChatbotForRealEstatePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: 'AI Chatbot for Real Estate 2026', description: 'Best AI chatbot for real estate — qualify leads, answer listings, book viewings.', url: 'https://nexagpt.ai/blog/chatbot-for-real-estate', datePublished: '2026-12-01' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'AI Chatbot for Real Estate 2026', description: 'Best AI chatbot for real estate in 2026.', url: 'https://nexagpt.ai/blog/chatbot-for-real-estate' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Blog', url: 'https://nexagpt.ai/blog' }, { name: 'Chatbot for Real Estate', url: 'https://nexagpt.ai/blog/chatbot-for-real-estate' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">
          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-gray-600">Chatbot for real estate</span>
          </nav>

          <p className="eyebrow mb-4">Real Estate</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            AI Chatbot for Real Estate — Qualify Leads and Answer Listings 24/7
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 · 6 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Real estate leads contact you at all hours — evenings, weekends, public holidays. A chatbot trained on your property listings answers instantly, qualifies intent, and books viewings while you sleep.
          </p>

          <div className="grid md:grid-cols-2 gap-5 mb-12">
            {[
              { icon: '🏠', title: 'Answers listing questions', desc: 'Trained on your property pages — answers about price, availability, bedrooms, amenities, HOA fees, and neighborhood instantly.' },
              { icon: '🎯', title: 'Qualifies buyer intent', desc: 'Asks about budget, timeline, and requirements. Routes high-intent buyers to agents immediately.' },
              { icon: '📅', title: 'Books viewings automatically', desc: 'Collects viewer details and books property viewing appointments directly in the conversation.' },
              { icon: '🌙', title: '24/7 lead capture', desc: 'Responds to leads at 2am and over weekends. No missed inquiries from your most engaged prospects.' },
            ].map((f) => (
              <div key={f.title} className="card">
                <div className="text-2xl mb-2">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-1">{f.title}</h3>
                <p className="text-gray-500 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-5">What real estate chatbots answer</h2>
          <div className="bg-gray-50 rounded-2xl p-6 mb-12">
            <div className="grid md:grid-cols-2 gap-3 text-sm text-gray-600">
              {[
                '"Is [property address] still available?"',
                '"What is the monthly rent for a 2-bedroom?"',
                '"Do you allow pets?"',
                '"What is the minimum deposit?"',
                '"How close is it to [school name]?"',
                '"Are utilities included in the rent?"',
                '"Can I book a viewing this Saturday?"',
                '"What is the HOA fee?"',
                '"Is parking included?"',
                '"What is the lease term?"',
              ].map((q) => (
                <div key={q} className="flex gap-2">
                  <span className="text-primary font-bold">→</span>
                  <span className="italic">{q}</span>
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
            <Link href="/blog/chatbot-for-lead-generation" className="text-primary underline underline-offset-2">Chatbot for lead generation →</Link>
            <Link href="/chatgpt-for-business" className="text-primary underline underline-offset-2">ChatGPT for business →</Link>
            <Link href="/blog/how-to-train-chatbot-on-your-data" className="text-primary underline underline-offset-2">Train chatbot on your data →</Link>
            <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
          </div>
        </div>
      </article>

      <CTABanner heading="Qualify real estate leads 24/7 with AI" sub="Trains on your listings. Books viewings automatically. Free trial." />
    </>
  );
}

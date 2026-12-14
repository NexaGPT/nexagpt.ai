import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'AI Chatbot for Restaurants — Answer Menu Questions & Take Reservations | NexaGPT',
  description: 'NexaGPT for restaurants: answer menu questions, handle reservation inquiries, share hours and location — trained on your menu and FAQs. Free trial.',
  alternates: { canonical: `${SITE_URL}/solutions/restaurants` },
};

const faqs = [
  { q: 'How can a chatbot help a restaurant?', a: 'A restaurant chatbot answers the most common customer questions automatically: "Do you have vegetarian options?", "What are your opening hours?", "Can I make a reservation for 6 people?", "Is there parking nearby?" — trained on your menu and FAQ page, NexaGPT answers these 24/7 so your staff focus on in-person service.' },
  { q: 'Can NexaGPT handle restaurant reservation requests?', a: 'NexaGPT can collect reservation details (date, time, party size, contact info) during the conversation and sync them to your CRM or email for confirmation. For fully automated booking, it integrates with OpenTable or Resy links so guests can book directly in the conversation.' },
  { q: 'Can I add a chatbot to my restaurant website?', a: 'Yes. NexaGPT works on any restaurant website built on WordPress, Squarespace, Wix, or custom HTML. Paste one script tag and the chatbot is live on your entire site — trained on your menu, hours, location, and FAQs.' },
];

export default function RestaurantsSolutionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'Solutions', url: `${SITE_URL}/solutions` }, { name: 'Restaurants', url: `${SITE_URL}/solutions/restaurants` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <p className="eyebrow mb-4">Restaurants</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">AI Chatbot for Restaurants</h1>
          <p className="text-xl text-gray-600 mb-10">Your staff is busy serving guests. NexaGPT answers online customer questions about your menu, hours, location, and reservations — trained on your website, available 24/7.</p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '🍽️', t: 'Menu questions', b: 'Answers dietary requirements, allergens, specials, and pricing from your menu content instantly.' },
              { icon: '📅', t: 'Reservation inquiries', b: 'Collects booking details and routes to your reservation system or contacts your team.' },
              { icon: '📍', t: 'Hours & location', b: 'Answers opening hours, parking, directions, and event information instantly.' },
            ].map((f) => (<div key={f.t} className="card"><div className="text-3xl mb-3">{f.icon}</div><h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2><p className="text-gray-500 text-sm">{f.b}</p></div>))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">{faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}</div>
        </div>
      </section>

      <div className="container-lg max-w-4xl pb-4 flex flex-wrap gap-4 text-sm text-gray-500">
        <span>Related:</span>
        <Link href="/chatgpt-for-website" className="text-primary underline underline-offset-2">Add ChatGPT to your website →</Link>
        <Link href="/blog/chatbot-for-lead-generation" className="text-primary underline underline-offset-2">Chatbot for lead generation →</Link>
        <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
      </div>

      <CTABanner heading="Answer restaurant questions 24/7 with AI" sub="Trains on your menu and FAQs. Live in 5 minutes. Free trial." />
    </>
  );
}

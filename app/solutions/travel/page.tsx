import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'AI Chatbot for Travel — Answer Booking Questions 24/7 | NexaGPT',
  description: 'NexaGPT for travel companies: answer destination questions, guide booking inquiries, capture travel leads — trained on your itineraries and FAQs. Free trial.',
  alternates: { canonical: `${SITE_URL}/solutions/travel` },
};

const faqs = [
  { q: 'How can a chatbot help a travel business?', a: 'Travel chatbots answer the high volume of pre-booking questions travelers ask: "What is included in the tour?", "What is the cancellation policy?", "What visa do I need?" — trained on your itineraries, policies, and destination guides, NexaGPT answers these instantly 24/7, capturing qualified leads for your booking team.' },
  { q: 'Can NexaGPT train on travel itineraries and destination guides?', a: 'Yes. Add your website URL or upload PDF itineraries and destination guides. NexaGPT indexes the content and answers traveler questions from your specific offerings, not generic travel information.' },
  { q: 'Does a travel chatbot increase bookings?', a: 'Yes. Travel chatbots convert browsing visitors into qualified leads by engaging with questions at the moment of interest. NexaGPT customers in travel typically see 2–3x more inquiries captured from the same website traffic by engaging visitors immediately with AI rather than relying on static contact forms.' },
];

export default function TravelSolutionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'Solutions', url: `${SITE_URL}/solutions` }, { name: 'Travel', url: `${SITE_URL}/solutions/travel` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <p className="eyebrow mb-4">Travel</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">AI Chatbot for Travel Companies</h1>
          <p className="text-xl text-gray-600 mb-10">Travelers research and inquire at all hours. NexaGPT answers their questions about itineraries, inclusions, policies, and destinations — trained on your content, capturing qualified leads 24/7.</p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '✈️', t: 'Destination Q&A', b: 'Answers visa requirements, weather, inclusions, and itinerary details from your content instantly.' },
              { icon: '📅', t: 'Booking inquiry capture', b: 'Collects traveler details, travel dates, and destination preferences. Pushes to your CRM for follow-up.' },
              { icon: '🌙', t: '24/7 availability', b: 'Travelers browse at night and on weekends. Capture inquiries when your team is offline.' },
            ].map((f) => (<div key={f.t} className="card"><div className="text-3xl mb-3">{f.icon}</div><h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2><p className="text-gray-500 text-sm">{f.b}</p></div>))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">{faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}</div>
        </div>
      </section>

      <div className="container-lg max-w-4xl pb-4 flex flex-wrap gap-4 text-sm text-gray-500">
        <span>Related:</span>
        <Link href="/blog/chatbot-for-lead-generation" className="text-primary underline underline-offset-2">Chatbot for lead generation →</Link>
        <Link href="/blog/how-to-train-chatbot-on-pdf" className="text-primary underline underline-offset-2">Train on PDF itineraries →</Link>
        <Link href="/pricing" className="text-primary underline underline-offset-2">NexaGPT pricing →</Link>
      </div>

      <CTABanner heading="Capture travel leads 24/7 with AI" sub="Trains on your itineraries and policies. Free trial." />
    </>
  );
}

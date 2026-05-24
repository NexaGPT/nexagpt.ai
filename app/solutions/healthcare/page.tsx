import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'AI Chatbot for Healthcare — Patient FAQ, Appointment Booking | NexaGPT',
  description: 'NexaGPT helps healthcare providers answer patient questions 24/7 — from clinic hours to appointment booking — trained on your own content. HIPAA-conscious.',
  alternates: { canonical: 'https://nexagpt.ai/solutions/healthcare' },
};

const faqs = [
  { q: 'Can NexaGPT be used in healthcare?', a: 'Yes. NexaGPT is used by clinics, telehealth providers, and health information platforms to answer common patient questions, direct patients to the right service, and capture appointment requests — without violating privacy when configured correctly.' },
  { q: 'Is NexaGPT HIPAA compliant?', a: 'NexaGPT does not store protected health information (PHI) by design. For enterprise customers requiring a Business Associate Agreement (BAA), contact us to discuss HIPAA-compliant deployment options.' },
  { q: 'What healthcare content can I train NexaGPT on?', a: 'Clinic FAQs, service descriptions, insurance information, appointment policies, and general health education content. NexaGPT should not be used to answer specific medical diagnostic questions.' },
];

export default function HealthcarePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Solutions', url: 'https://nexagpt.ai/solutions/customer-support' }, { name: 'Healthcare', url: 'https://nexagpt.ai/solutions/healthcare' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-emerald-50 text-emerald-600 mb-4">Healthcare</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
            AI Chatbot for Healthcare Providers
          </h1>
          <p className="text-xl text-gray-600 mb-10">
            NexaGPT helps clinics, telehealth platforms, and health information sites answer patient questions 24/7 — from clinic hours to appointment policies — trained on your actual content, not generic medical data.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '🏥', t: '24/7 patient support', b: 'Answer clinic hours, location, insurance, and appointment questions around the clock without extra staff.' },
              { icon: '📅', t: 'Appointment capture', b: 'Collect patient name, contact, and preferred appointment time directly in the chat widget. Route to your booking system.' },
              { icon: '📋', t: 'Train on your content', b: 'Index your website, PDFs (patient handouts, service guides), and Zendesk help articles automatically.' },
            ].map((f) => (
              <div key={f.t} className="card">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2>
                <p className="text-gray-500 text-sm">{f.b}</p>
              </div>
            ))}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-10">
            <p className="text-sm text-amber-800">
              <strong>Important:</strong> NexaGPT is designed for administrative and informational queries only (clinic info, hours, services, appointments). It should not be used for clinical diagnosis, treatment advice, or medical decision-making. For HIPAA-compliant deployments, <Link href="/book-a-demo" className="underline">contact our enterprise team</Link>.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">
            {faqs.map((f) => (
              <div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner heading="Help patients get answers 24/7" sub="Train on your clinic content. Live in 5 minutes. 14-day free trial." />
    </>
  );
}

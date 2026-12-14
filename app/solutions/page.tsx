import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'NexaGPT Solutions — AI Chatbot for Every Industry',
  description: 'NexaGPT AI chatbot solutions for SaaS, e-commerce, customer support, agencies, education, and healthcare. Train on your content. Live in 5 minutes.',
  alternates: { canonical: `${SITE_URL}/solutions` },
};

const solutions = [
  {
    href: '/solutions/saas',
    icon: '🚀',
    title: 'SaaS',
    desc: 'In-app support, onboarding, and lead capture. Train on Notion docs, Confluence, and your website.',
    tags: ['Notion', 'Confluence', 'Lead capture'],
  },
  {
    href: '/solutions/ecommerce',
    icon: '🛒',
    title: 'E-commerce',
    desc: 'Answer product questions, recommend items, and capture buyer intent leads 24/7.',
    tags: ['Shopify', 'WooCommerce', 'CRM sync'],
  },
  {
    href: '/solutions/customer-support',
    icon: '🎫',
    title: 'Customer Support',
    desc: 'Deflect up to 80% of support tickets automatically. Train on Zendesk, help docs, and FAQs.',
    tags: ['Zendesk', 'Ticket deflection', 'Human handoff'],
  },
  {
    href: '/solutions/agencies',
    icon: '🏷️',
    title: 'Agencies',
    desc: 'White-label and resell AI chatbots to clients. Full API access and multi-client dashboard.',
    tags: ['White-label', 'Multi-client', 'API'],
  },
  {
    href: '/solutions/education',
    icon: '🎓',
    title: 'Education',
    desc: 'Answer student questions 24/7. Train on course content, syllabi, and enrollment FAQs.',
    tags: ['Universities', 'Course platforms', 'Bootcamps'],
  },
  {
    href: '/solutions/healthcare',
    icon: '🏥',
    title: 'Healthcare',
    desc: 'Patient FAQ automation, appointment guidance, and intake support — HIPAA-aware setup.',
    tags: ['Patient support', 'Appointment FAQs', 'HIPAA'],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
        { name: 'Home', url: SITE_URL },
        { name: 'Solutions', url: `${SITE_URL}/solutions` },
      ])) }} />

      <section className="section bg-white">
        <div className="container-lg">
          <div className="text-center mb-14">
            <p className="eyebrow mb-4">Solutions</p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">NexaGPT for Every Industry</h1>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">One platform. Six industries. Train on any source — website, PDFs, Notion, Zendesk — and go live in under 5 minutes.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {solutions.map((s) => (
              <Link key={s.href} href={s.href} className="card group hover:shadow-lg hover:border-indigo-200 transition-all">
                <div className="text-3xl mb-3">{s.icon}</div>
                <h2 className="font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">{s.title}</h2>
                <p className="text-gray-500 text-sm mb-4">{s.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {s.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>

          <div className="bg-indigo-50 rounded-2xl p-8 text-center">
            <p className="text-gray-600 mb-2">Don't see your industry?</p>
            <p className="text-gray-500 text-sm mb-4">NexaGPT works for any business that needs to answer questions, capture leads, or automate support.</p>
            <Link href="/book-a-demo" className="btn-primary inline-flex">Book a demo →</Link>
          </div>
        </div>
      </section>

      <CTABanner heading="Build your industry-specific chatbot in 5 minutes" sub="Train on any source. No code. 14-day free trial." />
    </>
  );
}

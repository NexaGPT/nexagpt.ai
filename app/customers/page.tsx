import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Customer Stories — NexaGPT',
  description: 'See how 3,000+ teams use NexaGPT to deflect support tickets, capture leads, and automate customer engagement. Real results from real customers.',
  alternates: { canonical: 'https://nexagpt.ai/customers' },
};

const stories = [
  {
    company: 'Flowbase',
    industry: 'SaaS',
    logo: 'FB',
    logoColor: 'bg-blue-100 text-blue-600',
    quote: 'We cut our support ticket volume by 43% in the first month. The Notion integration keeps the chatbot always up to date — no manual maintenance.',
    name: 'Sarah Chen',
    role: 'Head of Customer Success',
    metrics: [
      { value: '43%', label: 'Fewer support tickets' },
      { value: '8 min', label: 'Setup time' },
      { value: '4.9★', label: 'Chatbot rating' },
    ],
    href: '#',
  },
  {
    company: 'Reid Digital Agency',
    industry: 'Agency',
    logo: 'RD',
    logoColor: 'bg-orange-100 text-orange-600',
    quote: 'NexaGPT is the best AI chatbot builder for agencies. We white-label it for 15+ clients. Lead capture forms alone generated 2,000+ leads this quarter.',
    name: 'Marcus Reid',
    role: 'Founder',
    metrics: [
      { value: '15+', label: 'Client chatbots' },
      { value: '2,000+', label: 'Leads generated' },
      { value: '$0', label: 'Code written' },
    ],
    href: '#',
  },
  {
    company: 'Invoicepad',
    industry: 'SaaS',
    logo: 'IP',
    logoColor: 'bg-emerald-100 text-emerald-600',
    quote: 'Setup took 8 minutes. I pasted my Zendesk articles, customized the widget, and went live before my coffee got cold. Analytics show exactly what customers ask most.',
    name: 'Priya Nair',
    role: 'Founder',
    metrics: [
      { value: '8 min', label: 'Time to live' },
      { value: '67%', label: 'Queries deflected' },
      { value: '24/7', label: 'Support coverage' },
    ],
    href: '#',
  },
  {
    company: 'ShopMart EU',
    industry: 'E-commerce',
    logo: 'SM',
    logoColor: 'bg-pink-100 text-pink-600',
    quote: 'Our chatbot handles product questions, tracks orders, and captures emails from abandoning visitors. ROI was clear in the first two weeks.',
    name: 'Elena Müller',
    role: 'Head of Digital',
    metrics: [
      { value: '31%', label: 'Cart recovery lift' },
      { value: '1,200+', label: 'Emails captured/mo' },
      { value: '2 weeks', label: 'Payback period' },
    ],
    href: '#',
  },
];

const stats = [
  { value: '3,000+', label: 'Teams worldwide' },
  { value: '12M+', label: 'Messages answered' },
  { value: '98%', label: 'Customer satisfaction' },
  { value: '60+', label: 'Countries' },
];

export default function CustomersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: 'https://nexagpt.ai' },
              { name: 'Customers', url: 'https://nexagpt.ai/customers' },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="section bg-white text-center">
        <div className="container-lg max-w-3xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Customers</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Loved by 3,000+ teams worldwide
          </h1>
          <p className="text-xl text-gray-500">
            From solo founders to agencies managing 50+ client chatbots — here&rsquo;s how they use NexaGPT.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-gray-100 py-12 bg-gray-50">
        <div className="container-lg">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-extrabold text-gray-900 mb-1">{s.value}</div>
                <div className="text-sm text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="section bg-white">
        <div className="container-lg">
          <div className="grid lg:grid-cols-2 gap-8">
            {stories.map((s) => (
              <div key={s.company} className="card flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold ${s.logoColor}`}>
                    {s.logo}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{s.company}</p>
                    <p className="text-xs text-gray-500">{s.industry}</p>
                  </div>
                </div>
                <blockquote className="text-gray-600 text-sm leading-relaxed mb-6 flex-1 italic">
                  &ldquo;{s.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${s.logoColor}`}>
                    {s.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{s.name}</p>
                    <p className="text-xs text-gray-500">{s.role}, {s.company}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 border-t border-gray-100 pt-5">
                  {s.metrics.map((m) => (
                    <div key={m.label} className="text-center">
                      <div className="text-xl font-extrabold text-primary">{m.value}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Join 3,000+ teams building smarter chatbots"
        sub="14-day free trial. Full Pro access. No credit card required."
      />
    </>
  );
}

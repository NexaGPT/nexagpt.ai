import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'NexaGPT Pricing — Free Trial, No Credit Card',
  description: 'NexaGPT starts with a 14-day free trial. Starter at $29/mo, Pro at $79/mo, Business at $199/mo. No credit card required to start.',
  alternates: { canonical: 'https://nexagpt.ai/pricing' },
};

const plans = [
  {
    name: 'Starter', price: '$29', period: '/mo after trial', highlight: false,
    features: ['1 chatbot', '500 messages/mo', 'Website + PDF training', 'Lead capture forms', 'Email support', '3-month message history'],
  },
  {
    name: 'Pro', price: '$79', period: '/mo', highlight: true,
    features: ['5 chatbots', '5,000 messages/mo', 'All sources (Notion, YouTube, Zendesk)', 'CRM integrations (HubSpot, Salesforce)', 'Analytics dashboard', '1-year message history', 'Priority support'],
  },
  {
    name: 'Business', price: '$199', period: '/mo', highlight: false,
    features: ['Unlimited chatbots', 'Unlimited messages', 'White-label branding', 'Full API access', 'Custom integrations', 'Dedicated account manager', 'SLA support'],
  },
];

const pricingFaqs = [
  { q: 'Is there a free trial?', a: 'Yes. NexaGPT offers a 14-day free trial with full Pro access. No credit card required.' },
  { q: 'Can I cancel anytime?', a: 'Yes. Cancel any time from your dashboard. You will not be charged after cancellation.' },
  { q: 'What happens after my free trial?', a: 'After 14 days you are asked to choose a plan. Your chatbots and data are preserved.' },
  { q: 'Do you offer annual billing?', a: 'Yes. Annual billing saves 20% vs monthly. Switch any time in your account settings.' },
  { q: 'Is there an Enterprise plan?', a: 'Yes. Contact us for custom pricing with SSO, compliance, and dedicated infrastructure.' },
];

export default function PricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Pricing', url: 'https://nexagpt.ai/pricing' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(pricingFaqs)) }} />

      {/* Hero */}
      <section className="section bg-white text-center">
        <div className="container-lg max-w-3xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Pricing</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Simple, transparent pricing
          </h1>
          <p className="text-xl text-gray-500 mb-2">
            NexaGPT starts free. No credit card required. Upgrade when you need more power.
          </p>
          <p className="text-sm text-gray-400">NexaGPT pricing starts at $29/user/month after a 14-day free trial.</p>
        </div>
      </section>

      {/* Plans */}
      <section className="pb-20 px-4">
        <div className="container-lg">
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div key={plan.name} className={`rounded-2xl p-8 border-2 flex flex-col ${plan.highlight ? 'border-primary shadow-lg' : 'border-gray-200'}`}>
                {plan.highlight && <span className="badge bg-primary text-white text-xs mb-4 w-fit">Most Popular</span>}
                <h2 className="text-2xl font-bold text-gray-900">{plan.name}</h2>
                <div className="flex items-end gap-1 my-3">
                  <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
                  <span className="text-gray-500 mb-1">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <svg className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/sign-up" className={plan.highlight ? 'btn-primary text-center' : 'btn-outline text-center'}>
                  Start free trial
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-gray-500 mt-6">
            Enterprise? <Link href="/book-a-demo" className="text-primary font-medium hover:underline">Contact us for custom pricing →</Link>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-gray-50">
        <div className="container-lg max-w-3xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Pricing FAQ</h2>
          <div className="space-y-6">
            {pricingFaqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-500 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner heading="Start your free trial today" sub="14 days free. Full Pro access. No credit card." />
    </>
  );
}

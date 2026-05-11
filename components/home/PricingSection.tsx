import Link from 'next/link';

const plans = [
  {
    name: 'Starter',
    price: '$29',
    period: '/mo after trial',
    trial: '14-day free trial',
    desc: 'Perfect for small teams and solo founders.',
    features: ['1 chatbot', '500 messages/mo', 'Train on website + PDF', 'Lead capture forms', 'Email support'],
    cta: 'Start free trial',
    href: '/sign-up',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$79',
    period: '/mo',
    trial: 'Most popular',
    desc: 'For growing teams that need more power.',
    features: ['5 chatbots', '5,000 messages/mo', 'All sources (Notion, YouTube, Zendesk)', 'CRM integrations', 'Analytics dashboard', 'Priority support'],
    cta: 'Start free trial',
    href: '/sign-up',
    highlight: true,
  },
  {
    name: 'Business',
    price: '$199',
    period: '/mo',
    trial: 'Best for agencies',
    desc: 'White-label, unlimited chatbots, full API access.',
    features: ['Unlimited chatbots', 'Unlimited messages', 'White-label branding', 'API access', 'Dedicated account manager', 'SLA support'],
    cta: 'Start free trial',
    href: '/sign-up',
    highlight: false,
  },
];

export default function PricingSection() {
  return (
    <section className="section bg-gray-50">
      <div className="container-lg">
        <div className="text-center mb-14">
          <span className="badge bg-indigo-50 text-primary mb-3">Pricing</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Start with a 14-day free trial. No credit card required. Cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 border-2 flex flex-col ${
                plan.highlight
                  ? 'border-primary bg-white shadow-lg relative'
                  : 'border-gray-200 bg-white'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="badge bg-primary text-white text-xs px-4 py-1.5">Most Popular</span>
                </div>
              )}
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-500 mb-1">{plan.trial}</p>
                <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                <div className="flex items-end gap-1 mt-2">
                  <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
                  <span className="text-gray-500 mb-1">{plan.period}</span>
                </div>
                <p className="text-gray-500 text-sm mt-2">{plan.desc}</p>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="check-item text-sm text-gray-600">
                    <svg className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={plan.href}
                className={plan.highlight ? 'btn-primary text-center' : 'btn-outline text-center'}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500">
          Need Enterprise pricing?{' '}
          <Link href="/book-a-demo" className="text-primary font-medium hover:underline">Book a demo →</Link>
        </p>
      </div>
    </section>
  );
}

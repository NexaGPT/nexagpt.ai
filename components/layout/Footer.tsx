import Link from 'next/link';

const cols = [
  {
    heading: 'Product',
    links: [
      { label: 'Features', href: '/features' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Integrations', href: '/integrations' },
      { label: 'Changelog', href: '/changelog' },
    ],
  },
  {
    heading: 'Train On',
    links: [
      { label: 'Website', href: '/features/train-on-website' },
      { label: 'PDF', href: '/features/train-on-pdf' },
      { label: 'Notion', href: '/features/train-on-notion' },
      { label: 'YouTube', href: '/features/train-on-youtube' },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { label: 'Customer Support', href: '/solutions/customer-support' },
      { label: 'E-commerce', href: '/solutions/ecommerce' },
      { label: 'SaaS', href: '/solutions/saas' },
      { label: 'Agencies', href: '/solutions/agencies' },
    ],
  },
  {
    heading: 'Compare',
    links: [
      { label: 'NexaGPT vs SiteGPT', href: '/comparison/nexagpt-vs-sitegpt' },
      { label: 'NexaGPT vs Intercom', href: '/comparison/nexagpt-vs-intercom' },
      { label: 'NexaGPT vs Drift', href: '/comparison/nexagpt-vs-drift' },
      { label: 'SiteGPT Alternative', href: '/sitegpt-alternative' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Book a Demo', href: '/book-a-demo' },
      { label: 'FAQs', href: '/faqs' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Service', href: '/terms-of-service' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
      <div className="container-lg">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary mb-3">
              <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <rect width="28" height="28" rx="8" fill="#4F46E5" />
                <path d="M7 14h14M14 7l7 7-7 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              NexaGPT
            </Link>
            <p className="text-sm text-gray-500 mb-4">
              The best AI chatbot builder for your website. Train on any source. No code required.
            </p>
            <Link href="/sign-up" className="btn-primary text-sm px-4 py-2">Start free trial</Link>
          </div>

          {/* Nav columns */}
          {cols.map((col) => (
            <div key={col.heading}>
              <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-3">{col.heading}</h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-gray-500 hover:text-primary transition">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} NexaGPT. All rights reserved.</p>
          <p className="text-sm text-gray-400">Built for teams that want answers, not ticket queues.</p>
        </div>
      </div>
    </footer>
  );
}

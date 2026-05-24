import Link from 'next/link';

function RobotLogo({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="40" height="40" rx="9" fill="#4F46E5" />
      <rect x="19" y="5" width="2.5" height="7" rx="1.25" fill="white" />
      <circle cx="20" cy="4.5" r="2" fill="white" />
      <rect x="9" y="13" width="22" height="18" rx="5" fill="white" />
      <rect x="5.5" y="20" width="4" height="4.5" rx="2" fill="white" />
      <rect x="30.5" y="20" width="4" height="4.5" rx="2" fill="white" />
      <rect x="11" y="18.5" width="6.5" height="4" rx="1.75" fill="#4F46E5" />
      <rect x="22.5" y="18.5" width="6.5" height="4" rx="1.75" fill="#4F46E5" />
      <rect x="12" y="19.5" width="2.5" height="1.8" rx="0.9" fill="white" fillOpacity="0.55" />
      <rect x="23.5" y="19.5" width="2.5" height="1.8" rx="0.9" fill="white" fillOpacity="0.55" />
      <rect x="14.5" y="26.5" width="11" height="2" rx="1" fill="#4F46E5" fillOpacity="0.3" />
    </svg>
  );
}

const cols = [
  {
    heading: 'Product',
    links: [
      { label: 'Features', href: '/features' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Integrations', href: '/integrations' },
      { label: 'Changelog', href: '/changelog' },
      { label: 'Free Trial', href: '/free-ai-chatbot' },
    ],
  },
  {
    heading: 'Train On',
    links: [
      { label: 'Website', href: '/features/train-on-website' },
      { label: 'PDF', href: '/features/train-on-pdf' },
      { label: 'Notion', href: '/features/train-on-notion' },
      { label: 'YouTube', href: '/features/train-on-youtube' },
      { label: 'Zendesk', href: '/features/train-on-zendesk' },
      { label: 'Confluence', href: '/features/train-on-confluence' },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { label: 'Customer Support', href: '/solutions/customer-support' },
      { label: 'E-commerce', href: '/solutions/ecommerce' },
      { label: 'SaaS', href: '/solutions/saas' },
      { label: 'Agencies', href: '/solutions/agencies' },
      { label: 'Healthcare', href: '/solutions/healthcare' },
      { label: 'Education', href: '/solutions/education' },
    ],
  },
  {
    heading: 'Compare',
    links: [
      { label: 'NexaGPT vs SiteGPT', href: '/comparison/nexagpt-vs-sitegpt' },
      { label: 'NexaGPT vs Intercom', href: '/comparison/nexagpt-vs-intercom' },
      { label: 'NexaGPT vs Drift', href: '/comparison/nexagpt-vs-drift' },
      { label: 'NexaGPT vs Chatbase', href: '/comparison/nexagpt-vs-chatbase' },
      { label: 'SiteGPT Alternative', href: '/sitegpt-alternative' },
      { label: 'Intercom Alternative', href: '/intercom-alternative' },
      { label: 'Drift Alternative', href: '/drift-alternative' },
      { label: 'Chatbase Alternative', href: '/chatbase-alternative' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Customers', href: '/customers' },
      { label: 'Blog', href: '/blog' },
      { label: 'Security', href: '/security' },
      { label: 'Contact', href: '/contact' },
      { label: 'Book a Demo', href: '/book-a-demo' },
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
            <Link href="/" className="flex items-center gap-2 font-bold text-lg text-gray-900 mb-3">
              <RobotLogo size={28} />
              NexaGPT
            </Link>
            <p className="text-sm text-gray-500 mb-4">
              The best AI chatbot builder for your website. Train on any source. No code required.
            </p>
            <Link href="/sign-up" className="btn-primary text-sm px-4 py-2">Start free trial</Link>

            {/* Social links */}
            <div className="flex gap-3 mt-5">
              <a href="https://twitter.com/nexagpt" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition" aria-label="Twitter">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="https://www.linkedin.com/company/nexagpt" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition" aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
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

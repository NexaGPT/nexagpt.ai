'use client';
import Link from 'next/link';
import { useState } from 'react';

const nav = [
  {
    label: 'Features',
    href: '/features',
    children: [
      { label: 'Train on Website', href: '/features/train-on-website' },
      { label: 'Train on PDF', href: '/features/train-on-pdf' },
      { label: 'Train on Notion', href: '/features/train-on-notion' },
      { label: 'Train on YouTube', href: '/features/train-on-youtube' },
      { label: 'Train on Zendesk', href: '/features/train-on-zendesk' },
      { label: 'Train on Confluence', href: '/features/train-on-confluence' },
      { label: 'Lead Generation', href: '/features/lead-generation' },
      { label: 'CRM Integrations', href: '/features/crm-integrations' },
      { label: 'Analytics', href: '/features/analytics' },
      { label: 'White-Label', href: '/features/white-label' },
      { label: 'Embed Widget', href: '/features/embed-widget' },
      { label: 'Multi-Language', href: '/features/multi-language' },
    ],
  },
  {
    label: 'Solutions',
    href: '/solutions/customer-support',
    children: [
      { label: 'Customer Support', href: '/solutions/customer-support' },
      { label: 'E-commerce', href: '/solutions/ecommerce' },
      { label: 'SaaS', href: '/solutions/saas' },
      { label: 'Agencies', href: '/solutions/agencies' },
      { label: 'Healthcare', href: '/solutions/healthcare' },
      { label: 'Education', href: '/solutions/education' },
    ],
  },
  { label: 'Integrations', href: '/integrations' },
  { label: 'Pricing', href: '/pricing' },
  {
    label: 'Company',
    href: '/about',
    children: [
      { label: 'About', href: '/about' },
      { label: 'Customers', href: '/customers' },
      { label: 'Blog', href: '/blog' },
      { label: 'Changelog', href: '/changelog' },
      { label: 'Security', href: '/security' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

function RobotLogo({ size = 28 }: { size?: number }) {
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

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="container-lg flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-gray-900">
          <RobotLogo size={32} />
          NexaGPT
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {nav.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && setDropdown(item.label)}
              onMouseLeave={() => setDropdown(null)}
            >
              <Link
                href={item.href}
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-50 hover:text-primary transition"
              >
                {item.label}
                {item.children && (
                  <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </Link>
              {item.children && dropdown === item.label && (
                <div className="absolute top-full left-0 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 mt-1">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-4 py-2 text-sm text-gray-600 hover:bg-indigo-50 hover:text-primary transition"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-primary transition px-3 py-2">Log in</Link>
          <Link href="/sign-up" className="btn-primary text-sm px-4 py-2">Start free trial</Link>
        </div>

        <button
          className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
          {nav.map((item) => (
            <div key={item.label}>
              <Link href={item.href} className="block px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
              {item.children?.map((child) => (
                <Link key={child.href} href={child.href} className="block pl-6 py-1.5 text-sm text-gray-500 hover:text-primary" onClick={() => setOpen(false)}>
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
          <div className="pt-3 flex flex-col gap-2">
            <Link href="/login" className="btn-outline w-full text-center text-sm" onClick={() => setOpen(false)}>Log in</Link>
            <Link href="/sign-up" className="btn-primary w-full text-center" onClick={() => setOpen(false)}>Start free trial</Link>
          </div>
        </div>
      )}
    </header>
  );
}

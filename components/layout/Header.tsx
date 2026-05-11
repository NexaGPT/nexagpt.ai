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
      { label: 'Lead Generation', href: '/features/lead-generation' },
      { label: 'CRM Integrations', href: '/features/crm-integrations' },
      { label: 'Analytics', href: '/features/analytics' },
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
    ],
  },
  { label: 'Integrations', href: '/integrations' },
  { label: 'Pricing', href: '/pricing' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="container-lg flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <rect width="28" height="28" rx="8" fill="#4F46E5" />
            <path d="M7 14h14M14 7l7 7-7 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          NexaGPT
        </Link>

        {/* Desktop nav */}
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
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50 hover:text-primary transition"
              >
                {item.label}
                {item.children && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </Link>
              {item.children && dropdown === item.label && (
                <div className="absolute top-full left-0 w-52 bg-white rounded-xl shadow-lg border border-gray-200 py-2 mt-1">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-primary transition"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/sign-up" className="text-sm font-medium text-gray-700 hover:text-primary transition">Log in</Link>
          <Link href="/sign-up" className="btn-primary text-sm px-4 py-2">Start free trial</Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-1">
          {nav.map((item) => (
            <div key={item.label}>
              <Link href={item.href} className="block px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
              {item.children?.map((child) => (
                <Link key={child.href} href={child.href} className="block pl-6 py-2 text-sm text-gray-600 hover:text-primary" onClick={() => setOpen(false)}>
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
          <div className="pt-3 flex flex-col gap-2">
            <Link href="/sign-up" className="btn-primary w-full text-center" onClick={() => setOpen(false)}>Start free trial</Link>
          </div>
        </div>
      )}
    </header>
  );
}

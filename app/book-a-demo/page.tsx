import { SITE_URL } from '@/lib/site';
﻿import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Book a Demo — NexaGPT',
  description: 'Book a 30-minute NexaGPT demo. See how to train an AI chatbot on your website, capture leads, and sync your CRM — live.',
  alternates: { canonical: `${SITE_URL}/book-a-demo` },
  robots: { index: false, follow: false },
};
export default function BookADemoPage() {
  return (
    <section className="section bg-white min-h-[70vh] flex items-center">
      <div className="container-lg max-w-lg mx-auto text-center">
        <p className="eyebrow mb-4">Book a Demo</p>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-3">See NexaGPT in action</h1>
        <p className="text-gray-500 mb-8">Book a 30-minute demo. We will show you how to set up your AI chatbot, capture leads, and sync your CRM — live.</p>
        <form className="space-y-4 text-left">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Full name</label><input type="text" placeholder="Jane Smith" className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Work email</label><input type="email" placeholder="jane@company.com" className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Company</label><input type="text" placeholder="Acme Inc" className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary" /></div>
          <button type="submit" className="btn-primary w-full py-3 text-base">Book my demo →</button>
        </form>
        <p className="text-sm text-gray-400 mt-4">Or <Link href="/sign-up" className="text-primary font-medium hover:underline">start a free trial yourself →</Link></p>
      </div>
    </section>
  );
}

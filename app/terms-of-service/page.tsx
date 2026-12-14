import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Terms of Service — NexaGPT',
  description: 'NexaGPT terms of service.',
  alternates: { canonical: `${SITE_URL}/terms-of-service` },
  robots: { index: false, follow: false },
};
export default function TermsPage() {
  return (
    <section className="section bg-white">
      <div className="container-lg max-w-3xl">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Terms of Service</h1>
        <p className="text-gray-500 mb-4"><strong>Last updated:</strong> May 2026</p>
        <p className="text-gray-600 mb-4">By using NexaGPT you agree to these terms. Please read them carefully.</p>
        <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Use of service</h2>
        <p className="text-gray-600 mb-4">You may use NexaGPT only for lawful purposes. You are responsible for the content you add as training sources and the conversations your chatbot has with visitors.</p>
        <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Billing</h2>
        <p className="text-gray-600 mb-4">Plans are billed monthly or annually. You may cancel at any time. Refunds are issued at our discretion within 7 days of billing.</p>
        <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Contact</h2>
        <p className="text-gray-600">Questions? <a href="mailto:hello@nexagpt.ai" className="text-primary hover:underline">hello@nexagpt.ai</a></p>
      </div>
    </section>
  );
}

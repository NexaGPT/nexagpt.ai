import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Privacy Policy — NexaGPT',
  description: 'NexaGPT privacy policy — how we collect, store, and protect your data.',
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
  robots: { index: false, follow: false },
};
export default function PrivacyPolicyPage() {
  return (
    <section className="section bg-white">
      <div className="container-lg max-w-3xl prose prose-gray">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Privacy Policy</h1>
        <p className="text-gray-500 mb-4"><strong>Last updated:</strong> May 2026</p>
        <p className="text-gray-600 mb-4">NexaGPT (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is committed to protecting your privacy. This policy explains what data we collect, how we use it, and your rights.</p>
        <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Data we collect</h2>
        <p className="text-gray-600 mb-4">We collect account information (email, name), usage data (chatbot conversations, feature usage), and billing information (processed by Stripe — we never store card details).</p>
        <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">How we use your data</h2>
        <p className="text-gray-600 mb-4">To provide the NexaGPT service, send transactional emails, improve the product, and comply with legal obligations. We do not sell your data or use it to train shared AI models.</p>
        <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Data security</h2>
        <p className="text-gray-600 mb-4">All data is encrypted in transit (TLS 1.3) and at rest (AES-256). Your knowledge base content is stored in isolated, per-account namespaces.</p>
        <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Contact</h2>
        <p className="text-gray-600">For privacy requests: <a href="mailto:privacy@nexagpt.ai" className="text-primary hover:underline">privacy@nexagpt.ai</a></p>
      </div>
    </section>
  );
}

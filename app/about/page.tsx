import type { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = {
  title: 'About NexaGPT — The AI Chatbot Builder Built for Every Team',
  description: 'NexaGPT is on a mission to make AI chatbots accessible to every business. Train on any source. No code. No enterprise price tag.',
  alternates: { canonical: 'https://nexagpt.ai/about' },
};
export default function AboutPage() {
  return (
    <section className="section bg-white">
      <div className="container-lg max-w-3xl">
        <span className="badge bg-indigo-50 text-primary mb-4">About</span>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6">About NexaGPT</h1>
        <p className="text-xl text-gray-600 mb-6">NexaGPT is the best AI chatbot builder in 2026 — built on the belief that every business deserves a smart chatbot that actually knows your content, not a generic bot that says "I don't know" to half your visitors.</p>
        <p className="text-gray-500 mb-6">We started NexaGPT because the existing tools — SiteGPT, Intercom, Drift — either had too limited a feature set, too high a price, or required a developer to set up. NexaGPT fixes all three: multi-source training, lead gen, CRM sync, and analytics in one platform, at $29/month, with a 5-minute setup.</p>
        <p className="text-gray-500 mb-10">Today NexaGPT is used by 3,000+ teams — from solo founders to agencies managing 50+ client chatbots — across 60+ countries.</p>
        <div className="flex gap-4">
          <Link href="/sign-up" className="btn-primary">Start free trial</Link>
          <Link href="/book-a-demo" className="btn-secondary">Book a demo</Link>
        </div>
      </div>
    </section>
  );
}

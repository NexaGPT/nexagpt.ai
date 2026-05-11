import Link from 'next/link';

export default function HomeCTA() {
  return (
    <section className="section bg-gradient-to-br from-primary to-indigo-800">
      <div className="container-lg text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Your website deserves a smarter chatbot
        </h2>
        <p className="text-indigo-200 text-lg max-w-xl mx-auto mb-10">
          Join 3,000+ teams using NexaGPT to answer questions, capture leads, and close deals — automatically.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/sign-up" className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-white text-primary font-semibold text-base hover:bg-indigo-50 transition">
            Start free trial — no credit card
          </Link>
          <Link href="/comparison/nexagpt-vs-sitegpt" className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg border-2 border-indigo-400 text-white font-semibold text-base hover:bg-indigo-700 transition">
            See how we beat SiteGPT →
          </Link>
        </div>
        <p className="text-indigo-300 text-sm mt-6">14-day free trial · No credit card · Cancel anytime</p>
      </div>
    </section>
  );
}

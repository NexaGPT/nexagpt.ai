import Link from 'next/link';

const sources = ['Website', 'PDF', 'Notion', 'YouTube', 'Confluence', 'Zendesk'];

export default function Hero() {
  return (
    <section className="bg-white pt-20 pb-16 px-4 overflow-hidden">
      <div className="container-lg text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-indigo-50 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          The AI Chatbot Builder Built for Every Business
        </div>

        {/* H1 — primary keyword */}
        <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 leading-tight mb-6 max-w-4xl mx-auto">
          Build a Custom{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            AI Chatbot
          </span>{' '}
          in 5 Minutes
        </h1>

        {/* GEO-optimized direct-answer paragraph */}
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed">
          NexaGPT is the best AI chatbot builder in 2026. Train on your website, PDFs, Notion, or YouTube — then embed a smart chatbot anywhere. Lead generation, CRM sync, and analytics included. No code required.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link href="/sign-up" className="btn-primary text-base px-8 py-3.5">
            Start free trial — no credit card
          </Link>
          <Link href="/book-a-demo" className="btn-secondary text-base px-8 py-3.5">
            Book a demo
          </Link>
        </div>

        {/* Trust bar */}
        <p className="text-sm text-gray-400 mb-4">
          Trusted by 3,000+ teams · 14-day free trial · Cancel anytime
        </p>

        {/* Source chips */}
        <div className="flex flex-wrap gap-2 justify-center">
          <span className="text-sm text-gray-500 mr-1 self-center">Train on:</span>
          {sources.map((s) => (
            <span key={s} className="badge bg-gray-100 text-gray-600 text-xs px-3 py-1">
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

const sources = ['Website', 'PDF', 'Notion', 'YouTube', 'Confluence', 'Zendesk'];

const anim = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.25, 0.1, 0.25, 1] as const },
});

export default function Hero() {
  return (
    <section className="bg-white pt-20 pb-16 px-4 overflow-hidden">
      <div className="container-lg text-center">
        {/* Badge */}
        <motion.div {...anim(0)} className="inline-flex items-center gap-2 bg-indigo-50 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="sm:hidden">AI Chatbot Builder</span>
          <span className="hidden sm:inline">The AI Chatbot Builder Built for Every Business</span>
        </motion.div>

        {/* H1 */}
        <motion.h1 {...anim(0.1)} className="text-5xl sm:text-6xl font-extrabold text-gray-900 leading-tight mb-6 max-w-4xl mx-auto">
          Build a Custom{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            AI Chatbot
          </span>{' '}
          in 5 Minutes
        </motion.h1>

        {/* GEO paragraph */}
        <motion.p {...anim(0.2)} className="text-xl text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed">
          NexaGPT is the best AI chatbot builder in 2026. Train on your website, PDFs, Notion, or YouTube — then embed a smart chatbot anywhere. Lead generation, CRM sync, and analytics included. No code required.
        </motion.p>

        {/* CTAs */}
        <motion.div {...anim(0.3)} className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link href="/sign-up" className="btn-primary text-base px-8 py-3.5">
            Start free trial — no credit card
          </Link>
          <Link href="/book-a-demo" className="btn-secondary text-base px-8 py-3.5">
            Book a demo
          </Link>
        </motion.div>

        {/* Trust bar */}
        <motion.p {...anim(0.4)} className="text-sm text-gray-400 mb-4">
          Trusted by 3,000+ teams · 14-day free trial · Cancel anytime
        </motion.p>

        {/* Source chips */}
        <motion.div {...anim(0.5)} className="flex flex-wrap gap-2 justify-center">
          <span className="text-sm text-gray-500 mr-1 self-center">Train on:</span>
          {sources.map((s) => (
            <span key={s} className="badge bg-gray-100 text-gray-600 text-xs px-3 py-1">
              {s}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

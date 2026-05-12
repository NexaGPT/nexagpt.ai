'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const anim = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.25, 0.1, 0.25, 1] as const },
});

function BrowserMockup({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-200 ring-1 ring-black/5">
      <div className="bg-gray-100 px-4 py-2.5 flex items-center gap-2 border-b border-gray-200">
        <span className="w-3 h-3 rounded-full bg-red-400" />
        <span className="w-3 h-3 rounded-full bg-yellow-400" />
        <span className="w-3 h-3 rounded-full bg-green-400" />
        <div className="flex-1 mx-3 bg-white rounded-md px-3 py-1 text-xs text-gray-400 text-center select-none">
          app.nexagpt.ai
        </div>
      </div>
      <Image src={src} alt={alt} width={1440} height={900} className="w-full h-auto" priority />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="bg-white pt-16 pb-0 px-4 overflow-hidden">
      <div className="container-lg">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — copy */}
          <div className="text-left">
            <motion.div {...anim(0)} className="inline-flex items-center gap-2 bg-indigo-50 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              AI Chatbot Builder · Live in 5 minutes
            </motion.div>

            <motion.h1 {...anim(0.1)} className="text-5xl sm:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-6">
              Turn Your Website into a{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-400">
                24/7 AI Agent
              </span>
            </motion.h1>

            <motion.p {...anim(0.2)} className="text-lg text-gray-500 mb-8 leading-relaxed max-w-lg">
              Train on your website, PDFs, Notion, YouTube, Confluence, and Zendesk. Deploy a smart chatbot that answers questions, captures leads, and syncs to your CRM — automatically.
            </motion.p>

            <motion.div {...anim(0.3)} className="flex flex-col sm:flex-row gap-3 mb-8">
              <Link href="/sign-up" className="btn-primary text-base px-7 py-3.5">
                Start free — no credit card
              </Link>
              <Link href="/book-a-demo" className="btn-secondary text-base px-7 py-3.5">
                Book a demo
              </Link>
            </motion.div>

            <motion.div {...anim(0.4)} className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                14-day free trial
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                No code required
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                3,000+ teams trust us
              </span>
            </motion.div>
          </div>

          {/* Right — screenshot */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-100 to-purple-50 rounded-3xl -z-10" />
            <BrowserMockup src="/images/screenshots/overview.png" alt="NexaGPT dashboard overview" />
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade into next section */}
      <div className="h-20 bg-gradient-to-b from-white to-gray-50 mt-16" />
    </section>
  );
}

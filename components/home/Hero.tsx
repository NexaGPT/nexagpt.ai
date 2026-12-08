'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import AnimatedCursor from '@/components/common/AnimatedCursor';

const AVATARS = [11, 32, 47, 15, 53];

const anim = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.25, 0.1, 0.25, 1] as const },
});

const WAYPOINTS = [
  { x: 62, y: 28, click: true  },
  { x: 38, y: 46, click: false },
  { x: 74, y: 55, click: true  },
  { x: 22, y: 35, click: false },
  { x: 55, y: 20, click: true  },
  { x: 46, y: 64, click: false },
  { x: 70, y: 40, click: true  },
  { x: 30, y: 56, click: false },
];

export default function Hero() {
  return (
    <section className="bg-white pt-16 pb-0 overflow-hidden">

      {/* ── Centered copy ── */}
      <div className="max-w-3xl mx-auto px-6 text-center mb-10">
        <motion.div {...anim(0)} className="flex items-center justify-center gap-3 mb-7">
          <div className="flex -space-x-2.5">
            {AVATARS.map(n => (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                key={n}
                src={`https://i.pravatar.cc/40?img=${n}`}
                alt=""
                width={36}
                height={36}
                className="w-9 h-9 rounded-full border-2 border-white shadow-sm"
              />
            ))}
          </div>
          <p className="text-sm text-gray-500">
            <span className="font-semibold text-gray-800">3,000+ teams</span> already building smarter support
          </p>
        </motion.div>

        <motion.h1 {...anim(0.1)} className="text-5xl sm:text-6xl font-extrabold text-gray-900 leading-[1.08] mb-4">
          Build the AI chatbot your{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-400">
            customers wish you had
          </span>
        </motion.h1>

        <motion.p {...anim(0.2)} className="text-lg text-gray-500 mb-7 leading-relaxed">
          Train on your website, PDFs, Notion, YouTube, Confluence, and Zendesk. Answer questions, capture leads, and sync to your CRM — automatically.
        </motion.p>

        <motion.div {...anim(0.3)} className="flex flex-col sm:flex-row gap-3 justify-center mb-5">
          <Link href="/sign-up" className="btn-primary text-base px-8 py-3.5">
            Start free — no credit card
          </Link>
          <Link href="/book-a-demo" className="btn-secondary text-base px-8 py-3.5">
            Book a demo
          </Link>
        </motion.div>

        <motion.div {...anim(0.4)} className="flex flex-wrap items-center gap-5 justify-center text-sm text-gray-400">
          {['14-day free trial', 'No code required', '3,000+ teams trust us'].map((t) => (
            <span key={t} className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              {t}
            </span>
          ))}
        </motion.div>
      </div>

      {/* ── Screenshot ── */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative max-w-5xl mx-auto px-6"
      >
        <div className="absolute -inset-8 bg-gradient-to-b from-indigo-100/60 via-purple-50/30 to-transparent rounded-3xl -z-10 blur-2xl" />

        <div className="rounded-t-2xl overflow-hidden shadow-2xl border border-gray-200 border-b-0 ring-1 ring-black/5">
          <div className="bg-gray-100 px-5 py-3 flex items-center gap-2.5 border-b border-gray-200">
            <span className="w-3 h-3 rounded-full bg-red-400" />
            <span className="w-3 h-3 rounded-full bg-yellow-400" />
            <span className="w-3 h-3 rounded-full bg-green-400" />
            <div className="flex-1 flex justify-center">
              <div className="bg-white rounded-md px-4 py-1 text-xs text-gray-400 text-center select-none w-52 font-medium">
                app.nexagpt.ai
              </div>
            </div>
          </div>

          <div className="relative">
            <img src="/images/screenshots/overview.png" alt="NexaGPT dashboard overview" className="w-full h-auto block" />
            <AnimatedCursor waypoints={WAYPOINTS} startDelay={1800} />
          </div>
        </div>
      </motion.div>

    </section>
  );
}

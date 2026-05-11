'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function HomeCTA() {
  return (
    <section className="section bg-gradient-to-br from-primary to-indigo-800">
      <div className="container-lg text-center">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold text-white mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          Your website deserves a smarter chatbot
        </motion.h2>

        <motion.p
          className="text-indigo-200 text-lg max-w-xl mx-auto mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Join 3,000+ teams using NexaGPT to answer questions, capture leads, and close deals — automatically.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link
            href="/sign-up"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-white text-primary font-semibold text-base hover:bg-indigo-50 transition"
          >
            Start free trial — no credit card
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg border-2 border-indigo-400 text-white font-semibold text-base hover:bg-indigo-700 transition"
          >
            View pricing →
          </Link>
        </motion.div>

        <motion.p
          className="text-indigo-300 text-sm mt-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          14-day free trial · No credit card · Cancel anytime
        </motion.p>
      </div>
    </section>
  );
}

'use client';
import { motion } from 'framer-motion';

const steps = [
  {
    n: '01',
    title: 'Add Your Sources',
    desc: 'Paste your website URL, upload PDFs, connect Notion or Confluence, or link a YouTube video. NexaGPT ingests and indexes all content automatically.',
    color: 'bg-indigo-50 text-primary',
  },
  {
    n: '02',
    title: 'Customize Your Chatbot',
    desc: 'Set your bot\'s name, tone, and persona. Configure lead capture forms, CRM sync rules, and escalation triggers — all from a visual dashboard.',
    color: 'bg-cyan-50 text-cyan-600',
  },
  {
    n: '03',
    title: 'Embed Anywhere',
    desc: 'Copy a single line of code and paste it into your website, Webflow, Shopify, or WordPress. Go live in under 60 seconds.',
    color: 'bg-emerald-50 text-emerald-600',
  },
];

export default function HowItWorks() {
  return (
    <section className="section bg-white">
      <div className="container-lg">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="badge bg-indigo-50 text-primary mb-3">How it works</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            From zero to live chatbot in 5 minutes
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            No engineers needed. No training required. Three steps and your AI chatbot is live.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg mb-4 ${step.color}`}>
                {step.n}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

const features = [
  {
    icon: '🌐',
    title: 'Train on Any Source',
    desc: 'Website, PDF, Notion, YouTube, Confluence, Zendesk — NexaGPT ingests them all and keeps the chatbot up to date automatically.',
    href: '/features/train-on-website',
  },
  {
    icon: '🎯',
    title: 'Built-in Lead Capture',
    desc: 'Collect name, email, and phone from visitors inside the chat window. Qualify leads before they reach your sales team.',
    href: '/features/lead-generation',
  },
  {
    icon: '🔗',
    title: 'CRM Integrations',
    desc: 'Sync leads directly to HubSpot, Salesforce, Pipedrive, and 20+ CRMs. No manual export, no lost contacts.',
    href: '/features/crm-integrations',
  },
  {
    icon: '📊',
    title: 'Analytics Dashboard',
    desc: 'See what questions visitors ask, where conversations drop off, and which pages drive the most chatbot engagement.',
    href: '/features/analytics',
  },
  {
    icon: '⚡',
    title: 'Embed Anywhere',
    desc: 'One line of code. Works on any website, Webflow, Shopify, WordPress, Framer, or custom app.',
    href: '/features',
  },
  {
    icon: '🌍',
    title: 'Multi-language',
    desc: 'NexaGPT automatically detects the visitor\'s language and responds in kind — no extra setup required.',
    href: '/features',
  },
];

export default function FeatureGrid() {
  return (
    <section className="section bg-gray-50">
      <div className="container-lg">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="badge bg-indigo-50 text-primary mb-3">Everything you need</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            One platform. Every chatbot feature.
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Multi-source training, lead capture, CRM sync, and analytics — all in one affordable plan.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <Link href={f.href} className="card group block h-full">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary transition">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

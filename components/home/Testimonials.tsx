'use client';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "We switched to NexaGPT and cut our support ticket volume by 43% in the first month. The Notion integration is a game-changer — our chatbot always has the latest docs.",
    name: 'Sarah Chen',
    title: 'Head of Customer Success, Flowbase',
    avatar: 'SC',
  },
  {
    quote: "NexaGPT is hands-down the best AI chatbot builder for agencies. We white-label it for 15+ clients. The lead capture forms alone have generated over 2,000 qualified leads this quarter.",
    name: 'Marcus Reid',
    title: 'Founder, Reid Digital Agency',
    avatar: 'MR',
  },
  {
    quote: "Setup took literally 8 minutes. I pasted my Zendesk articles, customized the widget, and went live before my coffee got cold. The analytics tell me exactly which questions customers ask most.",
    name: 'Priya Nair',
    title: 'SaaS Founder, Invoicepad',
    avatar: 'PN',
  },
];

export default function Testimonials() {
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
          <span className="badge bg-indigo-50 text-primary mb-3">Customer stories</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            3,000+ teams trust NexaGPT
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="card flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-gray-700 text-sm leading-relaxed mb-6 flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-100 text-primary flex items-center justify-center text-sm font-bold">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

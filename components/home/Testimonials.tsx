'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "We switched to NexaGPT and cut our support ticket volume by 43% in the first month. The Notion integration is a game-changer — our chatbot always has the latest docs.",
    name: 'Sarah Chen',
    title: 'Head of Customer Success',
    company: 'Flowbase',
    avatar: 'https://i.pravatar.cc/80?img=25',
    featured: true,
  },
  {
    quote: "NexaGPT is the best AI chatbot builder for agencies. We white-label it for 15+ clients. The lead capture forms alone have generated over 2,000 qualified leads this quarter.",
    name: 'Marcus Reid',
    title: 'Founder',
    company: 'Reid Digital',
    avatar: 'https://i.pravatar.cc/80?img=12',
    featured: false,
  },
  {
    quote: "Setup took 8 minutes. I pasted my Zendesk articles, customized the widget, and went live before my coffee got cold.",
    name: 'Priya Nair',
    title: 'SaaS Founder',
    company: 'Invoicepad',
    avatar: 'https://i.pravatar.cc/80?img=47',
    featured: false,
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 mb-4">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [featured, ...rest] = testimonials;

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
          <p className="eyebrow mb-3">What customers say</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            Real teams, real results
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Featured testimonial — takes 3 of 5 columns */}
          <motion.div
            className="lg:col-span-3 bg-white rounded-2xl border border-gray-200 p-8 shadow-sm flex flex-col"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
          >
            <Stars />
            <svg className="w-8 h-8 text-indigo-200 mb-4" fill="currentColor" viewBox="0 0 32 32">
              <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
            </svg>
            <blockquote className="text-gray-800 text-lg leading-relaxed mb-8 flex-1">
              {featured.quote}
            </blockquote>
            <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
              <Image
                src={featured.avatar}
                alt={featured.name}
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-gray-900">{featured.name}</p>
                <p className="text-sm text-gray-500">{featured.title}, {featured.company}</p>
              </div>
            </div>
          </motion.div>

          {/* Two smaller testimonials — 2 of 5 columns */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {rest.map((t, i) => (
              <motion.div
                key={t.name}
                className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm flex flex-col flex-1"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: (i + 1) * 0.1 }}
              >
                <Stars />
                <blockquote className="text-gray-700 text-sm leading-relaxed mb-5 flex-1">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={36}
                    height={36}
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.title}, {t.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import AnimatedCursor, { Waypoint } from '@/components/common/AnimatedCursor';

const features: {
  badge: string;
  title: string;
  desc: string;
  bullets: string[];
  img: string;
  alt: string;
  badgeColor: string;
  waypoints: Waypoint[];
}[] = [
  {
    badge: 'Lead Generation',
    title: 'Capture & Qualify Leads Inside the Chat',
    desc: 'Collect name, email, and phone directly in the conversation flow. Every lead is scored, tagged, and ready to push to your CRM — no manual data entry.',
    bullets: ['Custom lead capture forms', 'Lead scoring & tagging', 'Instant CRM sync', 'Real-time notifications'],
    img: '/images/screenshots/leads.png',
    alt: 'NexaGPT leads dashboard',
    badgeColor: 'bg-orange-50 text-orange-600',
    waypoints: [
      { x: 58, y: 32, click: true  },
      { x: 28, y: 55, click: false },
      { x: 72, y: 45, click: true  },
      { x: 40, y: 22, click: false },
      { x: 65, y: 68, click: true  },
      { x: 20, y: 38, click: false },
    ],
  },
  {
    badge: 'Analytics',
    title: 'Know Exactly What Visitors Are Asking',
    desc: 'Deep analytics on every conversation — top questions, drop-off points, message volume, satisfaction scores, and which pages drive the most chatbot engagement.',
    bullets: ['Message & session analytics', 'Top questions report', 'Satisfaction tracking', 'Traffic source breakdown'],
    img: '/images/screenshots/analytics.png',
    alt: 'NexaGPT analytics dashboard',
    badgeColor: 'bg-blue-50 text-blue-600',
    waypoints: [
      { x: 42, y: 25, click: true  },
      { x: 70, y: 50, click: false },
      { x: 25, y: 60, click: true  },
      { x: 60, y: 35, click: false },
      { x: 78, y: 65, click: true  },
      { x: 35, y: 42, click: false },
    ],
  },
  {
    badge: 'Inbox',
    title: 'Review Every Conversation in One Place',
    desc: 'A full conversation inbox so your team can review AI responses, escalate to a human when needed, and respond directly to visitors — all from one unified view.',
    bullets: ['Unified conversation inbox', 'Handoff to human agents', 'Filter by status & date', 'Full message history'],
    img: '/images/screenshots/inbox.png',
    alt: 'NexaGPT conversation inbox',
    badgeColor: 'bg-purple-50 text-purple-600',
    waypoints: [
      { x: 22, y: 35, click: true  },
      { x: 65, y: 28, click: false },
      { x: 18, y: 58, click: true  },
      { x: 70, y: 55, click: false },
      { x: 30, y: 72, click: true  },
      { x: 55, y: 42, click: false },
    ],
  },
  {
    badge: 'Real-time Monitoring',
    title: 'Watch Live Sessions as They Happen',
    desc: 'See exactly who is on your website right now, what they are asking, and how long they have been chatting. Jump in live when a high-value prospect needs a human touch.',
    bullets: ['Live visitor sessions', 'Real-time message feed', 'Country & browser data', 'Active session count'],
    img: '/images/screenshots/monitoring.png',
    alt: 'NexaGPT real-time monitoring',
    badgeColor: 'bg-green-50 text-green-600',
    waypoints: [
      { x: 65, y: 30, click: true  },
      { x: 30, y: 48, click: false },
      { x: 72, y: 58, click: true  },
      { x: 22, y: 30, click: false },
      { x: 50, y: 68, click: true  },
      { x: 78, y: 42, click: false },
    ],
  },
  {
    badge: 'Integrations',
    title: 'Connect Every Tool Your Team Already Uses',
    desc: 'One-click integrations with HubSpot, Salesforce, Slack, Zapier, and 30+ tools. Leads and conversations flow into your existing stack automatically.',
    bullets: ['HubSpot & Salesforce', 'Slack notifications', 'Zapier & webhooks', '30+ CRM & marketing tools'],
    img: '/images/screenshots/integrations.png',
    alt: 'NexaGPT integrations page',
    badgeColor: 'bg-cyan-50 text-cyan-600',
    waypoints: [
      { x: 30, y: 40, click: true  },
      { x: 62, y: 35, click: false },
      { x: 48, y: 58, click: true  },
      { x: 75, y: 48, click: false },
      { x: 20, y: 62, click: true  },
      { x: 55, y: 25, click: false },
    ],
  },
];

function ScreenshotFrame({ src, alt, waypoints, delay }: { src: string; alt: string; waypoints: Waypoint[]; delay: number }) {
  return (
    <div className="rounded-xl overflow-hidden shadow-xl border border-gray-200 ring-1 ring-black/5">
      <div className="bg-gray-100 px-4 py-2.5 flex items-center gap-2 border-b border-gray-200">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <div className="flex-1 mx-3 bg-white rounded px-3 py-0.5 text-xs text-gray-400 text-center">app.nexagpt.ai</div>
      </div>
      <div className="relative">
        <Image src={src} alt={alt} width={1440} height={900} className="w-full h-auto" />
        <AnimatedCursor waypoints={waypoints} startDelay={delay} />
      </div>
    </div>
  );
}

export default function FeatureGrid() {
  return (
    <section className="section bg-white">
      <div className="container-lg">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="badge bg-indigo-50 text-primary mb-3">Features</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Every feature your chatbot needs
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Lead capture, analytics, inbox, real-time monitoring, and 30+ integrations — all in one platform.
          </p>
        </motion.div>

        <div className="space-y-24">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55 }}
            >
              <div>
                <span className={`badge mb-4 ${f.badgeColor}`}>{f.badge}</span>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-tight">{f.title}</h3>
                <p className="text-gray-500 text-base leading-relaxed mb-6">{f.desc}</p>
                <ul className="space-y-2.5">
                  {f.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-3 text-sm text-gray-700">
                      <svg className="w-5 h-5 text-primary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <ScreenshotFrame
                src={f.img}
                alt={f.alt}
                waypoints={f.waypoints}
                delay={800 + i * 200}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import AnimatedCursor, { Waypoint } from '@/components/common/AnimatedCursor';

const steps: {
  n: string;
  title: string;
  desc: string;
  stat: string;
  statLabel: string;
  color: string;
  statColor: string;
  img: string;
  alt: string;
  waypoints: Waypoint[];
}[] = [
  {
    n: '01',
    title: 'Add Your Sources',
    desc: 'Paste your website URL, upload PDFs, connect Notion or Confluence, or link a YouTube video. NexaGPT ingests and indexes everything automatically — and re-syncs when your content changes so your chatbot is never out of date.',
    stat: '12+',
    statLabel: 'source types supported — websites, PDFs, YouTube, Notion, Confluence, and more',
    color: 'bg-indigo-50 text-primary',
    statColor: 'bg-indigo-50 border-indigo-200 text-primary',
    img: '/images/screenshots/sources-website.png',
    alt: 'Adding website sources to NexaGPT',
    waypoints: [
      { x: 55, y: 22, click: true  },
      { x: 30, y: 52, click: false },
      { x: 68, y: 38, click: true  },
      { x: 20, y: 68, click: false },
      { x: 75, y: 55, click: true  },
      { x: 42, y: 30, click: false },
    ],
  },
  {
    n: '02',
    title: 'Customize Your Chatbot',
    desc: "Set your bot's name, tone, colors, and persona. Configure lead capture forms, CRM sync rules, and escalation triggers — all from a visual dashboard with live preview. No engineers, no code, no waiting.",
    stat: '100+',
    statLabel: 'CRM and app integrations including HubSpot, Salesforce, and Zapier',
    color: 'bg-violet-50 text-violet-600',
    statColor: 'bg-violet-50 border-violet-200 text-violet-600',
    img: '/images/screenshots/appearance.png',
    alt: 'Customizing the NexaGPT chatbot appearance',
    waypoints: [
      { x: 35, y: 30, click: true  },
      { x: 65, y: 45, click: false },
      { x: 25, y: 55, click: true  },
      { x: 72, y: 25, click: false },
      { x: 48, y: 65, click: true  },
      { x: 60, y: 38, click: false },
    ],
  },
  {
    n: '03',
    title: 'Embed & Go Live',
    desc: 'Copy a single line of code and paste it into your website, Webflow, Shopify, or WordPress. Your AI chatbot is live and answering visitors instantly — with zero configuration required after the initial setup.',
    stat: '< 60 sec',
    statLabel: 'from copy-paste to live chatbot answering real visitor questions',
    color: 'bg-emerald-50 text-emerald-600',
    statColor: 'bg-emerald-50 border-emerald-200 text-emerald-600',
    img: '/images/screenshots/dashboard.png',
    alt: 'NexaGPT chatbot embedded and live',
    waypoints: [
      { x: 60, y: 35, click: true  },
      { x: 25, y: 50, click: false },
      { x: 70, y: 60, click: true  },
      { x: 40, y: 22, click: false },
      { x: 55, y: 70, click: true  },
      { x: 78, y: 42, click: false },
    ],
  },
];

function ScreenshotFrame({ img, alt, waypoints, delay }: { img: string; alt: string; waypoints: Waypoint[]; delay: number }) {
  return (
    <div className="rounded-xl overflow-hidden shadow-xl border border-gray-200 ring-1 ring-black/5">
      <div className="bg-gray-100 px-4 py-2.5 flex items-center gap-2 border-b border-gray-200">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <div className="flex-1 mx-3 bg-white rounded px-3 py-0.5 text-xs text-gray-400 text-center">app.nexagpt.ai</div>
      </div>
      <div className="relative">
        <Image src={img} alt={alt} width={1440} height={900} className="w-full h-auto" />
        <AnimatedCursor waypoints={waypoints} startDelay={delay} />
      </div>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section className="section bg-gray-50">
      <div className="container-lg">
        <motion.div
          className="text-center mb-16"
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
            No engineers needed. Three steps and your AI chatbot is answering visitors.
          </p>
        </motion.div>

        <div className="space-y-20">
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55 }}
            >
              <div>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-extrabold text-xl mb-5 ${step.color}`}>
                  {step.n}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-500 text-base leading-relaxed mb-5">{step.desc}</p>
                <div className={`inline-flex items-baseline gap-2 rounded-xl border px-4 py-3 ${step.statColor}`}>
                  <span className="text-2xl font-extrabold leading-none">{step.stat}</span>
                  <span className="text-sm font-medium leading-snug max-w-[220px]">{step.statLabel}</span>
                </div>
              </div>

              <ScreenshotFrame
                img={step.img}
                alt={step.alt}
                waypoints={step.waypoints}
                delay={1200 + i * 400}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

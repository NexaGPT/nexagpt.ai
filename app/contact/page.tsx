import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'Contact NexaGPT — Get Help or Talk to Sales',
  description: 'Contact NexaGPT support, sales, or partnerships. Get help building your AI chatbot, book a demo, or ask about enterprise pricing.',
  alternates: { canonical: 'https://nexagpt.ai/contact' },
};

const channels = [
  {
    icon: '💬',
    title: 'Live chat support',
    desc: 'Chat with our team in real-time. Average response time: 2 minutes.',
    action: 'Start a chat',
    href: '/sign-up',
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    icon: '📅',
    title: 'Book a demo',
    desc: 'See NexaGPT in action. 30-minute session with a product expert.',
    action: 'Book now',
    href: '/book-a-demo',
    color: 'bg-cyan-50 text-cyan-600',
  },
  {
    icon: '📧',
    title: 'Email us',
    desc: 'Send us a message and we\'ll get back to you within one business day.',
    action: 'hello@nexagpt.ai',
    href: 'mailto:hello@nexagpt.ai',
    color: 'bg-emerald-50 text-emerald-600',
  },
];

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: 'https://nexagpt.ai' },
              { name: 'Contact', url: 'https://nexagpt.ai/contact' },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="section bg-white text-center">
        <div className="container-lg max-w-3xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Contact</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            We&rsquo;re here to help
          </h1>
          <p className="text-xl text-gray-500">
            Whether you&rsquo;re a new customer, an existing user, or interested in enterprise pricing — our team is ready.
          </p>
        </div>
      </section>

      {/* Channels */}
      <section className="pb-16 px-4">
        <div className="container-lg max-w-4xl">
          <div className="grid sm:grid-cols-3 gap-6 mb-16">
            {channels.map((c) => (
              <div key={c.title} className="card text-center flex flex-col items-center">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4 ${c.color}`}>
                  {c.icon}
                </div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">{c.title}</h2>
                <p className="text-gray-500 text-sm mb-4 flex-1">{c.desc}</p>
                <Link href={c.href} className="text-primary font-semibold text-sm hover:underline">
                  {c.action} →
                </Link>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Send us a message</h2>
              <p className="text-gray-500 mb-8">
                Fill out the form and a member of our team will reply within one business day.
              </p>
              <div className="space-y-2 text-sm text-gray-500">
                <p className="flex items-center gap-2">
                  <span className="text-emerald-500">✓</span> Sales &amp; enterprise pricing
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-emerald-500">✓</span> Technical support
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-emerald-500">✓</span> Partnerships &amp; integrations
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-emerald-500">✓</span> Billing &amp; account questions
                </p>
              </div>
            </div>

            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First name</label>
                  <input
                    type="text"
                    placeholder="Jane"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last name</label>
                  <input
                    type="text"
                    placeholder="Smith"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Work email</label>
                <input
                  type="email"
                  placeholder="jane@company.com"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-gray-700">
                  <option>Sales &amp; pricing</option>
                  <option>Technical support</option>
                  <option>Partnership inquiry</option>
                  <option>Billing question</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  rows={5}
                  placeholder="Tell us how we can help..."
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                />
              </div>
              <button type="submit" className="btn-primary w-full py-3 text-base">
                Send message →
              </button>
              <p className="text-xs text-gray-400 text-center">
                We usually reply within 1 business day.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

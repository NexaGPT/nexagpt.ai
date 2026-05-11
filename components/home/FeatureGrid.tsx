import Link from 'next/link';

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
        <div className="text-center mb-14">
          <span className="badge bg-indigo-50 text-primary mb-3">Everything you need</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            One platform. Every chatbot feature.
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            NexaGPT packs everything SiteGPT charges extra for into a single, affordable plan.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <Link key={f.title} href={f.href} className="card group">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary transition">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

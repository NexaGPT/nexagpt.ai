import type { Metadata } from 'next';
import { breadcrumbSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'NexaGPT Changelog — Product Updates & New Features',
  description: 'See the latest NexaGPT product updates, new features, bug fixes, and improvements. Updated regularly by the NexaGPT team.',
  alternates: { canonical: 'https://nexagpt.ai/changelog' },
};

const updates = [
  {
    version: 'v2.4.0',
    date: 'May 20, 2026',
    badge: 'New feature',
    badgeColor: 'bg-emerald-100 text-emerald-700',
    title: 'WhatsApp Integration',
    items: [
      'Connect your NexaGPT chatbot directly to WhatsApp Business',
      'Answer customer questions 24/7 via WhatsApp with your trained AI',
      'All WhatsApp leads sync to your CRM automatically',
    ],
  },
  {
    version: 'v2.3.0',
    date: 'May 8, 2026',
    badge: 'New feature',
    badgeColor: 'bg-emerald-100 text-emerald-700',
    title: 'Real-Time Monitoring Dashboard',
    items: [
      'Watch live visitor sessions as they happen',
      'See real-time message feed, country, and browser data',
      'Jump into active conversations from the monitoring view',
      'Active session counter with live updates via WebSocket',
    ],
  },
  {
    version: 'v2.2.0',
    date: 'April 22, 2026',
    badge: 'Improvement',
    badgeColor: 'bg-blue-100 text-blue-700',
    title: 'Sitemap XML Source Support',
    items: [
      'Import pages directly from sitemap.xml files',
      'Automatically discover all pages to train on from a single URL',
      'Sitemap pages re-crawled on your configured refresh schedule',
    ],
  },
  {
    version: 'v2.1.0',
    date: 'April 10, 2026',
    badge: 'New feature',
    badgeColor: 'bg-emerald-100 text-emerald-700',
    title: 'Webhooks & API Key Scopes',
    items: [
      '11 new webhook events: chatbot.trained, lead.created, conversation.ended, and more',
      'API keys now support granular scopes (read, write, admin)',
      'Webhook delivery logs with retry status visible in the dashboard',
    ],
  },
  {
    version: 'v2.0.0',
    date: 'March 25, 2026',
    badge: 'Major release',
    badgeColor: 'bg-indigo-100 text-indigo-700',
    title: 'White-Label & Reseller Mode',
    items: [
      'Create child organizations with your own branding, logo, and custom domain',
      'Reseller mode: manage multiple client organizations from one dashboard',
      'Custom CSS support for full widget appearance control',
      'White-label remove all NexaGPT branding from client-facing interfaces',
    ],
  },
  {
    version: 'v1.9.0',
    date: 'March 12, 2026',
    badge: 'New feature',
    badgeColor: 'bg-emerald-100 text-emerald-700',
    title: 'Team Management & Role-Based Permissions',
    items: [
      'Invite team members with OWNER, ADMIN, or MEMBER roles',
      'Granular page-level permissions for MEMBER accounts',
      'Invitation email flow with expiring invite tokens',
    ],
  },
  {
    version: 'v1.8.0',
    date: 'February 28, 2026',
    badge: 'Improvement',
    badgeColor: 'bg-blue-100 text-blue-700',
    title: 'Topics Analysis',
    items: [
      'Automatic topic clustering of all chatbot conversations',
      'See the top themes visitors ask about each week',
      'Identify content gaps where your chatbot needs more training',
    ],
  },
];

export default function ChangelogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: 'https://nexagpt.ai' },
              { name: 'Changelog', url: 'https://nexagpt.ai/changelog' },
            ])
          ),
        }}
      />

      <section className="section bg-white text-center">
        <div className="container-lg max-w-3xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Changelog</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            What&rsquo;s new in NexaGPT
          </h1>
          <p className="text-xl text-gray-500">
            Every new feature, improvement, and fix — shipped regularly by our team.
          </p>
        </div>
      </section>

      <section className="pb-20 px-4">
        <div className="container-lg max-w-3xl">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200 hidden sm:block" />

            <div className="space-y-10">
              {updates.map((u) => (
                <div key={u.version} className="relative sm:pl-12">
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-2 w-8 h-8 rounded-full bg-white border-2 border-primary flex items-center justify-center hidden sm:flex">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>

                  <div className="card">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className={`badge text-xs ${u.badgeColor}`}>{u.badge}</span>
                      <span className="font-mono text-xs text-gray-400">{u.version}</span>
                      <span className="text-xs text-gray-400">·</span>
                      <span className="text-xs text-gray-400">{u.date}</span>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-4">{u.title}</h2>
                    <ul className="space-y-2">
                      {u.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                          <svg className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

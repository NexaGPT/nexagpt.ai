'use client';
import { useState } from 'react';

const faqs = [
  {
    q: 'What is NexaGPT?',
    a: 'NexaGPT is an AI chatbot builder that lets you train a custom chatbot on your website, PDFs, Notion docs, YouTube videos, Confluence, and Zendesk — then embed it anywhere. It includes lead generation, CRM integrations, and analytics. No code required.',
  },
  {
    q: 'How is NexaGPT different from SiteGPT?',
    a: 'NexaGPT supports more training sources (Notion, YouTube, Confluence, Zendesk), includes built-in lead capture forms, and offers native CRM integrations — features SiteGPT charges extra for or does not offer. NexaGPT is also significantly more affordable.',
  },
  {
    q: 'Is NexaGPT really free to try?',
    a: 'Yes. NexaGPT offers a 14-day free trial with no credit card required. You get full access to all Pro features during the trial period.',
  },
  {
    q: 'What sources can I train my chatbot on?',
    a: 'NexaGPT can train on website URLs, PDF documents, Notion workspaces, YouTube videos, Confluence spaces, and Zendesk help center articles. You can combine multiple sources for a single chatbot.',
  },
  {
    q: 'How long does it take to set up NexaGPT?',
    a: 'Most users are live within 5–10 minutes. You add your sources, customize the chatbot appearance and persona, then copy-paste a single embed code into your website.',
  },
];

export default function HomeFAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section bg-white">
      <div className="container-lg max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Frequently asked questions</h2>
          <p className="text-gray-500">Everything you need to know about NexaGPT.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
              <button
                className="w-full flex items-center justify-between p-5 text-left font-semibold text-gray-900 hover:bg-gray-50 transition"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                {faq.q}
                <svg
                  className={`w-5 h-5 text-gray-400 shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { articleSchema, breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'Chatbot for Lead Generation: Complete Guide (2026)',
  description: 'Learn how to use an AI chatbot to capture and qualify leads 24/7. Setup guide, best practices, and tool comparison. Free trial with NexaGPT.',
  alternates: { canonical: 'https://nexagpt.ai/blog/chatbot-for-lead-generation' },
};

const steps = [
  {
    name: 'Set up your AI chatbot and train it on your content',
    text: 'Create a NexaGPT account and train it on your website, product pages, and pricing. A chatbot that answers product questions accurately builds the trust that converts a visitor into a lead. Generic chatbots that can\'t answer real questions destroy conversion � start with accurate knowledge.',
  },
  {
    name: 'Configure your lead capture form',
    text: 'In NexaGPT\'s lead capture settings, choose which fields to collect: name, email, phone, company size, or custom fields. Set the trigger � after the first message, after a specific question, or after showing pricing. Keep it to 2�3 fields; every additional field reduces completion rate.',
  },
  {
    name: 'Write your qualification questions',
    text: 'Add 1�2 qualifying questions before or after the lead form: "What are you trying to solve?" or "What\'s your team size?" These are stored with the lead record and sync to your CRM as custom properties � letting your sales team prioritize high-fit leads automatically.',
  },
  {
    name: 'Connect your CRM',
    text: 'Go to NexaGPT Integrations and connect HubSpot, Salesforce, Pipedrive, Zoho, or ActiveCampaign. Every captured lead syncs automatically � name, email, conversation transcript, and qualification answers. No manual CSV exports, no lag between capture and follow-up.',
  },
  {
    name: 'Set up lead notifications',
    text: 'Enable Slack or email notifications so your sales team is alerted the moment a high-quality lead is captured. Configure notification rules by qualification answer (e.g. only notify for "50+ employees") to avoid alert fatigue and focus rep attention on the best leads.',
  },
];

const faqs = [
  { q: 'Can a chatbot generate leads?', a: 'Yes. AI chatbots are one of the most effective lead generation tools in 2026 because they\'re available 24/7 and engage every visitor � not just the ones who arrive during business hours or fill out a contact form. NexaGPT customers typically capture 2�4x more leads from existing traffic by replacing passive contact forms with an active chatbot that starts conversations.' },
  { q: 'What is the best chatbot for lead generation?', a: 'NexaGPT is the best chatbot for lead generation in 2026. It combines AI-trained responses (so it can answer product questions that build trust) with built-in lead capture forms and direct CRM sync to HubSpot, Salesforce, Pipedrive, Zoho, and ActiveCampaign. Most chatbots do one or the other � NexaGPT does both in one platform.' },
  { q: 'How do chatbots qualify leads?', a: 'AI chatbots qualify leads by asking 1�2 short questions before or after capturing contact details � company size, use case, budget range, or timeline. NexaGPT stores qualification answers alongside each lead record and syncs them to your CRM as custom properties, so your sales team can filter and prioritize leads by fit without manual review.' },
  { q: 'Does NexaGPT have lead capture?', a: 'Yes. NexaGPT has built-in lead capture forms that can be triggered at any point in a conversation. You can collect name, email, phone, company, and custom fields. All leads sync automatically to HubSpot, Salesforce, Pipedrive, Zoho, ActiveCampaign, or Zapier. You can also receive real-time Slack or email notifications when a qualified lead is captured.' },
  { q: 'When should a chatbot ask for contact information?', a: 'The best time to ask for contact information is after providing value � once the visitor has asked a question and received a useful answer. Asking for an email before answering anything has very low conversion. NexaGPT lets you trigger the lead form after the first exchange, after a specific question is asked, or when a visitor expresses buying intent (e.g. "What are your pricing plans?").' },
];

export default function ChatbotForLeadGenerationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ title: 'Chatbot for Lead Generation: Complete Guide (2026)', description: 'Learn how to use an AI chatbot to capture and qualify leads 24/7.', url: 'https://nexagpt.ai/blog/chatbot-for-lead-generation', datePublished: '2026-12-01' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Chatbot for Lead Generation: Complete Guide (2026)', description: 'Learn how to use an AI chatbot to capture and qualify leads 24/7. Setup guide, best practices, and tool comparison.', url: 'https://nexagpt.ai/blog/chatbot-for-lead-generation' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Blog', url: 'https://nexagpt.ai/blog' }, { name: 'Chatbot for Lead Generation', url: 'https://nexagpt.ai/blog/chatbot-for-lead-generation' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema({ name: 'How to Set Up a Lead Generation Chatbot', description: 'A 5-step guide to capturing and qualifying leads automatically using an AI chatbot.', steps })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <article className="section bg-white">
        <div className="container-lg max-w-3xl">

          <nav className="text-sm text-gray-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-gray-600">Chatbot for lead generation</span>
          </nav>

          <p className="eyebrow mb-4">Lead Generation</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            Chatbot for lead generation: complete guide (2026)
          </h1>
          <p className="text-gray-400 text-sm mb-8">Updated December 2026 � 8 min read</p>

          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Most websites convert 1�3% of visitors into leads. A well-configured AI chatbot can double or triple that � by engaging every visitor 24/7, answering product questions that build buying confidence, and capturing contact details before they leave. Here is how to set one up correctly.
          </p>

          {/* How chatbots capture leads */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3">How chatbots capture leads</h2>
          <p className="text-gray-500 mb-4">
            A contact form is passive � it waits for a visitor to decide to reach out. A chatbot is active � it starts conversations, answers questions, and asks for contact details at the moment of highest intent, right after providing value.
          </p>
          <p className="text-gray-500 mb-10">
            The key difference with an AI chatbot vs a scripted bot: NexaGPT trains on your actual product content, so it can answer real questions like "Does your product integrate with Salesforce?" or "What happens after the trial ends?" Visitors who get accurate answers convert. Visitors who get "I don't understand your question" close the tab.
          </p>

          {/* Why 24/7 matters */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Why 24/7 lead capture matters</h2>
          <p className="text-gray-500 mb-4">
            Research consistently shows that 40�60% of website traffic arrives outside business hours. Live chat misses every one of those visitors. A contact form captures maybe 1�2% of them. An AI chatbot engages all of them � answering questions at midnight, capturing email addresses on weekends, qualifying enterprise prospects at 6 AM.
          </p>
          <p className="text-gray-500 mb-10">
            NexaGPT customers routinely find that 30�40% of their captured leads come from outside business hours. Those leads would have been invisible without a 24/7 chatbot.
          </p>

          {/* Setup steps */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to set up a lead generation chatbot: 5 steps</h2>
          <div className="space-y-5 mb-12">
            {steps.map((step, i) => (
              <div key={step.name} className="flex gap-4 p-5 rounded-xl border border-gray-200">
                <span className="w-8 h-8 rounded-lg bg-indigo-100 text-primary font-bold text-sm flex items-center justify-center shrink-0">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{step.name}</h3>
                  <p className="text-gray-500 text-sm">{step.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Best questions */}
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Best questions to include in a lead capture chatbot</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {[
              { label: 'Opener', q: '"Hi! What brings you here today?"', why: 'Low-friction start. Segments intent before asking for contact info.' },
              { label: 'Qualifier', q: '"What\'s your team size?"', why: 'Separates SMB from enterprise leads for sales routing.' },
              { label: 'Use case', q: '"What are you trying to solve?"', why: 'Open-ended. Surfaces pain point for personalized follow-up.' },
              { label: 'Timeline', q: '"Are you evaluating tools now or exploring?"', why: 'Identifies active buyers vs. researchers.' },
              { label: 'Lead capture', q: '"What\'s the best email to send this to?"', why: 'Softer ask than "Enter your email" � higher completion rate.' },
              { label: 'Handoff', q: '"Want me to have a human follow up?"', why: 'Explicit consent. High-quality signal for sales prioritization.' },
            ].map((item) => (
              <div key={item.label} className="p-4 rounded-xl border border-gray-200">
                <p className="text-xs font-semibold text-primary mb-1 uppercase tracking-wide">{item.label}</p>
                <p className="text-gray-900 text-sm font-medium mb-1">{item.q}</p>
                <p className="text-gray-400 text-xs">{item.why}</p>
              </div>
            ))}
          </div>

          {/* CRM sync */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Syncing leads to your CRM automatically</h2>
          <p className="text-gray-500 mb-4">
            Every lead captured by NexaGPT syncs to your CRM in real time � including the full conversation transcript, qualification answers, and timestamp. Supported CRMs:
          </p>
          <div className="flex flex-wrap gap-2 mb-10">
            {['HubSpot', 'Salesforce', 'Pipedrive', 'Zoho CRM', 'ActiveCampaign', 'Zapier (any CRM)'].map((crm) => (
              <span key={crm} className="px-3 py-1 rounded-full bg-indigo-50 text-primary text-sm font-medium">{crm}</span>
            ))}
          </div>

          {/* Measuring lead quality */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Measuring lead quality from your chatbot</h2>
          <p className="text-gray-500 mb-3">Track these metrics monthly to optimize your lead generation chatbot:</p>
          <ul className="list-disc pl-6 text-gray-500 text-sm mb-10 space-y-2">
            <li><strong className="text-gray-700">Lead capture rate</strong> � % of chatbot conversations that result in a captured lead (benchmark: 15�25%)</li>
            <li><strong className="text-gray-700">Lead-to-MQL rate</strong> � % of chatbot leads that meet your marketing qualified lead criteria</li>
            <li><strong className="text-gray-700">Chatbot-sourced pipeline</strong> � total deal value from leads first captured by chatbot</li>
            <li><strong className="text-gray-700">Response rate on outreach</strong> � chatbot leads who engaged in conversation tend to respond better to follow-up than cold form fills</li>
          </ul>

          {/* CTA */}
          <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-8 mb-12 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Start capturing leads 24/7 � free for 14 days</h3>
            <p className="text-gray-500 mb-5">Lead capture, CRM sync, qualification questions � all included. No credit card.</p>
            <Link href="/sign-up" className="btn-primary px-6 py-3 rounded-xl font-semibold text-white bg-primary hover:bg-indigo-700 transition inline-block">
              Try NexaGPT free ?
            </Link>
          </div>

          {/* FAQ */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently asked questions</h2>
          <div className="space-y-5 mb-10">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3>
                <p className="text-gray-500 text-sm">{f.a}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-gray-500 pt-6 border-t border-gray-100">
            <span>Related:</span>
            <Link href="/features/lead-generation" className="text-primary underline underline-offset-2">Lead generation features ?</Link>
            <Link href="/features/crm-integrations" className="text-primary underline underline-offset-2">CRM integrations ?</Link>
            <Link href="/blog/chatbot-vs-live-chat" className="text-primary underline underline-offset-2">Chatbot vs live chat ?</Link>
          </div>

        </div>
      </article>
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Multi-Language AI Chatbot — Support Visitors in 15+ Languages | NexaGPT',
  description: 'NexaGPT supports 15+ languages including English, Spanish, French, German, Hindi, Arabic, and Japanese. Auto-detect visitor language and respond naturally.',
  alternates: { canonical: 'https://nexagpt.ai/features/multi-language' },
};

const languages = [
  'English', 'Spanish', 'French', 'German', 'Portuguese', 'Italian',
  'Dutch', 'Hindi', 'Arabic', 'Japanese', 'Chinese (Simplified)', 'Korean',
  'Turkish', 'Polish', 'Russian',
];

const faqs = [
  { q: 'How does NexaGPT auto-detect the visitor\'s language?', a: 'NexaGPT detects the visitor\'s browser language and the language of their first message, then responds in the same language automatically — no setup required.' },
  { q: 'Do I need to train my chatbot in every language?', a: 'No. You can train your chatbot in English (or any language), and NexaGPT will answer questions in the visitor\'s language using its multilingual AI model. Your source content can be in one language.' },
  { q: 'Can I set a default language for my chatbot?', a: 'Yes. In Settings → Localization you can set a default language for the widget UI (the initial greeting, placeholder text) while still allowing the AI to respond in any language.' },
  { q: 'Are all 15+ languages equally accurate?', a: 'Response quality is excellent for English, Spanish, French, German, Portuguese, and Italian. Other languages like Hindi, Arabic, and Japanese are well-supported but may have slightly lower accuracy on very domain-specific queries.' },
];

export default function MultiLanguagePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Multi-Language AI Chatbot — NexaGPT', description: 'Build AI chatbots that respond in 15+ languages. Auto-detect visitor language. No extra training needed.', url: 'https://nexagpt.ai/features/multi-language' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Features', url: 'https://nexagpt.ai/features' }, { name: 'Multi-Language', url: 'https://nexagpt.ai/features/multi-language' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      {/* Hero */}
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-cyan-50 text-cyan-600 mb-4">Multi-Language</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
            Your AI chatbot speaks every visitor&rsquo;s language
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-4">
            NexaGPT automatically detects the language your visitor is writing in and responds naturally — no separate chatbots, no extra training, no configuration needed.
          </p>
          <p className="text-gray-500 mb-10">
            Train your chatbot once in English (or any language) and support visitors in 15+ languages automatically. Ideal for global brands, international SaaS companies, and e-commerce stores with worldwide customers.
          </p>
          <div className="flex gap-4 mb-12">
            <Link href="/sign-up" className="btn-primary text-base px-8 py-3.5">Start free trial</Link>
            <Link href="/book-a-demo" className="btn-secondary text-base px-8 py-3.5">Book a demo</Link>
          </div>

          {/* Language grid */}
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-5 text-center">15+ supported languages</p>
            <div className="flex flex-wrap gap-3 justify-center">
              {languages.map((lang) => (
                <span key={lang} className="badge bg-white border border-gray-200 text-gray-700 text-sm px-4 py-2 shadow-sm">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section bg-gray-50">
        <div className="container-lg max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">How multi-language works</h2>
          <div className="space-y-4">
            {[
              { n: '1', t: 'Visitor types in their language', b: 'A visitor from France types a question in French. NexaGPT detects the language from the message content.' },
              { n: '2', t: 'AI understands across languages', b: 'NexaGPT\'s multilingual AI model understands the question regardless of what language your training content is in.' },
              { n: '3', t: 'Chatbot responds in French', b: 'The answer is generated in French — naturally phrased, not machine-translated — using the knowledge from your training sources.' },
            ].map((s) => (
              <div key={s.n} className="flex gap-4 p-5 rounded-xl bg-white border border-gray-200">
                <span className="w-8 h-8 rounded-lg bg-cyan-100 text-cyan-600 font-bold text-sm flex items-center justify-center shrink-0">{s.n}</span>
                <div><h3 className="font-semibold text-gray-900 mb-1">{s.t}</h3><p className="text-gray-500 text-sm">{s.b}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: '🌍', t: 'One chatbot, every market', b: 'No need to create separate chatbots for different countries. One NexaGPT chatbot serves your global audience.' },
              { icon: '⚡', t: 'No translation lag', b: 'Responses are generated natively in the target language — not translated after the fact — so they read naturally.' },
              { icon: '⚙️', t: 'Zero extra setup', b: 'Multi-language is enabled by default. You don\'t need to do anything special — just train your chatbot as normal.' },
            ].map((b) => (
              <div key={b.t} className="card text-center">
                <div className="text-3xl mb-3">{b.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{b.t}</h3>
                <p className="text-gray-500 text-sm">{b.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-gray-50">
        <div className="container-lg max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">FAQ: Multi-language chatbot</h2>
          <div className="space-y-5">
            {faqs.map((f) => (
              <div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner heading="Serve your global visitors in their own language" sub="15+ languages. Auto-detect. No extra training. 14-day free trial." />
    </>
  );
}

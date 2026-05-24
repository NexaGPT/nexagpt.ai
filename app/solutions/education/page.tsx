import type { Metadata } from 'next';
import { breadcrumbSchema, faqSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'AI Chatbot for Education — Student Support, Course FAQs | NexaGPT',
  description: 'NexaGPT helps universities, online course platforms, and bootcamps answer student questions 24/7. Train on course content, syllabi, and FAQs instantly.',
  alternates: { canonical: 'https://nexagpt.ai/solutions/education' },
};

const faqs = [
  { q: 'How do universities use NexaGPT?', a: 'Universities use NexaGPT to answer prospective student questions (admissions, programs, fees), current student FAQs (enrollment, schedules, deadlines), and to provide 24/7 support for online learners.' },
  { q: 'Can I train NexaGPT on course materials?', a: 'Yes. Upload course syllabi, reading materials, and FAQs as PDFs. You can also connect your LMS help docs or Notion knowledge base. The chatbot then answers student questions from that content.' },
  { q: 'Can NexaGPT handle multiple departments or courses?', a: 'Yes. Create a separate NexaGPT chatbot for each department or course, each trained on its own content. The Pro plan supports 5 chatbots and Business supports unlimited.' },
];

export default function EducationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Solutions', url: 'https://nexagpt.ai/solutions/customer-support' }, { name: 'Education', url: 'https://nexagpt.ai/solutions/education' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-blue-50 text-blue-600 mb-4">Education</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
            AI Chatbot for Educational Institutions
          </h1>
          <p className="text-xl text-gray-600 mb-10">
            Help students find answers instantly — admissions info, course FAQs, enrollment deadlines, and support resources — trained on your own content. No generic responses. No ticket backlogs.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '🎓', t: '24/7 student support', b: 'Answer enrollment questions, course details, and deadline reminders around the clock without waiting for office hours.' },
              { icon: '📚', t: 'Train on course content', b: 'Upload syllabi, course guides, and FAQs as PDFs. The chatbot answers from your actual content — accurately.' },
              { icon: '🌍', t: 'Multi-language support', b: 'International students get answers in their own language automatically. 15+ languages supported with zero extra setup.' },
            ].map((f) => (
              <div key={f.t} className="card">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2>
                <p className="text-gray-500 text-sm">{f.b}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {[
              { t: 'Universities & colleges', b: 'Admissions, program info, fee structures, campus resources — all indexed from your existing website and PDFs.' },
              { t: 'Online course platforms', b: 'Help learners find the right course, answer pre-purchase questions, and provide 24/7 support to enrolled students.' },
              { t: 'Coding bootcamps', b: 'Automate answers to application, curriculum, and career placement questions so your team can focus on teaching.' },
              { t: 'K-12 schools', b: 'Give parents instant answers about enrollment, school events, and policies without email or phone queues.' },
            ].map((u) => (
              <div key={u.t} className="card">
                <h3 className="font-semibold text-gray-900 mb-2">{u.t}</h3>
                <p className="text-gray-500 text-sm">{u.b}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">
            {faqs.map((f) => (
              <div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner heading="Give students instant answers 24/7" sub="Train on your course content. No code. 14-day free trial." />
    </>
  );
}

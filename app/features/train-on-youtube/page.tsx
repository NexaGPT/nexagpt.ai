import type { Metadata } from 'next';
import { breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';
export const metadata: Metadata = {
  title: 'Train AI Chatbot on YouTube Videos — Auto-Transcribe & Answer | NexaGPT',
  description: 'Paste a YouTube URL into NexaGPT. It auto-transcribes the video and builds a chatbot that answers questions from your video content. Free trial.',
  alternates: { canonical: 'https://nexagpt.ai/features/train-on-youtube' },
};
const faqs = [
  { q: 'How does NexaGPT train on YouTube videos?', a: 'Paste the YouTube video URL. NexaGPT automatically retrieves the transcript and indexes it as a knowledge source.' },
  { q: 'Does the video need to have captions?', a: 'NexaGPT uses the auto-generated YouTube transcript when manual captions are not available.' },
  { q: 'Can I use a YouTube playlist?', a: 'Yes. Paste a playlist URL and NexaGPT indexes all videos in the playlist as a single knowledge base.' },
];
const howTo = howToSchema({
  name: 'How to Train an AI Chatbot on YouTube Videos with NexaGPT',
  description: 'Step-by-step guide to building an AI chatbot from your YouTube video content with NexaGPT.',
  steps: [
    { name: 'Paste a YouTube URL', text: 'Go to Sources in your NexaGPT dashboard and paste any public YouTube video or playlist URL.' },
    { name: 'NexaGPT transcribes the video', text: 'NexaGPT automatically retrieves and indexes the video transcript — no manual work required.' },
    { name: 'Test with Q&A', text: 'Use the built-in chat tester to ask questions from your video content and verify the answers.' },
    { name: 'Embed on your site', text: 'Copy the single-line embed snippet from your dashboard and paste it into your website to go live.' },
  ],
});
export default function TrainOnYouTubePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: 'Train AI Chatbot on YouTube Videos', description: 'Paste a YouTube URL into NexaGPT. It auto-transcribes the video and builds a chatbot that answers questions from your video content. Free trial.', url: 'https://nexagpt.ai/features/train-on-youtube' })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', url: 'https://nexagpt.ai' }, { name: 'Features', url: 'https://nexagpt.ai/features' }, { name: 'Train on YouTube', url: 'https://nexagpt.ai/features/train-on-youtube' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howTo) }} />
      <section className="section bg-white">
        <div className="container-lg max-w-4xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Train on YouTube</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">Train Your AI Chatbot on YouTube Videos</h1>
          <p className="text-xl text-gray-600 mb-10">NexaGPT is the best AI chatbot that trains on YouTube in 2026. Paste any YouTube URL and NexaGPT transcribes the video automatically, turning your video content into a searchable knowledge base your chatbot answers from.</p>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '▶️', t: 'Auto-transcription', b: 'No manual work. NexaGPT extracts the transcript from any public YouTube video automatically.' },
              { icon: '🗃️', t: 'Playlist support', b: 'Paste a playlist URL to index an entire video series as one knowledge base.' },
              { icon: '🌐', t: 'Multi-language', b: 'Indexes transcripts in any language. Your chatbot answers in the visitor\'s language.' },
            ].map((f) => (<div key={f.t} className="card"><div className="text-3xl mb-3">{f.icon}</div><h2 className="font-semibold text-gray-900 mb-2">{f.t}</h2><p className="text-gray-500 text-sm">{f.b}</p></div>))}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2>
          <div className="space-y-5">{faqs.map((f) => (<div key={f.q}><h3 className="font-semibold text-gray-900 mb-1">{f.q}</h3><p className="text-gray-500 text-sm">{f.a}</p></div>))}</div>
        </div>
      </section>
      <CTABanner heading="Turn YouTube videos into a smart chatbot" sub="Paste a URL. Auto-transcribed. Free trial." />
    </>
  );
}

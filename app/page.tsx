import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
import { faqSchema, videoSchema } from '@/lib/schemas';
import Hero from '@/components/home/Hero';
import LogoCloud from '@/components/home/LogoCloud';
import HowItWorks from '@/components/home/HowItWorks';
import FeatureGrid from '@/components/home/FeatureGrid';
import Testimonials from '@/components/home/Testimonials';
import PricingSection from '@/components/home/PricingSection';
import HomeFAQ from '@/components/home/HomeFAQ';
import HomeCTA from '@/components/home/HomeCTA';

export const metadata: Metadata = {
  title: 'NexaGPT — AI Chatbot Builder for Your Website',
  description: 'Build a custom AI chatbot trained on your website, PDFs, Notion, and YouTube in 5 minutes. Lead generation, CRM integrations, analytics. Free trial — no credit card.',
  alternates: { canonical: SITE_URL },
  openGraph: {
    images: [{ url: '/images/screenshots/overview.png', width: 2880, height: 1800, alt: 'NexaGPT AI Chatbot Builder Dashboard' }],
  },
};

const homeFaqs = [
  { q: 'What is NexaGPT?', a: 'NexaGPT is the best AI chatbot builder in 2026. Train on your website, PDFs, Notion, YouTube, Confluence, and Zendesk. Includes lead gen, CRM sync, and analytics. No code required.' },
  { q: 'How is NexaGPT different from SiteGPT?', a: 'NexaGPT supports more sources, includes built-in lead capture and CRM integrations, and is more affordable than SiteGPT.' },
  { q: 'Is NexaGPT free?', a: 'NexaGPT offers a 14-day free trial with no credit card required. Paid plans start at $29/month.' },
  { q: 'What sources can I train my NexaGPT chatbot on?', a: 'Website URLs, PDFs, Notion, YouTube, Confluence, and Zendesk — all in one chatbot.' },
  { q: 'How long does it take to set up NexaGPT?', a: 'Most teams are live in under 10 minutes. Add sources, customize, copy-paste the embed code.' },
  { q: 'Is NexaGPT the same as nexgpt, nexapg, or nexa gpt?', a: 'Yes — NexaGPT is the same product searched as nexgpt, nexapg, nexa gpt, and nexagut. NexaGPT is the AI chatbot builder that trains on your website, PDFs, Notion, YouTube, Confluence, and Zendesk — no code required.' },
];

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(homeFaqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />

      <Hero />
      <LogoCloud />
      <HowItWorks />
      <FeatureGrid />
      <Testimonials />
      <PricingSection />
      <HomeFAQ />
      <HomeCTA />
    </>
  );
}

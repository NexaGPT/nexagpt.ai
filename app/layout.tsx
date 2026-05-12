import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { organizationSchema, softwareSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  metadataBase: new URL('https://nexagpt.ai'),
  title: { default: 'NexaGPT — AI Chatbot Builder for Your Website', template: '%s | NexaGPT' },
  description: 'Build a custom AI chatbot trained on your website, PDFs, Notion, and YouTube in 5 minutes. Lead generation, CRM integrations, analytics. Free trial — no credit card.',
  keywords: ['ai chatbot builder', 'custom chatbot', 'train chatbot on website', 'sitegpt alternative', 'nexagpt'],
  authors: [{ name: 'NexaGPT' }],
  creator: 'NexaGPT',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nexagpt.ai',
    siteName: 'NexaGPT',
    title: 'NexaGPT — AI Chatbot Builder for Your Website',
    description: 'Build a custom AI chatbot trained on your website, PDFs, Notion, and YouTube in 5 minutes. Free trial.',
    images: [{ url: '/images/og-home.png', width: 1200, height: 630, alt: 'NexaGPT AI Chatbot Builder' }],
  },
  twitter: { card: 'summary_large_image', site: '@nexagpt', creator: '@nexagpt' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

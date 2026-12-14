import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CookieConsent from '@/components/common/CookieConsent';
import AnnouncementBanner from '@/components/common/AnnouncementBanner';
import { organizationSchema, softwareSchema, websiteSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'NexaGPT — AI Chatbot Builder for Your Website', template: '%s | NexaGPT' },
  description: 'Build a custom AI chatbot trained on your website, PDFs, Notion, and YouTube in 5 minutes. Lead generation, CRM integrations, analytics. Free trial — no credit card.',
  keywords: [
    'ai chatbot builder',
    'custom ai chatbot',
    'train chatbot on website',
    'train chatbot on pdf',
    'sitegpt alternative',
    'chatbase alternative',
    'drift alternative',
    'best ai chatbot builder 2026',
    'free ai chatbot',
    'chatbot lead generation',
    'nexagpt',
    'ai chatbot for website',
    'white label chatbot',
    'multi language chatbot',
  ],
  authors: [{ name: 'NexaGPT' }],
  creator: 'NexaGPT',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'NexaGPT',
    title: 'NexaGPT — AI Chatbot Builder for Your Website',
    description: 'Build a custom AI chatbot trained on your website, PDFs, Notion, and YouTube in 5 minutes. Free trial.',
    images: [{ url: '/images/screenshots/overview.png', width: 2880, height: 1800, alt: 'NexaGPT AI Chatbot Builder Dashboard' }],
  },
  twitter: { card: 'summary_large_image', site: '@nexagpt', creator: '@nexagpt' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  other: {
    'theme-color': '#4F46E5',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      </head>
      <body>
        {/* <AnnouncementBanner /> */}
        <Header />
        <main>{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}

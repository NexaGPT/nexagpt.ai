'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function AnnouncementBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white text-sm py-2.5 px-4 relative">
      <div className="container-lg flex items-center justify-center gap-3 text-center">
        <span className="hidden sm:inline">🎉</span>
        <p>
          <strong>New:</strong> WhatsApp integration is live — connect your chatbot to WhatsApp Business.{' '}
          <Link href="/changelog" className="underline hover:no-underline font-semibold">
            See what&apos;s new →
          </Link>
        </p>
        <button
          onClick={() => setVisible(false)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-200 hover:text-white transition"
          aria-label="Dismiss"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}

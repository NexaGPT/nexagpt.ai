import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Start Free Trial — NexaGPT',
  description: 'Start your 14-day free trial of NexaGPT. No credit card required. Full Pro access from day one.',
  alternates: { canonical: `${SITE_URL}/sign-up` },
  robots: { index: false, follow: false },
};

export default function SignUpPage() {
  return (
    <section className="section bg-white min-h-[80vh] flex items-center">
      <div className="container-lg max-w-md mx-auto">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 font-bold text-xl text-primary mb-6">
            <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="9" fill="#4F46E5" />
              <rect x="19" y="5" width="2.5" height="7" rx="1.25" fill="white" />
              <circle cx="20" cy="4.5" r="2" fill="white" />
              <rect x="9" y="13" width="22" height="18" rx="5" fill="white" />
              <rect x="11" y="18.5" width="6.5" height="4" rx="1.75" fill="#4F46E5" />
              <rect x="22.5" y="18.5" width="6.5" height="4" rx="1.75" fill="#4F46E5" />
            </svg>
            NexaGPT
          </Link>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Start your free trial</h1>
          <p className="text-gray-500">14 days free. Full Pro access. No credit card required.</p>
        </div>

        {/* Google OAuth */}
        <button
          type="button"
          className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-700 font-medium text-sm hover:bg-gray-50 transition mb-4"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
            <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
            <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
            <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400">or sign up with email</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Work email</label>
            <input
              type="email"
              placeholder="you@company.com"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              placeholder="Create a strong password"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <button type="submit" className="btn-primary w-full py-3 text-base">
            Create free account →
          </button>
        </form>

        <div className="flex items-center justify-center gap-5 mt-5 text-xs text-gray-400">
          {['14-day free trial', 'No credit card', 'Cancel anytime'].map((t) => (
            <span key={t} className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              {t}
            </span>
          ))}
        </div>

        <p className="text-sm text-gray-400 mt-5 text-center">
          Already have an account?{' '}
          <Link href="/login" className="text-primary font-medium hover:underline">Log in</Link>
        </p>
        <p className="text-xs text-gray-400 mt-3 text-center">
          By signing up you agree to our{' '}
          <Link href="/terms-of-service" className="underline">Terms</Link> and{' '}
          <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.
        </p>
      </div>
    </section>
  );
}

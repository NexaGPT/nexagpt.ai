import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Start Free Trial — NexaGPT',
  description: 'Start your 14-day free trial of NexaGPT. No credit card required. Full Pro access from day one.',
  alternates: { canonical: 'https://nexagpt.ai/sign-up' },
  robots: { index: false, follow: false },
};

export default function SignUpPage() {
  return (
    <section className="section bg-white min-h-[70vh] flex items-center">
      <div className="container-lg max-w-md mx-auto text-center">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary justify-center mb-8">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect width="28" height="28" rx="8" fill="#4F46E5" /><path d="M7 14h14M14 7l7 7-7 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          NexaGPT
        </Link>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Start your free trial</h1>
        <p className="text-gray-500 mb-8">14 days free. Full Pro access. No credit card required.</p>

        <form className="space-y-4 text-left">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Work email</label>
            <input type="email" placeholder="you@company.com" className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input type="password" placeholder="Create a password" className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
          </div>
          <button type="submit" className="btn-primary w-full py-3 text-base">
            Create free account →
          </button>
        </form>

        <p className="text-sm text-gray-400 mt-6">
          Already have an account?{' '}
          <Link href="/sign-up" className="text-primary font-medium hover:underline">Log in</Link>
        </p>
        <p className="text-xs text-gray-400 mt-4">
          By signing up you agree to our{' '}
          <Link href="/terms-of-service" className="underline">Terms</Link> and{' '}
          <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.
        </p>
      </div>
    </section>
  );
}

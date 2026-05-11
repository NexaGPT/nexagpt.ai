import Link from 'next/link';

interface CTABannerProps {
  heading?: string;
  sub?: string;
  primary?: string;
  primaryHref?: string;
  secondary?: string;
  secondaryHref?: string;
}

export default function CTABanner({
  heading = 'Ready to build your AI chatbot?',
  sub = '14-day free trial. No credit card required. Go live in 5 minutes.',
  primary = 'Start free trial',
  primaryHref = '/sign-up',
  secondary = 'See pricing',
  secondaryHref = '/pricing',
}: CTABannerProps) {
  return (
    <section className="section bg-gradient-to-br from-primary to-indigo-800">
      <div className="container-lg text-center">
        <h2 className="text-3xl font-bold text-white mb-3">{heading}</h2>
        <p className="text-indigo-200 text-lg mb-8">{sub}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href={primaryHref} className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-white text-primary font-semibold hover:bg-indigo-50 transition">
            {primary}
          </Link>
          <Link href={secondaryHref} className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg border-2 border-indigo-400 text-white font-semibold hover:bg-indigo-700 transition">
            {secondary}
          </Link>
        </div>
      </div>
    </section>
  );
}

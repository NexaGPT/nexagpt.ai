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
  heading = 'Your customers have questions right now.',
  sub = 'Give them an AI that knows your business inside out. Ready in minutes.',
  primary = 'Start free — no credit card',
  primaryHref = '/sign-up',
  secondary = 'See pricing',
  secondaryHref = '/pricing',
}: CTABannerProps) {
  return (
    <section className="py-24 px-4 bg-gray-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/40 via-transparent to-transparent pointer-events-none" />
      <div className="container-lg text-center relative">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-indigo-400 mb-4">Get started today</p>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight">{heading}</h2>
        <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">{sub}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={primaryHref}
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-primary text-white font-semibold hover:bg-primary-dark transition"
          >
            {primary}
          </Link>
          <Link
            href={secondaryHref}
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg border border-gray-700 text-gray-300 font-semibold hover:border-gray-500 hover:text-white transition"
          >
            {secondary}
          </Link>
        </div>
      </div>
    </section>
  );
}

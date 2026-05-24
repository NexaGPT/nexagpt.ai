import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section bg-white min-h-[70vh] flex items-center">
      <div className="container-lg max-w-2xl mx-auto text-center">
        <div className="text-8xl font-extrabold text-gray-100 mb-4">404</div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
          Page not found
        </h1>
        <p className="text-gray-500 text-lg mb-8">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link href="/" className="btn-primary">
            ← Back to home
          </Link>
          <Link href="/features" className="btn-secondary">
            Explore features
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
          {[
            { label: 'Pricing', href: '/pricing' },
            { label: 'Integrations', href: '/integrations' },
            { label: 'Book a Demo', href: '/book-a-demo' },
            { label: 'FAQs', href: '/faqs' },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="text-primary hover:underline font-medium">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema } from '@/lib/schemas';
import CTABanner from '@/components/common/CTABanner';

export const metadata: Metadata = {
  title: 'Security & Compliance — NexaGPT',
  description: 'NexaGPT is built on enterprise-grade security. SOC 2 compliant, GDPR ready, end-to-end encryption, and role-based access control.',
  alternates: { canonical: 'https://nexagpt.ai/security' },
};

const pillars = [
  {
    icon: '🔐',
    title: 'End-to-end encryption',
    desc: 'All data is encrypted in transit (TLS 1.3) and at rest (AES-256). Your training content and conversation data are never stored in plain text.',
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    icon: '🏢',
    title: 'Role-based access control',
    desc: 'OWNER, ADMIN, and MEMBER roles with page-level permission granularity. Limit who can see leads, analytics, billing, or chatbot settings.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: '🔑',
    title: 'API key scopes',
    desc: 'API keys support fine-grained scopes (read, write, admin). Set expiry dates and revoke keys instantly from your dashboard.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: '📋',
    title: 'GDPR compliant',
    desc: 'Full data residency controls, right-to-deletion support, data processing agreements (DPA) available for enterprise customers.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: '🛡️',
    title: 'SOC 2 Type II',
    desc: 'NexaGPT infrastructure is audited annually against the SOC 2 framework. Reports available under NDA for enterprise customers.',
    color: 'bg-orange-50 text-orange-600',
  },
  {
    icon: '🔒',
    title: 'Multi-tenant isolation',
    desc: "Every organization's data is fully isolated at the database level. White-label child organizations have strict data boundaries.",
    color: 'bg-cyan-50 text-cyan-600',
  },
];

const practices = [
  'Passwords hashed with bcrypt (cost factor 12)',
  'JWT tokens with short expiry + refresh token rotation',
  'Rate limiting on all authentication endpoints',
  'Webhook payloads signed with HMAC-SHA256 secrets',
  'Regular dependency audits and automated vulnerability scanning',
  'Infrastructure hosted on AWS with private VPC networking',
  'Database backups every 6 hours, retained for 30 days',
  'Incident response SLA: critical issues patched within 24 hours',
];

export default function SecurityPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: 'https://nexagpt.ai' },
              { name: 'Security', url: 'https://nexagpt.ai/security' },
            ])
          ),
        }}
      />

      <section className="section bg-white text-center">
        <div className="container-lg max-w-3xl">
          <span className="badge bg-indigo-50 text-primary mb-4">Security</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Enterprise-grade security
          </h1>
          <p className="text-xl text-gray-500">
            Your data — and your customers' data — is protected at every layer. NexaGPT is built for teams that take security seriously.
          </p>
        </div>
      </section>

      {/* Security pillars */}
      <section className="pb-16 px-4">
        <div className="container-lg">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {pillars.map((p) => (
              <div key={p.title} className="card">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 ${p.color}`}>
                  {p.icon}
                </div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">{p.title}</h2>
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          {/* Security practices */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Security practices</h2>
              <ul className="space-y-3">
                {practices.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-gray-600">
                    <svg className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card bg-indigo-50 border-indigo-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Enterprise security add-ons</h2>
              <ul className="space-y-3 mb-6">
                {[
                  'SSO via SAML 2.0 / Okta / Azure AD',
                  'Custom data residency (EU, US, APAC)',
                  'Data Processing Agreement (DPA)',
                  'Audit logs with user activity trail',
                  'IP allowlist / VPN enforcement',
                  'Dedicated infrastructure option',
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-primary">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link href="/book-a-demo" className="btn-primary w-full text-center">
                Talk to our security team →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        heading="Security questions? Talk to our team."
        sub="We're happy to share our security documentation, DPA, or SOC 2 reports."
        primary="Book a security review"
        primaryHref="/book-a-demo"
        secondary="See pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}

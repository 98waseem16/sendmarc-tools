import { DomainInputHero } from '@/components/domain-input/DomainInputHero'
import Link from 'next/link'
import type { Metadata } from 'next'
import { DMARCCheckerStructuredData } from './structured-data'

export const metadata: Metadata = {
  title: 'Free DMARC Checker & Analyzer | Sendmarc Tools',
  description:
    'Check your domain\'s DMARC record instantly. Get detailed analysis, policy recommendations, and fix configuration errors. Free online tool.',
  openGraph: {
    title: 'Free DMARC Checker & Analyzer | Sendmarc Tools',
    description: 'Check your domain\'s DMARC record instantly. Get detailed analysis, policy recommendations, and fix configuration errors.',
    type: 'website',
  },
}

export default function DMARCCheckerPage() {
  return (
    <>
      <DMARCCheckerStructuredData />
      <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero text-white py-20">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Free DMARC Record Checker & Analyzer
            </h1>
            <p className="text-xl text-white/80 mb-8">
              Instantly check and validate your domain&apos;s DMARC record. Get
              detailed analysis with actionable recommendations.
            </p>
            <DomainInputHero />
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-16 bg-white">
        <div className="container-main max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">What is DMARC?</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-sendmarc-gray-700 mb-4">
              DMARC (Domain-based Message Authentication, Reporting & Conformance)
              is an email authentication protocol that helps protect your domain
              from email spoofing and phishing attacks.
            </p>
            <p className="text-lg text-sendmarc-gray-700 mb-4">
              DMARC works alongside SPF and DKIM to verify that emails are
              actually sent from your domain. It allows you to specify what
              should happen to emails that fail authentication checks.
            </p>
            <p className="text-lg text-sendmarc-gray-700">
              When properly configured, DMARC can prevent attackers from sending
              emails that appear to come from your domain, protecting your brand
              reputation and your customers.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-sendmarc-gray-50">
        <div className="container-main max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">
            Understanding Your DMARC Results
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-3">Policy Values</h3>
              <div className="space-y-3">
                <div className="p-4 bg-white rounded-lg">
                  <strong>p=none</strong> - Monitor only, no action taken on
                  failed emails
                </div>
                <div className="p-4 bg-white rounded-lg">
                  <strong>p=quarantine</strong> - Failed emails are sent to spam
                  folder
                </div>
                <div className="p-4 bg-white rounded-lg">
                  <strong>p=reject</strong> - Failed emails are rejected (most
                  secure)
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-main max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">
            Common DMARC Errors and How to Fix Them
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">
                What does &quot;p=none&quot; mean?
              </h3>
              <p className="text-sendmarc-gray-700">
                p=none means your DMARC policy is set to monitoring mode only.
                Emails that fail authentication will still be delivered, but you
                will receive reports about them. This is the recommended starting
                point before moving to quarantine or reject.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Why is my DMARC record not found?
              </h3>
              <p className="text-sendmarc-gray-700">
                If no DMARC record is found, it means your domain doesn&apos;t
                have DMARC configured. You need to add a DMARC TXT record at
                _dmarc.yourdomain.com in your DNS settings.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">
                How do I set up DMARC reporting?
              </h3>
              <p className="text-sendmarc-gray-700">
                Add the rua tag to your DMARC record with an email address to
                receive aggregate reports. For example: rua=mailto:dmarc@yourdomain.com
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-sendmarc-gray-50">
        <div className="container-main max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">DMARC Best Practices</h2>
          <ul className="space-y-3 text-lg text-sendmarc-gray-700">
            <li>✓ Start with p=none to monitor email authentication</li>
            <li>✓ Review DMARC reports regularly</li>
            <li>✓ Gradually move to p=quarantine, then p=reject</li>
            <li>✓ Configure both SPF and DKIM before enforcing DMARC</li>
            <li>✓ Use a DMARC reporting service to analyze reports</li>
          </ul>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-main">
          <h2 className="text-3xl font-bold mb-6 text-center">Related Tools</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'SPF Checker', href: '/tools/spf-checker' },
              { name: 'DKIM Checker', href: '/tools/dkim-checker' },
              { name: 'MX Lookup', href: '/tools/mx-lookup' },
              { name: 'Header Analyzer', href: '/tools/header-analyzer' },
            ].map((tool) => (
              <Link
                key={tool.name}
                href={tool.href}
                className="card p-6 text-center hover-lift"
              >
                <h3 className="font-semibold text-sendmarc-blue-950">
                  {tool.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
    </>
  )
}

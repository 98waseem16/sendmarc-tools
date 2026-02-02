import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'What is DMARC? Complete Guide | Sendmarc Tools',
  description:
    'Learn what DMARC is, how it works, and why it\'s essential for protecting your domain from email spoofing and phishing attacks.',
}

export default function WhatIsDMARCPage() {
  return (
    <div className="min-h-screen">
      <section className="gradient-hero text-white py-20">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              What is DMARC?
            </h1>
            <p className="text-xl text-white/80">
              Complete guide to Domain-based Message Authentication, Reporting &
              Conformance
            </p>
          </div>
        </div>
      </section>

      <article className="py-16 bg-white">
        <div className="container-main max-w-4xl prose prose-lg">
          <h2>Introduction to DMARC</h2>
          <p>
            DMARC (Domain-based Message Authentication, Reporting & Conformance)
            is an email authentication protocol that helps protect your domain
            from email spoofing and phishing attacks. It was created to address
            the limitations of SPF and DKIM by providing a way for domain owners
            to specify how email receivers should handle messages that fail
            authentication checks.
          </p>

          <h2>How DMARC Works</h2>
          <p>
            DMARC works by allowing domain owners to publish a policy in their
            DNS records that tells receiving mail servers:
          </p>
          <ul>
            <li>What to do with emails that fail SPF or DKIM checks</li>
            <li>Where to send aggregate reports about email authentication</li>
            <li>Where to send forensic reports about failed messages</li>
          </ul>

          <p>
            When an email is received, the mail server checks the DMARC policy
            for the sending domain. If the email fails both SPF and DKIM
            authentication, the server applies the DMARC policy (none, quarantine,
            or reject).
          </p>

          <h2>DMARC Policy Values</h2>
          <div className="space-y-4">
            <div className="p-4 bg-sendmarc-gray-50 rounded-lg">
              <h3 className="font-bold text-lg mb-2">p=none</h3>
              <p>
                Monitor mode - no action is taken on failed emails, but you
                receive reports. This is the recommended starting point.
              </p>
            </div>
            <div className="p-4 bg-sendmarc-gray-50 rounded-lg">
              <h3 className="font-bold text-lg mb-2">p=quarantine</h3>
              <p>
                Failed emails are sent to the spam folder. Use this after
                monitoring with p=none.
              </p>
            </div>
            <div className="p-4 bg-sendmarc-gray-50 rounded-lg">
              <h3 className="font-bold text-lg mb-2">p=reject</h3>
              <p>
                Failed emails are rejected entirely. This provides maximum
                protection but requires careful configuration.
              </p>
            </div>
          </div>

          <h2>Why DMARC is Important</h2>
          <p>
            Without DMARC, attackers can send emails that appear to come from
            your domain, even if they fail SPF or DKIM checks. This can lead to:
          </p>
          <ul>
            <li>Phishing attacks targeting your customers</li>
            <li>Brand reputation damage</li>
            <li>Loss of customer trust</li>
            <li>Potential legal and compliance issues</li>
          </ul>

          <h2>Setting Up DMARC</h2>
          <p>To set up DMARC for your domain:</p>
          <ol>
            <li>
              First, ensure SPF and DKIM are properly configured for your domain
            </li>
            <li>
              Start with p=none to monitor email authentication without blocking
              any emails
            </li>
            <li>
              Review DMARC reports regularly to identify legitimate senders
            </li>
            <li>
              Gradually move to p=quarantine, then p=reject as you gain confidence
            </li>
            <li>
              Add rua=mailto:dmarc@yourdomain.com to receive aggregate reports
            </li>
          </ol>

          <h2>DMARC Record Example</h2>
          <div className="p-4 bg-sendmarc-gray-50 rounded-lg font-mono text-sm">
            v=DMARC1; p=none; rua=mailto:dmarc@example.com; ruf=mailto:forensic@example.com;
            pct=100; sp=none; aspf=r; adkim=r;
          </div>

          <h2>Common DMARC Tags</h2>
          <ul>
            <li>
              <strong>v=DMARC1</strong> - Required version tag
            </li>
            <li>
              <strong>p=</strong> - Policy (none, quarantine, reject)
            </li>
            <li>
              <strong>rua=</strong> - Aggregate report email address
            </li>
            <li>
              <strong>ruf=</strong> - Forensic report email address
            </li>
            <li>
              <strong>pct=</strong> - Percentage of emails to apply policy to
            </li>
            <li>
              <strong>sp=</strong> - Subdomain policy
            </li>
            <li>
              <strong>aspf=</strong> - SPF alignment mode (r=relaxed, s=strict)
            </li>
            <li>
              <strong>adkim=</strong> - DKIM alignment mode (r=relaxed, s=strict)
            </li>
          </ul>

          <div className="mt-12 p-6 bg-sendmarc-blue-50 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Ready to Check Your DMARC?</h2>
            <p className="mb-4">
              Use our free DMARC checker to analyze your domain&apos;s DMARC
              configuration and get actionable recommendations.
            </p>
            <Link
              href="/tools/dmarc-checker"
              className="btn btn-primary"
            >
              Check Your DMARC Record →
            </Link>
          </div>
        </div>
      </article>
    </div>
  )
}

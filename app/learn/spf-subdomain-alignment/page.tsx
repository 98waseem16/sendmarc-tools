import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'SPF Subdomain Alignment Explained | Sendmarc Tools',
  description:
    'Learn how SPF subdomain alignment works and when to use it for better email security.',
}

export default function SPFSubdomainAlignmentPage() {
  return (
    <div className="min-h-screen">
      <section className="gradient-hero text-white py-20">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              SPF Subdomain Alignment
            </h1>
            <p className="text-xl text-white/80">
              Understanding when subdomain alignment is required
            </p>
          </div>
        </div>
      </section>

      <article className="py-16 bg-white">
        <div className="container-main max-w-4xl prose prose-lg">
          <h2>What is Subdomain Alignment?</h2>
          <p>
            Subdomain alignment refers to email authentication protocols
            checking alignment against a subdomain rather than the root domain.
            This is particularly relevant for SPF and DMARC alignment.
          </p>

          <h2>How It Works</h2>
          <p>
            Some email service providers (ESPs) use customer-specific subdomains
            for sending emails. For example:
          </p>
          <ul>
            <li>
              SendGrid might use <code>em123.sendgrid.net</code> for a specific
              customer
            </li>
            <li>
              Mailchimp might use <code>us1.mcsv.net</code> for a specific
              account
            </li>
          </ul>
          <p>
            When these providers use subdomain alignment, the SPF check is
            performed against the subdomain rather than the root domain.
          </p>

          <h2>Why It Matters</h2>
          <p>
            If a provider uses subdomain alignment, you may not need to include
            their root domain in your SPF record. Instead, you would configure
            SPF on the subdomain you&apos;re using for sending.
          </p>

          <h2>Providers That Use Subdomain Alignment</h2>
          <ul>
            <li>SendGrid</li>
            <li>Mailchimp</li>
            <li>Amazon SES</li>
            <li>Klaviyo</li>
            <li>HubSpot</li>
            <li>And many other ESPs</li>
          </ul>

          <h2>Best Practices</h2>
          <ul>
            <li>
              Check with your ESP to see if they use subdomain alignment
            </li>
            <li>
              If using subdomain alignment, configure SPF on the subdomain, not
              the root domain
            </li>
            <li>
              Our SPF checker identifies providers that use subdomain alignment
            </li>
          </ul>

          <div className="mt-12 p-6 bg-sendmarc-blue-50 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Check Your SPF Configuration</h2>
            <p className="mb-4">
              Use our free SPF checker to see which providers use subdomain
              alignment.
            </p>
            <Link href="/tools/spf-checker" className="btn btn-primary">
              Check Your SPF Record →
            </Link>
          </div>
        </div>
      </article>
    </div>
  )
}

import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'SPF Lookup Limit Explained | Sendmarc Tools',
  description:
    'Understand the SPF 10 DNS lookup limit, why it exists, and how to optimize your SPF record to stay within the limit.',
}

export default function SPFLookupLimitPage() {
  return (
    <div className="min-h-screen">
      <section className="gradient-hero text-white py-20">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              SPF Lookup Limit Explained
            </h1>
            <p className="text-xl text-white/80">
              Understanding the 10 DNS lookup limit and how to optimize your SPF
            </p>
          </div>
        </div>
      </section>

      <article className="py-16 bg-white">
        <div className="container-main max-w-4xl prose prose-lg">
          <h2>What is the SPF Lookup Limit?</h2>
          <p>
            SPF records are limited to 10 DNS lookups total. This limit was
            established to prevent excessive DNS queries that could slow down
            email delivery and overload DNS servers.
          </p>

          <h2>What Counts as a Lookup?</h2>
          <p>Each of these mechanisms counts as one or more DNS lookups:</p>
          <ul>
            <li>
              <strong>include:</strong> - 1 lookup (plus any lookups in the
              included record)
            </li>
            <li>
              <strong>a:</strong> - 1 lookup
            </li>
            <li>
              <strong>mx:</strong> - 1 lookup
            </li>
            <li>
              <strong>exists:</strong> - 1 lookup
            </li>
            <li>
              <strong>ip4:</strong> - 0 lookups (direct IP)
            </li>
            <li>
              <strong>ip6:</strong> - 0 lookups (direct IP)
            </li>
          </ul>

          <h2>What Happens if You Exceed the Limit?</h2>
          <p>
            If your SPF record requires more than 10 DNS lookups, it will fail
            with a <strong>permerror</strong>. This means:
          </p>
          <ul>
            <li>SPF authentication will fail</li>
            <li>Emails may be rejected or marked as spam</li>
            <li>Your domain&apos;s email reputation may suffer</li>
          </ul>

          <h2>How to Count Your SPF Lookups</h2>
          <p>Example SPF record:</p>
          <div className="p-4 bg-sendmarc-gray-50 rounded-lg font-mono text-sm mb-4">
            v=spf1 include:_spf.google.com include:sendgrid.net include:mailchimp.com
            include:amazonses.com ~all
          </div>
          <p>Lookup count:</p>
          <ol>
            <li>include:_spf.google.com (1 lookup + nested lookups)</li>
            <li>include:sendgrid.net (1 lookup + nested lookups)</li>
            <li>include:mailchimp.com (1 lookup + nested lookups)</li>
            <li>include:amazonses.com (1 lookup + nested lookups)</li>
          </ol>
          <p>
            Each include can trigger additional lookups if the included domain
            has its own includes. This can quickly add up!
          </p>

          <h2>How to Optimize Your SPF Record</h2>
          <h3>1. Use Direct IP Addresses</h3>
          <p>
            Instead of using include statements, you can list IP addresses
            directly with ip4: or ip6: mechanisms. These don&apos;t count toward
            the lookup limit.
          </p>

          <h3>2. Consolidate Services</h3>
          <p>
            If multiple services use the same infrastructure, you may be able to
            consolidate includes.
          </p>

          <h3>3. Use SPF Flattening</h3>
          <p>
            SPF flattening services can help by resolving all includes and
            converting them to direct IP addresses, reducing lookup count.
          </p>

          <h3>4. Remove Unused Includes</h3>
          <p>
            Review your SPF record and remove any services you&apos;re no longer
            using.
          </p>

          <h2>Best Practices</h2>
          <ul>
            <li>Keep your SPF record under 8 lookups to leave room for growth</li>
            <li>Monitor lookup count when adding new services</li>
            <li>Test your SPF record after making changes</li>
            <li>Use our SPF checker to see your exact lookup count</li>
          </ul>

          <div className="mt-12 p-6 bg-sendmarc-blue-50 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Check Your SPF Lookup Count</h2>
            <p className="mb-4">
              Use our free SPF checker to see exactly how many lookups your SPF
              record uses.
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

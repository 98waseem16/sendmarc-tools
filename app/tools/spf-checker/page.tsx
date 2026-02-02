import { DomainInputHero } from '@/components/domain-input/DomainInputHero'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Free SPF Checker & Analyzer | Sendmarc Tools',
  description:
    'Check your domain\'s SPF record instantly. Analyze SPF mechanisms, lookup count, and get recommendations. Free online tool.',
}

export default function SPFCheckerPage() {
  return (
    <div className="min-h-screen">
      <section className="gradient-hero text-white py-20">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Free SPF Record Checker & Analyzer
            </h1>
            <p className="text-xl text-white/80 mb-8">
              Instantly check and validate your domain&apos;s SPF record. Get
              detailed analysis with actionable recommendations.
            </p>
            <DomainInputHero />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-main max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">What is SPF?</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-sendmarc-gray-700 mb-4">
              SPF (Sender Policy Framework) is an email authentication protocol
              that specifies which mail servers are authorized to send email on
              behalf of your domain.
            </p>
            <p className="text-lg text-sendmarc-gray-700 mb-4">
              SPF records are published in your DNS and help prevent email
              spoofing by allowing receiving mail servers to verify that incoming
              emails are sent from authorized IP addresses.
            </p>
            <p className="text-lg text-sendmarc-gray-700">
              When an email is received, the receiving server checks the SPF
              record to see if the sending IP is authorized. If not, the email
              may be marked as spam or rejected.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-sendmarc-gray-50">
        <div className="container-main max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">
            Understanding Your SPF Results
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-3">All Mechanism Qualifiers</h3>
              <div className="space-y-3">
                <div className="p-4 bg-white rounded-lg">
                  <strong>-all</strong> - Hard fail: Reject emails not matching SPF (most secure)
                </div>
                <div className="p-4 bg-white rounded-lg">
                  <strong>~all</strong> - Soft fail: Mark as suspicious but deliver
                </div>
                <div className="p-4 bg-white rounded-lg">
                  <strong>?all</strong> - Neutral: No action taken (weak protection)
                </div>
                <div className="p-4 bg-white rounded-lg border-2 border-red-300">
                  <strong>+all</strong> - Pass all: Dangerous! Allows anyone to send (never use)
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">Lookup Count</h3>
              <p className="text-sendmarc-gray-700">
                SPF records are limited to 10 DNS lookups. If your SPF exceeds
                this limit, it will fail with a permerror. Our checker shows you
                exactly how many lookups your SPF uses.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-main max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">
            Common SPF Errors and How to Fix Them
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Why is my SPF record not found?
              </h3>
              <p className="text-sendmarc-gray-700">
                If no SPF record is found, your domain doesn&apos;t have SPF
                configured. Add a TXT record at your root domain with your SPF
                record starting with &quot;v=spf1&quot;.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">
                What does &quot;SPF exceeds 10 lookup limit&quot; mean?
              </h3>
              <p className="text-sendmarc-gray-700">
                SPF records can only perform 10 DNS lookups total. If you have
                too many include statements or nested includes, you&apos;ll exceed
                this limit. Consolidate includes or use SPF flattening services.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Should I use ~all or -all?
              </h3>
              <p className="text-sendmarc-gray-700">
                Start with ~all (soft fail) to monitor without blocking emails.
                Once you&apos;re confident all legitimate emails pass SPF, switch
                to -all (hard fail) for maximum protection.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">
                How do I add a new email service to my SPF?
              </h3>
              <p className="text-sendmarc-gray-700">
                Add an include statement for the service. For example, for
                SendGrid: include:sendgrid.net. Make sure you don&apos;t exceed
                the 10 lookup limit.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-sendmarc-gray-50">
        <div className="container-main max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">SPF Best Practices</h2>
          <ul className="space-y-3 text-lg text-sendmarc-gray-700">
            <li>✓ Always end your SPF record with -all or ~all (never +all)</li>
            <li>✓ Keep your SPF record under 10 DNS lookups</li>
            <li>✓ Use include statements for third-party email services</li>
            <li>✓ Test your SPF record before making changes</li>
            <li>✓ Monitor SPF failures in your email logs</li>
            <li>✓ Combine SPF with DKIM and DMARC for best protection</li>
          </ul>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-main">
          <h2 className="text-3xl font-bold mb-6 text-center">Related Tools</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'DMARC Checker', href: '/tools/dmarc-checker' },
              { name: 'DKIM Checker', href: '/tools/dkim-checker' },
              { name: 'SPF Policy Tester', href: '/tools/spf-policy-tester' },
              { name: 'MX Lookup', href: '/tools/mx-lookup' },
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
  )
}

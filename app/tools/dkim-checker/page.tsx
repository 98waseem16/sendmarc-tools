import { DomainInputHero } from '@/components/domain-input/DomainInputHero'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Free DKIM Checker & Analyzer | Sendmarc Tools',
  description:
    'Check your domain\'s DKIM records instantly. Verify DKIM selectors, key length, and configuration. Free online tool.',
}

export default function DKIMCheckerPage() {
  return (
    <div className="min-h-screen">
      <section className="gradient-hero text-white py-20">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Free DKIM Record Checker & Analyzer
            </h1>
            <p className="text-xl text-white/80 mb-8">
              Instantly check and validate your domain&apos;s DKIM records. Get
              detailed analysis with actionable recommendations.
            </p>
            <DomainInputHero />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-main max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">What is DKIM?</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-sendmarc-gray-700 mb-4">
              DKIM (DomainKeys Identified Mail) is an email authentication
              method that uses cryptographic signatures to verify that an email
              was sent from an authorized server and hasn&apos;t been tampered
              with.
            </p>
            <p className="text-lg text-sendmarc-gray-700 mb-4">
              DKIM works by adding a digital signature to email headers using a
              private key. The receiving server verifies this signature using the
              public key published in your DNS.
            </p>
            <p className="text-lg text-sendmarc-gray-700">
              DKIM helps protect your domain from email spoofing and improves
              email deliverability by proving the authenticity of your emails.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-sendmarc-gray-50">
        <div className="container-main max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">
            Understanding Your DKIM Results
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-3">Key Length</h3>
              <div className="space-y-3">
                <div className="p-4 bg-white rounded-lg">
                  <strong>2048-bit or higher</strong> - Recommended for security
                </div>
                <div className="p-4 bg-white rounded-lg">
                  <strong>1024-bit</strong> - Acceptable but consider upgrading
                </div>
                <div className="p-4 bg-white rounded-lg">
                  <strong>Less than 1024-bit</strong> - Not recommended, upgrade
                  immediately
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">Selectors</h3>
              <p className="text-sendmarc-gray-700">
                DKIM uses selectors to allow multiple keys for the same domain.
                Common selectors include &quot;default&quot;, &quot;mail&quot;,
                and service-specific ones like &quot;google&quot; or
                &quot;selector1&quot;.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-main max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">
            Common DKIM Errors and How to Fix Them
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Why is my DKIM record not found?
              </h3>
              <p className="text-sendmarc-gray-700">
                If no DKIM record is found, your domain doesn&apos;t have DKIM
                configured for that selector. Add a TXT record at
                selector._domainkey.yourdomain.com with your DKIM public key.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">
                What is a DKIM selector?
              </h3>
              <p className="text-sendmarc-gray-700">
                A selector is a string that identifies which DKIM key to use. It
                allows you to have multiple keys for the same domain. The selector
                is specified in the DKIM signature header of emails.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Should I use 1024-bit or 2048-bit keys?
              </h3>
              <p className="text-sendmarc-gray-700">
                2048-bit keys are recommended for better security. While 1024-bit
                keys still work, many email providers prefer 2048-bit keys, and
                they provide stronger protection against future cryptographic
                attacks.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-sendmarc-gray-50">
        <div className="container-main max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">DKIM Best Practices</h2>
          <ul className="space-y-3 text-lg text-sendmarc-gray-700">
            <li>✓ Use 2048-bit or longer keys for better security</li>
            <li>✓ Keep your private key secure and never share it</li>
            <li>✓ Use descriptive selector names (e.g., &quot;mail&quot;, &quot;default&quot;)</li>
            <li>✓ Test DKIM signing before going live</li>
            <li>✓ Monitor DKIM authentication rates</li>
            <li>✓ Combine DKIM with SPF and DMARC for complete protection</li>
          </ul>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-main">
          <h2 className="text-3xl font-bold mb-6 text-center">Related Tools</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'DMARC Checker', href: '/tools/dmarc-checker' },
              { name: 'SPF Checker', href: '/tools/spf-checker' },
              { name: 'DKIM Generator', href: '/tools/dkim-generator' },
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

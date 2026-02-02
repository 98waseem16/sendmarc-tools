import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Email Authentication Basics | Sendmarc Tools',
  description:
    'A comprehensive beginner\'s guide to SPF, DKIM, and DMARC email authentication protocols.',
}

export default function EmailAuthenticationBasicsPage() {
  return (
    <div className="min-h-screen">
      <section className="gradient-hero text-white py-20">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Email Authentication Basics
            </h1>
            <p className="text-xl text-white/80">
              A beginner&apos;s guide to SPF, DKIM, and DMARC
            </p>
          </div>
        </div>
      </section>

      <article className="py-16 bg-white">
        <div className="container-main max-w-4xl prose prose-lg">
          <h2>Introduction</h2>
          <p>
            Email authentication is a set of technologies that help verify that
            an email message actually came from the domain it claims to be from.
            The three main protocols are SPF, DKIM, and DMARC.
          </p>

          <h2>SPF (Sender Policy Framework)</h2>
          <p>
            SPF allows domain owners to specify which mail servers are
            authorized to send email on their behalf. It&apos;s like a guest list
            for your domain.
          </p>
          <ul>
            <li>Published as a DNS TXT record</li>
            <li>Lists authorized IP addresses and domains</li>
            <li>Receiving servers check if the sender is authorized</li>
          </ul>

          <h2>DKIM (DomainKeys Identified Mail)</h2>
          <p>
            DKIM adds a cryptographic signature to emails, proving they came
            from an authorized server and haven&apos;t been tampered with.
          </p>
          <ul>
            <li>Uses public-key cryptography</li>
            <li>Private key signs emails on the sending server</li>
            <li>Public key published in DNS for verification</li>
          </ul>

          <h2>DMARC (Domain-based Message Authentication)</h2>
          <p>
            DMARC ties SPF and DKIM together, telling receiving servers what to
            do with emails that fail authentication.
          </p>
          <ul>
            <li>Specifies policy (none, quarantine, reject)</li>
            <li>Provides reporting on authentication results</li>
            <li>Works with SPF and DKIM alignment</li>
          </ul>

          <h2>How They Work Together</h2>
          <p>
            SPF, DKIM, and DMARC work together to provide comprehensive email
            authentication:
          </p>
          <ol>
            <li>
              <strong>SPF</strong> verifies the sending IP is authorized
            </li>
            <li>
              <strong>DKIM</strong> verifies the email hasn&apos;t been tampered
              with
            </li>
            <li>
              <strong>DMARC</strong> enforces policy based on SPF and DKIM
              results
            </li>
          </ol>

          <h2>Getting Started</h2>
          <p>To set up email authentication for your domain:</p>
          <ol>
            <li>Configure SPF to list authorized senders</li>
            <li>Set up DKIM signing on your email servers</li>
            <li>Start with DMARC p=none to monitor</li>
            <li>Gradually move to p=quarantine, then p=reject</li>
          </ol>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-sendmarc-blue-50 rounded-lg">
              <h3 className="text-xl font-bold mb-2">Learn More</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/learn/what-is-spf" className="text-sendmarc-blue-600">
                    What is SPF? →
                  </Link>
                </li>
                <li>
                  <Link href="/learn/what-is-dkim" className="text-sendmarc-blue-600">
                    What is DKIM? →
                  </Link>
                </li>
                <li>
                  <Link href="/learn/what-is-dmarc" className="text-sendmarc-blue-600">
                    What is DMARC? →
                  </Link>
                </li>
              </ul>
            </div>
            <div className="p-6 bg-sendmarc-blue-50 rounded-lg">
              <h3 className="text-xl font-bold mb-2">Check Your Domain</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/tools/spf-checker" className="text-sendmarc-blue-600">
                    SPF Checker →
                  </Link>
                </li>
                <li>
                  <Link href="/tools/dkim-checker" className="text-sendmarc-blue-600">
                    DKIM Checker →
                  </Link>
                </li>
                <li>
                  <Link href="/tools/dmarc-checker" className="text-sendmarc-blue-600">
                    DMARC Checker →
                  </Link>
                </li>
              </ul>
            </div>
            <div className="p-6 bg-sendmarc-blue-50 rounded-lg">
              <h3 className="text-xl font-bold mb-2">Advanced Topics</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/learn/spf-lookup-limit" className="text-sendmarc-blue-600">
                    SPF Lookup Limit →
                  </Link>
                </li>
                <li>
                  <Link href="/learn/dmarc-policies" className="text-sendmarc-blue-600">
                    DMARC Policies →
                  </Link>
                </li>
                <li>
                  <Link href="/learn/spf-subdomain-alignment" className="text-sendmarc-blue-600">
                    Subdomain Alignment →
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}

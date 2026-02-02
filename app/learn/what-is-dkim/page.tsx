import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'What is DKIM? Complete Guide | Sendmarc Tools',
  description:
    'Learn what DKIM (DomainKeys Identified Mail) is, how it works, and how to configure it for email authentication.',
}

export default function WhatIsDKIMPage() {
  return (
    <div className="min-h-screen">
      <section className="gradient-hero text-white py-20">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              What is DKIM?
            </h1>
            <p className="text-xl text-white/80">
              Complete guide to DomainKeys Identified Mail
            </p>
          </div>
        </div>
      </section>

      <article className="py-16 bg-white">
        <div className="container-main max-w-4xl prose prose-lg">
          <h2>Introduction to DKIM</h2>
          <p>
            DKIM (DomainKeys Identified Mail) is an email authentication method
            that uses cryptographic signatures to verify that an email was sent
            from an authorized server and hasn&apos;t been tampered with during
            transit.
          </p>

          <h2>How DKIM Works</h2>
          <p>DKIM uses public-key cryptography:</p>
          <ol>
            <li>
              Your email server has a private key that it uses to sign outgoing
              emails
            </li>
            <li>
              A DKIM signature is added to the email headers containing
              information about the signing
            </li>
            <li>
              The public key is published in your DNS as a TXT record
            </li>
            <li>
              Receiving servers verify the signature using the public key
            </li>
          </ol>

          <h2>DKIM Selectors</h2>
          <p>
            DKIM uses selectors to allow multiple keys for the same domain. The
            selector is specified in the DKIM signature header and determines
            which public key to use for verification.
          </p>
          <p>
            Common selectors include:
          </p>
          <ul>
            <li><strong>default</strong> - Generic default selector</li>
            <li><strong>mail</strong> - For mail servers</li>
            <li><strong>google</strong> - Google Workspace</li>
            <li><strong>selector1</strong> - Microsoft 365</li>
            <li>Service-specific selectors (e.g., &quot;s1&quot; for SendGrid)</li>
          </ul>

          <h2>DKIM DNS Record</h2>
          <p>
            DKIM public keys are published in DNS at:
          </p>
          <div className="p-4 bg-sendmarc-gray-50 rounded-lg font-mono text-sm mb-4">
            selector._domainkey.yourdomain.com
          </div>
          <p>Example record:</p>
          <div className="p-4 bg-sendmarc-gray-50 rounded-lg font-mono text-sm">
            v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQC...
          </div>

          <h2>DKIM Key Length</h2>
          <p>DKIM keys can be different lengths:</p>
          <ul>
            <li>
              <strong>2048-bit or higher</strong> - Recommended for security
            </li>
            <li>
              <strong>1024-bit</strong> - Acceptable but consider upgrading
            </li>
            <li>
              <strong>Less than 1024-bit</strong> - Not recommended, upgrade
              immediately
            </li>
          </ul>

          <h2>Benefits of DKIM</h2>
          <ul>
            <li>Proves email authenticity</li>
            <li>Detects email tampering</li>
            <li>Improves email deliverability</li>
            <li>Works with SPF and DMARC for complete protection</li>
          </ul>

          <h2>Setting Up DKIM</h2>
          <ol>
            <li>Generate a DKIM key pair (use our DKIM generator)</li>
            <li>Configure your email server to sign emails with the private key</li>
            <li>Publish the public key in DNS at selector._domainkey.yourdomain.com</li>
            <li>Test DKIM signing and verification</li>
            <li>Monitor DKIM authentication rates</li>
          </ol>

          <h2>Common DKIM Issues</h2>
          <ul>
            <li>Missing DNS record for the selector</li>
            <li>Incorrect DNS record format</li>
            <li>Server not signing emails</li>
            <li>Key too short (less than 1024 bits)</li>
            <li>Selector mismatch between signature and DNS</li>
          </ul>

          <div className="mt-12 p-6 bg-sendmarc-blue-50 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Ready to Check Your DKIM?</h2>
            <p className="mb-4">
              Use our free DKIM checker to verify your domain&apos;s DKIM
              configuration.
            </p>
            <Link href="/tools/dkim-checker" className="btn btn-primary">
              Check Your DKIM Records →
            </Link>
          </div>
        </div>
      </article>
    </div>
  )
}

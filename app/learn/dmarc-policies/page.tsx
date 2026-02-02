import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'DMARC Policies Guide | Sendmarc Tools',
  description:
    'Learn the difference between DMARC policies: p=none, p=quarantine, and p=reject. Understand when to use each policy.',
}

export default function DMARCPoliciesPage() {
  return (
    <div className="min-h-screen">
      <section className="gradient-hero text-white py-20">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              DMARC Policies Guide
            </h1>
            <p className="text-xl text-white/80">
              Understanding p=none, p=quarantine, and p=reject
            </p>
          </div>
        </div>
      </section>

      <article className="py-16 bg-white">
        <div className="container-main max-w-4xl prose prose-lg">
          <h2>DMARC Policy Overview</h2>
          <p>
            DMARC policies tell receiving mail servers what to do with emails
            that fail SPF and DKIM authentication. There are three policy levels,
            each providing different levels of protection.
          </p>

          <h2>p=none (Monitor Mode)</h2>
          <div className="p-6 bg-sendmarc-gray-50 rounded-lg mb-6">
            <h3 className="font-bold text-xl mb-3">What it does:</h3>
            <p className="mb-3">
              No action is taken on emails that fail authentication. All emails
              are delivered normally, but you receive DMARC reports about
              authentication failures.
            </p>
            <h3 className="font-bold text-xl mb-3">When to use:</h3>
            <ul>
              <li>When first setting up DMARC</li>
              <li>To monitor email authentication without blocking</li>
              <li>To identify all legitimate sending sources</li>
            </ul>
            <h3 className="font-bold text-xl mb-3">Example record:</h3>
            <div className="p-3 bg-white rounded font-mono text-sm">
              v=DMARC1; p=none; rua=mailto:dmarc@example.com;
            </div>
          </div>

          <h2>p=quarantine (Soft Enforcement)</h2>
          <div className="p-6 bg-sendmarc-warning-light rounded-lg mb-6">
            <h3 className="font-bold text-xl mb-3">What it does:</h3>
            <p className="mb-3">
              Emails that fail authentication are sent to the spam/junk folder
              instead of the inbox. This provides protection while still allowing
              failed emails to be delivered.
            </p>
            <h3 className="font-bold text-xl mb-3">When to use:</h3>
            <ul>
              <li>After monitoring with p=none for a period</li>
              <li>When you&apos;re confident most legitimate emails pass</li>
              <li>As a stepping stone to p=reject</li>
            </ul>
            <h3 className="font-bold text-xl mb-3">Example record:</h3>
            <div className="p-3 bg-white rounded font-mono text-sm">
              v=DMARC1; p=quarantine; rua=mailto:dmarc@example.com;
            </div>
          </div>

          <h2>p=reject (Hard Enforcement)</h2>
          <div className="p-6 bg-sendmarc-success-light rounded-lg mb-6">
            <h3 className="font-bold text-xl mb-3">What it does:</h3>
            <p className="mb-3">
              Emails that fail authentication are rejected entirely and not
              delivered. This provides maximum protection against spoofing.
            </p>
            <h3 className="font-bold text-xl mb-3">When to use:</h3>
            <ul>
              <li>After successfully using p=quarantine</li>
              <li>When you&apos;re confident all legitimate emails pass</li>
              <li>For maximum security and brand protection</li>
            </ul>
            <h3 className="font-bold text-xl mb-3">Example record:</h3>
            <div className="p-3 bg-white rounded font-mono text-sm">
              v=DMARC1; p=reject; rua=mailto:dmarc@example.com;
            </div>
          </div>

          <h2>Recommended DMARC Journey</h2>
          <ol>
            <li>
              <strong>Start with p=none</strong> - Monitor for 2-4 weeks to
              identify all legitimate senders
            </li>
            <li>
              <strong>Move to p=quarantine</strong> - After ensuring all
              legitimate emails pass, quarantine failures for 1-2 weeks
            </li>
            <li>
              <strong>Graduate to p=reject</strong> - Once confident, move to
              full enforcement
            </li>
          </ol>

          <h2>Percentage Tag (pct=)</h2>
          <p>
            You can gradually roll out policies using the pct tag:
          </p>
          <div className="p-4 bg-sendmarc-gray-50 rounded-lg font-mono text-sm mb-4">
            v=DMARC1; p=reject; pct=25; rua=mailto:dmarc@example.com;
          </div>
          <p>
            This applies the reject policy to only 25% of failed emails,
            allowing you to test enforcement gradually.
          </p>

          <h2>Subdomain Policy (sp=)</h2>
          <p>
            You can set a different policy for subdomains:
          </p>
          <div className="p-4 bg-sendmarc-gray-50 rounded-lg font-mono text-sm mb-4">
            v=DMARC1; p=reject; sp=none; rua=mailto:dmarc@example.com;
          </div>
          <p>
            This sets p=reject for the root domain but p=none for subdomains.
          </p>

          <div className="mt-12 p-6 bg-sendmarc-blue-50 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Check Your DMARC Policy</h2>
            <p className="mb-4">
              Use our free DMARC checker to see your current policy and get
              recommendations.
            </p>
            <Link href="/tools/dmarc-checker" className="btn btn-primary">
              Check Your DMARC Record →
            </Link>
          </div>
        </div>
      </article>
    </div>
  )
}

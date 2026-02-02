import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'What is SPF? Complete Guide | Sendmarc Tools',
  description:
    'Learn what SPF (Sender Policy Framework) is, how it works, and how to configure it to protect your domain from email spoofing.',
}

export default function WhatIsSPFPage() {
  return (
    <div className="min-h-screen">
      <section className="gradient-hero text-white py-20">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              What is SPF?
            </h1>
            <p className="text-xl text-white/80">
              Complete guide to Sender Policy Framework
            </p>
          </div>
        </div>
      </section>

      <article className="py-16 bg-white">
        <div className="container-main max-w-4xl prose prose-lg">
          <h2>Introduction to SPF</h2>
          <p>
            SPF (Sender Policy Framework) is an email authentication protocol
            that specifies which mail servers are authorized to send email on
            behalf of your domain. SPF records are published in your DNS and
            help prevent email spoofing by allowing receiving mail servers to
            verify that incoming emails are sent from authorized IP addresses.
          </p>

          <h2>How SPF Works</h2>
          <p>
            When an email is received, the receiving mail server:
          </p>
          <ol>
            <li>Extracts the domain from the email&apos;s &quot;From&quot; address</li>
            <li>Looks up the SPF record in the domain&apos;s DNS</li>
            <li>Checks if the sending IP address is authorized</li>
            <li>Applies the appropriate action based on the result</li>
          </ol>

          <h2>SPF Record Structure</h2>
          <p>An SPF record always starts with &quot;v=spf1&quot; and contains mechanisms:</p>
          <div className="p-4 bg-sendmarc-gray-50 rounded-lg font-mono text-sm mb-4">
            v=spf1 include:_spf.google.com include:sendgrid.net ~all
          </div>

          <h2>SPF Mechanisms</h2>
          <div className="space-y-3">
            <div className="p-4 bg-sendmarc-gray-50 rounded-lg">
              <strong>include:</strong> - Include another domain&apos;s SPF record
            </div>
            <div className="p-4 bg-sendmarc-gray-50 rounded-lg">
              <strong>ip4:</strong> - Authorize specific IPv4 addresses
            </div>
            <div className="p-4 bg-sendmarc-gray-50 rounded-lg">
              <strong>ip6:</strong> - Authorize specific IPv6 addresses
            </div>
            <div className="p-4 bg-sendmarc-gray-50 rounded-lg">
              <strong>a:</strong> - Authorize IPs from A records
            </div>
            <div className="p-4 bg-sendmarc-gray-50 rounded-lg">
              <strong>mx:</strong> - Authorize IPs from MX records
            </div>
            <div className="p-4 bg-sendmarc-gray-50 rounded-lg">
              <strong>all</strong> - Default mechanism (must be last)
            </div>
          </div>

          <h2>The &quot;all&quot; Mechanism</h2>
          <p>SPF records must end with an &quot;all&quot; mechanism with a qualifier:</p>
          <ul>
            <li>
              <strong>-all</strong> - Hard fail: Reject emails not matching SPF
              (most secure)
            </li>
            <li>
              <strong>~all</strong> - Soft fail: Mark as suspicious but deliver
            </li>
            <li>
              <strong>?all</strong> - Neutral: No action (weak protection)
            </li>
            <li>
              <strong>+all</strong> - Pass all: Dangerous! Never use this
            </li>
          </ul>

          <h2>SPF Lookup Limit</h2>
          <p>
            SPF records are limited to 10 DNS lookups total. This includes:
          </p>
          <ul>
            <li>include statements</li>
            <li>a mechanisms</li>
            <li>mx mechanisms</li>
            <li>exists mechanisms</li>
          </ul>
          <p>
            If your SPF exceeds 10 lookups, it will fail with a permerror. Our
            SPF checker shows you exactly how many lookups your record uses.
          </p>

          <h2>Common SPF Mistakes</h2>
          <ul>
            <li>Using +all (allows anyone to send)</li>
            <li>Exceeding the 10 lookup limit</li>
            <li>Missing the &quot;all&quot; mechanism</li>
            <li>Not including all legitimate sending sources</li>
            <li>Using ?all instead of ~all or -all</li>
          </ul>

          <h2>Setting Up SPF</h2>
          <ol>
            <li>Identify all IP addresses and services that send email for your domain</li>
            <li>Create an SPF record listing all authorized sources</li>
            <li>Add the SPF record as a TXT record in your DNS</li>
            <li>Test your SPF record using our SPF checker</li>
            <li>Monitor for SPF failures and adjust as needed</li>
          </ol>

          <div className="mt-12 p-6 bg-sendmarc-blue-50 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Ready to Check Your SPF?</h2>
            <p className="mb-4">
              Use our free SPF checker to analyze your domain&apos;s SPF record
              and get recommendations.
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

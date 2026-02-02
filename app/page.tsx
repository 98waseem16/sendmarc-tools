import { DomainInputHero } from '@/components/domain-input/DomainInputHero'
import Link from 'next/link'
import { Shield, CheckCircle, AlertTriangle, Search } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero text-white py-20">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Check Your Domain&apos;s<br />
              Email Security Score
            </h1>
            <p className="text-xl text-white/80 mb-8">
              Get a comprehensive analysis of your DMARC, SPF, DKIM, and email
              authentication setup in seconds.
            </p>
            <DomainInputHero />
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-16 bg-white">
        <div className="container-main">
          <h2 className="text-3xl font-bold text-center mb-12">
            Email Security Tools
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'DMARC Checker', href: '/tools/dmarc-checker', icon: Shield },
              { name: 'SPF Checker', href: '/tools/spf-checker', icon: CheckCircle },
              { name: 'DKIM Checker', href: '/tools/dkim-checker', icon: Search },
              { name: 'MX Lookup', href: '/tools/mx-lookup', icon: Search },
              { name: 'Blacklist Checker', href: '/tools/blacklist-checker', icon: AlertTriangle },
              { name: 'Header Analyzer', href: '/tools/header-analyzer', icon: Search },
              { name: 'CIDR Calculator', href: '/tools/cidr-calculator', icon: Search },
              { name: 'DKIM Generator', href: '/tools/dkim-generator', icon: Search },
            ].map((tool) => (
              <Link
                key={tool.name}
                href={tool.href}
                className="card p-6 text-center hover-lift hover:shadow-medium transition-all"
              >
                <tool.icon className="w-8 h-8 mx-auto mb-3 text-sendmarc-blue-500" />
                <h3 className="font-semibold text-sendmarc-blue-950">{tool.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Check Section */}
      <section className="py-16 bg-sendmarc-gray-50">
        <div className="container-main">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Why Check Your Email Security?</h2>
            <p className="text-lg text-sendmarc-gray-600 mb-4">
              Email authentication protocols like DMARC, SPF, and DKIM protect your domain
              from email spoofing and phishing attacks. Without proper configuration,
              attackers can send emails pretending to be from your domain, damaging your
              reputation and putting your customers at risk.
            </p>
            <p className="text-lg text-sendmarc-gray-600">
              Our free tools help you understand your current email security posture and
              identify areas for improvement.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-sendmarc-blue-950 text-white">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Need help with DMARC?</h2>
            <p className="text-xl text-white/80 mb-8">
              Within 90 days, we ensure only authenticated emails reach inboxes using
              your domain.
            </p>
            <div className="flex gap-4 justify-center">
              <a
                href="https://sendmarc.com/contact"
                className="btn btn-primary btn-lg"
              >
                Contact Us
              </a>
              <a
                href="https://sendmarc.com/trial"
                className="btn btn-secondary btn-lg text-white border-white/20 hover:bg-white/10"
              >
                Start Trial
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

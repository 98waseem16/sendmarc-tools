import { DomainInputHero } from '@/components/domain-input/DomainInputHero'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Free TLS-RPT Checker | Sendmarc Tools',
  description:
    'Check TLS-RPT configuration for any domain. Verify TLS reporting setup. Free online tool.',
}

export default function TLSRPTCheckerPage() {
  return (
    <div className="min-h-screen">
      <section className="gradient-hero text-white py-20">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Free TLS-RPT Checker
            </h1>
            <p className="text-xl text-white/80 mb-8">
              Check TLS-RPT configuration for any domain. Verify TLS reporting
              setup.
            </p>
            <DomainInputHero />
          </div>
        </div>
      </section>
    </div>
  )
}

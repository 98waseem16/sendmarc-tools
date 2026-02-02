import { DomainInputHero } from '@/components/domain-input/DomainInputHero'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Free DNS Lookup Tool | Sendmarc Tools',
  description:
    'Look up DNS records for any domain. Check A, AAAA, MX, TXT, and other DNS record types. Free online tool.',
}

export default function DNSLookupPage() {
  return (
    <div className="min-h-screen">
      <section className="gradient-hero text-white py-20">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Free DNS Record Lookup
            </h1>
            <p className="text-xl text-white/80 mb-8">
              Look up DNS records for any domain. Check A, AAAA, MX, TXT, and
              other record types.
            </p>
            <DomainInputHero />
          </div>
        </div>
      </section>
    </div>
  )
}

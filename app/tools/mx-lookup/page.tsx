import { DomainInputHero } from '@/components/domain-input/DomainInputHero'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Free MX Lookup Tool | Sendmarc Tools',
  description:
    'Look up MX records for any domain. Find mail exchange servers and email providers. Free online tool.',
}

export default function MXLookupPage() {
  return (
    <div className="min-h-screen">
      <section className="gradient-hero text-white py-20">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Free MX Record Lookup
            </h1>
            <p className="text-xl text-white/80 mb-8">
              Look up MX records for any domain. Find mail exchange servers and
              identify email providers.
            </p>
            <DomainInputHero />
          </div>
        </div>
      </section>
    </div>
  )
}

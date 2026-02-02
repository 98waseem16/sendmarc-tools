import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import type { CTA } from '@/types'

interface ContextualCTAProps {
  cta: CTA
  variant?: 'inline' | 'banner' | 'card'
}

export function ContextualCTA({ cta, variant = 'banner' }: ContextualCTAProps) {
  if (cta.type === 'none') {
    return null
  }

  if (variant === 'banner') {
    return (
      <section className="py-16 bg-sendmarc-blue-950 text-white">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">{cta.headline}</h2>
            <p className="text-xl text-white/80 mb-8">{cta.message}</p>
            <Button
              variant="primary"
              size="lg"
              href={cta.buttonUrl}
              className="bg-white text-sendmarc-blue-950 hover:bg-sendmarc-gray-100"
            >
              {cta.buttonText}
            </Button>
          </div>
        </div>
      </section>
    )
  }

  if (variant === 'card') {
    return (
      <Card variant="dark" padding="lg" className="text-center">
        <h3 className="text-2xl font-bold mb-3 text-white">{cta.headline}</h3>
        <p className="text-white/80 mb-6">{cta.message}</p>
        <Button
          variant="primary"
          size="lg"
          href={cta.buttonUrl}
          className="bg-white text-sendmarc-blue-950 hover:bg-sendmarc-gray-100"
        >
          {cta.buttonText}
        </Button>
      </Card>
    )
  }

  // Inline variant
  return (
    <div className="p-6 bg-sendmarc-blue-50 rounded-lg border border-sendmarc-blue-200">
      <h3 className="text-lg font-semibold mb-2 text-sendmarc-blue-950">
        {cta.headline}
      </h3>
      <p className="text-sm text-sendmarc-gray-700 mb-4">{cta.message}</p>
      <Button variant="primary" size="md" href={cta.buttonUrl}>
        {cta.buttonText}
      </Button>
    </div>
  )
}

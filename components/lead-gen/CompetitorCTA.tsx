import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import type { CompetitorDetection } from '@/types'

interface CompetitorCTAProps {
  competitor: CompetitorDetection
}

export function CompetitorCTA({ competitor }: CompetitorCTAProps) {
  if (!competitor.detected) {
    return null
  }

  const competitorName =
    competitor.detected.charAt(0).toUpperCase() + competitor.detected.slice(1)

  return (
    <Card variant="dark" padding="lg" className="border-2 border-sendmarc-warning">
      <div className="text-center">
        <h3 className="text-2xl font-bold mb-3 text-white">
          Using {competitorName} for DMARC?
        </h3>
        <p className="text-white/80 mb-6">
          Sendmarc customers typically save 30-50% on their annual DMARC costs
          while getting faster support and easier management.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            variant="primary"
            size="lg"
            href={`/compare/sendmarc-vs-${competitor.detected}`}
            className="bg-white text-sendmarc-blue-950 hover:bg-sendmarc-gray-100"
          >
            Compare Pricing
          </Button>
          <Button
            variant="outline"
            size="lg"
            href="https://sendmarc.com/demo"
            className="border-white text-white hover:bg-white/10"
          >
            Schedule Demo
          </Button>
        </div>
      </div>
    </Card>
  )
}

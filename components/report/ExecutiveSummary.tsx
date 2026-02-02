import { Card } from '@/components/ui/Card'
import { ScoreCircle } from '@/components/ui/ScoreCircle'
import { Badge } from '@/components/ui/Badge'
import { CheckCircle, AlertTriangle, XCircle } from 'lucide-react'
import type { AnalysisResponse } from '@/types'

interface ExecutiveSummaryProps {
  analysis: AnalysisResponse
}

export function ExecutiveSummary({ analysis }: ExecutiveSummaryProps) {
  const { overall, domain } = analysis

  const riskLevelColors = {
    low: 'success',
    medium: 'warning',
    high: 'warning',
    critical: 'error',
  } as const

  const riskLevelLabels = {
    low: 'Low Risk',
    medium: 'Medium Risk',
    high: 'High Risk',
    critical: 'Critical Risk',
  }

  return (
    <Card variant="dark" padding="lg" className="mb-8">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-shrink-0">
          <ScoreCircle
            score={overall.score}
            maxScore={100}
            size="lg"
            label={riskLevelLabels[overall.riskLevel]}
          />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <Badge
              status={riskLevelColors[overall.riskLevel]}
              variant="solid"
              size="md"
            >
              {riskLevelLabels[overall.riskLevel]}
            </Badge>
          </div>
          <p className="text-white/90 text-lg mb-6 leading-relaxed">
            {overall.humanSummary}
          </p>
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-sendmarc-success" />
              <span className="text-white/90">
                {overall.summary.good.length} passed
              </span>
            </div>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-sendmarc-warning" />
              <span className="text-white/90">
                {overall.summary.warnings.length} warnings
              </span>
            </div>
            <div className="flex items-center gap-2">
              <XCircle className="w-5 h-5 text-sendmarc-error" />
              <span className="text-white/90">
                {overall.summary.critical.length} issues
              </span>
            </div>
          </div>
          <button className="btn btn-primary btn-lg">
            Get Help with DMARC →
          </button>
        </div>
      </div>
    </Card>
  )
}

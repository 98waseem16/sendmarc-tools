import { Card } from '@/components/ui/Card'
import { StatusIcon } from '@/components/ui/StatusIcon'
import type { AnalysisResponse } from '@/types'

interface StatusOverviewProps {
  analysis: AnalysisResponse
}

function StatusCard({
  protocol,
  score,
  maxScore,
  status,
  label,
}: {
  protocol: string
  score: number
  maxScore: number
  status: 'pass' | 'fail' | 'warning' | 'info'
  label?: string
}) {
  return (
    <Card variant="dark" padding="md" className="text-center">
      <div className="flex items-center justify-center mb-2">
        <StatusIcon status={status} size="sm" />
      </div>
      <h3 className="font-semibold text-white mb-1">{protocol}</h3>
      <div className="text-2xl font-bold text-white mb-1">
        {score}/{maxScore}
      </div>
      {label && (
        <div className="text-sm text-white/70">{label}</div>
      )}
    </Card>
  )
}

export function StatusOverview({ analysis }: StatusOverviewProps) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Status Overview</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatusCard
          protocol="DMARC"
          score={analysis.dmarc.score}
          maxScore={5}
          status={analysis.dmarc.status === 'valid' ? 'pass' : analysis.dmarc.status === 'missing' ? 'fail' : 'warning'}
        />
        <StatusCard
          protocol="SPF"
          score={analysis.spf.score}
          maxScore={5}
          status={analysis.spf.status === 'valid' ? 'pass' : analysis.spf.status === 'missing' ? 'fail' : 'warning'}
        />
        <StatusCard
          protocol="DKIM"
          score={analysis.dkim.score}
          maxScore={5}
          status={analysis.dkim.status === 'found' ? 'pass' : analysis.dkim.status === 'missing' ? 'fail' : 'warning'}
        />
        <StatusCard
          protocol="MX"
          score={analysis.mx.score}
          maxScore={5}
          status={analysis.mx.status === 'valid' ? 'pass' : 'fail'}
        />
        <StatusCard
          protocol="MTA-STS"
          score={analysis.mtaSts.score}
          maxScore={5}
          status={analysis.mtaSts.status === 'enforcing' ? 'pass' : analysis.mtaSts.status === 'missing' ? 'fail' : 'warning'}
        />
        <StatusCard
          protocol="TLS-RPT"
          score={analysis.tlsRpt.score}
          maxScore={5}
          status={analysis.tlsRpt.status === 'valid' ? 'pass' : 'fail'}
        />
        <StatusCard
          protocol="BIMI"
          score={analysis.bimi.score}
          maxScore={5}
          status={analysis.bimi.status === 'valid' ? 'pass' : 'fail'}
        />
        <StatusCard
          protocol="Blacklist"
          score={analysis.blacklist.status === 'clean' ? 5 : analysis.blacklist.status === 'listed' ? 0 : 3}
          maxScore={5}
          status={analysis.blacklist.status === 'clean' ? 'pass' : analysis.blacklist.status === 'listed' ? 'fail' : 'info'}
          label={analysis.blacklist.status === 'clean' ? 'Clean' : analysis.blacklist.status === 'listed' ? 'Listed' : 'Checking'}
        />
      </div>
    </div>
  )
}

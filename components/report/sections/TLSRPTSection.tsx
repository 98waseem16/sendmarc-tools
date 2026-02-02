import { Accordion } from '@/components/ui/Accordion'
import { CopyButton } from '@/components/ui/CopyButton'
import { StatusIcon } from '@/components/ui/StatusIcon'
import type { TLSRPTAnalysis } from '@/types'

interface TLSRPTSectionProps {
  analysis: TLSRPTAnalysis
}

export function TLSRPTSection({ analysis }: TLSRPTSectionProps) {
  const statusMap: Record<string, 'pass' | 'fail' | 'warning' | 'info'> = {
    valid: 'pass',
    missing: 'fail',
  }

  const statusLabel = analysis.status === 'valid' ? 'Configured' : 'Not Found'

  return (
    <Accordion
      title="TLS-RPT (TLS Reporting)"
      subtitle={statusLabel}
      status={statusMap[analysis.status] || 'info'}
    >
      {analysis.record && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-sendmarc-gray-600">
              Record:
            </label>
            <CopyButton text={analysis.record} variant="icon" />
          </div>
          <div className="dns-record font-mono text-sm">{analysis.record}</div>
        </div>
      )}

      {analysis.reportingAddresses.length > 0 && (
        <div className="mb-6">
          <h4 className="font-semibold mb-3">Reporting Addresses:</h4>
          <ul className="space-y-1">
            {analysis.reportingAddresses.map((address, index) => (
              <li key={index} className="text-sm text-sendmarc-gray-700">
                {address}
              </li>
            ))}
          </ul>
        </div>
      )}

      {analysis.checks.length > 0 && (
        <div>
          <h4 className="font-semibold mb-3">Status Checks:</h4>
          <div className="space-y-2">
            {analysis.checks.map((check) => (
              <div
                key={check.id}
                className="flex items-start gap-3 p-3 bg-sendmarc-gray-50 rounded-lg"
              >
                <StatusIcon status={check.status} size="sm" className="mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-sendmarc-blue-950">
                    {check.message}
                  </p>
                  {check.details && (
                    <p className="text-sm text-sendmarc-gray-600 mt-1">
                      {check.details}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Accordion>
  )
}

import { Accordion } from '@/components/ui/Accordion'
import { CopyButton } from '@/components/ui/CopyButton'
import { StatusIcon } from '@/components/ui/StatusIcon'
import type { BIMIAnalysis } from '@/types'

interface BIMISectionProps {
  analysis: BIMIAnalysis
}

export function BIMISection({ analysis }: BIMISectionProps) {
  const statusMap: Record<string, 'pass' | 'fail' | 'warning' | 'info'> = {
    valid: 'pass',
    missing: 'fail',
  }

  const statusLabel = analysis.status === 'valid' ? 'Configured' : 'Not Found'

  return (
    <Accordion
      title="BIMI (Brand Indicators for Message Identification)"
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

      {(analysis.logoUrl || analysis.certificateUrl) && (
        <div className="mb-6">
          <h4 className="font-semibold mb-3">Configuration:</h4>
          <table className="data-table">
            <tbody>
              {analysis.logoUrl && (
                <tr>
                  <td className="font-medium">Logo URL</td>
                  <td>
                    <a
                      href={analysis.logoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sendmarc-blue-500 hover:text-sendmarc-blue-600"
                    >
                      {analysis.logoUrl}
                    </a>
                  </td>
                </tr>
              )}
              {analysis.certificateUrl && (
                <tr>
                  <td className="font-medium">Certificate URL</td>
                  <td>
                    <a
                      href={analysis.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sendmarc-blue-500 hover:text-sendmarc-blue-600"
                    >
                      {analysis.certificateUrl}
                    </a>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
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

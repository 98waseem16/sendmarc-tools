import { Accordion } from '@/components/ui/Accordion'
import { StatusIcon } from '@/components/ui/StatusIcon'
import { Badge } from '@/components/ui/Badge'
import type { MXAnalysis } from '@/types'

interface MXSectionProps {
  analysis: MXAnalysis
}

export function MXSection({ analysis }: MXSectionProps) {
  const statusMap: Record<string, 'pass' | 'fail' | 'warning' | 'info'> = {
    valid: 'pass',
    missing: 'fail',
    invalid: 'fail',
  }

  const statusLabel =
    analysis.status === 'valid' ? 'Configured' : 'Not Found'

  return (
    <Accordion
      title="MX Records"
      subtitle={statusLabel}
      status={statusMap[analysis.status] || 'info'}
    >
      {analysis.records.length > 0 && (
        <div className="mb-6">
          <h4 className="font-semibold mb-3">Mail Exchange Records:</h4>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Priority</th>
                  <th>Hostname</th>
                  <th>Provider</th>
                </tr>
              </thead>
              <tbody>
                {analysis.records
                  .sort((a, b) => a.priority - b.priority)
                  .map((record, index) => (
                    <tr key={index}>
                      <td>{record.priority}</td>
                      <td className="font-mono text-sm">{record.hostname}</td>
                      <td>
                        {analysis.provider && index === 0 ? (
                          <Badge status="info" variant="soft" size="sm">
                            {analysis.provider}
                          </Badge>
                        ) : (
                          '-'
                        )}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {analysis.provider && (
        <div className="mb-6">
          <div className="p-4 bg-sendmarc-gray-50 rounded-lg">
            <p className="text-sm text-sendmarc-gray-700">
              <strong>Detected Provider:</strong> {analysis.provider}
            </p>
          </div>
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

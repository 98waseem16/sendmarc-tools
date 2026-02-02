import { Accordion } from '@/components/ui/Accordion'
import { CopyButton } from '@/components/ui/CopyButton'
import { StatusIcon } from '@/components/ui/StatusIcon'
import type { MTASTSAnalysis } from '@/types'

interface MTASTSSectionProps {
  analysis: MTASTSAnalysis
}

export function MTASTSSection({ analysis }: MTASTSSectionProps) {
  const statusMap: Record<string, 'pass' | 'fail' | 'warning' | 'info'> = {
    enforcing: 'pass',
    testing: 'warning',
    none: 'info',
    missing: 'fail',
  }

  const statusLabel =
    analysis.status === 'enforcing'
      ? 'Enforcing'
      : analysis.status === 'testing'
      ? 'Testing'
      : analysis.status === 'none'
      ? 'None'
      : 'Not Found'

  return (
    <Accordion
      title="MTA-STS (Mail Transfer Agent Strict Transport Security)"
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

      {analysis.policy && (
        <div className="mb-6">
          <h4 className="font-semibold mb-3">Policy:</h4>
          <table className="data-table">
            <tbody>
              <tr>
                <td className="font-medium">Mode</td>
                <td>
                  {analysis.policy.mode}
                  {analysis.policy.mode === 'enforce' && (
                    <span className="ml-2 text-sendmarc-success">✓</span>
                  )}
                </td>
              </tr>
              <tr>
                <td className="font-medium">Max Age</td>
                <td>{analysis.policy.maxAge} seconds</td>
              </tr>
              <tr>
                <td className="font-medium">MX Records</td>
                <td>
                  {analysis.policy.mx.length > 0
                    ? analysis.policy.mx.join(', ')
                    : 'Not specified'}
                </td>
              </tr>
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

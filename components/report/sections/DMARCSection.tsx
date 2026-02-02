import { Accordion } from '@/components/ui/Accordion'
import { CopyButton } from '@/components/ui/CopyButton'
import { StatusIcon } from '@/components/ui/StatusIcon'
import { Badge } from '@/components/ui/Badge'
import type { DMARCAnalysis } from '@/types'

interface DMARCSectionProps {
  analysis: DMARCAnalysis
}

export function DMARCSection({ analysis }: DMARCSectionProps) {
  const statusMap: Record<string, 'pass' | 'fail' | 'warning' | 'info'> = {
    valid: 'pass',
    missing: 'fail',
    invalid: 'fail',
  }

  const statusLabel = analysis.status === 'valid' 
    ? 'Configured' 
    : analysis.status === 'missing' 
    ? 'Not Found' 
    : 'Invalid'

  return (
    <Accordion
      title="DMARC (Domain-based Message Authentication)"
      subtitle={statusLabel}
      status={statusMap[analysis.status] || 'info'}
      defaultOpen={true}
    >
      {analysis.record && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-sendmarc-gray-600">
              Record:
            </label>
            <CopyButton text={analysis.record} variant="icon" />
          </div>
          <div className="dns-record font-mono text-sm">
            {analysis.record}
          </div>
        </div>
      )}

      {analysis.parsed && (
        <div className="mb-6">
          <h4 className="font-semibold mb-3">Parsed Values:</h4>
          <table className="data-table">
            <tbody>
              <tr>
                <td className="font-medium">Policy</td>
                <td>
                  {analysis.parsed.policy}
                  {analysis.parsed.policy === 'reject' && (
                    <span className="ml-2">
                      <Badge status="success" variant="soft">
                        Recommended
                      </Badge>
                    </span>
                  )}
                </td>
              </tr>
              <tr>
                <td className="font-medium">Subdomain Policy</td>
                <td>
                  {analysis.parsed.subdomainPolicy || 'Inherits from parent'}
                </td>
              </tr>
              <tr>
                <td className="font-medium">Percentage</td>
                <td>{analysis.parsed.percentage}%</td>
              </tr>
              <tr>
                <td className="font-medium">Reports To</td>
                <td>
                  {analysis.parsed.aggregateReports.length > 0
                    ? analysis.parsed.aggregateReports.join(', ')
                    : 'Not configured'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {analysis.checks.length > 0 && (
        <div className="mb-6">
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
                  {check.learnMoreUrl && (
                    <a
                      href={check.learnMoreUrl}
                      className="text-sm text-sendmarc-blue-500 hover:text-sendmarc-blue-600 mt-1 inline-block"
                    >
                      Learn more →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {analysis.recommendations.length > 0 && (
        <div>
          <h4 className="font-semibold mb-3">Recommendations:</h4>
          <ul className="space-y-2">
            {analysis.recommendations.map((rec, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-sendmarc-blue-500 mt-1">•</span>
                <span className="text-sm text-sendmarc-gray-700">{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Accordion>
  )
}

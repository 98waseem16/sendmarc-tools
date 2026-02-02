import { Accordion } from '@/components/ui/Accordion'
import { StatusIcon } from '@/components/ui/StatusIcon'
import { Badge } from '@/components/ui/Badge'
import { Tooltip } from '@/components/ui/Tooltip'
import type { DKIMAnalysis } from '@/types'

interface DKIMSectionProps {
  analysis: DKIMAnalysis
}

export function DKIMSection({ analysis }: DKIMSectionProps) {
  const statusMap: Record<string, 'pass' | 'fail' | 'warning' | 'info'> = {
    found: 'pass',
    partial: 'warning',
    missing: 'fail',
  }

  const statusLabel =
    analysis.status === 'found'
      ? 'Configured'
      : analysis.status === 'partial'
      ? 'Partial'
      : 'Not Found'

  const foundSelectors = analysis.selectors.filter((s) => s.status === 'found')
  const totalChecked = analysis.selectors.length

  return (
    <Accordion
      title="DKIM (DomainKeys Identified Mail)"
      subtitle={statusLabel}
      status={statusMap[analysis.status] || 'info'}
    >
      {foundSelectors.length > 0 ? (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold">DKIM Keys Found:</h4>
            {totalChecked > foundSelectors.length && (
              <span className="text-sm text-sendmarc-gray-600">
                {foundSelectors.length} of {totalChecked} selectors found
              </span>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Selector</th>
                  <th>Provider</th>
                  <th>Key Length</th>
                  <th>Algorithm</th>
                </tr>
              </thead>
              <tbody>
                {foundSelectors.map((selector) => (
                  <tr key={selector.selector}>
                    <td className="font-mono text-sm">{selector.selector}</td>
                    <td>
                      {selector.provider ? (
                        <span className="text-sm text-sendmarc-gray-700">{selector.provider}</span>
                      ) : (
                        <span className="text-sm text-sendmarc-gray-400">Unknown</span>
                      )}
                    </td>
                    <td>
                      {selector.keyLength ? (
                        <div className="flex items-center gap-2">
                          <span>{selector.keyLength}-bit</span>
                          {selector.keyLength >= 2048 ? (
                            <Badge status="success" variant="soft" size="sm">
                              ✓
                            </Badge>
                          ) : selector.supports2048 && selector.provider ? (
                            <Tooltip content={selector.recommendation || `${selector.provider} supports 2048-bit keys. It's recommended to upgrade from ${selector.keyLength}-bit to 2048-bit for better security.`}>
                              <span className="inline-block cursor-help">
                                <Badge status="warning" variant="soft" size="sm">
                                  ⚠ 2048
                                </Badge>
                              </span>
                            </Tooltip>
                          ) : (
                            <Badge status="warning" variant="soft" size="sm">
                              ⚠
                            </Badge>
                          )}
                        </div>
                      ) : (
                        '-'
                      )}
                    </td>
                    <td>{selector.algorithm || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="mb-6">
          <p className="text-sendmarc-gray-600">
            No DKIM keys found. {totalChecked > 0 && `Checked ${totalChecked} common selectors.`}
          </p>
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

import { Accordion } from '@/components/ui/Accordion'
import { StatusIcon } from '@/components/ui/StatusIcon'
import { Badge } from '@/components/ui/Badge'
import type { BlacklistAnalysis } from '@/types'

interface BlacklistSectionProps {
  analysis: BlacklistAnalysis
}

export function BlacklistSection({ analysis }: BlacklistSectionProps) {
  const statusMap: Record<string, 'pass' | 'fail' | 'warning' | 'info'> = {
    clean: 'pass',
    listed: 'fail',
    checking: 'info',
    error: 'warning',
  }

  const statusLabel =
    analysis.status === 'clean'
      ? 'Clean'
      : analysis.status === 'listed'
      ? 'Listed'
      : analysis.status === 'checking'
      ? 'Checking...'
      : 'Error'

  return (
    <Accordion
      title="Blacklist Status"
      subtitle={statusLabel}
      status={statusMap[analysis.status] || 'info'}
    >
      {analysis.status === 'checking' && (
        <div className="mb-6">
          <div className="p-4 bg-sendmarc-gray-50 rounded-lg">
            <p className="text-sm text-sendmarc-gray-700">
              Checking {analysis.checkedCount} blacklists...
            </p>
          </div>
        </div>
      )}

      {analysis.status === 'listed' && analysis.listedOn.length > 0 && (
        <div className="mb-6">
          <h4 className="font-semibold mb-3 text-sendmarc-error">
            Listed on {analysis.listedOn.length} blacklist(s):
          </h4>
          <ul className="space-y-2">
            {analysis.listedOn.map((list, index) => (
              <li key={index}>
                <Badge status="error" variant="soft">
                  {list}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      )}

      {analysis.status === 'clean' && (
        <div className="mb-6">
          <div className="p-4 bg-sendmarc-success-light rounded-lg">
            <p className="text-sm text-green-800">
              ✓ Your IP address is not listed on any major blacklists.
            </p>
          </div>
        </div>
      )}

      {analysis.results && analysis.results.length > 0 && (
        <div>
          <h4 className="font-semibold mb-3">Blacklist Results:</h4>
          <div className="space-y-2">
            {analysis.results.map((result, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-sendmarc-gray-50 rounded-lg"
              >
                <div>
                  <p className="text-sm font-medium text-sendmarc-blue-950">
                    {result.name}
                  </p>
                  {result.description && (
                    <p className="text-xs text-sendmarc-gray-600 mt-1">
                      {result.description}
                    </p>
                  )}
                </div>
                {result.listed ? (
                  <Badge status="error" variant="soft" size="sm">
                    Listed
                  </Badge>
                ) : (
                  <Badge status="success" variant="soft" size="sm">
                    Clean
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </Accordion>
  )
}

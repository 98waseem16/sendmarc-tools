import { Accordion } from '@/components/ui/Accordion'
import { CopyButton } from '@/components/ui/CopyButton'
import { StatusIcon } from '@/components/ui/StatusIcon'
import { Badge } from '@/components/ui/Badge'
import { Tooltip } from '@/components/ui/Tooltip'
import type { SPFAnalysis } from '@/types'

interface SPFSectionProps {
  analysis: SPFAnalysis
}

export function SPFSection({ analysis }: SPFSectionProps) {
  const statusMap: Record<string, 'pass' | 'fail' | 'warning' | 'info'> = {
    valid: 'pass',
    missing: 'fail',
    invalid: 'fail',
    permerror: 'fail',
    temperror: 'warning',
  }

  const statusLabel = analysis.status === 'valid'
    ? 'Valid'
    : analysis.status === 'missing'
    ? 'Not Found'
    : analysis.status === 'permerror'
    ? 'Permanent Error'
    : analysis.status === 'temperror'
    ? 'Temporary Error'
    : 'Invalid'

  return (
    <Accordion
      title="SPF (Sender Policy Framework)"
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
          <div className="dns-record font-mono text-sm">
            {analysis.record}
          </div>
        </div>
      )}

      {analysis.parsed && (
        <div className="mb-6">
          <h4 className="font-semibold mb-3">Lookup Analysis:</h4>
          <div className="p-4 bg-sendmarc-gray-50 rounded-lg">
            <p className="text-sm text-sendmarc-gray-700 mb-2">
              Used: <strong>{analysis.parsed.lookupCount}</strong> of{' '}
              <strong>{analysis.parsed.maxLookups}</strong> lookups
            </p>
            {analysis.parsed.lookupCount < 8 && (
              <p className="text-sm text-sendmarc-success">
                ✅ Plenty of room for additional services
              </p>
            )}
          </div>
        </div>
      )}

      {analysis.detectedServices.length > 0 && (
        <div className="mb-6">
          <h4 className="font-semibold mb-3">Detected Services:</h4>
          <div className="space-y-2">
            {analysis.detectedServices.map((service, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 bg-sendmarc-gray-50 rounded-lg"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-sendmarc-blue-950">
                      {service.name}
                    </span>
                    {service.requiresSubdomain && (
                      <Tooltip
                        content={service.subdomainWarning || `${service.name} uses subdomain alignment. This include may not be necessary if you're using a subdomain for sending.`}
                        maxWidth={300}
                      >
                        <span className="inline-block cursor-help">
                          <Badge status="info" variant="soft" size="sm">
                            Subdomain
                          </Badge>
                        </span>
                      </Tooltip>
                    )}
                    <Badge
                      status={service.status === 'good' ? 'success' : service.status === 'caution' ? 'warning' : 'error'}
                      variant="soft"
                      size="sm"
                    >
                      {service.status}
                    </Badge>
                  </div>
                  <p className="text-xs font-mono text-sendmarc-gray-600">
                    {service.include}
                  </p>
                  {service.note && (
                    <p className="text-sm text-sendmarc-gray-600 mt-1">
                      {service.note}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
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

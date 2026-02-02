import { Accordion } from '@/components/ui/Accordion'
import { Badge } from '@/components/ui/Badge'
import type { DNSAnalysis } from '@/types'

interface DNSSectionProps {
  analysis: DNSAnalysis
}

export function DNSSection({ analysis }: DNSSectionProps) {
  return (
    <Accordion
      title="DNS Infrastructure"
      subtitle={analysis.provider || 'Unknown Provider'}
      status="info"
    >
      {analysis.provider && (
        <div className="mb-6">
          <div className="p-4 bg-sendmarc-gray-50 rounded-lg">
            <p className="text-sm text-sendmarc-gray-700">
              <strong>DNS Provider:</strong>{' '}
              <Badge status="info" variant="soft" size="sm">
                {analysis.provider}
              </Badge>
            </p>
          </div>
        </div>
      )}

      {analysis.nameservers.length > 0 && (
        <div className="mb-6">
          <h4 className="font-semibold mb-3">Name Servers:</h4>
          <ul className="space-y-1">
            {analysis.nameservers.map((ns, index) => (
              <li key={index} className="font-mono text-sm text-sendmarc-gray-700">
                {ns}
              </li>
            ))}
          </ul>
        </div>
      )}

      {(analysis.aRecord || analysis.aaaaRecord) && (
        <div className="mb-6">
          <h4 className="font-semibold mb-3">IP Addresses:</h4>
          <table className="data-table">
            <tbody>
              {analysis.aRecord && (
                <tr>
                  <td className="font-medium">A Record (IPv4)</td>
                  <td className="font-mono text-sm">{analysis.aRecord}</td>
                </tr>
              )}
              {analysis.aaaaRecord && (
                <tr>
                  <td className="font-medium">AAAA Record (IPv6)</td>
                  <td className="font-mono text-sm">{analysis.aaaaRecord}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </Accordion>
  )
}

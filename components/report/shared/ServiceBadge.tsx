import { Badge } from '@/components/ui/Badge'
import type { DetectedService } from '@/types'

interface ServiceBadgeProps {
  service: DetectedService
  size?: 'sm' | 'md'
}

export function ServiceBadge({ service, size = 'md' }: ServiceBadgeProps) {
  const statusColors = {
    good: 'success',
    caution: 'warning',
    warning: 'error',
  } as const

  return (
    <div className="flex items-center gap-2 p-3 bg-sendmarc-gray-50 rounded-lg">
      <Badge
        status={statusColors[service.status] || 'info'}
        variant="soft"
        size={size}
      >
        {service.name}
      </Badge>
      {service.note && (
        <p className="text-sm text-sendmarc-gray-600">{service.note}</p>
      )}
    </div>
  )
}

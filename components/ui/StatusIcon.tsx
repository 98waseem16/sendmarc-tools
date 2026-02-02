import { CheckCircle, XCircle, AlertTriangle, Info, Circle } from 'lucide-react'

interface StatusIconProps {
  status: 'pass' | 'fail' | 'warning' | 'info' | 'neutral'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function StatusIcon({
  status,
  size = 'md',
  className = '',
}: StatusIconProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  }

  const colorClasses = {
    pass: 'text-sendmarc-success',
    fail: 'text-sendmarc-error',
    warning: 'text-sendmarc-warning',
    info: 'text-sendmarc-info',
    neutral: 'text-sendmarc-gray-400',
  }

  const IconComponent = {
    pass: CheckCircle,
    fail: XCircle,
    warning: AlertTriangle,
    info: Info,
    neutral: Circle,
  }[status]

  const classes = `${sizeClasses[size]} ${colorClasses[status]} ${className}`

  return <IconComponent className={classes} />
}

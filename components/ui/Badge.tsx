import { ReactNode } from 'react'

interface BadgeProps {
  status: 'success' | 'error' | 'warning' | 'info' | 'neutral'
  variant?: 'solid' | 'soft' | 'outline'
  size?: 'sm' | 'md'
  children: ReactNode
  icon?: ReactNode
}

export function Badge({
  status,
  variant = 'solid',
  size = 'md',
  children,
  icon,
}: BadgeProps) {
  const baseClasses = 'badge'
  const sizeClasses = {
    sm: 'text-xs px-1.5 py-0.5',
    md: 'text-sm px-2 py-0.5',
  }

  const statusClasses = {
    solid: {
      success: 'badge-success',
      error: 'badge-error',
      warning: 'badge-warning',
      info: 'badge-info',
      neutral: 'bg-sendmarc-gray-200 text-sendmarc-gray-700',
    },
    soft: {
      success: 'badge-success-light',
      error: 'badge-error-light',
      warning: 'badge-warning-light',
      info: 'bg-sendmarc-info-light text-sendmarc-blue-800',
      neutral: 'bg-sendmarc-gray-100 text-sendmarc-gray-700',
    },
    outline: {
      success: 'border border-sendmarc-success text-sendmarc-success bg-transparent',
      error: 'border border-sendmarc-error text-sendmarc-error bg-transparent',
      warning: 'border border-sendmarc-warning text-sendmarc-warning bg-transparent',
      info: 'border border-sendmarc-info text-sendmarc-info bg-transparent',
      neutral: 'border border-sendmarc-gray-300 text-sendmarc-gray-700 bg-transparent',
    },
  }

  const classes = `${baseClasses} ${sizeClasses[size]} ${statusClasses[variant][status]}`

  return (
    <span className={classes}>
      {icon && <span className="mr-1">{icon}</span>}
      {children}
    </span>
  )
}

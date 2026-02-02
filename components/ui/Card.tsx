import { ReactNode } from 'react'

interface CardProps {
  variant?: 'light' | 'dark'
  padding?: 'sm' | 'md' | 'lg' | 'none'
  rounded?: 'md' | 'lg' | 'xl' | '2xl'
  shadow?: 'none' | 'sm' | 'md' | 'lg'
  children: ReactNode
  className?: string
}

export function Card({
  variant = 'light',
  padding = 'md',
  rounded = 'lg',
  shadow = 'md',
  children,
  className = '',
}: CardProps) {
  const baseClasses = variant === 'dark' ? 'card-dark' : 'card'
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    none: '',
  }
  const roundedClasses = {
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    '2xl': 'rounded-2xl',
  }
  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
  }

  const classes = `${baseClasses} ${paddingClasses[padding]} ${roundedClasses[rounded]} ${shadowClasses[shadow]} ${className}`

  return <div className={classes}>{children}</div>
}

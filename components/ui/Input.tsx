import { InputHTMLAttributes, ReactNode } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  clearable?: boolean
  onClear?: () => void
}

export function Input({
  label,
  error,
  helperText,
  icon,
  iconPosition = 'left',
  clearable = false,
  onClear,
  className = '',
  ...props
}: InputProps) {
  const hasIcon = !!icon
  const inputClasses = `input ${error ? 'input-error' : ''} ${
    hasIcon && iconPosition === 'left' ? 'pl-10' : ''
  } ${hasIcon && iconPosition === 'right' ? 'pr-10' : ''} ${className}`

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-sendmarc-blue-950 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && iconPosition === 'left' && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-sendmarc-gray-400">
            {icon}
          </div>
        )}
        <input className={inputClasses} {...props} />
        {icon && iconPosition === 'right' && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-sendmarc-gray-400">
            {icon}
          </div>
        )}
        {clearable && props.value && (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-sendmarc-gray-400 hover:text-sendmarc-gray-600"
          >
            ×
          </button>
        )}
      </div>
      {error && (
        <p className="mt-1 text-sm text-sendmarc-error">{error}</p>
      )}
      {helperText && !error && (
        <p className="mt-1 text-sm text-sendmarc-gray-600">{helperText}</p>
      )}
    </div>
  )
}

'use client'

import { useState, FormEvent } from 'react'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { isValidDomain, normalizeDomain } from '@/lib/utils/domain'
import { useRouter } from 'next/navigation'

interface DomainInputProps {
  placeholder?: string
  buttonText?: string
  size?: 'md' | 'lg'
  onSubmit: (domain: string) => void
  loading?: boolean
  autoFocus?: boolean
}

export function DomainInput({
  placeholder = 'Enter your domain...',
  buttonText = 'Analyze',
  size = 'md',
  onSubmit,
  loading = false,
  autoFocus = false,
}: DomainInputProps) {
  const [domain, setDomain] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError('')

    const normalized = normalizeDomain(domain)
    
    if (!isValidDomain(normalized)) {
      setError('Please enter a valid domain name')
      return
    }

    onSubmit(normalized)
  }

  const handleChange = (value: string) => {
    setDomain(value)
    if (error) setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex gap-2">
        <div className="flex-1">
          <Input
            type="text"
            value={domain}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={placeholder}
            error={error}
            icon={<Search className="w-5 h-5" />}
            iconPosition="left"
            autoFocus={autoFocus}
            className={size === 'lg' ? 'text-lg py-3' : ''}
            disabled={loading}
          />
        </div>
        <Button
          type="submit"
          variant="primary"
          size={size}
          loading={loading}
          disabled={loading || !domain.trim()}
        >
          {buttonText}
        </Button>
      </div>
      {size === 'lg' && (
        <p className="text-sm text-white/70 mt-2 text-center">
          e.g., example.com
        </p>
      )}
    </form>
  )
}

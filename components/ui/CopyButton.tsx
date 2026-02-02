'use client'

import { useState } from 'react'
import { Copy, Check } from 'lucide-react'

interface CopyButtonProps {
  text: string
  variant?: 'icon' | 'text' | 'button'
  onCopy?: () => void
  className?: string
}

export function CopyButton({
  text,
  variant = 'icon',
  onCopy,
  className = '',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      onCopy?.()
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  if (variant === 'icon') {
    return (
      <button
        onClick={handleCopy}
        className={`copy-btn ${className}`}
        aria-label="Copy to clipboard"
      >
        {copied ? (
          <Check className="w-4 h-4 text-sendmarc-success" />
        ) : (
          <Copy className="w-4 h-4" />
        )}
      </button>
    )
  }

  if (variant === 'text') {
    return (
      <button
        onClick={handleCopy}
        className={`text-sm text-sendmarc-blue-500 hover:text-sendmarc-blue-600 flex items-center gap-1 ${className}`}
      >
        {copied ? (
          <>
            <Check className="w-4 h-4" />
            Copied!
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" />
            Copy
          </>
        )}
      </button>
    )
  }

  return (
    <button
      onClick={handleCopy}
      className={`btn btn-secondary btn-sm flex items-center gap-2 ${className}`}
    >
      {copied ? (
        <>
          <Check className="w-4 h-4" />
          Copied!
        </>
      ) : (
        <>
          <Copy className="w-4 h-4" />
          Copy
        </>
      )}
    </button>
  )
}

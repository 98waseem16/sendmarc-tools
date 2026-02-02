'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/Button'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Analysis error:', error)
  }, [error])

  return (
    <div className="min-h-screen bg-sendmarc-gray-50 flex items-center justify-center">
      <div className="container-main">
        <div className="card p-8 text-center max-w-md mx-auto">
          <h2 className="text-2xl font-bold mb-4">Error Loading Analysis</h2>
          <p className="text-sendmarc-gray-600 mb-6">
            {error.message || 'Failed to load domain analysis'}
          </p>
          <div className="flex gap-4 justify-center">
            <Button onClick={reset} variant="primary">
              Try Again
            </Button>
            <Button href="/" variant="secondary">
              Go Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

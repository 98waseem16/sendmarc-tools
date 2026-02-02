'use client'

import { useRouter } from 'next/navigation'
import { DomainInput } from './DomainInput'

export function DomainInputHero() {
  const router = useRouter()

  const handleSubmit = (domain: string) => {
    router.push(`/analyze/${domain}`)
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <DomainInput
        placeholder="Enter your domain..."
        buttonText="Analyze"
        size="lg"
        onSubmit={handleSubmit}
        autoFocus
      />
    </div>
  )
}

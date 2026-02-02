'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { CopyButton } from '@/components/ui/CopyButton'
import { Badge } from '@/components/ui/Badge'
import type { Metadata } from 'next'

export default function DKIMGeneratorPage() {
  const [domain, setDomain] = useState('')
  const [selector, setSelector] = useState('default')
  const [keySize, setKeySize] = useState<1024 | 2048>(2048)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    if (!domain || !selector) {
      setError('Please enter domain and selector')
      return
    }

    setError('')
    setLoading(true)
    setResult(null)

    try {
      const response = await fetch('/api/dkim-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain, selector, keySize }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate DKIM keys')
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate DKIM keys')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      <section className="gradient-hero text-white py-20">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Free DKIM Key Generator
            </h1>
            <p className="text-xl text-white/80 mb-8">
              Generate RSA key pairs for DKIM signing. Get your public key DNS
              record and private key for your email server.
            </p>
            <div className="space-y-4">
              <Input
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="Domain (e.g., example.com)"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleGenerate()
                }}
              />
              <div className="flex gap-4">
                <Input
                  type="text"
                  value={selector}
                  onChange={(e) => setSelector(e.target.value)}
                  placeholder="Selector (e.g., default, mail)"
                  className="flex-1"
                />
                <select
                  value={keySize}
                  onChange={(e) => setKeySize(Number(e.target.value) as 1024 | 2048)}
                  className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white"
                >
                  <option value={1024}>1024-bit</option>
                  <option value={2048}>2048-bit (Recommended)</option>
                </select>
              </div>
              <Button onClick={handleGenerate} loading={loading} disabled={loading || !domain || !selector}>
                Generate DKIM Keys
              </Button>
              {error && <p className="text-red-300">{error}</p>}
            </div>
          </div>
        </div>
      </section>

      {result && (
        <section className="py-16 bg-white">
          <div className="container-main max-w-4xl space-y-6">
            <Card padding="lg">
              <div className="mb-4">
                <Badge status="success" variant="soft" size="md">
                  Keys Generated Successfully
                </Badge>
              </div>
              <div className="mb-4">
                <h3 className="font-semibold mb-2">DNS Record:</h3>
                <div className="flex items-center gap-2">
                  <div className="flex-1 p-3 bg-sendmarc-gray-50 rounded-lg font-mono text-sm">
                    {result.selector}._domainkey.{result.domain} TXT &quot;{result.dnsRecord}&quot;
                  </div>
                  <CopyButton text={result.dnsRecord} variant="icon" />
                </div>
                <p className="text-sm text-sendmarc-gray-600 mt-2">
                  Add this TXT record to your DNS for {result.domain}
                </p>
              </div>
            </Card>

            <Card padding="lg">
              <div className="mb-4">
                <h3 className="font-semibold mb-2">Public Key (for DNS):</h3>
                <div className="flex items-center gap-2">
                  <div className="flex-1 p-3 bg-sendmarc-gray-50 rounded-lg font-mono text-sm break-all">
                    {result.publicKey}
                  </div>
                  <CopyButton text={result.publicKey} variant="icon" />
                </div>
              </div>
            </Card>

            <Card padding="lg">
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">Private Key (for Email Server):</h3>
                  <CopyButton text={result.privateKey} variant="icon" />
                </div>
                <div className="p-3 bg-sendmarc-error-light rounded-lg">
                  <p className="text-sm text-sendmarc-error-dark font-semibold mb-2">
                    ⚠️ Security Warning
                  </p>
                  <p className="text-sm text-sendmarc-error-dark">
                    Keep this private key secure! Never share it publicly or commit it to
                    version control. Store it securely on your email server.
                  </p>
                </div>
                <div className="mt-3 p-3 bg-sendmarc-gray-50 rounded-lg font-mono text-sm break-all">
                  {result.privateKey}
                </div>
              </div>
            </Card>
          </div>
        </section>
      )}
    </div>
  )
}

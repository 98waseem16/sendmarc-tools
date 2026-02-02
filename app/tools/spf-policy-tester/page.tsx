'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { StatusIcon } from '@/components/ui/StatusIcon'
import type { Metadata } from 'next'

export default function SPFPolicyTesterPage() {
  const [email, setEmail] = useState('')
  const [ip, setIp] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')

  const handleTest = async () => {
    if (!email || !ip) {
      setError('Please enter both email address and IP address')
      return
    }

    const domain = email.includes('@') ? email.split('@')[1] : email
    if (!domain || !/^(\d{1,3}\.){3}\d{1,3}$/.test(ip)) {
      setError('Please enter a valid email address and IP address')
      return
    }

    setError('')
    setLoading(true)
    setResult(null)

    try {
      const response = await fetch('/api/spf-test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain, ip }),
      })

      if (!response.ok) {
        throw new Error('Failed to test SPF policy')
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to test SPF policy')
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
              Free SPF Policy Tester
            </h1>
            <p className="text-xl text-white/80 mb-8">
              Test if a specific IP address is authorized to send email for a
              domain according to its SPF record.
            </p>
            <div className="space-y-4">
              <Input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address or domain (e.g., user@example.com or example.com)"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleTest()
                }}
              />
              <Input
                type="text"
                value={ip}
                onChange={(e) => setIp(e.target.value)}
                placeholder="IP address (e.g., 1.2.3.4)"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleTest()
                }}
              />
              <Button onClick={handleTest} loading={loading} disabled={loading || !email || !ip}>
                Test SPF Policy
              </Button>
              {error && <p className="text-red-300">{error}</p>}
            </div>
          </div>
        </div>
      </section>

      {result && (
        <section className="py-16 bg-white">
          <div className="container-main max-w-4xl">
            <Card padding="lg">
              <div className="flex items-center gap-3 mb-6">
                <StatusIcon
                  status={result.result === 'pass' ? 'pass' : result.result === 'fail' ? 'fail' : 'warning'}
                  size="lg"
                />
                <div>
                  <h2 className="text-2xl font-bold">SPF Test Result</h2>
                  <p className="text-sendmarc-gray-600">
                    IP {result.ip} for domain {result.domain}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <Badge
                  status={
                    result.result === 'pass'
                      ? 'success'
                      : result.result === 'fail'
                      ? 'error'
                      : result.result === 'softfail'
                      ? 'warning'
                      : 'info'
                  }
                  variant="solid"
                  size="md"
                >
                  {result.result.toUpperCase()}
                </Badge>
              </div>

              {result.explanation && (
                <div className="mb-6">
                  <h3 className="font-semibold mb-2">Explanation:</h3>
                  <p className="text-sendmarc-gray-700">{result.explanation}</p>
                </div>
              )}

              {result.evaluationPath && result.evaluationPath.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-3">Evaluation Path:</h3>
                  <div className="space-y-2">
                    {result.evaluationPath.map((step: string, index: number) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 p-2 bg-sendmarc-gray-50 rounded text-sm font-mono"
                      >
                        <span className="text-sendmarc-gray-500">{index + 1}.</span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </div>
        </section>
      )}
    </div>
  )
}

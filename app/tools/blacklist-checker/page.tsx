'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { StatusIcon } from '@/components/ui/StatusIcon'
import type { BlacklistAnalysis } from '@/types'

export default function BlacklistCheckerPage() {
  const [ip, setIp] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<BlacklistAnalysis | null>(null)
  const [error, setError] = useState('')

  const handleCheck = async () => {
    if (!ip || !/^(\d{1,3}\.){3}\d{1,3}$/.test(ip)) {
      setError('Please enter a valid IP address')
      return
    }

    setError('')
    setLoading(true)
    setResult(null)

    try {
      const response = await fetch('/api/blacklist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ip }),
      })

      if (!response.ok) {
        throw new Error('Failed to check blacklists')
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to check blacklists')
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
              Free Blacklist Checker
            </h1>
            <p className="text-xl text-white/80 mb-8">
              Check if an IP address is listed on major email blacklists.
            </p>
            <div className="flex gap-2">
              <Input
                type="text"
                value={ip}
                onChange={(e) => setIp(e.target.value)}
                placeholder="Enter IP address (e.g., 1.2.3.4)"
                className="flex-1"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleCheck()
                }}
              />
              <Button
                onClick={handleCheck}
                loading={loading}
                disabled={loading || !ip}
              >
                Check
              </Button>
            </div>
            {error && <p className="text-red-300 mt-2">{error}</p>}
          </div>
        </div>
      </section>

      {result && (
        <section className="py-16 bg-white">
          <div className="container-main max-w-4xl">
            <Card padding="lg">
              <div className="flex items-center gap-3 mb-6">
                <StatusIcon
                  status={result.status === 'clean' ? 'pass' : 'fail'}
                  size="lg"
                />
                <div>
                  <h2 className="text-2xl font-bold">
                    IP: {result.ip}
                  </h2>
                  <p className="text-sendmarc-gray-600">
                    Status: {result.status === 'clean' ? 'Clean' : 'Listed'}
                  </p>
                </div>
              </div>

              {result.listedOn.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold mb-3 text-sendmarc-error">
                    Listed on {result.listedOn.length} blacklist(s):
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {result.listedOn.map((list) => (
                      <Badge key={list} status="error" variant="soft">
                        {list}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {result.results && result.results.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-3">Blacklist Results:</h3>
                  <div className="space-y-2">
                    {result.results.map((r, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-sendmarc-gray-50 rounded-lg"
                      >
                        <div>
                          <p className="font-medium">{r.name}</p>
                          {r.description && (
                            <p className="text-sm text-sendmarc-gray-600">
                              {r.description}
                            </p>
                          )}
                        </div>
                        {r.listed ? (
                          <Badge status="error" variant="soft">
                            Listed
                          </Badge>
                        ) : (
                          <Badge status="success" variant="soft">
                            Clean
                          </Badge>
                        )}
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

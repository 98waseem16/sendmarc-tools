'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { StatusIcon } from '@/components/ui/StatusIcon'
import { CopyButton } from '@/components/ui/CopyButton'
import type { Metadata } from 'next'

export default function HeaderAnalyzerPage() {
  const [headers, setHeaders] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const text = event.target?.result as string
      setHeaders(text)
    }
    reader.readAsText(file)
  }

  const handleAnalyze = async () => {
    if (!headers.trim()) {
      setError('Please paste email headers or upload a .eml file')
      return
    }

    setError('')
    setLoading(true)
    setResult(null)

    try {
      const response = await fetch('/api/header-analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ headers }),
      })

      if (!response.ok) {
        throw new Error('Failed to analyze headers')
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to analyze headers')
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
              Free Email Header Analyzer
            </h1>
            <p className="text-xl text-white/80 mb-8">
              Analyze email headers to verify authentication, trace routing, and
              identify potential issues.
            </p>
            <div className="space-y-4">
              <div className="flex gap-2">
                <input
                  type="file"
                  accept=".eml,.txt"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="btn btn-secondary text-white border-white/20 hover:bg-white/10 cursor-pointer"
                >
                  Upload .eml File
                </label>
                <span className="text-white/60 self-center">or</span>
              </div>
              <textarea
                value={headers}
                onChange={(e) => setHeaders(e.target.value)}
                placeholder="Paste email headers here..."
                className="w-full p-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 min-h-[200px] font-mono text-sm"
              />
              <Button onClick={handleAnalyze} loading={loading} disabled={loading || !headers.trim()}>
                Analyze Headers
              </Button>
              {error && <p className="text-red-300">{error}</p>}
            </div>
          </div>
        </div>
      </section>

      {result && (
        <section className="py-16 bg-white">
          <div className="container-main max-w-4xl space-y-6">
            {/* Authentication Results */}
            {result.auth && (
              <Card padding="lg">
                <h2 className="text-2xl font-bold mb-4">Authentication Results</h2>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-sendmarc-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <StatusIcon
                        status={result.auth.spf === 'pass' ? 'pass' : result.auth.spf === 'fail' ? 'fail' : 'warning'}
                        size="md"
                      />
                      <span className="font-medium">SPF</span>
                    </div>
                    <Badge
                      status={result.auth.spf === 'pass' ? 'success' : result.auth.spf === 'fail' ? 'error' : 'warning'}
                      variant="soft"
                    >
                      {result.auth.spf || 'neutral'}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-sendmarc-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <StatusIcon
                        status={result.auth.dkim === 'pass' ? 'pass' : result.auth.dkim === 'fail' ? 'fail' : 'warning'}
                        size="md"
                      />
                      <span className="font-medium">DKIM</span>
                    </div>
                    <Badge
                      status={result.auth.dkim === 'pass' ? 'success' : result.auth.dkim === 'fail' ? 'error' : 'warning'}
                      variant="soft"
                    >
                      {result.auth.dkim || 'neutral'}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-sendmarc-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <StatusIcon
                        status={result.auth.dmarc === 'pass' ? 'pass' : result.auth.dmarc === 'fail' ? 'fail' : 'warning'}
                        size="md"
                      />
                      <span className="font-medium">DMARC</span>
                    </div>
                    <Badge
                      status={result.auth.dmarc === 'pass' ? 'success' : result.auth.dmarc === 'fail' ? 'error' : 'warning'}
                      variant="soft"
                    >
                      {result.auth.dmarc || 'neutral'}
                    </Badge>
                  </div>
                </div>
              </Card>
            )}

            {/* Routing Path */}
            {result.routing && result.routing.length > 0 && (
              <Card padding="lg">
                <h2 className="text-2xl font-bold mb-4">Routing Path</h2>
                <div className="space-y-2">
                  {result.routing.map((hop: string, index: number) => (
                    <div key={index} className="flex items-center gap-2 text-sm font-mono">
                      <span className="text-sendmarc-gray-500">{index + 1}.</span>
                      <span>{hop}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Parsed Headers */}
            {result.parsed && (
              <Card padding="lg">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold">Parsed Headers</h2>
                  <CopyButton text={JSON.stringify(result.parsed, null, 2)} variant="icon" />
                </div>
                <div className="overflow-x-auto">
                  <table className="data-table">
                    <tbody>
                      {Object.entries(result.parsed).map(([key, value]) => (
                        <tr key={key}>
                          <td className="font-medium">{key}</td>
                          <td className="font-mono text-sm">{String(value)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}
          </div>
        </section>
      )}
    </div>
  )
}

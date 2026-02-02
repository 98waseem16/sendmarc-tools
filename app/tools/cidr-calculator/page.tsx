'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { CopyButton } from '@/components/ui/CopyButton'
import type { Metadata } from 'next'

type Mode = 'ip-to-cidr' | 'cidr-to-range' | 'range-to-cidr'

function ipToNumber(ip: string): number {
  const parts = ip.split('.').map(Number)
  return parts[0] * 256 ** 3 + parts[1] * 256 ** 2 + parts[2] * 256 + parts[3]
}

function numberToIp(num: number): string {
  return [
    (num >>> 24) & 255,
    (num >>> 16) & 255,
    (num >>> 8) & 255,
    num & 255,
  ].join('.')
}

function cidrToRange(cidr: string): { start: string; end: string; count: number } | null {
  const [ip, prefix] = cidr.split('/')
  if (!ip || !prefix) return null

  const prefixLength = parseInt(prefix, 10)
  if (prefixLength < 0 || prefixLength > 32) return null

  const ipNum = ipToNumber(ip)
  const mask = 0xffffffff << (32 - prefixLength)
  const network = ipNum & mask
  const broadcast = network | (~mask & 0xffffffff)

  return {
    start: numberToIp(network),
    end: numberToIp(broadcast),
    count: broadcast - network + 1,
  }
}

function rangeToCidr(start: string, end: string): string[] {
  const startNum = ipToNumber(start)
  const endNum = ipToNumber(end)

  const cidrs: string[] = []
  let current = startNum

  while (current <= endNum) {
    let prefixLength = 32
    while (prefixLength > 0) {
      const mask = 0xffffffff << (32 - prefixLength)
      const network = current & mask
      const broadcast = network | (~mask & 0xffffffff)

      if (network >= startNum && broadcast <= endNum) {
        cidrs.push(`${numberToIp(network)}/${prefixLength}`)
        current = broadcast + 1
        break
      }
      prefixLength--
    }
  }

  return cidrs
}

export default function CIDRCalculatorPage() {
  const [mode, setMode] = useState<Mode>('ip-to-cidr')
  const [input1, setInput1] = useState('')
  const [input2, setInput2] = useState('')
  const [result, setResult] = useState<string | null>(null)
  const [error, setError] = useState('')

  const handleCalculate = () => {
    setError('')
    setResult(null)

    try {
      if (mode === 'ip-to-cidr') {
        if (!input1 || !/^(\d{1,3}\.){3}\d{1,3}$/.test(input1)) {
          setError('Please enter a valid IP address')
          return
        }
        if (!input2 || isNaN(Number(input2)) || Number(input2) < 0 || Number(input2) > 32) {
          setError('Please enter a valid prefix length (0-32)')
          return
        }
        const range = cidrToRange(`${input1}/${input2}`)
        if (range) {
          setResult(`Range: ${range.start} - ${range.end}\nTotal IPs: ${range.count}`)
        }
      } else if (mode === 'cidr-to-range') {
        if (!input1 || !input1.includes('/')) {
          setError('Please enter a valid CIDR notation (e.g., 192.168.1.0/24)')
          return
        }
        const range = cidrToRange(input1)
        if (range) {
          setResult(`Start: ${range.start}\nEnd: ${range.end}\nTotal IPs: ${range.count}`)
        } else {
          setError('Invalid CIDR notation')
        }
      } else if (mode === 'range-to-cidr') {
        if (!input1 || !/^(\d{1,3}\.){3}\d{1,3}$/.test(input1)) {
          setError('Please enter a valid start IP address')
          return
        }
        if (!input2 || !/^(\d{1,3}\.){3}\d{1,3}$/.test(input2)) {
          setError('Please enter a valid end IP address')
          return
        }
        const cidrs = rangeToCidr(input1, input2)
        setResult(cidrs.join('\n'))
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Calculation failed')
    }
  }

  return (
    <div className="min-h-screen">
      <section className="gradient-hero text-white py-20">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Free CIDR Calculator
            </h1>
            <p className="text-xl text-white/80 mb-8">
              Convert between CIDR notation, IP ranges, and calculate network
              information.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-main max-w-4xl">
          <Card padding="lg">
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Mode:</label>
              <div className="flex gap-4">
                {[
                  { value: 'ip-to-cidr', label: 'IP + Prefix → Range' },
                  { value: 'cidr-to-range', label: 'CIDR → Range' },
                  { value: 'range-to-cidr', label: 'Range → CIDR' },
                ].map((m) => (
                  <label key={m.value} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      value={m.value}
                      checked={mode === m.value}
                      onChange={(e) => setMode(e.target.value as Mode)}
                      className="text-sendmarc-blue-500"
                    />
                    <span>{m.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {mode === 'ip-to-cidr' && (
                <>
                  <Input
                    type="text"
                    value={input1}
                    onChange={(e) => setInput1(e.target.value)}
                    placeholder="IP address (e.g., 192.168.1.0)"
                  />
                  <Input
                    type="number"
                    value={input2}
                    onChange={(e) => setInput2(e.target.value)}
                    placeholder="Prefix length (0-32)"
                    min="0"
                    max="32"
                  />
                </>
              )}
              {mode === 'cidr-to-range' && (
                <Input
                  type="text"
                  value={input1}
                  onChange={(e) => setInput1(e.target.value)}
                  placeholder="CIDR notation (e.g., 192.168.1.0/24)"
                />
              )}
              {mode === 'range-to-cidr' && (
                <>
                  <Input
                    type="text"
                    value={input1}
                    onChange={(e) => setInput1(e.target.value)}
                    placeholder="Start IP (e.g., 192.168.1.0)"
                  />
                  <Input
                    type="text"
                    value={input2}
                    onChange={(e) => setInput2(e.target.value)}
                    placeholder="End IP (e.g., 192.168.1.255)"
                  />
                </>
              )}

              <Button onClick={handleCalculate} disabled={!input1 || (mode === 'range-to-cidr' && !input2)}>
                Calculate
              </Button>

              {error && <p className="text-sendmarc-error">{error}</p>}

              {result && (
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">Result:</h3>
                    <CopyButton text={result} variant="icon" />
                  </div>
                  <div className="p-4 bg-sendmarc-gray-50 rounded-lg font-mono text-sm whitespace-pre-wrap">
                    {result}
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}

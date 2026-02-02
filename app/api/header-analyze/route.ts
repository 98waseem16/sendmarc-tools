import { NextRequest, NextResponse } from 'next/server'
import { rateLimit, getClientIdentifier } from '@/lib/middleware/rate-limit'

interface HeaderAnalysis {
  auth: {
    spf: 'pass' | 'fail' | 'neutral' | 'softfail' | 'none'
    dkim: 'pass' | 'fail' | 'none'
    dmarc: 'pass' | 'fail' | 'none'
  }
  routing: string[]
  parsed: Record<string, string>
}

function parseHeaders(headers: string): HeaderAnalysis {
  const lines = headers.split('\n').map((l) => l.trim()).filter(Boolean)
  const parsed: Record<string, string> = {}
  const routing: string[] = []
  
  let currentKey = ''
  let currentValue = ''

  for (const line of lines) {
    if (line.match(/^[A-Za-z-]+:/)) {
      // New header field
      if (currentKey) {
        parsed[currentKey] = currentValue.trim()
      }
      const match = line.match(/^([A-Za-z-]+):\s*(.*)$/)
      if (match) {
        currentKey = match[1].toLowerCase()
        currentValue = match[2]
      }
    } else if (currentKey && line.startsWith(' ')) {
      // Continuation of previous header
      currentValue += ' ' + line.trim()
    }
  }
  if (currentKey) {
    parsed[currentKey] = currentValue.trim()
  }

  // Extract routing from Received headers
  const receivedHeaders = Object.entries(parsed)
    .filter(([key]) => key === 'received')
    .map(([, value]) => value)
  routing.push(...receivedHeaders)

  // Parse authentication results
  const authResults: HeaderAnalysis['auth'] = {
    spf: 'none',
    dkim: 'none',
    dmarc: 'none',
  }

  // SPF
  const spfResult = parsed['authentication-results'] || parsed['received-spf']
  if (spfResult) {
    if (spfResult.includes('spf=pass')) authResults.spf = 'pass'
    else if (spfResult.includes('spf=fail')) authResults.spf = 'fail'
    else if (spfResult.includes('spf=softfail')) authResults.spf = 'softfail'
    else if (spfResult.includes('spf=neutral')) authResults.spf = 'neutral'
  }

  // DKIM
  if (spfResult) {
    if (spfResult.includes('dkim=pass')) authResults.dkim = 'pass'
    else if (spfResult.includes('dkim=fail')) authResults.dkim = 'fail'
  }

  // DMARC
  if (spfResult) {
    if (spfResult.includes('dmarc=pass')) authResults.dmarc = 'pass'
    else if (spfResult.includes('dmarc=fail')) authResults.dmarc = 'fail'
  }

  return {
    auth: authResults,
    routing,
    parsed,
  }
}

export async function POST(request: NextRequest) {
  // Rate limiting: 20 requests per minute per IP
  const clientId = getClientIdentifier(request)
  const limitResult = rateLimit(clientId, {
    windowMs: 60 * 1000,
    maxRequests: 20,
  })

  if (!limitResult.allowed) {
    return NextResponse.json(
      {
        error: 'Rate limit exceeded',
        message: 'Too many requests. Please try again later.',
        resetAt: new Date(limitResult.resetAt).toISOString(),
      },
      {
        status: 429,
        headers: {
          'X-RateLimit-Limit': '20',
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': limitResult.resetAt.toString(),
          'Retry-After': Math.ceil((limitResult.resetAt - Date.now()) / 1000).toString(),
        },
      }
    )
  }

  try {
    const { headers } = await request.json()

    if (!headers || typeof headers !== 'string') {
      return NextResponse.json(
        { error: 'Headers are required' },
        { status: 400 }
      )
    }

    const analysis = parseHeaders(headers)

    return NextResponse.json(analysis, {
      headers: {
        'X-RateLimit-Limit': '20',
        'X-RateLimit-Remaining': limitResult.remaining.toString(),
        'X-RateLimit-Reset': limitResult.resetAt.toString(),
      },
    })
  } catch (error) {
    console.error('Header analysis error:', error)
    return NextResponse.json(
      { error: 'Failed to analyze headers' },
      { status: 500 }
    )
  }
}

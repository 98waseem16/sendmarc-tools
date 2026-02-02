import { NextRequest, NextResponse } from 'next/server'
import { checkBlacklists } from '@/lib/api/blacklist'
import { rateLimit, getClientIdentifier } from '@/lib/middleware/rate-limit'

export async function POST(request: NextRequest) {
  // Rate limiting: 20 requests per minute per IP
  const clientId = getClientIdentifier(request)
  const limitResult = rateLimit(clientId, {
    windowMs: 60 * 1000, // 1 minute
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
    const body = await request.json()
    const { ip } = body

    if (!ip || !/^(\d{1,3}\.){3}\d{1,3}$/.test(ip)) {
      return NextResponse.json(
        { error: 'Invalid IP address' },
        { status: 400 }
      )
    }

    const result = await checkBlacklists(ip)
    return NextResponse.json(result, {
      headers: {
        'X-RateLimit-Limit': '20',
        'X-RateLimit-Remaining': limitResult.remaining.toString(),
        'X-RateLimit-Reset': limitResult.resetAt.toString(),
      },
    })
  } catch (error) {
    console.error('Blacklist check error:', error)
    return NextResponse.json(
      { error: 'Failed to check blacklists' },
      { status: 500 }
    )
  }
}

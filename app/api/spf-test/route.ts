import { NextRequest, NextResponse } from 'next/server'
import { lookupSPF } from '@/lib/api/dns'
import { parseSPF } from '@/lib/api/parsers/spf'
import { promises as dns } from 'dns'
import { rateLimit, getClientIdentifier } from '@/lib/middleware/rate-limit'

interface SPFTestResult {
  domain: string
  ip: string
  result: 'pass' | 'fail' | 'softfail' | 'neutral' | 'temperror' | 'permerror'
  explanation: string
  evaluationPath: string[]
}

async function testSPFPolicy(domain: string, ip: string): Promise<SPFTestResult> {
  const record = await lookupSPF(domain)
  const evaluationPath: string[] = []
  
  if (!record) {
    return {
      domain,
      ip,
      result: 'permerror',
      explanation: 'No SPF record found for this domain',
      evaluationPath: ['No SPF record found'],
    }
  }

  evaluationPath.push(`Found SPF record: ${record}`)
  
  const parsed = parseSPF(record)
  if (!parsed) {
    return {
      domain,
      ip,
      result: 'permerror',
      explanation: 'Invalid SPF record format',
      evaluationPath: ['SPF record is invalid'],
    }
  }

  // Check IP against mechanisms
  for (const mechanism of parsed.mechanisms) {
    evaluationPath.push(`Checking mechanism: ${mechanism.type} ${mechanism.value || ''}`)
    
    if (mechanism.type === 'ip4' && mechanism.value === ip) {
      return {
        domain,
        ip,
        result: mechanism.qualifier === '-' ? 'fail' : mechanism.qualifier === '~' ? 'softfail' : 'pass',
        explanation: `IP matches ip4 mechanism: ${mechanism.value}`,
        evaluationPath,
      }
    }
    
    if (mechanism.type === 'include') {
      try {
        // Resolve included domain's SPF
        const includedRecord = await lookupSPF(mechanism.value)
        if (includedRecord) {
          evaluationPath.push(`Included domain ${mechanism.value} has SPF record`)
          const includedParsed = parseSPF(includedRecord)
          if (includedParsed) {
            for (const incMech of includedParsed.mechanisms) {
              if (incMech.type === 'ip4' && incMech.value === ip) {
                return {
                  domain,
                  ip,
                  result: 'pass',
                  explanation: `IP matches through include: ${mechanism.value}`,
                  evaluationPath,
                }
              }
            }
          }
        }
      } catch (err) {
        evaluationPath.push(`Error checking include ${mechanism.value}: ${err}`)
      }
    }
  }

  // Check all qualifier
  const allResult = parsed.allQualifier === '-' ? 'fail' : parsed.allQualifier === '~' ? 'softfail' : 'neutral'
  
  return {
    domain,
    ip,
    result: allResult,
    explanation: `IP does not match any mechanism, defaulting to ${parsed.allQualifier}all`,
    evaluationPath: [...evaluationPath, `No match found, using ${parsed.allQualifier}all`],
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
    const { domain, ip } = await request.json()

    if (!domain || !ip) {
      return NextResponse.json(
        { error: 'Domain and IP are required' },
        { status: 400 }
      )
    }

    if (!/^(\d{1,3}\.){3}\d{1,3}$/.test(ip)) {
      return NextResponse.json(
        { error: 'Invalid IP address format' },
        { status: 400 }
      )
    }

    const result = await testSPFPolicy(domain, ip)

    return NextResponse.json(result, {
      headers: {
        'X-RateLimit-Limit': '20',
        'X-RateLimit-Remaining': limitResult.remaining.toString(),
        'X-RateLimit-Reset': limitResult.resetAt.toString(),
      },
    })
  } catch (error) {
    console.error('SPF test error:', error)
    return NextResponse.json(
      { error: 'Failed to test SPF policy' },
      { status: 500 }
    )
  }
}

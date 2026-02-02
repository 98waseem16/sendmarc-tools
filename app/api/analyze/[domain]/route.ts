import { NextRequest, NextResponse } from 'next/server'
import { lookupDMARC, lookupSPF, lookupMX, lookupA, lookupNS, lookupTLSRPT, lookupBIMI } from '@/lib/api/dns'
import { rateLimit, getClientIdentifier } from '@/lib/middleware/rate-limit'
import { analyzeDMARC } from '@/lib/api/parsers/dmarc'
import { analyzeSPF } from '@/lib/api/parsers/spf'
import { analyzeDKIM } from '@/lib/api/parsers/dkim'
import { analyzeMTASTS } from '@/lib/api/parsers/mta-sts'
import { detectServices } from '@/lib/api/services/detector'
import { detectCompetitor } from '@/lib/api/services/competitor'
import { determineCTA } from '@/lib/lead-gen/cta-logic'
import { calculateOverallScore, generateSummary } from '@/lib/utils/scoring'
import { generateHumanSummary } from '@/lib/utils/summary'
import type { AnalysisResponse } from '@/types'
import { isValidDomain, normalizeDomain } from '@/lib/utils/domain'
import { EMAIL_PROVIDERS, DNS_PROVIDERS } from '@/constants'
import {
  explainDMARC,
  explainSPF,
  explainDKIM,
  explainMTASTS,
  explainTLSRPT,
  explainBIMI,
} from '@/lib/api/nightcrawler/explain'
import { checkBlacklists } from '@/lib/api/blacklist'

export async function GET(
  request: NextRequest,
  { params }: { params: { domain: string } }
) {
  // Rate limiting: 10 requests per minute per IP
  const clientId = getClientIdentifier(request)
  const limitResult = rateLimit(clientId, {
    windowMs: 60 * 1000, // 1 minute
    maxRequests: 10,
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
          'X-RateLimit-Limit': '10',
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': limitResult.resetAt.toString(),
          'Retry-After': Math.ceil((limitResult.resetAt - Date.now()) / 1000).toString(),
        },
      }
    )
  }

  try {
    const domain = normalizeDomain(params.domain)

    if (!isValidDomain(domain)) {
      return NextResponse.json(
        { error: 'Invalid domain' },
        { status: 400 }
      )
    }

    // Perform parallel DNS lookups and explain endpoints
    const [
      dmarcRecord,
      spfRecord,
      mxRecords,
      aRecord,
      nameservers,
      tlsRptRecord,
      bimiRecord,
      dmarcExplanation,
      spfExplanation,
      dkimExplanation,
      mtaStsExplanation,
      tlsRptExplanation,
      bimiExplanation,
    ] = await Promise.all([
      lookupDMARC(domain),
      lookupSPF(domain),
      lookupMX(domain),
      lookupA(domain),
      lookupNS(domain),
      lookupTLSRPT(domain),
      lookupBIMI(domain),
      // Nightcrawler explain endpoints (may fail, that's OK)
      explainDMARC(domain).catch(() => null),
      explainSPF(domain).catch(() => null),
      explainDKIM(domain).catch(() => null),
      explainMTASTS(domain).catch(() => null),
      explainTLSRPT(domain).catch(() => null),
      explainBIMI(domain).catch(() => null),
    ])

    // Analyze records with Nightcrawler explanations
    const dmarcAnalysis = analyzeDMARC(dmarcRecord, dmarcExplanation)
    const spfAnalysis = analyzeSPF(spfRecord, spfExplanation)
    const dkimAnalysis = await analyzeDKIM(domain, dkimExplanation)
    const mtaStsAnalysis = await analyzeMTASTS(domain, mtaStsExplanation)

    // Services are already detected in analyzeSPF with subdomain alignment info

    // Detect email provider from MX records
    let emailProvider: string | null = null
    for (const mx of mxRecords) {
      for (const provider of EMAIL_PROVIDERS) {
        if (provider.patterns.some((pattern) => mx.exchange.includes(pattern))) {
          emailProvider = provider.name
          break
        }
      }
      if (emailProvider) break
    }

    // Detect DNS provider
    let dnsProvider: string | null = null
    for (const ns of nameservers) {
      for (const provider of DNS_PROVIDERS) {
        if (provider.patterns.some((pattern) => ns.includes(pattern))) {
          dnsProvider = provider.name
          break
        }
      }
      if (dnsProvider) break
    }

    // Parse TLS-RPT
    let tlsRptAddresses: string[] = []
    if (tlsRptRecord) {
      const parts = tlsRptRecord.split(';')
      for (const part of parts) {
        if (part.trim().startsWith('rua=')) {
          tlsRptAddresses = part
            .split('=')[1]
            .split(',')
            .map((a) => a.trim().replace(/^mailto:/i, ''))
        }
      }
    }

    // Parse BIMI
    let bimiLogoUrl: string | null = null
    let bimiCertUrl: string | null = null
    if (bimiRecord) {
      const parts = bimiRecord.split(';')
      for (const part of parts) {
        if (part.trim().startsWith('v=')) continue
        if (part.trim().startsWith('l=')) {
          bimiLogoUrl = part.split('=')[1]?.trim() || null
        }
        if (part.trim().startsWith('a=')) {
          bimiCertUrl = part.split('=')[1]?.trim() || null
        }
      }
    }

    // Build initial response
    const response: AnalysisResponse = {
      domain,
      timestamp: new Date().toISOString(),
      overall: {
        score: 0, // Will be calculated
        riskLevel: 'critical', // Will be calculated
        summary: {
          good: [],
          warnings: [],
          critical: [],
        },
        humanSummary: '', // Will be generated
      },
      dmarc: dmarcAnalysis,
      spf: spfAnalysis,
      dkim: dkimAnalysis,
      mx: {
        status: mxRecords.length > 0 ? 'valid' : 'missing',
        score: mxRecords.length > 0 ? 5 : 0,
        records: mxRecords.map((r) => ({
          priority: r.priority,
          hostname: r.exchange,
        })),
        provider: emailProvider,
        checks: [],
      },
      mtaSts: mtaStsAnalysis,
      tlsRpt: {
        status: tlsRptRecord ? 'valid' : 'missing',
        score: tlsRptRecord ? 5 : 0,
        record: tlsRptRecord,
        reportingAddresses: tlsRptAddresses,
        checks: [],
      },
      bimi: {
        status: bimiRecord ? 'valid' : 'missing',
        score: bimiRecord ? 5 : 0,
        record: bimiRecord,
        logoUrl: bimiLogoUrl,
        certificateUrl: bimiCertUrl,
        checks: [],
      },
      dns: {
        provider: dnsProvider,
        nameservers,
        aRecord: aRecord[0] || null,
        aaaaRecord: null,
      },
      blacklist: {
        status: 'checking',
        listedOn: [],
        checkedCount: 0,
        ip: aRecord[0] || '',
        results: [],
      },
      competitor: {
        detected: null,
        signals: [],
        confidence: 'low',
      },
      cta: {
        type: 'none',
        priority: 5,
        headline: 'Excellent Email Security!',
        message: 'Your domain is well protected.',
        buttonText: 'Explore Monitoring',
        buttonUrl: 'https://sendmarc.com/monitoring',
      },
    }

    // Calculate overall score and generate summary
    response.overall.score = calculateOverallScore(response)
    response.overall.summary = generateSummary(response)
    response.overall.humanSummary = generateHumanSummary(response)
    
    // Determine risk level
    const score = response.overall.score
    response.overall.riskLevel =
      score >= 90 ? 'low' :
      score >= 70 ? 'medium' :
      score >= 50 ? 'high' : 'critical'

    // Check blacklist if we have an IP address
    if (aRecord.length > 0) {
      try {
        const blacklistResult = await checkBlacklists(aRecord[0])
        response.blacklist = blacklistResult
      } catch (error) {
        console.warn('Blacklist check failed:', error)
        // Keep default checking status
      }
    }

    // Detect competitors
    response.competitor = detectCompetitor(response)

    // Determine CTA
    response.cta = determineCTA(response)

    return NextResponse.json(response, {
      headers: {
        'X-RateLimit-Limit': '10',
        'X-RateLimit-Remaining': limitResult.remaining.toString(),
        'X-RateLimit-Reset': limitResult.resetAt.toString(),
      },
    })
  } catch (error) {
    console.error('Analysis error:', error)
    return NextResponse.json(
      { error: 'Failed to analyze domain' },
      { status: 500 }
    )
  }
}

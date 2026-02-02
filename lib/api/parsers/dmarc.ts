import type { DMARCParsed, DMARCAnalysis, Check } from '@/types'
import { DMARC_POLICY_SCORES } from '@/constants'
import type { DMARCExplanation } from '../nightcrawler/types'
import { extractChecksFromExplanation, getStatusFromExplanation } from '../nightcrawler/explain'

/**
 * Parse DMARC record and return structured data
 */
export function parseDMARC(record: string): DMARCParsed | null {
  if (!record || !record.startsWith('v=DMARC1')) {
    return null
  }

  const tags: Record<string, string> = {}
  const parts = record.split(';').map((p) => p.trim())

  for (const part of parts) {
    if (!part) continue
    const [key, ...valueParts] = part.split('=')
    const value = valueParts.join('=')
    if (key && value) {
      tags[key.toLowerCase()] = value.toLowerCase()
    }
  }

  const parsed: DMARCParsed = {
    version: tags.v || 'DMARC1',
    policy: (tags.p as 'none' | 'quarantine' | 'reject') || 'none',
    subdomainPolicy: (tags.sp as 'none' | 'quarantine' | 'reject') || null,
    percentage: tags.pct ? parseInt(tags.pct, 10) : 100,
    aggregateReports: tags.rua
      ? tags.rua.split(',').map((r) => r.trim().replace(/^mailto:/i, ''))
      : [],
    forensicReports: tags.ruf
      ? tags.ruf.split(',').map((r) => r.trim().replace(/^mailto:/i, ''))
      : [],
    alignmentMode: {
      spf: (tags.aspf as 'relaxed' | 'strict') || 'relaxed',
      dkim: (tags.adkim as 'relaxed' | 'strict') || 'relaxed',
    },
    failureOptions: tags.fo || null,
    reportInterval: tags.ri ? parseInt(tags.ri, 10) : null,
  }

  return parsed
}

/**
 * Analyze DMARC record and generate checks and recommendations
 * Optionally enhance with Nightcrawler explain results
 */
export function analyzeDMARC(
  record: string | null,
  explanation?: DMARCExplanation | null
): DMARCAnalysis {
  const checks: Check[] = []
  const recommendations: string[] = []

  if (!record) {
    return {
      status: 'missing',
      score: 0,
      record: null,
      parsed: null,
      checks: [
        {
          id: 'dmarc-missing',
          status: 'fail',
          message: 'No DMARC record found',
          details: 'Your domain has no DMARC record. This means anyone can send emails pretending to be from your domain.',
          learnMoreUrl: '/learn/what-is-dmarc',
        },
      ],
      recommendations: [
        'Add a DMARC record starting with: v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com',
      ],
    }
  }

  const parsed = parseDMARC(record)
  if (!parsed) {
    return {
      status: 'invalid',
      score: 0,
      record,
      parsed: null,
      checks: [
        {
          id: 'dmarc-invalid',
          status: 'fail',
          message: 'Invalid DMARC record format',
        },
      ],
      recommendations: ['Fix the DMARC record syntax'],
    }
  }

  // Score calculation
  let score = DMARC_POLICY_SCORES[parsed.policy] || 0

  // Checks
  if (parsed.policy === 'reject') {
    checks.push({
      id: 'dmarc-policy-reject',
      status: 'pass',
      message: "Policy set to 'reject' - maximum protection",
    })
    score = 5
  } else if (parsed.policy === 'quarantine') {
    checks.push({
      id: 'dmarc-policy-quarantine',
      status: 'warning',
      message: "Policy set to 'quarantine' - consider moving to 'reject'",
    })
    recommendations.push("Move from quarantine to reject for full protection")
  } else if (parsed.policy === 'none') {
    checks.push({
      id: 'dmarc-policy-none',
      status: 'warning',
      message: "Policy set to 'none' - only monitors, doesn't block",
    })
    recommendations.push("Move from 'none' to 'quarantine', then to 'reject'")
  }

  if (parsed.aggregateReports.length > 0) {
    checks.push({
      id: 'dmarc-aggregate-reports',
      status: 'pass',
      message: 'Aggregate reporting configured',
    })
  } else {
    checks.push({
      id: 'dmarc-no-aggregate-reports',
      status: 'warning',
      message: 'No aggregate reporting (rua) configured',
    })
    recommendations.push('Add rua=mailto:dmarc-reports@yourdomain.com to receive daily reports')
  }

  if (parsed.forensicReports.length > 0) {
    checks.push({
      id: 'dmarc-forensic-reports',
      status: 'pass',
      message: 'Forensic reporting configured',
    })
  } else {
    checks.push({
      id: 'dmarc-no-forensic-reports',
      status: 'info',
      message: 'No forensic reporting (ruf) - consider adding',
    })
    recommendations.push('Consider adding forensic reporting for real-time alerts')
  }

  if (parsed.percentage < 100) {
    checks.push({
      id: 'dmarc-percentage',
      status: 'info',
      message: `DMARC applied to ${parsed.percentage}% of emails`,
    })
  }

  // Enhance with Nightcrawler explain checks if available
  if (explanation) {
    const nightcrawlerChecks = extractChecksFromExplanation(explanation.checks)
    // Merge checks, prioritizing Nightcrawler validation checks
    // Add Nightcrawler checks that don't duplicate our custom checks
    const existingCheckIds = new Set(checks.map((c) => c.id))
    for (const ncCheck of nightcrawlerChecks) {
      if (!existingCheckIds.has(ncCheck.id)) {
        checks.push(ncCheck)
      }
    }

    // Use Nightcrawler summary data if available
    if (explanation.summary) {
      // Update parsed data with Nightcrawler summary if more accurate
      if (explanation.summary.organizational_domain) {
        // Can use this for better domain detection
      }
    }

    // Update status based on Nightcrawler explanation if more severe
    const ncStatus = getStatusFromExplanation(explanation.status)
    if (ncStatus === 'invalid' && parsed) {
      // If Nightcrawler says invalid, trust it
      return {
        status: 'invalid',
        score: 0,
        record,
        parsed,
        checks,
        recommendations,
      }
    }
  }

  return {
    status: 'valid',
    score,
    record,
    parsed,
    checks,
    recommendations,
  }
}

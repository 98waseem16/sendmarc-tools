import type { SPFParsed, SPFAnalysis, SPFMechanism, SPFQualifier, Check, DetectedService } from '@/types'
import { SPF_ALL_SCORES } from '@/constants'
import type { SPFExplanation } from '../nightcrawler/types'
import { extractChecksFromExplanation, getStatusFromExplanation } from '../nightcrawler/explain'
import { detectServices } from '../services/detector'

/**
 * Parse SPF record and return structured data
 */
export function parseSPF(record: string): SPFParsed | null {
  if (!record || !record.startsWith('v=spf1')) {
    return null
  }

  const parts = record.split(' ').filter((p) => p.trim())
  const mechanisms: SPFMechanism[] = []
  let allQualifier: '+' | '-' | '~' | '?' = '-'
  let lookupCount = 0

  for (const part of parts) {
    if (part === 'v=spf1') continue

    const qualifier = part[0] === '+' || part[0] === '-' || part[0] === '~' || part[0] === '?'
      ? part[0]
      : '+'
    const mechanism = qualifier !== part[0] ? part : part.substring(1)

    if (mechanism === 'all') {
      allQualifier = qualifier as '+' | '-' | '~' | '?'
      continue
    }

    const [type, value] = mechanism.split(':')
    const mechanismType = type as SPFMechanism['type']

    let lookups = 0
    if (type === 'include' || type === 'a' || type === 'mx' || type === 'exists') {
      lookups = 1
      lookupCount += lookups
    }

    mechanisms.push({
      type: mechanismType,
      qualifier: qualifier as '+' | '-' | '~' | '?',
      value: value || '',
      lookups,
    })
  }

  return {
    version: 'spf1',
    mechanisms,
    allQualifier,
    lookupCount,
    maxLookups: 10,
  }
}

/**
 * Analyze SPF record and generate checks and recommendations
 * Optionally enhance with Nightcrawler explain results
 */
export function analyzeSPF(
  record: string | null,
  explanation?: SPFExplanation | null
): SPFAnalysis {
  const checks: Check[] = []
  const recommendations: string[] = []

  if (!record) {
    return {
      status: 'missing',
      score: 0,
      record: null,
      parsed: null,
      detectedServices: [],
      checks: [
        {
          id: 'spf-missing',
          status: 'fail',
          message: 'No SPF record found',
          details: 'Your domain has no SPF record. Mail servers cannot verify which IPs are authorized to send email for you.',
          learnMoreUrl: '/learn/what-is-spf',
        },
      ],
      recommendations: ['Add an SPF record listing your authorized sending sources'],
    }
  }

  const parsed = parseSPF(record)
  if (!parsed) {
    return {
      status: 'invalid',
      score: 0,
      record,
      parsed: null,
      detectedServices: [],
      checks: [
        {
          id: 'spf-invalid',
          status: 'fail',
          message: 'Invalid SPF record format',
        },
      ],
      recommendations: ['Fix the SPF record syntax'],
    }
  }

  // Score calculation
  const qualifierKey = `${parsed.allQualifier}all` as keyof typeof SPF_ALL_SCORES
  let score = SPF_ALL_SCORES[qualifierKey] || 0

  // Check lookup count
  if (parsed.lookupCount > 10) {
    checks.push({
      id: 'spf-too-many-lookups',
      status: 'fail',
      message: `SPF exceeds 10 lookup limit (${parsed.lookupCount} lookups)`,
      details: 'SPF records are limited to 10 DNS lookups. Exceeding this causes SPF to fail (permerror).',
      learnMoreUrl: '/learn/spf-lookup-limit',
    })
    score = 0
    recommendations.push('Consolidate includes or use SPF flattening to reduce lookups')
  } else if (parsed.lookupCount >= 8) {
    checks.push({
      id: 'spf-near-lookup-limit',
      status: 'warning',
      message: `SPF near lookup limit (${parsed.lookupCount}/10 lookups)`,
      details: 'Adding more services may exceed the 10 lookup limit.',
      learnMoreUrl: '/learn/spf-lookup-limit',
    })
    recommendations.push('Plan carefully before adding more includes. Consider SPF flattening if needed.')
  } else {
    checks.push({
      id: 'spf-lookup-count-ok',
      status: 'pass',
      message: `SPF uses ${parsed.lookupCount}/10 lookups - plenty of room`,
    })
  }

  // Check all mechanism
  const allQualifierStr = parsed.allQualifier
  if (allQualifierStr === '-') {
    checks.push({
      id: 'spf-all-hardfail',
      status: 'pass',
      message: "SPF ends with '-all' (hard fail) - strict enforcement",
    })
  } else if (allQualifierStr === '~') {
    checks.push({
      id: 'spf-all-softfail',
      status: 'warning',
      message: "SPF ends with '~all' (soft fail) - unauthorized emails may still be delivered",
    })
    recommendations.push("Once confident in your SPF, change ~all to -all for strict enforcement")
  } else if (allQualifierStr === '?') {
    checks.push({
      id: 'spf-all-neutral',
      status: 'warning',
      message: "SPF ends with '?all' (neutral) - weak protection",
    })
    recommendations.push("Change ?all to ~all or -all for better protection")
  } else if (allQualifierStr === '+') {
    checks.push({
      id: 'spf-all-pass',
      status: 'fail',
      message: "SPF ends with '+all' (pass all) - dangerous!",
    })
    score = 0
    recommendations.push("Remove +all immediately - this allows anyone to send as your domain")
  }

  // Detect services and add subdomain alignment warnings
  const detectedServices = parsed ? detectServices(parsed.mechanisms) : []
  const subdomainServices = detectedServices.filter((s) => s.requiresSubdomain)
  
  if (subdomainServices.length > 0) {
    const serviceNames = subdomainServices.map((s) => s.name).join(', ')
    checks.push({
      id: 'spf-subdomain-alignment',
      status: 'info',
      message: `${serviceNames} ${subdomainServices.length === 1 ? 'uses' : 'use'} subdomain alignment`,
      details: 'These providers use customer-specific subdomains. If you\'re sending from a subdomain, this include may not be necessary in your root domain\'s SPF record.',
      learnMoreUrl: '/learn/spf-subdomain-alignment',
    })
  }

  // Enhance with Nightcrawler explain checks if available
  if (explanation) {
    const nightcrawlerChecks = extractChecksFromExplanation(explanation.checks)
    // Merge checks, prioritizing Nightcrawler validation checks
    const existingCheckIds = new Set(checks.map((c) => c.id))
    for (const ncCheck of nightcrawlerChecks) {
      if (!existingCheckIds.has(ncCheck.id)) {
        checks.push(ncCheck)
      }
    }

    // Use Nightcrawler summary data for more accurate lookup count
    if (explanation.summary) {
      // Update lookup count from Nightcrawler if available
      if (explanation.summary.num_lookup !== undefined) {
        parsed.lookupCount = explanation.summary.num_lookup
      }
      // Use Nightcrawler's all qualifier if available
      if (explanation.summary.all_qualifier) {
        // Nightcrawler returns '-all', '~all', etc., but we store just the qualifier
        const ncQualifier = explanation.summary.all_qualifier.replace('all', '') as SPFQualifier
        parsed.allQualifier = ncQualifier
        const qualifierKey = `${ncQualifier}all` as keyof typeof SPF_ALL_SCORES
        score = SPF_ALL_SCORES[qualifierKey] || score
      }
    }

    // Update status based on Nightcrawler explanation
    const ncStatus = getStatusFromExplanation(explanation.status)
    if (ncStatus === 'invalid' && parsed) {
      return {
        status: 'invalid',
        score: 0,
        record,
        parsed,
        detectedServices: [],
        checks,
        recommendations,
      }
    }
  }

  return {
    status: parsed.lookupCount > 10 ? 'permerror' : 'valid',
    score,
    record,
    parsed,
    detectedServices, // Populated with subdomain alignment info
    checks,
    recommendations,
  }
}

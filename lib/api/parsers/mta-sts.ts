import type { MTASTSAnalysis, MTASTSPolicy, Check } from '@/types'
import { lookupMTASTS } from '../dns'
import type { MTASTSExplanation } from '../nightcrawler/types'
import { extractChecksFromExplanation, getStatusFromExplanation } from '../nightcrawler/explain'

/**
 * Parse MTA-STS record
 */
export function parseMTASTS(record: string): MTASTSPolicy | null {
  if (!record) return null

  const parts = record.split(';').map((p) => p.trim())
  const tags: Record<string, string> = {}

  for (const part of parts) {
    if (!part) continue
    const [key, ...valueParts] = part.split('=')
    const value = valueParts.join('=')
    if (key && value) {
      tags[key.toLowerCase()] = value
    }
  }

  const mode = tags.id?.toLowerCase() as 'enforce' | 'testing' | 'none' | undefined
  if (!mode) return null

  return {
    version: tags.v || 'STSv1',
    mode: mode as 'enforce' | 'testing' | 'none',
    maxAge: tags.max_age ? parseInt(tags.max_age, 10) : 86400,
    mx: tags.mx ? tags.mx.split(',').map((m) => m.trim()) : [],
  }
}

/**
 * Analyze MTA-STS configuration
 * Optionally enhance with Nightcrawler explain results
 */
export async function analyzeMTASTS(
  domain: string,
  explanation?: MTASTSExplanation | null
): Promise<MTASTSAnalysis> {
  const record = await lookupMTASTS(domain)
  const checks: Check[] = []

  if (!record) {
    return {
      status: 'missing',
      score: 0,
      record: null,
      policy: null,
      checks: [
        {
          id: 'mta-sts-missing',
          status: 'fail',
          message: 'No MTA-STS record found',
          details: 'MTA-STS helps enforce secure SMTP connections.',
        },
      ],
    }
  }

  const policy = parseMTASTS(record)
  if (!policy) {
    return {
      status: 'missing',
      score: 0,
      record,
      policy: null,
      checks: [
        {
          id: 'mta-sts-invalid',
          status: 'fail',
          message: 'Invalid MTA-STS record format',
        },
      ],
    }
  }

  if (policy.mode === 'enforce') {
    checks.push({
      id: 'mta-sts-enforcing',
      status: 'pass',
      message: 'MTA-STS is enforcing secure connections',
    })
  } else if (policy.mode === 'testing') {
    checks.push({
      id: 'mta-sts-testing',
      status: 'warning',
      message: 'MTA-STS is in testing mode',
      details: 'Consider moving to enforce mode once verified',
    })
  } else {
    checks.push({
      id: 'mta-sts-none',
      status: 'info',
      message: 'MTA-STS mode is set to none',
    })
  }

  // Enhance with Nightcrawler explain checks if available
  if (explanation) {
    const nightcrawlerChecks = extractChecksFromExplanation(explanation.checks)
    // Merge checks
    const existingCheckIds = new Set(checks.map((c) => c.id))
    for (const ncCheck of nightcrawlerChecks) {
      if (!existingCheckIds.has(ncCheck.id)) {
        checks.push(ncCheck)
      }
    }

    // Use Nightcrawler summary data if available
    if (explanation.summary) {
      // Update policy with Nightcrawler data if more accurate
      if (explanation.summary.policy_mode) {
        policy.mode = explanation.summary.policy_mode as 'enforce' | 'testing' | 'none'
      }
      if (explanation.summary.policy_mx) {
        policy.mx = explanation.summary.policy_mx
      }
      if (explanation.summary.policy_max_age) {
        policy.maxAge = explanation.summary.policy_max_age
      }
    }

    // Update status based on Nightcrawler explanation
    const ncStatus = getStatusFromExplanation(explanation.status)
    if (ncStatus === 'invalid') {
      return {
        status: 'none', // MTA-STS doesn't have 'invalid' status, use 'none' instead
        score: 0,
        record,
        policy,
        checks,
      }
    }
  }

  // Determine final status and score
  let status: 'enforcing' | 'testing' | 'none' | 'missing' | 'invalid'
  let score: number

  if (policy.mode === 'enforce') {
    status = 'enforcing'
    score = 5
  } else if (policy.mode === 'testing') {
    status = 'testing'
    score = 3
  } else {
    status = 'none'
    score = 1
  }

  return {
    status,
    score,
    record,
    policy,
    checks,
  }
}

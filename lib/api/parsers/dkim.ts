import type { DKIMAnalysis, DKIMSelector, Check } from '@/types'
import { COMMON_DKIM_SELECTORS, DKIM_SELECTOR_DATABASE } from '@/constants'
import { lookupDKIM } from '../dns'
import type { DKIMList, DKIMExplanation } from '../nightcrawler/types'
import { extractChecksFromExplanation, getStatusFromExplanation } from '../nightcrawler/explain'

/**
 * Match DKIM selector against database to get provider info
 */
function matchDKIMSelector(selectorName: string): {
  provider: string | null
  supports2048: boolean
  knownKeyLengths: number[]
} {
  const match = DKIM_SELECTOR_DATABASE.find((s) => s.selector === selectorName)
  if (!match) {
    return {
      provider: null,
      supports2048: false,
      knownKeyLengths: [],
    }
  }

  return {
    provider: match.sender,
    supports2048: match.keyLength.includes(2048),
    knownKeyLengths: match.keyLength,
  }
}

/**
 * Check multiple DKIM selectors for a domain
 */
export async function checkDKIMSelectors(
  domain: string,
  selectors: string[] = COMMON_DKIM_SELECTORS
): Promise<DKIMSelector[]> {
  const results: DKIMSelector[] = []

  // Check up to 20 selectors in parallel
  const selectorBatch = selectors.slice(0, 20)
  const checks = await Promise.all(
    selectorBatch.map(async (selector) => {
      const record = await lookupDKIM(domain, selector)
      return { selector, record }
    })
  )

  for (const { selector, record } of checks) {
    if (record) {
      const parsed = parseDKIMRecord(record)
      const match = matchDKIMSelector(selector)
      
      // Determine if 2048-bit is recommended
      let recommendation: string | undefined
      if (match.provider && parsed.keyLength && parsed.keyLength < 2048 && match.supports2048) {
        recommendation = `${match.provider} supports 2048-bit keys. It's recommended to upgrade from ${parsed.keyLength}-bit to 2048-bit for better security.`
      }
      
      results.push({
        selector,
        status: 'found',
        keyLength: parsed.keyLength,
        algorithm: parsed.algorithm,
        record,
        publicKey: parsed.publicKey,
        provider: match.provider,
        supports2048: match.supports2048,
        recommendation,
      })
    } else {
      results.push({
        selector,
        status: 'missing',
      })
    }
  }

  return results
}

/**
 * Parse DKIM record to extract key information
 */
function parseDKIMRecord(record: string): {
  keyLength?: number
  algorithm?: string
  publicKey?: string
} {
  const tags: Record<string, string> = {}
  const parts = record.split(';').map((p) => p.trim())

  for (const part of parts) {
    if (!part) continue
    const [key, ...valueParts] = part.split('=')
    const value = valueParts.join('=')
    if (key && value) {
      tags[key.toLowerCase()] = value
    }
  }

  const publicKey = tags.p || ''
  let keyLength: number | undefined
  let algorithm: string | undefined

  // Try to determine key length from public key
  if (publicKey) {
    // RSA public keys: count the base64 characters
    const keyData = publicKey.replace(/\s/g, '')
    const keyBytes = (keyData.length * 3) / 4
    // Approximate key length (RSA keys are typically 1024, 2048, or 4096 bits)
    if (keyBytes >= 128 && keyBytes < 256) keyLength = 1024
    else if (keyBytes >= 256 && keyBytes < 512) keyLength = 2048
    else if (keyBytes >= 512) keyLength = 4096
  }

  algorithm = tags.k || 'rsa'

  return {
    keyLength,
    algorithm,
    publicKey,
  }
}

/**
 * Analyze DKIM configuration for a domain
 * Optionally enhance with Nightcrawler explain results
 */
export async function analyzeDKIM(
  domain: string,
  explanation?: DKIMList | null
): Promise<DKIMAnalysis> {
  const selectors = await checkDKIMSelectors(domain)
  const foundSelectors = selectors.filter((s) => s.status === 'found')
  const checks: Check[] = []
  const recommendations: string[] = []

  if (foundSelectors.length === 0) {
    return {
      status: 'missing',
      score: 0,
      selectors,
      checks: [
        {
          id: 'dkim-missing',
          status: 'fail',
          message: 'No DKIM records found',
          details: 'DKIM allows recipients to verify that emails were sent by your domain.',
          learnMoreUrl: '/learn/what-is-dkim',
        },
      ],
      recommendations: [
        'Set up DKIM signing for your email sending infrastructure',
        'Configure DKIM selectors in your DNS',
      ],
    }
  }

  if (foundSelectors.length > 0) {
    checks.push({
      id: 'dkim-found',
      status: 'pass',
      message: `Found ${foundSelectors.length} DKIM selector(s)`,
    })
  }

  // Check for weak keys and provider-specific recommendations
  const weakKeys = foundSelectors.filter(
    (s) => s.keyLength && s.keyLength < 2048
  )
  const weakKeysWith2048Support = foundSelectors.filter(
    (s) => s.keyLength && s.keyLength < 2048 && s.supports2048 && s.provider
  )
  
  if (weakKeys.length > 0) {
    if (weakKeysWith2048Support.length > 0) {
      const providers = [...new Set(weakKeysWith2048Support.map((s) => s.provider).filter(Boolean))]
      checks.push({
        id: 'dkim-weak-keys-upgradeable',
        status: 'warning',
        message: `${weakKeysWith2048Support.length} selector(s) use keys shorter than 2048 bits, but ${providers.join(', ')} support 2048-bit keys`,
        details: 'Upgrading to 2048-bit keys is recommended for better security and compatibility',
      })
      recommendations.push(`Upgrade DKIM keys to 2048-bit for ${providers.join(', ')}`)
    } else {
      checks.push({
        id: 'dkim-weak-keys',
        status: 'warning',
        message: `${weakKeys.length} selector(s) use keys shorter than 2048 bits`,
        details: 'Consider upgrading to 2048-bit or longer keys for better security',
      })
      recommendations.push('Upgrade DKIM keys to 2048-bit or longer')
    }
  }

  // Check for strong keys
  const strongKeys = foundSelectors.filter(
    (s) => s.keyLength && s.keyLength >= 2048
  )
  if (strongKeys.length > 0) {
    checks.push({
      id: 'dkim-strong-keys',
      status: 'pass',
      message: `${strongKeys.length} selector(s) use 2048-bit or longer keys`,
    })
  }

  // Enhance with Nightcrawler explain checks if available
  if (explanation) {
    // Add overall checks from explanation
    if (explanation.checks) {
      const nightcrawlerChecks = extractChecksFromExplanation(explanation.checks)
      const existingCheckIds = new Set(checks.map((c) => c.id))
      for (const ncCheck of nightcrawlerChecks) {
        if (!existingCheckIds.has(ncCheck.id)) {
          checks.push(ncCheck)
        }
      }
    }

    // Enhance selector data with Nightcrawler explanation data
    for (const ncRecord of explanation.records) {
      const selector = selectors.find((s) => s.selector === ncRecord.record?.selector)
      if (selector && ncRecord.summary) {
        // Update key length from Nightcrawler if more accurate
        if (ncRecord.summary.key_length) {
          selector.keyLength = ncRecord.summary.key_length
        }
        // Update algorithm
        if (ncRecord.summary.key_type) {
          selector.algorithm = ncRecord.summary.key_type
        }
      }

      // Add checks from individual selector explanations
      if (ncRecord.checks) {
        const selectorChecks = extractChecksFromExplanation(ncRecord.checks)
        const existingCheckIds = new Set(checks.map((c) => c.id))
        for (const ncCheck of selectorChecks) {
          if (!existingCheckIds.has(ncCheck.id)) {
            checks.push(ncCheck)
          }
        }
      }
    }
  }

  const status = foundSelectors.length === selectors.length ? 'found' : 'partial'
  const score = foundSelectors.length > 0 ? (strongKeys.length > 0 ? 5 : 4) : 0

  return {
    status,
    score,
    selectors,
    checks,
    recommendations,
  }
}

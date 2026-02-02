/**
 * Nightcrawler Explain endpoint wrappers
 * Maps Nightcrawler validation checks to our internal Check type
 */

import { nightcrawler, NightcrawlerError } from './client'
import type {
  DMARCExplanation,
  SPFExplanation,
  DKIMExplanation,
  DKIMList,
  MTASTSExplanation,
  TLSRPTExplanation,
  BIMIExplanation,
  CheckStatus,
  NightcrawlerRequestOptions,
} from './types'
import type { Check } from '@/types'

/**
 * Convert Nightcrawler CheckStatus to our Check status type
 */
function mapCheckStatus(status: CheckStatus): 'pass' | 'fail' | 'warning' | 'info' {
  switch (status) {
    case 'OK':
      return 'pass'
    case 'Warn':
      return 'warning'
    case 'Error':
    case 'Fatal':
      return 'fail'
    case 'Info':
    case 'Disabled':
      return 'info'
    default:
      return 'info'
  }
}

/**
 * Convert Nightcrawler CheckMessage to our Check type
 */
function mapCheckMessage(check: {
  msg_code: string
  msg: string
  status: CheckStatus
  params?: Record<string, any> | null
}): Check {
  return {
    id: check.msg_code.toLowerCase().replace(/_/g, '-'),
    status: mapCheckStatus(check.status),
    message: check.msg,
    details: check.params ? JSON.stringify(check.params) : undefined,
  }
}

/**
 * Explain DMARC record for a domain
 */
export async function explainDMARC(
  domain: string,
  options?: NightcrawlerRequestOptions
): Promise<DMARCExplanation | null> {
  try {
    const headers: HeadersInit = {}
    if (options?.acceptLanguage) {
      headers['Accept-Language'] = options.acceptLanguage
    }
    return await nightcrawler.request<DMARCExplanation>(
      `/explain/dmarc/${encodeURIComponent(domain)}`,
      { method: 'GET', headers },
      {
        strategy: options?.strategy || 'fast',
        timeout: options?.timeout || 10, // Explain endpoints default to 10s
      }
    )
  } catch (error) {
    if (error instanceof NightcrawlerError && error.statusCode === 404) {
      return null
    }
    throw error
  }
}

/**
 * Explain SPF record for a domain
 */
export async function explainSPF(
  domain: string,
  options?: NightcrawlerRequestOptions
): Promise<SPFExplanation | null> {
  try {
    const headers: HeadersInit = {}
    if (options?.acceptLanguage) {
      headers['Accept-Language'] = options.acceptLanguage
    }
    return await nightcrawler.request<SPFExplanation>(
      `/explain/spf/${encodeURIComponent(domain)}`,
      { method: 'GET', headers },
      {
        strategy: options?.strategy || 'fast',
        timeout: options?.timeout || 10,
      }
    )
  } catch (error) {
    if (error instanceof NightcrawlerError && error.statusCode === 404) {
      return null
    }
    throw error
  }
}

/**
 * Explain DKIM records for a domain (all selectors)
 */
export async function explainDKIM(
  domain: string,
  options?: NightcrawlerRequestOptions
): Promise<DKIMList | null> {
  try {
    const headers: HeadersInit = {}
    if (options?.acceptLanguage) {
      headers['Accept-Language'] = options.acceptLanguage
    }
    return await nightcrawler.request<DKIMList>(
      `/explain/dkim/${encodeURIComponent(domain)}`,
      { method: 'GET', headers },
      {
        strategy: options?.strategy || 'fast',
        timeout: options?.timeout || 10,
        filter_wildcards: 'false' as any, // API expects string but we pass boolean
      }
    )
  } catch (error) {
    if (error instanceof NightcrawlerError && error.statusCode === 404) {
      return null
    }
    throw error
  }
}

/**
 * Explain specific DKIM selector for a domain
 */
export async function explainDKIMSelector(
  domain: string,
  selector: string,
  options?: NightcrawlerRequestOptions
): Promise<DKIMExplanation | null> {
  try {
    const headers: HeadersInit = {}
    if (options?.acceptLanguage) {
      headers['Accept-Language'] = options.acceptLanguage
    }
    return await nightcrawler.request<DKIMExplanation>(
      `/explain/dkim/${encodeURIComponent(domain)}/${encodeURIComponent(selector)}`,
      { method: 'GET', headers },
      {
        strategy: options?.strategy || 'fast',
        timeout: options?.timeout || 10,
      }
    )
  } catch (error) {
    if (error instanceof NightcrawlerError && error.statusCode === 404) {
      return null
    }
    throw error
  }
}

/**
 * Explain MTA-STS record for a domain
 */
export async function explainMTASTS(
  domain: string,
  options?: NightcrawlerRequestOptions
): Promise<MTASTSExplanation | null> {
  try {
    const headers: HeadersInit = {}
    if (options?.acceptLanguage) {
      headers['Accept-Language'] = options.acceptLanguage
    }
    return await nightcrawler.request<MTASTSExplanation>(
      `/explain/mta-sts/${encodeURIComponent(domain)}`,
      { method: 'GET', headers },
      {
        strategy: options?.strategy || 'fast',
        timeout: options?.timeout || 10,
      }
    )
  } catch (error) {
    if (error instanceof NightcrawlerError && error.statusCode === 404) {
      return null
    }
    throw error
  }
}

/**
 * Explain TLS-RPT record for a domain
 */
export async function explainTLSRPT(
  domain: string,
  options?: NightcrawlerRequestOptions
): Promise<TLSRPTExplanation | null> {
  try {
    const headers: HeadersInit = {}
    if (options?.acceptLanguage) {
      headers['Accept-Language'] = options.acceptLanguage
    }
    return await nightcrawler.request<TLSRPTExplanation>(
      `/explain/tls-rpt/${encodeURIComponent(domain)}`,
      { method: 'GET', headers },
      {
        strategy: options?.strategy || 'fast',
        timeout: options?.timeout || 10,
      }
    )
  } catch (error) {
    if (error instanceof NightcrawlerError && error.statusCode === 404) {
      return null
    }
    throw error
  }
}

/**
 * Explain BIMI record for a domain
 */
export async function explainBIMI(
  domain: string,
  options?: NightcrawlerRequestOptions
): Promise<BIMIExplanation | null> {
  try {
    const headers: HeadersInit = {}
    if (options?.acceptLanguage) {
      headers['Accept-Language'] = options.acceptLanguage
    }
    return await nightcrawler.request<BIMIExplanation>(
      `/explain/bimi/${encodeURIComponent(domain)}`,
      { method: 'GET', headers },
      {
        strategy: options?.strategy || 'fast',
        timeout: options?.timeout || 10,
      }
    )
  } catch (error) {
    if (error instanceof NightcrawlerError && error.statusCode === 404) {
      return null
    }
    throw error
  }
}

/**
 * Convert Nightcrawler explanation checks to our Check array
 */
export function extractChecksFromExplanation(
  checks: Array<{
    msg_code: string
    msg: string
    status: CheckStatus
    params?: Record<string, any> | null
  }>
): Check[] {
  return checks.map(mapCheckMessage)
}

/**
 * Get overall status from explanation
 */
export function getStatusFromExplanation(status: CheckStatus): 'valid' | 'invalid' | 'missing' | 'warning' {
  switch (status) {
    case 'OK':
      return 'valid'
    case 'Error':
    case 'Fatal':
      return 'invalid'
    case 'Warn':
      return 'warning'
    default:
      return 'missing'
  }
}

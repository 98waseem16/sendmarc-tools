import { promises as dns } from 'dns'
import { nightcrawler, NightcrawlerError } from './nightcrawler/client'

/**
 * DNS lookup utilities for email authentication protocols
 * Uses Nightcrawler API with fallback to Node.js dns module
 */

/**
 * Fallback to Node.js dns for TXT records
 */
async function fallbackTXT(domain: string): Promise<string[]> {
  try {
    const records = await dns.resolveTxt(domain)
    return records.flat()
  } catch (error) {
    return []
  }
}

export async function lookupTXT(domain: string): Promise<string[]> {
  try {
    const result = await nightcrawler.lookupTXT(domain)
    return result.entries || []
  } catch (error) {
    // Fallback to Node.js dns on API errors
    if (error instanceof NightcrawlerError && error.statusCode === 404) {
      // 404 means record not found - return empty array
      return []
    }
    // For other errors, fallback to Node.js dns
    return fallbackTXT(domain)
  }
}

export async function lookupMX(domain: string): Promise<Array<{ priority: number; exchange: string }>> {
  try {
    const result = await nightcrawler.lookupMX(domain)
    return result.mailservers.map((mx) => ({
      priority: mx.preference,
      exchange: mx.exchange,
    }))
  } catch (error) {
    // Fallback to Node.js dns on API errors
    if (error instanceof NightcrawlerError && error.statusCode === 404) {
      return []
    }
    try {
      const records = await dns.resolveMx(domain)
      return records.map((r) => ({ priority: r.priority, exchange: r.exchange }))
    } catch (fallbackError) {
      return []
    }
  }
}

export async function lookupA(domain: string): Promise<string[]> {
  try {
    const result = await nightcrawler.lookupA(domain)
    return result.addresses.filter((addr): addr is string => typeof addr === 'string')
  } catch (error) {
    // Fallback to Node.js dns on API errors
    if (error instanceof NightcrawlerError && error.statusCode === 404) {
      return []
    }
    try {
      const records = await dns.resolve4(domain)
      return records
    } catch (fallbackError) {
      return []
    }
  }
}

export async function lookupAAAA(domain: string): Promise<string[]> {
  // Nightcrawler doesn't have a separate AAAA endpoint, use A which includes both
  try {
    const result = await nightcrawler.lookupA(domain)
    // Filter for IPv6 addresses
    return result.addresses.filter(
      (addr): addr is string => typeof addr === 'string' && addr.includes(':')
    )
  } catch (error) {
    // Fallback to Node.js dns
    try {
      const records = await dns.resolve6(domain)
      return records
    } catch (fallbackError) {
      return []
    }
  }
}

export async function lookupNS(domain: string): Promise<string[]> {
  try {
    const result = await nightcrawler.lookupNS(domain)
    return result.nameservers || []
  } catch (error) {
    // Fallback to Node.js dns on API errors
    if (error instanceof NightcrawlerError && error.statusCode === 404) {
      return []
    }
    try {
      const records = await dns.resolveNs(domain)
      return records
    } catch (fallbackError) {
      return []
    }
  }
}

export async function lookupDMARC(domain: string): Promise<string | null> {
  try {
    const result = await nightcrawler.lookupDMARC(domain)
    // Find DMARC record in entries
    const dmarcRecord = result.entries.find((r) => r.startsWith('v=DMARC1'))
    return dmarcRecord || null
  } catch (error) {
    // Fallback to Node.js dns on API errors
    if (error instanceof NightcrawlerError && error.statusCode === 404) {
      return null
    }
    try {
      const records = await lookupTXT(`_dmarc.${domain}`)
      const dmarcRecord = records.find((r) => r.startsWith('v=DMARC1'))
      return dmarcRecord || null
    } catch (fallbackError) {
      return null
    }
  }
}

export async function lookupSPF(domain: string): Promise<string | null> {
  try {
    const result = await nightcrawler.lookupSPF(domain)
    // Find SPF record in entries
    const spfRecord = result.entries.find((r) => r.startsWith('v=spf1'))
    return spfRecord || null
  } catch (error) {
    // Fallback to Node.js dns on API errors
    if (error instanceof NightcrawlerError && error.statusCode === 404) {
      return null
    }
    try {
      const records = await lookupTXT(domain)
      const spfRecord = records.find((r) => r.startsWith('v=spf1'))
      return spfRecord || null
    } catch (fallbackError) {
      return null
    }
  }
}

export async function lookupDKIM(domain: string, selector: string): Promise<string | null> {
  try {
    const result = await nightcrawler.lookupDKIM(domain, selector)
    return result.entries[0] || null
  } catch (error) {
    // Fallback to Node.js dns on API errors
    if (error instanceof NightcrawlerError && error.statusCode === 404) {
      return null
    }
    try {
      const records = await lookupTXT(`${selector}._domainkey.${domain}`)
      return records[0] || null
    } catch (fallbackError) {
      return null
    }
  }
}

export async function lookupMTASTS(domain: string): Promise<string | null> {
  try {
    const result = await nightcrawler.lookupMTASTS(domain)
    return result.entries[0] || null
  } catch (error) {
    // Fallback to Node.js dns on API errors
    if (error instanceof NightcrawlerError && error.statusCode === 404) {
      return null
    }
    try {
      const records = await lookupTXT(`_mta-sts.${domain}`)
      return records[0] || null
    } catch (fallbackError) {
      return null
    }
  }
}

export async function lookupTLSRPT(domain: string): Promise<string | null> {
  try {
    const result = await nightcrawler.lookupTLSRPT(domain)
    return result.entries[0] || null
  } catch (error) {
    // Fallback to Node.js dns on API errors
    if (error instanceof NightcrawlerError && error.statusCode === 404) {
      return null
    }
    try {
      const records = await lookupTXT(`_smtp._tls.${domain}`)
      return records[0] || null
    } catch (fallbackError) {
      return null
    }
  }
}

export async function lookupBIMI(domain: string): Promise<string | null> {
  try {
    const result = await nightcrawler.lookupBIMI(domain)
    return result.entries[0] || null
  } catch (error) {
    // Fallback to Node.js dns on API errors
    if (error instanceof NightcrawlerError && error.statusCode === 404) {
      return null
    }
    try {
      const records = await lookupTXT(`default._bimi.${domain}`)
      return records[0] || null
    } catch (fallbackError) {
      return null
    }
  }
}

import { promises as dns } from 'dns'
import { DNSBL_SERVERS } from '@/constants'
import { nightcrawler, NightcrawlerError } from './nightcrawler/client'
import type { BlacklistAnalysis, BlacklistResult } from '@/types'

/**
 * Fallback: Check if an IP is listed on a DNSBL using Node.js dns
 */
async function fallbackCheckDNSBL(
  ip: string,
  zone: string
): Promise<{ listed: boolean; name: string; zone: string }> {
  try {
    // Reverse IP for DNSBL lookup
    const parts = ip.split('.')
    const reversed = `${parts[3]}.${parts[2]}.${parts[1]}.${parts[0]}`
    const lookup = `${reversed}.${zone}`

    await dns.resolve4(lookup)
    return { listed: true, name: '', zone }
  } catch (error: any) {
    // NXDOMAIN means not listed
    if (error.code === 'ENOTFOUND' || error.code === 'NXDOMAIN') {
      return { listed: false, name: '', zone }
    }
    // Other errors might indicate listed
    return { listed: false, name: '', zone }
  }
}

/**
 * Check IP against multiple DNSBLs using Nightcrawler API with fallback
 */
export async function checkBlacklists(ip: string): Promise<BlacklistAnalysis> {
  try {
    // Use Nightcrawler API
    const result = await nightcrawler.checkBlacklist(ip)
    
    const results: BlacklistResult[] = result.blacklists.map((item) => ({
      name: item.blacklist,
      zone: item.blacklist, // Nightcrawler doesn't return zone separately
      listed: item.codes.length > 0, // If codes exist, IP is listed
      description: item.codes.join(', '), // Use codes as description
    }))

    const listedOn = results.filter((r) => r.listed).map((r) => r.name)

    return {
      status: result.is_blacklisted ? 'listed' : 'clean',
      ip: result.ip,
      listedOn,
      results,
      checkedCount: result.blacklists_checked,
    }
  } catch (error) {
    // Fallback to Node.js dns on API errors
    console.warn('Nightcrawler blacklist check failed, using fallback:', error)
    
    const results: BlacklistResult[] = []
    const listedOn: string[] = []

    // Check against major DNSBLs (limit to first 10 for performance)
    const checks = await Promise.all(
      DNSBL_SERVERS.slice(0, 10).map(async (dnsbl) => {
        const result = await fallbackCheckDNSBL(ip, dnsbl.zone)
        return {
          name: dnsbl.name,
          zone: dnsbl.zone,
          listed: result.listed,
          description: dnsbl.description,
        }
      })
    )

    for (const result of checks) {
      results.push(result)
      if (result.listed) {
        listedOn.push(result.name)
      }
    }

    return {
      status: listedOn.length > 0 ? 'listed' : 'clean',
      ip,
      listedOn,
      results,
      checkedCount: results.length,
    }
  }
}

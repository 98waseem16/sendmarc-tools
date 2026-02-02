import type { DetectedService, SPFMechanism } from '@/types'
import { KNOWN_SERVICES, SPF_MATCH_DATABASE } from '@/constants'

/**
 * Match SPF include domain against database
 */
function matchSPFInclude(includeDomain: string): {
  sender: string | null
  requiresSubdomain: boolean
  notes: string | null
} {
  // Check if the include domain ends with any known match string
  for (const match of SPF_MATCH_DATABASE) {
    if (includeDomain.endsWith(match.matchString)) {
      return {
        sender: match.sender,
        requiresSubdomain: match.requiresSubdomain,
        notes: match.notes || null,
      }
    }
  }
  return {
    sender: null,
    requiresSubdomain: false,
    notes: null,
  }
}

/**
 * Detect known email services from SPF mechanisms
 */
export function detectServices(
  mechanisms: SPFMechanism[]
): DetectedService[] {
  const detected: DetectedService[] = []

  for (const mechanism of mechanisms) {
    if (mechanism.type !== 'include') continue

    // First try to match against SPF match database
    const spfMatch = matchSPFInclude(mechanism.value)
    
    if (spfMatch.sender) {
      // Found in SPF match database
      detected.push({
        name: spfMatch.sender,
        include: mechanism.value,
        status: 'good', // Default to good, can be enhanced later
        note: spfMatch.notes || undefined,
        requiresSubdomain: spfMatch.requiresSubdomain,
        subdomainWarning: spfMatch.requiresSubdomain
          ? `${spfMatch.sender} uses subdomain alignment. This include may not be necessary if you're using a subdomain for sending.`
          : undefined,
      })
      continue
    }

    // Fallback to KNOWN_SERVICES for backward compatibility
    for (const service of KNOWN_SERVICES) {
      if (service.patterns.some((pattern) => mechanism.value.includes(pattern))) {
        detected.push({
          name: service.name,
          include: mechanism.value,
          status: service.status === 'good' ? 'good' :
                  service.status === 'caution' ? 'caution' : 'warning',
          note: service.note,
          icon: service.icon,
          category: service.category,
        })
        break
      }
    }
  }

  return detected
}

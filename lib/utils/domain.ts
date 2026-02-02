/**
 * Domain validation and normalization utilities
 */

export function normalizeDomain(domain: string): string {
  // Remove protocol
  domain = domain.replace(/^https?:\/\//, '')
  
  // Remove www.
  domain = domain.replace(/^www\./, '')
  
  // Remove paths and query strings
  domain = domain.split('/')[0]
  domain = domain.split('?')[0]
  
  // Remove trailing dots and spaces
  domain = domain.trim().replace(/\.+$/, '')
  
  return domain.toLowerCase()
}

export function isValidDomain(domain: string): boolean {
  if (!domain || domain.length === 0) return false
  
  const normalized = normalizeDomain(domain)
  
  // Basic domain validation regex
  const domainRegex = /^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/i
  
  return domainRegex.test(normalized)
}

export function extractDomainFromEmail(email: string): string | null {
  const match = email.match(/@([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/i)
  return match ? match[0].substring(1) : null
}

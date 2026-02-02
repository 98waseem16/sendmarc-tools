import type { AnalysisResponse } from '@/types'

/**
 * Generate human-readable summary from analysis
 */
export function generateHumanSummary(analysis: AnalysisResponse): string {
  const { overall, dmarc, spf, dkim, mx, mtaSts, tlsRpt, bimi, blacklist } = analysis

  const parts: string[] = []

  // Overall assessment
  if (overall.score >= 90) {
    parts.push(`Your domain ${analysis.domain} has excellent email security configuration.`)
  } else if (overall.score >= 70) {
    parts.push(`Your domain ${analysis.domain} has good email security, but there's room for improvement.`)
  } else if (overall.score >= 50) {
    parts.push(`Your domain ${analysis.domain} has basic email security, but several improvements are needed.`)
  } else {
    parts.push(`Your domain ${analysis.domain} has significant email security gaps that need immediate attention.`)
  }

  // DMARC
  if (dmarc.parsed?.policy === 'reject') {
    parts.push('DMARC is fully enforced with a reject policy.')
  } else if (dmarc.parsed?.policy === 'quarantine') {
    parts.push('DMARC is set to quarantine - consider moving to reject for full protection.')
  } else if (dmarc.status === 'missing') {
    parts.push('No DMARC record found - your domain is vulnerable to email spoofing.')
  } else if (dmarc.parsed?.policy === 'none') {
    parts.push('DMARC is set to none - it only monitors but does not block spoofed emails.')
  }

  // SPF
  if (spf.status === 'valid') {
    parts.push('SPF is properly configured.')
  } else if (spf.status === 'missing') {
    parts.push('No SPF record found.')
  } else if (spf.status === 'permerror') {
    parts.push('SPF has a permanent error - likely due to exceeding the 10 lookup limit.')
  }

  // DKIM
  if (dkim.status === 'found') {
    parts.push('DKIM is configured.')
  } else if (dkim.status === 'missing') {
    parts.push('No DKIM records found.')
  }

  // Additional protocols
  if (mtaSts.status === 'enforcing') {
    parts.push('MTA-STS is enforcing secure connections.')
  }
  if (tlsRpt.status === 'valid') {
    parts.push('TLS-RPT is configured for reporting.')
  }
  if (bimi.status === 'valid') {
    parts.push('BIMI is configured to display your logo.')
  } else if (dmarc.parsed?.policy === 'reject') {
    parts.push('Consider adding BIMI to display your logo in recipient inboxes.')
  }

  // Blacklist
  if (blacklist.status === 'listed') {
    parts.push('⚠️ Your IP is listed on one or more blacklists.')
  } else if (blacklist.status === 'clean') {
    parts.push('Your IP is not on any major blacklists.')
  }

  return parts.join(' ')
}

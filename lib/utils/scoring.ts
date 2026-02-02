import type { AnalysisResponse } from '@/types'

/**
 * Calculate overall score from individual protocol scores
 */
export function calculateOverallScore(analysis: AnalysisResponse): number {
  const weights = {
    dmarc: 0.30,
    spf: 0.20,
    dkim: 0.15,
    mx: 0.10,
    mtaSts: 0.10,
    tlsRpt: 0.05,
    bimi: 0.05,
    blacklist: 0.05,
  }

  const scores = {
    dmarc: (analysis.dmarc.score / 5) * 100,
    spf: (analysis.spf.score / 5) * 100,
    dkim: (analysis.dkim.score / 5) * 100,
    mx: (analysis.mx.score / 5) * 100,
    mtaSts: (analysis.mtaSts.score / 5) * 100,
    tlsRpt: (analysis.tlsRpt.score / 5) * 100,
    bimi: (analysis.bimi.score / 5) * 100,
    blacklist: analysis.blacklist.status === 'clean' ? 100 :
                analysis.blacklist.status === 'listed' ? 0 : 50,
  }

  const overallScore =
    scores.dmarc * weights.dmarc +
    scores.spf * weights.spf +
    scores.dkim * weights.dkim +
    scores.mx * weights.mx +
    scores.mtaSts * weights.mtaSts +
    scores.tlsRpt * weights.tlsRpt +
    scores.bimi * weights.bimi +
    scores.blacklist * weights.blacklist

  return Math.round(overallScore)
}

/**
 * Generate summary arrays from analysis
 */
export function generateSummary(analysis: AnalysisResponse): {
  good: string[]
  warnings: string[]
  critical: string[]
} {
  const good: string[] = []
  const warnings: string[] = []
  const critical: string[] = []

  // DMARC
  if (analysis.dmarc.status === 'valid' && analysis.dmarc.parsed?.policy === 'reject') {
    good.push('DMARC fully enforced')
  } else if (analysis.dmarc.status === 'missing') {
    critical.push('No DMARC record')
  } else if (analysis.dmarc.parsed?.policy === 'none') {
    warnings.push('DMARC policy set to none')
  }

  // SPF
  if (analysis.spf.status === 'valid') {
    good.push('SPF configured')
  } else if (analysis.spf.status === 'missing') {
    critical.push('No SPF record')
  } else if (analysis.spf.status === 'permerror') {
    critical.push('SPF permanent error (too many lookups)')
  }

  // DKIM
  if (analysis.dkim.status === 'found') {
    good.push('DKIM configured')
  } else if (analysis.dkim.status === 'missing') {
    warnings.push('No DKIM records found')
  }

  // MX
  if (analysis.mx.status === 'valid') {
    good.push('MX records configured')
  } else {
    critical.push('No MX records')
  }

  // MTA-STS
  if (analysis.mtaSts.status === 'enforcing') {
    good.push('MTA-STS enforcing')
  }

  // TLS-RPT
  if (analysis.tlsRpt.status === 'valid') {
    good.push('TLS-RPT configured')
  }

  // BIMI
  if (analysis.bimi.status === 'valid') {
    good.push('BIMI configured')
  }

  // Blacklist
  if (analysis.blacklist.status === 'listed') {
    critical.push('IP listed on blacklist')
  } else if (analysis.blacklist.status === 'clean') {
    good.push('IP not on blacklists')
  }

  return { good, warnings, critical }
}

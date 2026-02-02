import type { CompetitorDetection } from '@/types'
import { COMPETITOR_PATTERNS } from '@/constants'
import type { AnalysisResponse } from '@/types'

/**
 * Detect competitors from analysis results
 */
export function detectCompetitor(analysis: AnalysisResponse): CompetitorDetection {
  const signals: string[] = []
  let detected: CompetitorDetection['detected'] = null
  let confidence: 'high' | 'medium' | 'low' = 'low'

  // Check DMARC RUA
  const rua = analysis.dmarc.parsed?.aggregateReports || []
  for (const competitor of COMPETITOR_PATTERNS) {
    if (competitor.dmarcRua.some((pattern) => 
      rua.some((r) => r.includes(pattern))
    )) {
      detected = competitor.name as CompetitorDetection['detected']
      confidence = 'high'
      signals.push(`DMARC reports sent to ${competitor.displayName}`)
      break
    }
  }

  // Check SPF includes
  if (!detected) {
    const spfIncludes = analysis.spf.parsed?.mechanisms
      .filter((m) => m.type === 'include')
      .map((m) => m.value) || []

    for (const competitor of COMPETITOR_PATTERNS) {
      if (competitor.spfIncludes.some((pattern) =>
        spfIncludes.some((i) => i.includes(pattern))
      )) {
        detected = competitor.name as CompetitorDetection['detected']
        confidence = 'medium'
        signals.push(`SPF includes ${competitor.displayName} infrastructure`)
        break
      }
    }
  }

  // Check MX records
  if (!detected) {
    const mxHostnames = analysis.mx.records.map((r) => r.hostname)
    for (const competitor of COMPETITOR_PATTERNS) {
      if (competitor.mxRecords.some((pattern) =>
        mxHostnames.some((m) => m.includes(pattern))
      )) {
        detected = competitor.name as CompetitorDetection['detected']
        confidence = 'medium'
        signals.push(`MX records point to ${competitor.displayName}`)
        break
      }
    }
  }

  return {
    detected,
    signals,
    confidence,
  }
}

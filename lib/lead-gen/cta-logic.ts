import type { AnalysisResponse, CTA } from '@/types'

/**
 * Determine the appropriate CTA based on analysis results
 */
export function determineCTA(analysis: AnalysisResponse): CTA {
  const { dmarc, spf, competitor, bimi } = analysis

  // Priority 1: Competitor detected
  if (competitor.detected === 'proofpoint') {
    return {
      type: 'competitor',
      priority: 1,
      headline: 'Using Proofpoint for DMARC?',
      message:
        'Sendmarc customers typically save 30-50% on their annual DMARC costs while getting faster support and easier management.',
      buttonText: 'Compare Pricing',
      buttonUrl: '/compare/sendmarc-vs-proofpoint',
    }
  }

  if (competitor.detected === 'valimail') {
    return {
      type: 'competitor',
      priority: 1,
      headline: 'Considering a Valimail Alternative?',
      message:
        'See how Sendmarc compares on features, support, and pricing.',
      buttonText: 'Compare Solutions',
      buttonUrl: '/compare/sendmarc-vs-valimail',
    }
  }

  // Priority 2: No DMARC or p=none
  if (dmarc.status === 'missing') {
    return {
      type: 'trial',
      priority: 2,
      headline: 'Your Domain is Unprotected',
      message:
        "Without DMARC, anyone can send emails pretending to be you. Start a free trial and we'll help you get protected in 90 days.",
      buttonText: 'Start Free Trial',
      buttonUrl: 'https://sendmarc.com/trial',
    }
  }

  if (dmarc.parsed?.policy === 'none') {
    return {
      type: 'trial',
      priority: 2,
      headline: 'Your DMARC Needs Enforcement',
      message:
        'Your DMARC is set to "none" which only monitors - it doesn\'t block attackers. We\'ll help you safely move to full enforcement.',
      buttonText: 'Get to p=reject',
      buttonUrl: 'https://sendmarc.com/trial',
    }
  }

  // Priority 3: p=quarantine (almost there)
  if (dmarc.parsed?.policy === 'quarantine') {
    return {
      type: 'upgrade',
      priority: 3,
      headline: "You're Almost There!",
      message:
        'Moving from quarantine to reject is the final step to full protection. Let us help you make the transition safely.',
      buttonText: 'Complete Your Protection',
      buttonUrl: 'https://sendmarc.com/demo',
    }
  }

  // Priority 4: Fully protected but no BIMI
  if (dmarc.parsed?.policy === 'reject' && bimi.status === 'missing') {
    return {
      type: 'bimi',
      priority: 4,
      headline: 'Add Your Logo to Emails',
      message:
        'Congratulations on full DMARC protection! Take it further with BIMI to display your logo in recipient inboxes.',
      buttonText: 'Learn About BIMI',
      buttonUrl: 'https://sendmarc.com/bimi',
    }
  }

  // Priority 5: Everything good
  return {
    type: 'monitoring',
    priority: 5,
    headline: 'Excellent Email Security!',
    message:
      'Your domain is well protected. Want to ensure it stays that way with continuous monitoring?',
    buttonText: 'Explore Monitoring',
    buttonUrl: 'https://sendmarc.com/monitoring',
  }
}

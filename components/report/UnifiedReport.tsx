'use client'

import { lazy, Suspense } from 'react'
import { useQuery } from '@tanstack/react-query'
import { ExecutiveSummary } from './ExecutiveSummary'
import { StatusOverview } from './StatusOverview'
import { ContextualCTA } from '@/components/lead-gen/ContextualCTA'
import { DomainInput } from '@/components/domain-input/DomainInput'
import { useRouter } from 'next/navigation'
import type { AnalysisResponse } from '@/types'
import { exportToPDF, shareReport } from '@/lib/utils/pdf-export'

// Lazy load sections for better performance
const DMARCSection = lazy(() => import('./sections/DMARCSection').then(m => ({ default: m.DMARCSection })))
const SPFSection = lazy(() => import('./sections/SPFSection').then(m => ({ default: m.SPFSection })))
const DKIMSection = lazy(() => import('./sections/DKIMSection').then(m => ({ default: m.DKIMSection })))
const MXSection = lazy(() => import('./sections/MXSection').then(m => ({ default: m.MXSection })))
const MTASTSSection = lazy(() => import('./sections/MTASTSSection').then(m => ({ default: m.MTASTSSection })))
const TLSRPTSection = lazy(() => import('./sections/TLSRPTSection').then(m => ({ default: m.TLSRPTSection })))
const BIMISection = lazy(() => import('./sections/BIMISection').then(m => ({ default: m.BIMISection })))
const DNSSection = lazy(() => import('./sections/DNSSection').then(m => ({ default: m.DNSSection })))
const BlacklistSection = lazy(() => import('./sections/BlacklistSection').then(m => ({ default: m.BlacklistSection })))

interface UnifiedReportProps {
  domain: string
}

async function fetchAnalysis(domain: string): Promise<AnalysisResponse> {
  const response = await fetch(`/api/analyze/${domain}`)
  if (!response.ok) {
    throw new Error('Failed to fetch analysis')
  }
  return response.json()
}

export function UnifiedReport({ domain }: UnifiedReportProps) {
  const router = useRouter()
  const { data, isLoading, error } = useQuery({
    queryKey: ['analysis', domain],
    queryFn: () => fetchAnalysis(domain),
  })

  const handleDomainChange = (newDomain: string) => {
    router.push(`/analyze/${newDomain}`)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-sendmarc-gray-50">
        <div className="container-main py-8">
          <div className="skeleton h-64 w-full rounded-lg mb-8" />
          <div className="skeleton h-32 w-full rounded-lg" />
        </div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-sendmarc-gray-50">
        <div className="container-main py-8">
          <div className="card p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Error Loading Analysis</h2>
            <p className="text-sendmarc-gray-600 mb-6">
              {error instanceof Error ? error.message : 'Failed to load analysis'}
            </p>
            <button
              onClick={() => router.push('/')}
              className="btn btn-primary"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-sendmarc-gray-50 unified-report-content">
      {/* Domain Input Bar */}
      <div className="bg-white border-b border-sendmarc-gray-200 py-4">
        <div className="container-main">
          <div className="flex gap-4 items-center">
            <span className="text-sm font-medium text-sendmarc-gray-600 whitespace-nowrap">
              Domain:
            </span>
            <div className="flex-1 max-w-md">
              <DomainInput
                placeholder={domain}
                buttonText="Analyze"
                size="md"
                onSubmit={handleDomainChange}
                autoFocus={false}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Dark Background Section */}
      <section className="gradient-hero text-white py-12">
        <div className="container-main">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                Analysis for {data.domain}
              </h1>
              <p className="text-white/70">
                Generated on {new Date(data.timestamp).toLocaleString()}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => shareReport(data.domain)}
                className="btn btn-secondary text-white border-white/20 hover:bg-white/10"
              >
                Share
              </button>
              <button
                onClick={() => exportToPDF(data.domain)}
                className="btn btn-secondary text-white border-white/20 hover:bg-white/10"
              >
                PDF
              </button>
            </div>
          </div>

          <ExecutiveSummary analysis={data} />
          <StatusOverview analysis={data} />
        </div>
      </section>

      {/* Detailed Analysis Sections */}
      <section className="py-12">
        <div className="container-main">
          <h2 className="text-2xl font-bold mb-6">Detailed Analysis</h2>
          <div className="space-y-4">
            <Suspense fallback={<div className="skeleton h-32 w-full rounded-lg" />}>
              <DMARCSection analysis={data.dmarc} />
            </Suspense>
            <Suspense fallback={<div className="skeleton h-32 w-full rounded-lg" />}>
              <SPFSection analysis={data.spf} />
            </Suspense>
            <Suspense fallback={<div className="skeleton h-32 w-full rounded-lg" />}>
              <DKIMSection analysis={data.dkim} />
            </Suspense>
            <Suspense fallback={<div className="skeleton h-32 w-full rounded-lg" />}>
              <MXSection analysis={data.mx} />
            </Suspense>
            <Suspense fallback={<div className="skeleton h-32 w-full rounded-lg" />}>
              <MTASTSSection analysis={data.mtaSts} />
            </Suspense>
            <Suspense fallback={<div className="skeleton h-32 w-full rounded-lg" />}>
              <TLSRPTSection analysis={data.tlsRpt} />
            </Suspense>
            <Suspense fallback={<div className="skeleton h-32 w-full rounded-lg" />}>
              <BIMISection analysis={data.bimi} />
            </Suspense>
            <Suspense fallback={<div className="skeleton h-32 w-full rounded-lg" />}>
              <DNSSection analysis={data.dns} />
            </Suspense>
            <Suspense fallback={<div className="skeleton h-32 w-full rounded-lg" />}>
              <BlacklistSection analysis={data.blacklist} />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Contextual CTA */}
      <ContextualCTA cta={data.cta} variant="banner" />
    </div>
  )
}

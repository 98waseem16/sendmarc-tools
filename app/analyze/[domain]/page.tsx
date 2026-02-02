import { UnifiedReport } from '@/components/report/UnifiedReport'
import { notFound } from 'next/navigation'
import { isValidDomain, normalizeDomain } from '@/lib/utils/domain'

interface PageProps {
  params: {
    domain: string
  }
}

export default async function AnalyzePage({ params }: PageProps) {
  const domain = normalizeDomain(params.domain)

  if (!isValidDomain(domain)) {
    notFound()
  }

  return <UnifiedReport domain={domain} />
}

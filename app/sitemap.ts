import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://tools.sendmarc.com'

  const tools = [
    'dmarc-checker',
    'spf-checker',
    'dkim-checker',
    'mx-lookup',
    'dns-lookup',
    'mta-sts-checker',
    'tls-rpt-checker',
    'bimi-checker',
    'blacklist-checker',
    'header-analyzer',
    'spf-policy-tester',
    'cidr-calculator',
    'dkim-generator',
  ]

  const learnArticles = [
    'what-is-dmarc',
    'what-is-spf',
    'what-is-dkim',
    'spf-lookup-limit',
    'dmarc-policies',
    'spf-subdomain-alignment',
    'email-authentication-basics',
  ]

  const routes = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    ...tools.map((tool) => ({
      url: `${baseUrl}/tools/${tool}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    {
      url: `${baseUrl}/learn`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    ...learnArticles.map((article) => ({
      url: `${baseUrl}/learn/${article}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]

  return routes
}

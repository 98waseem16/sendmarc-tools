export function DMARCCheckerStructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'DMARC Checker',
          url: 'https://tools.sendmarc.com/tools/dmarc-checker',
          applicationCategory: 'SecurityApplication',
          operatingSystem: 'Web',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
          description:
            'Free DMARC record checker and analyzer. Validate your domain\'s DMARC configuration and get actionable recommendations.',
        }),
      }}
    />
  )
}

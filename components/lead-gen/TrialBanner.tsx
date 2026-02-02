import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

interface TrialBannerProps {
  headline: string
  message: string
  buttonText?: string
  buttonUrl?: string
}

export function TrialBanner({
  headline,
  message,
  buttonText = 'Start Free Trial',
  buttonUrl = 'https://sendmarc.com/trial',
}: TrialBannerProps) {
  return (
    <section className="py-16 bg-gradient-to-r from-sendmarc-blue-500 to-sendmarc-blue-600 text-white">
      <div className="container-main">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">{headline}</h2>
          <p className="text-xl text-white/90 mb-8">{message}</p>
          <Button
            variant="primary"
            size="lg"
            href={buttonUrl}
            className="bg-white text-sendmarc-blue-950 hover:bg-sendmarc-gray-100"
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </section>
  )
}

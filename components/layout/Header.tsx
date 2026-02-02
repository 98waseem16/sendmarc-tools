import Link from 'next/link'
import { Navigation } from './Navigation'
import { Shield } from 'lucide-react'

export function Header() {
  return (
    <header className="bg-white border-b border-sendmarc-gray-200 sticky top-0 z-50">
      <div className="container-main">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <Shield className="w-8 h-8 text-sendmarc-blue-500" />
            <span className="text-xl font-bold text-sendmarc-blue-950">
              SENDMARC Tools
            </span>
          </Link>
          <Navigation />
        </div>
      </div>
    </header>
  )
}

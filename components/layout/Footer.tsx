import Link from 'next/link'
import { Shield } from 'lucide-react'

export function Footer() {
  const toolLinks = [
    { name: 'DMARC Checker', href: '/tools/dmarc-checker' },
    { name: 'SPF Checker', href: '/tools/spf-checker' },
    { name: 'DKIM Checker', href: '/tools/dkim-checker' },
    { name: 'MX Lookup', href: '/tools/mx-lookup' },
    { name: 'DNS Lookup', href: '/tools/dns-lookup' },
    { name: 'Blacklist Checker', href: '/tools/blacklist-checker' },
    { name: 'Header Analyzer', href: '/tools/header-analyzer' },
    { name: 'SPF Policy Tester', href: '/tools/spf-policy-tester' },
    { name: 'CIDR Calculator', href: '/tools/cidr-calculator' },
    { name: 'DKIM Generator', href: '/tools/dkim-generator' },
  ]

  const resourceLinks = [
    { name: 'What is DMARC?', href: '/learn/what-is-dmarc' },
    { name: 'What is SPF?', href: '/learn/what-is-spf' },
    { name: 'What is DKIM?', href: '/learn/what-is-dkim' },
    { name: 'All Articles', href: '/learn' },
  ]

  const companyLinks = [
    { name: 'About Sendmarc', href: 'https://sendmarc.com/about' },
    { name: 'Contact Us', href: 'https://sendmarc.com/contact' },
    { name: 'Privacy Policy', href: 'https://sendmarc.com/privacy' },
  ]

  return (
    <footer className="bg-sendmarc-blue-950 text-white mt-auto">
      <div className="container-main py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Shield className="w-6 h-6 text-sendmarc-blue-500" />
              <span className="text-lg font-bold">SENDMARC Tools</span>
            </Link>
            <p className="text-white/70 text-sm">
              Free email security analysis tools for DMARC, SPF, DKIM, and more.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Tools</h3>
            <ul className="space-y-2">
              {toolLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              {resourceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-white/70">
          © {new Date().getFullYear()} Sendmarc. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronDown, Menu, X } from 'lucide-react'

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const toolsMenu = [
    { name: 'All-in-One Analysis', href: '/', divider: false },
    { name: '─────────────', href: '#', divider: true },
    { name: 'DMARC Checker', href: '/tools/dmarc-checker', divider: false },
    { name: 'SPF Checker', href: '/tools/spf-checker', divider: false },
    { name: 'DKIM Checker', href: '/tools/dkim-checker', divider: false },
    { name: 'MX Lookup', href: '/tools/mx-lookup', divider: false },
    { name: 'DNS Lookup', href: '/tools/dns-lookup', divider: false },
    { name: '─────────────', href: '#', divider: true },
    { name: 'Blacklist Checker', href: '/tools/blacklist-checker', divider: false },
    { name: 'Header Analyzer', href: '/tools/header-analyzer', divider: false },
    { name: 'SPF Policy Tester', href: '/tools/spf-policy-tester', divider: false },
    { name: '─────────────', href: '#', divider: true },
    { name: 'CIDR Calculator', href: '/tools/cidr-calculator', divider: false },
    { name: 'DKIM Generator', href: '/tools/dkim-generator', divider: false },
  ]

  const learnMenu = [
    { name: 'What is DMARC?', href: '/learn/what-is-dmarc' },
    { name: 'What is SPF?', href: '/learn/what-is-spf' },
    { name: 'What is DKIM?', href: '/learn/what-is-dkim' },
    { name: 'All Articles', href: '/learn' },
  ]

  return (
    <nav className="hidden md:flex items-center gap-6">
      <DropdownMenu
        label="Tools"
        items={toolsMenu}
        isOpen={openDropdown === 'tools'}
        onToggle={() => setOpenDropdown(openDropdown === 'tools' ? null : 'tools')}
      />
      <DropdownMenu
        label="Learn"
        items={learnMenu}
        isOpen={openDropdown === 'learn'}
        onToggle={() => setOpenDropdown(openDropdown === 'learn' ? null : 'learn')}
      />
      <Link
        href="https://sendmarc.com"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sendmarc-blue-500 hover:text-sendmarc-blue-600 font-medium"
      >
        Sendmarc.com
      </Link>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden p-2"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Menu className="w-6 h-6" />
        )}
      </button>
    </nav>
  )
}

function DropdownMenu({
  label,
  items,
  isOpen,
  onToggle,
}: {
  label: string
  items: Array<{ name: string; href: string; divider?: boolean }>
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className="flex items-center gap-1 text-sendmarc-blue-950 hover:text-sendmarc-blue-600 font-medium"
      >
        {label}
        <ChevronDown
          className={`w-4 h-4 transition-transform ${
            isOpen ? 'transform rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-sendmarc-gray-200 py-2 z-50">
          {items.map((item, index) => (
            <div key={index}>
              {item.divider ? (
                <div className="px-4 py-2 text-sendmarc-gray-400 text-xs">
                  {item.name}
                </div>
              ) : (
                <Link
                  href={item.href}
                  className="block px-4 py-2 text-sm text-sendmarc-blue-950 hover:bg-sendmarc-gray-50"
                  onClick={onToggle}
                >
                  {item.name}
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

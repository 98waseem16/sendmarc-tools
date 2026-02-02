'use client'

import { ReactNode, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { StatusIcon } from './StatusIcon'

interface AccordionProps {
  title: string
  subtitle?: string
  status?: 'pass' | 'fail' | 'warning' | 'info'
  defaultOpen?: boolean
  children: ReactNode
  actions?: ReactNode // Right side actions when collapsed
}

export function Accordion({
  title,
  subtitle,
  status,
  defaultOpen = false,
  children,
  actions,
}: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="border border-sendmarc-gray-200 rounded-lg overflow-hidden">
      <div
        className="expandable-header"
        onClick={() => setIsOpen(!isOpen)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setIsOpen(!isOpen)
          }
        }}
      >
        <div className="flex items-center gap-3 flex-1">
          {status && <StatusIcon status={status} size="sm" />}
          <div className="flex-1">
            <h3 className="font-semibold text-sendmarc-blue-950">{title}</h3>
            {subtitle && (
              <p className="text-sm text-sendmarc-gray-600">{subtitle}</p>
            )}
          </div>
          {actions && <div className="mr-2">{actions}</div>}
        </div>
        <ChevronDown
          className={`w-5 h-5 text-sendmarc-gray-400 transition-transform ${
            isOpen ? 'transform rotate-180' : ''
          }`}
        />
      </div>
      <div
        className={`expandable-content ${
          isOpen ? 'max-h-[5000px]' : 'max-h-0'
        }`}
      >
        <div className="p-4">{children}</div>
      </div>
    </div>
  )
}

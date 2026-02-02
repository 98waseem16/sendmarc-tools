'use client'

import { ReactNode, useState } from 'react'

interface TooltipProps {
  content: ReactNode
  children: ReactNode
  position?: 'top' | 'bottom' | 'left' | 'right'
  trigger?: 'hover' | 'click'
  maxWidth?: number
}

export function Tooltip({
  content,
  children,
  position = 'top',
  trigger = 'hover',
  maxWidth = 200,
}: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false)

  const handleMouseEnter = () => {
    if (trigger === 'hover') setIsVisible(true)
  }

  const handleMouseLeave = () => {
    if (trigger === 'hover') setIsVisible(false)
  }

  const handleClick = () => {
    if (trigger === 'click') setIsVisible(!isVisible)
  }

  const positionClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  }

  return (
    <div
      className="relative inline-block"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      {children}
      {isVisible && (
        <div
          className={`tooltip ${positionClasses[position]}`}
          style={{ maxWidth: `${maxWidth}px` }}
        >
          {content}
          <div className={`tooltip-arrow ${positionClasses[position]}`} />
        </div>
      )}
    </div>
  )
}

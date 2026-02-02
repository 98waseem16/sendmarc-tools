'use client'

import { useEffect, useRef } from 'react'

interface ScoreCircleProps {
  score: number // 0-100 for overall, 0-5 for categories
  maxScore?: number // Default 100
  size?: 'sm' | 'md' | 'lg'
  label?: string // e.g., "Low Risk", "High Risk"
  showPercentage?: boolean
  colorThresholds?: {
    success: number // Score >= this = green
    warning: number // Score >= this = amber
    // Below warning = red
  }
}

export function ScoreCircle({
  score,
  maxScore = 100,
  size = 'md',
  label,
  showPercentage = true,
  colorThresholds = { success: 70, warning: 50 },
}: ScoreCircleProps) {
  const svgRef = useRef<SVGCircleElement>(null)
  const percentage = (score / maxScore) * 100
  const circumference = 2 * Math.PI * 45 // radius = 45
  const offset = circumference - (percentage / 100) * circumference

  const getColor = () => {
    if (percentage >= colorThresholds.success) return '#15B546' // success
    if (percentage >= colorThresholds.warning) return '#D4A017' // warning
    return '#B71322' // error
  }

  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-32 h-32',
  }

  useEffect(() => {
    if (svgRef.current) {
      svgRef.current.style.strokeDashoffset = String(offset)
    }
  }, [offset])

  return (
    <div className={`score-circle ${sizeClasses[size]}`}>
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx="50%"
          cy="50%"
          r="45%"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          className="text-sendmarc-gray-200"
        />
        <circle
          ref={svgRef}
          cx="50%"
          cy="50%"
          r="45%"
          fill="none"
          stroke={getColor()}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {showPercentage && (
          <span className="text-2xl font-bold" style={{ color: getColor() }}>
            {Math.round(percentage)}
          </span>
        )}
        {label && (
          <span className="text-xs text-sendmarc-gray-600 mt-1">{label}</span>
        )}
      </div>
    </div>
  )
}

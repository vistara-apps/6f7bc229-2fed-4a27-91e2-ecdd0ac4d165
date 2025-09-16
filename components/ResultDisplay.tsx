'use client'

import { useEffect, useState } from 'react'
import { CheckCircle, XCircle, TrendingUp, TrendingDown } from 'lucide-react'
import { formatCurrency } from '../lib/utils'
import { cn } from '../lib/utils'
import type { FlipResult } from '../lib/types'

interface ResultDisplayProps {
  result: FlipResult
}

export function ResultDisplay({ result }: ResultDisplayProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const timer = setTimeout(() => {
      setIsVisible(false)
    }, 5000) // Hide after 5 seconds

    return () => clearTimeout(timer)
  }, [result])

  if (!isVisible) return null

  return (
    <div className={cn(
      "fixed bottom-4 right-4 p-4 rounded-lg shadow-lg max-w-sm animate-bounce-in z-50",
      result.won ? "bg-success text-white" : "bg-danger text-white"
    )}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          {result.won ? (
            <CheckCircle size={24} />
          ) : (
            <XCircle size={24} />
          )}
        </div>
        
        <div className="flex-1 space-y-1">
          <div className="flex items-center space-x-2">
            <h4 className="font-semibold">
              {result.won ? 'You Won!' : 'You Lost'}
            </h4>
            {result.won ? (
              <TrendingUp size={16} />
            ) : (
              <TrendingDown size={16} />
            )}
          </div>
          
          <p className="text-sm opacity-90">
            Result: {result.result === 'bull' ? '🐂 Bull' : '🐻 Bear'}
          </p>
          
          <div className="text-sm space-y-1">
            {result.won && (
              <p>Payout: {formatCurrency(result.payout)}</p>
            )}
            <p>Fee: {formatCurrency(result.fee)}</p>
          </div>
        </div>
        
        <button
          onClick={() => setIsVisible(false)}
          className="text-white/70 hover:text-white transition-colors duration-200"
        >
          ×
        </button>
      </div>
    </div>
  )
}

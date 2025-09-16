'use client'

import { useEffect, useState } from 'react'
import { cn } from '../lib/utils'

interface CoinAnimationProps {
  isFlipping: boolean
  result?: 'bull' | 'bear'
  userSelection?: 'bull' | 'bear'
}

export function CoinAnimation({ isFlipping, result, userSelection }: CoinAnimationProps) {
  const [showResult, setShowResult] = useState(false)

  useEffect(() => {
    if (isFlipping) {
      setShowResult(false)
      const timer = setTimeout(() => {
        setShowResult(true)
      }, 1800) // Show result near end of animation
      
      return () => clearTimeout(timer)
    }
  }, [isFlipping])

  const getBullIcon = () => (
    <svg viewBox="0 0 24 24" className="w-12 h-12 fill-current">
      <path d="M12 2C8.5 2 5.5 4.5 5.5 7.5c0 1.5.5 3 1.5 4.5L12 22l5-10c1-1.5 1.5-3 1.5-4.5C18.5 4.5 15.5 2 12 2zm0 7c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/>
    </svg>
  )

  const getBearIcon = () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
    </svg>
  )

  return (
    <div className="relative">
      <div
        className={cn(
          "w-48 h-48 rounded-full border-8 border-gray-300 flex items-center justify-center relative overflow-hidden",
          "bg-gradient-to-br from-gray-100 to-gray-300",
          isFlipping && "coin-flip"
        )}
        style={{
          background: showResult && result 
            ? result === 'bull' 
              ? 'linear-gradient(135deg, #4a5568 0%, #2d3748 50%, #e2e8f0 50%, #f7fafc 100%)'
              : 'linear-gradient(135deg, #e2e8f0 0%, #f7fafc 50%, #4a5568 50%, #2d3748 100%)'
            : 'linear-gradient(135deg, #4a5568 0%, #2d3748 50%, #e2e8f0 50%, #f7fafc 100%)'
        }}
      >
        {/* Bull Side */}
        <div className={cn(
          "absolute inset-0 flex items-center justify-center text-gray-700",
          "left-0 w-1/2"
        )}>
          {getBullIcon()}
        </div>
        
        {/* Bear Side */}
        <div className={cn(
          "absolute inset-0 flex items-center justify-center text-gray-700",
          "right-0 w-1/2"
        )}>
          {getBearIcon()}
        </div>

        {/* Result Overlay */}
        {showResult && result && (
          <div className={cn(
            "absolute inset-0 flex items-center justify-center animate-bounce-in",
            "text-white text-6xl font-bold"
          )}>
            {result === 'bull' ? '🐂' : '🐻'}
          </div>
        )}
      </div>

      {/* Selection Indicator */}
      {userSelection && isFlipping && (
        <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
          <div className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
            You picked: {userSelection === 'bull' ? '🐂 Bull' : '🐻 Bear'}
          </div>
        </div>
      )}
    </div>
  )
}

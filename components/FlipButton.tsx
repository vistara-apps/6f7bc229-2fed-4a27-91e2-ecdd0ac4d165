'use client'

import { useState } from 'react'
import { cn } from '../lib/utils'
import { GAME_CONFIG } from '../lib/constants'

interface FlipButtonProps {
  onFlip: (selection: 'bull' | 'bear') => void
  isFlipping: boolean
  isConnected: boolean
  balance: number
}

export function FlipButton({ onFlip, isFlipping, isConnected, balance }: FlipButtonProps) {
  const [selectedSide, setSelectedSide] = useState<'bull' | 'bear' | null>(null)
  const [showSelection, setShowSelection] = useState(false)

  const canFlip = isConnected && balance >= GAME_CONFIG.FLIP_FEE && !isFlipping

  const handleMainButtonClick = () => {
    if (!canFlip) return
    
    if (!showSelection) {
      setShowSelection(true)
      return
    }

    if (selectedSide) {
      onFlip(selectedSide)
      setShowSelection(false)
      setSelectedSide(null)
    }
  }

  const handleSideSelection = (side: 'bull' | 'bear') => {
    setSelectedSide(side)
    onFlip(side)
    setShowSelection(false)
    setSelectedSide(null)
  }

  if (showSelection) {
    return (
      <div className="space-y-4">
        <p className="text-foreground font-medium">Choose your side:</p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => handleSideSelection('bull')}
            className={cn(
              "flex-1 max-w-32 py-4 px-6 rounded-lg font-semibold transition-all duration-200",
              "bg-success hover:bg-success/90 text-white",
              "transform hover:scale-105 active:scale-95"
            )}
            disabled={isFlipping}
          >
            <div className="flex flex-col items-center space-y-2">
              <span className="text-2xl">🐂</span>
              <span>Bull</span>
            </div>
          </button>
          
          <button
            onClick={() => handleSideSelection('bear')}
            className={cn(
              "flex-1 max-w-32 py-4 px-6 rounded-lg font-semibold transition-all duration-200",
              "bg-danger hover:bg-danger/90 text-white",
              "transform hover:scale-105 active:scale-95"
            )}
            disabled={isFlipping}
          >
            <div className="flex flex-col items-center space-y-2">
              <span className="text-2xl">🐻</span>
              <span>Bear</span>
            </div>
          </button>
        </div>
        
        <button
          onClick={() => setShowSelection(false)}
          className="text-secondary-text hover:text-foreground text-sm transition-colors duration-200"
        >
          Cancel
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={handleMainButtonClick}
      disabled={!canFlip}
      className={cn(
        "w-full max-w-xs mx-auto py-4 px-8 rounded-lg font-semibold text-lg transition-all duration-200",
        "transform hover:scale-105 active:scale-95",
        canFlip
          ? "bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white shadow-lg"
          : "bg-surface text-secondary-text cursor-not-allowed",
        isFlipping && "animate-pulse"
      )}
    >
      {isFlipping ? (
        <div className="flex items-center justify-center space-x-2">
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          <span>Flipping...</span>
        </div>
      ) : !isConnected ? (
        'Connect Wallet'
      ) : balance < GAME_CONFIG.FLIP_FEE ? (
        'Insufficient Balance'
      ) : (
        'Flip flip'
      )}
    </button>
  )
}

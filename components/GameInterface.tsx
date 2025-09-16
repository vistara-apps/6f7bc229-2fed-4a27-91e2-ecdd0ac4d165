'use client'

import { useState, useCallback } from 'react'
import { CoinAnimation } from './CoinAnimation'
import { FlipButton } from './FlipButton'
import { BalanceDisplay } from './BalanceDisplay'
import { GameStats } from './GameStats'
import { ResultDisplay } from './ResultDisplay'
import { GAME_CONFIG, FLIP_SIDES } from '../lib/constants'
import { generateSecureRandom, calculatePayout, sleep } from '../lib/utils'
import type { GameState, FlipResult } from '../lib/types'

export function GameInterface() {
  const [gameState, setGameState] = useState<GameState>({
    isFlipping: false,
    balance: 0.1234, // Mock initial balance
    isConnected: true,
  })
  
  const [lastResult, setLastResult] = useState<FlipResult | null>(null)
  const [winRate, setWinRate] = useState<number>(50)
  const [totalFlips, setTotalFlips] = useState<number>(0)

  const handleFlip = useCallback(async (selection: 'bull' | 'bear') => {
    if (gameState.isFlipping || !gameState.isConnected) return
    
    const stake = GAME_CONFIG.FLIP_FEE
    if (gameState.balance < stake) {
      // Handle insufficient balance
      return
    }

    setGameState(prev => ({
      ...prev,
      isFlipping: true,
      userSelection: selection,
    }))

    // Simulate transaction delay
    await sleep(500)

    // Generate random result
    const isHeads = generateSecureRandom()
    const result = isHeads ? FLIP_SIDES.BULL : FLIP_SIDES.BEAR
    const won = result === selection
    const payout = won ? calculatePayout(stake, GAME_CONFIG.FLIP_FEE) : 0

    // Wait for animation to complete
    await sleep(GAME_CONFIG.ANIMATION_DURATION)

    const flipResult: FlipResult = {
      result,
      won,
      payout,
      fee: GAME_CONFIG.FLIP_FEE,
    }

    setLastResult(flipResult)
    setTotalFlips(prev => prev + 1)
    
    // Update balance
    setGameState(prev => ({
      ...prev,
      isFlipping: false,
      balance: prev.balance - stake + payout,
      lastResult: result,
    }))

    // Update win rate (simplified calculation)
    if (won) {
      setWinRate(prev => Math.min(100, prev + 1))
    } else {
      setWinRate(prev => Math.max(0, prev - 1))
    }
  }, [gameState.isFlipping, gameState.isConnected, gameState.balance])

  return (
    <div className="space-y-8">
      {/* Balance and Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <BalanceDisplay 
          balance={gameState.balance}
          isConnected={gameState.isConnected}
        />
        <GameStats 
          winRate={winRate}
          totalFlips={totalFlips}
        />
      </div>

      {/* Main Game Area */}
      <div className="bg-surface rounded-xl p-8 shadow-card">
        <div className="text-center space-y-8">
          {/* Win Rate Display */}
          <div className="space-y-2">
            <p className="text-secondary-text text-sm">50% Win Rate</p>
          </div>

          {/* Coin Animation */}
          <div className="flex justify-center">
            <CoinAnimation 
              isFlipping={gameState.isFlipping}
              result={gameState.lastResult}
              userSelection={gameState.userSelection}
            />
          </div>

          {/* Win Rate Display (Bottom) */}
          <div className="space-y-2">
            <p className="text-secondary-text text-sm">50% Win Rate</p>
          </div>

          {/* Flip Button */}
          <div className="space-y-4">
            <FlipButton
              onFlip={handleFlip}
              isFlipping={gameState.isFlipping}
              isConnected={gameState.isConnected}
              balance={gameState.balance}
            />
            <p className="text-secondary-text text-sm">
              Fee per flip: {GAME_CONFIG.FLIP_FEE.toFixed(4)}$
            </p>
          </div>
        </div>
      </div>

      {/* Result Display */}
      {lastResult && (
        <ResultDisplay result={lastResult} />
      )}
    </div>
  )
}

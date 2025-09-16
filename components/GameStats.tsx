'use client'

import { TrendingUp, RotateCcw } from 'lucide-react'

interface GameStatsProps {
  winRate: number
  totalFlips: number
}

export function GameStats({ winRate, totalFlips }: GameStatsProps) {
  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Stats</h3>
        <TrendingUp className="text-accent" size={20} />
      </div>
      
      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-secondary-text">Win Rate</span>
            <span className="text-lg font-semibold text-foreground">
              {winRate.toFixed(1)}%
            </span>
          </div>
          <div className="w-full bg-background rounded-full h-2">
            <div 
              className="bg-success h-2 rounded-full transition-all duration-300"
              style={{ width: `${winRate}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <RotateCcw size={16} className="text-secondary-text" />
            <span className="text-sm text-secondary-text">Total Flips</span>
          </div>
          <span className="text-lg font-semibold text-foreground">
            {totalFlips}
          </span>
        </div>
      </div>
    </div>
  )
}

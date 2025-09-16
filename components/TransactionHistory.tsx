'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, Clock } from 'lucide-react'
import { formatCurrency } from '../lib/utils'
import { cn } from '../lib/utils'
import type { FlipHistory } from '../lib/types'

export function TransactionHistory() {
  const [history, setHistory] = useState<FlipHistory[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading transaction history
    const loadHistory = async () => {
      setIsLoading(true)
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock data
      const mockHistory: FlipHistory[] = [
        {
          flipId: '1',
          userId: 'user1',
          selection: 'bull',
          result: 'bull',
          stake: 0.005,
          payout: 0.00995,
          fee: 0.005,
          timestamp: Date.now() - 300000, // 5 minutes ago
        },
        {
          flipId: '2',
          userId: 'user1',
          selection: 'bear',
          result: 'bull',
          stake: 0.005,
          payout: 0,
          fee: 0.005,
          timestamp: Date.now() - 600000, // 10 minutes ago
        },
        {
          flipId: '3',
          userId: 'user1',
          selection: 'bull',
          result: 'bear',
          stake: 0.005,
          payout: 0,
          fee: 0.005,
          timestamp: Date.now() - 900000, // 15 minutes ago
        },
      ]
      
      setHistory(mockHistory)
      setIsLoading(false)
    }

    loadHistory()
  }, [])

  const formatTimeAgo = (timestamp: number) => {
    const now = Date.now()
    const diff = now - timestamp
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)

    if (days > 0) return `${days}d ago`
    if (hours > 0) return `${hours}h ago`
    if (minutes > 0) return `${minutes}m ago`
    return 'Just now'
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="flex items-center justify-between p-4 bg-background rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-surface rounded-full"></div>
                <div className="space-y-2">
                  <div className="w-24 h-4 bg-surface rounded"></div>
                  <div className="w-16 h-3 bg-surface rounded"></div>
                </div>
              </div>
              <div className="w-20 h-4 bg-surface rounded"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (history.length === 0) {
    return (
      <div className="text-center py-8">
        <Clock className="mx-auto mb-4 text-secondary-text" size={48} />
        <h3 className="text-lg font-medium text-foreground mb-2">
          No transactions yet
        </h3>
        <p className="text-secondary-text">
          Your flip history will appear here after your first game.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4 max-h-96 overflow-y-auto">
      {history.map((flip) => {
        const won = flip.payout > 0
        const netResult = won ? flip.payout - flip.stake : -flip.stake

        return (
          <div
            key={flip.flipId}
            className={cn(
              "flex items-center justify-between p-4 rounded-lg border-l-4 transition-colors duration-200",
              "bg-background hover:bg-surface/50",
              won ? "border-l-success" : "border-l-danger"
            )}
          >
            <div className="flex items-center space-x-3">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center",
                won ? "bg-success/20 text-success" : "bg-danger/20 text-danger"
              )}>
                {won ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              </div>
              
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-foreground">
                    {flip.selection === 'bull' ? '🐂' : '🐻'} → {flip.result === 'bull' ? '🐂' : '🐻'}
                  </span>
                  <span className={cn(
                    "text-xs px-2 py-1 rounded-full",
                    won ? "bg-success/20 text-success" : "bg-danger/20 text-danger"
                  )}>
                    {won ? 'Won' : 'Lost'}
                  </span>
                </div>
                <p className="text-sm text-secondary-text">
                  {formatTimeAgo(flip.timestamp)}
                </p>
              </div>
            </div>
            
            <div className="text-right">
              <p className={cn(
                "font-medium",
                won ? "text-success" : "text-danger"
              )}>
                {won ? '+' : ''}{formatCurrency(netResult)}
              </p>
              <p className="text-xs text-secondary-text">
                Fee: {formatCurrency(flip.fee)}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

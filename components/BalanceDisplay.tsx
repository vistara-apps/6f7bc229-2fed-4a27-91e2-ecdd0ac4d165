'use client'

import { Wallet, Plus } from 'lucide-react'
import { formatCurrency } from '../lib/utils'
import { cn } from '../lib/utils'

interface BalanceDisplayProps {
  balance: number
  isConnected: boolean
}

export function BalanceDisplay({ balance, isConnected }: BalanceDisplayProps) {
  const handleFundWallet = () => {
    // In a real app, this would trigger the fund wallet flow
    console.log('Fund wallet clicked')
  }

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Balance</h3>
        <Wallet className="text-primary" size={20} />
      </div>
      
      <div className="space-y-4">
        <div className="text-3xl font-bold text-foreground">
          {isConnected ? formatCurrency(balance) : '--'}
        </div>
        
        <div className="flex items-center space-x-2">
          <div className={cn(
            "w-2 h-2 rounded-full",
            isConnected ? "bg-success" : "bg-danger"
          )} />
          <span className="text-sm text-secondary-text">
            {isConnected ? 'Connected' : 'Not Connected'}
          </span>
        </div>

        {isConnected && (
          <button
            onClick={handleFundWallet}
            className="flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors duration-200 text-sm"
          >
            <Plus size={16} />
            <span>Add Funds</span>
          </button>
        )}
      </div>
    </div>
  )
}

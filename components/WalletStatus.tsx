'use client'

import { useState, useEffect } from 'react'
import { Wallet, AlertCircle } from 'lucide-react'
import { formatCurrency } from '../lib/utils'

export function WalletStatus() {
  const [balance, setBalance] = useState<number>(0)
  const [isConnected, setIsConnected] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    // Simulate wallet connection check
    const checkWallet = async () => {
      setIsLoading(true)
      // In a real app, this would check actual wallet connection
      await new Promise(resolve => setTimeout(resolve, 1000))
      setIsConnected(true)
      setBalance(0.1234) // Mock balance
      setIsLoading(false)
    }

    checkWallet()
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center space-x-2">
        <div className="w-4 h-4 bg-surface animate-pulse rounded"></div>
        <div className="w-16 h-4 bg-surface animate-pulse rounded"></div>
      </div>
    )
  }

  if (!isConnected) {
    return (
      <div className="flex items-center space-x-2 text-danger">
        <AlertCircle size={16} />
        <span className="text-sm">Not Connected</span>
      </div>
    )
  }

  return (
    <div className="flex items-center space-x-2 text-success">
      <Wallet size={16} />
      <span className="text-sm font-medium">
        {formatCurrency(balance)}
      </span>
    </div>
  )
}

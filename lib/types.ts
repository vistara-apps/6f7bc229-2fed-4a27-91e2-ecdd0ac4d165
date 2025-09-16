export interface User {
  userId: string
  walletAddress: string
  balance: number
  totalWagered: number
  totalWon: number
  totalLost: number
}

export interface FlipHistory {
  flipId: string
  userId: string
  selection: 'bull' | 'bear'
  result: 'bull' | 'bear'
  stake: number
  payout: number
  fee: number
  timestamp: number
  txHash?: string
}

export interface GameState {
  isFlipping: boolean
  lastResult?: 'bull' | 'bear'
  userSelection?: 'bull' | 'bear'
  balance: number
  isConnected: boolean
}

export interface FlipResult {
  result: 'bull' | 'bear'
  won: boolean
  payout: number
  fee: number
  txHash?: string
}

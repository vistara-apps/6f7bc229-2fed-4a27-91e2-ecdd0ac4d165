import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 4,
  }).format(amount)
}

export function formatAddress(address: string): string {
  if (!address) return ''
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export function generateSecureRandom(): boolean {
  // In production, this should use Chainlink VRF or similar
  // For MVP, using crypto.getRandomValues for better randomness than Math.random()
  const array = new Uint32Array(1)
  crypto.getRandomValues(array)
  return array[0] % 2 === 0
}

export function calculatePayout(stake: number, fee: number): number {
  // 99.5% payout rate (0.5% house edge)
  const netStake = stake - fee
  return netStake * 1.995
}

export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

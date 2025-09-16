export const GAME_CONFIG = {
  FLIP_FEE: 0.005, // $0.005 per flip
  HOUSE_EDGE: 0.005, // 0.5% house edge
  PAYOUT_RATE: 0.995, // 99.5% payout rate
  ANIMATION_DURATION: 2000, // 2 seconds
  MIN_STAKE: 0.001, // Minimum stake amount
  MAX_STAKE: 1.0, // Maximum stake amount
} as const

export const FLIP_SIDES = {
  BULL: 'bull',
  BEAR: 'bear',
} as const

export const TRANSACTION_STATUS = {
  PENDING: 'pending',
  SUCCESS: 'success',
  FAILED: 'failed',
} as const

export const STORAGE_KEYS = {
  USER_HISTORY: 'coinflip_history',
  USER_STATS: 'coinflip_stats',
} as const

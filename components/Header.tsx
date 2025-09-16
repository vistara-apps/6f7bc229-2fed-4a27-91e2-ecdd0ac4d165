'use client'

import { useState } from 'react'
import { Menu, X, History, Settings } from 'lucide-react'
import { WalletStatus } from './WalletStatus'
import { Modal } from './Modal'
import { TransactionHistory } from './TransactionHistory'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)

  return (
    <>
      <header className="bg-surface border-b border-surface/50 sticky top-0 z-40">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-bold text-foreground">
                CoinFlip Royale
              </h1>
              <span className="text-sm text-secondary-text hidden sm:inline">
                Flip for crypto
              </span>
            </div>

            <div className="flex items-center space-x-4">
              <WalletStatus />
              
              <button
                onClick={() => setIsHistoryOpen(true)}
                className="p-2 text-secondary-text hover:text-foreground transition-colors duration-200 hidden sm:block"
                aria-label="View history"
              >
                <History size={20} />
              </button>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-secondary-text hover:text-foreground transition-colors duration-200 sm:hidden"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {isMenuOpen && (
            <div className="sm:hidden border-t border-surface/50 py-4">
              <nav className="space-y-2">
                <button
                  onClick={() => {
                    setIsHistoryOpen(true)
                    setIsMenuOpen(false)
                  }}
                  className="flex items-center space-x-2 w-full p-2 text-secondary-text hover:text-foreground transition-colors duration-200"
                >
                  <History size={18} />
                  <span>History</span>
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>

      <Modal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        title="Transaction History"
      >
        <TransactionHistory />
      </Modal>
    </>
  )
}

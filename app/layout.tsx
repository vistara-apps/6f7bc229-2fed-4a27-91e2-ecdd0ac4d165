import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CoinFlip Royale',
  description: 'Flip for crypto. Simple, fair, and fun.',
  openGraph: {
    title: 'CoinFlip Royale',
    description: 'Flip for crypto. Simple, fair, and fun.',
    type: 'website',
  },
  other: {
    'fc:frame': 'vNext',
    'fc:frame:name': 'CoinFlip Royale',
    'fc:frame:icon': '/icon.png',
    'fc:frame:home_url': process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000',
    'fc:frame:splash_image_url': '/splash.png',
    'fc:frame:splash_background_color': '#1a1a2e',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}

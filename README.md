# CoinFlip Royale

A fast-paced coin flip game web app for Base Wallet users, allowing them to participate in quick, fair-odds crypto betting.

## Features

- **Coin Flip Game**: Users can place bets and choose 'bull' or 'bear' with 50/50 odds
- **Wallet Integration**: Seamless integration with Base Wallet for betting and payouts
- **Real-time Animation**: Visually satisfying coin flip animations
- **Transaction History**: Track all your flips, wins, and losses
- **Responsive Design**: Mobile-first design optimized for all devices
- **Fair Gaming**: Secure randomness with transparent outcomes

## Tech Stack

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **MiniKit** for Base integration
- **OnchainKit** for wallet functionality
- **Base Network** for low-cost transactions

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.local.example .env.local
   ```
   
   Add your API keys:
   - `NEXT_PUBLIC_MINIKIT_API_KEY`
   - `NEXT_PUBLIC_ONCHAINKIT_API_KEY`

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Game Mechanics

- **Fee per flip**: $0.005
- **House edge**: 0.5%
- **Payout rate**: 99.5% of stakes
- **Fair odds**: True 50/50 chance for each flip

## Architecture

The app follows a clean component architecture:

- `components/` - Reusable UI components
- `lib/` - Utility functions and types
- `app/` - Next.js App Router pages and layouts

Key components:
- `GameInterface` - Main game logic and state management
- `CoinAnimation` - Animated coin flip visualization
- `FlipButton` - Interactive betting interface
- `TransactionHistory` - Historical flip data

## Deployment

The app is optimized for deployment on Vercel with Base Mini App integration.

## License

MIT License - see LICENSE file for details

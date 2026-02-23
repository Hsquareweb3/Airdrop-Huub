# AirDropHub - Deployment Guide

## Project Overview

AirDropHub is a modern Web3 Airdrop Farming Dashboard built with Vite + React + TypeScript + Tailwind CSS. It provides a comprehensive platform for tracking, managing, and farming cryptocurrency airdrops.

## Tech Stack

- **Framework**: Vite 7.3.1 + React 19.2.0
- **Language**: TypeScript 5.3.3
- **Styling**: Tailwind CSS 3.4.1
- **Icons**: Lucide React 0.408.0
- **Build Output**: ~194KB (60.94KB gzipped)

## Project Structure

```
src/
├── App.tsx                 # Main application component
├── main.tsx               # Entry point
├── index.css              # Global styles with Tailwind directives
├── components/
│   ├── Sidebar.tsx        # Navigation sidebar with logo
│   ├── Header.tsx         # Top header with wallet input
│   ├── AirdropTable.tsx   # Main airdrop opportunities table
│   ├── WalletChecker.tsx  # Wallet eligibility checker
│   ├── RewardsEstimator.tsx # Token rewards calculator with CoinGecko API
│   └── TaskList.tsx       # Task management with localStorage
├── pages/
│   ├── Dashboard.tsx      # Main dashboard with hero and overview
│   ├── Airdrops.tsx       # Full airdrop list page
│   ├── Checker.tsx        # Wallet eligibility checker page
│   ├── Tasks.tsx          # Task management page
│   └── Rewards.tsx        # Rewards analysis page
└── data/
    └── airdrops.ts        # 10 hardcoded real airdrops data
```

## Features Implemented

### ✅ Dashboard Overview
- Hero section with estimated earnings ($2,847)
- Real-time stats (eligible count, active tasks)
- Responsive grid layout

### ✅ Sidebar Navigation
- Logo "AirDropHub" with gradient icon
- Menu items: Dashboard, Airdrops, Checker, Tasks, Rewards
- Active page highlighting

### ✅ Header Component
- User greeting: "Connected as @Hsquareweb3"
- Wallet address input field
- Copy-to-clipboard functionality
- Check Eligibility button

### ✅ Active Airdrops Table
- Project name with ticker
- Network information
- Deadline countdown
- Eligibility criteria
- Status badges (Eligible/Not Eligible/Unknown)
- Action buttons

### ✅ Wallet Eligibility Checker
- Paste any wallet address (0x...)
- Shows green/red eligibility badges
- Provides actionable tips for each airdrop
- Grid layout for easy scanning

### ✅ Rewards Estimator
- Integrates CoinGecko API for real token prices
- Calculates min/max/avg potential rewards
- Shows USD values for each airdrop
- Top 5 rewards overview with price per token

### ✅ My Farming Tasks
- Add new farming tasks
- Mark tasks as complete
- Delete tasks
- Persistent storage using localStorage
- Progress bar visualization

### ✅ 10 Real Airdrops (Hardcoded)
1. zkSync (ZK) - Ethereum L2
2. Blast (BLAST) - Ethereum L2
3. Mode (MODE) - Ethereum L2
4. LayerZero (ZRO) - Multi-chain
5. Hyperliquid (HYPE) - Hyperliquid
6. Arbitrum (ARB) - Arbitrum
7. Optimism (OP) - Optimism
8. Starknet (STRK) - Starknet
9. Sei (SEI) - Sei
10. Mantle (MNT) - Ethereum L2

### ✅ Design
- Dark mode Web3 theme (purple/pink accents)
- Fully responsive (mobile, tablet, desktop)
- Professional UI with shadcn/ui style components
- Custom scrollbar styling
- Smooth transitions and hover effects

## Build Commands

```bash
# Install dependencies
npm install

# Development server (port 8080)
npm run dev

# Production build
npm run build

# Preview production build
npm preview
```

## Environment & Configuration

- **Port**: 8080
- **Allowed Hosts**: `.nodeops.app`
- **Build Output**: `dist/` directory
- **Source Maps**: Disabled for production

## Key APIs

### CoinGecko API
- Endpoint: `https://api.coingecko.com/api/v3/simple/price`
- Fetches real-time token prices
- IDs: ethereum, zksync, blast, mode, layer-zero, hyperliquid, arbitrum, optimism, starknet, sei, mantle
- Fallback: Default prices configured if API fails

### localStorage
- Key: `airdrophub_tasks`
- Stores user's farming tasks persistently
- Auto-saves on every task change

## Performance

- **Bundle Size**: 193.91 KB (uncompressed) / 60.94 KB (gzipped)
- **CSS**: 18.07 KB (4.23 KB gzipped)
- **Optimized**: Minified, production-ready
- **No external dependencies**: Only React, lucide-react, Tailwind

## Deployment Steps

### 1. Build for Production
```bash
npm run build
```

### 2. Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### 3. Deploy to Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### 4. Deploy to Custom Server
```bash
# Copy dist folder to your server
scp -r dist/* user@server:/var/www/airdrophub/

# Serve with Node.js / Express
npm install -g serve
serve -s dist -l 8080
```

## Browser Support

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Testing Checklist

- [x] All pages load correctly
- [x] Navigation between sections works
- [x] Wallet input accepts valid addresses
- [x] CoinGecko API integration works
- [x] localStorage persists tasks
- [x] Responsive design on mobile/tablet
- [x] Dark theme displays correctly
- [x] No console errors

## Notes for Developers

1. **API Rate Limits**: CoinGecko free tier has rate limits. Consider caching responses.
2. **Wallet Validation**: Current implementation validates format only. Consider integrating ethers.js for full validation.
3. **Eligibility Simulation**: Current eligibility checking is simulated based on wallet hash. For production, integrate with actual smart contracts.
4. **Real Data**: Airdrop deadlines and criteria should be updated regularly from actual sources.

## Deployment Readiness Checklist

- [x] TypeScript compilation successful
- [x] No build errors
- [x] Production build optimized
- [x] All components responsive
- [x] API integration working
- [x] localStorage functionality tested
- [x] Build output verified
- [x] Ready for deployment

---

**Version**: 1.0.0  
**Build Date**: February 23, 2024  
**Status**: Deploy-Ready MVP
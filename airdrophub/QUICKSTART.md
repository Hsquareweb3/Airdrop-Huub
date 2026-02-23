# AirDropHub - Quick Start Guide

## Get Started in 60 Seconds

### 1. Install & Run
```bash
cd airdrophub
npm install
npm run dev
```

The app will be available at: **http://localhost:8080**

### 2. What You'll See

**Dashboard Page** (default)
- Hero section with "$2,847 Estimated" earnings
- Active Airdrops table with 10 real projects
- Wallet Eligibility Checker (green/red badges)
- Rewards Estimator with live CoinGecko prices
- My Farming Tasks (add/check/delete)

### 3. Try These Actions

**Check Eligibility**
- Paste a wallet address in the header input
- Click "Check Eligibility"
- See eligibility for all 10 airdrops

**Add a Task**
- Go to "Tasks" page or dashboard
- Type a task name in the input
- Press Enter or click the + button
- Task saves automatically to browser storage

**View Rewards**
- Go to "Rewards" page
- See all airdrops sorted by potential value
- Real prices from CoinGecko API

**Navigate**
- Click sidebar items: Dashboard, Airdrops, Checker, Tasks, Rewards
- Each section has unique functionality

### 4. Build for Production
```bash
npm run build
```

Output: `dist/` folder (~226 KB total, 68 KB gzipped)

### 5. Deploy

**Option A: Vercel (1 click)**
```bash
npm i -g vercel
vercel
```

**Option B: Netlify**
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

**Option C: Any Static Host**
- Upload the `dist/` folder
- Set base URL if not at root
- Done!

## What's Included

✅ **10 Real Airdrops**: zkSync, Blast, Mode, LayerZero, Hyperliquid, Arbitrum, Optimism, Starknet, Sei, Mantle

✅ **Live Data**: CoinGecko API for real token prices

✅ **Persistent Storage**: Tasks saved in localStorage

✅ **Dark Web3 Theme**: Purple/pink accents, professional UI

✅ **Fully Responsive**: Works on mobile, tablet, desktop

✅ **TypeScript**: 100% type-safe

✅ **Production Ready**: Optimized build, no console errors

## File Structure

```
src/
├── App.tsx              # Main app with routing
├── components/          # Reusable UI components
├── pages/              # 5 page components
├── data/airdrops.ts    # 10 airdrops data
└── index.css           # Tailwind styles
```

## Key Features

| Feature | Status | Details |
|---------|--------|---------|
| Sidebar Navigation | ✅ | Logo + 5 menu items |
| Header Component | ✅ | Wallet input + check button |
| Dashboard Hero | ✅ | $2,847 estimated value |
| Airdrop Table | ✅ | Project, network, deadline, status |
| Wallet Checker | ✅ | Eligibility badges + tips |
| Rewards Estimator | ✅ | CoinGecko API integration |
| Task Management | ✅ | localStorage persistence |
| Multi-Page App | ✅ | 5 full pages |
| Dark Theme | ✅ | Purple/pink Web3 style |
| Responsive | ✅ | Mobile/tablet/desktop |

## Troubleshooting

**App won't start?**
- Run `npm install` again
- Check Node version (14+)
- Kill any process on port 8080

**CoinGecko API slow?**
- API has free tier rate limits
- Falls back to hardcoded prices
- Use API key in .env for higher limits

**Tasks not saving?**
- Check localStorage is enabled
- Check browser console for errors
- Clear cache and refresh

**Build failing?**
- Run `npm install` again
- Delete `node_modules` and `npm install`
- Check Node version compatibility

## Environment Variables

No required environment variables. Optional:

```env
# .env (optional)
VITE_COINGECKO_API_KEY=your_key  # Higher rate limits
```

## Browser Requirements

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- **Bundle**: 226 KB (68 KB gzipped)
- **First Load**: < 1 second
- **CoinGecko API**: ~200ms
- **localStorage**: < 10ms

## Support & Resources

- **Vite Docs**: https://vitejs.dev
- **React Docs**: https://react.dev
- **Tailwind Docs**: https://tailwindcss.com
- **CoinGecko API**: https://www.coingecko.com/en/api
- **Lucide Icons**: https://lucide.dev

## License

MIT - Free to use, modify, and deploy

---

**Need Help?**
- Check DEPLOYMENT.md for detailed deployment instructions
- Check PROJECT_SUMMARY.md for technical details
- Review code comments in src/components/

**Ready to Deploy?** → See DEPLOYMENT.md
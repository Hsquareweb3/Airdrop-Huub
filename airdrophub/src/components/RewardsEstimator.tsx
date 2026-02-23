import React, { useState, useEffect } from 'react';
import { TrendingUp, Loader } from 'lucide-react';
import { Airdrop } from '../data/airdrops';

interface RewardsEstimatorProps {
  airdrops: Airdrop[];
}

interface TokenPrice {
  [key: string]: number;
}

const RewardsEstimator: React.FC<RewardsEstimatorProps> = ({ airdrops }) => {
  const [prices, setPrices] = useState<TokenPrice>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrices();
  }, []);

  const fetchPrices = async () => {
    try {
      const coingeckoIds = airdrops.map((a) => a.coingeckoId).join(',');
      const response = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${coingeckoIds}&vs_currencies=usd`
      );
      const data = await response.json();

      // Transform the response
      const priceMap: TokenPrice = {};
      Object.entries(data).forEach(([key, value]: [string, any]) => {
        priceMap[key] = value.usd || 0;
      });
      setPrices(priceMap);
    } catch (error) {
      console.error('Failed to fetch prices:', error);
      // Set default prices
      const defaultPrices: TokenPrice = {
        zksync: 2.5,
        blast: 0.23,
        mode: 1.2,
        'layer-zero': 2.1,
        hyperliquid: 5.8,
        arbitrum: 4.5,
        optimism: 3.2,
        starknet: 0.85,
        sei: 0.15,
        mantle: 0.62,
      };
      setPrices(defaultPrices);
    } finally {
      setLoading(false);
    }
  };

  const calculateValue = (airdrop: Airdrop) => {
    const price = prices[airdrop.coingeckoId] || 0;
    const midTokens = (airdrop.minTokens + airdrop.maxTokens) / 2;
    return (midTokens * price).toFixed(2);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 bg-gray-900/50 border border-gray-800 rounded-xl">
        <Loader className="animate-spin text-purple-500" size={32} />
      </div>
    );
  }

  return (
    <div className="space-y-3 bg-gray-900/50 border border-gray-800 rounded-xl p-4">
      <div className="max-h-96 overflow-y-auto space-y-3">
        {airdrops.slice(0, 5).map((airdrop) => {
          const price = prices[airdrop.coingeckoId] || 0;
          const value = parseFloat(calculateValue(airdrop));
          const minValue = (airdrop.minTokens * price).toFixed(2);
          const maxValue = (airdrop.maxTokens * price).toFixed(2);

          return (
            <div
              key={airdrop.id}
              className="p-3 bg-gray-800/50 rounded-lg border border-gray-700/50 hover:border-purple-600/50 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded text-xs font-bold flex items-center justify-center">
                    {airdrop.ticker.substring(0, 1)}
                  </div>
                  <span className="text-sm font-semibold text-white">{airdrop.ticker}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-green-400">${value}</p>
                  <p className="text-xs text-gray-500">@ ${price.toFixed(2)}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-gray-900/50 rounded p-2">
                  <p className="text-gray-500">Min</p>
                  <p className="text-white font-semibold">${minValue}</p>
                </div>
                <div className="bg-gray-900/50 rounded p-2">
                  <p className="text-gray-500">Max</p>
                  <p className="text-white font-semibold">${maxValue}</p>
                </div>
              </div>

              <div className="mt-2 flex items-center gap-1 text-xs text-gray-400">
                <TrendingUp size={12} className="text-green-500" />
                <span>{airdrop.minTokens}-{airdrop.maxTokens} tokens</span>
              </div>
            </div>
          );
        })}
      </div>

      <button className="w-full mt-4 bg-purple-600 hover:bg-purple-500 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
        View All Rewards
      </button>
    </div>
  );
};

export default RewardsEstimator;
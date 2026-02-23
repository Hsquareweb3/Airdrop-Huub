import React, { useState, useEffect } from 'react';
import { TrendingUp, DollarSign } from 'lucide-react';
import { airdrops } from '../data/airdrops';
import RewardsEstimator from '../components/RewardsEstimator';

interface TokenPrice {
  [key: string]: number;
}

const Rewards: React.FC = () => {
  const [prices, setPrices] = useState<TokenPrice>({});
  const [totalValue, setTotalValue] = useState(0);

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

      const priceMap: TokenPrice = {};
      Object.entries(data).forEach(([key, value]: [string, any]) => {
        priceMap[key] = value.usd || 0;
      });
      setPrices(priceMap);

      // Calculate total
      let total = 0;
      airdrops.forEach((airdrop) => {
        const price = priceMap[airdrop.coingeckoId] || 0;
        const midTokens = (airdrop.minTokens + airdrop.maxTokens) / 2;
        total += midTokens * price;
      });
      setTotalValue(total);
    } catch (error) {
      console.error('Failed to fetch prices:', error);
    }
  };

  const topAirdrops = airdrops
    .map((airdrop) => {
      const price = prices[airdrop.coingeckoId] || 0;
      const minValue = (airdrop.minTokens * price).toFixed(2);
      const maxValue = (airdrop.maxTokens * price).toFixed(2);
      const avgValue = ((airdrop.minTokens + airdrop.maxTokens) / 2 * price).toFixed(2);
      return { ...airdrop, minValue, maxValue, avgValue: parseFloat(avgValue) };
    })
    .sort((a, b) => b.avgValue - a.avgValue);

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Rewards Overview</h1>
        <p className="text-gray-400">Track all potential rewards and token values</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-purple-900/40 to-pink-900/40 border border-purple-700/50 rounded-xl p-8">
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="text-purple-400" size={24} />
            <p className="text-gray-400">Total Potential Value</p>
          </div>
          <p className="text-4xl font-bold">${totalValue.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
          <p className="text-sm text-gray-500 mt-2">Average across all airdrop ranges</p>
        </div>

        <div className="bg-gradient-to-r from-blue-900/40 to-cyan-900/40 border border-blue-700/50 rounded-xl p-8">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="text-blue-400" size={24} />
            <p className="text-gray-400">Highest Potential</p>
          </div>
          <p className="text-4xl font-bold text-green-400">
            ${(topAirdrops[0]?.maxValue || 0)}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            {topAirdrops[0]?.name} at maximum allocation
          </p>
        </div>
      </div>

      {/* Top Opportunities */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Top Reward Opportunities</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {topAirdrops.map((airdrop, idx) => (
            <div
              key={airdrop.id}
              className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-purple-600/50 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-xl font-bold text-white">{airdrop.name}</p>
                  <p className="text-sm text-gray-500">{airdrop.network}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-400">#{idx + 1}</p>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-400">Token Range</p>
                  <p className="font-semibold text-white">
                    {airdrop.minTokens.toLocaleString()} - {airdrop.maxTokens.toLocaleString()}
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-400">USD Range</p>
                  <p className="font-semibold text-green-400">
                    ${parseFloat(airdrop.minValue).toLocaleString()} - ${parseFloat(airdrop.maxValue).toLocaleString()}
                  </p>
                </div>
                <div className="flex justify-between items-center bg-gray-800/50 rounded-lg p-2">
                  <p className="text-sm text-gray-400">Average</p>
                  <p className="font-bold text-white">${airdrop.avgValue.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
                </div>
              </div>

              <button className="w-full bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 text-sm font-semibold py-2 rounded-lg transition-colors">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Full Rewards List */}
      <div>
        <h2 className="text-2xl font-bold mb-4">All Rewards</h2>
        <RewardsEstimator airdrops={airdrops} />
      </div>
    </div>
  );
};

export default Rewards;
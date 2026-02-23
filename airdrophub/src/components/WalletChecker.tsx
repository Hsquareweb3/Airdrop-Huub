import React from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import { Airdrop } from '../data/airdrops';

interface WalletCheckerProps {
  walletAddress: string;
  airdrops: Airdrop[];
}

const WalletChecker: React.FC<WalletCheckerProps> = ({ walletAddress, airdrops }) => {
  // Simulate checking based on wallet address hash
  const getEligibilityStatus = (airdropId: string): 'eligible' | 'not_eligible' => {
    const seed = walletAddress.charCodeAt(2) + parseInt(airdropId);
    return seed % 3 === 0 ? 'not_eligible' : 'eligible';
  };

  const tips: { [key: string]: string } = {
    '1': 'Bridge at least $50 to zkSync to qualify',
    '2': 'Deploy on Blast and interact with protocols',
    '3': 'Hold minimum token amounts in wallet',
    '4': 'Make cross-chain transfers using LayerZero',
    '5': 'Trade on Hyperliquid with at least $50K volume',
    '6': 'Participate in Arbitrum governance votes',
    '7': 'Use Optimism DeFi applications regularly',
    '8': 'Deploy smart contracts on Starknet',
    '9': 'Participate in Sei testnet activities',
    '10': 'Provide liquidity on Mantle protocols',
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {airdrops.map((airdrop) => {
        const status = getEligibilityStatus(airdrop.id);
        const isEligible = status === 'eligible';

        return (
          <div
            key={airdrop.id}
            className={`p-4 rounded-lg border transition-all ${
              isEligible
                ? 'bg-green-900/20 border-green-600/40'
                : 'bg-red-900/20 border-red-600/40'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-xs font-bold">
                  {airdrop.ticker.substring(0, 2)}
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{airdrop.name}</p>
                  <p className="text-xs text-gray-500">{airdrop.network}</p>
                </div>
              </div>
              {isEligible ? (
                <CheckCircle size={24} className="text-green-400" />
              ) : (
                <XCircle size={24} className="text-red-400" />
              )}
            </div>

            <div className="mb-3">
              <span
                className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                  isEligible
                    ? 'bg-green-600/30 text-green-300'
                    : 'bg-red-600/30 text-red-300'
                }`}
              >
                {isEligible ? 'Eligible' : 'Not Eligible'}
              </span>
            </div>

            <p className="text-xs text-gray-400">
              💡 {tips[airdrop.id]}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default WalletChecker;
import React, { useState } from 'react';
import { Search, AlertCircle } from 'lucide-react';
import { airdrops } from '../data/airdrops';
import WalletChecker from '../components/WalletChecker';

const Checker: React.FC = () => {
  const [walletInput, setWalletInput] = useState('0x1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t');
  const [checkedWallet, setCheckedWallet] = useState(walletInput);

  const handleCheck = () => {
    if (walletInput.startsWith('0x') && walletInput.length === 42) {
      setCheckedWallet(walletInput);
    } else {
      alert('Please enter a valid Ethereum address');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCheck();
    }
  };

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Wallet Eligibility Checker</h1>
        <p className="text-gray-400">Check if any wallet is eligible for airdrops</p>
      </div>

      {/* Input Section */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-8">
        <div className="flex gap-4">
          <input
            type="text"
            value={walletInput}
            onChange={(e) => setWalletInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter wallet address (0x...)"
            className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
          />
          <button
            onClick={handleCheck}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold py-3 px-8 rounded-lg transition-all flex items-center gap-2"
          >
            <Search size={20} />
            Check
          </button>
        </div>

        {checkedWallet !== walletInput && (
          <div className="mt-4 p-4 bg-blue-600/20 border border-blue-600/50 rounded-lg flex gap-3">
            <AlertCircle size={20} className="text-blue-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-300">
              Click "Check" to analyze this wallet address for airdrop eligibility
            </p>
          </div>
        )}
      </div>

      {/* Results */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Eligibility Results for {checkedWallet.substring(0, 6)}...{checkedWallet.substring(-4)}</h2>
        <WalletChecker walletAddress={checkedWallet} airdrops={airdrops} />
      </div>

      {/* Tips */}
      <div className="bg-purple-900/30 border border-purple-700/50 rounded-xl p-6">
        <h3 className="text-lg font-bold mb-4">How to Become Eligible</h3>
        <ul className="space-y-3 text-sm text-gray-300">
          <li className="flex gap-3">
            <span className="text-purple-400 font-bold">•</span>
            <span>Make transactions on blockchain networks (bridges, swaps, deployments)</span>
          </li>
          <li className="flex gap-3">
            <span className="text-purple-400 font-bold">•</span>
            <span>Hold minimum token amounts in your wallet</span>
          </li>
          <li className="flex gap-3">
            <span className="text-purple-400 font-bold">•</span>
            <span>Participate in governance votes and community events</span>
          </li>
          <li className="flex gap-3">
            <span className="text-purple-400 font-bold">•</span>
            <span>Deploy smart contracts or use DeFi protocols</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Checker;
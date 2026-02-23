import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface HeaderProps {
  username: string;
  walletAddress: string;
  setWalletAddress: (address: string) => void;
}

const Header: React.FC<HeaderProps> = ({ username, walletAddress, setWalletAddress }) => {
  const [inputValue, setInputValue] = useState(walletAddress);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(walletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCheckEligibility = () => {
    if (inputValue.startsWith('0x') && inputValue.length === 42) {
      setWalletAddress(inputValue);
      alert('Checking eligibility for: ' + inputValue);
    } else {
      alert('Please enter a valid Ethereum address (0x...)');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCheckEligibility();
    }
  };

  return (
    <header className="bg-gray-900 border-b border-purple-900/30 px-8 py-6">
      <div className="flex items-center justify-between">
        {/* Left: Username */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">HS</span>
          </div>
          <div>
            <p className="text-sm text-gray-400">Connected as</p>
            <p className="text-lg font-semibold text-white">{username}</p>
          </div>
        </div>

        {/* Right: Wallet Input and Check Button */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Paste wallet address (0x...)"
              className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors w-80"
            />
            <button
              onClick={handleCopy}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-gray-200"
              title="Copy address"
            >
              {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
            </button>
          </div>

          <button
            onClick={handleCheckEligibility}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold py-2 px-6 rounded-lg transition-all hover:shadow-lg hover:shadow-purple-500/50"
          >
            Check Eligibility
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
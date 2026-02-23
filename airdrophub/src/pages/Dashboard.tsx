import React, { useState, useEffect } from 'react';
import { TrendingUp, Zap, AlertCircle } from 'lucide-react';
import { airdrops } from '../data/airdrops';
import AirdropTable from '../components/AirdropTable';
import WalletChecker from '../components/WalletChecker';
import RewardsEstimator from '../components/RewardsEstimator';
import TaskList from '../components/TaskList';

interface DashboardProps {
  walletAddress: string;
}

const Dashboard: React.FC<DashboardProps> = ({ walletAddress }) => {
  const [estimatedValue, setEstimatedValue] = useState(2847);
  const [eligibleCount, setEligibleCount] = useState(0);

  useEffect(() => {
    const eligibleAirdrops = airdrops.filter((a) => a.status === 'eligible');
    setEligibleCount(eligibleAirdrops.length);
  }, []);

  return (
    <div className="p-8 space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-900/40 to-pink-900/40 border border-purple-700/50 rounded-2xl p-8">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Your Airdrop Overview</h1>
            <p className="text-gray-400 text-lg">
              Estimated potential earnings across all eligible airdrops
            </p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 text-green-400 mb-2">
              <TrendingUp size={24} />
              <span className="text-sm font-semibold">+12.5%</span>
            </div>
            <p className="text-gray-400 text-sm">vs last week</p>
          </div>
        </div>
        <div className="mt-6 flex items-baseline gap-2">
          <span className="text-6xl font-bold text-white">${estimatedValue.toLocaleString()}</span>
          <span className="text-xl text-gray-400">estimated</span>
        </div>
        <div className="mt-4 flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 bg-purple-600/30 rounded-lg flex items-center justify-center">
              <Zap size={20} className="text-purple-400" />
            </div>
            <div>
              <p className="text-xs text-gray-400">Eligible for</p>
              <p className="text-2xl font-bold">{eligibleCount}/10</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 bg-green-600/30 rounded-lg flex items-center justify-center">
              <AlertCircle size={20} className="text-green-400" />
            </div>
            <div>
              <p className="text-xs text-gray-400">Active Tasks</p>
              <p className="text-2xl font-bold">5</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Airdrop Table and Checker */}
        <div className="lg:col-span-2 space-y-8">
          {/* Active Airdrops Table */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Active Airdrops</h2>
            <AirdropTable airdrops={airdrops} />
          </div>

          {/* Wallet Eligibility Checker */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Wallet Eligibility Checker</h2>
            <WalletChecker walletAddress={walletAddress} airdrops={airdrops} />
          </div>
        </div>

        {/* Right Column: Rewards and Tasks */}
        <div className="space-y-8">
          {/* Rewards Estimator */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Rewards Estimator</h2>
            <RewardsEstimator airdrops={airdrops} />
          </div>

          {/* My Farming Tasks */}
          <div>
            <h2 className="text-2xl font-bold mb-4">My Farming Tasks</h2>
            <TaskList />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
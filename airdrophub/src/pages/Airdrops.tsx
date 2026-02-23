import React from 'react';
import { airdrops } from '../data/airdrops';
import AirdropTable from '../components/AirdropTable';

const Airdrops: React.FC = () => {
  const activeCount = airdrops.filter((a) => a.status === 'eligible').length;
  const totalValue = airdrops.reduce((acc, a) => acc + (a.minTokens + a.maxTokens) / 2, 0);

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">All Airdrops</h1>
        <p className="text-gray-400">Track and manage all available airdrop opportunities</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
          <p className="text-gray-400 text-sm mb-2">Total Airdrops</p>
          <p className="text-3xl font-bold">{airdrops.length}</p>
        </div>
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
          <p className="text-gray-400 text-sm mb-2">Eligible For</p>
          <p className="text-3xl font-bold text-green-400">{activeCount}</p>
        </div>
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
          <p className="text-gray-400 text-sm mb-2">Avg. Token Count</p>
          <p className="text-3xl font-bold">{Math.round(totalValue / airdrops.length)}</p>
        </div>
      </div>

      {/* Table */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Airdrop Opportunities</h2>
        <AirdropTable airdrops={airdrops} />
      </div>
    </div>
  );
};

export default Airdrops;
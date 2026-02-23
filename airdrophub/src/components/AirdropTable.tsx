import React from 'react';
import { CheckCircle, XCircle, HelpCircle, ArrowRight } from 'lucide-react';
import { Airdrop } from '../data/airdrops';

interface AirdropTableProps {
  airdrops: Airdrop[];
}

const AirdropTable: React.FC<AirdropTableProps> = ({ airdrops }) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'eligible':
        return <CheckCircle size={18} className="text-green-500" />;
      case 'not_eligible':
        return <XCircle size={18} className="text-red-500" />;
      default:
        return <HelpCircle size={18} className="text-yellow-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'eligible':
        return <span className="px-3 py-1 bg-green-600/20 text-green-400 rounded-full text-xs font-semibold">Eligible</span>;
      case 'not_eligible':
        return <span className="px-3 py-1 bg-red-600/20 text-red-400 rounded-full text-xs font-semibold">Not Eligible</span>;
      default:
        return <span className="px-3 py-1 bg-yellow-600/20 text-yellow-400 rounded-full text-xs font-semibold">Unknown</span>;
    }
  };

  const formatDeadline = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-800 bg-gray-900/80">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Project</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Network</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Deadline</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Criteria</th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {airdrops.map((airdrop) => (
              <tr key={airdrop.id} className="hover:bg-gray-800/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-xs font-bold">
                      {airdrop.ticker.substring(0, 2)}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{airdrop.name}</p>
                      <p className="text-xs text-gray-500">${airdrop.ticker}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-300">{airdrop.network}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-300 font-mono">{formatDeadline(airdrop.deadline)}</span>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-gray-400 max-w-xs">{airdrop.criteria}</p>
                </td>
                <td className="px-6 py-4 text-center">
                  {getStatusBadge(airdrop.status)}
                </td>
                <td className="px-6 py-4 text-center">
                  <button className="inline-flex items-center gap-2 px-3 py-2 bg-purple-600/20 hover:bg-purple-600/40 text-purple-400 rounded-lg transition-colors text-sm font-semibold">
                    {getStatusIcon(airdrop.status)}
                    <ArrowRight size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AirdropTable;
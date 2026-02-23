import React from 'react';
import { BarChart3, Zap, Search, CheckCircle, Gift } from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: any) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, onPageChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'airdrops', label: 'Airdrops', icon: Zap },
    { id: 'checker', label: 'Checker', icon: Search },
    { id: 'tasks', label: 'Tasks', icon: CheckCircle },
    { id: 'rewards', label: 'Rewards', icon: Gift },
  ];

  return (
    <div className="w-64 bg-gray-900 border-r border-purple-900/30 flex flex-col p-6 h-screen">
      {/* Logo */}
      <div className="mb-12">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">AH</span>
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            AirDropHub
          </h1>
        </div>
        <p className="text-xs text-gray-500 ml-10">Web3 Farming</p>
      </div>

      {/* Navigation */}
      <nav className="space-y-2 flex-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-purple-600/20 text-purple-300 border border-purple-600/50'
                  : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/50'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-gray-800 pt-4">
        <p className="text-xs text-gray-600 text-center">
          © 2024 AirDropHub
        </p>
        <p className="text-xs text-gray-700 text-center mt-2">
          Web3 Airdrop Farming Dashboard
        </p>
      </div>
    </div>
  );
};

export default Sidebar;
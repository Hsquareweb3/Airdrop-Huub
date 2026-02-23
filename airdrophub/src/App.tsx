import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Airdrops from './pages/Airdrops';
import Checker from './pages/Checker';
import Tasks from './pages/Tasks';
import Rewards from './pages/Rewards';

type PageType = 'dashboard' | 'airdrops' | 'checker' | 'tasks' | 'rewards';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');
  const [walletAddress, setWalletAddress] = useState<string>('0x1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t');
  const [username, setUsername] = useState<string>('@Hsquareweb3');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard walletAddress={walletAddress} />;
      case 'airdrops':
        return <Airdrops />;
      case 'checker':
        return <Checker />;
      case 'tasks':
        return <Tasks />;
      case 'rewards':
        return <Rewards />;
      default:
        return <Dashboard walletAddress={walletAddress} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-950 text-white">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header username={username} walletAddress={walletAddress} setWalletAddress={setWalletAddress} />
        <main className="flex-1 overflow-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default App;
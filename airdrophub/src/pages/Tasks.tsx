import React from 'react';
import TaskList from '../components/TaskList';
import { CheckCircle2, Target, Zap } from 'lucide-react';

const Tasks: React.FC = () => {
  const exampleTasks = [
    {
      title: 'Bridge to zkSync',
      description: 'Transfer at least $50 worth of assets',
      icon: Zap,
    },
    {
      title: 'Deploy on Blast',
      description: 'Create a smart contract on Blast network',
      icon: Target,
    },
    {
      title: 'Hold ETH',
      description: 'Maintain 1+ ETH in wallet for 30 days',
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Farming Tasks</h1>
        <p className="text-gray-400">Track your airdrop farming progress and tasks</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Task List */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold mb-4">My Tasks</h2>
          <TaskList />
        </div>

        {/* Suggested Tasks */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Suggested Tasks</h2>
          <div className="space-y-4">
            {exampleTasks.map((task, idx) => {
              const Icon = task.icon;
              return (
                <div
                  key={idx}
                  className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 hover:border-purple-600/50 transition-colors group cursor-pointer"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 bg-purple-600/20 rounded-lg flex items-center justify-center group-hover:bg-purple-600/40 transition-colors">
                      <Icon size={20} className="text-purple-400" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-white">{task.title}</p>
                      <p className="text-xs text-gray-500 mt-1">{task.description}</p>
                    </div>
                  </div>
                  <button className="w-full bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 text-sm font-semibold py-2 rounded-lg transition-colors">
                    Add to Tasks
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tasks;
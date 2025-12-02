
import React from 'react';

interface HeaderProps {
  currentView: 'inventory' | 'calculator';
  onViewChange: (view: 'inventory' | 'calculator') => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onViewChange }) => {
  return (
    <header className="bg-white dark:bg-slate-800 shadow-md sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between h-auto sm:h-16 py-3 sm:py-0 space-y-3 sm:space-y-0">
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
            🛒 Supermarket Shopper
          </h1>
          <nav className="flex space-x-1 bg-slate-100 dark:bg-slate-700 p-1 rounded-lg">
            <button
              onClick={() => onViewChange('inventory')}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
                currentView === 'inventory'
                  ? 'bg-white dark:bg-slate-600 text-indigo-600 dark:text-indigo-300 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              Inventory
            </button>
            <button
              onClick={() => onViewChange('calculator')}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
                currentView === 'calculator'
                  ? 'bg-white dark:bg-slate-600 text-indigo-600 dark:text-indigo-300 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              Calculator
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;

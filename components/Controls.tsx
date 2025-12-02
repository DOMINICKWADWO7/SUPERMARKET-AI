import React from 'react';
import SearchIcon from './icons/SearchIcon';
import SparklesIcon from './icons/SparklesIcon';

interface ControlsProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onCategorize: () => void;
  isCategorizing: boolean;
  hasItems: boolean;
}

const Controls: React.FC<ControlsProps> = ({
  searchQuery,
  onSearchChange,
  onCategorize,
  isCategorizing,
  hasItems,
}) => {
  return (
    <div className="p-4 sm:p-6 bg-white dark:bg-slate-800 rounded-lg shadow-lg mb-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
        <div className="relative col-span-1 sm:col-span-2">
          <label htmlFor="search-items" className="sr-only">Search Items</label>
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
             <SearchIcon className="h-5 w-5 text-slate-400" aria-hidden="true" />
          </div>
          <input
            id="search-items"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search for an item..."
            className="block w-full rounded-md border-0 py-2 pl-10 text-slate-900 dark:text-white bg-white dark:bg-slate-700 ring-1 ring-inset ring-slate-300 dark:ring-slate-600 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
          />
        </div>

        <button
          onClick={onCategorize}
          disabled={!hasItems || isCategorizing}
          className="flex items-center justify-center bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-md transition duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:bg-purple-300 dark:disabled:bg-purple-800 disabled:cursor-not-allowed dark:focus:ring-offset-slate-800"
        >
          {isCategorizing ? (
            <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Categorizing...
            </>
          ) : (
            <>
              <SparklesIcon className="h-5 w-5 mr-2" />
              Categorize Items
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default Controls;

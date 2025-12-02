
import React from 'react';

interface TotalsDisplayProps {
  totalGHS: number;
  totalUSD: number;
}

const TotalsDisplay: React.FC<TotalsDisplayProps> = ({ totalGHS, totalUSD }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-100/80 dark:bg-slate-900/80 backdrop-blur-sm border-t border-slate-200 dark:border-slate-700 shadow-t-lg z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                    Total
                </h2>
                <div className="flex items-baseline space-x-6">
                    <div className="text-right">
                        <p className="text-sm uppercase font-medium text-slate-500 dark:text-slate-400">GHS</p>
                        <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                            GH₵{totalGHS.toFixed(2)}
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm uppercase font-medium text-slate-500 dark:text-slate-400">USD</p>
                        <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                            ${totalUSD.toFixed(2)}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default TotalsDisplay;

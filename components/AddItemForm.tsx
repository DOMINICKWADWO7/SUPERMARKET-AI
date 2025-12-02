
import React, { useState } from 'react';
import type { ShoppingItem } from '../types';
import PlusIcon from './icons/PlusIcon';

interface AddItemFormProps {
  onAddItem: (item: Omit<ShoppingItem, 'id'>) => void;
}

const AddItemForm: React.FC<AddItemFormProps> = ({ onAddItem }) => {
  const [name, setName] = useState('');
  const [priceGHS, setPriceGHS] = useState('');
  const [priceUSD, setPriceUSD] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !priceGHS || !priceUSD) {
      alert('Please fill in all fields.');
      return;
    }

    onAddItem({
      name: name.trim(),
      priceGHS: parseFloat(priceGHS),
      priceUSD: parseFloat(priceUSD),
    });

    setName('');
    setPriceGHS('');
    setPriceUSD('');
  };

  return (
    <div className="p-4 sm:p-6 bg-white dark:bg-slate-800 rounded-lg shadow-lg mb-6">
      <h2 className="text-xl font-semibold text-slate-800 dark:text-white mb-4">Add New Item</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 items-end">
        <div className="col-span-1 sm:col-span-2 md:col-span-1">
          <label htmlFor="item-name" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
            Item Name
          </label>
          <input
            id="item-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Milk"
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
          />
        </div>
        <div>
          <label htmlFor="price-ghs" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
            Price (GHS)
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 dark:text-slate-400">GH₵</span>
            <input
              id="price-ghs"
              type="number"
              value={priceGHS}
              onChange={(e) => setPriceGHS(e.target.value)}
              placeholder="0.00"
              min="0"
              step="0.01"
              className="w-full pl-10 pr-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
            />
          </div>
        </div>
        <div>
          <label htmlFor="price-usd" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
            Price (USD)
          </label>
           <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 dark:text-slate-400">$</span>
            <input
              id="price-usd"
              type="number"
              value={priceUSD}
              onChange={(e) => setPriceUSD(e.target.value)}
              placeholder="0.00"
              min="0"
              step="0.01"
              className="w-full pl-8 pr-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-full flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md transition duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-800"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          Add
        </button>
      </form>
    </div>
  );
};

export default AddItemForm;

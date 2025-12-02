
import React, { useState, useMemo } from 'react';
import type { ShoppingItem } from '../types';
import SearchIcon from './icons/SearchIcon';
import PlusIcon from './icons/PlusIcon';
import MinusIcon from './icons/MinusIcon';
import TrashIcon from './icons/TrashIcon';

interface CalculatorProps {
  inventory: ShoppingItem[];
}

interface CartItem {
  item: ShoppingItem;
  quantity: number;
}

const Calculator: React.FC<CalculatorProps> = ({ inventory }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);

  const filteredInventory = useMemo(() => {
    if (!searchQuery) return inventory;
    return inventory.filter((item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [inventory, searchQuery]);

  const addToCart = (item: ShoppingItem) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.item.id === item.id);
      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.item.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevCart, { item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((cartItem) => cartItem.item.id !== itemId));
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setCart((prevCart) =>
      prevCart.map((cartItem) => {
        if (cartItem.item.id === itemId) {
          const newQuantity = Math.max(1, cartItem.quantity + delta);
          return { ...cartItem, quantity: newQuantity };
        }
        return cartItem;
      })
    );
  };

  const clearCart = () => {
    if (window.confirm('Are you sure you want to clear the current sale?')) {
      setCart([]);
    }
  };

  const { totalGHS, totalUSD } = useMemo(() => {
    return cart.reduce(
      (acc, cartItem) => {
        acc.totalGHS += cartItem.item.priceGHS * cartItem.quantity;
        acc.totalUSD += cartItem.item.priceUSD * cartItem.quantity;
        return acc;
      },
      { totalGHS: 0, totalUSD: 0 }
    );
  }, [cart]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      {/* Left Column: Inventory Search */}
      <div className="lg:col-span-2 flex flex-col gap-4">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md">
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <SearchIcon className="h-5 w-5 text-slate-400" aria-hidden="true" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search item to add..."
              className="block w-full rounded-md border-0 py-3 pl-10 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-700 ring-1 ring-inset ring-slate-300 dark:ring-slate-600 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
            />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md flex-grow overflow-hidden flex flex-col h-[600px]">
          <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
            <h3 className="font-semibold text-slate-700 dark:text-slate-200">Available Items</h3>
          </div>
          <div className="overflow-y-auto p-4 space-y-2 custom-scrollbar">
            {filteredInventory.length === 0 ? (
              <p className="text-center text-slate-500 dark:text-slate-400 py-8">No items found.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredInventory.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => addToCart(item)}
                    className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:border-indigo-200 dark:hover:border-indigo-700 transition-all duration-150 group text-left"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-slate-900 dark:text-white truncate">{item.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">{item.category}</p>
                    </div>
                    <div className="text-right pl-2 flex-shrink-0">
                        <div className="font-bold text-indigo-600 dark:text-indigo-400">₵{item.priceGHS.toFixed(2)}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">${item.priceUSD.toFixed(2)}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Column: Cart / Bill */}
      <div className="lg:col-span-1 flex flex-col h-[600px] bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden sticky top-24">
        <div className="p-4 bg-indigo-600 text-white flex justify-between items-center shadow-sm">
          <h2 className="text-lg font-bold">Current Sale</h2>
          <span className="bg-indigo-700 px-2 py-0.5 rounded text-xs font-mono">{cart.length} items</span>
        </div>

        <div className="flex-grow overflow-y-auto p-2 space-y-2 bg-slate-50 dark:bg-slate-900/50">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 opacity-50">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
              </svg>
              <p>Cart is empty</p>
            </div>
          ) : (
            cart.map(({ item, quantity }) => (
              <div key={item.id} className="bg-white dark:bg-slate-800 p-3 rounded shadow-sm border border-slate-100 dark:border-slate-700">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-medium text-slate-800 dark:text-slate-200 text-sm leading-tight line-clamp-2 w-3/4">{item.name}</span>
                  <button 
                    onClick={() => removeFromCart(item.id)} 
                    className="text-red-400 hover:text-red-600 transition-colors p-1 -mt-1 -mr-1"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
                    <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 hover:bg-white dark:hover:bg-slate-600 rounded text-slate-600 dark:text-slate-300 transition-colors"
                    >
                        <MinusIcon className="h-3 w-3" />
                    </button>
                    <span className="text-xs font-bold w-4 text-center text-slate-800 dark:text-white">{quantity}</span>
                    <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 hover:bg-white dark:hover:bg-slate-600 rounded text-slate-600 dark:text-slate-300 transition-colors"
                    >
                        <PlusIcon className="h-3 w-3" />
                    </button>
                  </div>
                  
                  <div className="text-right">
                    <div className="font-bold text-slate-800 dark:text-white text-sm">₵{(item.priceGHS * quantity).toFixed(2)}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">${(item.priceUSD * quantity).toFixed(2)}</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 border-t border-slate-200 dark:border-slate-700 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-10">
          <div className="space-y-2 mb-4">
            <div className="flex justify-between items-end">
              <span className="text-sm text-slate-500 dark:text-slate-400">Total (GHS)</span>
              <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">₵{totalGHS.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-end">
              <span className="text-xs text-slate-500 dark:text-slate-400">Total (USD)</span>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">${totalUSD.toFixed(2)}</span>
            </div>
          </div>
          <button
            onClick={clearCart}
            disabled={cart.length === 0}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-bold rounded-lg shadow transition-colors duration-200"
          >
            Complete Sale
          </button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;

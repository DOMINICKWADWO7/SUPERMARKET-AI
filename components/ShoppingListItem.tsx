
import React, { useState, useEffect } from 'react';
import type { ShoppingItem } from '../types';
import TrashIcon from './icons/TrashIcon';
import PencilIcon from './icons/PencilIcon';
import CheckIcon from './icons/CheckIcon';
import XMarkIcon from './icons/XMarkIcon';

interface ShoppingListItemProps {
  item: ShoppingItem;
  onRemoveItem: (id: string) => void;
  onUpdateItem: (id: string, updatedFields: Partial<ShoppingItem>) => void;
}

const ShoppingListItem: React.FC<ShoppingListItemProps> = ({ item, onRemoveItem, onUpdateItem }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(item.name);
  const [editPriceGHS, setEditPriceGHS] = useState(item.priceGHS.toString());
  const [editPriceUSD, setEditPriceUSD] = useState(item.priceUSD.toString());
  const [editCategory, setEditCategory] = useState(item.category || '');

  useEffect(() => {
    // Sync state if item props change externally
    setEditName(item.name);
    setEditPriceGHS(item.priceGHS.toString());
    setEditPriceUSD(item.priceUSD.toString());
    setEditCategory(item.category || '');
  }, [item]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim() || !editPriceGHS || !editPriceUSD) {
        alert("Please fill in all fields.");
        return;
    }

    onUpdateItem(item.id, {
        name: editName.trim(),
        priceGHS: parseFloat(editPriceGHS),
        priceUSD: parseFloat(editPriceUSD),
        category: editCategory.trim() || 'Uncategorized'
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditName(item.name);
    setEditPriceGHS(item.priceGHS.toString());
    setEditPriceUSD(item.priceUSD.toString());
    setEditCategory(item.category || '');
    setIsEditing(false);
  };

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData("text/plain", item.id);
    e.dataTransfer.effectAllowed = "move";
    // Optional: set a drag image or custom styling here
  };

  if (isEditing) {
    return (
        <li className="p-4 bg-white dark:bg-slate-800">
            <form onSubmit={handleSave} className="flex flex-col gap-3">
                {/* Name and Category Row */}
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-grow">
                        <label htmlFor={`edit-name-${item.id}`} className="sr-only">Name</label>
                        <input
                            id={`edit-name-${item.id}`}
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            placeholder="Item Name"
                            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm"
                            autoFocus
                        />
                    </div>
                     <div className="flex-grow sm:flex-grow-0 sm:w-1/3">
                        <label htmlFor={`edit-category-${item.id}`} className="sr-only">Category</label>
                        <input
                            id={`edit-category-${item.id}`}
                            type="text"
                            value={editCategory}
                            onChange={(e) => setEditCategory(e.target.value)}
                            placeholder="Category"
                            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm"
                        />
                    </div>
                </div>

                {/* Prices and Actions Row */}
                <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
                    <div className="flex gap-2 w-full sm:w-auto">
                        <div className="relative w-1/2 sm:w-28">
                             <label htmlFor={`edit-ghs-${item.id}`} className="sr-only">Price GHS</label>
                             <span className="absolute inset-y-0 left-0 pl-2 flex items-center text-slate-500 dark:text-slate-400 text-xs">GH₵</span>
                             <input
                                id={`edit-ghs-${item.id}`}
                                type="number"
                                step="0.01"
                                min="0"
                                value={editPriceGHS}
                                onChange={(e) => setEditPriceGHS(e.target.value)}
                                className="w-full pl-8 pr-2 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm"
                             />
                        </div>
                        <div className="relative w-1/2 sm:w-28">
                             <label htmlFor={`edit-usd-${item.id}`} className="sr-only">Price USD</label>
                             <span className="absolute inset-y-0 left-0 pl-2 flex items-center text-slate-500 dark:text-slate-400 text-xs">$</span>
                             <input
                                id={`edit-usd-${item.id}`}
                                type="number"
                                step="0.01"
                                min="0"
                                value={editPriceUSD}
                                onChange={(e) => setEditPriceUSD(e.target.value)}
                                className="w-full pl-6 pr-2 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm"
                             />
                        </div>
                    </div>

                    <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                        <button
                            type="submit"
                            className="p-2 text-green-600 hover:text-green-800 hover:bg-green-100 dark:hover:bg-green-900/50 rounded-full transition-colors duration-150"
                            aria-label="Save changes"
                        >
                            <CheckIcon className="h-5 w-5" />
                        </button>
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors duration-150"
                            aria-label="Cancel editing"
                        >
                            <XMarkIcon className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </form>
        </li>
    );
  }

  return (
    <li 
        className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 group hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
        draggable
        onDragStart={handleDragStart}
    >
      <div className="flex items-center gap-3 flex-grow min-w-0">
          {/* Drag Handle Indicator */}
          <div className="cursor-grab active:cursor-grabbing text-slate-300 dark:text-slate-600 hover:text-slate-500 dark:hover:text-slate-400 hidden sm:block">
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                <path fillRule="evenodd" d="M10 3a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM10 8.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM11.5 15.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" clipRule="evenodd" />
                <path fillRule="evenodd" d="M5 3a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM5 8.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM6.5 15.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" clipRule="evenodd" />
             </svg>
          </div>
          <span className="font-medium text-slate-800 dark:text-slate-100 truncate pr-4">{item.name}</span>
      </div>

      <div className="flex items-center space-x-3 sm:space-x-6 flex-shrink-0">
        <div className="text-right hidden xs:block">
          <p className="text-xs text-slate-500 dark:text-slate-400">GH₵</p>
          <p className="font-semibold text-slate-700 dark:text-slate-200">{item.priceGHS.toFixed(2)}</p>
        </div>
        <div className="text-right hidden xs:block">
          <p className="text-xs text-slate-500 dark:text-slate-400">USD</p>
          <p className="font-semibold text-slate-700 dark:text-slate-200">{item.priceUSD.toFixed(2)}</p>
        </div>
         {/* Mobile price view compressed */}
        <div className="text-right xs:hidden">
             <p className="font-semibold text-slate-700 dark:text-slate-200 text-sm">₵{item.priceGHS.toFixed(2)}</p>
             <p className="text-xs text-slate-500 dark:text-slate-400">${item.priceUSD.toFixed(2)}</p>
        </div>

        <div className="flex space-x-1">
            <button
            onClick={() => setIsEditing(true)}
            className="p-2 text-indigo-500 hover:text-indigo-700 hover:bg-indigo-50 dark:hover:bg-indigo-900/50 rounded-full transition-colors duration-150"
            aria-label={`Edit ${item.name}`}
            >
                <PencilIcon className="h-5 w-5" />
            </button>
            <button
            onClick={() => onRemoveItem(item.id)}
            className="p-2 text-red-500 hover:text-red-700 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-full transition-colors duration-150"
            aria-label={`Remove ${item.name}`}
            >
                <TrashIcon className="h-5 w-5" />
            </button>
        </div>
      </div>
    </li>
  );
};

export default ShoppingListItem;

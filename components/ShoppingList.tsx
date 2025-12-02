
import React, { useMemo, useState } from 'react';
import type { ShoppingItem } from '../types';
import ShoppingListItem from './ShoppingListItem';

interface ShoppingListProps {
  items: ShoppingItem[];
  onRemoveItem: (id: string) => void;
  onUpdateItem: (id: string, updatedFields: Partial<ShoppingItem>) => void;
  onMoveItem: (id: string, newCategory: string) => void;
}

// Internal component to handle the Drop Zone state logic
const CategoryDropZone: React.FC<{
    category: string;
    items: ShoppingItem[];
    onRemoveItem: (id: string) => void;
    onUpdateItem: (id: string, updatedFields: Partial<ShoppingItem>) => void;
    onMoveItem: (id: string, newCategory: string) => void;
}> = ({ category, items, onRemoveItem, onUpdateItem, onMoveItem }) => {
    const [isDragOver, setIsDragOver] = useState(false);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(true);
    };

    const handleDragLeave = () => {
        setIsDragOver(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
        const itemId = e.dataTransfer.getData("text/plain");
        if (itemId) {
            onMoveItem(itemId, category);
        }
    };

    return (
        <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`rounded-lg transition-colors duration-200 ${isDragOver ? 'bg-indigo-50 dark:bg-indigo-900/20 ring-2 ring-indigo-400 dark:ring-indigo-500' : ''}`}
        >
            <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-300 mb-2 border-b border-slate-300 dark:border-slate-600 pb-2 capitalize px-2 mt-2">
                {category}
            </h3>
            <div className={`bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden ${items.length === 0 ? 'min-h-[50px] flex items-center justify-center text-slate-400 text-sm italic border border-dashed border-slate-300 dark:border-slate-600' : ''}`}>
                {items.length === 0 ? (
                    <span>Drop items here</span>
                ) : (
                    <ul className="divide-y divide-slate-200 dark:divide-slate-700">
                        {items.map((item) => (
                            <ShoppingListItem 
                                key={item.id} 
                                item={item} 
                                onRemoveItem={onRemoveItem} 
                                onUpdateItem={onUpdateItem}
                            />
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

const ShoppingList: React.FC<ShoppingListProps> = ({ items, onRemoveItem, onUpdateItem, onMoveItem }) => {
  const groupedItems = useMemo(() => {
    const groups: { [key: string]: ShoppingItem[] } = {};
    
    // Initialize groups that exist in the current item list
    items.forEach(item => {
        const category = item.category || 'Uncategorized';
        if (!groups[category]) {
            groups[category] = [];
        }
        groups[category].push(item);
    });

    return Object.entries(groups).sort(([catA], [catB]) => {
        if (catA === 'Uncategorized' && catB !== 'Uncategorized') return 1;
        if (catB === 'Uncategorized' && catA !== 'Uncategorized') return -1;
        return catA.localeCompare(catB);
    });
  }, [items]);
  
  if (items.length === 0) {
    return (
      <div className="text-center py-12 px-4 bg-white dark:bg-slate-800 rounded-lg shadow-lg">
        <svg className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        </svg>
        <h3 className="mt-2 text-lg font-medium text-slate-900 dark:text-white">Your list is empty</h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Start by adding items using the form above.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {groupedItems.map(([category, itemsInCategory]) => (
        <CategoryDropZone 
            key={category}
            category={category}
            items={itemsInCategory}
            onRemoveItem={onRemoveItem}
            onUpdateItem={onUpdateItem}
            onMoveItem={onMoveItem}
        />
      ))}
    </div>
  );
};

export default ShoppingList;


import React, { useState, useEffect, useMemo } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import type { ShoppingItem } from './types';
import Header from './components/Header';
import AddItemForm from './components/AddItemForm';
import ShoppingList from './components/ShoppingList';
import TotalsDisplay from './components/TotalsDisplay';
import Controls from './components/Controls';
import Calculator from './components/Calculator';

const App: React.FC = () => {
  const [items, setItems] = useState<ShoppingItem[]>(() => {
    try {
      const savedItems = localStorage.getItem('shoppingList');
      return savedItems ? JSON.parse(savedItems) : [];
    } catch (error) {
      console.error("Could not parse items from localStorage", error);
      return [];
    }
  });

  const [currentView, setCurrentView] = useState<'inventory' | 'calculator'>('inventory');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCategorizing, setIsCategorizing] = useState(false);
  const [categorizationError, setCategorizationError] = useState<string | null>(null);


  useEffect(() => {
    try {
      localStorage.setItem('shoppingList', JSON.stringify(items));
    } catch (error) {
      console.error("Could not save items to localStorage", error);
    }
  }, [items]);

  const handleAddItem = (newItem: Omit<ShoppingItem, 'id'>) => {
    const itemWithId: ShoppingItem = {
      ...newItem,
      id: new Date().toISOString() + Math.random(), // Simple unique ID
    };
    setItems((prevItems) => [...prevItems, itemWithId]);
  };

  const handleRemoveItem = (idToRemove: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== idToRemove));
  };

  const handleUpdateItem = (id: string, updatedFields: Partial<ShoppingItem>) => {
    setItems((prevItems) =>
      prevItems.map((item) => (item.id === id ? { ...item, ...updatedFields } : item))
    );
  };
  
  const handleMoveItem = (id: string, newCategory: string) => {
    setItems((prevItems) => 
      prevItems.map((item) => (item.id === id ? { ...item, category: newCategory } : item))
    );
  };
  
  const handleCategorizeItems = async () => {
    const itemsToCategorize = items.filter(item => !item.category);
    if (itemsToCategorize.length === 0 || isCategorizing) return;

    setIsCategorizing(true);
    setCategorizationError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

      const itemNames = itemsToCategorize.map(item => item.name);
      const prompt = `Based on the following list of supermarket items, categorize each one into a general category (e.g., "Dairy & Eggs", "Produce", "Bakery", "Meat & Seafood", "Pantry Staples", "Frozen Foods", "Beverages", "Household & Cleaning", "Personal Care").

      Items: ${itemNames.join(', ')}

      Return ONLY the JSON array where each object has a "name" and "category" property.`;
      
      const responseSchema = {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            category: { type: Type.STRING },
          },
          required: ['name', 'category'],
        },
      };

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema,
        },
      });

      const categorizedResults: { name: string; category: string }[] = JSON.parse(response.text);

      const categoryMap = new Map<string, string>();
      categorizedResults.forEach(item => {
        categoryMap.set(item.name.toLowerCase(), item.category);
      });

      setItems(prevItems =>
        prevItems.map(item => {
          const matchedCategory = categoryMap.get(item.name.toLowerCase());
          return matchedCategory ? { ...item, category: matchedCategory } : item;
        })
      );
    } catch (err) {
      console.error("Error during categorization:", err);
      setCategorizationError("Failed to categorize items. Please try again.");
      // Set a timeout to clear the error message after a few seconds
      setTimeout(() => setCategorizationError(null), 5000);
    } finally {
      setIsCategorizing(false);
    }
  };


  const filteredItems = useMemo(() => {
    if (!searchQuery) return items;
    return items.filter(item =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [items, searchQuery]);

  const { totalGHS, totalUSD } = useMemo(() => {
    return items.reduce(
      (totals, item) => {
        totals.totalGHS += item.priceGHS;
        totals.totalUSD += item.priceUSD;
        return totals;
      },
      { totalGHS: 0, totalUSD: 0 }
    );
  }, [items]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans">
      <Header currentView={currentView} onViewChange={setCurrentView} />
      <div className="pb-28">
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {currentView === 'inventory' ? (
            <>
              <AddItemForm onAddItem={handleAddItem} />
              <Controls 
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onCategorize={handleCategorizeItems}
                isCategorizing={isCategorizing}
                hasItems={items.length > 0}
              />
              {categorizationError && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-6" role="alert">
                  <strong className="font-bold">Error: </strong>
                  <span className="block sm:inline">{categorizationError}</span>
                </div>
              )}
              <ShoppingList 
                items={filteredItems} 
                onRemoveItem={handleRemoveItem} 
                onUpdateItem={handleUpdateItem}
                onMoveItem={handleMoveItem}
              />
            </>
          ) : (
            <Calculator inventory={items} />
          )}
        </main>
      </div>
      {currentView === 'inventory' && items.length > 0 && (
        <TotalsDisplay totalGHS={totalGHS} totalUSD={totalUSD} />
      )}
    </div>
  );
};

export default App;

'use client';

import React from 'react';

import { FoodItem } from '../types';

interface GroceryListProps {
  list: FoodItem[];
}

const GroceryList: React.FC<GroceryListProps> = ({ list }) => {
  return (
    <div className="w-full max-w-md p-4 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Grocery List</h2>
      {list.length === 0 ? (
        <p className="text-gray-500">Swipe right on items to add them to your list.</p>
      ) : (
        <ul>
          {list.map((item) => (
            <li key={item.id} className="flex items-center justify-between py-2 border-b">
              <span className="text-lg">{item.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default GroceryList;

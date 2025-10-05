'use client';

import React, { useState } from 'react';
import { FoodItem } from '../types';
import FoodCard from '../components/FoodCard';
import GroceryList from '../components/GroceryList';
import { foodItems as initialFoodItems } from '../data/foodItems';

export default function Home() {
  const [foodItems, setFoodItems] = useState<FoodItem[]>(initialFoodItems);
  const [groceryList, setGroceryList] = useState<FoodItem[]>([]);

  const onSwipe = (direction: string, item: FoodItem) => {
    if (direction === 'right') {
      setGroceryList((prevList) => [...prevList, item]);
    }
    setFoodItems((prevItems) => prevItems.filter((i) => i.id !== item.id));
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-4xl font-bold mb-8">Food Swipe</h1>
      <div className="relative w-80 h-96 mb-8">
        {foodItems.length > 0 ? (
          foodItems.map((item) => (
            <FoodCard key={item.id} item={item} onSwipe={onSwipe} />
          ))
        ) : (
          <div className="flex items-center justify-center w-full h-full bg-white rounded-xl shadow-lg">
            <p className="text-gray-500">No more items to swipe!</p>
          </div>
        )}
      </div>
      <GroceryList list={groceryList} />
    </main>
  );
}
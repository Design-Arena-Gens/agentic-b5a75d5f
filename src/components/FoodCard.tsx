import Image from 'next/image';
import React from 'react';
import TinderCard from 'react-tinder-card';
import { FoodItem } from '../types';

interface FoodCardProps {
  item: FoodItem;
  onSwipe: (direction: string, item: FoodItem) => void;
}

const FoodCard: React.FC<FoodCardProps> = ({ item, onSwipe }) => {
  const swiped = (direction: string) => {
    onSwipe(direction, item);
  };

  return (
    <TinderCard
      className="absolute"
      onSwipe={swiped}
      preventSwipe={['up', 'down']}
    >
      <div className="relative w-80 h-96 rounded-xl overflow-hidden shadow-lg bg-white">
        <Image src={item.image} alt={item.name} layout="fill" objectFit="cover" />
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent">
          <h3 className="text-white text-2xl font-bold">{item.name}</h3>
        </div>
      </div>
    </TinderCard>
  );
};

export default FoodCard;

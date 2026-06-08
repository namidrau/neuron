"use client";

import React from 'react';
import { Play } from 'lucide-react';

interface GameCardProps {
  title: string;
  emoji: string;
  category: string;
  level: number | string;
  color: string;
}

export const GameCard = ({ title, emoji, category, level, color }: GameCardProps) => (
  <div 
    className="bg-white dark:bg-slate-900 p-5 rounded-[2.5rem] border-2 border-slate-50 dark:border-slate-800 group cursor-pointer transition-transform duration-300 hover:-translate-y-2"
  >
    <div className={`aspect-square rounded-[2rem] ${color} bg-opacity-20 flex items-center justify-center text-5xl mb-4 group-hover:scale-105 transition-transform`}>
      {emoji}
    </div>
    <span className="text-[10px] font-black uppercase text-slate-400 mb-1 block">{category}</span>
    <h4 className="font-bold text-lg mb-3 line-clamp-1">{title}</h4>
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-1 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-[10px] font-bold">
        <span>LVL {level}</span>
      </div>
      <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white">
        <Play className="w-4 h-4 fill-white translate-x-0.5" />
      </div>
    </div>
  </div>
);

"use client";

import React from 'react';

interface BentoCardProps {
  title: string;
  value: string | number;
  emoji: string;
  color: string;
  subtitle: string;
}

export const BentoCard = ({ title, value, emoji, color, subtitle }: BentoCardProps) => (
  <div 
    className="bg-white dark:bg-slate-900 p-6 rounded-[3rem] border-4 border-slate-50 dark:border-slate-800 shadow-xl shadow-slate-200/40 dark:shadow-none flex flex-col justify-between transition-transform duration-300 hover:scale-[1.02]"
  >
    <div className="flex justify-between items-start">
      <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center text-2xl`}>
        {emoji}
      </div>
      <div className="text-right">
        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{title}</p>
        <p className="text-2xl font-black">{value}</p>
      </div>
    </div>
    <p className="mt-4 text-xs font-bold text-slate-500">{subtitle}</p>
  </div>
);

"use client";

import React from 'react';

interface NavItemProps {
  item: { emoji: string; label: string };
  active: boolean;
  onClick: () => void;
  sidebarOpen: boolean;
}

export const NavItem = ({ item, active, onClick, sidebarOpen }: NavItemProps) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-4 p-4 rounded-[2rem] transition-all duration-300 group ${
      active 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-900/20' 
        : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
    }`}
  >
    <span className="text-2xl">{item.emoji}</span>
    {sidebarOpen && (
      <span className={`font-bold tracking-tight ${active ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}`}>
        {item.label}
      </span>
    )}
  </button>
);

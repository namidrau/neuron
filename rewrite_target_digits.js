import fs from 'fs';

const cleanStr = `
"use client";
import React from 'react';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { GERMAN_TEXTS } from '../../lib/german_texts';

export default function TargetDigitsLevels() {
  const levels = Array.from({ length: 50 }, (_, i) => i + 1).map(id => ({
    id,
    stars: id < 15 ? Math.floor(Math.random() * 3) + 1 : 0
  }));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0a] text-slate-900 dark:text-slate-100 font-sans pb-32">
      <nav className="px-6 py-8 md:px-12 flex justify-between items-center max-w-5xl mx-auto">
        <Link href="/" className="flex items-center text-sm font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors group">
          <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center mr-3 group-hover:scale-105 transition-transform shadow-sm">
            <ArrowLeft className="w-4 h-4" />
          </div>
          {GERMAN_TEXTS.targetDigits.back}
        </Link>
        <div className="text-xs font-bold tracking-widest uppercase text-slate-400">{GERMAN_TEXTS.targetDigits.targetDigitsTag}</div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">{GERMAN_TEXTS.targetDigits.selectLevelTitle}</h1>
          <p className="text-slate-500 font-medium">{GERMAN_TEXTS.targetDigits.selectLevelDesc}</p>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-3 md:gap-4">
           {levels.map(level => (
            <Link 
              href={"/target-digits/" + level.id}
              key={level.id}
              className="aspect-square rounded-2xl flex flex-col items-center justify-center relative transition-all duration-200 group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-md hover:-translate-y-1"
            >
               <span className="text-xl font-black">{level.id}</span>
               {level.stars > 0 && (
                  <div className="flex gap-1 mb-1 absolute bottom-2">
                     {Array.from({length: 3}).map((_, i) => (
                        <div key={i} className={\`w-1 h-1 rounded-full \${i < level.stars ? 'bg-indigo-500' : 'bg-slate-200 dark:bg-slate-700'}\`} />
                     ))}
                  </div>
               )}
            </Link>
           ))}
        </div>
      </main>
    </div>
  );
}
`;
fs.writeFileSync('app/target-digits/page.tsx', cleanStr);

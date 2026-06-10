'use client';
import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, RefreshCw, HelpCircle, Trophy } from 'lucide-react';
import TuringsGrid from '../../../components/TuringsGrid';
import { GERMAN_TEXTS } from '../../../lib/german_texts';
import turingsGridData from '../../../lib/turings_grid_levels.json';

export default function TuringsGridLevel() {
  const params = useParams();
  const router = useRouter();
  const [levelConfig, setLevelConfig] = useState<any>(null);
  const [gameKey, setGameKey] = useState(0);
  const [hasWon, setHasWon] = useState(false);

  useEffect(() => {
    if (params.level) {
      const levelId = parseInt(params.level as string, 10);
      const config = turingsGridData.levels.find(l => l.level === levelId);
      if (config) {
        setLevelConfig(config);
      }
    }
  }, [params.level]);

  if (!levelConfig) {
    return <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0a] flex items-center justify-center text-slate-900 dark:text-slate-100">Loading...</div>;
  }

  const handleComplete = () => {
    setHasWon(true);
  };

  const handleRestart = () => {
    setGameKey(k => k + 1);
    setHasWon(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0a] text-slate-900 dark:text-slate-100 font-sans pb-32">
      {/* Navbar */}
      <nav className="px-6 py-6 flex justify-between items-center max-w-5xl mx-auto border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-4">
          <Link href="/turings-grid" className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="hidden sm:block">
            <div className="text-xs font-bold text-teal-600 dark:text-teal-500 uppercase tracking-widest">{GERMAN_TEXTS.turingsGrid.turingsGridTag}</div>
            <div className="text-sm font-medium text-slate-400">{GERMAN_TEXTS.turingsGrid.game.level} {levelConfig.level}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={handleRestart}
            className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
            title="Neustart"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button 
            className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
            title="Hinweis"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </nav>

      {/* Main Game Area */}
      <main className="max-w-5xl mx-auto mt-8 md:mt-12 px-4 relative">
        <TuringsGrid 
          key={gameKey}
          levelConfig={levelConfig} 
          onComplete={handleComplete} 
        />
        
        {/* Win Modal Overlay */}
        {hasWon && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 dark:bg-black/80 backdrop-blur-sm animate-in fade-in duration-500">
             <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] text-center shadow-2xl border border-slate-200 dark:border-slate-800 max-w-sm w-full mx-4">
                <div className="text-7xl mb-6 animate-bounce">🎉</div>
                <h2 className="text-3xl font-black mb-2">{GERMAN_TEXTS.turingsGrid.game.success}</h2>
                <p className="text-slate-500 font-medium mb-8">
                   {GERMAN_TEXTS.turingsGrid.game.levelSuccessDesc.replace('{level}', levelConfig.level.toString())}
                </p>
                <div className="space-y-3">
                   {levelConfig.level < turingsGridData.levels.length && (
                   <Link href={`/turings-grid/${levelConfig.level + 1}`}>
                      <button className="w-full bg-teal-500 text-white py-4 rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all shadow-xl shadow-teal-500/30">
                         {GERMAN_TEXTS.turingsGrid.game.nextLevel}
                      </button>
                   </Link>
                   )}
                   <Link href="/turings-grid">
                      <button className="w-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 py-4 rounded-2xl font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                         {GERMAN_TEXTS.turingsGrid.game.backToMenu}
                      </button>
                    </Link>
                </div>
             </div>
          </div>
        )}
      </main>
    </div>
  );
}

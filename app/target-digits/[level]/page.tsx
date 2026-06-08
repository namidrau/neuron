"use client";
import React, { useState, useEffect } from 'react';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import levelsData from '../../../lib/target_digits.json';
import { GERMAN_TEXTS } from '../../../lib/german_texts';

type Level = {
  level: number;
  target: number;
  numbers: number[];
  difficulty: string;
  solution: { full_expression: string, sequence: string[] };
};

type ExprToken = { type: 'num'|'op', val: string, id?: number };

export default function TargetDigitsGameLevel({ params }: { params: Promise<{ level: string }> }) {
  const resolvedParams = React.use(params);
  const levelNum = parseInt(resolvedParams.level);
  
  const [levelData, setLevelData] = useState<Level | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Game State
  const [expression, setExpression] = useState<ExprToken[]>([]);
  const [availableNumbers, setAvailableNumbers] = useState<{id: number, val: number, used: boolean}[]>([]);
  const [gameWon, setGameWon] = useState(false);

  useEffect(() => {
    if (!isNaN(levelNum)) {
      const data = levelsData.game_levels.find((l: any) => l.level === levelNum);
      if (data) {
        setLevelData(data as Level);
        setAvailableNumbers(data.numbers.map((val: number, id: number) => ({ id, val, used: false })));
      }
    }
    setIsLoaded(true);
  }, [levelNum]);

  if (isLoaded && !levelData) {
    return notFound();
  }

  const evaluateExpression = (expr: ExprToken[]) => {
    if (expr.length === 0) return null;
    try {
      const str = expr.map(t => t.val).join('').replace(/\^/g, '**');
      const res = new Function('return ' + str)();
      return typeof res === 'number' && !isNaN(res) ? res : null;
    } catch (e) {
      return null;
    }
  };
  
  const currentValue = evaluateExpression(expression);
  const isComplete = gameWon || (currentValue === levelData?.target && availableNumbers.every(n => n.used));

  useEffect(() => {
    if (isComplete && !gameWon) {
      setGameWon(true);
    }
  }, [isComplete, gameWon]);

  const handleOperatorClick = (op: string) => {
    if (!gameWon) {
      setExpression([...expression, { type: 'op', val: op }]);
    }
  };

  const handleNumberClick = (id: number, val: number) => {
    if (!gameWon) {
      setAvailableNumbers(prev => prev.map(n => n.id === id ? { ...n, used: true } : n));
      setExpression([...expression, { type: 'num', val: val.toString(), id }]);
    }
  };

  const handleUndo = () => {
    if (expression.length === 0 || gameWon) return;
    const last = expression[expression.length - 1];
    if (last.type === 'num' && last.id !== undefined) {
      setAvailableNumbers(prev => prev.map(n => n.id === last.id ? { ...n, used: false } : n));
    }
    setExpression(expression.slice(0, -1));
  };

  const handleReset = () => {
    if (levelData) {
      setAvailableNumbers(levelData.numbers.map((val, id) => ({ id, val, used: false })));
      setExpression([]);
      setGameWon(false);
    }
  };

  if (!isLoaded || !levelData) return <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0a]" />;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0a0a0a] text-slate-900 dark:text-slate-100 font-sans">
      
      <header className="px-6 py-6 md:px-12 flex justify-between items-center max-w-lg mx-auto w-full">
        <Link href="/target-digits" className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex flex-col items-center">
            <span className="text-xs font-bold text-slate-400 tracking-widest uppercase">{GERMAN_TEXTS.targetDigits.targetDigitsTag}</span>
            <span className="font-black text-lg">{GERMAN_TEXTS.targetDigits.game.level} {levelData.level}</span>
        </div>
        <button onClick={handleReset} className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors">
          <RotateCcw className="w-4 h-4" />
        </button>
      </header>

      <main className="flex-1 flex flex-col items-center justify-start max-w-lg mx-auto w-full px-6 pt-8 pb-32">
        
        {/* Target Area */}
        <div className="mb-12 text-center flex flex-col items-center">
           <p className="text-sm font-bold text-slate-400 mb-2 uppercase tracking-widest">{GERMAN_TEXTS.targetDigits.game.target}</p>
           <div className={`text-8xl md:text-9xl font-black transition-colors duration-500 tracking-tighter ${isComplete ? 'text-green-500 drop-shadow-[0_0_20px_rgba(34,197,94,0.3)]' : 'text-slate-900 dark:text-white'}`}>
             {levelData.target}
           </div>
        </div>

        {/* Current State / Input equation */}
        <div className="min-h-20 w-full flex items-center justify-center mb-8 border-b-2 border-slate-200 dark:border-slate-800 pb-4 relative">
           <div className="text-3xl font-black max-w-full overflow-wrap break-words text-center flex flex-wrap justify-center gap-1">
              {expression.length === 0 && <span className="text-slate-300 font-normal">_</span>}
              {expression.map((t, idx) => (
                <span key={idx} className={t.type === 'op' ? 'text-indigo-500 px-1' : ''}>{t.val}</span>
              ))}
           </div>
           
           <div className="absolute -bottom-8 text-sm font-bold text-slate-400">
             = {currentValue !== null ? currentValue : '?'}
           </div>
        </div>

        {/* Numbers options */}
        <div className="grid grid-cols-4 gap-4 w-full mb-10 mt-6">
           {availableNumbers.map((num) => {
             const canClick = !num.used && availableNumbers.filter(n => !n.used)[0].id === num.id;
             return (
               <button
                 key={num.id}
                 disabled={!canClick}
                 onClick={() => handleNumberClick(num.id, num.val)}
                 className={`aspect-square rounded-3xl flex items-center justify-center text-3xl font-black transition-all duration-300
                   ${canClick ? 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:-translate-y-1 active:scale-95 cursor-pointer text-slate-900 dark:text-white shadow-sm ring-2 ring-indigo-500 ring-offset-2 ring-offset-slate-50 dark:ring-offset-[#0a0a0a]' : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 cursor-not-allowed text-slate-400 dark:text-slate-500 opacity-50 scale-95'}
                 `}
               >
                 {num.val}
               </button>
             );
           })}
        </div>

        {/* Operators */}
        <div className="grid grid-cols-7 gap-2 w-full bg-slate-200/50 dark:bg-slate-800/30 p-4 rounded-[2.5rem]">
           {['+', '-', '*', '/', '^', '(', ')'].map(op => (
             <button
               key={op}
               onClick={() => handleOperatorClick(op)}
               className={`aspect-square rounded-2xl flex items-center justify-center text-xl font-black transition-all 
                  bg-white dark:bg-slate-900 text-indigo-600 border border-slate-200 dark:border-slate-800 
                  active:scale-95 shadow-sm
               `}
             >
               {op}
             </button>
           ))}
        </div>
        
        {expression.length > 0 && (
           <button onClick={handleUndo} className="mt-8 px-6 py-3 rounded-xl font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 active:scale-95 transition-all">
             Rückgängig
           </button>
        )}

      </main>

      {/* Win State Overlay */}
      {isComplete && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 dark:bg-black/80 backdrop-blur-sm animate-in fade-in duration-500">
            <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] text-center shadow-2xl border border-slate-200 dark:border-slate-800 max-w-sm w-full mx-4">
               <div className="text-7xl mb-6 animate-bounce">🎉</div>
               <h2 className="text-3xl font-black mb-2">{GERMAN_TEXTS.targetDigits.game.success}</h2>
               <p className="text-slate-500 font-medium mb-8">{GERMAN_TEXTS.targetDigits.game.levelSuccessDesc.replace('{level}', levelData.level.toString())}</p>
               
               <div className="space-y-3">
                  <Link href={`/target-digits/${levelData.level + 1}`}>
                     <button className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all shadow-xl shadow-indigo-600/30">
                        {GERMAN_TEXTS.targetDigits.game.nextLevel}
                     </button>
                  </Link>
                  <Link href="/target-digits">
                     <button className="w-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 py-4 rounded-2xl font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                        {GERMAN_TEXTS.targetDigits.game.backToMenu}
                     </button>
                  </Link>
               </div>
            </div>
         </div>
      )}
    </div>
  );
}

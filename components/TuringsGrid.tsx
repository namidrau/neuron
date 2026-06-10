'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { GERMAN_TEXTS } from '../lib/german_texts';

export interface Blocker {
  r: number;
  c: number;
}

export interface LevelConfig {
  level: number;
  difficulty: string;
  gridSize: number;
  nodesToPlace: number;
  blockers: Blocker[];
  rules: string[];
  hintsAllowed: number;
}

interface TuringsGridProps {
  levelConfig: LevelConfig;
  onComplete?: () => void;
}

export default function TuringsGrid({ levelConfig, onComplete }: TuringsGridProps) {
  const { gridSize, nodesToPlace, blockers, rules } = levelConfig;

  // Grid State: 0 = empty, 1 = node, 2 = blocker
  const [grid, setGrid] = useState<number[][]>([]);
  const [conflicts, setConflicts] = useState<Set<string>>(new Set());
  const [placedCount, setPlacedCount] = useState(0);
  const [isWon, setIsWon] = useState(false);

  // Initialize grid when level config changes
  useEffect(() => {
    const newGrid = Array(gridSize).fill(0).map(() => Array(gridSize).fill(0));
    blockers.forEach((b) => {
      if (b.r >= 0 && b.r < gridSize && b.c >= 0 && b.c < gridSize) {
        newGrid[b.r][b.c] = 2; // Place blocker
      }
    });
    setGrid(newGrid);
    setConflicts(new Set());
    setPlacedCount(0);
    setIsWon(false);
  }, [levelConfig, gridSize, blockers]);

  // Real-time validation logic
  const checkConflicts = useCallback((currentGrid: number[][]) => {
    const newConflicts = new Set<string>();
    const nodes: { r: number; c: number }[] = [];

    // Extract all node positions
    for (let r = 0; r < gridSize; r++) {
      for (let c = 0; c < gridSize; c++) {
        if (currentGrid[r][c] === 1) nodes.push({ r, c });
      }
    }

    // Apply Core Rules + Optional Rules
    const checkSameRowCol = rules.includes('no_same_row_col') || true; // Rule 1
    const checkAdjacent = rules.includes('no_adjacent') || true;       // Rule 2
    const checkKnight = rules.includes('knight_distance');             // Optional

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const n1 = nodes[i];
        const n2 = nodes[j];
        let conflict = false;

        // Rule 1: No same row/col unless blocked by a Firewall (blocker)
        if (checkSameRowCol) {
          if (n1.r === n2.r) {
            let blocked = false;
            const minC = Math.min(n1.c, n2.c);
            const maxC = Math.max(n1.c, n2.c);
            for (let c = minC + 1; c < maxC; c++) {
              if (currentGrid[n1.r][c] === 2) {
                blocked = true;
                break;
              }
            }
            if (!blocked) conflict = true;
          }
          if (n1.c === n2.c) {
            let blocked = false;
            const minR = Math.min(n1.r, n2.r);
            const maxR = Math.max(n1.r, n2.r);
            for (let r = minR + 1; r < maxR; r++) {
              if (currentGrid[r][n1.c] === 2) {
                blocked = true;
                break;
              }
            }
            if (!blocked) conflict = true;
          }
        }

        // Rule 2: Nodes cannot be directly adjacent (8-way checking)
        if (checkAdjacent) {
          if (Math.abs(n1.r - n2.r) <= 1 && Math.abs(n1.c - n2.c) <= 1) {
            conflict = true;
          }
        }

        // Additional Rule: Knight's distance constraints
        if (checkKnight) {
          const dr = Math.abs(n1.r - n2.r);
          const dc = Math.abs(n1.c - n2.c);
          if ((dr === 2 && dc === 1) || (dr === 1 && dc === 2)) {
            conflict = true;
          }
        }

        if (conflict) {
          newConflicts.add(`${n1.r},${n1.c}`);
          newConflicts.add(`${n2.r},${n2.c}`);
        }
      }
    }
    return { newConflicts, nodeCount: nodes.length };
  }, [gridSize, rules]);

  // Handle player interaction
  const handleCellClick = (r: number, c: number) => {
    if (isWon) return; // Freeze grid on win
    if (grid[r][c] === 2) return; // Ignore blockers
    
    const newGrid = grid.map((row) => [...row]);
    
    if (newGrid[r][c] === 1) {
      newGrid[r][c] = 0; // Remove node
    } else {
      if (placedCount >= nodesToPlace) return; // Enforce max placement
      newGrid[r][c] = 1; // Place node
    }

    setGrid(newGrid);
    const { newConflicts, nodeCount } = checkConflicts(newGrid);
    setConflicts(newConflicts);
    setPlacedCount(nodeCount);

    // Completion Check
    if (nodeCount === nodesToPlace && newConflicts.size === 0) {
      setIsWon(true);
      if (onComplete) {
        setTimeout(onComplete, 800); // Small delay to let user see victory state
      }
    }
  };

  // Prevent render if grid is not set yet
  if (grid.length === 0) return null;

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-3xl mx-auto p-4 select-none">
      
      {/* Header & Status Info */}
      <div className="text-center space-y-3 w-full">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-zinc-100 tracking-tight">{GERMAN_TEXTS.turingsGrid.turingsGridTag}</h2>
        <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-medium">
          <div className="px-4 py-1.5 bg-slate-100 dark:bg-zinc-800/80 rounded-full text-slate-600 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700/50 shadow-sm">
            Level <span className="text-slate-900 dark:text-white ml-1">{levelConfig.level}</span>
          </div>
          <div className={`px-4 py-1.5 rounded-full border shadow-sm transition-colors duration-300 ${
            placedCount === nodesToPlace && conflicts.size === 0
              ? 'bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-500/30'
              : 'bg-slate-100 dark:bg-zinc-800/80 text-slate-600 dark:text-zinc-300 border-slate-200 dark:border-zinc-700/50'
          }`}>
            Nodes: <span className="text-slate-900 dark:text-white ml-1">{placedCount} / {nodesToPlace}</span>
          </div>
          <div className="px-4 py-1.5 bg-zinc-800/80 rounded-full text-zinc-400 border border-zinc-700/50 shadow-sm">
            {levelConfig.difficulty}
          </div>
        </div>
        
        {/* Real-time Feedback Messages */}
        <div className="h-6 mt-2 flex items-center justify-center transition-all duration-300">
          {isWon ? (
            <span className="text-teal-600 dark:text-teal-400 font-semibold tracking-wide animate-pulse">
              {GERMAN_TEXTS.turingsGrid.game.success}
            </span>
          ) : conflicts.size > 0 ? (
            <span className="text-red-600 dark:text-red-400 font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              Konflikt erkannt
            </span>
          ) : (
            <span className="text-slate-500 dark:text-zinc-500 text-sm">
              Platziere die Nodes nach den logischen Regeln
            </span>
          )}
        </div>
      </div>

      {/* Game Grid Container */}
      <div 
        className="grid p-4 sm:p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xl dark:shadow-2xl transition-all duration-500"
        style={{
          gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
          gap: gridSize > 6 ? '0.375rem' : '0.5rem',
        }}
      >
        {grid.map((row, r) => 
          row.map((cellValue, c) => {
            const isConflict = conflicts.has(`${r},${c}`);
            
            // Dynamic sizing based on grid size
            const sizeClass = gridSize > 6 
              ? 'w-10 h-10 sm:w-12 sm:h-12' 
              : 'w-12 h-12 sm:w-16 sm:h-16';

            return (
              <div
                key={`${r}-${c}`}
                onClick={() => handleCellClick(r, c)}
                className={`
                  relative flex items-center justify-center rounded-xl cursor-pointer transition-all duration-300
                  ${sizeClass}
                  ${cellValue === 2 ? 'bg-slate-100 dark:bg-zinc-800/80 cursor-not-allowed border-2 border-slate-200 dark:border-zinc-700/50' : ''}
                  ${cellValue === 0 ? 'bg-slate-50 dark:bg-zinc-800/30 hover:bg-slate-100 dark:hover:bg-zinc-700/50 border border-slate-200 dark:border-zinc-700/30' : ''}
                  ${cellValue === 1 ? 'bg-slate-100 dark:bg-zinc-800/50 border border-slate-300 dark:border-zinc-600/40 shadow-inner' : ''}
                  ${isConflict ? 'ring-2 ring-red-500/70 shadow-[0_0_15px_rgba(239,68,68,0.3)] border-transparent' : ''}
                  ${isWon && cellValue === 1 ? 'ring-2 ring-teal-500/50 shadow-[0_0_20px_rgba(20,184,166,0.3)]' : ''}
                `}
              >
                {/* Placed Node Design */}
                {cellValue === 1 && (
                  <div className={`
                    rounded-full transform transition-all duration-300 ease-out
                    ${gridSize > 6 ? 'w-6 h-6 sm:w-8 sm:h-8' : 'w-8 h-8 sm:w-10 sm:h-10'}
                    ${isConflict 
                      ? 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.6)] scale-90' 
                      : isWon
                        ? 'bg-teal-400 shadow-[0_0_20px_rgba(45,212,191,0.6)] scale-100'
                        : 'bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.6)] scale-100 hover:scale-105'
                    }
                  `} />
                )}

                {/* Firewall Blocker Design */}
                {cellValue === 2 && (
                  <div className="absolute inset-0 overflow-hidden rounded-xl opacity-80 flex flex-col items-center justify-center">
                    {/* Abstract blocker pattern */}
                    <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_6px,rgba(255,255,255,0.03)_6px,rgba(255,255,255,0.03)_12px)] pointer-events-none" />
                    {/* Firewall Core Component */}
                    <div className="w-1/3 h-1/3 bg-orange-500/20 rounded-sm border border-orange-500/30 shadow-[0_0_10px_rgba(249,115,22,0.1)]" />
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Legend / Info */}
      <div className="mt-8 flex flex-wrap justify-center gap-6 text-slate-500 dark:text-zinc-400 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-indigo-500/80" />
          <span>Aktiver Node</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-md bg-slate-100 dark:bg-zinc-800 border border-slate-300 dark:border-zinc-700 flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-orange-500/40 rounded-sm" />
          </div>
          <span>Firewall (Blockiert Sichtlinie)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full border-2 border-red-500/80" />
          <span>Regelverletzung</span>
        </div>
      </div>

    </div>
  );
}

"use client";
import React, { useState, useEffect, useRef, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, RefreshCw, Trophy } from 'lucide-react';
import rushHourData from '../../../lib/rush_hour.json';
import { GERMAN_TEXTS } from '../../../lib/german_texts';

interface Vehicle {
  id: string;
  type: "car" | "truck";
  orientation: "H" | "V";
  row: number;
  col: number;
}

interface Level {
  level_id: number;
  difficulty: string;
  min_moves: number;
  vehicles: Vehicle[];
}

export default function RushHourGame({ params }: { params: Promise<{ level: string }> }) {
  const router = useRouter();
  const { level: levelStr } = use(params);
  const levelId = parseInt(levelStr, 10);
  
  const initialLevelData = rushHourData.levels.find(l => l.level_id === levelId) as Level | undefined;
  
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialLevelData?.vehicles || []);
  const [moves, setMoves] = useState(0);
  const [hasWon, setHasWon] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  
  const boardRef = useRef<HTMLDivElement>(null);
  const gridSize = 6;
  
  // Track pointer interactions
  const dragStartPos = useRef<{x: number, y: number} | null>(null);
  const dragStartVehicle = useRef<Vehicle | null>(null);

  useEffect(() => {
    if (!initialLevelData) {
      router.push('/rush-hour');
    }
  }, [initialLevelData, router]);

  if (!initialLevelData) return null;

  const getVehicleLength = (type: string) => type === 'truck' ? 3 : 2;

  // Render the grid to check collisions
  const createGrid = (currentVehicles: Vehicle[], ignoreVehicleId?: string): (string | null)[][] => {
    const grid: (string | null)[][] = Array(gridSize).fill(null).map(() => Array(gridSize).fill(null));
    for (const v of currentVehicles) {
      if (v.id === ignoreVehicleId) continue;
      const len = getVehicleLength(v.type);
      for (let i = 0; i < len; i++) {
        const r = v.orientation === 'V' ? v.row + i : v.row;
        const c = v.orientation === 'H' ? v.col + i : v.col;
        if (r >= 0 && r < gridSize && c >= 0 && c < gridSize) {
          grid[r][c] = v.id;
        }
      }
    }
    return grid;
  };

  const handlePointerDown = (e: React.PointerEvent, v: Vehicle) => {
    if (hasWon) return;
    setDraggingId(v.id);
    dragStartPos.current = { x: e.clientX, y: e.clientY };
    dragStartVehicle.current = { ...v };
    
    // Setup global listeners (could also use onPointerMove on board)
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingId || !dragStartPos.current || !dragStartVehicle.current || !boardRef.current) return;
    
    const dragVehicle = dragStartVehicle.current;
    
    // Calculate cell size
    const rect = boardRef.current.getBoundingClientRect();
    const cellSize = rect.width / gridSize;
    
    const deltaX = e.clientX - dragStartPos.current.x;
    const deltaY = e.clientY - dragStartPos.current.y;
    
    let cellsMoved = 0;
    if (dragVehicle.orientation === 'H') {
      cellsMoved = Math.round(deltaX / cellSize);
    } else {
      cellsMoved = Math.round(deltaY / cellSize);
    }
    
    // We only update if the new position is valid and different

    let newRow = dragVehicle.row;
    let newCol = dragVehicle.col;
    
    if (dragVehicle.orientation === 'H') {
      newCol = Math.max(0, Math.min(gridSize - getVehicleLength(dragVehicle.type), dragVehicle.col + cellsMoved));
    } else {
      newRow = Math.max(0, Math.min(gridSize - getVehicleLength(dragVehicle.type), dragVehicle.row + cellsMoved));
    }
    
    // Check collisions for each single step between original and new position
    // To be precise, we need to make sure the path is clear.
    const grid = createGrid(vehicles, dragVehicle.id);
    
    let validCol = dragVehicle.col;
    let validRow = dragVehicle.row;
    
    if (dragVehicle.orientation === 'H') {
      const step = Math.sign(newCol - dragVehicle.col);
      let obstructed = false;
      for (let c = dragVehicle.col + step; c !== newCol + step && !obstructed; c += step) {
        // checks depending on moving right or left
        if (step > 0) { // moving right, check the front tip
           const tipC = c + getVehicleLength(dragVehicle.type) - 1;
           if (tipC >= gridSize || grid[dragVehicle.row][tipC]) obstructed = true;
           else validCol = c;
        } else { // moving left, check back tip
           if (c < 0 || grid[dragVehicle.row][c]) obstructed = true;
           else validCol = c;
        }
      }
    } else {
      const step = Math.sign(newRow - dragVehicle.row);
      let obstructed = false;
      for (let r = dragVehicle.row + step; r !== newRow + step && !obstructed; r += step) {
        if (step > 0) {
           const tipR = r + getVehicleLength(dragVehicle.type) - 1;
           if (tipR >= gridSize || grid[tipR][dragVehicle.col]) obstructed = true;
           else validRow = r;
        } else {
           if (r < 0 || grid[r][dragVehicle.col]) obstructed = true;
           else validRow = r;
        }
      }
    }
    
    setVehicles(prev => prev.map(v => 
      v.id === draggingId ? { ...v, row: validRow, col: validCol } : v
    ));
  };
  
  const handlePointerUp = (e: React.PointerEvent) => {
    if (!draggingId || !dragStartVehicle.current) return;
    
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    
    // Check if moved
    const finalV = vehicles.find(v => v.id === draggingId);
    if (finalV && (finalV.row !== dragStartVehicle.current.row || finalV.col !== dragStartVehicle.current.col)) {
      setMoves(m => m + 1);
      
      // Check win condition (red_car reaches right end on exit row 2)
      if (finalV.id === 'red_car' && finalV.col === gridSize - getVehicleLength(finalV.type)) {
        setTimeout(() => setHasWon(true), 150);
      }
    }
    
    setDraggingId(null);
    dragStartPos.current = null;
    dragStartVehicle.current = null;
  };

  const handleRestart = () => {
    setVehicles(initialLevelData.vehicles);
    setMoves(0);
    setHasWon(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0a0a0a] text-slate-900 dark:text-slate-100 font-sans selection:bg-emerald-500/30">
      
      {/* Header */}
      <header className="px-6 py-6 md:px-12 flex justify-between items-center max-w-lg mx-auto w-full">
        <Link href="/rush-hour" className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors">
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <div className="flex flex-col items-center">
            <span className="text-xs font-bold text-slate-400 tracking-widest uppercase">{GERMAN_TEXTS.rushHour.rushHourTag}</span>
            <span className="font-black text-lg">{GERMAN_TEXTS.rushHour.game.level} {levelId}</span>
        </div>
        <button onClick={handleRestart} className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors" title="Neustart">
          <RefreshCw className="w-4 h-4" />
        </button>
      </header>

      <main className="flex-1 flex flex-col items-center justify-start max-w-lg mx-auto w-full px-6 pt-4 pb-32">
        {/* Game Info */}
        <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 mb-8 flex justify-between items-center shadow-sm">
          <div>
            <h1 className="text-xl font-black mb-1">
              {GERMAN_TEXTS.rushHour.game.level} {levelId}
            </h1>
            <p className="text-sm font-bold text-slate-500">
              {GERMAN_TEXTS.rushHour.game.minMoves.replace('{minMoves}', initialLevelData.min_moves.toString())}
            </p>
          </div>
          <div className="bg-slate-50 dark:bg-[#0a0a0a] px-6 py-3 rounded-2xl flex flex-col items-center border border-slate-200 dark:border-slate-800">
            <span className="text-xs font-black uppercase text-slate-400 tracking-widest">{GERMAN_TEXTS.rushHour.game.moves}</span>
            <span className="text-3xl font-black text-emerald-500">{moves}</span>
          </div>
        </div>

        {/* Game Board */}
      <div 
        className="relative w-full max-w-[400px] aspect-square bg-[#8c7a6b] rounded-xl border-8 border-slate-800 p-2 shadow-2xl"
      >
        <div className="w-full h-full relative" ref={boardRef}>
          {/* Exit Indicator */}
          <div className="absolute right-[-24px] top-[calc(33.333%)] w-4 h-[16.666%] bg-emerald-500 rounded-r-lg shadow-[0_0_15px_rgba(16,185,129,0.5)] flex items-center justify-center border-y-2 border-r-2 border-slate-800" />
            
          {/* Grid Background Lines */}
          <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 pointer-events-none">
            {Array.from({ length: 36 }).map((_, i) => (
              <div key={i} className="border border-black/5" />
            ))}
          </div>

          {/* Vehicles */}
          {vehicles.map((v) => {
            const isRed = v.id === 'red_car';
            const len = getVehicleLength(v.type);
            const isH = v.orientation === 'H';
            
            // Calc positions (using percentages based on grid)
            const width = isH ? `${(len / gridSize) * 100}%` : `${(1 / gridSize) * 100}%`;
            const height = isH ? `${(1 / gridSize) * 100}%` : `${(len / gridSize) * 100}%`;
            const left = `${(v.col / gridSize) * 100}%`;
            const top = `${(v.row / gridSize) * 100}%`;

            return (
              <div 
                key={v.id}
                onPointerDown={(e) => handlePointerDown(e, v)}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className={`absolute rounded-xl shadow-lg border-2 touch-none cursor-grab active:cursor-grabbing transition-transform flex items-center justify-center
                  ${isRed ? 'bg-red-500 border-red-700 z-20' : 
                    v.type === 'truck' ? 'bg-amber-400 border-amber-600 z-10' : 
                    'bg-sky-400 border-sky-600 z-10'}
                `}
                style={{
                  width: `calc(${width} - 4px)`,
                  height: `calc(${height} - 4px)`,
                  left: `calc(${left} + 2px)`,
                  top: `calc(${top} + 2px)`,
                  transition: draggingId === v.id ? 'none' : 'all 0.15s ease-out'
                }}
              >
                 <div className="w-1/2 h-1/2 bg-black/10 rounded-sm pointer-events-none" />
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Win Modal Overlay */}
      {hasWon && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 dark:bg-black/80 backdrop-blur-sm animate-in fade-in duration-500">
            <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] text-center shadow-2xl border border-slate-200 dark:border-slate-800 max-w-sm w-full mx-4">
               <div className="text-7xl mb-6 animate-bounce">🎉</div>
               <h2 className="text-3xl font-black mb-2">{GERMAN_TEXTS.rushHour.game.success}</h2>
               <p className="text-slate-500 font-medium mb-8">
                  {GERMAN_TEXTS.rushHour.game.levelSuccessDesc.replace('{level}', levelId.toString())}
                  <br />
                  Züge: <span className={moves <= initialLevelData.min_moves ? "text-emerald-500" : "text-amber-500"}>{moves}</span> / {initialLevelData.min_moves}
               </p>
               <div className="space-y-3">
                  {levelId < rushHourData.levels.length && (
                  <Link href={`/rush-hour/${levelId + 1}`}>
                     <button className="w-full bg-emerald-500 text-white py-4 rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all shadow-xl shadow-emerald-500/30">
                        {GERMAN_TEXTS.rushHour.game.nextLevel}
                     </button>
                  </Link>
                  )}
                  <Link href="/rush-hour">
                     <button className="w-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 py-4 rounded-2xl font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                        {GERMAN_TEXTS.rushHour.game.backToMenu}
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

"use client";
import React, { useState, useEffect, useRef, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, RefreshCw, ArrowLeft } from 'lucide-react';
import planarityData from '../../../lib/planarity.json';
import { GERMAN_TEXTS } from '../../../lib/german_texts';

interface Node {
  x: number;
  y: number;
}

interface Level {
  id: number;
  nodes: Node[];
  edges: [number, number][];
}

// CCW intersection algorithm
const ccw = (A: Node, B: Node, C: Node) => {
  return (C.y - A.y) * (B.x - A.x) > (B.y - A.y) * (C.x - A.x);
};

const intersect = (A: Node, B: Node, C: Node, D: Node) => {
  return ccw(A, C, D) !== ccw(B, C, D) && ccw(A, B, C) !== ccw(A, B, D);
};

export default function PlanarityGame({ params }: { params: Promise<{ level: string }> }) {
  const router = useRouter();
  const { level: levelStr } = use(params);
  const levelId = parseInt(levelStr, 10);
  
  const initialLevelData = planarityData.levels.find(l => l.id === levelId) as Level | undefined;
  
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<[number, number][]>([]);
  const [hasWon, setHasWon] = useState(false);
  const [intersections, setIntersections] = useState(-1); // -1 loading

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(0);
  
  const draggedNodeIndex = useRef<number | null>(null);
  const winTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const currentIntersectionsRef = useRef(-1);
  
  useEffect(() => {
    if (!initialLevelData) {
      router.push('/planarity');
      return;
    }
    // Deep copy to prevent mutation
    setNodes(JSON.parse(JSON.stringify(initialLevelData.nodes)));
    setEdges(initialLevelData.edges);
    setHasWon(false);
  }, [initialLevelData, router]);

  const countIntersections = (currentNodes: Node[]) => {
    let count = 0;
    const intersectingEdges = new Set<number>();
    
    for (let i = 0; i < edges.length; i++) {
        for (let j = i + 1; j < edges.length; j++) {
            const e1 = edges[i];
            const e2 = edges[j];
            
            // Skip checking edges that share a vertex
            if (e1[0] === e2[0] || e1[0] === e2[1] || e1[1] === e2[0] || e1[1] === e2[1]) continue;
            
            const A = currentNodes[e1[0]];
            const B = currentNodes[e1[1]];
            const C = currentNodes[e2[0]];
            const D = currentNodes[e2[1]];
            
            if (intersect(A, B, C, D)) {
                count++;
                intersectingEdges.add(i);
                intersectingEdges.add(j);
            }
        }
    }
    return { count, intersectingEdges };
  };

  useEffect(() => {
     if (nodes.length > 0) {
        const { count } = countIntersections(nodes);
        setIntersections(count);
        currentIntersectionsRef.current = count;
        
        if (count !== 0 && winTimeoutRef.current) {
           clearTimeout(winTimeoutRef.current);
           winTimeoutRef.current = null;
        }
     }
  }, [nodes]);

  const getCanvasCoords = (e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent, canvas: HTMLCanvasElement) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as MouseEvent | React.MouseEvent).clientX;
      clientY = (e as MouseEvent | React.MouseEvent).clientY;
    }
    
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  };

  const handleDown = (e: React.MouseEvent | React.TouchEvent) => {
    if (hasWon) return;
    
    if (winTimeoutRef.current) {
       clearTimeout(winTimeoutRef.current);
       winTimeoutRef.current = null;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const { x, y } = getCanvasCoords(e, canvas);
    
    // Find closest node within radius
    const radius = 24 * (window.devicePixelRatio || 1); 
    
    let closestNode = -1;
    let minDistance = Infinity;
    
    for (let i = 0; i < nodes.length; i++) {
       const nx = nodes[i].x * canvas.width;
       const ny = nodes[i].y * canvas.height;
       
       const dist = Math.hypot(nx - x, ny - y);
       if (dist < radius * 1.5 && dist < minDistance) {
         minDistance = dist;
         closestNode = i;
       }
    }
    
    if (closestNode !== -1) {
       draggedNodeIndex.current = closestNode;
       if (e.cancelable) e.preventDefault(); // prevent scroll
    }
  };

  const handleMove = (e: MouseEvent | TouchEvent) => {
    if (draggedNodeIndex.current === null || hasWon) return;
    e.preventDefault(); 
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const { x, y } = getCanvasCoords(e, canvas);
    const newX = Math.max(0.02, Math.min(0.98, x / canvas.width));
    const newY = Math.max(0.02, Math.min(0.98, y / canvas.height));
    
    setNodes(prev => {
        const next = [...prev];
        next[draggedNodeIndex.current!] = { x: newX, y: newY };
        return next;
    });
  };

  const handleUp = () => {
    draggedNodeIndex.current = null;
    if (currentIntersectionsRef.current === 0 && !hasWon) {
       winTimeoutRef.current = setTimeout(() => {
          setHasWon(true);
       }, 700);
    }
  };

  useEffect(() => {
     window.addEventListener('mousemove', handleMove, { passive: false });
     window.addEventListener('mouseup', handleUp);
     window.addEventListener('touchmove', handleMove, { passive: false });
     window.addEventListener('touchend', handleUp);
     
     return () => {
        window.removeEventListener('mousemove', handleMove);
        window.removeEventListener('mouseup', handleUp);
        window.removeEventListener('touchmove', handleMove);
        window.removeEventListener('touchend', handleUp);
     }
  }, [hasWon]);

  // Render loop
  const render = () => {
     const canvas = canvasRef.current;
     if (!canvas || nodes.length === 0) {
        requestRef.current = requestAnimationFrame(render);
        return;
     }
     
     const ctx = canvas.getContext('2d');
     if (!ctx) return;
     
     // Resize canvas to match display
     const rect = canvas.getBoundingClientRect();
     const dpr = window.devicePixelRatio || 1;
     
     if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
     }

     ctx.clearRect(0, 0, canvas.width, canvas.height);
     
     const { intersectingEdges } = countIntersections(nodes);
     
     // Colors based on state
     const hasIntersections = intersectingEdges.size > 0;
     const isDark = document.documentElement.classList.contains('dark');
     
     const goodLineColor = hasIntersections ? (isDark ? '#818cf8' : '#6366f1') : (isDark ? '#34d399' : '#10b981'); // indigo or emerald
     const badLineColor = isDark ? '#fb7185' : '#f43f5e'; // rose
     
     ctx.lineWidth = 4 * dpr;
     ctx.lineCap = 'round';
     
     // Draw Edges
     for (let i = 0; i < edges.length; i++) {
        const e = edges[i];
        const p1 = nodes[e[0]];
        const p2 = nodes[e[1]];
        
        ctx.beginPath();
        ctx.moveTo(p1.x * canvas.width, p1.y * canvas.height);
        ctx.lineTo(p2.x * canvas.width, p2.y * canvas.height);
        
        if (intersectingEdges.has(i)) {
           ctx.shadowColor = isDark ? 'rgba(251, 113, 133, 0.5)' : 'rgba(244, 63, 94, 0.5)';
           ctx.shadowBlur = 10 * dpr;
           ctx.strokeStyle = badLineColor;
        } else {
           ctx.shadowColor = hasIntersections ? 'transparent' : (isDark ? 'rgba(52, 211, 153, 0.5)' : 'rgba(16, 185, 129, 0.3)');
           ctx.shadowBlur = hasIntersections ? 0 : 10 * dpr;
           ctx.strokeStyle = goodLineColor;
        }
        
        ctx.stroke();
     }
     
     ctx.shadowBlur = 0; // reset shadow
     
     // Draw Nodes
     const nodeRadius = 10 * dpr;
     
     for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        const isDragged = draggedNodeIndex.current === i;
        
        ctx.beginPath();
        ctx.arc(p.x * canvas.width, p.y * canvas.height, isDragged ? nodeRadius * 1.5 : nodeRadius, 0, 2 * Math.PI);
        
        if (hasWon) {
           ctx.fillStyle = isDark ? '#10b981' : '#10b981'; // emerald-500
           ctx.shadowColor = 'rgba(16, 185, 129, 0.5)';
           ctx.shadowBlur = 15;
        } else if (isDragged) {
           ctx.fillStyle = isDark ? '#818cf8' : '#6366f1'; // indigo
           ctx.shadowColor = isDark ? 'rgba(129, 140, 248, 0.6)' : 'rgba(99, 102, 241, 0.6)';
           ctx.shadowBlur = 15;
        } else {
           ctx.fillStyle = isDark ? '#334155' : '#ffffff'; 
           ctx.shadowColor = 'transparent';
           ctx.shadowBlur = 0;
           ctx.lineWidth = 3 * dpr;
           ctx.strokeStyle = isDark ? '#cbd5e1' : '#94a3b8';
           ctx.stroke();
        }
        
        ctx.fill();
     }
     
     requestRef.current = requestAnimationFrame(render);
  };
  
  useEffect(() => {
      requestRef.current = requestAnimationFrame(render);
      return () => cancelAnimationFrame(requestRef.current);
  });

  const handleRestart = () => {
    if (initialLevelData) {
       setNodes(JSON.parse(JSON.stringify(initialLevelData.nodes)));
       setHasWon(false);
    }
  };

  if (!initialLevelData) return null;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0a0a0a] text-slate-900 dark:text-slate-100 font-sans selection:bg-indigo-500/30 touch-none">
      
      {/* Header */}
      <header className="px-6 py-6 md:px-12 flex justify-between items-center max-w-4xl mx-auto w-full z-10">
        <Link href="/planarity" className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors">
          <ArrowLeft className="w-5 h-5 text-slate-900 dark:text-slate-300" />
        </Link>
        <div className="flex flex-col items-center">
            <span className="text-xs font-bold text-slate-400 tracking-widest uppercase">{GERMAN_TEXTS.planarity.planarityTag}</span>
            <span className="font-black text-lg">{GERMAN_TEXTS.planarity.game.level} {levelId}</span>
        </div>
        <button onClick={handleRestart} className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors" title={GERMAN_TEXTS.planarity.game.restart}>
          <RefreshCw className="w-4 h-4 text-slate-900 dark:text-slate-300" />
        </button>
      </header>

      <main className="flex-1 flex flex-col items-center justify-start max-w-4xl mx-auto w-full px-6 pb-20 relative">
        {/* Game Info */}
        <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 mb-6 flex justify-between items-center shadow-sm relative z-10">
          <div>
            <h1 className="text-xl font-black mb-1">
              {GERMAN_TEXTS.planarity.game.level} {levelId}
            </h1>
          </div>
          <div className="bg-slate-50 dark:bg-[#0a0a0a] px-6 py-3 rounded-2xl flex flex-col items-center border border-slate-200 dark:border-slate-800">
            <span className="text-xs font-black uppercase text-slate-400 tracking-widest">{GERMAN_TEXTS.planarity.game.intersections}</span>
            <span className={`text-3xl font-black ${intersections === 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
               {intersections === -1 ? '?' : intersections}
            </span>
          </div>
        </div>

        {/* Game Canvas Container */}
        <div className="w-full flex-1 min-h-[400px] border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden bg-slate-100/50 dark:bg-slate-950 relative shadow-inner" ref={containerRef}>
            <canvas 
               ref={canvasRef}
               className="absolute top-0 left-0 w-full h-full cursor-grab active:cursor-grabbing"
               onMouseDown={handleDown}
               onTouchStart={handleDown}
            />
        </div>
      </main>

      {/* Win Modal Overlay */}
      {hasWon && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 dark:bg-black/80 backdrop-blur-sm animate-in fade-in duration-500 px-4">
            <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] text-center shadow-2xl border border-slate-200 dark:border-slate-800 max-w-sm w-full mx-auto relative overflow-hidden">
               
               <div className="text-7xl mb-6 animate-bounce relative z-10">🎉</div>
               <h2 className="text-3xl font-black mb-2 relative z-10">{GERMAN_TEXTS.planarity.game.success}</h2>
               <p className="text-slate-500 font-medium mb-8 relative z-10">
                  {GERMAN_TEXTS.planarity.game.levelSuccessDesc.replace('{level}', levelId.toString())}
               </p>
               
               <div className="space-y-3 relative z-10">
                  {levelId < planarityData.levels.length && (
                  <Link href={`/planarity/${levelId + 1}`}>
                     <button className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all shadow-xl shadow-indigo-500/30">
                        {GERMAN_TEXTS.planarity.game.nextLevel}
                     </button>
                  </Link>
                  )}
                  <Link href="/planarity">
                     <button className="w-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 py-4 rounded-2xl font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                        {GERMAN_TEXTS.planarity.game.backToMenu}
                     </button>
                   </Link>
               </div>
            </div>
         </div>
      )}
    </div>
  );
}
"use client";
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Eye, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { GERMAN_TEXTS } from '../../lib/german_texts';

type GameMode = 'estimate' | 'compare' | 'memoryEstimate' | 'quickCompare' | 'illusionChallenge';
type Side = 'left' | 'right';
type Phase = 'showing' | 'waiting' | 'input' | 'result';

type LevelConfig = {
  level: number;
  mode: GameMode;
  minDots: number;
  maxDots: number;
  tolerancePercent: number;
  displayMs: number;
  movingDots: boolean;
  movementSpeed: number;
  clusteredDots: boolean;
  mixedDotSizes: boolean;
  multiColorDots: boolean;
  densityIllusion: boolean;
  memoryDelayMs: number;
  morphingGroups: boolean;
  backgroundParticles: boolean;
  weberRatio: number;
};

type Dot = {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  clusterX: number;
  clusterY: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  background: boolean;
};

type RoundState = {
  actualDots: number;
  leftDots: number;
  rightDots: number;
  correctSide: Side;
};

const palette = ['#0ea5e9', '#6366f1', '#14b8a6', '#f97316', '#ec4899'];

const randomBetween = (min: number, max: number) => Math.random() * (max - min) + min;
const randomInt = (min: number, max: number) => Math.floor(randomBetween(min, max + 1));
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const isCompareMode = (mode: GameMode) => mode === 'compare' || mode === 'quickCompare';

const createEndlessLevel = (stage: number): LevelConfig => {
  const difficulty = Math.max(1, stage);
  const compare = difficulty >= 6 && difficulty % 3 === 0;
  const illusion = difficulty >= 14;
  const quick = difficulty >= 10;

  if (compare) {
    return {
      level: difficulty,
      mode: quick ? 'quickCompare' : 'compare',
      minDots: Math.min(150, 18 + difficulty * 5),
      maxDots: Math.min(260, 48 + difficulty * 8),
      tolerancePercent: 0,
      displayMs: Math.max(650, 2400 - difficulty * 95),
      movingDots: difficulty >= 11,
      movementSpeed: Math.min(0.22, 0.08 + difficulty * 0.006),
      clusteredDots: difficulty >= 9,
      mixedDotSizes: difficulty >= 8,
      multiColorDots: difficulty >= 12,
      densityIllusion: difficulty >= 10,
      memoryDelayMs: 0,
      morphingGroups: illusion && difficulty % 2 === 0,
      backgroundParticles: difficulty >= 16,
      weberRatio: Math.max(1.035, 1.55 - difficulty * 0.025)
    };
  }

  return {
    level: difficulty,
    mode: difficulty >= 5 ? 'memoryEstimate' : 'estimate',
    minDots: Math.min(170, 8 + difficulty * 5),
    maxDots: Math.min(340, 18 + difficulty * 9),
    tolerancePercent: Math.max(10, 38 - difficulty),
    displayMs: Math.max(550, 3300 - difficulty * 115),
    movingDots: difficulty >= 9,
    movementSpeed: Math.min(0.24, 0.08 + difficulty * 0.007),
    clusteredDots: difficulty >= 7,
    mixedDotSizes: difficulty >= 10,
    multiColorDots: difficulty >= 12,
    densityIllusion: difficulty >= 11,
    memoryDelayMs: difficulty >= 5 ? Math.min(1500, 700 + difficulty * 40) : 0,
    morphingGroups: illusion,
    backgroundParticles: difficulty >= 15,
    weberRatio: Math.max(1.035, 1.5 - difficulty * 0.018)
  };
};

const boundsForSide = (side?: Side, density: 'normal' | 'dense' | 'spread' = 'normal') => {
  const left = side === 'left' ? 0.06 : side === 'right' ? 0.54 : 0.06;
  const right = side === 'left' ? 0.46 : side === 'right' ? 0.94 : 0.94;
  const center = (left + right) / 2;

  if (density === 'dense') {
    return { xMin: center - 0.14, xMax: center + 0.14, yMin: 0.24, yMax: 0.76 };
  }

  return {
    xMin: density === 'spread' ? left : left + 0.03,
    xMax: density === 'spread' ? right : right - 0.03,
    yMin: density === 'spread' ? 0.08 : 0.14,
    yMax: density === 'spread' ? 0.92 : 0.86
  };
};

const createDots = (
  count: number,
  level: LevelConfig,
  side?: Side,
  density: 'normal' | 'dense' | 'spread' = 'normal',
  colorOffset = 0
): Dot[] => {
  const bounds = boundsForSide(side, density);
  const clusterCount = level.clusteredDots ? Math.min(7, Math.max(3, Math.ceil(count / 28))) : 0;
  const clusters = Array.from({ length: clusterCount || 1 }, () => ({
    x: randomBetween(bounds.xMin + 0.04, bounds.xMax - 0.04),
    y: randomBetween(bounds.yMin + 0.04, bounds.yMax - 0.04)
  }));

  return Array.from({ length: count }, (_, index) => {
    const cluster = clusters[index % clusters.length];
    const baseX = level.clusteredDots
      ? clamp(cluster.x + randomBetween(-0.065, 0.065), bounds.xMin, bounds.xMax)
      : randomBetween(bounds.xMin, bounds.xMax);
    const baseY = level.clusteredDots
      ? clamp(cluster.y + randomBetween(-0.065, 0.065), bounds.yMin, bounds.yMax)
      : randomBetween(bounds.yMin, bounds.yMax);
    const clusterX = clamp(cluster.x + randomBetween(-0.035, 0.035), bounds.xMin, bounds.xMax);
    const clusterY = clamp(cluster.y + randomBetween(-0.035, 0.035), bounds.yMin, bounds.yMax);

    return {
      x: baseX,
      y: baseY,
      baseX,
      baseY,
      clusterX,
      clusterY,
      vx: level.movingDots ? randomBetween(-level.movementSpeed, level.movementSpeed) : 0,
      vy: level.movingDots ? randomBetween(-level.movementSpeed, level.movementSpeed) : 0,
      radius: level.mixedDotSizes ? randomBetween(2.2, 7.2) : 4,
      color: level.multiColorDots ? palette[(index + colorOffset) % palette.length] : '#0ea5e9',
      alpha: 1,
      background: false
    };
  });
};

const createBackgroundParticles = (level: LevelConfig): Dot[] => {
  if (!level.backgroundParticles) return [];

  return Array.from({ length: 46 }, () => ({
    x: randomBetween(0.03, 0.97),
    y: randomBetween(0.05, 0.95),
    baseX: 0,
    baseY: 0,
    clusterX: 0,
    clusterY: 0,
    vx: randomBetween(-0.025, 0.025),
    vy: randomBetween(-0.025, 0.025),
    radius: randomBetween(1.2, 2.4),
    color: '#94a3b8',
    alpha: 0.22,
    background: true
  }));
};

export default function ApproximationGame() {
  const [endlessStage, setEndlessStage] = useState(1);
  const [bestEndlessStage, setBestEndlessStage] = useState(1);
  const levelData = useMemo(
    () => createEndlessLevel(endlessStage),
    [endlessStage]
  );

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<Dot[]>([]);
  const backgroundRef = useRef<Dot[]>([]);
  const animationRef = useRef<number>(0);
  const displayTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const memoryTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const roundStartedRef = useRef(0);
  const previousSignatureRef = useRef('');
  const inputRef = useRef<HTMLInputElement>(null);

  const [phase, setPhase] = useState<Phase>('showing');
  const [round, setRound] = useState<RoundState>({ actualDots: 0, leftDots: 0, rightDots: 0, correctSide: 'left' });
  const [guess, setGuess] = useState('');
  const [choice, setChoice] = useState<Side | null>(null);
  const [roundKey, setRoundKey] = useState(0);
  const [remainingMs, setRemainingMs] = useState(0);

  const compareMode = levelData ? isCompareMode(levelData.mode) : false;
  const tolerance = levelData ? Math.max(1, Math.round(round.actualDots * (levelData.tolerancePercent / 100))) : 0;
  const minAccepted = Math.max(0, round.actualDots - tolerance);
  const maxAccepted = round.actualDots + tolerance;
  const numericGuess = Number(guess);
  const hasValidGuess = guess.trim() !== '' && Number.isFinite(numericGuess);
  const estimateWon = hasValidGuess && numericGuess >= minAccepted && numericGuess <= maxAccepted;
  const compareWon = choice === round.correctSide;
  const hasWon = phase === 'result' && (compareMode ? compareWon : estimateWon);

  const startRound = useCallback(() => {
    if (!levelData) return;

    if (displayTimeoutRef.current) clearTimeout(displayTimeoutRef.current);
    if (memoryTimeoutRef.current) clearTimeout(memoryTimeoutRef.current);

    let nextRound: RoundState = { actualDots: 0, leftDots: 0, rightDots: 0, correctSide: 'left' };
    let signature = '';

    for (let attempt = 0; attempt < 8; attempt++) {
      if (isCompareMode(levelData.mode)) {
        const smaller = randomInt(levelData.minDots, Math.max(levelData.minDots, Math.floor(levelData.maxDots / levelData.weberRatio)));
        const bigger = clamp(Math.round(smaller * levelData.weberRatio), smaller + 1, levelData.maxDots);
        const correctSide: Side = Math.random() > 0.5 ? 'left' : 'right';
        nextRound = {
          actualDots: bigger,
          leftDots: correctSide === 'left' ? bigger : smaller,
          rightDots: correctSide === 'right' ? bigger : smaller,
          correctSide
        };
        signature = `${nextRound.leftDots}:${nextRound.rightDots}`;
      } else {
        const actualDots = randomInt(levelData.minDots, levelData.maxDots);
        nextRound = { actualDots, leftDots: 0, rightDots: 0, correctSide: 'left' };
        signature = `${actualDots}`;
      }

      if (signature !== previousSignatureRef.current || attempt === 7) break;
    }

    previousSignatureRef.current = signature;
    backgroundRef.current = createBackgroundParticles(levelData);

    if (isCompareMode(levelData.mode)) {
      const biggerSide = nextRound.correctSide;
      const smallerSide: Side = biggerSide === 'left' ? 'right' : 'left';
      const biggerDensity = levelData.densityIllusion ? 'dense' : 'normal';
      const smallerDensity = levelData.densityIllusion ? 'spread' : 'normal';
      dotsRef.current = [
        ...createDots(nextRound.leftDots, levelData, 'left', biggerSide === 'left' ? biggerDensity : smallerDensity, 0),
        ...createDots(nextRound.rightDots, levelData, 'right', smallerSide === 'right' ? smallerDensity : biggerDensity, 2)
      ];
    } else {
      const density = levelData.densityIllusion ? (Math.random() > 0.5 ? 'dense' : 'spread') : 'normal';
      dotsRef.current = createDots(nextRound.actualDots, levelData, undefined, density);
    }

    roundStartedRef.current = performance.now();
    setRound(nextRound);
    setGuess('');
    setChoice(null);
    setRemainingMs(levelData.displayMs);
    setPhase('showing');
    setRoundKey(key => key + 1);
  }, [levelData]);

  useEffect(() => {
    const startId = window.setTimeout(startRound, 0);
    return () => {
      window.clearTimeout(startId);
      if (displayTimeoutRef.current) clearTimeout(displayTimeoutRef.current);
      if (memoryTimeoutRef.current) clearTimeout(memoryTimeoutRef.current);
      cancelAnimationFrame(animationRef.current);
    };
  }, [levelData, startRound]);

  useEffect(() => {
    if (!levelData || phase !== 'showing') return;

    displayTimeoutRef.current = setTimeout(() => {
      if (levelData.memoryDelayMs > 0) {
        setPhase('waiting');
      } else {
        setPhase('input');
      }
      setRemainingMs(0);
    }, levelData.displayMs);

    return () => {
      if (displayTimeoutRef.current) clearTimeout(displayTimeoutRef.current);
    };
  }, [levelData, phase, roundKey]);

  useEffect(() => {
    if (!levelData || phase !== 'waiting') return;

    memoryTimeoutRef.current = setTimeout(() => setPhase('input'), levelData.memoryDelayMs);

    return () => {
      if (memoryTimeoutRef.current) clearTimeout(memoryTimeoutRef.current);
    };
  }, [levelData, phase, roundKey]);

  useEffect(() => {
    if (!compareMode && phase === 'input') {
      inputRef.current?.focus();
    }
  }, [compareMode, phase]);

  useEffect(() => {
    if (!levelData) return;

    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;

      if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
      }

      const dark = document.documentElement.classList.contains('dark');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = dark ? '#020617' : '#f8fafc';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const now = performance.now();
      const elapsed = (now - roundStartedRef.current) / 1000;

      if (phase === 'showing') {
        setRemainingMs(Math.max(0, levelData.displayMs - (now - roundStartedRef.current)));
      }

      if (compareMode) {
        ctx.globalAlpha = phase === 'showing' ? 0.22 : 0.08;
        ctx.strokeStyle = dark ? '#334155' : '#cbd5e1';
        ctx.lineWidth = 2 * dpr;
        ctx.beginPath();
        ctx.moveTo(canvas.width / 2, canvas.height * 0.08);
        ctx.lineTo(canvas.width / 2, canvas.height * 0.92);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      if (phase === 'showing') {
        const drawDot = (dot: Dot) => {
          if (levelData.movingDots || dot.background) {
            dot.x += dot.vx / 90;
            dot.y += dot.vy / 90;
            if (dot.x < 0.025 || dot.x > 0.975) dot.vx *= -1;
            if (dot.y < 0.04 || dot.y > 0.96) dot.vy *= -1;
            dot.x = clamp(dot.x, 0.025, 0.975);
            dot.y = clamp(dot.y, 0.04, 0.96);
          }

          const morph = levelData.morphingGroups ? (Math.sin(elapsed * 3.2) + 1) / 2 : 0;
          const x = dot.background ? dot.x : dot.x * (1 - morph) + dot.clusterX * morph;
          const y = dot.background ? dot.y : dot.y * (1 - morph) + dot.clusterY * morph;

          ctx.globalAlpha = dot.alpha;
          ctx.beginPath();
          ctx.arc(x * canvas.width, y * canvas.height, dot.radius * dpr, 0, Math.PI * 2);
          ctx.fillStyle = dot.color;
          ctx.fill();
        };

        backgroundRef.current.forEach(drawDot);
        dotsRef.current.forEach(drawDot);
        ctx.globalAlpha = 1;
      } else {
        ctx.fillStyle = dark ? '#0f172a' : '#e2e8f0';
        ctx.font = `${26 * dpr}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('?', canvas.width / 2, canvas.height / 2);
      }

      animationRef.current = requestAnimationFrame(render);
    };

    animationRef.current = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationRef.current);
  }, [compareMode, levelData, phase]);

  if (!levelData) return null;

  const finishEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasValidGuess) return;
    setPhase('result');
  };

  const finishCompare = (side: Side) => {
    if (phase !== 'input') return;
    setChoice(side);
    setPhase('result');
  };

  const advanceEndless = () => {
    const nextStage = endlessStage + 1;
    setBestEndlessStage(best => Math.max(best, nextStage));
    setEndlessStage(nextStage);
  };

  useEffect(() => {
    if (phase !== 'result' || hasWon) return;

    const resetId = window.setTimeout(() => {
      if (endlessStage === 1) {
        startRound();
      } else {
        setEndlessStage(1);
      }
    }, 900);

    return () => window.clearTimeout(resetId);
  }, [endlessStage, hasWon, phase, startRound]);

  const resultCopy = compareMode
    ? GERMAN_TEXTS.approximation.game.compareResultDesc.replace(
        '{side}',
        round.correctSide === 'left' ? GERMAN_TEXTS.approximation.game.left : GERMAN_TEXTS.approximation.game.right
      )
    : GERMAN_TEXTS.approximation.game.resultDesc
        .replace('{actual}', round.actualDots.toString())
        .replace('{guess}', Math.round(numericGuess).toString());

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0a0a0a] text-slate-900 dark:text-slate-100 font-sans">
      <header className="px-6 py-6 md:px-12 flex justify-between items-center max-w-5xl mx-auto w-full">
        <Link href="/" className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex flex-col items-center">
          <span className="text-xs font-bold text-slate-400 tracking-widest uppercase">{GERMAN_TEXTS.approximation.approximationTag}</span>
          <span className="font-black text-lg">
            {`${GERMAN_TEXTS.approximation.endlessTitle} · ${GERMAN_TEXTS.approximation.game.streak} ${endlessStage}`}
          </span>
        </div>
        <button onClick={startRound} className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors" title={GERMAN_TEXTS.approximation.game.restart}>
          <RefreshCw className="w-4 h-4" />
        </button>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 md:px-12 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-stretch">
          <section className="min-h-[440px] lg:min-h-[620px] rounded-[2rem] border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-100 dark:bg-slate-950 shadow-inner relative">
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
            {phase === 'showing' && (
              <div className="absolute top-5 left-5 bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 shadow-sm">
                <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400">
                  <Eye className="w-4 h-4" />
                  <span className="font-black tabular-nums">{(remainingMs / 1000).toFixed(1)}s</span>
                </div>
              </div>
            )}
          </section>

          <aside className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2rem] p-6 shadow-sm flex flex-col justify-center">
              <div className="mb-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-slate-50 dark:bg-[#0a0a0a] border border-slate-200 dark:border-slate-800 p-4 text-center">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{GERMAN_TEXTS.approximation.game.streak}</span>
                  <p className="text-2xl font-black">{endlessStage}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 dark:bg-[#0a0a0a] border border-slate-200 dark:border-slate-800 p-4 text-center">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{GERMAN_TEXTS.approximation.game.best}</span>
                  <p className="text-2xl font-black">{bestEndlessStage}</p>
                </div>
              </div>
            {compareMode ? (
              <div>
                <h1 className="text-2xl font-black mb-6">{GERMAN_TEXTS.approximation.game.compareTitle}</h1>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={phase !== 'input'}
                    onClick={() => finishCompare('left')}
                    className="bg-sky-600 text-white py-5 rounded-2xl font-black hover:scale-105 active:scale-95 transition-all shadow-xl shadow-sky-500/30 disabled:opacity-40 disabled:hover:scale-100"
                  >
                    {GERMAN_TEXTS.approximation.game.left}
                  </button>
                  <button
                    type="button"
                    disabled={phase !== 'input'}
                    onClick={() => finishCompare('right')}
                    className="bg-indigo-600 text-white py-5 rounded-2xl font-black hover:scale-105 active:scale-95 transition-all shadow-xl shadow-indigo-500/30 disabled:opacity-40 disabled:hover:scale-100"
                  >
                    {GERMAN_TEXTS.approximation.game.right}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={finishEstimate}>
                <h1 className="text-2xl font-black mb-3">{GERMAN_TEXTS.approximation.game.estimateTitle}</h1>
                <input
                  ref={inputRef}
                  type="number"
                  inputMode="numeric"
                  min="0"
                  value={guess}
                  onChange={(e) => setGuess(e.target.value)}
                  disabled={phase !== 'input'}
                  placeholder={phase === 'input' ? GERMAN_TEXTS.approximation.game.estimatePlaceholder : `${(remainingMs / 1000).toFixed(1)}s`}
                  className="w-full bg-slate-50 dark:bg-[#0a0a0a] border border-slate-200 dark:border-slate-800 rounded-2xl px-5 py-4 text-3xl font-black outline-none focus:border-sky-500 disabled:text-slate-300 dark:disabled:text-slate-700"
                />
                <button
                  type="submit"
                  disabled={phase !== 'input' || !hasValidGuess}
                  className="mt-6 w-full bg-sky-600 text-white py-4 rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all shadow-xl shadow-sky-500/30 disabled:opacity-40 disabled:hover:scale-100"
                >
                  {GERMAN_TEXTS.approximation.game.submit}
                </button>
              </form>
            )}

            {phase === 'result' && (
              <div className={`mt-5 rounded-2xl p-4 border ${hasWon ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-500/10 dark:border-emerald-500/30 dark:text-emerald-300' : 'bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-500/10 dark:border-rose-500/30 dark:text-rose-300'}`}>
                <p className="font-black text-lg">{hasWon ? GERMAN_TEXTS.approximation.game.success : GERMAN_TEXTS.approximation.game.miss}</p>
                <p className="text-sm font-semibold mt-1">{resultCopy}</p>
                {!compareMode && (
                  <p className="text-xs font-bold mt-2 opacity-80">
                    {GERMAN_TEXTS.approximation.game.acceptedRange
                      .replace('{min}', minAccepted.toString())
                      .replace('{max}', maxAccepted.toString())}
                  </p>
                )}
              </div>
            )}

            <div className="mt-6 space-y-3">
              {phase === 'result' && (
                hasWon ? (
                  <button type="button" onClick={advanceEndless} className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all shadow-xl shadow-indigo-500/30">
                    {GERMAN_TEXTS.approximation.game.nextRound}
                  </button>
                ) : (
                  <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 px-4 py-3 text-center text-sm font-bold text-slate-500 dark:text-slate-300">
                    {GERMAN_TEXTS.approximation.game.resetHint}
                  </div>
                )
              )}
              <Link href="/">
                <button type="button" className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 py-4 rounded-2xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  {GERMAN_TEXTS.approximation.game.backToMenu}
                </button>
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

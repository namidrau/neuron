"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  Brain, 
  Target, 
  Zap, 
  Puzzle, 
  BarChart3, 
  Trophy, 
  Settings, 
  Search, 
  Bell, 
  Moon, 
  Sun,
  Flame, 
  ChevronRight,
  Clock,
  Play,
  Heart,
  Sparkles,
  Rocket,
  CheckCircle2
} from 'lucide-react';
// Native chart rendering keeps the app dependency-light and avoids client warnings.
import { PROGRESS_DATA, NAVIGATION, QUICK_ACTIONS } from '../lib/constants';
import { GERMAN_TEXTS } from '../lib/german_texts';
import { NavItem } from '../components/NavItem';
import { BentoCard } from '../components/BentoCard';
import { GameCard } from '../components/GameCard';
import { ProgressChart } from '../components/ProgressChart';
import TuringsGridTutorialStatic from '../components/TuringsGridTutorialStatic';

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [activeTutorial, setActiveTutorial] = useState<'targetDigits' | 'approximation' | 'rushHour' | 'planarity' | 'turingsGrid' | null>(null);
  const [tutorialStep, setTutorialStep] = useState(0);
  const [hideTargetDigitsTutorial, setHideTargetDigitsTutorial] = useState(() => (
    typeof window !== 'undefined' && localStorage.getItem('hideTargetDigitsTutorial') === 'true'
  ));
  const [hideApproximationTutorial, setHideApproximationTutorial] = useState(() => (
    typeof window !== 'undefined' && localStorage.getItem('hideApproximationTutorial') === 'true'
  ));
  const [hideRushHourTutorial, setHideRushHourTutorial] = useState(() => (
    typeof window !== 'undefined' && localStorage.getItem('hideRushHourTutorial') === 'true'
  ));
  const [hidePlanarityTutorial, setHidePlanarityTutorial] = useState(() => (
    typeof window !== 'undefined' && localStorage.getItem('hidePlanarityTutorial') === 'true'
  ));
  const [hideTuringsGridTutorial, setHideTuringsGridTutorial] = useState(() => (
    typeof window !== 'undefined' && localStorage.getItem('hideTuringsGridTutorial') === 'true'
  ));

  const handleTargetDigitsClick = (e: React.MouseEvent) => {
    if (!hideTargetDigitsTutorial) {
      e.preventDefault();
      setActiveTutorial('targetDigits');
      setTutorialStep(0);
    }
  };

  const handleApproximationClick = (e: React.MouseEvent) => {
    if (!hideApproximationTutorial) {
      e.preventDefault();
      setActiveTutorial('approximation');
      setTutorialStep(0);
    }
  };

  const handleRushHourClick = (e: React.MouseEvent) => {
    if (!hideRushHourTutorial) {
      e.preventDefault();
      setActiveTutorial('rushHour');
      setTutorialStep(0);
    }
  };

  const handlePlanarityClick = (e: React.MouseEvent) => {
    if (!hidePlanarityTutorial) {
      e.preventDefault();
      setActiveTutorial('planarity');
      setTutorialStep(0);
    }
  };

  const handleTuringsGridClick = (e: React.MouseEvent) => {
    if (!hideTuringsGridTutorial) {
      e.preventDefault();
      setActiveTutorial('turingsGrid');
      setTutorialStep(0);
    }
  };

  const handleTutorialClose = () => {
    setActiveTutorial(null);
  };

  const handleTutorialToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    if (activeTutorial === 'targetDigits') {
      setHideTargetDigitsTutorial(checked);
      if (typeof window !== 'undefined') {
        localStorage.setItem('hideTargetDigitsTutorial', checked ? 'true' : 'false');
      }
    } else if (activeTutorial === 'approximation') {
      setHideApproximationTutorial(checked);
      if (typeof window !== 'undefined') {
        localStorage.setItem('hideApproximationTutorial', checked ? 'true' : 'false');
      }
    } else if (activeTutorial === 'rushHour') {
      setHideRushHourTutorial(checked);
      if (typeof window !== 'undefined') {
        localStorage.setItem('hideRushHourTutorial', checked ? 'true' : 'false');
      }
    } else if (activeTutorial === 'planarity') {
      setHidePlanarityTutorial(checked);
      if (typeof window !== 'undefined') {
        localStorage.setItem('hidePlanarityTutorial', checked ? 'true' : 'false');
      }
    } else if (activeTutorial === 'turingsGrid') {
      setHideTuringsGridTutorial(checked);
      if (typeof window !== 'undefined') {
        localStorage.setItem('hideTuringsGridTutorial', checked ? 'true' : 'false');
      }
    }
  };


  useEffect(() => {
    const handleResize = () => setSidebarOpen(window.innerWidth >= 1024);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className={`min-h-screen font-sans selection:bg-indigo-200 transition-colors duration-500 ${isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-[#F8FAFF] text-slate-900'}`}>
      
      {/* Sidebar - Modern & Youthful */}
      <aside className={`fixed left-0 top-0 h-full bg-white dark:bg-slate-900 z-[100] transition-all duration-500 border-r-0 lg:border-r-4 border-slate-50 dark:border-slate-800 flex flex-col ${sidebarOpen ? 'w-72' : 'w-24'}`}>
        <div className="p-8 flex items-center space-x-3 shrink-0">
          <div className="w-12 h-12 bg-indigo-600 rounded-[1.25rem] flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          {sidebarOpen && <span className="font-black text-2xl tracking-tighter">Neuron <span className="text-indigo-600">.</span></span>}
        </div>

        <nav className="flex-1 px-4 space-y-2 overflow-y-auto pb-32 pt-4 scrollbar-hide">
          {NAVIGATION.map((item) => (
            <NavItem 
              key={item.id} 
              item={item} 
              active={activeTab === item.id} 
              onClick={() => setActiveTab(item.id)} 
              sidebarOpen={sidebarOpen}
            />
          ))}
        </nav>

        <div className="absolute bottom-10 left-0 w-full px-6">
          <div className={`p-6 rounded-[2.5rem] bg-indigo-50 dark:bg-slate-800 transition-all ${sidebarOpen ? 'opacity-100' : 'opacity-0 scale-90'}`}>
            <div className="flex items-center space-x-2 mb-3">
              <span className="text-xl">🔥</span>
              <span className="font-black text-xl">14 Days</span>
            </div>
            <div className="w-full bg-indigo-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
              <div className="bg-indigo-600 h-full w-[70%]" />
            </div>
            <p className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 mt-2 uppercase tracking-widest">{GERMAN_TEXTS.sidebar.reward}</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`transition-all duration-500 pt-24 px-6 pb-12 ${sidebarOpen ? 'lg:ml-72' : 'ml-24'}`}>
        {/* Top Navbar */}
        <header className="fixed top-0 right-0 left-0 h-24 z-40 flex items-center justify-between px-10 bg-transparent pointer-events-none">
          <div className={`transition-all duration-500 ${sidebarOpen ? 'lg:ml-72' : 'ml-24'} w-full flex items-center justify-between pointer-events-auto`}>
            <h2 className="text-xl font-black hidden md:block capitalize">
              {activeTab === 'dashboard' ? GERMAN_TEXTS.dashboard.greeting : activeTab}
            </h2>
            
            <div className="flex items-center space-x-4 ml-auto">
              <button onClick={() => setIsDarkMode(!isDarkMode)} className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-50 dark:border-slate-800 shadow-sm flex items-center justify-center">
                {isDarkMode ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-indigo-600" />}
              </button>
              <div className="flex items-center bg-white dark:bg-slate-900 p-1.5 pr-4 rounded-2xl border-2 border-slate-50 dark:border-slate-800 shadow-sm">
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" 
                  alt="Avatar" 
                  className="w-9 h-9 rounded-xl mr-3 bg-indigo-100"
                />
                <div className="hidden sm:block">
                  <p className="text-xs font-black leading-none">Alex R.</p>
                  <p className="text-[10px] font-bold text-slate-400">{GERMAN_TEXTS.dashboard.userLvl}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Views */}
        {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* Simple Big Banner */}
              <div className="bg-indigo-600 rounded-[3.5rem] p-10 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between shadow-2xl shadow-indigo-200 dark:shadow-none">
                <div className="z-10 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start space-x-2 mb-4">
                    <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">{GERMAN_TEXTS.dashboard.dailyVibe}</span>
                  </div>
                  <h1 className="text-5xl font-black mb-6 leading-[1.1]">{GERMAN_TEXTS.dashboard.brainSharp1} <br/><span className="text-yellow-300">{GERMAN_TEXTS.dashboard.brainSharp2}</span></h1>
                  <button className="bg-white text-indigo-600 px-10 py-5 rounded-[2rem] font-black text-lg hover:scale-105 active:scale-95 transition-all shadow-xl">
                    {GERMAN_TEXTS.dashboard.startQuest}
                  </button>
                </div>
                <div className="mt-10 md:mt-0 z-10 scale-125 md:scale-150 pointer-events-none">
                   <div className="text-[120px] filter drop-shadow-2xl animate-bounce-slow">🧠</div>
                </div>
                {/* Decorative circles */}
                <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-80 h-80 bg-purple-500/30 rounded-full blur-3xl"></div>
              </div>

              {/* Quick Actions */}
              <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
                {QUICK_ACTIONS.map((action, i) => (
                  <button key={i} className="flex-shrink-0 flex items-center space-x-3 bg-white dark:bg-slate-900 px-6 py-4 rounded-3xl border-2 border-slate-50 dark:border-slate-800 hover:border-indigo-200 transition-all">
                    <span className="text-2xl">{action.emoji}</span>
                    <div className="text-left">
                      <p className="font-bold text-sm leading-none">{action.label}</p>
                      <p className="text-[10px] font-bold text-slate-400 mt-1">{action.time}</p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Bento Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <BentoCard title={GERMAN_TEXTS.dashboard.brainScoreTitle} value="842" emoji="⭐" color="bg-yellow-400" subtitle={GERMAN_TEXTS.dashboard.brainScoreSub} />

                {/* Simplified Chart Card */}
                <div className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] border-4 border-slate-50 dark:border-slate-800 shadow-xl shadow-slate-200/40 dark:shadow-none col-span-1 md:col-span-1 lg:col-span-1">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-black text-xl">{GERMAN_TEXTS.dashboard.powerUpTitle}</h3>
                    <span className="text-[10px] font-black bg-green-100 text-green-600 px-2 py-1 rounded-lg">+12%</span>
                  </div>
                  <ProgressChart />
                </div>

                <div className="bg-indigo-600/5 dark:bg-indigo-500/10 p-8 rounded-[3rem] border-4 border-indigo-100/50 dark:border-indigo-500/20 flex flex-col items-center justify-center text-center">
                   <div className="text-4xl mb-3">🎁</div>
                   <h3 className="font-black text-lg">{GERMAN_TEXTS.dashboard.dailyGiftTitle}</h3>
                   <p className="text-slate-500 text-sm mb-4">{GERMAN_TEXTS.dashboard.dailyGiftSub}</p>
                   <button className="w-full bg-indigo-600 text-white py-3 rounded-2xl font-bold">{GERMAN_TEXTS.dashboard.openNow}</button>
                </div>
              </div>

              {/* Games Grid */}
              <div className="space-y-6">
                <div className="flex justify-between items-center px-4">
                   <h3 className="text-2xl font-black">{GERMAN_TEXTS.dashboard.playGrowTitle}</h3>
                   <button className="text-xs font-black text-indigo-600 uppercase tracking-widest">{GERMAN_TEXTS.dashboard.exploreAll}</button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                   <GameCard title={GERMAN_TEXTS.games.neonShapes} emoji="🔳" category="Memory" level="12" color="bg-pink-400" />
                   <GameCard title={GERMAN_TEXTS.games.zapMath} emoji="⚡" category="Speed" level="08" color="bg-yellow-400" />
                   <GameCard title={GERMAN_TEXTS.games.flowState} emoji="🌊" category="Focus" level="24" color="bg-cyan-400" />
                   <GameCard title={GERMAN_TEXTS.games.ghostPaths} emoji="👻" category="Logic" level="05" color="bg-indigo-400" />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'math' && (
             <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
                <div className="flex justify-between items-center px-4">
                   <h3 className="text-2xl font-black">{GERMAN_TEXTS.mathTab.title}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  <Link href="/target-digits" className="block group focus:outline-none" onClick={handleTargetDigitsClick}>
                    <div className="bg-gradient-to-br from-orange-400 to-rose-500 rounded-[3rem] p-10 text-white shadow-xl shadow-orange-300/40 dark:shadow-none flex flex-col items-center justify-between transition-transform duration-500 hover:scale-[1.02] hover:-translate-y-2 h-full relative overflow-hidden">
                      <div className="text-center z-10 w-full mb-8">
                        <span className="bg-white/20 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">
                          {GERMAN_TEXTS.mathTab.levelCount}
                        </span>
                        <h2 className="text-4xl font-black mb-2">{GERMAN_TEXTS.mathTab.gameTitle}</h2>
                        <p className="text-white/90 font-medium">
                          {GERMAN_TEXTS.mathTab.targetDigitsDesc}
                        </p>
                      </div>
                      <div className="text-7xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 origin-center filter drop-shadow-2xl z-10 mb-8">
                        🎯
                      </div>
                      <button className="w-full bg-white text-orange-500 px-6 py-4 rounded-2xl font-bold shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-10">
                        {GERMAN_TEXTS.mathTab.selectLevelBtn}
                        <ChevronRight className="w-5 h-5 ml-2" />
                      </button>
                    </div>
                  </Link>
                  <Link href="/approximation" className="block group focus:outline-none" onClick={handleApproximationClick}>
                    <div className="bg-gradient-to-br from-sky-400 to-indigo-500 rounded-[3rem] p-10 text-white shadow-xl shadow-sky-300/40 dark:shadow-none flex flex-col items-center justify-between transition-transform duration-500 hover:scale-[1.02] hover:-translate-y-2 h-full relative overflow-hidden">
                      <div className="text-center z-10 w-full mb-8">
                        <span className="bg-white/20 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">
                          {GERMAN_TEXTS.mathTab.approximationLevelCount}
                        </span>
                        <h2 className="text-4xl font-black mb-2">{GERMAN_TEXTS.mathTab.approximationTitle}</h2>
                        <p className="text-white/90 font-medium">
                          {GERMAN_TEXTS.mathTab.approximationDesc}
                        </p>
                      </div>
                      <div className="text-7xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 origin-center filter drop-shadow-2xl z-10 mb-8">
                        🔵
                      </div>
                      <button className="w-full bg-white text-sky-600 px-6 py-4 rounded-2xl font-bold shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-10">
                        {GERMAN_TEXTS.mathTab.selectLevelBtn}
                        <ChevronRight className="w-5 h-5 ml-2" />
                      </button>
                    </div>
                  </Link>
                  <Link href="/rush-hour" className="block group focus:outline-none" onClick={handleRushHourClick}>
                    <div className="bg-gradient-to-br from-emerald-400 to-teal-500 rounded-[3rem] p-10 text-white shadow-xl shadow-emerald-300/40 dark:shadow-none flex flex-col items-center justify-between transition-transform duration-500 hover:scale-[1.02] hover:-translate-y-2 h-full relative overflow-hidden">
                      <div className="text-center z-10 w-full mb-8">
                        <span className="bg-white/20 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">
                          {GERMAN_TEXTS.mathTab.levelCount}
                        </span>
                        <h2 className="text-4xl font-black mb-2">{GERMAN_TEXTS.mathTab.rushHourTitle}</h2>
                        <p className="text-white/90 font-medium">
                          {GERMAN_TEXTS.mathTab.rushHourDesc}
                        </p>
                      </div>
                      <div className="text-7xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 origin-center filter drop-shadow-2xl z-10 mb-8">
                        🚗
                      </div>
                      <button className="w-full bg-white text-emerald-500 px-6 py-4 rounded-2xl font-bold shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-10">
                        {GERMAN_TEXTS.mathTab.selectLevelBtn}
                        <ChevronRight className="w-5 h-5 ml-2" />
                      </button>
                    </div>
                  </Link>
                </div>
             </div>
          )}

          {activeTab === 'logic' && (
             <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
                <div className="flex justify-between items-center px-4">
                   <h3 className="text-2xl font-black">{GERMAN_TEXTS.sidebar.logic} 🧩</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Link href="/planarity" className="block group focus:outline-none" onClick={handlePlanarityClick}>
                    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-[3rem] p-10 text-white shadow-xl shadow-indigo-300/40 dark:shadow-none flex flex-col items-center justify-between transition-transform duration-500 hover:scale-[1.02] hover:-translate-y-2 h-full relative overflow-hidden">
                      <div className="text-center z-10 w-full mb-8">
                        <span className="bg-white/20 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">
                          30 Level
                        </span>
                        <h2 className="text-4xl font-black mb-2">Planarity</h2>
                        <p className="text-white/90 font-medium">
                          {GERMAN_TEXTS.planarity.selectLevelDesc}
                        </p>
                      </div>
                      <div className="text-7xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 origin-center filter drop-shadow-2xl z-10 mb-8">
                        🕸️
                      </div>
                      <button className="w-full bg-white text-indigo-600 px-6 py-4 rounded-2xl font-bold shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-10">
                        {GERMAN_TEXTS.mathTab.selectLevelBtn}
                        <ChevronRight className="w-5 h-5 ml-2" />
                      </button>
                    </div>
                  </Link>

                  <Link href="/turings-grid" className="block group focus:outline-none" onClick={handleTuringsGridClick}>
                    <div className="bg-gradient-to-br from-teal-400 to-emerald-500 rounded-[3rem] p-10 text-white shadow-xl shadow-teal-300/40 dark:shadow-none flex flex-col items-center justify-between transition-transform duration-500 hover:scale-[1.02] hover:-translate-y-2 h-full relative overflow-hidden">
                      <div className="text-center z-10 w-full mb-8">
                        <span className="bg-white/20 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">
                          30 Level
                        </span>
                        <h2 className="text-4xl font-black mb-2">{GERMAN_TEXTS.turingsGrid.turingsGridTag}</h2>
                        <p className="text-white/90 font-medium">
                          {GERMAN_TEXTS.turingsGrid.selectLevelDesc}
                        </p>
                      </div>
                      <div className="text-7xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 origin-center filter drop-shadow-2xl z-10 mb-8">
                        🟩
                      </div>
                      <button className="w-full bg-white text-slate-800 px-6 py-4 rounded-2xl font-bold shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-10">
                        {GERMAN_TEXTS.mathTab.selectLevelBtn}
                        <ChevronRight className="w-5 h-5 ml-2" />
                      </button>
                    </div>
                  </Link>
                </div>
             </div>
          )}

          {(activeTab !== 'dashboard' && activeTab !== 'math' && activeTab !== 'logic') && (
             <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-32 h-32 rounded-full bg-indigo-100 dark:bg-slate-800 flex items-center justify-center text-6xl mb-8 animate-bounce">
                  ✨
                </div>
                <h1 className="text-4xl font-black mb-4 capitalize">{activeTab} {GERMAN_TEXTS.dashboard.comingSoonTitle}</h1>
                <p className="text-slate-500 max-w-sm font-medium">{GERMAN_TEXTS.dashboard.comingSoonSub}</p>
                <button 
                  onClick={() => setActiveTab('dashboard')}
                  className="mt-10 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-indigo-200"
                >
                  {GERMAN_TEXTS.dashboard.backHome}
                </button>
             </div>
          )}
        

      {/* Tutorial Modal Overlay */}
      {activeTutorial && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-white/80 dark:bg-black/80 backdrop-blur-sm animate-in fade-in duration-300 px-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-sm p-8 rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col items-center text-center">
            <h2 className="text-2xl font-black mb-6">{GERMAN_TEXTS[activeTutorial].tutorial.title}</h2>
            
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-6 min-h-[220px] flex flex-col justify-center items-center w-full mb-6 relative">
              {activeTutorial === 'turingsGrid' ? (
                <TuringsGridTutorialStatic step={tutorialStep} />
              ) : (
                <div className="text-5xl mb-4">{GERMAN_TEXTS[activeTutorial].tutorial.tabs[tutorialStep].icon}</div>
              )}
              <h3 className="font-bold text-lg mb-2">{GERMAN_TEXTS[activeTutorial].tutorial.tabs[tutorialStep].title}</h3>
              <p className="text-slate-500 font-medium text-sm leading-relaxed">
                 {GERMAN_TEXTS[activeTutorial].tutorial.tabs[tutorialStep].desc}
              </p>
            </div>

            {/* Pagination Dots */}
            <div className="flex gap-2 mb-6">
               {GERMAN_TEXTS[activeTutorial].tutorial.tabs.map((_, i) => (
                 <button 
                   key={i} 
                   onClick={() => setTutorialStep(i)}
                   className={`w-2.5 h-2.5 rounded-full transition-colors ${i === tutorialStep ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}
                 />
               ))}
            </div>
            
            <div className="flex items-center gap-2 mb-6 text-sm text-slate-500">
              <input type="checkbox" id="hideTutorial" checked={activeTutorial === 'targetDigits' ? hideTargetDigitsTutorial : activeTutorial === 'approximation' ? hideApproximationTutorial : activeTutorial === 'rushHour' ? hideRushHourTutorial : activeTutorial === 'planarity' ? hidePlanarityTutorial : hideTuringsGridTutorial} onChange={handleTutorialToggle} className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600" />
              <label htmlFor="hideTutorial" className="cursor-pointer font-medium">Nicht mehr anzeigen</label>
            </div>

            {/* Navigation / Start Button */}
            {tutorialStep < GERMAN_TEXTS[activeTutorial].tutorial.tabs.length - 1 ? (
              <button 
                onClick={() => setTutorialStep(s => s + 1)}
                className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-transform"
              >
                {GERMAN_TEXTS[activeTutorial].tutorial.nextBtn}
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <Link href={activeTutorial === 'targetDigits' ? "/target-digits" : activeTutorial === 'approximation' ? "/approximation" : activeTutorial === 'rushHour' ? "/rush-hour" : activeTutorial === 'planarity' ? "/planarity" : "/turings-grid"} className="w-full" onClick={() => setActiveTutorial(null)}>
                <button className="w-full bg-indigo-600 text-white py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-transform shadow-lg shadow-indigo-600/30">
                  {GERMAN_TEXTS[activeTutorial].tutorial.startBtn}
                  <Play className="w-4 h-4 fill-current" />
                </button>
              </Link>
            )}

            {/* Close / Dismiss */}
            <button 
              onClick={handleTutorialClose}
              className="mt-4 text-xs font-bold text-slate-400 hover:text-slate-900 dark:hover:text-white uppercase tracking-widest"
            >
              Schließen
            </button>
          </div>
        </div>
      )}

      </main>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        
        body {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default App;

import fs from 'fs';

let content = fs.readFileSync('app/page.tsx', 'utf8');

// Insert new states for Tutorial
const stateHooks = `  const [activeTab, setActiveTab] = useState('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Tutorial State
  const [showTutorial, setShowTutorial] = useState(false);
  const [tutorialStep, setTutorialStep] = useState(0);
  const [hideTutorial, setHideTutorial] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('hideTargetDigitsTutorial');
      if (stored === 'true') {
        setHideTutorial(true);
      }
    }
  }, []);

  const handleTargetDigitsClick = (e) => {
    if (!hideTutorial) {
      e.preventDefault();
      setShowTutorial(true);
      setTutorialStep(0);
    }
  };

  const handleTutorialClose = () => {
    setShowTutorial(false);
  };

  const handleTutorialToggle = (e) => {
    const checked = e.target.checked;
    setHideTutorial(checked);
    if (typeof window !== 'undefined') {
      localStorage.setItem('hideTargetDigitsTutorial', checked ? 'true' : 'false');
    }
  };
`;
content = content.replace(/  const \[activeTab, setActiveTab\] = useState\('dashboard'\); \s*const \[isDarkMode, setIsDarkMode\] = useState\(false\);\s*const \[sidebarOpen, setSidebarOpen\] = useState\(true\);/, stateHooks);

// Update Link onClick
content = content.replace(
  '<Link href="/target-digits" className="block group focus:outline-none">',
  '<Link href="/target-digits" className="block group focus:outline-none" onClick={handleTargetDigitsClick}>'
);

// We need to inject the tutorial modal at the bottom just before </main>
const tutorialModal = `
      {/* Tutorial Modal Overlay */}
      {showTutorial && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-white/80 dark:bg-black/80 backdrop-blur-sm animate-in fade-in duration-300 px-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-sm p-8 rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col items-center text-center">
            
            <h2 className="text-2xl font-black mb-6">{GERMAN_TEXTS.targetDigits.tutorial.title}</h2>
            
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-6 min-h-[220px] flex flex-col justify-center items-center w-full mb-6 relative">
              <div className="text-5xl mb-4">{GERMAN_TEXTS.targetDigits.tutorial.tabs[tutorialStep].icon}</div>
              <h3 className="font-bold text-lg mb-2">{GERMAN_TEXTS.targetDigits.tutorial.tabs[tutorialStep].title}</h3>
              <p className="text-slate-500 font-medium text-sm leading-relaxed">
                 {GERMAN_TEXTS.targetDigits.tutorial.tabs[tutorialStep].desc}
              </p>
            </div>

            {/* Pagination Dots */}
            <div className="flex gap-2 mb-6">
               {GERMAN_TEXTS.targetDigits.tutorial.tabs.map((_, i) => (
                 <button 
                   key={i} 
                   onClick={() => setTutorialStep(i)}
                   className={\`w-2.5 h-2.5 rounded-full transition-colors \${i === tutorialStep ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}\`} 
                 />
               ))}
            </div>
            
            <div className="flex items-center gap-2 mb-6 text-sm text-slate-500">
               <input type="checkbox" id="hideTutorial" checked={hideTutorial} onChange={handleTutorialToggle} className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600" />
               <label htmlFor="hideTutorial" className="cursor-pointer font-medium">Nicht mehr anzeigen</label>
            </div>

            {/* Navigation / Start Button */}
            {tutorialStep < GERMAN_TEXTS.targetDigits.tutorial.tabs.length - 1 ? (
              <button 
                onClick={() => setTutorialStep(s => s + 1)}
                className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-transform"
              >
                {GERMAN_TEXTS.targetDigits.tutorial.nextBtn}
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <Link href="/target-digits" className="w-full">
                <button className="w-full bg-indigo-600 text-white py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-transform shadow-lg shadow-indigo-600/30">
                  {GERMAN_TEXTS.targetDigits.tutorial.startBtn}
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
`;

content = content.replace('      </main>', tutorialModal + '\n      </main>');

fs.writeFileSync('app/page.tsx', content);

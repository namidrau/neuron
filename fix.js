const fs = require('fs');

// Fix TuringsGridTutorialStatic.tsx
const staticContent = `import React from 'react';

interface Props {
  step: number;
}

export default function TuringsGridTutorialStatic({ step }: Props) {
  const Cell = ({ children }: { children?: React.ReactNode }) => (
    <div className="bg-slate-200 dark:bg-zinc-700/50 rounded-md relative flex
    items-center justify-center">
      {children}
    </div>
  );

  const Node = ({ conflict = false }: { conflict?: boolean }) => (
    <div className={\\w-[70%] h-[70%] rounded-full shadow-md \\${conflict ? 'bg-red-500' : 'bg-indigo-500'}\\}` />
  );


  const Firewall = () => (
    <div className="w-full h-full bg-slate-300 dark:bg-zinc-600 rounded-md
border-2
    border-slate-400 dark:border-zinc-500 flex items-center justify-center">
      <div className="w-2 h-2 bg-orange-500/50 rounded-sm" />
    </div>
  );

  const gridClass = "w-32 h-32 bg-slate-100 dark:bg-zinc-800 rounded-xl p-1.5
grid
  grid-cols-4 grid-rows-4 gap-1 shadow-inner mx-auto mb-4 relative";

  if (step === 0) {
    return (
      <div className={gridClass}>
        {Array.from({ length: 16 }).map((_, i) => (
          <Cell key={i}>{i === 5 || i === 10 ? <Node /> : null}</Cell>
        ))}
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className={gridClass}>
        {Array.from({ length: 16 }).map((_, i) => (
          <Cell key={i}>{[1, 7, 8, 14].includes(i) ? <Node /> : null}</Cell>
        ))}
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className={gridClass}>
        {Array.from({ length: 16 }).map((_, i) => (
          <Cell key={i}>
             {i === 4 || i === 7 ? <Node /> : null}
             {i === 5 ? <Firewall /> : null}
             {i === 13 || i === 14 ? <Node conflict /> : null}
          </Cell>
        ))}
        <div className="absolute left-[37.5%] right-[12.5%] bottom-[12.5%] h-1
bg-red-500/80
        rounded-full" />
        <div className="absolute left-[12.5%] right-[12.5%] top-[37.5%]
        h-1 bg-emerald-500/50 rounded-full z-0" />
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className={gridClass}>
        {Array.from({ length: 16 }).map((_, i) => (
          <Cell key={i}>
             {i === 9 ? <Node /> : null}
             {i === 2 || i === 15 ? <Node conflict /> : null}
          </Cell>
        ))}
        <svg className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 100 100">
          <path d="M 37.5 62.5 L 37.5 12.5 L 62.5 12.5" fill="none"
          stroke="rgba(239, 68, 68, 0.6)" strokeWidth="3" strokeDasharray="4 2" />
          <path d="M 37.5 62.5 L 87.5 62.5 L 87.5 87.5" fill="none"
          stroke="rgba(239, 68, 68, 0.6)" strokeWidth="3" strokeDasharray="4 2" />
        </svg>
      </div>
    );
  }
  
  return null;
}`;

fs.writeFileSync('components/TuringsGridTutorialStatic.tsx', staticContent.replace(/\\\\/{conflict/g, '\x${conflict').replace(/\\\\}/g, '}').replace(/\\\\w/g, 'w').replace(/\\\\h/g, 'h'));

// Fix app/page.tsx
let pageContent = fs.readFileSync('app/page.tsx', 'utf8');

// The corrupted block:
const badBlock = `{activeTutorial === 'turingsGrid' ? (
                <TuringsGridTutorialStatic step={tutorialStep} />
              ) : (
                {activeTutorial === 'turingsGrid' ? (
                <TuringsGridTutorialStatic step={tutorialStep} />
              ) : (
                <div className="text-5xl mb-4">{GERMAN_TEXTS[activeTutorial].tutorial.tabs[tutorialStep].icon}</div>
              )
              )}`;

const goodBlock = `{activeTutorial === 'turingsGrid' ? (
                <TuringsGridTutorialStatic step={tutorialStep} />
              ) : (
                <div className="text-5xl mb-4">{GERMAN_TEXTS[activeTutorial].tutorial.tabs[tutorialStep].icon}</div>
              )}`;

pageContent = pageContent.replace(badBlock, goodBlock);
fs.writeFileSync('app/page.tsx', pageContent);

import fs from 'fs';

let content = fs.readFileSync('app/target-digits/page.tsx', 'utf8');

// replace locked state to unlocked for all
content = content.replace(
  "id <= UNLOCKED_LEVEL_MAX",
  "true // id <= UNLOCKED_LEVEL_MAX"
).replace(
  "const UNLOCKED_LEVEL_MAX = 12;",
  "const UNLOCKED_LEVEL_MAX = 50;"
);

// We need to change the grid button behavior and floating play button so that we can directly play the level
// Instead of setSelectedLevel and floating button:
// Let's replace the whole grid mapped section to directly use Link

let newGrid = `<Link 
              href={"/target-digits/" + level.id}
              key={level.id}
              className={\`
                aspect-square rounded-2xl flex flex-col items-center justify-center relative transition-all duration-200 group
                bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-md hover:-translate-y-1
              \`}
            >
               <span className="text-xl font-black">{level.id}</span>
               {level.stars > 0 && (
                  <div className="flex gap-1 mb-1 absolute bottom-2">
                     {Array.from({length: 3}).map((_, i) => (
                        <div key={i} className={\`w-1 h-1 rounded-full \${i < level.stars ? 'bg-indigo-500' : 'bg-slate-200 dark:bg-slate-700'}\`} />
                     ))}
                  </div>
               )}
            </Link>`;

content = content.replace(/<button[\s\S]*?<\/button>/m, newGrid);
content = content.replace(/\{ levels\.map\(level => \(\s*<button[\s\S]*?<\/button>\s*\)\)\s*\}/, `{ levels.map(level => (\n            ${newGrid}\n           ))} `);

// wait the previous regex might fail, let's just use string replace with carefully selected block
let blockToReplace = `{levels.map(level => (
            <button
              key={level.id}
              onClick={() => level.unlocked ? setSelectedLevel(level.id) : null}
              disabled={!level.unlocked}
              className={\`
                aspect-square rounded-2xl flex flex-col items-center justify-center relative transition-all duration-200 group
                \${!level.unlocked ? 'bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 text-slate-300 dark:text-slate-700 cursor-not-allowed' : ''}
                \${level.unlocked && selectedLevel !== level.id ? 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-md hover:-translate-y-1' : ''}
                \${selectedLevel === level.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105 ring-2 ring-indigo-600 ring-offset-2 dark:ring-offset-[#0a0a0a]' : ''}
              \`}
            >
               {level.unlocked ? (
                  <span className="text-xl font-black">{level.id}</span>
               ) : (
                  <Lock className="w-5 h-5 opacity-50" />
               )}

               {level.unlocked && level.stars > 0 && (
                  <div className="flex gap-1 mb-1 absolute bottom-2">
                     {Array.from({length: 3}).map((_, i) => (
                        <div key={i} className={\`w-1 h-1 rounded-full \${i < level.stars ? (selectedLevel === level.id ? 'bg-white' : 'bg-indigo-500') : (selectedLevel === level.id ? 'bg-white/30' : 'bg-slate-200 dark:bg-slate-700')}\`} />
                     ))}
                  </div>
               )}
            </button>
           ))}`;

content = content.replace(blockToReplace, `{levels.map(level => (
            <Link 
              href={"/target-digits/" + level.id}
              key={level.id}
              className={\`
                aspect-square rounded-2xl flex flex-col items-center justify-center relative transition-all duration-200 group
                bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-md hover:-translate-y-1
              \`}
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
           ))}`);

content = content.replace(/\{showTutorial[\s\S]*?\}\)}/g, ''); // remove tutorial modal
content = content.replace(/<div className=\{\`fixed bottom-8[\s\S]*?<\/div>/, ''); // remove floating button

fs.writeFileSync('app/target-digits/page.tsx', content);

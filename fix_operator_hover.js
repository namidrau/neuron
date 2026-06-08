import fs from 'fs';

let content = fs.readFileSync('app/target-digits/[level]/page.tsx', 'utf8');

// The operator button has a hover effect that should be removed
// 'bg-white dark:bg-slate-900 text-indigo-600 border border-indigo-200 dark:border-indigo-800/50 ring-2 ring-indigo-400/50 animate-pulse hover:bg-slate-50 dark:hover:bg-slate-800'
// -> remove 'animate-pulse hover:bg-slate-50 dark:hover:bg-slate-800' maybe? "lass die einfach immer im design wie wenn man sie anklicken kann."
// "Außerdem entferne dem hover effekt über den rechenopretion und lass die einfach immer im design wie wenn man sie anklicken kann."

content = content.replace(/hover:bg-slate-50 dark:hover:bg-slate-800/g, '');
content = content.replace(/animate-pulse/g, '');

// Also check json length since new levels JSON has 50 levels with different names or ids.
// wait, the new JSON doesn't say "length 50". Let's write the file.
fs.writeFileSync('app/target-digits/[level]/page.tsx', content);
